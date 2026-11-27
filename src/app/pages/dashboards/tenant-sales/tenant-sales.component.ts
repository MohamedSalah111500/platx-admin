import { Component, OnDestroy, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { Subject, debounceTime, distinctUntilChanged, switchMap, takeUntil, catchError, of, tap } from 'rxjs';
import { AnalyticsService } from '../analytics.service';
import { TenantSalesResult } from '../analytics.models';
import { ChartType } from '../default/dashboard.model';

export type SalesPeriod = 'MONTH' | 'QUARTER' | 'YEAR' | 'ALL';

@Component({
  selector: 'app-tenant-sales',
  templateUrl: './tenant-sales.component.html',
})
export class TenantSalesComponent implements OnInit, OnDestroy {
  readonly periods: SalesPeriod[] = ['MONTH', 'QUARTER', 'YEAR', 'ALL'];
  readonly size = 10;

  period: SalesPeriod = 'MONTH';
  search = '';
  page = 1;

  loading = true;
  refreshing = false;
  loadError = false;
  result?: TenantSalesResult;

  trendCurrency = '';
  trendChart?: ChartType;

  private readonly reload$ = new Subject<void>();
  private readonly search$ = new Subject<string>();
  private readonly destroy$ = new Subject<void>();

  constructor(private analytics: AnalyticsService, private translate: TranslateService) {}

  ngOnInit(): void {
    this.reload$
      .pipe(
        tap(() => (this.result ? (this.refreshing = true) : (this.loading = true))),
        switchMap(() =>
          this.analytics
            .getTenantSales({ from: this.periodStart(), search: this.search.trim(), page: this.page, size: this.size })
            .pipe(catchError(() => of(null)))
        ),
        takeUntil(this.destroy$)
      )
      .subscribe((result) => {
        this.loading = false;
        this.refreshing = false;
        this.loadError = !result;
        if (result) this.apply(result);
      });

    this.search$
      .pipe(debounceTime(400), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe(() => {
        this.page = 1;
        this.load();
      });

    this.translate.onLangChange.pipe(takeUntil(this.destroy$)).subscribe(() => this.buildChart());

    this.load();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  load(): void {
    this.reload$.next();
  }

  selectPeriod(period: SalesPeriod): void {
    if (this.period === period) return;
    this.period = period;
    this.page = 1;
    this.load();
  }

  searchChanged(value: string): void {
    this.search = value;
    this.search$.next(value.trim());
  }

  pageChanged(event: { page: number }): void {
    if (event.page === this.page && this.result?.page === event.page) return;
    this.page = event.page;
    this.load();
  }

  selectTrendCurrency(currency: string): void {
    this.trendCurrency = currency;
    this.buildChart();
  }

  initials(name: string): string {
    const parts = (name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return '?';
    return (parts[0][0] + (parts[1]?.[0] || '')).toUpperCase();
  }

  private periodStart(): string | undefined {
    const now = new Date();
    switch (this.period) {
      case 'MONTH':
        return new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
      case 'QUARTER':
        return new Date(now.getFullYear(), now.getMonth() - 2, 1).toISOString();
      case 'YEAR':
        return new Date(now.getFullYear(), 0, 1).toISOString();
      default:
        return undefined;
    }
  }

  private apply(result: TenantSalesResult): void {
    this.result = result;
    if (!result.trendCurrencies.includes(this.trendCurrency)) {
      this.trendCurrency = result.trendCurrencies[0] ?? '';
    }
    this.buildChart();
  }

  private buildChart(): void {
    const trend = this.result?.trend ?? [];
    if (!this.trendCurrency || !trend.length) {
      this.trendChart = undefined;
      return;
    }

    const locale = this.translate.currentLang === 'ar' ? 'ar-EG' : 'en';
    const monthFormat = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' });
    const amountFormat = new Intl.NumberFormat(locale, { maximumFractionDigits: 0 });
    const currency = this.trendCurrency;

    this.trendChart = {
      chart: { height: 320, type: 'area', toolbar: { show: false }, zoom: { enabled: false } },
      dataLabels: { enabled: false },
      stroke: { curve: 'smooth', width: 3 },
      series: [
        {
          name: `${this.translate.instant('DASHBOARD.SALES.SERIES')} (${currency})`,
          data: trend.map((p) => p.amounts.find((a) => a.currency === currency)?.amount ?? 0),
        },
      ],
      xaxis: {
        categories: trend.map((p) => monthFormat.format(new Date(p.year, p.month - 1, 1))),
        labels: { style: { fontSize: '14px' } },
      },
      yaxis: {
        labels: { style: { fontSize: '14px' }, formatter: (value: number) => amountFormat.format(value) },
      },
      tooltip: { y: { formatter: (value: number) => `${amountFormat.format(value)} ${currency}` } },
      colors: [getComputedStyle(document.body).getPropertyValue('--bs-emphasis-color').trim() || '#1f1f1f'],
      fill: { type: 'gradient', gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.05 } },
      legend: { show: false },
    };
  }
}
