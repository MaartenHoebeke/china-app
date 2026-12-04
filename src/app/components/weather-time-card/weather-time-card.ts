import { Component, inject } from '@angular/core';
import { ClockService } from '../../services/clock.service';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-weather-time-card',
  standalone: true,
  templateUrl: './weather-time-card.html',
  styleUrl: './weather-time-card.css',
})
export class WeatherTimeCardComponent {
  protected readonly clockService = inject(ClockService);
  protected readonly weatherService = inject(WeatherService);

  protected onCityChange(event: Event): void {
    const selectEl = event.target as HTMLSelectElement;
    this.weatherService.selectCityById(selectEl.value);
  }
}
