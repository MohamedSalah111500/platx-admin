import { environment } from "src/environments/environment";

const AUTH_BASE = "api/Auth/";
const TENANT_BASE = "api/Tenant";
const PLATX_CONTACT_BASE = "api/PlatxContact";
const FILE_MANAGER_BASE = "api/Attachements";
const GENERAL_FILE_BASE = "api/Files";
const SUBSCRIPTION_PLANS_BASE = "api/admin/subscription-plans";
const TENANT_SUBSCRIPTIONS_BASE = "api/TenantSubscriptions";
const RENEWAL_REQUESTS_BASE = "api/RenewalRequests";
const TENANT_INSTALLMENTS_BASE = "api/TenantInstallments";
const SUBSCRIPTION_LIMITS_BASE = "api/SubscriptionLimits";
const COMPANY_ANALYTICS_BASE = "api/admin/CompanyAnalytics";
const CRM_BASE = "api/Crm";


export const AUTH_URLS = {
  LOGIN: `${environment.apiURL.concat(AUTH_BASE)}login`,
  REGISTRATION: `${environment.apiURL.concat(AUTH_BASE)}register`,
  FORGOT_PASSWORD: `${environment.apiURL.concat(AUTH_BASE)}forgot-password`,
  VERIFY_RESET_CODE: `${environment.apiURL.concat(AUTH_BASE)}verify-otp-reset-password`,
  SENSITIVE_ACTION_OTP: `${environment.apiURL.concat(AUTH_BASE)}sensitive-action-otp`,
  RESET_PASSWORD: `${environment.apiURL.concat(AUTH_BASE)}reset-password`,
};


export const FILE_MANAGER_URLS = {
  CREATE: `${environment.apiURL.concat(FILE_MANAGER_BASE)}`,
  CREATE_GENERAL_FILE: `${environment.apiURL.concat(GENERAL_FILE_BASE)}`,
  GET_ALL: `${environment.apiURL.concat(FILE_MANAGER_BASE)}`,
  GET_SIZE: `${environment.apiURL.concat(
    FILE_MANAGER_BASE
  )}/GetAttachementsSize`,
  UPDATE: `${environment.apiURL.concat(FILE_MANAGER_BASE)}`,
  GET_DOWNLOAD_FILE: (id: number) =>
    `${environment.apiURL.concat(FILE_MANAGER_BASE)}/DownloadFile/${id}`,
  DELETE: (id: string) =>
    `${environment.apiURL.concat(FILE_MANAGER_BASE)}/${id}`,
};

export const TENANT_URLS = {
  CREATE: `${environment.apiURL.concat(TENANT_BASE)}`,
  GET_ALL: `${environment.apiURL.concat(TENANT_BASE)}`,
  UPDATE: `${environment.apiURL.concat(TENANT_BASE)}`,
  GET_BY_ID: (id: string) => `${environment.apiURL.concat(TENANT_BASE)}/${id}`,
  VALIDATE_DOMAIN: (domain: string) => `${environment.apiURL.concat(TENANT_BASE)}/validate?domain=${encodeURIComponent(domain)}`,
  LANDING_THEME: (id: string) => `${environment.apiURL.concat(TENANT_BASE)}/${id}/landing-theme`,
  DELETE: (id: string) => `${environment.apiURL.concat(TENANT_BASE)}/${id}`,
  ACTIVATE: (id: string) =>
    `${environment.apiURL.concat(TENANT_BASE)}/ActivateTenant/${id}`,
  DEACTIVATE: (id: string) =>
    `${environment.apiURL.concat(TENANT_BASE)}/DeActivateTenant/${id}`,
  UPDATE_QUOTA: () =>
    `${environment.apiURL.concat(TENANT_BASE)}/UpdateTenantQuotaAI`,
  FULL_DELETE: (id: string) =>
    `${environment.apiURL.concat(TENANT_BASE)}/full-delete/${id}`,
  DOMAINS: (tenantId: string) =>
    `${environment.apiURL.concat(TENANT_BASE)}/${tenantId}/domains`,
  ADD_DOMAIN: `${environment.apiURL.concat(TENANT_BASE)}/domains`,
  SET_PRIMARY_DOMAIN: (id: number) =>
    `${environment.apiURL.concat(TENANT_BASE)}/domains/${id}/primary`,
  DELETE_DOMAIN: (id: number) =>
    `${environment.apiURL.concat(TENANT_BASE)}/domains/${id}`,
};

