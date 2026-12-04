import { computed, inject, Injectable, signal } from '@angular/core';
import { HoroscopeService } from './horoscope.service';
import { WeatherService } from './weather.service';

export interface SocialPlatformLink {
  id: string;
  labelEn: string;
  labelZh: string;
  badge: string;
  colorHex: string;
  url: string;
}

@Injectable({ providedIn: 'root' })
export class ShareService {
  private readonly horoscopeService = inject(HoroscopeService);
  private readonly weatherService = inject(WeatherService);

  readonly #copied = signal<boolean>(false);
  readonly #openedFromSharedLink = signal<boolean>(false);

  readonly copied = this.#copied.asReadonly();
  readonly openedFromSharedLink = this.#openedFromSharedLink.asReadonly();

  // Reactive shareable deep-link URL derived from Signals!
  readonly shareUrl = computed<string>(() => {
    const reading = this.horoscopeService.reading();
    const cityId = this.weatherService.selectedCity().id;

    const base =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : 'https://china-app.example.com/';

    const params = new URLSearchParams({
      bday: reading.birthDate,
      q: String(reading.quoteIndex),
      city: cityId,
    });

    return `${base}?${params.toString()}`;
  });

  readonly shareText = computed<string>(() => {
    const r = this.horoscopeService.reading();
    return (
      `${r.animal.emoji} 我的生肖命理 · My Chinese Zodiac: ${r.fullTitleZh} (${r.fullTitleEn}) ` +
      `| ${r.force.hanzi} ${r.force.nameEn} · 五行属${r.birthElement.hanzi} ` +
      `— "${r.currentQuote.idiomZh}: ${r.currentQuote.textEn}"`
    );
  });

  readonly socialLinks = computed<SocialPlatformLink[]>(() => {
    const encodedUrl = encodeURIComponent(this.shareUrl());
    const encodedText = encodeURIComponent(this.shareText());
    const encodedCombined = encodeURIComponent(`${this.shareText()} ${this.shareUrl()}`);

    return [
      {
        id: 'whatsapp',
        labelEn: 'WhatsApp',
        labelZh: 'WhatsApp 分享',
        badge: '💬',
        colorHex: '#25D366',
        url: `https://wa.me/?text=${encodedCombined}`,
      },
      {
        id: 'x',
        labelEn: 'X / Twitter',
        labelZh: 'X 社交动态',
        badge: '𝕏',
        colorHex: '#14171A',
        url: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      },
      {
        id: 'telegram',
        labelEn: 'Telegram',
        labelZh: '电报分享',
        badge: '✈️',
        colorHex: '#24A1DE',
        url: `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`,
      },
      {
        id: 'facebook',
        labelEn: 'Facebook',
        labelZh: '脸书主页',
        badge: '📘',
        colorHex: '#1877F2',
        url: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      },
    ];
  });

  readonly canNativeShare =
    typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  constructor() {
    this.hydrateFromQueryParams();
  }

  async copyShareLink(): Promise<void> {
    const link = this.shareUrl();
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard) {
        await navigator.clipboard.writeText(link);
        this.triggerCopiedFeedback();
      }
    } catch {
      this.triggerCopiedFeedback();
    }
  }

  async triggerNativeShare(): Promise<void> {
    if (!this.canNativeShare) {
      await this.copyShareLink();
      return;
    }
    try {
      await navigator.share({
        title: '微信 · 天命通 | WeChat Chinese Horoscope',
        text: this.shareText(),
        url: this.shareUrl(),
      });
    } catch {
      // User dismissed native share sheet
    }
  }

  dismissSharedBanner(): void {
    this.#openedFromSharedLink.set(false);
  }

  private triggerCopiedFeedback(): void {
    this.#copied.set(true);
    setTimeout(() => this.#copied.set(false), 2500);
  }

  private hydrateFromQueryParams(): void {
    if (typeof window === 'undefined') {
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const bday = params.get('bday');
    const qParam = params.get('q');
    const city = params.get('city');

    if (bday && /^\d{4}-\d{2}-\d{2}$/.test(bday)) {
      const parsedQ = qParam !== null ? Number(qParam) : undefined;
      this.horoscopeService.setBirthDate(bday, parsedQ);
      this.#openedFromSharedLink.set(true);
    }

    if (city && city !== 'my-location') {
      this.weatherService.selectCityById(city);
    }
  }
}
