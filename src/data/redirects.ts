export interface SlugRedirect {
  fromSlug: string;
  toPath: string;
  label: string;
}

export const SITE_SLUG_REDIRECTS: SlugRedirect[] = [
  { fromSlug: 'durga-mata-ki-aarti', toPath: '/durga-mata-ki-aarti-pdf', label: 'Durga Mata Ki Aarti' },
  { fromSlug: 'durge-durghat-bhari', toPath: '/durga-mata-ki-aarti-pdf', label: 'Durge Durghat Bhari' },
  { fromSlug: 'devi-aarti-marathi-pdf', toPath: '/durga-mata-ki-aarti-pdf', label: 'Durga Mata Ki Aarti PDF' },
  { fromSlug: 'ganesh-ji-ki-aarti', toPath: '/ganesh-ji-ki-aarti-pdf', label: 'Ganesh Ji Ki Aarti' },
  { fromSlug: 'jai-ganesh-deva', toPath: '/ganesh-ji-ki-aarti-pdf', label: 'Jai Ganesh Deva Aarti' },
  { fromSlug: 'lavthavti-vikrala', toPath: '/lavthavti-vikrala-shiv-aarti-pdf', label: 'Lavthavti Vikrala Shiv Aarti' },
  { fromSlug: 'lavthavti-vikrala-shiv-aarti', toPath: '/lavthavti-vikrala-shiv-aarti-pdf', label: 'Lavthavti Vikrala Shiv Aarti' },
  { fromSlug: 'shiv-aarti-marathi-pdf', toPath: '/lavthavti-vikrala-shiv-aarti-pdf', label: 'Lavthavti Vikrala Shiv Aarti PDF' },
  { fromSlug: 'mantra-pushpanjali', toPath: '/mantra-pushpanjali-pdf', label: 'Mantra Pushpanjali' },
  { fromSlug: 'mantrapushpanjali', toPath: '/mantra-pushpanjali-pdf', label: 'Mantra Pushpanjali' },
  { fromSlug: 'mantrapushpanjali-pdf', toPath: '/mantra-pushpanjali-pdf', label: 'Mantra Pushpanjali PDF' },
  { fromSlug: 'shiv-ji-ki-aarti', toPath: '/shiv-ji-ki-aarti-pdf', label: 'Shiv Ji Ki Aarti' },
  { fromSlug: 'om-jai-shiv-omkara', toPath: '/shiv-ji-ki-aarti-pdf', label: 'Om Jai Shiv Omkara Aarti' },
  { fromSlug: 'sukhkarta-dukhharta', toPath: '/sukhkarta-dukhharta-ganpati-aarti-pdf', label: 'Sukhkarta Dukhharta Ganpati Aarti' },
  { fromSlug: 'sukhkarta-dukhharta-ganpati-aarti', toPath: '/sukhkarta-dukhharta-ganpati-aarti-pdf', label: 'Sukhkarta Dukhharta Ganpati Aarti' },
  { fromSlug: 'sukhkarta-dukhharta-aarti-pdf', toPath: '/sukhkarta-dukhharta-ganpati-aarti-pdf', label: 'Sukhkarta Dukhharta Aarti PDF' },
  { fromSlug: 'ganpati-aarti', toPath: '/sukhkarta-dukhharta-ganpati-aarti-pdf', label: 'Ganpati Aarti' },
  { fromSlug: 'ganpati-aarti-marathi-pdf', toPath: '/sukhkarta-dukhharta-ganpati-aarti-pdf', label: 'Ganpati Aarti Marathi PDF' },
  { fromSlug: 'hanuman-ji-ki-aarti', toPath: '/', label: 'Hanuman Ji Ki Aarti' },
  { fromSlug: 'hanuman-ji-ki-aarti-pdf', toPath: '/', label: 'Hanuman Ji Ki Aarti PDF' },
  { fromSlug: 'aarti-kije-hanuman-lala-ki', toPath: '/', label: 'Aarti Kije Hanuman Lala Ki' },
  { fromSlug: 'hanuman-aarti-pdf', toPath: '/', label: 'Hanuman Aarti PDF' },
  { fromSlug: 'laxmi-ji-ki-aarti', toPath: '/', label: 'Laxmi Ji Ki Aarti' },
  { fromSlug: 'laxmi-ji-ki-aarti-pdf', toPath: '/', label: 'Laxmi Ji Ki Aarti PDF' },
  { fromSlug: 'lakshmi-ji-ki-aarti', toPath: '/', label: 'Lakshmi Ji Ki Aarti' },
  { fromSlug: 'lakshmi-ji-ki-aarti-pdf', toPath: '/', label: 'Lakshmi Ji Ki Aarti PDF' },
  { fromSlug: 'om-jai-lakshmi-mata', toPath: '/', label: 'Om Jai Lakshmi Mata' },
  { fromSlug: 'aarti-kunj-bihari-ki', toPath: '/', label: 'Aarti Kunj Bihari Ki' },
  { fromSlug: 'aarti-kunj-bihari-ki-pdf', toPath: '/', label: 'Aarti Kunj Bihari Ki PDF' },
  { fromSlug: 'kunj-bihari-aarti', toPath: '/', label: 'Kunj Bihari Aarti' },
  { fromSlug: 'kunj-bihari-aarti-pdf', toPath: '/', label: 'Kunj Bihari Aarti PDF' },
  { fromSlug: 'krishna-aarti', toPath: '/', label: 'Krishna Aarti' },
  { fromSlug: 'hanuman-chalisa', toPath: '/', label: 'Hanuman Chalisa' },
  { fromSlug: 'hanuman-chalisa-pdf', toPath: '/', label: 'Hanuman Chalisa PDF' },
  { fromSlug: 'shri-hanuman-chalisa', toPath: '/', label: 'Shri Hanuman Chalisa' },
  { fromSlug: 'om-jai-jagdish-hare', toPath: '/', label: 'Om Jai Jagdish Hare' },
  { fromSlug: 'om-jai-jagdish-hare-pdf', toPath: '/', label: 'Om Jai Jagdish Hare PDF' },
  { fromSlug: 'vishnu-ji-ki-aarti', toPath: '/', label: 'Vishnu Ji Ki Aarti' },
  { fromSlug: 'jai-ambe-gauri', toPath: '/', label: 'Jai Ambe Gauri' },
  { fromSlug: 'jai-ambe-gauri-aarti', toPath: '/', label: 'Jai Ambe Gauri Aarti' },
  { fromSlug: 'jai-ambe-gauri-aarti-pdf', toPath: '/', label: 'Jai Ambe Gauri Aarti PDF' },
  { fromSlug: 'durga-ji-ki-aarti-hindi', toPath: '/', label: 'Durga Ji Ki Aarti Hindi' },
  { fromSlug: 'booklet', toPath: '/booklet-builder', label: 'Aarti Booklet Builder' },
  { fromSlug: 'guide', toPath: '/guides', label: 'Aarti Guides' },
];

export const CLIENT_LEGACY_REDIRECTS: Record<string, string> = {
  '/deity': '/',
  '/festival': '/',
  '/en': '/',
  ...Object.fromEntries(SITE_SLUG_REDIRECTS.map((r) => [`/${r.fromSlug}`, r.toPath])),
};
