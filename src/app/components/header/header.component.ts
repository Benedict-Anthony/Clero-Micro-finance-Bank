import { Component, effect, inject, signal } from '@angular/core';
import { LogoComponent } from '../shared/logo/logo.component';
import { GlobalService } from '../../global/global.service';
import { ButtonComponent } from '../shared/button/button.component';

@Component({
  selector: 'app-header',
  imports: [LogoComponent, ButtonComponent],
  templateUrl: './header.component.html',
})
export class HeaderComponent {
  private globalService = inject(GlobalService);
  navItems = this.globalService.navItems();

  isNavOpen = signal(false);
  toggleIsNav() {
    this.isNavOpen.update((state) => !state);
  }
}
