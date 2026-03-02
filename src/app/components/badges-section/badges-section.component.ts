import { Component } from '@angular/core';

interface Badge {
  title: string;
  desc: string;
  icon: 'shield' | 'clock' | 'user';
}

@Component({
  selector: 'app-badges-section',
  standalone: true,
  template: `
    <section class="relative py-10 overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/15 to-transparent"></div>
      <div class="relative z-10 grid grid-cols-1 sm:grid-cols-3 max-w-4xl mx-auto">
        @for (badge of badges; track badge.title; let i = $index) {
          <div class="relative flex flex-col items-center justify-center py-8 px-6 text-center">
            @if (i > 0) {
              <div class="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-2/3 bg-gradient-to-b from-transparent via-muted-foreground/30 to-transparent"></div>
            }
            <div class="p-3 rounded-full bg-primary/20 mb-3">
              @switch (badge.icon) {
                @case ('shield') {
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
                }
                @case ('clock') {
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                }
                @case ('user') {
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                }
              }
            </div>
            <p class="font-display text-lg text-foreground tracking-wider">{{ badge.title }}</p>
            <p class="text-xs text-muted-foreground mt-1">{{ badge.desc }}</p>
          </div>
        }
      </div>
    </section>
  `,
  styles: [],
})
export class BadgesSectionComponent {
  badges: Badge[] = [
    { icon: 'shield', title: 'SAFETY CERTIFIED', desc: 'Lorem Ipsum' },
    { icon: 'clock', title: 'TIME DURATION', desc: 'Lorem Ipsum' },
    { icon: 'user', title: 'AGE RESTRICTIONS', desc: 'Lorem Ipsum' },
  ];
}
