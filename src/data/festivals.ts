import type { FestivalMeta } from '../types/devotional';

export const FESTIVALS: FestivalMeta[] = [
  {
    slug: 'ganeshotsav',
    name: { hi: 'गणेशोत्सव आरती क्रम', mr: 'गणेशोत्सव आरती संग्रह', en: 'Ganeshotsav Complete Aarti Sequence' },
    summary:
      'Traditional Marathi & pan-Indian household Aarti order: Sukhkarta Dukhharta -> Lavthavti Vikrala -> Durge Durghat Bhari -> Mantra Pushpanjali.',
    recommendedSlugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'lavthavti-vikrala-shiv-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Bundle all four prayers into one custom family Ganeshotsav PDF booklet so guests and elders can sing together without juggling multiple phones.',
    quickTable: {
      caption: 'Traditional Ganeshotsav Household Aarti Sequence',
      headers: ['Order', 'Aarti', 'Deity', 'Composer'],
      rows: [
        ['1', 'Sukhkarta Dukhharta', 'Lord Ganesha', 'Samartha Ramdas Swami'],
        ['2', 'Lavthavti Vikrala', 'Lord Shiva', 'Samartha Ramdas Swami'],
        ['3', 'Durge Durghat Bhari', 'Maa Durga', 'Sant Narahari'],
        ['4', 'Mantra Pushpanjali', 'Closing Flower Offering', 'Rigveda / Taittiriya Aranyaka'],
      ],
    },
    qa: [
      {
        question: 'What is the complete Ganeshotsav Aarti order from start to finish?',
        answer:
          'Start with Sukhkarta Dukhharta (Ganpati Aarti), followed by Lavthavti Vikrala (Shiv Aarti), Durge Durghat Bhari (Devi Aarti), and conclude standing with Mantra Pushpanjali.',
      },
    ],
  },
  {
    slug: 'mahashivratri',
    name: { hi: 'महाशिवरात्रि आरती', mr: 'महाशिवरात्री आरती', en: 'Mahashivratri Aarti Sequence' },
    summary:
      'Begin with Ganpati invocation followed by Lavthavti Vikrala, Om Jai Shiv Omkara, and Mantra Pushpanjali.',
    recommendedSlugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'lavthavti-vikrala-shiv-aarti-pdf', 'shiv-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Pair Marathi and Hindi Shiv Aartis in one evening prahar booklet for family or temple group recitation.',
    qa: [
      {
        question: 'Should Ganpati Aarti always be sung before Shiv Aarti on Mahashivratri?',
        answer:
          'Yes, traditional puja begins with Ganesha (Sukhkarta Dukhharta or Jai Ganesh Deva) before singing Shiv Aarti and Mantra Pushpanjali.',
      },
    ],
  },
  {
    slug: 'navratri',
    name: { hi: 'नवरात्रि आरती', mr: 'नवरात्री आरती', en: 'Navratri Devi Aarti Sequence' },
    summary:
      'Evening Devi Aarti booklet bundling Ganpati Aarti, Durge Durghat Bhari, and Mantra Pushpanjali.',
    recommendedSlugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Print a clean nine-night Navratri thali booklet in large bold Devanagari or Hinglish for evening Maa Durga worship.',
    qa: [
      {
        question: 'How do I print one A4 booklet for all 9 nights of Navratri?',
        answer:
          'Use Bundle Thali PDF above to compile Ganpati Aarti, Durge Durghat Bhari, and Mantra Pushpanjali with a custom family header on A4 pages.',
      },
    ],
  },
];
