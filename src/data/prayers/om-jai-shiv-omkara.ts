import type { DevotionalDocument } from '../../types/devotional';

export const omJaiShivOmkara: DevotionalDocument = {
  id: 'aarti-om-jai-shiv-omkara',
  domain: 'aartipdf',
  slug: 'om-jai-shiv-omkara',
  pdfSlug: 'om-jai-shiv-omkara-pdf',
  aliases: ['shiv aarti hindi', 'om jai shiv omkara'],
  category: 'aarti',
  originLanguage: 'hi',
  deitySlugs: ['shiva'],
  festivalSlugs: ['mahashivratri'],
  dayOfWeek: ['monday'],
  variantSlugs: ['lavthavti-vikrala'],
  composer: 'Swami Shivananda Tradition',
  recitationMinutes: 3,
  titles: {
    hi: 'ॐ जय शिव ओंकारा (शिव आरती)',
    mr: 'ॐ जय शिव ओंकारा (शिव आरती)',
    hinglish: 'Om Jai Shiv Omkara',
    en: 'Om Jai Shiv Omkara — Hindi Shiv Aarti',
  },
  seoDescriptions: {
    main: 'Read Om Jai Shiv Omkara Aarti in Hindi, Marathi, Hinglish, and English with Lavthavti Vikrala variant tab and hands-free Aarti mode.',
    pdf: 'Download vector Om Jai Shiv Omkara PDF in Hindi, Hinglish, or bilingual A4 format for Monday & Mahashivratri puja.',
  },
  segments: [
    {
      id: 'ojso-1',
      label: 'Chorus & Verses 1–3',
      hi: 'ॐ जय शिव ओंकारा, स्वामी जय शिव ओंकारा ।\nब्रह्मा, विष्णु, सदाशिव, अर्द्धांगी धारा ॥ ॐ जय शिव ओंकारा ॥\nएकानन चतुरानन पञ्चानन राजे ।\nहंसासन गरुड़ासन वृषवाहन साजे ॥ ॐ जय शिव ओंकारा ॥\nदो भुज चार चतुर्भुज दशभुज अति सोहे ।\nत्रिगुण रूप निरखते त्रिभुवन जन मोहे ॥ ॐ जय शिव ओंकारा ॥',
      mr: 'ॐ जय शिव ओंकारा, स्वामी जय शिव ओंकारा ।\nब्रह्मा, विष्णु, सदाशिव, अर्द्धांगी धारा ॥ ॐ जय शिव ओंकारा ॥\nएकानन चतुरानन पञ्चानन राजे ।\nहंसासन गरुड़ासन वृषवाहन साजे ॥ ॐ जय शिव ओंकारा ॥\nदो भुज चार चतुर्भुज दशभुज अति सोहे ।\nत्रिगुण रूप निरखते त्रिभुवन जन मोहे ॥ ॐ जय शिव ओंकारा ॥',
      hinglish:
        'Om jai Shiv Omkara, Swami jai Shiv Omkara,\nBrahma Vishnu Sadashiv ardhangi dhara. Om jai Shiv Omkara.\nEkanan chaturanan panchanan raje,\nHamsasan garudasan vrishavahan saje. Om jai Shiv Omkara.\nDo bhuj char chaturbhuj dashabhuj ati sohe,\nTriguna roop nirakhte tribhuvan jan mohe. Om jai Shiv Omkara.',
      en: 'Glory to Lord Shiva, embodiment of Om, uniting Brahma, Vishnu, and Sadashiva with Shakti as His half. Radiant with one, four, and five faces, seated upon swan, eagle, and Nandi the bull, captivating the three worlds.',
    },
    {
      id: 'ojso-2',
      label: 'Final Verses',
      hi: 'जटा में गंग बहत है, गल मुण्डन माला ।\nशेष नाग लिपटावत, ओढ़त मृगछाला ॥ ॐ जय शिव ओंकारा ॥\nकाशी में विराजे विश्वनाथ, नन्दी ब्रह्मचारी ।\nनित उठ दर्शन पावत, महिमा अति भारी ॥ ॐ जय शिव ओंकारा ॥\nत्रिगुणस्वामी जी की आरती जो कोई नर गावे ।\nकहत शिवानंद स्वामी, सुख-संपति पावे ॥ ॐ जय शिव ओंकारा ॥',
      mr: 'जटा में गंग बहत है, गल मुण्डन माला ।\nशेष नाग लिपटावत, ओढ़त मृगछाला ॥ ॐ जय शिव ओंकारा ॥\nकाशी में विराजे विश्वनाथ, नन्दी ब्रह्मचारी ।\nनित उठ दर्शन पावत, महिमा अति भारी ॥ ॐ जय शिव ओंकारा ॥\nत्रिगुणस्वामी जी की आरती जो कोई नर गावे ।\nकहत शिवानंद स्वामी, सुख-संपति पावे ॥ ॐ जय शिव ओंकारा ॥',
      hinglish:
        'Jata mein Gang bahat hai, gal mundan mala,\nShesh nag lipatavat, odhat mrigachhala. Om jai Shiv Omkara.\nKashi mein viraje Vishwanath, Nandi brahmachari,\nNit uth darshan pavat, mahima ati bhari. Om jai Shiv Omkara.\nTriguna-swami ji ki aarti jo koi nar gave,\nKahat Shivanand Swami, sukh-sampati pave. Om jai Shiv Omkara.',
      en: 'With Ganga flowing from His matted hair, coiled serpent, and deerskin robe, Lord Vishwanatha presides at Kashi beside Nandi; whoever sings this Aarti with devotion attains peace and inner richness.',
    },
  ],
  ritualContext: {
    whenToRecite: 'Sung on Mondays, Pradosh evenings, and Mahashivratri.',
    traditionalSequenceNextSlug: 'mantra-pushpanjali',
    pujaKitPairings: [
      {
        domain: 'mantrapdf',
        slug: 'mahamrityunjaya-mantra',
        label: 'Pair with Mahamrityunjaya Mantra on MantraPDF.in',
        url: 'https://mantrapdf.in/mahamrityunjaya-mantra',
      },
    ],
    scienceAndMindfulnessNote: 'Slow, sustained singing of "Om Jai Shiv Omkara" encourages calm communal breathing.',
  },
};
