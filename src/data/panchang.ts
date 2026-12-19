import type { SiteLocale } from '../types/devotional';

export interface VaarAartiSeq {
  dayIndex: number;
  dayName: string;
  dayNameByLocale: Record<'hi' | 'mr', string>;
  title: string;
  titleByLocale: Record<'hi' | 'mr', string>;
  slugs: string[];
  festivalSlug?: string;
}

export const VAAR_SEQUENCES: VaarAartiSeq[] = [
  { dayIndex: 0, dayName: 'Sunday (Ravivar)', dayNameByLocale: { hi: 'रविवार', mr: 'रविवार' }, title: 'Daily Ganpati & Closing Sequence', titleByLocale: { hi: 'दैनिक गणेश आरती व मंत्रपुष्पांजलि', mr: 'नित्य गणपती आरती व मंत्रपुष्पांजली' }, slugs: ['ganesh-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'] },
  { dayIndex: 1, dayName: 'Monday (Somvar)', dayNameByLocale: { hi: 'सोमवार', mr: 'सोमवार' }, title: 'Somvar Shiva Aarti Thali', titleByLocale: { hi: 'सोमवार शिव आरती थाली क्रम', mr: 'सोमवार शिव आरती संग्रह' }, slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'lavthavti-vikrala-shiv-aarti-pdf', 'shiv-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'], festivalSlug: 'mahashivratri' },
  { dayIndex: 2, dayName: 'Tuesday (Mangalvar)', dayNameByLocale: { hi: 'मंगलवार', mr: 'मंगळवार' }, title: 'Mangalvar Ganesh & Devi Sequence', titleByLocale: { hi: 'मंगलवार गणेश व देवी आरती क्रम', mr: 'मंगळवार गणपती व देवी आरती' }, slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'], festivalSlug: 'ganeshotsav' },
  { dayIndex: 3, dayName: 'Wednesday (Budhvar)', dayNameByLocale: { hi: 'बुधवार', mr: 'बुधवार' }, title: 'Budhvar Ganesh Aarti Pair', titleByLocale: { hi: 'बुधवार गणेश आरती संग्रह', mr: 'बुधवार गणपती आरती संग्रह' }, slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'ganesh-ji-ki-aarti-pdf', 'mantra-pushpanjali-pdf'], festivalSlug: 'ganeshotsav' },
  { dayIndex: 4, dayName: 'Thursday (Guruvar)', dayNameByLocale: { hi: 'गुरुवार', mr: 'गुरुवार' }, title: 'Guruvar Household Puja Aartis', titleByLocale: { hi: 'गुरुवार दैनिक आरती क्रम', mr: 'गुरुवार नित्य आरती संग्रह' }, slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'] },
  { dayIndex: 5, dayName: 'Friday (Shukravar)', dayNameByLocale: { hi: 'शुक्रवार', mr: 'शुक्रवार' }, title: 'Shukravar Devi Aarti Sequence', titleByLocale: { hi: 'शुक्रवार देवी आरती क्रम', mr: 'शुक्रवार देवी आरती संग्रह' }, slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'durga-mata-ki-aarti-pdf', 'mantra-pushpanjali-pdf'], festivalSlug: 'navratri' },
  { dayIndex: 6, dayName: 'Saturday (Shanivar)', dayNameByLocale: { hi: 'शनिवार', mr: 'शनिवार' }, title: 'Shanivar Evening Aarti Sequence', titleByLocale: { hi: 'शनिवार संध्या आरती क्रम', mr: 'शनिवार सायंकाळ आरती क्रम' }, slugs: ['sukhkarta-dukhharta-ganpati-aarti-pdf', 'lavthavti-vikrala-shiv-aarti-pdf', 'mantra-pushpanjali-pdf'] },
];

export function resolveTodayPanchang(date = new Date(), locale: SiteLocale = 'en') {
  const vaar = VAAR_SEQUENCES[date.getDay()] ?? VAAR_SEQUENCES[5];
  const dayLabel = locale === 'hi' ? vaar.dayNameByLocale.hi : locale === 'mr' ? vaar.dayNameByLocale.mr : vaar.dayName;
  const titleLabel = locale === 'hi' ? vaar.titleByLocale.hi : locale === 'mr' ? vaar.titleByLocale.mr : vaar.title;
  return {
    heading: `${dayLabel} · ${titleLabel}`,
    subtitle: 'Ordered Aarti sequence ready for hands-free reading or 1-click booklet PDF.',
    slugs: vaar.slugs,
    festivalUrl: vaar.festivalSlug ? `/festival/${vaar.festivalSlug}` : '/booklet-builder',
  };
}
