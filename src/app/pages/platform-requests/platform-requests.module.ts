import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { ModalModule } from "ngx-bootstrap/modal";
import { PaginationModule } from "ngx-bootstrap/pagination";
import { TranslateModule } from "@ngx-translate/core";
import { UIModule } from "../../shared/ui/ui.module";
import { PlatformRequestsRoutingModule } from "./platform-requests-routing.module";
import { PlatformRequestsComponent } from "./components/platform-requests/platform-requests.component";

@NgModule({
  declarations: [PlatformRequestsComponent],
  imports: [
    CommonModule,
    FormsModule,
    UIModule,
    ModalModule.forRoot(),
    PaginationModule.forRoot(),
    TranslateModule,
    PlatformRequestsRoutingModule,
  ],
})
export class PlatformRequestsModule {}
