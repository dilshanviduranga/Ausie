import { Component } from '@angular/core';

interface Track {
  name: string;
  image: string;
  tag: string;
}

@Component({
  selector: 'app-tracks-section',
  standalone: true,
  template: `
    <section id="tracks" class="py-20 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent"></div>
      <div class="relative z-10 container">
        <h2 class="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
          OUR CUSTOM <span class="text-primary">TRACKS</span>
        </h2>
        <p class="text-muted-foreground text-center mb-14 text-sm max-w-lg mx-auto">
          Purpose-Built Australian Terrain For Maximum Adventure
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          @for (track of tracks; track $index) {
            <div class="rounded-xl overflow-hidden border-x border-b border-primary/30 bg-card shadow-[0_4px_20px_-6px_hsl(36_100%_50%/0.1)]">
              <img [src]="track.image" [alt]="track.name" class="w-full h-56 object-cover hover:scale-105 transition-transform duration-500" />
              <div class="flex items-center justify-between px-4 py-3">
                <h3 class="font-display text-lg text-foreground">{{ track.name }}</h3>
                <span class="text-[10px] font-bold border border-primary text-primary px-3 py-1 rounded-full uppercase tracking-wider">{{ track.tag }}</span>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [],
})
export class TracksSectionComponent {
  tracks: Track[] = [
    { name: 'The Boulder Run', image: 'assets/track-boulder.jpg', tag: 'OUTDOOR' },
    { name: 'Heavy Site Alpha', image: 'assets/track-night.jpg', tag: 'INDOOR' },
    { name: 'The Jungle Crossing', image: 'assets/track-jungle.jpg', tag: 'OUTDOOR' },
    { name: 'The Boulder Run', image: 'assets/track-boulder.jpg', tag: 'OUTDOOR' },
    { name: 'Heavy Site Alpha', image: 'assets/track-night.jpg', tag: 'INDOOR' },
    { name: 'The Jungle Crossing', image: 'assets/track-jungle.jpg', tag: 'OUTDOOR' },
  ];
}
