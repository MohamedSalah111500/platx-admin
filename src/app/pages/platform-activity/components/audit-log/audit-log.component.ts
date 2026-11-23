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

interface AuditRow {
  id: string;
  when: string;
  exactTime: string;
  platform: string;
  sentence: string;
  note: string;
  source: string;
}

const SELF_ACTIONS = ["Login", "DeleteOwnAccount"];
const GROUP_ACTIONS = ["AddToGroup", "RemoveFromGroup", "MoveToGroup", "AddToSubGroup", "RemoveFromSubGroup", "MoveToSubGroup"];
const ITEM_ACTIONS = ["Create", "Update", "Delete", "Publish", "Unpublish"];
const KNOWN_ACTIONS = [
  ...ITEM_ACTIONS,
  ...SELF_ACTIONS,
  ...GROUP_ACTIONS,
  "StartDraft",
  "Submit",
  "Grade",
  "AddRoles",
  "RemoveRoles",
  "UpdatePermissions",
  "RemoveDevice",
];
const PREFIX = "PLATFORM_ACTIVITY.AUDIT.";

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
    "Account",
  ];

  query: AuditLogQuery = { tenantId: "", days: 14, entityType: "", search: "", page: 1, size: 50 };

  tenants: TenantOption[] = [];
  loading = true;
  refreshing = false;
  loadError = false;
  log?: AuditLogResult;
  rows: AuditRow[] = [];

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

    this.translate.onLangChange.pipe(takeUntil(this.destroy$)).subscribe(() => this.buildRows());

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
        this.buildRows();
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

  typeLabel(type: string): string {
    return this.t(`TYPE_${type.toUpperCase()}`);
  }

  private buildRows(): void {
    const now = Date.now();
    this.rows = (this.log?.items || []).map((entry) => ({
      id: entry.id,
      when: this.relativeTime(entry.at, now),
      exactTime: this.formatDate(entry.at, true),
      platform: entry.tenantTitle || "—",
      sentence: this.sentence(entry),
      note: this.note(entry),
      source: this.t(`SOURCE_${entry.source === 1 || entry.source === 2 || entry.source === 3 ? entry.source : 0}`),
    }));
  }

  private sentence(entry: AuditLogEntry): string {
    const action = KNOWN_ACTIONS.includes(entry.action) ? entry.action : "Other";
    const details = (entry.details || "").trim();
    const params: Record<string, string> = { actor: this.actor(entry), item: this.item(entry), details };

    if (GROUP_ACTIONS.includes(action) && !details) {
      params["details"] = this.t("UNKNOWN_GROUP");
    }

    if (action === "Grade") {
      const [student, score] = details.split(" · ").map((part) => part.trim());
      params["student"] = student || "—";
      params["score"] = score || "";
      return this.t(score ? "SENTENCE_GRADE_SCORE" : "SENTENCE_GRADE", params);
    }

    return this.t(`SENTENCE_${action.toUpperCase()}`, params);
  }

  private actor(entry: AuditLogEntry): string {
    const role = entry.actorRole ? this.t(`ROLE_${entry.actorRole.toUpperCase()}`, undefined, "") : "";
    const name =
      (entry.actorName || "").trim() ||
      (SELF_ACTIONS.includes(entry.action) ? (entry.entityName || "").trim() : "");

    if (name) return role ? `${name} (${role})` : name;
    return role || this.t("DELETED_USER");
  }

  private item(entry: AuditLogEntry): string {
    const noun = this.t(`NOUN_${(entry.entityType || "").toUpperCase()}`, undefined, this.t("NOUN_OTHER"));
    const name = (entry.entityName || "").trim();
    return name ? `${noun} «${name}»` : noun;
  }

  private note(entry: AuditLogEntry): string {
    const details = (entry.details || "").trim();
    if (!details) return "";
    if (details.includes("@")) return details;
    if (ITEM_ACTIONS.includes(entry.action)) return this.t("IN_CONTEXT", { name: details });
    return "";
  }

  private relativeTime(at: string, now: number): string {
    const minutes = Math.floor((now - new Date(at).getTime()) / 60000);
    if (minutes < 1) return this.t("JUST_NOW");
    if (minutes < 60) return this.t(this.countKey("MIN", minutes), { n: String(minutes) });
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return this.t(this.countKey("HOUR", hours), { n: String(hours) });
    return this.formatDate(at, false);
  }

  private countKey(unit: string, n: number): string {
    if (n === 1) return `${unit}_1`;
    if (n === 2) return `${unit}_2`;
    return n <= 10 ? `${unit}_FEW` : `${unit}_MANY`;
  }

  private formatDate(at: string, withYear: boolean): string {
    const date = new Date(at);
    const locale = this.translate.currentLang === "ar" ? "ar-EG" : "en-GB";
    const sameYear = date.getFullYear() === new Date().getFullYear();
    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "long",
      year: withYear || !sameYear ? "numeric" : undefined,
      hour: "numeric",
      minute: "2-digit",
    }).format(date);
  }

  private t(key: string, params?: Record<string, string>, fallback?: string): string {
    const full = PREFIX + key;
    const text = this.translate.instant(full, params);
    return text === full ? fallback ?? "" : text;
  }
}
