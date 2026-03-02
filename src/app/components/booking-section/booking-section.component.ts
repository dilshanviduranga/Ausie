import { Component, ElementRef, ViewChild, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookingCalendarComponent } from '../booking-calendar/booking-calendar.component';

const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
  '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
];

interface TrackData {
  id: string;
  name: string;
  image: string;
  vehicles: { id: string; name: string; rate: number; status: 'Available' | 'In Use'; image: string }[];
}

interface DurationOption {
  label: string;
  price: number;
  discount: number;
  originalPrice: number;
}

const STEPS = ['Date & Time', 'Vehicle', 'Track', 'Duration', 'Payment'] as const;

@Component({
  selector: 'app-booking-section',
  standalone: true,
  imports: [CommonModule, FormsModule, BookingCalendarComponent],
  template: `
    @if (!started) {
      <div id="bookings" #sectionRef></div>
    } @else {
      <section id="bookings" #sectionRef class="py-12 sm:py-20 relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
        <div class="relative z-10 container max-w-3xl px-4 sm:px-6">
          <h2 class="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
            BOOK YOUR <span class="text-primary">SESSION</span>
          </h2>
          <p class="text-muted-foreground text-center mb-8 text-sm">
            Select Your Preferences And Secure Your Spot
          </p>

          <!-- Step indicator -->
          <div class="flex items-center justify-center gap-0.5 sm:gap-1 mb-8 sm:mb-10 overflow-x-auto">
            @for (label of steps; track label; let i = $index) {
              <div class="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
                <div class="flex flex-col items-center">
                  <div [class]="'w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold transition-colors ' + (i < step ? 'bg-primary text-primary-foreground' : i === step ? 'border-2 border-primary text-primary' : 'border border-border text-muted-foreground')">
                    @if (i < step) {
                      <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 sm:w-4 sm:h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                    } @else {
                      {{ i + 1 }}
                    }
                  </div>
                  <span class="text-[8px] sm:text-[10px] mt-1 text-muted-foreground hidden sm:block">{{ label }}</span>
                </div>
                @if (i < steps.length - 1) {
                  <div [class]="'w-4 sm:w-16 h-px mx-0.5 sm:mx-1 ' + (i < step ? 'bg-primary' : 'bg-border')"></div>
                }
              </div>
            }
          </div>

          <!-- Step 0: Date & Time -->
          @if (step === 0) {
            <div class="space-y-6">
              <div class="rounded-xl border border-primary/30 bg-card p-3 sm:p-5 space-y-3">
                <h3 class="font-display text-lg sm:text-xl text-foreground flex items-center gap-2">Select Date & Time</h3>
                <div class="flex flex-col sm:flex-row gap-0">
                  <div class="flex-1 flex justify-center overflow-x-auto">
                    <app-booking-calendar
                      [selectedDate]="dateStr"
                      [minDate]="minDate"
                      (dateChange)="dateStr = $event"
                    />
                  </div>
                  <div class="w-full sm:w-36 border border-border sm:border-l-0 rounded-lg sm:rounded-l-none flex flex-col">
                    <p class="text-xs text-muted-foreground px-3 pt-3 pb-2 border-b border-border font-medium">Sessions</p>
                    <div class="flex-1 overflow-y-auto max-h-[240px] py-1">
                      @for (t of timeSlots; track t) {
                        <button type="button" (click)="time = t" [class]="'w-full flex items-center gap-2 px-3 py-1.5 text-xs transition-colors ' + (time === t ? 'bg-primary/15 text-primary font-semibold' : 'text-muted-foreground hover:bg-primary/5 hover:text-foreground')">
                          <svg xmlns="http://www.w3.org/2000/svg" class="w-3 h-3 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
                          {{ t }}
                        </button>
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }

          <!-- Step 1: Vehicle -->
          @if (step === 1) {
            <div class="space-y-6">
              <div class="rounded-xl border border-primary/30 bg-card p-3 sm:p-5 space-y-3">
                <h3 class="font-display text-lg sm:text-xl text-foreground flex items-center gap-2">Select Vehicle</h3>
                <div class="space-y-0 divide-y divide-border/40 max-h-[400px] overflow-y-auto">
                  @for (v of allVehicles; track v.id) {
                    <button type="button" (click)="v.status === 'Available' && (vehicle = v.id)" [disabled]="v.status !== 'Available'" [class]="'w-full flex items-center gap-4 sm:gap-6 py-4 transition-all text-left ' + (vehicle === v.id ? 'bg-primary/5' : v.status !== 'Available' ? 'opacity-50 cursor-not-allowed' : 'hover:bg-primary/5 cursor-pointer')">
                      <img [src]="v.image" [alt]="v.name" class="w-14 h-12 sm:w-28 sm:h-20 object-contain flex-shrink-0" />
                      <div class="flex-1 space-y-1 sm:space-y-1.5 min-w-0">
                        <p class="font-display text-base sm:text-xl text-foreground truncate">{{ v.name }}</p>
                        <div class="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                          <span [class]="'text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded ' + (v.status === 'Available' ? 'bg-green-600/80 text-white' : 'bg-muted text-muted-foreground')">Available</span>
                          <span [class]="'text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded ' + (v.status === 'In Use' ? 'bg-red-500/80 text-white' : 'bg-muted text-muted-foreground')">In Use</span>
                        </div>
                        <p class="text-xs text-muted-foreground">Rate per 10 minutes: \${{ v.rate }}</p>
                      </div>
                      @if (vehicle === v.id) {
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                      }
                    </button>
                  }
                </div>
              </div>
            </div>
          }

          <!-- Step 2: Track -->
          @if (step === 2) {
            <div class="space-y-6">
              <div class="rounded-xl border border-primary/30 bg-card p-3 sm:p-5 space-y-3">
                <h3 class="font-display text-lg sm:text-xl text-foreground flex items-center gap-2">Select Track</h3>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  @for (t of trackData; track t.id) {
                    <button type="button" (click)="track = t.id" [class]="'group rounded-xl border-2 overflow-hidden transition-all hover:scale-[1.02] ' + (track === t.id ? 'border-primary shadow-[0_0_20px_-6px_hsl(36_100%_50%/0.4)]' : 'border-border/60 hover:border-primary/50')">
                      <div class="aspect-[4/3] overflow-hidden bg-secondary/30">
                        <img [src]="t.image" [alt]="t.name" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      </div>
                      <div class="p-3">
                        <p class="font-display text-lg text-foreground">{{ t.name }}</p>
                      </div>
                    </button>
                  }
                </div>
              </div>
            </div>
          }

          <!-- Step 3: Duration -->
          @if (step === 3) {
            <div>
              <div class="rounded-xl border border-primary/30 bg-card p-3 sm:p-5 space-y-3">
                <h3 class="font-display text-lg sm:text-xl text-foreground flex items-center gap-2">Select Duration</h3>
                <div class="flex items-center justify-center gap-0 mb-8">
                  <button type="button" (click)="durationMinutes = Math.max(10, durationMinutes - 10)" class="w-12 h-12 flex items-center justify-center border border-border rounded-l-lg text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  </button>
                  <div class="h-12 px-8 flex items-center justify-center border-y border-border text-foreground font-display text-lg min-w-[120px]">{{ formatDuration(durationMinutes) }}</div>
                  <button type="button" (click)="durationMinutes = Math.min(180, durationMinutes + 10)" class="w-12 h-12 flex items-center justify-center border border-border rounded-r-lg text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                  </button>
                </div>
                <div class="space-y-3 mb-8">
                  @for (d of durations; track d.label) {
                    <button type="button" (click)="duration = d.label" [class]="'w-full flex items-center justify-between p-5 rounded-xl border-2 transition-all ' + (duration === d.label ? 'border-primary bg-primary/10 shadow-[0_0_20px_-8px_hsl(36_100%_50%/0.3)]' : 'border-border/60 hover:border-primary/50')">
                      <div class="text-left">
                        <p class="font-display text-lg text-foreground">{{ d.label }}</p>
                        @if (d.discount > 0) {
                          <p class="text-xs text-primary">+ Apply {{ d.discount }}% Discount</p>
                        }
                      </div>
                      <div class="text-right">
                        <p class="font-display text-2xl text-foreground">\${{ d.price.toFixed(2) }}</p>
                        @if (d.originalPrice) {
                          <p class="text-xs text-muted-foreground line-through">\${{ d.originalPrice }}</p>
                        }
                      </div>
                    </button>
                  }
                </div>
                <div class="space-y-4">
                  <div class="flex items-start gap-3 rounded-xl border border-border/60 p-4 bg-secondary/30">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary mt-0.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
                    <div class="text-xs text-muted-foreground leading-relaxed">
                      <p class="font-semibold text-foreground mb-1">Booking Policy</p>
                      <p>You <strong class="text-foreground">can cancel</strong> your booking for free up until <strong class="text-foreground">1 hour</strong> before the start time.</p>
                    </div>
                  </div>
                  <label class="flex items-start gap-3 cursor-pointer select-none">
                    <input type="checkbox" [(ngModel)]="agreed" class="mt-1 h-4 w-4 rounded border-primary accent-primary" />
                    <span class="text-sm text-muted-foreground">
                      I agree to the <span class="text-primary underline">Terms & Conditions</span> and <span class="text-primary underline">Booking Policy</span>
                    </span>
                  </label>
                </div>
              </div>
            </div>
          }

          <!-- Step 4: Payment -->
          @if (step === 4 && selectedDuration) {
            <div class="space-y-6">
              <div class="rounded-xl border border-primary/30 bg-card p-3 sm:p-5 space-y-3">
                <h3 class="font-display text-lg sm:text-xl text-foreground flex items-center gap-2">Payment</h3>
                <div class="rounded-xl border border-border/60 p-3 sm:p-5 space-y-3">
                  <h4 class="font-display text-lg text-primary">Booking Summary</h4>
                  <div class="grid grid-cols-2 gap-y-2 text-sm">
                    <span class="text-muted-foreground">Date</span>
                    <span class="text-foreground text-right">{{ dateStr ? (dateStr | date:'fullDate') : '' }}</span>
                    <span class="text-muted-foreground">Time</span>
                    <span class="text-foreground text-right">{{ time }}</span>
                    <span class="text-muted-foreground">Track</span>
                    <span class="text-foreground text-right">{{ selectedTrack?.name }}</span>
                    <span class="text-muted-foreground">Vehicle</span>
                    <span class="text-foreground text-right">{{ selectedVehicle?.name }}</span>
                    <span class="text-muted-foreground">Duration</span>
                    <span class="text-foreground text-right">{{ duration }}</span>
                  </div>
                  <div class="border-t border-border/40 pt-3 flex items-center justify-between">
                    <span class="font-display text-lg text-foreground">Total</span>
                    <div class="text-right">
                      <span class="font-display text-2xl text-primary">\${{ selectedDuration.price.toFixed(2) }}</span>
                      @if (selectedDuration.discount > 0) {
                        <p class="text-xs text-primary">{{ selectedDuration.discount }}% discount applied</p>
                      }
                    </div>
                  </div>
                </div>
                <div class="rounded-xl border-2 border-primary bg-card/50 p-3 sm:p-5 space-y-4">
                  <h4 class="font-display text-lg text-foreground flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                    Payment Details
                  </h4>
                  <div>
                    <label class="text-xs text-muted-foreground mb-1 block">Email</label>
                    <input type="email" [(ngModel)]="email" placeholder="jenny.rosen@example.com" class="w-full rounded-lg border border-border/60 bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div>
                    <label class="text-xs text-muted-foreground mb-1 block">Name on card</label>
                    <input type="text" [(ngModel)]="cardName" placeholder="Jenny Rosen" class="w-full rounded-lg border border-border/60 bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div>
                    <label class="text-xs text-muted-foreground mb-1 block">Card number</label>
                    <input type="text" [(ngModel)]="cardNumber" placeholder="4242 4242 4242 4242" maxlength="19" class="w-full rounded-lg border border-border/60 bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                  </div>
                  <div class="grid grid-cols-2 gap-4">
                    <div>
                      <label class="text-xs text-muted-foreground mb-1 block">Expiry</label>
                      <input type="text" [(ngModel)]="cardExpiry" placeholder="MM / YY" maxlength="7" class="w-full rounded-lg border border-border/60 bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    </div>
                    <div>
                      <label class="text-xs text-muted-foreground mb-1 block">CVC</label>
                      <input type="text" [(ngModel)]="cardCvc" placeholder="CVC" maxlength="4" class="w-full rounded-lg border border-border/60 bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }

          <!-- Navigation -->
          <div class="flex items-center justify-between mt-8 sm:mt-10 pt-4 sm:pt-6 border-t border-border/40">
            @if (step > 0) {
              <button type="button" (click)="step = step - 1" class="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
                Back
              </button>
            } @else {
              <div></div>
            }
            @if (step === 4) {
              <button type="button" [disabled]="!canPay" [class]="'flex items-center gap-2 px-6 sm:px-10 py-2.5 sm:py-3 rounded-lg font-display text-base sm:text-lg tracking-wider transition-all ' + (canPay ? 'bg-primary text-primary-foreground hover:opacity-90' : 'bg-muted text-muted-foreground cursor-not-allowed')">
                Pay {{ selectedDuration ? '\$' + selectedDuration.price.toFixed(2) : '' }}
              </button>
            } @else {
              <button type="button" (click)="canNext() && (step = step + 1)" [disabled]="!canNext()" [class]="'flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-display text-base sm:text-lg tracking-wider transition-all ' + (canNext() ? 'bg-primary text-primary-foreground hover:opacity-90' : 'bg-muted text-muted-foreground cursor-not-allowed')">
                Next
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            }
          </div>
        </div>
      </section>
    }
  `,
  styles: [],
})
export class BookingSectionComponent implements OnInit, OnDestroy {
  @ViewChild('sectionRef') sectionRef!: ElementRef<HTMLElement>;

