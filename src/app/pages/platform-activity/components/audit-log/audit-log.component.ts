import { Component, OnDestroy, OnInit } from "@angular/core";
import { TranslateService } from "@ngx-translate/core";
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from "rxjs";
import { TenantService } from "src/app/pages/tenant/services/tenantService.service";
import { PlatformActivityService } from "../../platform-activity.service";
import { AuditLogEntry, AuditLogQuery, AuditLogResult } from "../../platform-activity.types";

interface TenantOption {
  id: string;
  title: string;
}

@Component({
  selector: "app-audit-log",
  templateUrl: "./audit-log.component.html",
})
export class AuditLogComponent implements OnInit, OnDestroy {
  breadCrumbItems = [
    { label: "PLATFORM_ACTIVITY.TITLE" },
    { label: "PLATFORM_ACTIVITY.AUDIT.TITLE", active: true },
  ];

  readonly periods = [1, 7, 14];
  readonly entityTypes = [
    "Account",
    "Student",
    "Staff",
    "Group",
    "SubGroup",
    "Homework",
    "Exam",
    "Course",
    "CourseSection",
    "CourseLesson",
    "LiveClassroom",
    "ClassSession",
    "Event",
    "News",
    "File",
    "AccountingEntry",
    "StoreProduct",
    "EnrollmentToken",
  ];

  query: AuditLogQuery = { tenantId: "", days: 14, entityType: "", search: "", page: 1, size: 50 };

  tenants: TenantOption[] = [];
  loading = true;
  refreshing = false;
  loadError = false;
  log?: AuditLogResult;

  private search$ = new Subject<string>();
  private destroy$ = new Subject<void>();

  constructor(
    private service: PlatformActivityService,
    private tenantService: TenantService,
    private translate: TranslateService
  ) {}

  ngOnInit(): void {
    this.search$
      .pipe(debounceTime(350), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe(() => this.applyFilters());

    this.loadTenants();
    this.load();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadTenants(): void {
    this.tenantService.getAllTenants(1, 1000).subscribe({
      next: (res) =>
        (this.tenants = (res.items || [])
          .filter((t) => !!t.id)
          .map((t) => ({ id: t.id as string, title: t.title || t.domain || (t.id as string) }))
          .sort((a, b) => a.title.localeCompare(b.title))),
      error: () => (this.tenants = []),
    });
  }

  load(): void {
    if (this.log) {
      this.refreshing = true;
    } else {
      this.loading = true;
    }

    this.service.auditLogs(this.query).subscribe({
      next: (log) => {
        this.log = log;
        this.loadError = false;
        this.loading = false;
        this.refreshing = false;
      },
      error: () => {
        this.loading = false;
        this.refreshing = false;
        this.loadError = true;
      },
    });
  }

  selectPeriod(days: number): void {
    if (this.query.days === days) return;
    this.query.days = days;
    this.applyFilters();
  }

  onSearch(value: string): void {
    this.search$.next(value);
  }

  applyFilters(): void {
    this.query.page = 1;
    this.load();
  }

  pageChanged(event: { page: number }): void {
    if (this.log?.page === event.page) return;
    this.query.page = event.page;
    this.load();
  }

  actionLabel(entry: AuditLogEntry): string {
    return this.label("ACTION", entry.action);
  }

  entityLabel(type: string): string {
    return this.label("ENTITY", type);
  }

  roleLabel(entry: AuditLogEntry): string {
    return entry.actorRole ? this.label("ROLE", entry.actorRole) : "";
  }

  sourceLabel(entry: AuditLogEntry): string {
    return this.label("SOURCE", String(entry.source ?? 0));
  }

  private label(group: string, value: string): string {
    const key = `PLATFORM_ACTIVITY.AUDIT.${group}_${(value || "").toUpperCase()}`;
    const text = this.translate.instant(key);
    return text === key ? value || "—" : text;
  }
}
