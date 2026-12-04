import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';
import { WeatherService } from './weather.service';

export interface ShichenPeriod {
  hanzi: string;
  pinyin: string;
  range: string;
  guardianZh: string;
  guardianEn: string;
  greetingZh: string;
  greetingEn: string;
}

const WEEKDAY_MAP_ZH: Record<string, string> = {
  Sun: '星期日',
  Mon: '星期一',
  Tue: '星期二',
  Wed: '星期三',
  Thu: '星期四',
  Fri: '星期五',
  Sat: '星期六',
};

const SHICHEN_LIST: readonly ShichenPeriod[] = [
  {
    hanzi: '子时',
    pinyin: 'Zǐ Shí',
    range: '23:00–01:00',
    guardianZh: '鼠',
    guardianEn: 'Rat Hour',
    greetingZh: '夜深安宁',
    greetingEn: 'Midnight stillness',
  },
  {
    hanzi: '丑时',
    pinyin: 'Chǒu Shí',
    range: '01:00–03:00',
    guardianZh: '牛',
    guardianEn: 'Ox Hour',
    greetingZh: '万籁俱寂',
    greetingEn: 'Deep night calm',
  },
  {
    hanzi: '寅时',
    pinyin: 'Yín Shí',
    range: '03:00–05:00',
    guardianZh: '虎',
    guardianEn: 'Tiger Hour',
    greetingZh: '黎明将至',
    greetingEn: 'Before the dawn',
  },
  {
    hanzi: '卯时',
    pinyin: 'Mǎo Shí',
    range: '05:00–07:00',
    guardianZh: '兔',
    guardianEn: 'Rabbit Hour',
    greetingZh: '旭日东升',
    greetingEn: 'Sunrise energy',
  },
  {
    hanzi: '辰时',
    pinyin: 'Chén Shí',
    range: '07:00–09:00',
    guardianZh: '龙',
    guardianEn: 'Dragon Hour',
    greetingZh: '早上好',
    greetingEn: 'Good morning',
  },
  {
    hanzi: '巳时',
    pinyin: 'Sì Shí',
    range: '09:00–11:00',
    guardianZh: '蛇',
    guardianEn: 'Snake Hour',
    greetingZh: '上午吉祥',
    greetingEn: 'Bright morning focus',
  },
  {
    hanzi: '午时',
    pinyin: 'Wǔ Shí',
    range: '11:00–13:00',
    guardianZh: '马',
    guardianEn: 'Horse Hour',
    greetingZh: '中午好',
    greetingEn: 'High noon vitality',
  },
  {
    hanzi: '未时',
    pinyin: 'Wèi Shí',
    range: '13:00–15:00',
    guardianZh: '羊',
    guardianEn: 'Goat Hour',
    greetingZh: '午后安康',
    greetingEn: 'Gentle afternoon',
  },
  {
    hanzi: '申时',
    pinyin: 'Shēn Shí',
    range: '15:00–17:00',
    guardianZh: '猴',
    guardianEn: 'Monkey Hour',
    greetingZh: '灵思敏捷',
    greetingEn: 'Sharp afternoon mind',
  },
  {
    hanzi: '酉时',
    pinyin: 'Yǒu Shí',
    range: '17:00–19:00',
    guardianZh: '鸡',
    guardianEn: 'Rooster Hour',
    greetingZh: '暮色温馨',
    greetingEn: 'Golden dusk',
  },
  {
    hanzi: '戌时',
    pinyin: 'Xū Shí',
    range: '19:00–21:00',
    guardianZh: '狗',
    guardianEn: 'Dog Hour',
    greetingZh: '晚上好',
    greetingEn: 'Good evening',
  },
  {
    hanzi: '亥时',
    pinyin: 'Hài Shí',
    range: '21:00–23:00',
    guardianZh: '猪',
    guardianEn: 'Pig Hour',
    greetingZh: '夜安好梦',
    greetingEn: 'Peaceful night',
  },
];

@Injectable({ providedIn: 'root' })
export class ClockService {
  private readonly destroyRef = inject(DestroyRef);
  private readonly weatherService = inject(WeatherService);

  // Private writable signal updated every second
  readonly #now = signal<Date>(new Date());

  // Extract date/time components in the active region's IANA timezone
  private readonly zonedParts = computed(() => {
    const date = this.#now();
    const tz = this.weatherService.activeTimezone();

    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: tz,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
      timeZoneName: 'shortOffset',
    }).formatToParts(date);

    const get = (type: Intl.DateTimeFormatPartTypes): string =>
      parts.find((p) => p.type === type)?.value ?? '';

    const rawHour = Number(get('hour'));
    const hour = Number.isNaN(rawHour) ? 0 : rawHour % 24;

    return {
      year: get('year'),
      month: get('month'),
      day: get('day'),
      weekdayShort: get('weekday'),
      hourStr: String(hour).padStart(2, '0'),
      hourNum: hour,
      minute: get('minute'),
      second: get('second'),
      offset: get('timeZoneName') || tz,
      timeZone: tz,
    };
  });

  // Public read-only & computed signals consumed by components/views
  readonly now = this.#now.asReadonly();

  readonly timezoneLabel = computed(() => {
    const z = this.zonedParts();
    const city = this.weatherService.selectedCity();
    return `${city.nameZh} · ${city.nameEn} (${z.offset})`;
  });

  readonly timeString = computed(() => {
    const z = this.zonedParts();
    return `${z.hourStr}:${z.minute}:${z.second}`;
  });

  readonly shortTime = computed(() => {
    const z = this.zonedParts();
    return `${z.hourStr}:${z.minute}`;
  });

  readonly dateEn = computed(() => {
    const tz = this.weatherService.activeTimezone();
    return this.#now().toLocaleDateString('en-US', {
      timeZone: tz,
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  });

  readonly dateZh = computed(() => {
    const z = this.zonedParts();
    const weekday = WEEKDAY_MAP_ZH[z.weekdayShort] ?? '星期';
    return `${z.year}年${z.month}月${z.day}日 · ${weekday}`;
  });

  readonly shichen = computed<ShichenPeriod>(() => {
    const hour = this.zonedParts().hourNum;
    const index = Math.floor(((hour + 1) % 24) / 2);
    return SHICHEN_LIST[index];
  });

  constructor() {
    const timer = setInterval(() => {
      this.#now.set(new Date());
    }, 1000);

    this.destroyRef.onDestroy(() => clearInterval(timer));
  }
}
