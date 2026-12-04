import { computed, Injectable, signal } from '@angular/core';
import {
  ElementKey,
  HoroscopeReading,
  ZodiacAnimal,
  ZodiacElement,
  ZodiacForce,
} from '../models/horoscope.model';

const HEAVENLY_STEMS = [
  { zh: '甲', pinyin: 'Jiǎ', element: 'wood' as ElementKey },
  { zh: '乙', pinyin: 'Yǐ', element: 'wood' as ElementKey },
  { zh: '丙', pinyin: 'Bǐng', element: 'fire' as ElementKey },
  { zh: '丁', pinyin: 'Dīng', element: 'fire' as ElementKey },
  { zh: '戊', pinyin: 'Wù', element: 'earth' as ElementKey },
  { zh: '己', pinyin: 'Jǐ', element: 'earth' as ElementKey },
  { zh: '庚', pinyin: 'Gēng', element: 'metal' as ElementKey },
  { zh: '辛', pinyin: 'Xīn', element: 'metal' as ElementKey },
  { zh: '壬', pinyin: 'Rén', element: 'water' as ElementKey },
  { zh: '癸', pinyin: 'Guǐ', element: 'water' as ElementKey },
] as const;

export const FIVE_ELEMENTS: Record<ElementKey, ZodiacElement> = {
  wood: {
    key: 'wood',
    hanzi: '木',
    pinyin: 'Mù',
    nameEn: 'Wood',
    colorHex: '#07C160',
    softBgHex: '#E8F8EE',
    seasonZh: '春',
    seasonEn: 'Spring',
    directionZh: '东 · East',
    virtueZh: '仁 · Benevolence',
    virtueEn: 'Growth & Kindness',
    description:
      'Expansive like bamboo in spring: visionary, generous, creative, and deeply rooted in renewal.',
  },
  fire: {
    key: 'fire',
    hanzi: '火',
    pinyin: 'Huǒ',
    nameEn: 'Fire',
    colorHex: '#E0462E',
    softBgHex: '#FDECE9',
    seasonZh: '夏',
    seasonEn: 'Summer',
    directionZh: '南 · South',
    virtueZh: '礼 · Propriety',
    virtueEn: 'Passion & Radiance',
    description:
      'Warm and illuminating like a lantern flame: charismatic, decisive, expressive, and bold.',
  },
  earth: {
    key: 'earth',
    hanzi: '土',
    pinyin: 'Tǔ',
    nameEn: 'Earth',
    colorHex: '#C58B2A',
    softBgHex: '#FBF4E4',
    seasonZh: '长夏',
    seasonEn: 'Late Summer',
    directionZh: '中 · Center',
    virtueZh: '信 · Integrity',
    virtueEn: 'Balance & Trust',
    description:
      'Steady as sacred mountains: nurturing, patient, dependable, and an anchor for everyone around you.',
  },
  metal: {
    key: 'metal',
    hanzi: '金',
    pinyin: 'Jīn',
    nameEn: 'Metal',
    colorHex: '#5C6F84',
    softBgHex: '#EEF2F6',
    seasonZh: '秋',
    seasonEn: 'Autumn',
    directionZh: '西 · West',
    virtueZh: '义 · Righteousness',
    virtueEn: 'Clarity & Resolve',
    description:
      'Refined and resilient like forged jade-steel: disciplined, principled, focused, and magnetic.',
  },
  water: {
    key: 'water',
    hanzi: '水',
    pinyin: 'Shuǐ',
    nameEn: 'Water',
    colorHex: '#2575D0',
    softBgHex: '#EAF3FC',
    seasonZh: '冬',
    seasonEn: 'Winter',
    directionZh: '北 · North',
    virtueZh: '智 · Wisdom',
    virtueEn: 'Flow & Intuition',
    description:
      'Perceptive and adaptable like a deep river: diplomatic, philosophical, calm, and unstoppable.',
  },
};