export const SUBSCRIPTION_PLANS_URLS = {
  GET_ALL: `${environment.apiURL.concat(SUBSCRIPTION_PLANS_BASE)}`,
  GET_ALL_INCLUDING_CUSTOM: `${environment.apiURL.concat(SUBSCRIPTION_PLANS_BASE)}/including-custom`,
  GET_BY_ID: (id: number) => `${environment.apiURL.concat(SUBSCRIPTION_PLANS_BASE)}/${id}`,
  CREATE: `${environment.apiURL.concat(SUBSCRIPTION_PLANS_BASE)}`,
  UPDATE: (id: number) => `${environment.apiURL.concat(SUBSCRIPTION_PLANS_BASE)}/${id}`,
  DELETE: (id: number) => `${environment.apiURL.concat(SUBSCRIPTION_PLANS_BASE)}/${id}`,
};

export const TENANT_SUBSCRIPTIONS_URLS = {
  GET_CURRENT: (tenantId: string) =>
    `${environment.apiURL.concat(TENANT_SUBSCRIPTIONS_BASE)}/tenant/${tenantId}/current`,
  GET_HISTORY: (tenantId: string) =>
    `${environment.apiURL.concat(TENANT_SUBSCRIPTIONS_BASE)}/tenant/${tenantId}/history`,
  ASSIGN: (tenantId: string) =>
    `${environment.apiURL.concat(TENANT_SUBSCRIPTIONS_BASE)}/tenant/${tenantId}/assign`,
  EXTEND: (subscriptionId: number) =>
    `${environment.apiURL.concat(TENANT_SUBSCRIPTIONS_BASE)}/${subscriptionId}/extend`,
};

export const TENANT_INSTALLMENTS_URLS = {
  GET_BY_TENANT: (tenantId: string) =>
    `${environment.apiURL.concat(TENANT_INSTALLMENTS_BASE)}/tenant/${tenantId}`,
  CREATE: (tenantId: string) =>
    `${environment.apiURL.concat(TENANT_INSTALLMENTS_BASE)}/tenant/${tenantId}`,
  UPDATE: (id: number) => `${environment.apiURL.concat(TENANT_INSTALLMENTS_BASE)}/${id}`,
  DELETE: (id: number) => `${environment.apiURL.concat(TENANT_INSTALLMENTS_BASE)}/${id}`,
  MARK_PAID: (id: number) => `${environment.apiURL.concat(TENANT_INSTALLMENTS_BASE)}/${id}/mark-paid`,
  MARK_UNPAID: (id: number) => `${environment.apiURL.concat(TENANT_INSTALLMENTS_BASE)}/${id}/mark-unpaid`,
  GET_DUE: `${environment.apiURL.concat(TENANT_INSTALLMENTS_BASE)}/due`,
  SET_TOTAL_AMOUNT: (tenantId: string) =>
    `${environment.apiURL.concat(TENANT_INSTALLMENTS_BASE)}/tenant/${tenantId}/total-amount`,
  GENERATE_PLAN: (tenantId: string) =>
    `${environment.apiURL.concat(TENANT_INSTALLMENTS_BASE)}/tenant/${tenantId}/plan`,
  SUMMARY: (tenantId: string) =>
    `${environment.apiURL.concat(TENANT_INSTALLMENTS_BASE)}/tenant/${tenantId}/summary`,
};

export const RENEWAL_REQUESTS_URLS = {
  GET_PAGED: `${environment.apiURL.concat(RENEWAL_REQUESTS_BASE)}`,
  GET_BY_ID: (id: number) => `${environment.apiURL.concat(RENEWAL_REQUESTS_BASE)}/${id}`,
  HANDLE: (id: number) => `${environment.apiURL.concat(RENEWAL_REQUESTS_BASE)}/${id}/handle`,
};

export const SUBSCRIPTION_LIMITS_URLS = {
  DEFINITIONS: `${environment.apiURL.concat(SUBSCRIPTION_LIMITS_BASE)}/definitions`,
  PLAN_LIMITS: (planId: number) => `${environment.apiURL.concat(SUBSCRIPTION_LIMITS_BASE)}/plans/${planId}`,
  TENANT_DASHBOARD: (tenantId: string) => `${environment.apiURL.concat(SUBSCRIPTION_LIMITS_BASE)}/tenants/${tenantId}/dashboard`,
  TENANT_OVERRIDES: (tenantId: string) => `${environment.apiURL.concat(SUBSCRIPTION_LIMITS_BASE)}/tenants/${tenantId}/overrides`,
  SET_OVERRIDE: `${environment.apiURL.concat(SUBSCRIPTION_LIMITS_BASE)}/tenants/overrides`,
  REMOVE_OVERRIDE: (tenantId: string, key: string) =>
    `${environment.apiURL.concat(SUBSCRIPTION_LIMITS_BASE)}/tenants/${tenantId}/overrides/${key}`,
};

