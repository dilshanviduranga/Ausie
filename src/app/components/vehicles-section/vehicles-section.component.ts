import { Component } from '@angular/core';

interface Vehicle {
  name: string;
  type: string;
  status: string;
  statusColor: string;
}

@Component({
  selector: 'app-vehicles-section',
  standalone: true,
  template: `
    <section id="vehicles" class="py-20">
      <div class="container">
        <h2 class="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
          FIND YOUR <span class="text-primary">VEHICLE</span>
        </h2>
        <p class="text-muted-foreground text-center mb-12 text-sm">
          Professional Grade Machinery
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          @for (v of vehicles; track $index) {
            <div class="rounded-xl border border-primary/30 bg-card p-3 shadow-[0_4px_20px_-6px_hsl(36_100%_50%/0.1)]">
              <img src="assets/vehicle-rc.png" [alt]="v.name" class="w-full h-44 object-cover rounded-lg" />
              <div class="px-1 py-3 flex items-center justify-between">
                <div>
                  <h3 class="font-display text-lg text-foreground">{{ v.name }}</h3>
                  <p class="text-xs text-primary font-semibold">{{ v.type }}</p>
                </div>
                <span [class]="'text-[10px] font-bold border px-3 py-1 rounded-full uppercase tracking-wider ' + v.statusColor">{{ v.status }}</span>
              </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  styles: [],
})
export class VehiclesSectionComponent {
  vehicles: Vehicle[] = [
    { name: 'The Boulder Run', type: 'Crawler', status: 'AVAILABLE', statusColor: 'text-green-500 border-green-500' },
    { name: 'The Boulder Run', type: 'Excavator', status: 'HOLD', statusColor: 'text-yellow-500 border-yellow-500' },
    { name: 'The Boulder Run', type: 'Crawler', status: 'UNAVAILABLE', statusColor: 'text-red-500 border-red-500' },
    { name: 'The Boulder Run', type: 'Crawler', status: 'AVAILABLE', statusColor: 'text-green-500 border-green-500' },
    { name: 'The Boulder Run', type: 'Excavator', status: 'HOLD', statusColor: 'text-yellow-500 border-yellow-500' },
    { name: 'The Boulder Run', type: 'Crawler', status: 'UNAVAILABLE', statusColor: 'text-red-500 border-red-500' },
  ];
}
