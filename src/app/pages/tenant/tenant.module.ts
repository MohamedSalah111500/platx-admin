import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { TooltipModule } from 'ngx-bootstrap/tooltip';
import { PaginationModule } from 'ngx-bootstrap/pagination';
import { TranslateModule } from '@ngx-translate/core';

import { UIModule } from '../../shared/ui/ui.module';

import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { TenantRoutingModule } from './tenant-routing.module';
import { AddEditComponent } from './components/add-edit/add-edit.component';
import { TenantComponent } from './components/tenant/tenant.component';
import { FileUploadComponent } from 'src/app/shared/components/file-upload/file-upload.component';
import { DropzoneModule } from 'ngx-dropzone-wrapper';
import { UiSwitchModule } from 'ngx-ui-switch';
import { SubscriptionSectionComponent } from './components/subscription-section/subscription-section.component';
import { TenantSubscriptionComponent } from './components/tenant-subscription/tenant-subscription.component';
import { InstallmentsSectionComponent } from './components/installments-section/installments-section.component';
import { TenantDomainsComponent } from './components/tenant-domains/tenant-domains.component';
import { TenantFeaturesComponent } from './components/tenant-features/tenant-features.component';
import { TenantWhatsAppCountriesComponent } from './components/tenant-whatsapp-countries/tenant-whatsapp-countries.component';
import { TenantLandingThemeComponent } from './components/tenant-landing-theme/tenant-landing-theme.component';
import { TenantOnlinePaymentsComponent } from './components/tenant-online-payments/tenant-online-payments.component';
import { TenantImageFieldComponent } from './components/tenant-image-field/tenant-image-field.component';
import { StorageGbPipe } from 'src/app/shared/storage/storage-size.pipe';


@NgModule({
  declarations: [TenantComponent, AddEditComponent,FileUploadComponent, SubscriptionSectionComponent, TenantSubscriptionComponent, InstallmentsSectionComponent, TenantDomainsComponent, TenantFeaturesComponent, TenantWhatsAppCountriesComponent, TenantLandingThemeComponent, TenantOnlinePaymentsComponent, TenantImageFieldComponent],
  imports: [
    CommonModule,
    TenantRoutingModule,
    UIModule,
    FormsModule,
    ReactiveFormsModule ,
    TooltipModule.forRoot(),
    PaginationModule.forRoot(),
    BsDropdownModule.forRoot(),
    ModalModule.forRoot(),
    DropzoneModule,
    UiSwitchModule,
    StorageGbPipe,
    TranslateModule
  ]
})
export class TenantModule { }
