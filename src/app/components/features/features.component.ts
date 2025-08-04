import { Component, inject } from '@angular/core';
import { GlobalService } from '../../global/global.service';

@Component({
  selector: 'app-features',
  imports: [],
  templateUrl: './features.component.html',
})
export class FeaturesComponent {
  private globalService = inject(GlobalService);
  features = this.globalService.features();
  articles = this.globalService.articles();
}
