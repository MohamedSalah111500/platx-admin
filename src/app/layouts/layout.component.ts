import { Component, OnInit, inject } from "@angular/core";
import { ThemeModeService } from "../core/services/theme-mode.service";

@Component({
  selector: "app-layout",
  templateUrl: "./layout.component.html",
  styleUrls: ["./layout.component.scss"],
})
export class LayoutComponent implements OnInit {
  private readonly themeMode = inject(ThemeModeService);

  ngOnInit(): void {
    const body = document.body;
    this.themeMode.apply();
    body.setAttribute("data-sidebar", "default");
    body.setAttribute("data-layout-size", "fluid");
    body.removeAttribute("data-topbar");
  }
}
