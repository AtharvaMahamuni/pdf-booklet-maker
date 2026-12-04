import type { FestivalMeta } from '../types/devotional';

export const FESTIVALS: FestivalMeta[] = [
  {
    slug: 'ganeshotsav',
    name: { hi: 'गणेशोत्सव आरती क्रम', mr: 'गणेशोत्सव आरती संग्रह', en: 'Ganeshotsav Complete Aarti Sequence' },
    summary:
      'Traditional Marathi & pan-Indian household Aarti order: Sukhkarta Dukhharta → Lavthavti Vikrala → Durge Durghat Bhari → Mantra Pushpanjali.',
    recommendedSlugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'lavthavti-vikrala-shiv-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
  },
  {
    slug: 'mahashivratri',
    name: { hi: 'महाशिवरात्रि आरती', mr: 'महाशिवरात्री आरती', en: 'Mahashivratri Aarti Sequence' },
    summary:
      'Begin with Ganpati invocation followed by Lavthavti Vikrala, Om Jai Shiv Omkara, and Mantra Pushpanjali.',
    recommendedSlugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'lavthavti-vikrala-shiv-aarti-pdf', 'shiv-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
  },
  {
    slug: 'navratri',
    name: { hi: 'नवरात्रि आरती', mr: 'नवरात्री आरती', en: 'Navratri Devi Aarti Sequence' },
    summary:
      'Evening Devi Aarti booklet bundling Ganpati Aarti, Durge Durghat Bhari, and Mantra Pushpanjali.',
    recommendedSlugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
  },
];