export const ZODIAC_FORCES: Record<'yang' | 'yin', ZodiacForce> = {
  yang: {
    key: 'yang',
    hanzi: '阳',
    pinyin: 'Yáng',
    nameEn: 'Yang Force',
    symbol: '☀️',
    mottoZh: '天行健，君子以自强不息',
    mottoPinyin: 'Tiān xíng jiàn, jūnzǐ yǐ zìqiáng bùxī',
    mottoEn: 'As heaven moves with vigor, the wise strive endlessly forward.',
    energySummary:
      'Active, luminous, initiating energy. Yang birthdays channel outward momentum, courage, and decisive action.',
    traits: ['Active · 主动', 'Radiant · 光明', 'Pioneering · 开拓'],
  },
  yin: {
    key: 'yin',
    hanzi: '阴',
    pinyin: 'Yīn',
    nameEn: 'Yin Force',
    symbol: '🌙',
    mottoZh: '上善若水，厚德载物',
    mottoPinyin: 'Shàng shàn ruò shuǐ, hòu dé zài wù',
    mottoEn: 'Highest goodness flows like water; deep virtue embraces the world.',
    energySummary:
      'Receptive, intuitive, enduring energy. Yin birthdays cultivate deep insight, harmony, and quiet mastery.',
    traits: ['Intuitive · 灵觉', 'Harmonious · 柔和', 'Enduring · 深沉'],
  },
};

