import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import {
  CityOption,
  OpenMeteoResponse,
  WeatherConditionInfo,
  WeatherState,
} from '../models/weather.model';

export const PRESET_CITIES: readonly CityOption[] = [
  {
    id: 'brussels',
    nameEn: 'Brussels',
    nameZh: '布鲁塞尔',
    pinyin: "Bùlǔsài'ěr",
    regionZh: '比利时 · Belgium',
    latitude: 50.8503,
    longitude: 4.3517,
    timezone: 'Europe/Brussels',
  },
  {
    id: 'amsterdam',
    nameEn: 'Amsterdam',
    nameZh: '阿姆斯特丹',
    pinyin: 'Āmǔsītèdān',
    regionZh: '荷兰 · Netherlands',
    latitude: 52.3676,
    longitude: 4.9041,
    timezone: 'Europe/Amsterdam',
  },
  {
    id: 'beijing',
    nameEn: 'Beijing',
    nameZh: '北京',
    pinyin: 'Běijīng',
    regionZh: '中国 · China',
    latitude: 39.9042,
    longitude: 116.4074,
    timezone: 'Asia/Shanghai',
  },
  {
    id: 'shanghai',
    nameEn: 'Shanghai',
    nameZh: '上海',
    pinyin: 'Shànghǎi',
    regionZh: '中国 · China',
    latitude: 31.2304,
    longitude: 121.4737,
    timezone: 'Asia/Shanghai',
  },
  {
    id: 'chengdu',
    nameEn: 'Chengdu',
    nameZh: '成都',
    pinyin: 'Chéngdū',
    regionZh: '四川 · Sichuan',
    latitude: 30.5728,
    longitude: 104.0668,
    timezone: 'Asia/Shanghai',
  },
  {
    id: 'hongkong',
    nameEn: 'Hong Kong',
    nameZh: '香港',
    pinyin: 'Xiānggǎng',
    regionZh: '中国 · China',
    latitude: 22.3193,
    longitude: 114.1694,
    timezone: 'Asia/Hong_Kong',
  },
];

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private readonly http = inject(HttpClient);

  // Private writable state signals (Service layer)
  readonly #selectedCity = signal<CityOption>(PRESET_CITIES[0]);
  readonly #activeTimezone = signal<string>(PRESET_CITIES[0].timezone);
  readonly #weather = signal<WeatherState | null>(null);
  readonly #loading = signal<boolean>(false);
  readonly #error = signal<string | null>(null);

  // Public read-only signals & computed derivations
  readonly cities = PRESET_CITIES;
  readonly selectedCity = this.#selectedCity.asReadonly();
  readonly activeTimezone = this.#activeTimezone.asReadonly();
  readonly weather = this.#weather.asReadonly();
  readonly loading = this.#loading.asReadonly();
  readonly error = this.#error.asReadonly();

  readonly mainSummary = computed(() => {
    const w = this.#weather();
    if (!w) {
      return '正在加载天气 · Loading weather...';
    }
    return `${w.condition.icon} ${w.condition.labelZh} · ${w.condition.labelEn} (${Math.round(w.temperature)}°C)`;
  });

  constructor() {
    this.fetchWeatherForCity(this.#selectedCity());
  }

  selectCityById(cityId: string): void {
    const found = this.cities.find((c) => c.id === cityId);
    if (found) {
      this.#selectedCity.set(found);
      this.#activeTimezone.set(found.timezone);
      this.fetchWeatherForCity(found);
    }
  }

  useGeolocation(): void {
    if (typeof navigator === 'undefined' || !('geolocation' in navigator)) {
      this.#error.set('Geolocation is not supported in this browser.');
      return;
    }

    this.#loading.set(true);
    this.#error.set(null);

    const browserTz =
      Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/Brussels';

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const customCity: CityOption = {
          id: 'my-location',
          nameEn: 'My Location',
          nameZh: '我的位置',
          pinyin: 'Wǒ de Wèizhì',
          regionZh: '当前定位 · GPS',
          latitude: Number(pos.coords.latitude.toFixed(4)),
          longitude: Number(pos.coords.longitude.toFixed(4)),
          timezone: browserTz,
        };
        this.#selectedCity.set(customCity);
        this.#activeTimezone.set(browserTz);
        this.fetchWeatherForCity(customCity);
      },
      () => {
        this.#loading.set(false);
        this.#error.set('定位未授权 · Location permission declined — showing selected city.');
      },
      { timeout: 8000 }
    );
  }

  refresh(): void {
    this.fetchWeatherForCity(this.#selectedCity());
  }

  private fetchWeatherForCity(city: CityOption): void {
    this.#loading.set(true);
    this.#error.set(null);

    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${city.latitude}&longitude=${city.longitude}` +
      `&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day` +
      `&timezone=auto`;

    this.http.get<OpenMeteoResponse>(url).subscribe({
      next: (res) => {
        const resolvedTz = res.timezone || city.timezone;
        this.#activeTimezone.set(resolvedTz);

        const isDay = res.current.is_day === 1;
        const condition = this.mapWmoCode(res.current.weather_code, isDay);

        this.#weather.set({
          temperature: Math.round(res.current.temperature_2m),
          apparentTemperature: Math.round(res.current.apparent_temperature),
          humidity: res.current.relative_humidity_2m,
          windSpeed: Math.round(res.current.wind_speed_10m),
          isDay,
          condition,
          updatedAt: new Date().toLocaleTimeString('en-GB', {
            timeZone: resolvedTz,
            hour: '2-digit',
            minute: '2-digit',
          }),
        });
        this.#loading.set(false);
      },
      error: () => {
        this.#loading.set(false);
        this.#error.set('天气服务暂不可用 · Could not reach weather service.');
      },
    });
  }

  private mapWmoCode(code: number, isDay: boolean): WeatherConditionInfo {
    if (code === 0) {
      return {
        code,
        labelZh: isDay ? '晴朗' : '晴夜',
        pinyin: isDay ? 'Qínglǎng' : 'Qíngyè',
        labelEn: isDay ? 'Clear Sky' : 'Clear Night',
        icon: isDay ? '☀️' : '🌙',
        qiNote: isDay ? '阳火充盈 · Radiant Yang Qi' : '太阴澄澈 · Tranquil Yin Qi',
      };
    }
    if (code === 1 || code === 2) {
      return {
        code,
        labelZh: '多云',
        pinyin: 'Duōyún',
        labelEn: 'Partly Cloudy',
        icon: isDay ? '⛅' : '☁️',
        qiNote: '阴阳调和 · Balanced Sky Qi',
      };
    }
    if (code === 3) {
      return {
        code,
        labelZh: '阴天',
        pinyin: 'Yīntiān',
        labelEn: 'Overcast',
        icon: '☁️',
        qiNote: '云气凝聚 · Gathered Cloud Qi',
      };
    }
    if (code === 45 || code === 48) {
      return {
        code,
        labelZh: '薄雾',
        pinyin: 'Bówù',
        labelEn: 'Misty / Fog',
        icon: '🌫️',
        qiNote: '水木氤氲 · Mountain Mist Qi',
      };
    }
    if (code >= 51 && code <= 57) {
      return {
        code,
        labelZh: '细雨',
        pinyin: 'Xìyǔ',
        labelEn: 'Light Drizzle',
        icon: '🌦️',
        qiNote: '润物无声 · Nourishing Water Qi',
      };
    }
    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
      return {
        code,
        labelZh: '降雨',
        pinyin: 'Jiàngyǔ',
        labelEn: 'Rain Showers',
        icon: '🌧️',
        qiNote: '水行旺盛 · Flowing Water Qi',
      };
    }
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
      return {
        code,
        labelZh: '瑞雪',
        pinyin: 'Ruìxuě',
        labelEn: 'Snowfall',
        icon: '❄️',
        qiNote: '瑞雪兆丰年 · Auspicious Snow Qi',
      };
    }
    if (code >= 95) {
      return {
        code,
        labelZh: '雷雨',
        pinyin: 'Léiyǔ',
        labelEn: 'Thunderstorm',
        icon: '⛈️',
        qiNote: '雷火激荡 · Dynamic Thunder Qi',
      };
    }
    return {
      code,
      labelZh: '微风',
      pinyin: 'Wēifēng',
      labelEn: 'Mild Breeze',
      icon: '🌤️',
      qiNote: '清风徐来 · Gentle Wind Qi',
    };
  }
}
