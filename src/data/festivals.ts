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
    recommendedSlugs: ['ganesh-ji-ki-aarti-pdf', 'jai-ambe-gauri-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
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
          'Use Bundle Thali PDF above to compile Ganpati Aarti, Jai Ambe Gauri, Durge Durghat Bhari, and Mantra Pushpanjali with a custom family header on A4 pages.',
      },
    ],
  },
  {
    slug: 'diwali-lakshmi-puja',
    name: { hi: 'दीपावली लक्ष्मी पूजन आरती', mr: 'दिवाळी लक्ष्मीपूजन आरती', en: 'Diwali Lakshmi-Ganesh Puja Sequence' },
    summary:
      'Complete Diwali evening sequence bundling Ganesh Ji Ki Aarti, Laxmi Ji Ki Aarti (Om Jai Lakshmi Mata), and Mantra Pushpanjali.',
    summaryByLocale: {
      hi: 'दीपावली लक्ष्मी पूजन हेतु गणेश जी की आरती, लक्ष्मी जी की आरती (ॐ जय लक्ष्मी माता) व मंत्रपुष्पांजलि की संपूर्ण पुस्तिका।',
      mr: 'दिवाळी लक्ष्मीपूजनासाठी गणपती आरती, लक्ष्मी आरती (ॐ जय लक्ष्मी माता) आणि मंत्रपुष्पांजलीचा एकत्रित PDF संग्रह.',
    },
    recommendedSlugs: ['ganesh-ji-ki-aarti-pdf', 'laxmi-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Print one crisp family booklet containing Jai Ganesh Deva, Om Jai Lakshmi Mata, and Mantra Pushpanjali, or pair with Sri Suktam from MantraPDF.in.',
    guideNoteByLocale: {
      hi: 'दीपावली पूजन पर परिवार के सभी सदस्यों के लिए जय गणेश देवा, ॐ जय लक्ष्मी माता और मंत्रपुष्पांजलि की एक प्रिंट कॉपी डाउनलोड करें।',
      mr: 'दिवाळीत घरगुती पूजेसाठी गणपती आरती, लक्ष्मी आरती आणि मंत्रपुष्पांजलीची सुबक प्रिंट प्रत एका क्लिकवर मिळवा.',
    },
    quickTable: {
      caption: 'Diwali Lakshmi-Ganesh Puja Order',
      headers: ['Order', 'Text', 'Purpose'],
      rows: [
        ['1', 'Jai Ganesh Deva / Sukhkarta Dukhharta', 'Opening invocation to Lord Ganesha'],
        ['2', 'Laxmi Ji Ki Aarti (Om Jai Lakshmi Mata)', 'Main Diwali Lakshmi Aarti'],
        ['3', 'Mantra Pushpanjali', 'Closing Vedic flower offering'],
      ],
    },
    quickTableByLocale: {
      hi: {
        caption: 'दीपावली लक्ष्मी-गणेश आरती क्रम',
        headers: ['क्रम', 'आरती / मंत्र', 'महत्व'],
        rows: [
          ['१', 'जय गणेश देवा / सुखकर्ता दुःखहर्ता', 'प्रथम पूज्य श्री गणेश आवाहन'],
          ['२', 'लक्ष्मी जी की आरती (ॐ जय लक्ष्मी माता)', 'दीपावली की मुख्य माँ लक्ष्मी आरती'],
          ['३', 'मंत्रपुष्पांजलि', 'पुष्पांजलि व पूजा समापन'],
        ],
      },
      mr: {
        caption: 'दिवाळी लक्ष्मीपूजन आरती क्रम',
        headers: ['क्रम', 'आरती / मंत्र', 'उद्देश'],
        rows: [
          ['१', 'सुखकर्ता दुःखहर्ता / जय गणेश देवा', 'प्रथम पूज्य श्री गणेश वंदन'],
          ['२', 'लक्ष्मी आरती (ॐ जय लक्ष्मी माता)', 'दिवाळीतील मुख्य महालक्ष्मी आरती'],
          ['३', 'मंत्रपुष्पांजली', 'पूजेची सांगता व पुष्पार्पण'],
        ],
      },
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
    summaryByLocale: {
      hi: 'श्रीकृष्ण जन्माष्टमी मध्यरात्रि पूजन हेतु गणेश आरती, आरती कुंजबिहारी की, ॐ जय जगदीश हरे व मंत्रपुष्पांजलि।',
      mr: 'गोकुळाष्टमीच्या मध्यरात्रीच्या जन्मोत्सवासाठी गणपती आरती, आरती कुंजबिहारी की, ॐ जय जगदीश हरे आणि मंत्रपुष्पांजली.',
    },
    recommendedSlugs: ['ganesh-ji-ki-aarti-pdf', 'aarti-kunj-bihari-ki-pdf', 'om-jai-jagdish-hare-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Sing Achyutam Keshavam and Shri Krishna Govind Hare Murari on BhajanPDF.in, then lead family midnight worship with Aarti Kunj Bihari Ki.',
    guideNoteByLocale: {
      hi: 'BhajanPDF.in पर अच्युतम केशवम और श्री कृष्ण गोविंद हरे मुरारी भजन गाकर रात १२ बजे आरती कुंजबिहारी की के साथ जन्मोत्सव मनाएँ।',
      mr: 'रात्री १२ च्या जन्मोत्सवापूर्वी कृष्ण भजने गाऊन आरती कुंजबिहारी की आणि मंत्रपुष्पांजलीसह पूजा पूर्ण करा.',
    },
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
    summaryByLocale: {
      hi: 'हनुमान जयंती, मंगलवार व शनिवार हेतु संपूर्ण श्री हनुमान चालीसा, हनुमान जी की आरती व मंत्रपुष्पांजलि।',
      mr: 'हनुमान जयंती, मंगळवार व शनिवारसाठी संपूर्ण हनुमान चालीसा, हनुमान आरती आणि मंत्रपुष्पांजली पुस्तिका.',
    },
    recommendedSlugs: ['hanuman-chalisa-pdf', 'hanuman-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'],
    guideNote:
      'Print Hanuman Chalisa and Aarti Kije Hanuman Lala Ki together for Tuesday temple groups, Sundarkand evenings, and Hanuman Jayanti.',
    guideNoteByLocale: {
      hi: 'मंगलवार मंदिर मंडळ, सुंदरकांड पाठ व हनुमान जयंती हेतु हनुमान चालीसा और आरती कीजै हनुमान लला की एक साथ प्रिंट करें।',
      mr: 'हनुमान जयंती किंवा मंगळवारच्या सुंदरकांड पठणासाठी हनुमान चालीसा व मारुती आरती एकाच A4 PDF मध्ये डाउनलोड करा.',
    },
    qa: [
      {
        question: 'Can I bundle Hanuman Chalisa and Hanuman Ji Ki Aarti in one PDF?',
        answer:
          'Yes. Use Bundle Thali PDF above to combine complete 40-verse Hanuman Chalisa and Hanuman Ji Ki Aarti with optional Custom Family/Mandir Header.',
      },
    ],
  },
];
