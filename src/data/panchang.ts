export interface VaarAartiSeq {
  dayIndex: number;
  dayName: string;
  title: string;
  slugs: string[];
  festivalSlug?: string;
}

export const VAAR_SEQUENCES: VaarAartiSeq[] = [
  { dayIndex: 0, dayName: 'Sunday (Ravivar)', title: 'Daily Ganpati & Closing Sequence', slugs: ['ganesh-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'] },
  { dayIndex: 1, dayName: 'Monday (Somvar)', title: 'Somvar Shiva Aarti Thali', slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'lavthavti-vikrala-shiv-aarti-pdf', 'shiv-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'], festivalSlug: 'mahashivratri' },
  { dayIndex: 2, dayName: 'Tuesday (Mangalvar)', title: 'Mangalvar Ganesh & Devi Sequence', slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'], festivalSlug: 'ganeshotsav' },
  { dayIndex: 3, dayName: 'Wednesday (Budhvar)', title: 'Budhvar Ganesh Aarti Pair', slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'ganesh-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'], festivalSlug: 'ganeshotsav' },
  { dayIndex: 4, dayName: 'Thursday (Guruvar)', title: 'Guruvar Household Puja Aartis', slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'] },
  { dayIndex: 5, dayName: 'Friday (Shukravar)', title: 'Shukravar Devi Aarti Sequence', slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'], festivalSlug: 'navratri' },
  { dayIndex: 6, dayName: 'Saturday (Shanivar)', title: 'Shanivar Evening Aarti Sequence', slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'lavthavti-vikrala-shiv-aarti-pdf', 'mantra-pushpanjali-pdf'] },
];

export function resolveTodayPanchang(date = new Date()) {
  const vaar = VAAR_SEQUENCES[date.getDay()] ?? VAAR_SEQUENCES[5];
  return {
    heading: `${vaar.dayName} · ${vaar.title}`,
    subtitle: 'Ordered Aarti sequence ready for hands-free reading or 1-click booklet PDF.',
    slugs: vaar.slugs,
    festivalUrl: vaar.festivalSlug ? `/festival/${vaar.festivalSlug}` : '/booklet-builder',
  };
}