export const ZODIAC_ANIMALS: readonly ZodiacAnimal[] = [
  {
    index: 0,
    id: 'rat',
    hanzi: '鼠',
    earthlyBranchZh: '子',
    earthlyBranchPinyin: 'Zǐ',
    pinyin: 'Shǔ',
    nameEn: 'Rat',
    emoji: '🐀',
    fixedElementKey: 'water',
    luckyNumbers: [2, 3],
    luckyColorsZh: '蓝 · 金 · 绿',
    luckyColorsEn: 'Blue, Gold, Green',
    compatibleZh: '龙 · 猴 · 牛',
    compatibleEn: 'Dragon, Monkey, Ox',
    coreStrengths: ['Quick-witted · 机智', 'Resourceful · 多谋', 'Observant · 敏锐'],
    quotes: [
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '灵机一动，万事皆通',
        idiomPinyin: 'Líng jī yī dòng, wàn shì jiē tōng',
        textEn: 'Where others see closed doors, the Rat spots three hidden passages and turns scarcity into abundance.',
      },
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '静若处子，动若脱兔',
        idiomPinyin: 'Jìng ruò chǔzǐ, dòng ruò tuōtù',
        textEn: 'Your mind moves swiftly beneath a calm exterior—curiosity and charm make you a natural strategist.',
      },
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '积少成多，聚沙成塔',
        idiomPinyin: 'Jī shǎo chéng duō, jù shā chéng tǎ',
        textEn: 'Small wise choices compounded daily build empires; trust your sharp instincts today.',
      },
      {
        categoryZh: '运势',
        categoryEn: 'Destiny Spark',
        idiomZh: '目明心亮，顺势而为',
        idiomPinyin: 'Mù míng xīn liàng, shùn shì ér wéi',
        textEn: 'First of the twelve guardians, you thrive at new beginnings and sense opportunity before sunrise.',
      },
    ],
  },
  {
    index: 1,
    id: 'ox',
    hanzi: '牛',
    earthlyBranchZh: '丑',
    earthlyBranchPinyin: 'Chǒu',
    pinyin: 'Niú',
    nameEn: 'Ox',
    emoji: '🐂',
    fixedElementKey: 'earth',
    luckyNumbers: [1, 4],
    luckyColorsZh: '白 · 黄 · 翠绿',
    luckyColorsEn: 'White, Yellow, Jade',
    compatibleZh: '鼠 · 蛇 · 鸡',
    compatibleEn: 'Rat, Snake, Rooster',
    coreStrengths: ['Steadfast · 坚韧', 'Honest · 诚恳', 'Methodical · 踏实'],
    quotes: [
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '脚踏实地，水滴石穿',
        idiomPinyin: 'Jiǎo tà shí dì, shuǐ dī shí chuān',
        textEn: 'Step firmly on solid ground; patient persistence pierces through the hardest stone.',
      },
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '厚积薄发，行稳致远',
        idiomPinyin: 'Hòu jī bó fā, xíng wěn zhì yuǎn',
        textEn: 'You never rush for applause—your quiet strength carries heavy dreams all the way to the summit.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '言必信，行必果',
        idiomPinyin: 'Yán bì xìn, xíng bì guǒ',
        textEn: 'When an Ox gives their word, mountains align behind it; loyalty is your superpower.',
      },
      {
        categoryZh: '哲理',
        categoryEn: 'Wisdom',
        idiomZh: '春耕秋收，天道酬勤',
        idiomPinyin: 'Chūn gēng qiū shōu, tiān dào chóu qín',
        textEn: 'Heaven rewards sincere diligence—every seed you tend quietly will bloom in full season.',
      },
    ],
  },
  {
    index: 2,
    id: 'tiger',
    hanzi: '虎',
    earthlyBranchZh: '寅',
    earthlyBranchPinyin: 'Yín',
    pinyin: 'Hǔ',
    nameEn: 'Tiger',
    emoji: '🐅',
    fixedElementKey: 'wood',
    luckyNumbers: [1, 3, 4],
    luckyColorsZh: '蓝 · 灰 · 橙',
    luckyColorsEn: 'Blue, Gray, Orange',
    compatibleZh: '马 · 狗 · 猪',
    compatibleEn: 'Horse, Dog, Pig',
    coreStrengths: ['Courageous · 勇猛', 'Magnetic · 威严', 'Generous · 豪爽'],
    quotes: [
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '猛虎添翼，志在千里',
        idiomPinyin: 'Měng hǔ tiān yì, zhì zài qiān lǐ',
        textEn: 'Like a tiger given wings, when your heart commits to a noble cause nothing can stand in your path.',
      },
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '心有猛虎，细嗅蔷薇',
        idiomPinyin: 'Xīn yǒu měng hǔ, xì xiù qiángwēi',
        textEn: 'In me the tiger sniffs the rose—fierce bravery paired with unexpected tenderness defines your soul.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '虎啸风生，敢为人先',
        idiomPinyin: 'Hǔ xiào fēng shēng, gǎn wéi rén xiān',
        textEn: 'Your presence awakens courage in everyone around you; you were born to lead from the front.',
      },
      {
        categoryZh: '运势',
        categoryEn: 'Destiny Spark',
        idiomZh: '乘风破浪，无惧山海',
        idiomPinyin: 'Chéng fēng pò làng, wú jù shān hǎi',
        textEn: 'Bold leaps favor the Tiger—trust your fearless instinct when uncharted horizons call.',
      },
    ],
  },
  {
    index: 3,
    id: 'rabbit',
    hanzi: '兔',
    earthlyBranchZh: '卯',
    earthlyBranchPinyin: 'Mǎo',
    pinyin: 'Tù',
    nameEn: 'Rabbit',
    emoji: '🐇',
    fixedElementKey: 'wood',
    luckyNumbers: [3, 4, 6],
    luckyColorsZh: '粉 · 紫 · 青',
    luckyColorsEn: 'Rose, Violet, Celadon',
    compatibleZh: '羊 · 狗 · 猪',
    compatibleEn: 'Goat, Dog, Pig',
    coreStrengths: ['Graceful · 温雅', 'Diplomatic · 善解', 'Artistic · 灵秀'],
    quotes: [
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '温润如玉，静水流深',
        idiomPinyin: 'Wēn rùn rú yù, jìng shuǐ liú shēn',
        textEn: 'Gentle as polished jade on the outside, yet remarkably perceptive and resilient underneath.',
      },
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '和气致祥，明月清风',
        idiomPinyin: 'Hé qì zhì xiáng, míng yuè qīng fēng',
        textEn: 'Harmony invites good fortune—your grace defuses tension faster than force ever could.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '心有灵犀，洞察秋毫',
        idiomPinyin: 'Xīn yǒu líng xī, dòng chá qiū háo',
        textEn: 'You read unspoken emotions effortlessly, turning empathy and beauty into lasting sanctuaries.',
      },
      {
        categoryZh: '运势',
        categoryEn: 'Destiny Spark',
        idiomZh: '玉兔呈祥，步步生花',
        idiomPinyin: 'Yù tù chéng xiáng, bù bù shēng huā',
        textEn: 'Like the Jade Rabbit of the Moon Palace, serenity and artistic intuition guide your luck.',
      },
    ],
  },
  {
    index: 4,
    id: 'dragon',
    hanzi: '龙',
    earthlyBranchZh: '辰',
    earthlyBranchPinyin: 'Chén',
    pinyin: 'Lóng',
    nameEn: 'Dragon',
    emoji: '🐉',
    fixedElementKey: 'earth',
    luckyNumbers: [1, 6, 7],
    luckyColorsZh: '金 · 银 · 朱红',
    luckyColorsEn: 'Gold, Silver, Vermilion',
    compatibleZh: '鼠 · 猴 · 鸡',
    compatibleEn: 'Rat, Monkey, Rooster',
    coreStrengths: ['Visionary · 远见', 'Inspiring · 气魄', 'Fearless · 昂扬'],
    quotes: [
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '飞龙在天，利见大人',
        idiomPinyin: 'Fēi lóng zài tiān, lì jiàn dà rén',
        textEn: 'The soaring Dragon rides the clouds—aim beyond ordinary limits and allies will gather to your vision.',
      },
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '龙腾四海，气吞山河',
        idiomPinyin: 'Lóng téng sì hǎi, qì tūn shān hé',
        textEn: 'Only mythical creature in the zodiac: you blend boundless imagination with magnetic ambition.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '潜龙勿用，待时而飞',
        idiomPinyin: 'Qián lóng wù yòng, dài shí ér fēi',
        textEn: 'Even while resting in still waters, a Dragon gathers thunder for the exact moment to rise.',
      },
      {
        categoryZh: '运势',
        categoryEn: 'Destiny Spark',
        idiomZh: '鱼跃龙门，前程万里',
        idiomPinyin: 'Yú yuè lóng mén, qián chéng wàn lǐ',
        textEn: 'Every challenge you leap across transforms you further—your bold spirit turns sparks into constellations.',
      },
    ],
  },
  {
    index: 5,
    id: 'snake',
    hanzi: '蛇',
    earthlyBranchZh: '巳',
    earthlyBranchPinyin: 'Sì',
    pinyin: 'Shé',
    nameEn: 'Snake',
    emoji: '🐍',
    fixedElementKey: 'fire',
    luckyNumbers: [2, 8, 9],
    luckyColorsZh: '玄黑 · 朱红 · 浅黄',
    luckyColorsEn: 'Obsidian, Crimson, Soft Gold',
    compatibleZh: '牛 · 鸡 · 猴',
    compatibleEn: 'Ox, Rooster, Monkey',
    coreStrengths: ['Intuitive · 睿智', 'Composed · 沉着', 'Refined · 优雅'],
    quotes: [
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '大智若愚，深藏不露',
        idiomPinyin: 'Dà zhì ruò yú, shēn cáng bù lù',
        textEn: 'Known in China as the "Little Dragon," your quiet poise conceals razor-sharp intuition.',
      },
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '蜕故孳新，生生不息',
        idiomPinyin: 'Tuì gù zī xīn, shēng shēng bù xī',
        textEn: 'Shedding what you have outgrown is not loss—it is the sacred art of continual rebirth.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '明察秋毫，运筹帷幄',
        idiomPinyin: 'Míng chá qiū háo, yùn chóu wéi wò',
        textEn: 'You solve mysteries three moves ahead while speaking softly; wisdom is your compass.',
      },
      {
        categoryZh: '哲理',
        categoryEn: 'Wisdom',
        idiomZh: '心静自然凉，意定万事成',
        idiomPinyin: 'Xīn jìng zì rán liáng, yì dìng wàn shì chéng',
        textEn: 'When the inner mind stays composed, every complex knot untangles in your hands.',
      },
    ],
  },
  {
    index: 6,
    id: 'horse',
    hanzi: '马',
    earthlyBranchZh: '午',
    earthlyBranchPinyin: 'Wǔ',
    pinyin: 'Mǎ',
    nameEn: 'Horse',
    emoji: '🐎',
    fixedElementKey: 'fire',
    luckyNumbers: [2, 3, 7],
    luckyColorsZh: '翠绿 · 琥珀 · 紫',
    luckyColorsEn: 'Emerald, Amber, Crimson',
    compatibleZh: '虎 · 羊 · 狗',
    compatibleEn: 'Tiger, Goat, Dog',
    coreStrengths: ['Free-spirited · 奔放', 'Energetic · 活力', 'Warm-hearted · 热忱'],
    quotes: [
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '马到成功，一往无前',
        idiomPinyin: 'Mǎ dào chéng gōng, yī wǎng wú qián',
        textEn: 'Swift victory greets your arrival—your joyful momentum inspires everyone running beside you.',
      },
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '天马行空，自在如风',
        idiomPinyin: 'Tiān mǎ xíng kōng, zì zài rú fēng',
        textEn: 'Like a celestial steed galloping across open skies, freedom and authenticity fuel your brilliance.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '千里良驹，志存高远',
        idiomPinyin: 'Qiān lǐ liáng jū, zhì cún gāo yuǎn',
        textEn: 'Built for thousand-mile horizons, your enthusiasm turns daunting journeys into adventures.',
      },
      {
        categoryZh: '运势',
        categoryEn: 'Destiny Spark',
        idiomZh: '万马奔腾，气象万千',
        idiomPinyin: 'Wàn mǎ bēn téng, qì xiàng wàn qiān',
        textEn: 'Follow what sparks genuine excitement—your vitality shines brightest in motion.',
      },
    ],
  },
  {
    index: 7,
    id: 'goat',
    hanzi: '羊',
    earthlyBranchZh: '未',
    earthlyBranchPinyin: 'Wèi',
    pinyin: 'Yáng',
    nameEn: 'Goat',
    emoji: '🐐',
    fixedElementKey: 'earth',
    luckyNumbers: [2, 7],
    luckyColorsZh: '青绿 · 红 · 紫',
    luckyColorsEn: 'Sage Green, Red, Violet',
    compatibleZh: '兔 · 马 · 猪',
    compatibleEn: 'Rabbit, Horse, Pig',
    coreStrengths: ['Creative · 富创意', 'Compassionate · 仁厚', 'Serene · 祥和'],
    quotes: [
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '三阳开泰，万物生辉',
        idiomPinyin: 'Sān yáng kāi tài, wàn wù shēng huī',
        textEn: 'Auspicious warmth opens new seasons—your kindness brings harmony wherever you step.',
      },
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '外柔内刚，匠心独运',
        idiomPinyin: 'Wài róu nèi gāng, jiàng xīn dú yùn',
        textEn: 'Soft-spoken yet remarkably resilient, you possess an artist’s eye for beauty and meaning.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '春风化雨，润物无声',
        idiomPinyin: 'Chūn fēng huà yǔ, rùn wù wú shēng',
        textEn: 'Like gentle spring rain, your empathy heals and uplifts people without asking for credit.',
      },
      {
        categoryZh: '哲理',
        categoryEn: 'Wisdom',
        idiomZh: '心安茅屋稳，性定菜根香',
        idiomPinyin: 'Xīn ān máo wū wěn, xìng dìng cài gēn xiāng',
        textEn: 'Peace of heart turns simple moments into pure gold—protect your creative sanctuary.',
      },
    ],
  },
  {
    index: 8,
    id: 'monkey',
    hanzi: '猴',
    earthlyBranchZh: '申',
    earthlyBranchPinyin: 'Shēn',
    pinyin: 'Hóu',
    nameEn: 'Monkey',
    emoji: '🐒',
    fixedElementKey: 'metal',
    luckyNumbers: [4, 9],
    luckyColorsZh: '白 · 宝蓝 · 金',
    luckyColorsEn: 'White, Royal Blue, Gold',
    compatibleZh: '鼠 · 龙 · 蛇',
    compatibleEn: 'Rat, Dragon, Snake',
    coreStrengths: ['Inventive · 巧思', 'Playful · 幽默', 'Adaptable · 灵活'],
    quotes: [
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '七十二变，机敏过人',
        idiomPinyin: 'Qī shí èr biàn, jī mǐn guò rén',
        textEn: 'With Sun Wukong’s inventive spirit, no puzzle stays unsolved when your curiosity awakens.',
      },
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '随机应变，妙手生花',
        idiomPinyin: 'Suí jī yìng biàn, miào shǒu shēng huā',
        textEn: 'Adaptability is your brilliance—you improvise breakthroughs right in the middle of change.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '谈笑风生，举重若轻',
        idiomPinyin: 'Tán xiào fēng shēng, jǔ zhòng ruò qīng',
        textEn: 'Wit and joyful humor let you carry heavy challenges as lightly as a feather.',
      },
      {
        categoryZh: '运势',
        categoryEn: 'Destiny Spark',
        idiomZh: '灵猴献瑞，奇思妙想',
        idiomPinyin: 'Líng hóu xiàn ruì, qí sī miào xiǎng',
        textEn: 'One bold experiment today opens a shortcut nobody else noticed.',
      },
    ],
  },
  {
    index: 9,
    id: 'rooster',
    hanzi: '鸡',
    earthlyBranchZh: '酉',
    earthlyBranchPinyin: 'Yǒu',
    pinyin: 'Jī',
    nameEn: 'Rooster',
    emoji: '🐓',
    fixedElementKey: 'metal',
    luckyNumbers: [5, 7, 8],
    luckyColorsZh: '金 · 棕 · 杏黄',
    luckyColorsEn: 'Gold, Bronze, Apricot',
    compatibleZh: '牛 · 龙 · 蛇',
    compatibleEn: 'Ox, Dragon, Snake',
    coreStrengths: ['Observant · 精准', 'Confident · 自信', 'Diligent · 勤勉'],
    quotes: [
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '闻鸡起舞，天道酬勤',
        idiomPinyin: 'Wén jī qǐ wǔ, tiān dào chóu qín',
        textEn: 'Rising at dawn to hone your craft sets you miles ahead—precision and pride light your way.',
      },
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '金鸡报晓，光明磊落',
        idiomPinyin: 'Jīn jī bào xiǎo, guāng míng lěi luò',
        textEn: 'Herald of sunrise: you speak truth clearly, notice every detail, and shine with integrity.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '一丝不苟，精益求精',
        idiomPinyin: 'Yī sī bù gǒu, jīng yì qiú jīng',
        textEn: 'Where chaos confuses others, your gift for structure brings instant elegance and order.',
      },
      {
        categoryZh: '运势',
        categoryEn: 'Destiny Spark',
        idiomZh: '锦绣前程，熠熠生辉',
        idiomPinyin: 'Jǐn xiù qián chéng, yì yì shēng huī',
        textEn: 'Stand tall in your convictions—authentic confidence attracts strong allies today.',
      },
    ],
  },
  {
    index: 10,
    id: 'dog',
    hanzi: '狗',
    earthlyBranchZh: '戌',
    earthlyBranchPinyin: 'Xū',
    pinyin: 'Gǒu',
    nameEn: 'Dog',
    emoji: '🐕',
    fixedElementKey: 'earth',
    luckyNumbers: [3, 4, 9],
    luckyColorsZh: '朱红 · 绿 · 紫',
    luckyColorsEn: 'Vermilion, Jade, Purple',
    compatibleZh: '虎 · 兔 · 马',
    compatibleEn: 'Tiger, Rabbit, Horse',
    coreStrengths: ['Loyal · 忠诚', 'Just · 正义', 'Sincere · 真挚'],
    quotes: [
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '赤诚之心，义薄云天',
        idiomPinyin: 'Chì chéng zhī xīn, yì bó yún tiān',
        textEn: 'Fiercely loyal and deeply fair-minded—people trust you because your heart never wears a mask.',
      },
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '路遥知马力，日久见人心',
        idiomPinyin: 'Lù yáo zhī mǎ lì, rì jiǔ jiàn rén xīn',
        textEn: 'Distance tests strength and time reveals true hearts; your steadfast devotion wins lifelong bonds.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '守望相助，浩然正气',
        idiomPinyin: 'Shǒu wàng xiāng zhù, hào rán zhèng qì',
        textEn: 'Your instinct to protect what matters creates safe harbor for teams, friends, and family.',
      },
      {
        categoryZh: '运势',
        categoryEn: 'Destiny Spark',
        idiomZh: '福旺财旺，万事顺遂',
        idiomPinyin: 'Fú wàng cái wàng, wàn shì shùn suì',
        textEn: 'Goodwill you planted generously in the past returns to greet you with unexpected warmth.',
      },
    ],
  },
  {
    index: 11,
    id: 'pig',
    hanzi: '猪',
    earthlyBranchZh: '亥',
    earthlyBranchPinyin: 'Hài',
    pinyin: 'Zhū',
    nameEn: 'Pig',
    emoji: '🐖',
    fixedElementKey: 'water',
    luckyNumbers: [2, 5, 8],
    luckyColorsZh: '金黄 · 灰 · 棕',
    luckyColorsEn: 'Warm Gold, Mist Gray, Umber',
    compatibleZh: '羊 · 兔 · 虎',
    compatibleEn: 'Goat, Rabbit, Tiger',
    coreStrengths: ['Generous · 宽厚', 'Optimistic · 豁达', 'Sincere · 淳朴'],
    quotes: [
      {
        categoryZh: '格言',
        categoryEn: 'Zodiac Quote',
        idiomZh: '海纳百川，有容乃大',
        idiomPinyin: 'Hǎi nà bǎi chuān, yǒu róng nǎi dà',
        textEn: 'The ocean is vast because it welcomes a hundred rivers—your generosity magnetizes abundance.',
      },
      {
        categoryZh: '性格',
        categoryEn: 'Character Feature',
        idiomZh: '知足常乐，福气满堂',
        idiomPinyin: 'Zhī zú cháng lè, fú qì mǎn táng',
        textEn: 'Symbol of prosperity and warmth: you savor life wholeheartedly and uplift every table you join.',
      },
      {
        categoryZh: '天赋',
        categoryEn: 'Hidden Gift',
        idiomZh: '大巧若拙，返璞归真',
        idiomPinyin: 'Dà qiǎo ruò zhuō, fǎn pú guī zhēn',
        textEn: 'Sincerity without pretense disarms cynicism and opens doors clever schemes never reach.',
      },
      {
        categoryZh: '运势',
        categoryEn: 'Destiny Spark',
        idiomZh: '金猪纳福，吉庆有余',
        idiomPinyin: 'Jīn zhū nà fú, jí qìng yǒu yú',
        textEn: 'Anchor of the twelve branches, you turn patience and wholehearted focus into lasting joy.',
      },
    ],
  },
];

