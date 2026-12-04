import type { DevotionalDocument } from '../../types/devotional';

export const mantraPushpanjali: DevotionalDocument = {
  id: 'aarti-mantra-pushpanjali',
  domain: 'aartipdf',
  slug: 'mantra-pushpanjali',
  pdfSlug: 'mantra-pushpanjali-pdf',
  aliases: ['yajnena yajnamayajanta', 'mantrapushpanjali'],
  category: 'aarti',
  originLanguage: 'sa',
  deitySlugs: ['ganesh', 'shiva', 'devi'],
  festivalSlugs: ['ganeshotsav', 'mahashivratri', 'navratri'],
  composer: 'Vedic Tradition (Rigveda / Taittiriya Aranyaka)',
  recitationMinutes: 2,
  titles: {
    hi: 'मन्त्रपुष्पाञ्जलि',
    mr: 'मंत्रपुष्पांजली',
    hinglish: 'Mantra Pushpanjali',
    en: 'Mantra Pushpanjali — Closing Puja Sequence',
  },
  seoDescriptions: {
    main: 'Read complete Mantra Pushpanjali (Om Yajnena Yajnamayajanta) in Devanagari, Marathi, Hinglish, and English to conclude any Aarti sequence.',
    pdf: 'Download vector Mantra Pushpanjali PDF standalone or bundled at the end of your Aarti Puja booklet.',
  },
  segments: [
    {
      id: 'mp-1',
      label: 'Verses 1–2',
      hi: 'ॐ यज्ञेन यज्ञमयजन्त देवास्तानि धर्माणि प्रथमान्यासन् ।\nते ह नाकं महिमानः सचन्त यत्र पूर्वे साध्याः सन्ति देवाः ॥ १ ॥\nॐ राजाधिराजाय प्रसह्यसाहिने नमो वयं वैश्रवणाय कुर्महे ।\nस मे कामान्कामकामाय मह्यं कामेश्वरो वैश्रवणो ददातु । कुबेराय वैश्रवणाय महाराजाय नमः ॥ २ ॥',
      mr: 'ॐ यज्ञेन यज्ञमयजन्त देवास्तानि धर्माणि प्रथमान्यासन् ।\nते ह नाकं महिमानः सचन्त यत्र पूर्वे साध्याः सन्ति देवाः ॥ १ ॥\nॐ राजाधिराजाय प्रसह्यसाहिने नमो वयं वैश्रवणाय कुर्महे ।\nस मे कामान्कामकामाय मह्यं कामेश्वरो वैश्रवणो ददातु । कुबेराय वैश्रवणाय महाराजाय नमः ॥ २ ॥',
      hinglish:
        'Om yajnena yajnamayajanta devastani dharmani prathamanyasan,\nTe ha nakam mahimanah sachanta yatra purve sadhyah santi devah. (1)\nOm rajadhirajaya prasahyasahine namo vayam Vaishravanaya kurmahe,\nSa me kaman-kamakamaya mahyam Kameshvaro Vaishravano dadatu, Kuberaya Vaishravanaya Maharajaya namah. (2)',
      en: 'Through sacred offering the devas worshipped cosmic harmony; those foremost dharmas lead to the luminous realm of the ancient wise. Salutations to the Sovereign Kubera Vaishravana, fulfiller of righteous wishes.',
    },
    {
      id: 'mp-2',
      label: 'Verses 3–4 & Flower Offering',
      hi: 'ॐ स्वस्ति साम्राज्यं भौज्यं स्वाराज्यं वैराज्यं पारमेष्ठ्यं राज्यं महाराज्यमाधिपत्यमयं समन्तपर्यायी स्यात्सार्वभौमः सार्वायुष आन्तादापरार्धात्पृथिव्यै समुद्रपर्यन्ताया एकराळिति ॥ ३ ॥\nतदप्येषः श्लोकोऽभिगीतो मरुतः परिवेष्टारो मरुत्तस्यावसन् गृहे । आविक्षितस्य कामप्रेर्विश्वे देवाः सभासद इति ॥ ४ ॥',
      mr: 'ॐ स्वस्ति साम्राज्यं भौज्यं स्वाराज्यं वैराज्यं पारमेष्ठ्यं राज्यं महाराज्यमाधिपत्यमयं समन्तपर्यायी स्यात्सार्वभौमः सार्वायुष आन्तादापरार्धात्पृथिव्यै समुद्रपर्यन्ताया एकराळिति ॥ ३ ॥\nतदप्येषः श्लोकोऽभिगीतो मरुतः परिवेष्टारो मरुत्तस्यावसन् गृहे । आविक्षितस्य कामप्रेर्विश्वे देवाः सभासद इति ॥ ४ ॥',
      hinglish:
        'Om svasti samrajyam bhaujyam svarajyam vairajyam parameshthyam rajyam maharajyam-adhipatyam-ayam samantaparyayi syat-sarvabhaumah sarvayusha antadaparardhat-prithivyai samudra-paryantaya ekaraliti. (3)\nTad-apyeshah shloko-abhigito Marutah pariveshtaro Maruttasyavasan grihe, Avikshitasya kamaprer-Vishve Devah sabhasada iti. (4)',
      en: 'May well-being, self-sovereignty, noble governance, and fullness of life endure across the earth to the oceans, witnessed by all cosmic forces in joyful assembly.',
    },
  ],
  ritualContext: {
    whenToRecite: 'Always chanted standing while holding flowers/akshata at the conclusion of Aarti, before offering the flowers at the altar.',
    pujaKitPairings: [
      {
        domain: 'mantrapdf',
        slug: 'ganpati-atharvashirsha',
        label: 'Begin Puja with Ganpati Atharvashirsha on MantraPDF.in',
        url: 'https://mantrapdf.in/ganpati-atharvashirsha',
      },
      {
        domain: 'bhajanpdf',
        slug: 'haripath',
        label: 'Continue with Haripath on BhajanPDF.in',
        url: 'https://bhajanpdf.in/haripath',
      },
    ],
    scienceAndMindfulnessNote: 'Concludes the energetic clapping and singing of Aarti with grounded stillness and gratitude.',
  },
};
