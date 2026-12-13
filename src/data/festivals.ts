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
      'Evening Devi Aarti booklet bundling Ganpati Aarti, Jai Ambe Gauri, Durge Durghat Bhari, and Mantra Pushpanjali.',
    recommendedSlugs: ['ganesh-ji-ki-aarti-pdf', 'jai-ambe-gauri-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Print a clean nine-night Navratri thali booklet in large bold Devanagari or Hinglish for evening Maa Durga worship.',
    qa: [
      {
        question: 'How do I print one A4 booklet for all 9 nights of Navratri?',
        answer:
          'Use Bundle Thali PDF above to compile Ganpati Aarti, Jai Ambe Gauri, Durge Durghat Bhari, and Mantra Pushpanjali with a custom family header on A4 pages.',
      },
    ],
  },
  {
    slug: 'diwali-lakshmi-puja',
    name: { hi: 'दीपावली लक्ष्मी पूजन आरती', mr: 'दिवाळी लक्ष्मीपूजन आरती', en: 'Diwali Lakshmi-Ganesh Puja Sequence' },
    summary:
      'Complete Diwali evening sequence bundling Ganesh Ji Ki Aarti, Laxmi Ji Ki Aarti (Om Jai Lakshmi Mata), and Mantra Pushpanjali.',
    recommendedSlugs: ['ganesh-ji-ki-aarti-pdf', 'laxmi-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Print one crisp family booklet containing Jai Ganesh Deva, Om Jai Lakshmi Mata, and Mantra Pushpanjali, or pair with Sri Suktam from MantraPDF.in.',
    quickTable: {
      caption: 'Diwali Lakshmi-Ganesh Puja Order',
      headers: ['Order', 'Text', 'Purpose'],
      rows: [
        ['1', 'Jai Ganesh Deva / Sukhkarta Dukhharta', 'Opening invocation to Lord Ganesha'],
        ['2', 'Laxmi Ji Ki Aarti (Om Jai Lakshmi Mata)', 'Main Diwali Lakshmi Aarti'],
        ['3', 'Mantra Pushpanjali', 'Closing Vedic flower offering'],
      ],
    },
    qa: [
      {
        question: 'Can I make one Diwali Aarti booklet PDF with Ganesh and Laxmi Aarti?',
        answer:
          'Yes. Click Bundle Thali PDF above to generate one print-ready A4 PDF with Ganesh Aarti, Laxmi Ji Ki Aarti, and Mantra Pushpanjali.',
      },
    ],
  },
  {
    slug: 'janmashtami',
    name: { hi: 'श्रीकृष्ण जन्माष्टमी आरती', mr: 'श्रीकृष्ण जन्माष्टमी आरती', en: 'Janmashtami Krishna Aarti Sequence' },
    summary:
      'Midnight Janmashtami sequence combining Ganesh Aarti, Aarti Kunj Bihari Ki, Om Jai Jagdish Hare, and Mantra Pushpanjali.',
    recommendedSlugs: ['ganesh-ji-ki-aarti-pdf', 'aarti-kunj-bihari-ki-pdf', 'om-jai-jagdish-hare-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Sing Achyutam Keshavam and Shri Krishna Govind Hare Murari on BhajanPDF.in, then lead family midnight worship with Aarti Kunj Bihari Ki.',
    qa: [
      {
        question: 'Which Aarti is sung at midnight on Krishna Janmashtami?',
        answer:
          'Devotees celebrate midnight Krishna Janmotsav with Aarti Kunj Bihari Ki (or Om Jai Jagdish Hare), followed by Mantra Pushpanjali and panjiri prasad.',
      },
    ],
  },
  {
    slug: 'hanuman-jayanti',
    name: { hi: 'हनुमान जयंती व मंगलवार पूजा', mr: 'हनुमान जयंती व मंगळवार पूजा', en: 'Hanuman Jayanti & Tuesday Puja' },
    summary:
      'Complete Hanuman Chalisa (40 Chaupais) followed by Hanuman Ji Ki Aarti and Mantra Pushpanjali.',
    recommendedSlugs: ['hanuman-chalisa-pdf', 'hanuman-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Print Hanuman Chalisa and Aarti Kije Hanuman Lala Ki together for Tuesday temple groups, Sundarkand evenings, and Hanuman Jayanti.',
    qa: [
      {
        question: 'Can I bundle Hanuman Chalisa and Hanuman Ji Ki Aarti in one PDF?',
        answer:
          'Yes. Use Bundle Thali PDF above to combine complete 40-verse Hanuman Chalisa and Hanuman Ji Ki Aarti with optional Custom Family/Mandir Header.',
      },
    ],
  },
];