// Fallback Lunar New Year [month (1-12), day] lookup for 1940–2035
const LUNAR_NEW_YEAR_DATES: Record<number, readonly [number, number]> = {
  1940: [2, 8], 1941: [1, 27], 1942: [2, 15], 1943: [2, 5], 1944: [1, 25],
  1945: [2, 13], 1946: [2, 2], 1947: [1, 22], 1948: [2, 10], 1949: [1, 29],
  1950: [2, 17], 1951: [2, 6], 1952: [1, 27], 1953: [2, 14], 1954: [2, 3],
  1955: [1, 24], 1956: [2, 12], 1957: [1, 31], 1958: [2, 18], 1959: [2, 8],
  1960: [1, 28], 1961: [2, 15], 1962: [2, 5], 1963: [1, 25], 1964: [2, 13],
  1965: [2, 2], 1966: [1, 21], 1967: [2, 9], 1968: [1, 30], 1969: [2, 17],
  1970: [2, 6], 1971: [1, 27], 1972: [2, 15], 1973: [2, 3], 1974: [1, 23],
  1975: [2, 11], 1976: [1, 31], 1977: [2, 18], 1978: [2, 7], 1979: [1, 28],
  1980: [2, 16], 1981: [2, 5], 1982: [1, 25], 1983: [2, 13], 1984: [2, 2],
  1985: [2, 20], 1986: [2, 9], 1987: [1, 29], 1988: [2, 17], 1989: [2, 6],
  1990: [1, 27], 1991: [2, 15], 1992: [2, 4], 1993: [1, 23], 1994: [2, 10],
  1995: [1, 31], 1996: [2, 19], 1997: [2, 7], 1998: [1, 28], 1999: [2, 16],
  2000: [2, 5], 2001: [1, 24], 2002: [2, 12], 2003: [2, 1], 2004: [1, 22],
  2005: [2, 9], 2006: [1, 29], 2007: [2, 18], 2008: [2, 7], 2009: [1, 26],
  2010: [2, 14], 2011: [2, 3], 2012: [1, 23], 2013: [2, 10], 2014: [1, 31],
  2015: [2, 19], 2016: [2, 8], 2017: [1, 28], 2018: [2, 16], 2019: [2, 5],
  2020: [1, 25], 2021: [2, 12], 2022: [2, 1], 2023: [1, 22], 2024: [2, 10],
  2025: [1, 29], 2026: [2, 17], 2027: [2, 6], 2028: [1, 26], 2029: [2, 13],
  2030: [2, 3], 2031: [1, 23], 2032: [2, 11], 2033: [1, 31], 2034: [2, 19],
  2035: [2, 8],
};