export const ONLINE_PAYMENTS_ADMIN_URLS = {
  SETTINGS: (tenantId: string) => `${environment.apiURL}api/payments/online/admin/tenants/${tenantId}/settings`,
  GATEWAY_SETTINGS: (tenantId: string, provider: string) =>
    `${environment.apiURL}api/payments/online/admin/tenants/${tenantId}/settings/${encodeURIComponent(provider)}`,
  LIST: `${environment.apiURL}api/payments/online/admin`,
  DETAIL: (id: number) => `${environment.apiURL}api/payments/online/admin/${id}`,
  RECHECK: (id: number) => `${environment.apiURL}api/payments/online/admin/${id}/recheck`,
};

export const WHATSAPP_ADMIN_URLS = {
  COUNTRIES: (tenantId: string) => `${environment.apiURL}api/whatsapp/admin/tenants/${tenantId}/countries`,
};

export const PLATX_CONTACT_URLS = {
  GET_CONTACT: `${environment.apiURL
    .concat(PLATX_CONTACT_BASE)
    .concat("/GetContactDetailsList")}`,
    DELETE: (id: string) => `${environment.apiURL.concat(PLATX_CONTACT_BASE)}/${id}`,
};

export const COMPANY_ANALYTICS_URLS = {
  OVERVIEW: `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/overview`,
  GROWTH: (months: number) =>
    `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/growth?months=${months}`,
  ACTIVITY: `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/activity`,
  ENGAGEMENT: (recentTake: number, topTake: number) =>
    `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/engagement?recentTake=${recentTake}&topTake=${topTake}`,
  REVENUE: `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/revenue`,
  TENANT_STATS: `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/tenant-stats`,
  TENANT_ACTIVITY: (days: number) =>
    `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/tenant-activity?days=${days}`,
  TENANT_BREAKDOWN: (days: number) =>
    `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/tenant-breakdown?days=${days}`,
  PLATFORM_ACTIVITY: (days: number) =>
    `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/platform-activity?days=${days}`,
  SIGN_INS: (days: number, page: number, size: number) =>
    `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/sign-ins?days=${days}&page=${page}&size=${size}`,
  AUDIT_LOGS: `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/audit-logs`,
  COLLECTIONS: (trendMonths: number, topOverdueTake: number) =>
    `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/collections?trendMonths=${trendMonths}&topOverdueTake=${topOverdueTake}`,
  TENANT_SALES: `${environment.apiURL.concat(COMPANY_ANALYTICS_BASE)}/tenant-sales`,
};

export const EXTERNAL_USAGE_URLS = {
  USAGE: (days: number) =>
    `${environment.apiURL.concat("api/admin/ExternalUsage")}?days=${days}`,
  RATES: `${environment.apiURL.concat("api/admin/ExternalUsage")}/rates`,
};

export const CRM_URLS = {
  LEADS: `${environment.apiURL.concat(CRM_BASE)}/leads`,
  LEAD: (id: number) => `${environment.apiURL.concat(CRM_BASE)}/leads/${id}`,
  LEAD_STATUS: (id: number) => `${environment.apiURL.concat(CRM_BASE)}/leads/${id}/status`,
  LEAD_ASSIGN: (id: number) => `${environment.apiURL.concat(CRM_BASE)}/leads/${id}/assign`,
  LEAD_ACTIVITIES: (id: number) => `${environment.apiURL.concat(CRM_BASE)}/leads/${id}/activities`,
  IMPORT: `${environment.apiURL.concat(CRM_BASE)}/leads/import`,
  STATS: `${environment.apiURL.concat(CRM_BASE)}/stats`,
  PIPELINE: `${environment.apiURL.concat(CRM_BASE)}/pipeline`,
  AGENTS: `${environment.apiURL.concat(CRM_BASE)}/agents`,
  AGENT: (id: string) => `${environment.apiURL.concat(CRM_BASE)}/agents/${id}`,
  AGENT_RESET_PASSWORD: (id: string) => `${environment.apiURL.concat(CRM_BASE)}/agents/${id}/reset-password`,
  AGENT_PAGES: (id: string) => `${environment.apiURL.concat(CRM_BASE)}/agents/${id}/pages`,
  REPORT_TEAM: `${environment.apiURL.concat(CRM_BASE)}/reports/team`,
  REPORT_ACTIVITY: `${environment.apiURL.concat(CRM_BASE)}/reports/activity`,
  APPOINTMENTS: `${environment.apiURL.concat(CRM_BASE)}/appointments`,
  AI_INSIGHTS_ASK: `${environment.apiURL.concat(CRM_BASE)}/ai-insights/ask`,
  APPOINTMENT_REMINDER: (leadId: number) =>
    `${environment.apiURL.concat(CRM_BASE)}/leads/${leadId}/schedule-reminder`,
};
