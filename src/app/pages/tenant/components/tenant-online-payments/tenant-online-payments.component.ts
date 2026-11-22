import { Component, Input, OnChanges, SimpleChanges } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { ToastrService } from "ngx-toastr";
import {
  OnlinePaymentDetail,
  OnlinePaymentEventKind,
  OnlinePaymentRow,
  OnlinePaymentSettings,
  OnlinePaymentStatus,
  PaymentGatewayField,
  PaymentGatewaySettings,
  OnlinePaymentsAdminService,
} from "../../services/online-payments.service";

const PageSize = 10;

@Component({
  selector: "platx-tenant-online-payments",
  templateUrl: "./tenant-online-payments.component.html",
})
export class TenantOnlinePaymentsComponent implements OnChanges {
  @Input() tenantId!: string;

  readonly Status = OnlinePaymentStatus;
  readonly EventKind = OnlinePaymentEventKind;
  readonly statuses = [OnlinePaymentStatus.Paid, OnlinePaymentStatus.Pending, OnlinePaymentStatus.NeedsReview, OnlinePaymentStatus.Failed, OnlinePaymentStatus.Expired];
  readonly pageSize = PageSize;

  settings: OnlinePaymentSettings | null = null;
  provider = "";
  enabled = false;
  values: Record<string, string> = {};
  loading = false;
  failed = false;
  saving = false;

  rows: OnlinePaymentRow[] = [];
  total = 0;
  page = 1;
  status: OnlinePaymentStatus | null = null;
  listLoading = false;

  detail: OnlinePaymentDetail | null = null;
  detailLoading = false;
  rechecking = false;

  constructor(
    private payments: OnlinePaymentsAdminService,
    private toastr: ToastrService,
    private translate: TranslateService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["tenantId"] && this.tenantId) {
      this.load();
      this.loadPayments(1);
    }
  }

  get gateway(): PaymentGatewaySettings | null {
    return this.settings?.gateways.find((g) => g.provider === this.provider) ?? null;
  }

  get activeGateway(): PaymentGatewaySettings | null {
    return this.settings?.gateways.find((g) => g.provider === this.settings?.activeProvider) ?? null;
  }

  get dirty(): boolean {
    const gateway = this.gateway;
    return !!gateway && (this.enabled !== gateway.enabled || Object.values(this.values).some((value) => !!value.trim()));
  }

  get canEnable(): boolean {
    return !!this.gateway && this.gateway.fields.every((field) => field.isSet || !!this.values[field.key]?.trim());
  }

  get replacesActive(): boolean {
    return this.enabled && !!this.activeGateway && this.activeGateway.provider !== this.provider;
  }

  selectProvider(provider: string): void {
    this.provider = provider;
    this.resetForm();
  }

  fieldLabel(field: PaymentGatewayField): string {
    const key = `ONLINE_PAYMENTS.FIELDS.${field.key}`;
    const text = this.translate.instant(key);
    return text === key ? field.label : text;
  }

  load(): void {
    this.loading = true;
    this.failed = false;
    this.payments.getSettings(this.tenantId).subscribe({
      next: (settings) => this.apply(settings),
      error: () => {
        this.loading = false;
        this.failed = true;
      },
    });
  }

  save(): void {
    if (!this.dirty || this.saving || (this.enabled && !this.canEnable)) return;
    const credentials = Object.fromEntries(
      Object.entries(this.values)
        .map(([key, value]) => [key, value.trim()] as const)
        .filter(([, value]) => !!value)
    );
    this.saving = true;
    this.payments
      .saveSettings(this.tenantId, this.provider, { enabled: this.enabled, credentials })
      .subscribe({
        next: (settings) => {
          this.saving = false;
          this.apply(settings);
          this.toastr.success(this.translate.instant("ONLINE_PAYMENTS.SAVED"));
        },
        error: () => (this.saving = false),
      });
  }

  reset(): void {
    this.resetForm();
  }

  copyCallback(): void {
    if (!this.gateway) return;
    navigator.clipboard?.writeText(this.gateway.callbackUrl).then(() => this.toastr.success(this.translate.instant("ONLINE_PAYMENTS.COPIED")));
  }

  filter(status: OnlinePaymentStatus | null): void {
    this.status = status;
    this.loadPayments(1);
  }

  loadPayments(page: number): void {
    this.page = page;
    this.listLoading = true;
    this.payments.search(this.tenantId, this.status, page, PageSize).subscribe({
      next: ({ items, totalCount }) => {
        this.rows = items;
        this.total = totalCount;
        this.listLoading = false;
      },
      error: () => (this.listLoading = false),
    });
  }

  get pages(): number {
    return Math.max(1, Math.ceil(this.total / PageSize));
  }

  open(row: OnlinePaymentRow): void {
    if (this.detail?.payment.id === row.id) {
      this.detail = null;
      return;
    }
    this.detailLoading = true;
    this.payments.detail(row.id).subscribe({
      next: (detail) => {
        this.detail = detail;
        this.detailLoading = false;
      },
      error: () => (this.detailLoading = false),
    });
  }

  recheck(): void {
    if (!this.detail || this.rechecking) return;
    this.rechecking = true;
    this.payments.recheck(this.detail.payment.id).subscribe({
      next: (detail) => {
        this.detail = detail;
        this.rechecking = false;
        this.rows = this.rows.map((row) => (row.id === detail.payment.id ? detail.payment : row));
      },
      error: () => (this.rechecking = false),
    });
  }

  statusClass(status: OnlinePaymentStatus): string {
    switch (status) {
      case OnlinePaymentStatus.Paid:
        return "bg-success-subtle text-success";
      case OnlinePaymentStatus.Pending:
        return "bg-info-subtle text-info";
      case OnlinePaymentStatus.NeedsReview:
        return "bg-danger-subtle text-danger";
      default:
        return "bg-secondary-subtle text-secondary";
    }
  }

  canRecheck(status: OnlinePaymentStatus): boolean {
    return status !== OnlinePaymentStatus.NeedsReview;
  }

  statusKey(status: OnlinePaymentStatus): string {
    return `ONLINE_PAYMENTS.STATUS.${OnlinePaymentStatus[status]}`;
  }

  eventKey(kind: OnlinePaymentEventKind): string {
    return `ONLINE_PAYMENTS.EVENT.${OnlinePaymentEventKind[kind]}`;
  }

  private apply(settings: OnlinePaymentSettings): void {
    this.settings = settings;
    if (!settings.gateways.some((g) => g.provider === this.provider))
      this.provider = settings.activeProvider ?? settings.gateways[0]?.provider ?? "";
    this.resetForm();
    this.loading = false;
  }

  private resetForm(): void {
    this.enabled = this.gateway?.enabled ?? false;
    this.values = Object.fromEntries((this.gateway?.fields ?? []).map((field) => [field.key, ""]));
  }
}
