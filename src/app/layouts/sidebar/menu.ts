import { MenuItem } from "./menu.model";
import { CrmPage } from "src/app/core/services/crm-page-access.service";

export const MENU: MenuItem[] = [
  {
    id: 1,
    label: "MENUITEMS.MENU.TEXT",
    isTitle: true,
  },
  {
    id: 2,
    label: "MENUITEMS.DASHBOARDS.TEXT",
    icon: "bx-home-circle",
    link: "/dashboard",
  },
  {
    id: 5,
    label: "MENUITEMS.PLATFORM_ACTIVITY.TEXT",
    icon: "bx-pulse",
    subItems: [
      {
        id: 51,
        label: "MENUITEMS.PLATFORM_ACTIVITY_OVERVIEW.TEXT",
        link: "/platform-activity",
        parentId: 5,
      },
      {
        id: 52,
        label: "MENUITEMS.PLATFORM_ACTIVITY_SIGN_INS.TEXT",
        link: "/platform-activity/sign-ins",
        parentId: 5,
      },
      {
        id: 54,
        label: "MENUITEMS.PLATFORM_ACTIVITY_AUDIT.TEXT",
        link: "/platform-activity/audit-log",
        parentId: 5,
      },
      {
        id: 53,
        label: "MENUITEMS.EXTERNAL_USAGE.TEXT",
        link: "/external-usage",
        parentId: 5,
      },
    ],
  },
  {
    id: 2,
    label: "MENUITEMS.MANAGE_TENANT.TEXT",
    icon: "bx-cog",
    link: "/tenant",
  },
  {
    id: 2,
    label: "MENUITEMS.CUSTOMER_CONTACT.TEXT",
    icon: "bx-user",
    link: "/customer-contact",
    // Shared with the sales team, but per person: the row shows for a CRM user
    // only when the owner granted him this page.
    roles: ["SuperAdmin", "CrmSupervisor", "CrmAgent"],
    page: CrmPage.CustomerContact,
  },
  {
    id: 4,
    label: "MENUITEMS.CRM.TEXT",
    icon: "bx-briefcase-alt-2",
    roles: ["SuperAdmin", "CrmSupervisor", "CrmAgent"],
    subItems: [
      {
        id: 41,
        label: "MENUITEMS.CRM_LEADS.TEXT",
        link: "/crm/leads",
        parentId: 4,
        roles: ["SuperAdmin", "CrmSupervisor", "CrmAgent"],
      },
      {
        id: 42,
        label: "MENUITEMS.CRM_PIPELINE.TEXT",
        link: "/crm/pipeline",
        parentId: 4,
        roles: ["SuperAdmin", "CrmSupervisor", "CrmAgent"],
      },
      {
        id: 45,
        label: "MENUITEMS.CRM_APPOINTMENTS.TEXT",
        link: "/crm/appointments",
        parentId: 4,
        roles: ["SuperAdmin", "CrmSupervisor", "CrmAgent"],
      },
      {
        id: 43,
        label: "MENUITEMS.CRM_REPORTS.TEXT",
        link: "/crm/reports",
        parentId: 4,
        roles: ["SuperAdmin", "CrmSupervisor", "CrmAgent"],
      },
      {
        id: 46,
        label: "MENUITEMS.CRM_AI_INSIGHTS.TEXT",
        link: "/crm/ai-insights",
        parentId: 4,
        roles: ["SuperAdmin", "CrmSupervisor", "CrmAgent"],
      },
      {
        id: 44,
        label: "MENUITEMS.CRM_TEAM.TEXT",
        link: "/crm/team",
        parentId: 4,
        roles: ["SuperAdmin", "CrmSupervisor"],
      },
    ],
  },
  {
    id: 3,
    label: "MENUITEMS.MANAGEMENT.TEXT",
    icon: "bx-cog",
    // Plans is the one row here the owner can share, so the section opens for a
    // CRM user who was granted it; the other rows stay owner-only.
    roles: ["SuperAdmin", "CrmSupervisor", "CrmAgent"],
    page: CrmPage.Plans,
    subItems: [
      {
        id: 31,
        label: "MENUITEMS.PLANS.TEXT",
        link: "/plans",
        parentId: 3,
        roles: ["SuperAdmin", "CrmSupervisor", "CrmAgent"],
        page: CrmPage.Plans,
      },
      {
        id: 32,
        label: "MENUITEMS.RENEWAL_REQUESTS.TEXT",
        link: "/renewal-requests",
        parentId: 3,
      },
      {
        id: 33,
        label: "MENUITEMS.PAYMENTS_DUE.TEXT",
        link: "/installments",
        parentId: 3,
      },
    ],
  },
];
