import { Component, inject } from '@angular/core';
import { HoroscopeService } from '../../services/horoscope.service';

interface PresetBirthday {
  label: string;
  date: string;
}

@Component({
  selector: 'app-horoscope-card',
  standalone: true,
  templateUrl: './horoscope-card.html',
  styleUrl: './horoscope-card.css',
})
export class HoroscopeCardComponent {
  protected readonly horoscopeService = inject(HoroscopeService);

  protected readonly presetBirthdays: readonly PresetBirthday[] = [
    { label: '2000-08-08 · 金龙 Metal Dragon', date: '2000-08-08' },
    { label: '2000-01-20 · 春节前 Before CNY (土兔)', date: '2000-01-20' },
    { label: '1996-05-12 · 火鼠 Fire Rat', date: '1996-05-12' },
    { label: '2002-09-18 · 水马 Water Horse', date: '2002-09-18' },
    { label: '2004-11-03 · 木猴 Wood Monkey', date: '2004-11-03' },
    { label: '2026-06-01 · 火马 Fire Horse', date: '2026-06-01' },
  ];

  protected onBirthdayChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.value) {
      this.horoscopeService.setBirthDate(input.value);
    }
  }

  protected selectPreset(date: string): void {
    this.horoscopeService.setBirthDate(date);
  }
}
