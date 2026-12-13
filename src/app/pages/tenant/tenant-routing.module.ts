import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AddEditComponent } from "./components/add-edit/add-edit.component";
import { TenantComponent } from "./components/tenant/tenant.component";
import { TenantSubscriptionComponent } from "./components/tenant-subscription/tenant-subscription.component";
import { superAdminGuard } from "src/app/core/guards/super-admin.guard";
import { crmPageGuard } from "src/app/core/guards/crm-page.guard";
import { CrmPage } from "src/app/core/services/crm-page-access.service";

const routes: Routes = [
  {
    path: "",
    component: TenantComponent,
    canActivate: [superAdminGuard],
  },
  {
    path: "add-edit",
    component: AddEditComponent,
    canActivate: [crmPageGuard(CrmPage.CreatePlatform)],
  },
  {
    path: "add-edit/:id",
    component: AddEditComponent,
    canActivate: [superAdminGuard],
  },
  {
    path: "subscription/:id",
    component: TenantSubscriptionComponent,
    canActivate: [superAdminGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TenantRoutingModule {}
