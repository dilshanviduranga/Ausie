import { Component } from '@angular/core';

@Component({
  selector: 'app-action-section',
  standalone: true,
  template: `
    <section id="gallery" class="py-20">
      <div class="container">
        <h2 class="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
          SEE THE <span class="text-primary">ACTION</span>
        </h2>
        <p class="text-muted-foreground text-center mb-12 text-sm max-w-lg mx-auto">
          Real Moments From Our RC Adventure Park
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          @for (img of images; track $index) {
            <div class="rounded-xl overflow-hidden border border-primary/30 group shadow-[0_4px_20px_-6px_hsl(36_100%_50%/0.1)]">
              <img [src]="img" [alt]="'Action shot ' + ($index + 1)" class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [],
})
export class ActionSectionComponent {
  images = [
    'assets/action-family.png',
    'assets/action-climb.png',
    'assets/action-family.png',
    'assets/action-climb.png',
    'assets/action-family.png',
    'assets/action-climb.png',
  ];
}
