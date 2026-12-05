import type { DeityMeta } from '../types/devotional';

export const DEITIES: DeityMeta[] = [
  {
    slug: 'ganesh',
    name: { hi: 'श्री गणेश', mr: 'श्री गणेश', en: 'Lord Ganesha' },
    summary:
      'Marathi classic Sukhkarta Dukhharta and Hindi classic Jai Ganesh Deva with side-by-side variant tabs and instant A4 PDF printouts.',
    recommendedDay: 'Tuesday & Chaturthi',
    guideNote:
      'Every traditional Hindu Aarti sequence begins with Lord Ganesha before lighting camphor or singing Aartis for Shiva, Devi, or Vishnu.',
    qa: [
      {
        question: 'Ganesh Ji Ki Aarti kitni aur kaunsi hoti hai (Jai Ganesh Deva vs Sukhkarta Dukhharta)?',
        answer:
          'Families commonly sing "Jai Ganesh Jai Ganesh Deva" across North India and "Sukhkarta Dukhharta" (by Samartha Ramdas Swami) in Marathi homes. Both honor the same Lord Ganesha and can be switched side by side here.',
      },
      {
        question: 'Ganesh Ji Ki Aarti ke baad kya bolna chahiye?',
        answer:
          'Close with Mantra Pushpanjali ("Om Yajnena Yajnamayajanta") while holding flowers, offer flowers at the feet of Ganesha, and bow respectfully.',
      },
    ],
  },
  {
    slug: 'shiva',
    name: { hi: 'भगवान शिव', mr: 'भगवान शिव', en: 'Lord Shiva' },
    summary:
      'Lavthavti Vikrala (Samartha Ramdas) and Om Jai Shiv Omkara paired for Mondays, Pradosh, and Mahashivratri.',
    recommendedDay: 'Monday & Pradosh',
    guideNote:
      'After Monday Abhishek or evening Pradosh worship, families sing either the Hindi Om Jai Shiv Omkara or the Marathi Lavthavti Vikrala Shiv Aarti.',
    qa: [
      {
        question: 'Which Shiv Aarti is used in Marathi vs Hindi pujas?',
        answer:
          'Marathi households traditionally sing Lavthavti Vikrala (composed by Samartha Ramdas Swami), while Hindi pujas sing Om Jai Shiv Omkara.',
      },
    ],
  },
  {
    slug: 'devi',
    name: { hi: 'माँ दुर्गा / देवी', mr: 'श्री दुर्गा देवी', en: 'Maa Durga & Devi' },
    summary:
      'Durge Durghat Bhari and closing Mantra Pushpanjali formatted for Navratri, Tuesdays, Fridays, and home puja sequences.',
    recommendedDay: 'Friday & Navratri',
    guideNote:
      'Sing Durge Durghat Bhari on Fridays and during Navratri, then stand with fresh flowers for Mantra Pushpanjali at the conclusion of Aarti.',
    qa: [
      {
        question: 'What comes after Devi Aarti in standard puja order?',
        answer:
          'After Devi Aarti, devotees chant Mantra Pushpanjali while holding flowers and akshata, then offer them at the altar.',
      },
    ],
  },
];
