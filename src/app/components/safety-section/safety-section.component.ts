import { Component } from '@angular/core';

interface SafetyItem {
  title: string;
  desc: string;
  icon: 'users' | 'shield';
}

@Component({
  selector: 'app-safety-section',
  standalone: true,
  template: `
    <section id="safety" class="py-20 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-primary/15 to-primary/20"></div>
      <div class="relative z-10 container">
        <h2 class="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
          SAFETY FIRST, <span class="text-primary">ALWAYS</span>
        </h2>
        <p class="text-muted-foreground text-center mb-14 text-sm max-w-lg mx-auto">
          Your Family's Safety Is Our Top Priority
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          @for (item of safetyItems; track $index) {
            <div class="rounded-2xl p-6 flex gap-4 items-start border border-border/30" style="background-color: #282828">
              <div class="p-3 rounded-xl bg-primary/15 shrink-0">
                @if (item.icon === 'users') {
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                } @else {
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
                }
              </div>
              <div>
                <h3 class="font-display text-lg text-foreground tracking-wider mb-2">{{ item.title }}</h3>
                <p class="text-sm text-muted-foreground leading-relaxed">{{ item.desc }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [],
})
export class SafetySectionComponent {
  safetyItems: SafetyItem[] = [
    { icon: 'users', title: 'TRAINED STAFF', desc: 'All staff members are trained in RC operation and safety protocols to ensure a secure experience.' },
    { icon: 'shield', title: 'SAFETY EQUIPMENT', desc: 'Proper barriers, safety zones, and equipment maintenance ensure worry-free fun for everyone.' },
    { icon: 'users', title: 'TRAINED STAFF', desc: 'All staff members are trained in RC operation and safety protocols to ensure a secure experience.' },
    { icon: 'shield', title: 'SAFETY EQUIPMENT', desc: 'Proper barriers, safety zones, and equipment maintenance ensure worry-free fun for everyone.' },
  ];
}