  steps = STEPS;
  step = 0;
  started = false;
  dateStr = '';
  time = '';
  track = '';
  vehicle = '';
  duration = '';
  durationMinutes = 60;
  agreed = false;
  cardName = '';
  cardNumber = '';
  cardExpiry = '';
  cardCvc = '';
  email = '';

  timeSlots = TIME_SLOTS;
  trackData: TrackData[] = [
    { id: 'offroad', name: 'Offroad', image: 'assets/track-boulder.jpg', vehicles: [
      { id: 'utv', name: 'UTV', rate: 10, status: 'Available', image: 'assets/vehicle-rc.png' },
      { id: 'atv', name: 'ATV', rate: 10, status: 'Available', image: 'assets/vehicle-rc.png' },
      { id: 'dirt-bike', name: 'Dirt Bike', rate: 10, status: 'In Use', image: 'assets/vehicle-rc.png' },
    ]},
    { id: 'construction', name: 'Construction', image: 'assets/track-night.jpg', vehicles: [
      { id: 'excavator', name: 'Excavator', rate: 10, status: 'Available', image: 'assets/vehicle-rc.png' },
      { id: 'bulldozer', name: 'Bulldozer', rate: 10, status: 'Available', image: 'assets/vehicle-rc.png' },
      { id: 'dump-truck', name: 'Dump Truck', rate: 10, status: 'In Use', image: 'assets/vehicle-rc.png' },
    ]},
    { id: 'industrial', name: 'Industrial', image: 'assets/track-jungle.jpg', vehicles: [
      { id: 'crane', name: 'Crane', rate: 12, status: 'Available', image: 'assets/vehicle-rc.png' },
      { id: 'forklift', name: 'Forklift', rate: 10, status: 'Available', image: 'assets/vehicle-rc.png' },
      { id: 'loader', name: 'Loader', rate: 10, status: 'In Use', image: 'assets/vehicle-rc.png' },
    ]},
  ];
  durations: DurationOption[] = [
    { label: '1 Hour', price: 54, discount: 10, originalPrice: 60 },
    { label: '2 Hours', price: 96, discount: 20, originalPrice: 120 },
    { label: '10 Minutes', price: 10, discount: 0, originalPrice: 100 },
  ];

