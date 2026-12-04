import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { ClockService } from './services/clock.service';
import { HoroscopeService } from './services/horoscope.service';
import { WeatherService } from './services/weather.service';

describe('ChinaApp (WeChat Horoscope & Weather)', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();
  });

  it('should create the WeChat app and render Chinese header', async () => {
    const fixture = TestBed.createComponent(App);
    const httpMock = TestBed.inject(HttpTestingController);

    const req = httpMock.expectOne((r) => r.url.includes('api.open-meteo.com'));
    req.flush({
      current: {
        time: '2026-12-04T22:00',
        temperature_2m: 9,
        apparent_temperature: 7,
        relative_humidity_2m: 80,
        weather_code: 2,
        wind_speed_10m: 14,
        is_day: 0,
      },
    });

    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('天命通');
    httpMock.verify();
  });

  it('should compute Metal Dragon and Yang Force for 2000-08-08', () => {
    const service = TestBed.inject(HoroscopeService);
    service.setBirthDate('2000-08-08', 0);

    const r = service.reading();
    expect(r.animal.nameEn).toBe('Dragon');
    expect(r.animal.hanzi).toBe('龙');
    expect(r.birthElement.nameEn).toBe('Metal');
    expect(r.birthElement.hanzi).toBe('金');
    expect(r.force.key).toBe('yang');
    expect(r.adjustedForLunarNewYear).toBe(false);
  });

  it('should adjust dates before Chinese New Year (2000-01-20 -> 1999 Earth Rabbit Yin)', () => {
    const service = TestBed.inject(HoroscopeService);
    service.setBirthDate('2000-01-20', 0);

    const r = service.reading();
    expect(r.lunarYear).toBe(1999);
    expect(r.adjustedForLunarNewYear).toBe(true);
    expect(r.animal.nameEn).toBe('Rabbit');
    expect(r.birthElement.nameEn).toBe('Earth');
    expect(r.force.key).toBe('yin');
  });

  it('should always pick a different quote when randomizeQuote() is called', () => {
    const service = TestBed.inject(HoroscopeService);
    service.setBirthDate('2000-08-08', 0);
    const firstIdx = service.reading().quoteIndex;
    service.randomizeQuote();
    expect(service.reading().quoteIndex).not.toBe(firstIdx);
  });

  it('should update ClockService timezone and time when switching region to Beijing', () => {
    const httpMock = TestBed.inject(HttpTestingController);
    const weatherService = TestBed.inject(WeatherService);
    const clockService = TestBed.inject(ClockService);

    // Flush initial Brussels request
    httpMock.expectOne((r) => r.url.includes('latitude=50.8503')).flush({
      timezone: 'Europe/Brussels',
      current: {
        time: '2026-12-04T22:00',
        temperature_2m: 9,
        apparent_temperature: 7,
        relative_humidity_2m: 80,
        weather_code: 2,
        wind_speed_10m: 14,
        is_day: 0,
      },
    });

    const brusselsTime = clockService.shortTime();
    expect(weatherService.activeTimezone()).toBe('Europe/Brussels');

    // Switch to Beijing (Asia/Shanghai)
    weatherService.selectCityById('beijing');
    httpMock.expectOne((r) => r.url.includes('latitude=39.9042')).flush({
      timezone: 'Asia/Shanghai',
      current: {
        time: '2026-12-05T05:00',
        temperature_2m: 3,
        apparent_temperature: 0,
        relative_humidity_2m: 45,
        weather_code: 0,
        wind_speed_10m: 8,
        is_day: 0,
      },
    });

    expect(weatherService.activeTimezone()).toBe('Asia/Shanghai');
    expect(clockService.timezoneLabel()).toContain('北京 · Beijing');
    expect(clockService.shortTime()).not.toBe(brusselsTime);
    httpMock.verify();
  });
});
