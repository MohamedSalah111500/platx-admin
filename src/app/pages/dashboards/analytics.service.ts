import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { COMPANY_ANALYTICS_URLS } from "src/app/utiltis/urls";
import {
  CompanyActivity,
  CompanyEngagement,
  CompanyGrowth,
  CompanyOverview,
  CompanyCollections,
  CompanyRevenue,
  TenantStats,
  TenantActivityResult,
  TenantBreakdownResult,
  TenantSalesQuery,
  TenantSalesResult,
} from "./analytics.models";

@Injectable({
  providedIn: "root",
})
export class AnalyticsService {
  constructor(private http: HttpClient) {}

  getOverview(): Observable<CompanyOverview> {
    return this.http.get<CompanyOverview>(COMPANY_ANALYTICS_URLS.OVERVIEW);
  }

  getGrowth(months = 12): Observable<CompanyGrowth> {
    return this.http.get<CompanyGrowth>(COMPANY_ANALYTICS_URLS.GROWTH(months));
  }

  getActivity(): Observable<CompanyActivity> {
    return this.http.get<CompanyActivity>(COMPANY_ANALYTICS_URLS.ACTIVITY);
  }

  getEngagement(recentTake = 8, topTake = 5): Observable<CompanyEngagement> {
    return this.http.get<CompanyEngagement>(
      COMPANY_ANALYTICS_URLS.ENGAGEMENT(recentTake, topTake)
    );
  }

  getRevenue(): Observable<CompanyRevenue> {
    return this.http.get<CompanyRevenue>(COMPANY_ANALYTICS_URLS.REVENUE);
  }

  getCollections(trendMonths = 6, topOverdueTake = 5): Observable<CompanyCollections> {
    return this.http.get<CompanyCollections>(
      COMPANY_ANALYTICS_URLS.COLLECTIONS(trendMonths, topOverdueTake)
    );
  }

  getTenantActivity(days = 30): Observable<TenantActivityResult> {
    return this.http.get<TenantActivityResult>(
      COMPANY_ANALYTICS_URLS.TENANT_ACTIVITY(days)
    );
  }

  getTenantBreakdown(days = 30): Observable<TenantBreakdownResult> {
    return this.http.get<TenantBreakdownResult>(
      COMPANY_ANALYTICS_URLS.TENANT_BREAKDOWN(days)
    );
  }

  getTenantStats(): Observable<TenantStats> {
    return this.http.get<TenantStats>(COMPANY_ANALYTICS_URLS.TENANT_STATS);
  }

  getTenantSales(query: TenantSalesQuery): Observable<TenantSalesResult> {
    let params = new HttpParams().set("page", query.page).set("size", query.size);
    if (query.from) params = params.set("from", query.from);
    if (query.search) params = params.set("search", query.search);
    return this.http.get<TenantSalesResult>(COMPANY_ANALYTICS_URLS.TENANT_SALES, { params });
  }
}
