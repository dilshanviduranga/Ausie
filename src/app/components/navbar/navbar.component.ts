import { Component } from '@angular/core';
interface NavLink {
  label: string;
  href: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  template: `
    <nav class="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div class="container flex items-center justify-between h-20">
        <span class="font-display text-2xl tracking-wider text-primary border border-primary px-4 py-1.5 rounded">LOGO</span>
        <div class="hidden lg:flex items-center gap-8">
          @for (link of navLinks; track link.label) {
            <a [href]="link.href" class="text-sm font-medium text-foreground hover:text-primary transition-colors uppercase tracking-wider">
              {{ link.label }}
            </a>
          }
        </div>
        <a href="#contact" class="hidden lg:inline-flex px-6 py-2.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity uppercase tracking-wider">
          Book Now
        </a>
        <button type="button" (click)="open = !open" class="lg:hidden text-foreground" aria-label="Toggle menu">
          @if (open) {
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          } @else {
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          }
        </button>
      </div>
      @if (open) {
        <div class="lg:hidden bg-background border-t border-border px-4 pb-4 space-y-3">
          @for (link of navLinks; track link.label) {
            <a [href]="link.href" (click)="open = false" class="block text-sm text-muted-foreground hover:text-foreground uppercase tracking-wider">{{ link.label }}</a>
          }
          <a href="#contact" (click)="open = false" class="block px-4 py-2 rounded-md bg-primary text-primary-foreground text-center font-semibold text-sm uppercase">Book Now</a>
        </div>
      }
    </nav>
  `,
  styles: [],
})
export class NavbarComponent {
  open = false;
  navLinks: NavLink[] = [
    { label: 'Prices', href: '#pricing' },
    { label: 'Tracks', href: '#tracks' },
    { label: 'Bookings', href: '#bookings' },
    { label: 'Vehicles', href: '#vehicles' },
    { label: 'Safety', href: '#safety' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' },
  ];
}
