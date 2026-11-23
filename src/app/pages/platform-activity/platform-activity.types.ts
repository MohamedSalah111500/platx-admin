export enum PlatformState {
  Never = 0,
  Active = 1,
  Quiet = 2,
  Dormant = 3,
}

export interface PlatformActivityRow {
  tenantId: string;
  title: string;
  domain: string | null;
  isActive: boolean;
  adminEmail: string | null;
  adminName: string | null;
  students: number;
  signInsToday: number;
  signInsInWindow: number;
  usersInWindow: number;
  newStudents: number;
  enrollments: number;
  lessonsCompleted: number;
  examsTaken: number;
  homeworkSubmissions: number;
  liveClasses: number;
  messagesSent: number;
  openedToday: boolean;
  actions: number;
  lastActivityAt: string | null;
  daysSinceActivity: number | null;
  state: PlatformState;
  topActivity: string;
}

export interface PlatformActivityResult {
  days: number;
  generatedAt: string;
  totalPlatforms: number;
  openedToday: number;
  signInsToday: number;
  activeCount: number;
  quietCount: number;
  dormantCount: number;
  neverCount: number;
  newStudents: number;
  enrollments: number;
  platforms: PlatformActivityRow[];
}

export interface SignInEntry {
  at: string;
  userId: string;
  name: string;
  email: string;
  role: string;
  source: number;
  tenantId: string | null;
  tenantTitle: string;
}

export interface SignInLogResult {
  days: number;
  totalCount: number;
  page: number;
  size: number;
  uniqueUsers: number;
  webCount: number;
  mobileCount: number;
  items: SignInEntry[];
}

export interface PlatformGroup {
  key: string;
  icon: string;
  tone: string;
  rows: PlatformActivityRow[];
}

export interface RecentUser {
  name: string;
  email: string;
  tenantTitle: string;
  lastLoginAt: string | null;
}

export interface EngagementSummary {
  totalUsers: number;
  activeUsers7d: number;
  activeUsers30d: number;
  recentActiveUsers: RecentUser[];
}

export interface AuditLogEntry {
  id: string;
  at: string;
  action: string;
  entityType: string;
  entityId: string | null;
  entityName: string | null;
  details: string | null;
  source: number;
  userId: string | null;
  actorName: string | null;
  actorEmail: string | null;
  actorRole: string;
  tenantId: string | null;
  tenantTitle: string | null;
}

export interface AuditLogResult {
  days: number;
  retentionDays: number;
  totalCount: number;
  page: number;
  size: number;
  items: AuditLogEntry[];
}

export interface AuditLogQuery {
  tenantId: string;
  days: number;
  entityType: string;
  search: string;
  page: number;
  size: number;
}
