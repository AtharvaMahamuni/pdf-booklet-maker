import type { DevotionalDocument } from '../../types/devotional';

export const jaiGaneshDeva: DevotionalDocument = {
  id: 'aarti-jai-ganesh-deva',
  domain: 'aartipdf',
  slug: 'jai-ganesh-deva',
  pdfSlug: 'jai-ganesh-deva-pdf',
  aliases: ['ganesh aarti hindi', 'jai ganesh jai ganesh deva'],
  category: 'aarti',
  originLanguage: 'hi',
  deitySlugs: ['ganesh'],
  festivalSlugs: ['ganeshotsav'],
  dayOfWeek: ['tuesday', 'wednesday'],
  variantSlugs: ['sukhkarta-dukhharta'],
  composer: 'Traditional Hindi Aarti',
  recitationMinutes: 2,
  titles: {
    hi: 'जय गणेश जय गणेश देवा (गणेश आरती)',
    mr: 'जय गणेश जय गणेश देवा (गणपती आरती)',
    hinglish: 'Jai Ganesh Jai Ganesh Deva',
    en: 'Jai Ganesh Deva — Hindi Ganpati Aarti',
  },
  seoDescriptions: {
    main: 'Read Jai Ganesh Jai Ganesh Deva Aarti in Hindi, Marathi, Hinglish, and English with Bhavarth and instant Marathi variant tab.',
    pdf: 'Download Jai Ganesh Deva Aarti PDF in Hindi, Hinglish, or dual-language A4 print for daily puja and Ganeshotsav.',
  },
  segments: [
    {
      id: 'jgd-1',
      label: 'Chorus & Verse 1',
      hi: 'जय गणेश जय गणेश, जय गणेश देवा ।\nमाता जाकी पार्वती, पिता महादेवा ॥\nएकदंत दयावंत, चार भुजा धारी ।\nमाथे सिंदूर सोहे, मूसे की सवारी ॥',
      mr: 'जय गणेश जय गणेश, जय गणेश देवा ।\nमाता जाकी पार्वती, पिता महादेवा ॥\nएकदंत दयावंत, चार भुजा धारी ।\nमाथे सिंदूर सोहे, मूसे की सवारी ॥',
      hinglish:
        'Jai Ganesh jai Ganesh, jai Ganesh Deva,\nMata jaki Parvati, pita Mahadeva.\nEkadant dayavant, char bhuja dhari,\nMathe sindoor sohe, muse ki savari.',
      en: 'Victory to Lord Ganesha, whose mother is Parvati and father is Mahadeva. Single-tusked, compassionate, four-armed, adorned with vermilion on His forehead and riding the mouse.',
      bhavarth_hi: 'माता पार्वती और पिता महादेव के पुत्र, चार भुजाओं व सिंदूर से सुशोभित दयालु श्री गणेश की आरती।',
    },
    {
      id: 'jgd-2',
      label: 'Verses 2–4',
      hi: 'पान चढ़े फल चढ़े, और चढ़े मेवा ।\nलड्डुअन का भोग लगे, संत करें सेवा ॥\nअंधन को आंख देत, कोढ़िन को काया ।\nबांझन को पुत्र देत, निर्धन को माया ॥\nदीनन की लाज रखो, शंभु सुतकारी ।\nकामना को पूर्ण करो, जाऊं बलिहारी ॥',
      mr: 'पान चढ़े फल चढ़े, और चढ़े मेवा ।\nलड्डुअन का भोग लगे, संत करें सेवा ॥\nअंधन को आंख देत, कोढ़िन को काया ।\nबांझन को पुत्र देत, निर्धन को माया ॥\nदीनन की लाज रखो, शंभु सुतकारी ।\nकामना को पूर्ण करो, जाऊं बलिहारी ॥',
      hinglish:
        'Paan chadhe phal chadhe, aur chadhe meva,\nLadduan ka bhog lage, sant karen seva.\nAndhan ko aankh det, kodhin ko kaya,\nBanjhan ko putra det, nirdhan ko maya.\nDeenan ki laj rakho, Shambhu sutakari,\nKamana ko purna karo, jaun balihari.',
      en: 'Betel leaves, fruits, dry fruits, and laddus are offered as saints serve You. You grant sight to the blind, healing to the afflicted, and dignity to the humble; fulfill our noble aspirations.',
    },
  ],
  ritualContext: {
    whenToRecite: 'Sung at the opening of daily Hindi household pujas and Ganesh Chaturthi gatherings.',
    traditionalSequenceNextSlug: 'om-jai-shiv-omkara',
    pujaKitPairings: [
      {
        domain: 'mantrapdf',
        slug: 'ganpati-atharvashirsha',
        label: 'Pair with Ganpati Atharvashirsha on MantraPDF.in',
        url: 'https://mantrapdf.in/ganpati-atharvashirsha',
      },
    ],
    scienceAndMindfulnessNote:
      'Repetitive chorus lines make group participation effortless for children and elders alike.',
  },
};
