import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ONLINE_PAYMENTS_ADMIN_URLS } from "src/app/utiltis/urls";

export enum OnlinePaymentStatus {
  Pending = 1,
  Paid = 2,
  Failed = 3,
  Expired = 4,
  NeedsReview = 5,
}

export enum OnlinePaymentEventKind {
  Created = 1,
  CheckoutFailed = 2,
  Callback = 3,
  Inquiry = 4,
  InquiryFailed = 5,
  Paid = 6,
  NeedsReview = 7,
  Failed = 8,
  Expired = 9,
  ReceiptQueued = 10,
  CheckoutCreated = 11,
  SettlementFailed = 12,
  Cancelled = 13,
  AdminRecheck = 14,
}

export interface PaymentGatewayField {
  key: string;
  label: string;
  secret: boolean;
  isSet: boolean;
  hint: string | null;
}

export interface PaymentGatewaySettings {
  provider: string;
  displayName: string;
  enabled: boolean;
  ready: boolean;
  callbackUrl: string;
  currencies: string[];
  fields: PaymentGatewayField[];
}

export interface OnlinePaymentSettings {
  activeProvider: string | null;
  gateways: PaymentGatewaySettings[];
}

export interface UpdateOnlinePaymentSettings {
  enabled: boolean;
  credentials: Record<string, string>;
}

export interface OnlinePaymentRow {
  id: number;
  reference: string;
  provider: string;
  tenantId: string | null;
  tenantTitle: string | null;
  status: OnlinePaymentStatus;
  studentId: number;
  studentName: string;
  studentEmail: string | null;
  itemTitle: string;
  amount: number;
  currencyCode: string;
  paidAmount: number | null;
  providerMethod: string | null;
  providerReference: string | null;
  voucher: string | null;
  createdAt: string;
  paidAt: string | null;
  checkedAt: string | null;
  note: string | null;
}

export interface OnlinePaymentEvent {
  kind: OnlinePaymentEventKind;
  detail: string | null;
  at: string;
}

export interface OnlinePaymentDetail {
  payment: OnlinePaymentRow;
  events: OnlinePaymentEvent[];
}

export interface PagedOnlinePayments {
  items: OnlinePaymentRow[];
  totalCount: number;
}

@Injectable({ providedIn: "root" })
export class OnlinePaymentsAdminService {
  constructor(private http: HttpClient) {}

  getSettings(tenantId: string): Observable<OnlinePaymentSettings> {
    return this.http.get<OnlinePaymentSettings>(ONLINE_PAYMENTS_ADMIN_URLS.SETTINGS(tenantId));
  }

  saveSettings(tenantId: string, provider: string, payload: UpdateOnlinePaymentSettings): Observable<OnlinePaymentSettings> {
    return this.http.put<OnlinePaymentSettings>(ONLINE_PAYMENTS_ADMIN_URLS.GATEWAY_SETTINGS(tenantId, provider), payload);
  }

  search(tenantId: string, status: OnlinePaymentStatus | null, page: number, size: number): Observable<PagedOnlinePayments> {
    let params = new HttpParams().set("tenantId", tenantId).set("page", page).set("size", size);
    if (status) params = params.set("status", status);
    return this.http.get<PagedOnlinePayments>(ONLINE_PAYMENTS_ADMIN_URLS.LIST, { params });
  }

  detail(id: number): Observable<OnlinePaymentDetail> {
    return this.http.get<OnlinePaymentDetail>(ONLINE_PAYMENTS_ADMIN_URLS.DETAIL(id));
  }

  recheck(id: number): Observable<OnlinePaymentDetail> {
    return this.http.post<OnlinePaymentDetail>(ONLINE_PAYMENTS_ADMIN_URLS.RECHECK(id), {});
  }
}
