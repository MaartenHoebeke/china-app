# 微信 · 天命通 (WeChat Chinese Horoscope & Weather)

Een responsieve **WeChat (微信)**-geïnspireerde webapplicatie gebouwd met **Angular 22**, **Standalone Components** en **Angular Signals**.

## ✨ Features

- **WeChat Design & Chinese Karakters (`微信风格`)**: Authentieke WeChat-layout (donkere linker-icoonbalk + kanalenlijst op desktop, mobiele WeChat tab-bar op smartphones), traditionele rode zegelstempels (`印章`), Chinese karakters + pinyin + Engels.
- **Live Datum, Tijd & Chinees Dubbeluur (`ClockService`)**: Live klok op de seconde, Chinese datumnotatie (`年月日 · 星期`) en het traditionele Chinese *Shichen* (`十二时辰`).
- **Actueel Weer (`WeatherService` — Extra Service)**: Haalt via `HttpClient` en de gratis **Open-Meteo API** (geen API-key nodig!) de actuele weersomstandigheden op in het Chinees + Engels, inclusief stedenkiezer (Brussel, Amsterdam, Beijing, Shanghai, Chengdu, Hong Kong) en browser-GPS (`我的位置`).
- **Chinese Horoscoop, Elementen & Yin/Yang Kracht (`HoroscopeService`)**:
  - Berekent op basis van je geboortedatum (inclusief exacte correctie voor **Chinees Nieuwjaar / 春节**!) je **Chinese Sterrenbeeld (`生肖`, 12 dieren)**.
  - Toont zowel je **Geboortejaar-element (`五行`: Hout `木`, Vuur `火`, Aarde `土`, Metaal `金`, Water `水`)** als het **vaste dier-element (`本命五行`)**.
  - Toont je geboortedatum-gerelateerde **Yin/Yang Kracht (`阴阳之力`)** met klassieke spreuk uit de *I Tjing* / *Tao Te Ching*.
  - Genereert een **willekeurige quote / eigenschap (`今日箴言`)** met één klik op `🎲 换一句 · Random Quote`.
- **Deelbare Link voor Socials (`ShareService`)**: Genereert automatisch een reactieve deep-link (`?bday=YYYY-MM-DD&q=...&city=...`) met kopieerknop en directe deelknoppen voor WhatsApp, X/Twitter, Telegram, Facebook en Native Share.

---

## 🔄 Architectuur: `Service → Signals → Component → View (en terug)`

```text
  [ Gebruiker klikt / kiest datum in VIEW (.html) ]
                         │
                         ▼  (event binding: (change), (click))
  [ COMPONENT (.ts) roept methode aan op SERVICE ]
                         │
                         ▼  setBirthDate() / randomizeQuote() / selectCityById()
  [ SERVICE (.service.ts) past private writable #signal aan ]
                         │
                         ▼  automatische dependency tracking
  [ COMPUTED SIGNALS berekenen nieuwe afgeleide state ]
                         │
                         ▼  readonly signals gelezen in template
  [ VIEW (.html) werkt alleen de gewijzigde DOM-elementen bij ]
```

### Overzicht per laag

| Laag | Bestand | Verantwoordelijkheid |
| :--- | :--- | :--- |
| **Models** | `src/app/models/horoscope.model.ts`, `weather.model.ts` | TypeScript interfaces voor sterke typering |
| **Services** | `src/app/services/horoscope.service.ts` | Beheert `#birthDate` & `#quoteIndex` signals en berekent `reading = computed(...)` |
| **Services** | `src/app/services/weather.service.ts` | Roept Open-Meteo API aan via `HttpClient` en vult `#weather`, `#loading`, `#error` signals |
| **Services** | `src/app/services/clock.service.ts` | Tikt elke seconde `#now` bij en berekent Chinese datum & `shichen` |
| **Services** | `src/app/services/share.service.ts` | Combineert signals uit `HoroscopeService` + `WeatherService` tot een deelbare URL (`shareUrl = computed(...)`) |
| **Components** | `src/app/components/*` | Injecteren services met `inject()` en geven acties uit de template door |
| **Views** | `src/app/components/*/*.html` | Moderne Angular `@let`, `@if`, `@for` templates zonder handmatige `subscribe()` |

---

## 🚀 Lokaal draaien & bouwen

```bash
# Start development server op http://localhost:4200
npm start

# Draai de unit tests (Vitest)
npm test -- --watch=false

# Maak productie-build in dist/china-app/browser
npm run build
```

---

## 🌐 GitHub & Static Hosting Deployment

Dit project bevat kant-en-klare configuraties voor **GitHub Pages**, **Netlify** en **Vercel**:

### Optie 1: GitHub + GitHub Pages (automatisch via GitHub Actions)
1. Maak een nieuwe lege repository aan op GitHub (bijv. `china-app`).
2. Koppel en push deze map:
   ```bash
   git remote add origin https://github.com/<jouw-gebruikersnaam>/china-app.git
   git push -u origin main
   ```
3. Ga op GitHub naar **Settings → Pages → Build and deployment** en kies bij **Source**: `GitHub Actions`.
4. De workflow in `.github/workflows/deploy-pages.yml` bouwt en publiceert je Angular-app automatisch bij elke push naar `main`!

### Optie 2: Netlify (`netlify.toml` is al geconfigureerd)
- Importeer je GitHub-repo in Netlify — build command (`npm run build`), publish directory (`dist/china-app/browser`) en SPA-redirects worden automatisch uit `netlify.toml` gelezen.

### Optie 3: Vercel (`vercel.json` is al geconfigureerd)
- Importeer je GitHub-repo in Vercel — `vercel.json` configureert automatisch de output folder en rewrites.
