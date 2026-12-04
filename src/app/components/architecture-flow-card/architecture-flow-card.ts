import { Component, inject } from '@angular/core';
import { ClockService } from '../../services/clock.service';
import { HoroscopeService } from '../../services/horoscope.service';
import { ShareService } from '../../services/share.service';
import { WeatherService } from '../../services/weather.service';

@Component({
  selector: 'app-architecture-flow-card',
  standalone: true,
  templateUrl: './architecture-flow-card.html',
  styleUrl: './architecture-flow-card.css',
})
export class ArchitectureFlowCardComponent {
  protected readonly clockService = inject(ClockService);
  protected readonly weatherService = inject(WeatherService);
  protected readonly horoscopeService = inject(HoroscopeService);
  protected readonly shareService = inject(ShareService);
}
