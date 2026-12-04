import type { DevotionalDocument } from '../../types/devotional';

export const durgeDurghatBhari: DevotionalDocument = {
  id: 'aarti-durge-durghat-bhari',
  domain: 'aartipdf',
  slug: 'durge-durghat-bhari',
  pdfSlug: 'durge-durghat-bhari-pdf',
  aliases: ['devi aarti marathi', 'durge durghat bhari'],
  category: 'aarti',
  originLanguage: 'mr',
  deitySlugs: ['devi'],
  festivalSlugs: ['navratri', 'ganeshotsav'],
  dayOfWeek: ['tuesday', 'friday'],
  composer: 'Sant Narahari',
  recitationMinutes: 2,
  titles: {
    hi: 'दुर्गे दुर्घट भारी (देवी आरती)',
    mr: 'दुर्गे दुर्घट भारी (देवीची आरती)',
    hinglish: 'Durge Durghat Bhari (Devi Aarti)',
    en: 'Durge Durghat Bhari — Marathi Devi Aarti',
  },
  seoDescriptions: {
    main: 'Read Durge Durghat Bhari Devi Aarti in Marathi, Hindi, Hinglish, and English with Bhavarth and instant A4 PDF print.',
    pdf: 'Download vector Durge Durghat Bhari PDF in Marathi Balbodh, Hindi, or dual-language A4 format for Navratri and Friday puja.',
  },
  segments: [
    {
      id: 'ddb-1',
      label: 'Stanza 1 & Dhrupad',
      hi: 'दुर्गे दुर्घट भारी तुजविण संसारीं । अनाथनाथे अंबे करुणा विस्तारीं ॥\nवारी वारीं जन्ममरणाते वारी । हारी पडलो आतां संकट नीवारीं ॥ १ ॥\n\nजय देवी जय देवी जय महिषासुरमथिनी । सुरवरईश्वरवरदे तारक संजीवनी ॥ ध्रु० ॥',
      mr: 'दुर्गे दुर्घट भारी तुजविण संसारीं । अनाथनाथे अंबे करुणा विस्तारीं ॥\nवारी वारीं जन्ममरणाते वारी । हारी पडलो आतां संकट नीवारीं ॥ १ ॥\n\nजय देवी जय देवी जय महिषासुरमथिनी । सुरवरईश्वरवरदे तारक संजीवनी ॥ ध्रु० ॥',
      hinglish:
        'Durge durghat bhari tujvin sansari, anathanathe Ambe karuna vistari.\nVari vari janma-maranate vari, hari padalo ata sankat nivari. (1)\n\nJai devi jai devi jai Mahishasura-mathini, suravar-ishvara-varade tarak sanjivani.',
      en: 'O Durga, this worldly path is arduous without You; Mother of the helpless, extend Your compassion, release us from the cycle of fear, and rescue us from distress. Victory to the Devi who vanquished Mahishasura and sustains all with life-giving grace.',
      bhavarth_mr: 'हे अंबे, तुझ्याविना हा संसार अत्यंत कठीण आहे; अनाथांच्या नाथे, आम्हावर करुणा करून सर्व संकटांचे निवारण कर.',
    },
    {
      id: 'ddb-2',
      label: 'Stanzas 2–3',
      hi: 'त्रिभुवनीं भुवनीं पाहतां तुज ऐसे नाहीं । चारी श्रमले परंतु न बोलवे काहीं ॥\nसाही विवाद करतां पडिले प्रवाही । ते तूं भक्तांलागीं पावसि लवलाहीं ॥ २ ॥\nप्रसन्नवदने प्रसन्न होसी निजदासां । क्लेशापासूनि सोडीं तोडीं भवपाशा ॥\nअंबे तुजवांचून कोण पुरविल आशा । नरहरि तल्लिन झाला पदपंकजलेशा ॥ ३ ॥',
      mr: 'त्रिभुवनीं भुवनीं पाहतां तुज ऐसे नाहीं । चारी श्रमले परंतु न बोलवे काहीं ॥\nसाही विवाद करतां पडिले प्रवाही । ते तूं भक्तांलागीं पावसि लवलाहीं ॥ २ ॥\nप्रसन्नवदने प्रसन्न होसी निजदासां । क्लेशापासूनि सोडीं तोडीं भवपाशा ॥\nअंबे तुजवांचून कोण पुरविल आशा । नरहरि तल्लिन झाला पदपंकजलेशा ॥ ३ ॥',
      hinglish:
        'Tribhuvani bhuvani pahata tuj aise nahi, chari shramale parantu na bolave kahi.\nSahi vivad karata padile pravahi, te tu bhaktan-lagi pavasi lavalahi. (2)\nPrasanna-vadane prasanna hosi nijadasa, klesha-pasuni sodi todi bhavapasha.\nAmbe tujavanchun kon puravil asha, Narahari tallin jhala padapankaja-lesha. (3)',
      en: 'Searching all three worlds, none equals You; even the four Vedas and six philosophies fall silent before Your mystery, yet You rush swiftly to answer heartfelt devotion. Gracious-faced Mother, sever our worldly bonds as poet Narahari rests absorbed at Your lotus feet.',
    },
  ],
  ritualContext: {
    whenToRecite: 'Sung during Navratri, Fridays, and as the third standard prayer in Marathi Aarti sequences.',
    traditionalSequenceNextSlug: 'mantra-pushpanjali',
    pujaKitPairings: [
      {
        domain: 'mantrapdf',
        slug: 'shri-suktam',
        label: 'Pair with Shri Suktam on MantraPDF.in',
        url: 'https://mantrapdf.in/shri-suktam',
      },
    ],
    scienceAndMindfulnessNote: 'Evokes reassurance and emotional surrender, easing anticipatory anxiety.',
    sourceNote: 'Composed by Sant Narahari.',
  },
};
