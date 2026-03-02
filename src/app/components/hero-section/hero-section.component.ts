import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  template: `
    <section id="home" class="relative min-h-[60vh] sm:h-[75vh] flex flex-col overflow-hidden">
      <img src="assets/hero-bg.jpg" alt="Off-road adventure" class="absolute inset-0 w-full h-full object-cover" />
      <div class="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent"></div>
      <div class="absolute inset-0" style="background: linear-gradient(to bottom, hsl(20 14% 4% / 0.3) 0%, transparent 30%, hsl(20 14% 4% / 0.5) 80%, hsl(36 100% 50% / 0.25) 100%)"></div>
      <div class="relative z-10 container flex-1 flex items-start pt-24 sm:pt-32 md:pt-40 px-4 sm:px-8">
        <div class="max-w-2xl">
          <h1 class="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-foreground leading-none mb-4 sm:mb-6">
            UNLEASH THE <span class="text-primary">ADVENTURE</span>
          </h1>
          <p class="text-foreground max-w-md mb-8 text-base sm:text-lg font-extrabold leading-relaxed">
            Experience The Thrill Of Premium RC Off-Road Action. Perfect For Families, Adventure Seekers Looking For Quality Time Together.
          </p>
          <div class="flex flex-wrap gap-4">
            <a href="#pricing" class="px-8 py-3 rounded-md bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity uppercase tracking-wider">Book Now</a>
            <a href="#bookings" class="flex items-center gap-2 px-8 py-3 rounded-md border border-foreground/40 text-foreground font-semibold text-sm hover:bg-foreground/10 transition-colors">
              Group Bookings
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [],
})
export class HeroSectionComponent {}
