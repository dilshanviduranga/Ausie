import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { HeroSectionComponent } from '../../components/hero-section/hero-section.component';
import { BadgesSectionComponent } from '../../components/badges-section/badges-section.component';
import { PricingSectionComponent } from '../../components/pricing-section/pricing-section.component';
import { TracksSectionComponent } from '../../components/tracks-section/tracks-section.component';
import { VehiclesSectionComponent } from '../../components/vehicles-section/vehicles-section.component';
import { SafetySectionComponent } from '../../components/safety-section/safety-section.component';
import { ActionSectionComponent } from '../../components/action-section/action-section.component';
import { CtaSectionComponent } from '../../components/cta-section/cta-section.component';
import { BookingSectionComponent } from '../../components/booking-section/booking-section.component';
import { FooterComponent } from '../../components/footer/footer.component';

@Component({
  selector: 'app-index',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroSectionComponent,
    BadgesSectionComponent,
    PricingSectionComponent,
    TracksSectionComponent,
    VehiclesSectionComponent,
    SafetySectionComponent,
    ActionSectionComponent,
    CtaSectionComponent,
    BookingSectionComponent,
    FooterComponent,
  ],
  template: `
    <main class="bg-background min-h-screen">
      <app-navbar />
      <app-hero-section />
      <app-badges-section />
      <app-pricing-section />
      <app-tracks-section />
      <app-vehicles-section />
      <app-safety-section />
      <app-action-section />
      <app-cta-section />
      <app-booking-section />
      <app-footer />
    </main>
  `,
  styles: [],
})
export class IndexComponent {}
