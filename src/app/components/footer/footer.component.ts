import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="bg-background py-16">
      <div class="container">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 mb-10">
          <div>
            <span class="inline-block font-display text-2xl tracking-wider text-primary border border-primary px-4 py-1.5 rounded mb-4">LOGO</span>
            <p class="text-sm text-muted-foreground leading-relaxed">
              Australia's Premier RC Experience For Families Seeking Quality Adventure Time.
            </p>
          </div>
          <div>
            <h4 class="font-display text-xl text-foreground mb-5 tracking-wider">Contacts</h4>
            <ul class="space-y-4">
              <li class="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                <span class="text-sm text-muted-foreground">Info&#64;Crawler.Com</span>
              </li>
              <li class="flex items-center gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span class="text-sm text-muted-foreground">(03) 9123 4567</span>
              </li>
              <li class="flex items-start gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span class="text-sm text-muted-foreground">123 Adventure Road<br />Sydney NSW 2000</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 class="font-display text-xl text-foreground mb-5 tracking-wider">Follow Us</h4>
            <div class="flex gap-3">
              <a href="#" class="w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:opacity-80 transition-colors" style="background-color: #282828" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#" class="w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:opacity-80 transition-colors" style="background-color: #282828" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" class="w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:opacity-80 transition-colors" style="background-color: #282828" aria-label="TikTok">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div class="border-t border-border pt-6 text-center">
          <p class="text-xs text-muted-foreground">© 2026 RC Crawler Experience. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  `,
  styles: [],
})
export class FooterComponent {}
