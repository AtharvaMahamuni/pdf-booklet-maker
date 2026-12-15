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
  { fromSlug: 'hanuman-ji-ki-aarti', toPath: '/hanuman-ji-ki-aarti-pdf', label: 'Hanuman Ji Ki Aarti' },
  { fromSlug: 'aarti-kije-hanuman-lala-ki', toPath: '/hanuman-ji-ki-aarti-pdf', label: 'Aarti Kije Hanuman Lala Ki' },
  { fromSlug: 'hanuman-aarti-pdf', toPath: '/hanuman-ji-ki-aarti-pdf', label: 'Hanuman Aarti PDF' },
  { fromSlug: 'laxmi-ji-ki-aarti', toPath: '/laxmi-ji-ki-aarti-pdf', label: 'Laxmi Ji Ki Aarti' },
  { fromSlug: 'lakshmi-ji-ki-aarti', toPath: '/laxmi-ji-ki-aarti-pdf', label: 'Lakshmi Ji Ki Aarti' },
  { fromSlug: 'lakshmi-ji-ki-aarti-pdf', toPath: '/laxmi-ji-ki-aarti-pdf', label: 'Lakshmi Ji Ki Aarti PDF' },
  { fromSlug: 'om-jai-lakshmi-mata', toPath: '/laxmi-ji-ki-aarti-pdf', label: 'Om Jai Lakshmi Mata' },
  { fromSlug: 'aarti-kunj-bihari-ki', toPath: '/aarti-kunj-bihari-ki-pdf', label: 'Aarti Kunj Bihari Ki' },
  { fromSlug: 'kunj-bihari-aarti', toPath: '/aarti-kunj-bihari-ki-pdf', label: 'Kunj Bihari Aarti' },
  { fromSlug: 'kunj-bihari-aarti-pdf', toPath: '/aarti-kunj-bihari-ki-pdf', label: 'Kunj Bihari Aarti PDF' },
  { fromSlug: 'krishna-aarti', toPath: '/aarti-kunj-bihari-ki-pdf', label: 'Krishna Aarti' },
  { fromSlug: 'hanuman-chalisa', toPath: '/hanuman-chalisa-pdf', label: 'Hanuman Chalisa' },
  { fromSlug: 'shri-hanuman-chalisa', toPath: '/hanuman-chalisa-pdf', label: 'Shri Hanuman Chalisa' },
  { fromSlug: 'om-jai-jagdish-hare', toPath: '/om-jai-jagdish-hare-pdf', label: 'Om Jai Jagdish Hare' },
  { fromSlug: 'vishnu-ji-ki-aarti', toPath: '/om-jai-jagdish-hare-pdf', label: 'Vishnu Ji Ki Aarti' },
  { fromSlug: 'jai-ambe-gauri', toPath: '/jai-ambe-gauri-aarti-pdf', label: 'Jai Ambe Gauri' },
  { fromSlug: 'jai-ambe-gauri-aarti', toPath: '/jai-ambe-gauri-aarti-pdf', label: 'Jai Ambe Gauri Aarti' },
  { fromSlug: 'durga-ji-ki-aarti-hindi', toPath: '/jai-ambe-gauri-aarti-pdf', label: 'Durga Ji Ki Aarti Hindi' },
  { fromSlug: 'booklet', toPath: '/booklet-builder', label: 'Aarti Booklet Builder' },
  { fromSlug: 'guide', toPath: '/guides', label: 'Aarti Guides' },
];

export const CLIENT_LEGACY_REDIRECTS: Record<string, string> = {
  '/deity': '/',
  '/festival': '/',
  '/en': '/',
  ...Object.fromEntries(SITE_SLUG_REDIRECTS.map((r) => [`/${r.fromSlug}`, r.toPath])),
};

export const CROSS_SITE_HINT_SLUGS: Record<string, string> = {
  'sri-suktam': 'https://mantrapdf.in/sri-suktam-pdf/',
  'sri-suktam-pdf': 'https://mantrapdf.in/sri-suktam-pdf/',
  'ganpati-atharvashirsha': 'https://mantrapdf.in/ganpati-atharvashirsha-pdf/',
  'ganpati-atharvashirsha-pdf': 'https://mantrapdf.in/ganpati-atharvashirsha-pdf/',
  'gayatri-mantra-pdf': 'https://mantrapdf.in/gayatri-mantra-pdf/',
  'mahamrityunjaya-mantra-pdf': 'https://mantrapdf.in/mahamrityunjaya-mantra-pdf/',
  'sankatnashan-ganesh-stotra-pdf': 'https://mantrapdf.in/sankatnashan-ganesh-stotra-pdf/',
  'mahalakshmi-ashtakam-pdf': 'https://mantrapdf.in/mahalakshmi-ashtakam-pdf/',
  'sankat-mochan-hanuman-ashtak-pdf': 'https://mantrapdf.in/sankat-mochan-hanuman-ashtak-pdf/',
  haripath: 'https://bhajanpdf.in/haripath-abhang-pdf/',
  'haripath-abhang-pdf': 'https://bhajanpdf.in/haripath-abhang-pdf/',
  'sundar-te-dhyan-abhang-pdf': 'https://bhajanpdf.in/sundar-te-dhyan-abhang-pdf/',
  'achyutam-keshavam-bhajan-pdf': 'https://bhajanpdf.in/achyutam-keshavam-bhajan-pdf/',
  'vaishnava-jana-to-bhajan-pdf': 'https://bhajanpdf.in/vaishnava-jana-to-bhajan-pdf/',
  'shri-krishna-govind-hare-murari-pdf': 'https://bhajanpdf.in/shri-krishna-govind-hare-murari-pdf/',
};
