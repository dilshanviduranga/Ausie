import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

@Component({
  selector: 'app-booking-calendar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="rounded-lg border border-border bg-card p-3 sm:p-4 w-full max-w-full">
      <!-- Month navigation -->
      <div class="flex items-center justify-between mb-4">
        <button
          type="button"
          (click)="prevMonth()"
          class="h-8 w-8 flex items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
          aria-label="Previous month"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <span class="font-display text-base sm:text-lg text-foreground tracking-wider">{{ monthLabel }}</span>
        <button
          type="button"
          (click)="nextMonth()"
          class="h-8 w-8 flex items-center justify-center rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
          aria-label="Next month"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      <!-- Weekday headers -->
      <div class="grid grid-cols-7 gap-0.5 mb-2">
        @for (day of weekdayLabels; track day) {
          <div class="text-center text-[10px] sm:text-xs font-medium text-muted-foreground py-1">{{ day }}</div>
        }
      </div>

      <!-- Days grid -->
      <div class="grid grid-cols-7 gap-0.5">
        @for (cell of calendarCells; track cell.key) {
          @if (cell.empty) {
            <div class="aspect-square"></div>
          } @else {
            <button
              type="button"
              (click)="selectDate(cell.date)"
              [disabled]="cell.disabled"
              [class]="getDayCellClass(cell)"
            >
              {{ cell.day }}
            </button>
          }
        }
      </div>
    </div>
  `,
  styles: [`
    button:disabled {
      cursor: not-allowed;
    }
  `],
})
export class BookingCalendarComponent implements OnChanges {
  @Input() selectedDate = ''; // yyyy-MM-dd
  @Input() minDate = '';      // yyyy-MM-dd (today)
  @Output() dateChange = new EventEmitter<string>();

  weekdayLabels = WEEKDAY_LABELS;
  viewDate = new Date();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedDate'] && this.selectedDate) {
      const d = this.parseDate(this.selectedDate);
      if (d) this.viewDate = new Date(d.getFullYear(), d.getMonth(), 1);
    }
  }

  private parseDate(str: string): Date | null {
    if (!str || str.length < 10) return null;
    const d = new Date(str);
    return isNaN(d.getTime()) ? null : d;
  }

  get monthLabel(): string {
    return this.viewDate.toLocaleDateString('en-AU', { month: 'long', year: 'numeric' });
  }

  get calendarCells(): { key: string; day: number; date: Date; disabled: boolean; empty: boolean; selected: boolean }[] {
    const year = this.viewDate.getFullYear();
    const month = this.viewDate.getMonth();
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const startPad = first.getDay();
    const daysInMonth = last.getDate();
    const today = this.todayStr();
    const selected = this.selectedDate;

    const cells: { key: string; day: number; date: Date; disabled: boolean; empty: boolean; selected: boolean }[] = [];
    let keyIdx = 0;

    for (let i = 0; i < startPad; i++) {
      cells.push({ key: `empty-${keyIdx++}`, day: 0, date: new Date(), disabled: false, empty: true, selected: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const date = new Date(year, month, d);
      const dateStr = this.dateToStr(date);
      const disabled = dateStr < today;
      const selectedDay = dateStr === selected;
      cells.push({ key: `day-${d}`, day: d, date, disabled, empty: false, selected: selectedDay });
    }

    const total = cells.length;
    const remainder = total % 7;
    const padEnd = remainder === 0 ? 0 : 7 - remainder;
    for (let i = 0; i < padEnd; i++) {
      cells.push({ key: `empty-end-${keyIdx++}`, day: 0, date: new Date(), disabled: false, empty: true, selected: false });
    }

    return cells;
  }

  prevMonth(): void {
    this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() - 1);
  }

  nextMonth(): void {
    this.viewDate = new Date(this.viewDate.getFullYear(), this.viewDate.getMonth() + 1);
  }

  selectDate(date: Date): void {
    const str = this.dateToStr(date);
    const today = this.todayStr();
    if (str < today) return;
    this.dateChange.emit(str);
  }

  getDayCellClass(cell: { empty: boolean; disabled: boolean; selected: boolean }): string {
    const base = 'aspect-square w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-md text-sm font-medium transition-colors';
    if (cell.empty) return base + ' invisible';
    if (cell.disabled) {
      return base + ' text-muted-foreground/50 cursor-not-allowed';
    }
    if (cell.selected) {
      return base + ' bg-primary text-primary-foreground hover:bg-primary/90';
    }
    return base + ' text-foreground hover:bg-primary/15 hover:text-primary';
  }

  private dateToStr(d: Date): string {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  private todayStr(): string {
    return this.dateToStr(new Date());
  }
}
