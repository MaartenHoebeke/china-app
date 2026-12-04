import { computed, DestroyRef, inject, Injectable, signal } from '@angular/core';

export interface ShichenPeriod {
  hanzi: string;
  pinyin: string;
  range: string;
  guardianZh: string;
  guardianEn: string;
  greetingZh: string;
  greetingEn: string;
}

const WEEKDAYS_ZH = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'] as const;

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

  // Private writable signal updated every second
  readonly #now = signal<Date>(new Date());

  // Public read-only & computed signals consumed by components/views
  readonly now = this.#now.asReadonly();

  readonly timeString = computed(() => {
    const date = this.#now();
    return date.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  });

  readonly shortTime = computed(() => {
    const date = this.#now();
    return date.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
    });
  });

  readonly dateEn = computed(() => {
    return this.#now().toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  });

  readonly dateZh = computed(() => {
    const d = this.#now();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    const weekday = WEEKDAYS_ZH[d.getDay()];
    return `${year}年${month}月${day}日 · ${weekday}`;
  });

  readonly shichen = computed<ShichenPeriod>(() => {
    const hour = this.#now().getHours();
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
