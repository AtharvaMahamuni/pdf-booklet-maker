export interface VaarAartiSeq {
  dayIndex: number;
  dayName: string;
  title: string;
  slugs: string[];
  festivalSlug?: string;
}

export const VAAR_SEQUENCES: VaarAartiSeq[] = [
  { dayIndex: 0, dayName: 'Sunday (Ravivar)', title: 'Daily Ganpati & Closing Sequence', slugs: ['jai-ganesh-deva', 'mantra-pushpanjali'] },
  { dayIndex: 1, dayName: 'Monday (Somvar)', title: 'Somvar Shiva Aarti Thali', slugs: ['sukhkarta-dukhharta', 'lavthavti-vikrala', 'om-jai-shiv-omkara', 'mantra-pushpanjali'], festivalSlug: 'mahashivratri' },
  { dayIndex: 2, dayName: 'Tuesday (Mangalvar)', title: 'Mangalvar Ganesh & Devi Sequence', slugs: ['sukhkarta-dukhharta', 'durge-durghat-bhari', 'mantra-pushpanjali'], festivalSlug: 'ganeshotsav' },
  { dayIndex: 3, dayName: 'Wednesday (Budhvar)', title: 'Budhvar Ganesh Aarti Pair', slugs: ['sukhkarta-dukhharta', 'jai-ganesh-deva', 'mantra-pushpanjali'], festivalSlug: 'ganeshotsav' },
  { dayIndex: 4, dayName: 'Thursday (Guruvar)', title: 'Guruvar Household Puja Aartis', slugs: ['sukhkarta-dukhharta', 'durge-durghat-bhari', 'mantra-pushpanjali'] },
  { dayIndex: 5, dayName: 'Friday (Shukravar)', title: 'Shukravar Devi Aarti Sequence', slugs: ['sukhkarta-dukhharta', 'durge-durghat-bhari', 'mantra-pushpanjali'], festivalSlug: 'navratri' },
  { dayIndex: 6, dayName: 'Saturday (Shanivar)', title: 'Shanivar Evening Aarti Sequence', slugs: ['sukhkarta-dukhharta', 'lavthavti-vikrala', 'mantra-pushpanjali'] },
];

export function resolveTodayPanchang(date = new Date()) {
  const vaar = VAAR_SEQUENCES[date.getDay()] ?? VAAR_SEQUENCES[1];
  return {
    heading: `${vaar.dayName} · ${vaar.title}`,
    subtitle: 'Ordered Aarti sequence ready for hands-free reading or 1-click booklet PDF.',
    slugs: vaar.slugs,
    festivalUrl: vaar.festivalSlug ? `/festival/${vaar.festivalSlug}` : '/booklet-builder',
  };
}
