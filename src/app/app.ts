import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ArchitectureFlowCardComponent } from './components/architecture-flow-card/architecture-flow-card';
import { HoroscopeCardComponent } from './components/horoscope-card/horoscope-card';
import { SocialShareCardComponent } from './components/social-share-card/social-share-card';
import { WeatherTimeCardComponent } from './components/weather-time-card/weather-time-card';
import { ClockService } from './services/clock.service';
import { HoroscopeService } from './services/horoscope.service';
import { ShareService } from './services/share.service';
import { WeatherService } from './services/weather.service';

export type WeChatTab = 'all' | 'horoscope' | 'weather' | 'share' | 'flow';

export interface ChatBubble {
  id: number;
  sender: 'user' | 'master';
  authorZh: string;
  text: string;
  time: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    WeatherTimeCardComponent,
    HoroscopeCardComponent,
    SocialShareCardComponent,
    ArchitectureFlowCardComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly clockService = inject(ClockService);
  protected readonly weatherService = inject(WeatherService);
  protected readonly horoscopeService = inject(HoroscopeService);
  protected readonly shareService = inject(ShareService);

  protected readonly activeTab = signal<WeChatTab>('all');
  protected readonly searchQuery = signal<string>('');
  protected readonly draftMessage = signal<string>('');
  protected readonly customMessages = signal<ChatBubble[]>([]);

  protected readonly channels = computed(() => {
    const r = this.horoscopeService.reading();
    const w = this.weatherService.weather();
    const q = this.searchQuery().trim().toLowerCase();

    const items = [
      {
        id: 'all' as WeChatTab,
        avatarZh: '命',
        avatarBg: '#07c160',
        titleZh: '天命通 · 综合主页',
        titleEn: 'All-in-One WeChat Feed',
        preview: `${r.animal.emoji} ${r.fullTitleZh} (${r.fullTitleEn}) · ${r.force.hanzi}`,
        time: this.clockService.shortTime(),
      },
      {
        id: 'horoscope' as WeChatTab,
        avatarZh: r.animal.hanzi,
        avatarBg: '#c83c23',
        titleZh: '生肖阴阳五行',
        titleEn: 'Zodiac, Force & Element',
        preview: `☯ ${r.force.nameEn} · 「${r.currentQuote.idiomZh}」`,
        time: r.sexagenaryZh,
      },
      {
        id: 'weather' as WeChatTab,
        avatarZh: '天',
        avatarBg: '#2575d0',
        titleZh: '司天监实时气象',
        titleEn: 'Weather & Lunar Clock',
        preview: w
          ? `${w.condition.icon} ${w.condition.labelZh} ${w.temperature}°C · ${this.weatherService.selectedCity().nameZh}`
          : '正在同步天气 · Syncing...',
        time: this.clockService.shichen().hanzi,
      },
      {
        id: 'share' as WeChatTab,
        avatarZh: '友',
        avatarBg: '#d49b27',
        titleZh: '朋友圈社交分享',
        titleEn: 'Moments & Social Link',
        preview: this.shareService.copied()
          ? '✅ 链接已复制 · Link copied!'
          : '🔗 分享专属命理链接 · Share link',
        time: '分享',
      },
      {
        id: 'flow' as WeChatTab,
        avatarZh: '码',
        avatarBg: '#5c6f84',
        titleZh: '代码流向 · Signals',
        titleEn: 'Service → Component → View',
        preview: 'Angular Signals reactive architecture',
        time: 'MO',
      },
    ];

    if (!q) {
      return items;
    }
    return items.filter(
      (item) =>
        item.titleZh.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.preview.toLowerCase().includes(q)
    );
  });

  protected selectTab(tab: WeChatTab): void {
    this.activeTab.set(tab);
  }

  protected sendChatMessage(): void {
    const text = this.draftMessage().trim();
    if (!text) {
      return;
    }

    const nowTime = this.clockService.shortTime();
    const r = this.horoscopeService.reading();
    const w = this.weatherService.weather();
    const weatherSnippet = w
      ? `${this.weatherService.selectedCity().nameZh}当前${w.condition.labelZh} (${w.condition.labelEn}, ${w.temperature}°C)`
      : '清风徐来';

    const userMsg: ChatBubble = {
      id: Date.now(),
      sender: 'user',
      authorZh: '我',
      text,
      time: nowTime,
    };

    // Rotate quote on oracle reply so the user sees Signals react live!
    this.horoscopeService.randomizeQuote();
    const updatedReading = this.horoscopeService.reading();

    const masterReply: ChatBubble = {
      id: Date.now() + 1,
      sender: 'master',
      authorZh: '师',
      text:
        `吉祥！${weatherSnippet}。作为 ${updatedReading.fullTitleZh} (${updatedReading.fullTitleEn} · ${updatedReading.force.hanzi} ${updatedReading.force.nameEn})，` +
        `赠你箴言：「${updatedReading.currentQuote.idiomZh}」— ${updatedReading.currentQuote.textEn}`,
      time: nowTime,
    };

    this.customMessages.update((prev) => [...prev, userMsg, masterReply]);
    this.draftMessage.set('');
  }
}
