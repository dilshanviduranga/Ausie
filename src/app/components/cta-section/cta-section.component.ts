import { Component } from '@angular/core';

@Component({
  selector: 'app-cta-section',
  standalone: true,
  template: `
    <section id="contact" class="bg-primary py-20">
      <div class="container text-center">
        <h2 class="font-display text-3xl sm:text-4xl md:text-6xl mb-6">
          <span class="text-primary-foreground">READY FOR </span>
          <span class="text-foreground">ADVENTURE?</span>
        </h2>
        <p class="text-primary-foreground/80 max-w-xl mx-auto mb-10 text-base leading-relaxed">
          Join Thousands Of Australian Families Who've Discovered The Thrill Of RC Racing. Book Your Session Today!
        </p>
        <div class="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
          <a href="#bookings" class="px-10 py-4 rounded-lg bg-primary-foreground font-display text-lg tracking-wider hover:opacity-90 transition-opacity uppercase text-foreground">
            Book Now
          </a>
          <button type="button" class="px-10 py-4 rounded-lg border-2 border-primary-foreground text-primary-foreground font-display text-lg tracking-wider hover:bg-primary-foreground/10 transition-colors">
            Get a Quote
          </button>
        </div>
      </div>
    </section>
  `,
  styles: [],
})
export class CtaSectionComponent {}