  private hashListener = () => this.checkHash();

  readonly Math = Math;

  get minDate(): string {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  get date(): Date | null {
    if (!this.dateStr) return null;
    const d = new Date(this.dateStr);
    return isNaN(d.getTime()) ? null : d;
  }

  get allVehicles() {
    const seen = new Set<string>();
    return this.trackData.flatMap(t => t.vehicles).filter(v => {
      if (seen.has(v.id)) return false;
      seen.add(v.id);
      return true;
    });
  }

  get selectedTrack(): TrackData | undefined {
    return this.trackData.find(t => t.id === this.track);
  }

  get selectedVehicle() {
    return this.trackData.flatMap(t => t.vehicles).find(v => v.id === this.vehicle);
  }

  get selectedDuration(): DurationOption | undefined {
    return this.durations.find(d => d.label === this.duration);
  }

  get canPay(): boolean {
    return !!(this.cardName && this.cardNumber && this.cardExpiry && this.cardCvc && this.email);
  }

  canNext(): boolean {
    if (this.step === 0) return !!this.dateStr && !!this.time;
    if (this.step === 1) return !!this.vehicle;
    if (this.step === 2) return !!this.track;
    if (this.step === 3) return !!this.duration && this.agreed;
    return false;
  }

  formatDuration(mins: number): string {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m.toString().padStart(2, '0')}m`;
  }

  private checkHash(): void {
    if (typeof window !== 'undefined' && window.location.hash === '#bookings') {
      this.started = true;
      setTimeout(() => this.sectionRef?.nativeElement?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }

  ngOnInit(): void {
    this.checkHash();
    window.addEventListener('hashchange', this.hashListener);
  }

  ngOnDestroy(): void {
    window.removeEventListener('hashchange', this.hashListener);
  }
}
