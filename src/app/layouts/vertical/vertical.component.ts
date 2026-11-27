import { Component, OnInit, AfterViewInit, HostListener } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

import { EventService } from '../../core/services/event.service';
import { ApiEnvironmentService } from '../../core/services/api-environment.service';

@Component({
  selector: 'app-vertical',
  templateUrl: './vertical.component.html',
  styleUrls: ['./vertical.component.scss']
})

/**
 * Vertical component
 */
export class VerticalComponent implements OnInit, AfterViewInit {

  isCondensed: any = false;
  sidebartype: string;

  constructor(
    private router: Router,
    private eventService: EventService,
    public apiEnv: ApiEnvironmentService
  ) {
    this.router.events.forEach((event) => {
      if (event instanceof NavigationEnd) {
        document.body.classList.remove('sidebar-drawer-open');
      }
    });
  }

  ngOnInit() {
    document.body.setAttribute('data-layout', 'vertical');
    if (VerticalComponent.isMobileViewport()) {
      document.body.classList.remove('sidebar-drawer-open', 'vertical-collpsed');
    }
  }

  private static readonly MOBILE_MAX_WIDTH = 992;
  private wasMobile = VerticalComponent.isMobileViewport();

  private static isMobileViewport(): boolean {
    return window.innerWidth <= VerticalComponent.MOBILE_MAX_WIDTH;
  }

  @HostListener('window:resize')
  onResize() {
    const isMobile = VerticalComponent.isMobileViewport();
    if (isMobile === this.wasMobile) return;
    this.wasMobile = isMobile;
    document.body.classList.remove('sidebar-drawer-open', 'vertical-collpsed');
    this.isCondensed = false;
  }

  isMobile() {
    const ua = navigator.userAgent;
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile|CriOS/i.test(ua);
  }

  ngAfterViewInit() {
  }

  /**
   * on settings button clicked from topbar
   */
  onSettingsButtonClicked() {
    document.body.classList.toggle('right-bar-enabled');
  }

  onToggleMobileMenu() {
    document.body.classList.remove('vertical-collpsed');
    document.body.classList.toggle('sidebar-drawer-open');
    this.isCondensed = document.body.classList.contains('sidebar-drawer-open');
  }
}
