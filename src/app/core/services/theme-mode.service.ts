import { Injectable } from "@angular/core";

export type ThemeMode = "light" | "dark";

const STORAGE_KEY = "platx-admin-theme";

@Injectable({ providedIn: "root" })
export class ThemeModeService {
  private current: ThemeMode = ThemeModeService.read();

  get mode(): ThemeMode {
    return this.current;
  }

  get isDark(): boolean {
    return this.current === "dark";
  }

  apply(): void {
    document.body.setAttribute("data-bs-theme", this.current);
    document.documentElement.setAttribute("data-bs-theme", this.current);
  }

  toggle(): void {
    this.current = this.isDark ? "light" : "dark";
    try {
      localStorage.setItem(STORAGE_KEY, this.current);
    } catch {}
    this.apply();
  }

  private static read(): ThemeMode {
    try {
      return localStorage.getItem(STORAGE_KEY) === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  }
}
