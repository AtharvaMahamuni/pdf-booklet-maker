import type { DeityMeta } from '../types/devotional';

export const DEITIES: DeityMeta[] = [
  {
    slug: 'ganesh',
    name: { hi: 'श्री गणेश', mr: 'श्री गणेश', en: 'Lord Ganesha' },
    summary:
      'Marathi classic Sukhkarta Dukhharta and Hindi classic Jai Ganesh Deva with side-by-side variant tabs and instant A4 PDF printouts.',
    recommendedDay: 'Tuesday & Chaturthi',
  },
  {
    slug: 'shiva',
    name: { hi: 'भगवान शिव', mr: 'भगवान शिव', en: 'Lord Shiva' },
    summary:
      'Lavthavti Vikrala (Samartha Ramdas) and Om Jai Shiv Omkara paired for Mondays, Pradosh, and Mahashivratri.',
    recommendedDay: 'Monday & Pradosh',
  },
  {
    slug: 'devi',
    name: { hi: 'माँ दुर्गा / देवी', mr: 'श्री दुर्गा देवी', en: 'Maa Durga & Devi' },
    summary:
      'Durge Durghat Bhari and closing Mantra Pushpanjali formatted for Navratri, Tuesdays, Fridays, and home puja sequences.',
    recommendedDay: 'Friday & Navratri',
  },
];
