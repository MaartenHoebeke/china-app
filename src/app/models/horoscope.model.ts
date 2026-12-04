export type ElementKey = 'wood' | 'fire' | 'earth' | 'metal' | 'water';
export type PolarityKey = 'yang' | 'yin';

export interface ZodiacElement {
  key: ElementKey;
  hanzi: string;
  pinyin: string;
  nameEn: string;
  colorHex: string;
  softBgHex: string;
  seasonZh: string;
  seasonEn: string;
  directionZh: string;
  virtueZh: string;
  virtueEn: string;
  description: string;
}

export interface ZodiacForce {
  key: PolarityKey;
  hanzi: string;
  pinyin: string;
  nameEn: string;
  symbol: string;
  mottoZh: string;
  mottoPinyin: string;
  mottoEn: string;
  energySummary: string;
  traits: string[];
}

export interface HoroscopeQuote {
  categoryZh: string;
  categoryEn: string;
  idiomZh: string;
  idiomPinyin: string;
  textEn: string;
}

export interface ZodiacAnimal {
  index: number;
  id: string;
  hanzi: string;
  earthlyBranchZh: string;
  earthlyBranchPinyin: string;
  pinyin: string;
  nameEn: string;
  emoji: string;
  fixedElementKey: ElementKey;
  luckyNumbers: number[];
  luckyColorsZh: string;
  luckyColorsEn: string;
  compatibleZh: string;
  compatibleEn: string;
  coreStrengths: string[];
  quotes: HoroscopeQuote[];
}

export interface HoroscopeReading {
  birthDate: string;
  gregorianYear: number;
  lunarYear: number;
  adjustedForLunarNewYear: boolean;
  sexagenaryZh: string;
  sexagenaryPinyin: string;
  heavenlyStemZh: string;
  heavenlyStemPinyin: string;
  animal: ZodiacAnimal;
  birthElement: ZodiacElement;
  intrinsicElement: ZodiacElement;
  force: ZodiacForce;
  currentQuote: HoroscopeQuote;
  quoteIndex: number;
  fullTitleZh: string;
  fullTitleEn: string;
}
