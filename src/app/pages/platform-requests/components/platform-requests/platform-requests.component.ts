import { Component, OnDestroy, OnInit, TemplateRef } from "@angular/core";
import { Router } from "@angular/router";
import { TranslateService } from "@ngx-translate/core";
import { BsModalRef, BsModalService } from "ngx-bootstrap/modal";
import { ToastrService } from "ngx-toastr";
import { CurrentUserService } from "src/app/core/services/current-user.service";
import { limitName } from "src/app/shared/limit-catalog";
import { PlatformRequestsService } from "../../platform-requests.service";
import { PlatformRequest, PlatformRequestDetails, PlatformRequestStatus } from "../../platform-requests.types";

interface LimitRow {
  key: string;
  value: number;
}

@Component({
  selector: "platx-platform-requests",
  templateUrl: "./platform-requests.component.html",
})
export class PlatformRequestsComponent implements OnInit, OnDestroy {
  readonly Status = PlatformRequestStatus;
  readonly limitName = limitName;
  readonly tabs: (PlatformRequestStatus | null)[] = [
    PlatformRequestStatus.Pending,
    PlatformRequestStatus.Approved,
    PlatformRequestStatus.Rejected,
    null,
  ];
  readonly breadCrumbItems = [{ label: "PLATFORM_REQUESTS.TITLE", active: true }];
  readonly isOwner: boolean;

  items: PlatformRequest[] = [];
  totalCount = 0;
  page = 1;
  readonly size = 20;
  status: PlatformRequestStatus | null;
  loading = false;
  failed = false;

  modalRef?: BsModalRef;
  selected: PlatformRequestDetails | null = null;
  detailsLoading = false;
  logoUrl: string | null = null;
  coverUrl: string | null = null;
  limits: LimitRow[] = [];
  rejecting = false;
  rejectReason = "";
  busy = false;

  constructor(
    private requests: PlatformRequestsService,
    private modalService: BsModalService,
    private toastr: ToastrService,
    private translate: TranslateService,
    private router: Router,
    currentUser: CurrentUserService
  ) {
    this.isOwner = currentUser.isSuperAdmin;
    this.status = this.isOwner ? PlatformRequestStatus.Pending : null;
  }

  ngOnInit(): void {
    this.load();
  }

  ngOnDestroy(): void {
    this.releaseImages();
  }

  load(): void {
    this.loading = true;
    this.failed = false;
    this.requests.list(this.status, this.page, this.size).subscribe({
      next: (res) => {
        this.items = res.items ?? [];
        this.totalCount = res.totalCount ?? 0;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.failed = true;
      },
    });
  }

  setStatus(status: PlatformRequestStatus | null): void {
    this.status = status;
    this.page = 1;
    this.load();
  }

  onPageChange(event: { page: number }): void {
    this.page = event.page;
    this.load();
  }

  tabLabel(status: PlatformRequestStatus | null): string {
    return status === null ? "PLATFORM_REQUESTS.ALL" : this.statusLabel(status);
  }

  statusLabel(status: PlatformRequestStatus): string {
    return `PLATFORM_REQUESTS.STATUS.${PlatformRequestStatus[status].toUpperCase()}`;
  }

  statusClass(status: PlatformRequestStatus): string {
    switch (status) {
      case PlatformRequestStatus.Approved:
        return "bg-success-subtle text-success";
      case PlatformRequestStatus.Rejected:
        return "bg-danger-subtle text-danger";
      default:
        return "bg-warning-subtle text-warning";
    }
  }

  open(template: TemplateRef<unknown>, item: PlatformRequest): void {
    this.selected = null;
    this.limits = [];
    this.rejecting = false;
    this.rejectReason = "";
    this.releaseImages();
    this.detailsLoading = true;
    this.modalRef = this.modalService.show(template, { class: "modal-lg modal-dialog-scrollable" });
    this.modalRef.onHidden?.subscribe(() => this.releaseImages());

    this.requests.get(item.id).subscribe({
      next: (details) => {
        this.selected = details;
        this.limits = this.parseLimits(details.payload.limitOverrides);
        this.detailsLoading = false;
        if (details.hasLogo) this.loadImage(details.id, "logo");
        if (details.hasCover) this.loadImage(details.id, "cover");
      },
      error: () => {
        this.detailsLoading = false;
        this.modalRef?.hide();
        this.toastr.error(this.translate.instant("PLATFORM_REQUESTS.TOAST.LOAD_FAILED"));
      },
    });
  }

  approve(): void {
    if (!this.selected || this.busy) return;
    this.busy = true;
    this.requests.approve(this.selected.id).subscribe({
      next: () => this.decided("PLATFORM_REQUESTS.TOAST.APPROVED"),
      error: (err) => this.failedAction(err),
    });
  }

  reject(): void {
    if (!this.selected || this.busy) return;
    this.busy = true;
    this.requests.reject(this.selected.id, this.rejectReason.trim()).subscribe({
      next: () => this.decided("PLATFORM_REQUESTS.TOAST.REJECTED"),
      error: (err) => this.failedAction(err),
    });
  }

  createAnother(): void {
    this.router.navigate(["/tenant/add-edit"]);
  }

  private decided(messageKey: string): void {
    this.busy = false;
    this.modalRef?.hide();
    this.toastr.success(this.translate.instant(messageKey));
    this.load();
  }

  private failedAction(err: { error?: { message?: string } }): void {
    this.busy = false;
    this.toastr.error(err?.error?.message ?? this.translate.instant("PLATFORM_REQUESTS.TOAST.ACTION_FAILED"));
  }

  private loadImage(id: number, kind: "logo" | "cover"): void {
    this.requests.image(id, kind).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        if (kind === "logo") this.logoUrl = url;
        else this.coverUrl = url;
      },
    });
  }

  private releaseImages(): void {
    if (this.logoUrl) URL.revokeObjectURL(this.logoUrl);
    if (this.coverUrl) URL.revokeObjectURL(this.coverUrl);
    this.logoUrl = null;
    this.coverUrl = null;
  }

  private parseLimits(json: string | null): LimitRow[] {
    if (!json) return [];
    try {
      const rows = JSON.parse(json) as { limitKey: string; value: number }[];
      return rows.map((row) => ({ key: row.limitKey, value: Number(row.value) }));
    } catch {
      return [];
    }
  }
}