@Injectable({ providedIn: 'root' })
export class HoroscopeService {
  // Private writable signals (state owned by service)
  readonly #birthDate = signal<string>('2000-08-08');
  readonly #quoteIndex = signal<number>(0);

  // Public read-only signals
  readonly birthDate = this.#birthDate.asReadonly();
  readonly quoteIndex = this.#quoteIndex.asReadonly();
  readonly allAnimals = ZODIAC_ANIMALS;
  readonly fiveElementsList = Object.values(FIVE_ELEMENTS);

  // Core derived reactive reading (Service -> Signals -> Component -> View)
  readonly reading = computed<HoroscopeReading>(() => {
    const rawDate = this.#birthDate();
    const parsed = this.parseDateParts(rawDate);
    const lunarYear = this.resolveLunarYear(parsed.year, parsed.month, parsed.day);
    const adjustedForLunarNewYear = lunarYear !== parsed.year;

    // 1924 is Jia-Zi (Yang Wood Rat) — anchor of the 60-year Sexagenary Cycle
    const offset = lunarYear - 1924;
    const animalIdx = ((offset % 12) + 12) % 12;
    const stemIdx = ((offset % 10) + 10) % 10;
    const polarityKey = stemIdx % 2 === 0 ? 'yang' : 'yin';

    const animal = ZODIAC_ANIMALS[animalIdx];
    const stem = HEAVENLY_STEMS[stemIdx];
    const birthElement = FIVE_ELEMENTS[stem.element];
    const intrinsicElement = FIVE_ELEMENTS[animal.fixedElementKey];
    const force = ZODIAC_FORCES[polarityKey];

    const safeQuoteIdx = ((this.#quoteIndex() % animal.quotes.length) + animal.quotes.length) % animal.quotes.length;
    const currentQuote = animal.quotes[safeQuoteIdx];

    return {
      birthDate: rawDate,
      gregorianYear: parsed.year,
      lunarYear,
      adjustedForLunarNewYear,
      sexagenaryZh: `${stem.zh}${animal.earthlyBranchZh}年`,
      sexagenaryPinyin: `${stem.pinyin}${animal.earthlyBranchPinyin} Nián`,
      heavenlyStemZh: stem.zh,
      heavenlyStemPinyin: stem.pinyin,
      animal,
      birthElement,
      intrinsicElement,
      force,
      currentQuote,
      quoteIndex: safeQuoteIdx,
      fullTitleZh: `${birthElement.hanzi}${animal.hanzi}`,
      fullTitleEn: `${birthElement.nameEn} ${animal.nameEn}`,
    };
  });

  setBirthDate(dateIso: string, initialQuoteIndex?: number): void {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) {
      return;
    }
    this.#birthDate.set(dateIso);
    if (typeof initialQuoteIndex === 'number' && !Number.isNaN(initialQuoteIndex)) {
      this.#quoteIndex.set(Math.max(0, Math.floor(initialQuoteIndex)));
    } else {
      // Pick a fresh random quote when user selects a new birthday
      this.randomizeQuote();
    }
  }

  randomizeQuote(): void {
    const quotesCount = this.reading().animal.quotes.length;
    if (quotesCount <= 1) {
      return;
    }
    const current = this.reading().quoteIndex;
    let next = Math.floor(Math.random() * quotesCount);
    if (next === current) {
      next = (current + 1) % quotesCount;
    }
    this.#quoteIndex.set(next);
  }

  private parseDateParts(iso: string): { year: number; month: number; day: number } {
    const parts = iso.split('-').map(Number);
    if (parts.length === 3 && parts[0] >= 1900 && parts[0] <= 2100) {
      return { year: parts[0], month: parts[1], day: parts[2] };
    }
    return { year: 2000, month: 8, day: 8 };
  }

  private resolveLunarYear(year: number, month: number, day: number): number {
    // Prefer exact lookup table first for deterministic fast check
    const cny = LUNAR_NEW_YEAR_DATES[year];
    if (cny) {
      const [cnyMonth, cnyDay] = cny;
      if (month < cnyMonth || (month === cnyMonth && day < cnyDay)) {
        return year - 1;
      }
      return year;
    }

    // Fallback to browser/runtime Chinese lunisolar calendar Intl API
    try {
      const utcNoon = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
      const parts = new Intl.DateTimeFormat('en-US-u-ca-chinese', {
        year: 'numeric',
      }).formatToParts(utcNoon);
      const related = parts.find((p) => (p.type as string) === 'relatedYear')?.value;
      if (related) {
        return Number(related);
      }
    } catch {
      // Fallback approximation around Feb 4
    }

    if (month === 1 || (month === 2 && day < 4)) {
      return year - 1;
    }
    return year;
  }
}
