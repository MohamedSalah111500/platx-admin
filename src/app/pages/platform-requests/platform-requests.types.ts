export enum PlatformRequestStatus {
  Pending = 1,
  Approved = 2,
  Rejected = 3,
}

export interface PlatformRequest {
  id: number;
  createdAt: string;
  requestedByName: string;
  title: string;
  domain: string;
  teacherName: string;
  teacherEmail: string;
  subscriptionAmount: number | null;
  status: PlatformRequestStatus;
  decidedAt: string | null;
  rejectReason: string | null;
  createdTenantId: string | null;
}

export interface PlatformRequestPayload {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  title: string;
  domain: string;
  description: string | null;
  isActive: boolean;
  quotaAI: number | null;
  subscriptionPlanId: number | null;
  subscriptionAmount: number | null;
  subscriptionDurationDays: number | null;
  limitOverrides: string | null;
  whatsAppCountries: string | null;
}

export interface PlatformRequestDetails extends PlatformRequest {
  payload: PlatformRequestPayload;
  hasLogo: boolean;
  hasCover: boolean;
}

export interface PlatformRequestPage {
  items: PlatformRequest[];
  totalCount: number;
}
