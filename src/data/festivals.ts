import type { FestivalMeta } from '../types/devotional';

export const FESTIVALS: FestivalMeta[] = [
  {
    slug: 'ganeshotsav',
    name: { hi: 'गणेशोत्सव आरती क्रम', mr: 'गणेशोत्सव आरती संग्रह', en: 'Ganeshotsav Complete Aarti Sequence' },
    summary:
      'Traditional Marathi & pan-Indian household Aarti order: Sukhkarta Dukhharta -> Lavthavti Vikrala -> Durge Durghat Bhari -> Mantra Pushpanjali.',
    summaryByLocale: {
      hi: 'पारंपरिक गणेशोत्सव आरती क्रम: सुखकर्ता दुःखहर्ता -> लवथवती विक्राळा -> दुर्गे दुर्घट भारी -> मंत्रपुष्पांजलि।',
      mr: 'पारंपरिक गणेशोत्सव आरती क्रम: सुखकर्ता दुःखहर्ता -> लवथवती विक्राळा -> दुर्गे दुर्घट भारी -> मंत्रपुष्पांजली.',
    },
    recommendedSlugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'lavthavti-vikrala-shiv-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Bundle all four prayers into one custom family Ganeshotsav PDF booklet so guests and elders can sing together without juggling multiple phones.',
    guideNoteByLocale: {
      hi: 'चारों पारंपरिक आरतियों को परिवार के नाम के साथ एक संपूर्ण A4 गणेशोत्सव PDF पुस्तिका में डाउनलोड करें ताकि सभी एक साथ गा सकें।',
      mr: 'या चारही आरत्या कुटुंबाच्या नावासह एकाच A4 गणेशोत्सव PDF पुस्तिकेत एकत्र करा जेणेकरून सर्वजण एकत्र आरती म्हणू शकतील.',
    },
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
    quickTableByLocale: {
      hi: {
        caption: 'पारंपरिक गणेशोत्सव आरती क्रम तालिका',
        headers: ['क्रम', 'आरती / स्तुति', 'देवता', 'रचयिता / परंपरा'],
        rows: [
          ['१', 'सुखकर्ता दुःखहर्ता', 'श्री गणेश', 'समर्थ रामदास स्वामी'],
          ['२', 'लवथवती विक्राळा', 'भगवान शिव', 'समर्थ रामदास स्वामी'],
          ['३', 'दुर्गे दुर्घट भारी', 'माँ दुर्गा', 'संत नरहरि'],
          ['४', 'मंत्रपुष्पांजलि', 'पुष्प समर्पण व समापन', 'ऋग्वेद / तैत्तिरीय आरण्यक'],
        ],
      },
      mr: {
        caption: 'पारंपरिक गणेशोत्सव आरती क्रम तक्ता',
        headers: ['क्रम', 'आरती', 'देवता', 'रचयिता'],
        rows: [
          ['१', 'सुखकर्ता दुःखहर्ता', 'श्री गणेश', 'समर्थ रामदास स्वामी'],
          ['२', 'लवथवती विक्राळा', 'भगवान शंकर', 'समर्थ रामदास स्वामी'],
          ['३', 'दुर्गे दुर्घट भारी', 'श्री दुर्गा देवी', 'संत नरहरी'],
          ['४', 'मंत्रपुष्पांजली', 'पुष्पार्पण व समाप्ती', 'ऋग्वेद / तैत्तिरीय आरण्यक'],
        ],
      },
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
    summaryByLocale: {
      hi: 'महाशिवरात्रि पर गणपति आरती से आरंभ कर लवथवती विक्राळा, ॐ जय शिव ओंकारा और मंत्रपुष्पांजलि का संपूर्ण क्रम।',
      mr: 'महाशिवरात्रीस प्रथम गणपती आरती, नंतर लवथवती विक्राळा, ॐ जय शिव ओंकारा आणि मंत्रपुष्पांजली पठण क्रम.',
    },
    recommendedSlugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'lavthavti-vikrala-shiv-aarti-pdf', 'shiv-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Pair Marathi and Hindi Shiv Aartis in one evening prahar booklet for family or temple group recitation.',
    guideNoteByLocale: {
      hi: 'महाशिवरात्रि प्रहर पूजन या सामूहिक मंदिर आरती के लिए हिंदी व मराठी शिव आरतियों की एक साझा A4 PDF पुस्तिका बनाएँ।',
      mr: 'महाशिवरात्रीच्या चार प्रहरांच्या पूजेसाठी मराठी आणि हिंदी शिव आरत्यांची एकत्रित A4 PDF पुस्तिका बनवा.',
    },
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
    summaryByLocale: {
      hi: 'शारदीय व चैत्र नवरात्रि हेतु गणेश आरती, जय अम्बे गौरी, दुर्गे दुर्घट भारी और मंत्रपुष्पांजलि की प्रिंट पुस्तिका।',
      mr: 'नवरात्रीतील नऊ रात्रींच्या पूजेसाठी गणपती आरती, जय अंबे गौरी, दुर्गे दुर्घट भारी आणि मंत्रपुष्पांजली पुस्तिका PDF.',
    },
    recommendedSlugs: ['ganesh-ji-ki-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Print a clean nine-night Navratri thali booklet in large bold Devanagari or Hinglish for evening Maa Durga worship.',
    guideNoteByLocale: {
      hi: 'नवरात्रि के नौ दिनों व अष्टमी-नवमी पूजन हेतु स्पष्ट बड़े अक्षरों वाली आरती थाली A4 PDF डाउनलोड करें।',
      mr: 'नवरात्री व अष्टमी पूजेसाठी सुबक मोठ्या अक्षरांत देवी आरती संग्रह PDF तयार करा.',
    },
    qa: [
      {
        question: 'How do I print one A4 booklet for all 9 nights of Navratri?',
        answer:
          'Use Bundle Thali PDF above to compile Ganpati Aarti, Durge Durghat Bhari, and Mantra Pushpanjali with a custom family header on A4 pages.',
      },
    ],
  },
];
