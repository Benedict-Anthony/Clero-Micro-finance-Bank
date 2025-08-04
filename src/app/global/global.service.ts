import { Injectable, signal } from '@angular/core';
import { NAVITEMS } from '../../constants/navItems';
import { FEATURES } from '../../constants/features';
import { ARTICLES } from '../../constants/articles';
import { SOCIALMEDIA } from '../../constants/socialMedia';

@Injectable({ providedIn: 'root' })
export class GlobalService {
  private readonlyNavItems = signal<typeof NAVITEMS>(NAVITEMS);
  private readonlyFeatures = signal<typeof FEATURES>(FEATURES);
  private readonlyArticles = signal<typeof ARTICLES>(ARTICLES);
  private readonlySocailMedia = signal<typeof SOCIALMEDIA>(SOCIALMEDIA);

  // make available
  navItems = this.readonlyNavItems.asReadonly();
  features = this.readonlyFeatures.asReadonly();
  articles = this.readonlyArticles.asReadonly();
  socialMedia = this.readonlySocailMedia.asReadonly();
}
