import { Component, inject } from '@angular/core';
import { GlobalService } from '../../global/global.service';
import { LogoComponent } from '../shared/logo/logo.component';
import { ButtonComponent } from '../shared/button/button.component';

@Component({
  selector: 'app-footer',
  imports: [LogoComponent, ButtonComponent],
  templateUrl: './footer.component.html',
})
export class FooterComponent {
  private globalService = inject(GlobalService);
  socialMedia = this.globalService.socialMedia();
}
