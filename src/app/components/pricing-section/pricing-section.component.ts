import { Component } from '@angular/core';

interface Plan {
  name: string;
  type: string;
  price: string;
  duration: string;
  scale: string;
  ageBadge: string;
  description: string;
  boldNote: string;
  players: string;
  durationLabel: string;
  vehicles: string;
  popular: boolean;
}

interface Package {
  badge: string;
  name: string;
  type: string;
  price: string;
  priceNote: string;
  subtitle: string;
  description: string;
  features: string[];
  cta: string;
}

@Component({
  selector: 'app-pricing-section',
  standalone: true,
  template: `
    <section id="pricing" class="py-20 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent"></div>
      <div class="relative z-10 container">
        <h2 class="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
          CHOOSE YOUR <span class="text-primary">TRACK</span>
        </h2>
        <p class="text-muted-foreground text-center mb-14 text-sm max-w-lg mx-auto">
          All Sessions Include Safety Briefing, Equipment, And Expert Guidance
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto items-end">
          @for (plan of plans; track plan.name) {
            <div [class]="'relative rounded-2xl p-6 border flex flex-col ' + (plan.popular ? 'border-primary bg-card shadow-[0_0_30px_-10px_hsl(36_100%_50%/0.3)] md:-mt-4 md:pb-8' : 'border-border/60 bg-card shadow-[0_0_20px_-10px_hsl(36_100%_50%/0.15)]')">
              <h3 class="font-display text-2xl text-foreground leading-tight">{{ plan.name }}</h3>
              <div class="flex items-center gap-2 mt-1">
                <p class="text-primary text-sm font-semibold">{{ plan.type }}</p>
                @if (plan.ageBadge) {
                  <span class="text-[10px] font-bold border border-primary text-primary px-2 py-0.5 rounded-full">{{ plan.ageBadge }}</span>
                }
              </div>
              <div class="mt-4 mb-1">
                <span class="font-display text-4xl text-primary">{{ plan.price }}</span>
                <span class="text-muted-foreground text-sm"> / {{ plan.duration }}</span>
              </div>
              @if (plan.scale) {
                <p class="text-primary text-xs font-medium mb-3">{{ plan.scale }}</p>
              }
              @if (!plan.scale) {
                <div class="mb-3"></div>
              }
              <p class="text-muted-foreground text-xs leading-relaxed mb-6 min-h-[3.5rem]">
                {{ plan.description }}
                @if (plan.boldNote) {
                  <span class="font-bold text-foreground"> {{ plan.boldNote }}</span>
                }
              </p>
              <div class="border-t border-border/40 pt-4 mt-auto space-y-3 mb-6">
                <div class="flex items-center justify-between text-sm">
                  <span class="flex items-center gap-2 text-muted-foreground">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                    Player Count
                  </span>
                  <span class="font-bold text-foreground">{{ plan.players }}</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="flex items-center gap-2 text-muted-foreground">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                    Duration
                  </span>
                  <span class="font-bold text-foreground">{{ plan.durationLabel }}</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="flex items-center gap-2 text-muted-foreground">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.9 3.4c-.2.4 0 .7.3.7h2"/><path d="M14 9V4H6v10h2"/></svg>
                    Vehicles
                  </span>
                  <span class="font-bold text-foreground">{{ plan.vehicles }}</span>
                </div>
              </div>
              <a [href]="'#bookings'" [class]="'w-full py-3 rounded-full font-display text-lg tracking-wider transition-opacity hover:opacity-90 border-2 border-primary text-center block ' + (plan.popular ? 'bg-primary text-primary-foreground' : 'text-primary bg-transparent')">Book Now</a>
            </div>
          }
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mt-10">
          @for (pkg of packages; track pkg.name) {
            <div class="rounded-2xl border border-border/40 bg-card p-6">
              <span class="inline-block bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">{{ pkg.badge }}</span>
              <h3 class="font-display text-2xl text-foreground">{{ pkg.name }}</h3>
              <p class="text-primary text-sm font-semibold mb-2">{{ pkg.type }}</p>
              <div class="mb-1">
                <span class="font-display text-3xl text-primary">{{ pkg.price }}</span>
                <span class="text-muted-foreground text-sm"> / {{ pkg.priceNote }}</span>
              </div>
              @if (pkg.subtitle) {
                <p class="text-foreground text-sm font-medium mb-3">{{ pkg.subtitle }}</p>
              }
              @if (!pkg.subtitle) {
                <div class="mb-3"></div>
              }
              <p class="text-muted-foreground text-xs leading-relaxed mb-5">{{ pkg.description }}</p>
              <ul class="grid grid-cols-2 gap-x-4 gap-y-2 mb-6">
                @for (f of pkg.features; track f) {
                  <li class="flex items-center gap-2 text-xs text-muted-foreground">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 text-primary flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                    {{ f }}
                  </li>
                }
              </ul>
              <button type="button" class="px-8 py-3 rounded-full border-2 border-primary text-primary font-display text-lg tracking-wider hover:opacity-90 transition-opacity uppercase">{{ pkg.cta }}</button>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [],
})
export class PricingSectionComponent {
  plans: Plan[] = [
    { name: 'Off-Road Track', type: 'Individual', price: '$10', duration: '10 mins', scale: '', ageBadge: '', description: 'Perfect For The Focused Pilot Looking To Master Technical Terrain And Refine Their Scaling Skills On Specialized Courses.', boldNote: '', players: '1 Player', durationLabel: '10 Mins', vehicles: '1 Vehicle', popular: false },
    { name: 'Construction standard', type: 'Individual', price: '$12', duration: '10 mins', scale: '(1:12–1:14)', ageBadge: '', description: 'Master The Hydraulic Controls. Move Earth And Complete Precision Tasks In Our Scale Site.', boldNote: '', players: '1 Player', durationLabel: '10 Mins', vehicles: '2 Vehicle', popular: true },
    { name: 'Construction Premium', type: 'Individual', price: '$15', duration: '10 mins', scale: '(1:6–1:10)', ageBadge: 'AGE 10+', description: 'Master The Hydraulic Controls. Move Earth And Complete Precision Tasks In Our Scale Site', boldNote: '(Staff Briefing + Bond / ID Hold)', players: '1 Player', durationLabel: '10 Mins', vehicles: '3 Vehicle', popular: false },
  ];
  packages: Package[] = [
    { badge: 'Save $10', name: 'Family Off-Road Pack', type: 'Family', price: '$80', priceNote: '30 mins off-road', subtitle: '2 Kids + 1 Adult (3 Total)', description: 'The Ultimate Family Showdown! Race Together On The Big Circuit With Personalized Setup.', features: ['Quality family time', 'Perfect for weekends', 'Shared experience', 'Best value option'], cta: 'GET FAMILY PACK' },
    { badge: 'Save $10', name: 'Birthday Party', type: 'Group', price: '$250–$300', priceNote: '6 kids / 45 mins', subtitle: '', description: 'Private Track Access, Dedicated Host, And Customized Racing Tournament For Your Group.', features: ['Private session', 'Dedicated staff', 'Custom activities', 'Memorable experience'], cta: 'ENQUIRE NOW' },
  ];
}
