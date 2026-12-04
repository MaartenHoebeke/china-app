import { Component, inject } from '@angular/core';
import { HoroscopeService } from '../../services/horoscope.service';
import { ShareService } from '../../services/share.service';

@Component({
  selector: 'app-social-share-card',
  standalone: true,
  templateUrl: './social-share-card.html',
  styleUrl: './social-share-card.css',
})
export class SocialShareCardComponent {
  protected readonly shareService = inject(ShareService);
  protected readonly horoscopeService = inject(HoroscopeService);
}
