import type { LanguageCode, SiteLocale } from '../types/devotional';

export const SITE_LOCALES: SiteLocale[] = ['en', 'hi', 'mr', 'hinglish'];

export const LOCALE_HTML_LANG: Record<SiteLocale, string> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
  hinglish: 'hi-Latn',
};

export const LOCALE_HREFLANG: Record<SiteLocale, string> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
  hinglish: 'hi-Latn',
};

export const LOCALE_READER_DEFAULT: Record<SiteLocale, LanguageCode> = {
  en: 'en',
  hi: 'hi',
  mr: 'mr',
  hinglish: 'hinglish',
};

export const LOCALE_SHORT_LABEL: Record<SiteLocale, string> = {
  en: 'EN',
  hi: 'हिंदी',
  mr: 'मराठी',
  hinglish: 'Hinglish',
};

export function localePrefix(locale: SiteLocale): string {
  return locale === 'en' ? '' : `/${locale}`;
}

export function localizedPath(locale: SiteLocale, routePath: string): string {
  const clean = routePath === '/' ? '' : routePath.startsWith('/') ? routePath : `/${routePath}`;
  const prefix = localePrefix(locale);
  if (!prefix && !clean) return '/';
  return `${prefix}${clean}`;
}

export const SITE_UI = {
  en: {
    navMain: 'Aartis',
    navDeities: 'Deities',
    navFestivals: 'Festivals',
    navBuilder: 'Sequence Builder',
    homeBadge: 'Sacred Aartis · Deity Variant Tabs · Puja Sequence PDF',
    homeH1: 'Sacred Hindu Aartis & Printable Puja Booklets',
    homeLead:
      'Sing Ganesh Ji Ki Aarti, Sukhkarta Dukhharta, Shiv Aarti, and Devi Aarti in Hindi, Marathi, Hinglish, or English with hands-free teleprompter and instant A4 PDF booklets.',
    sectionMainTitle: 'Daily & Festival Aartis (Lyrics + PDF)',
    customBookletLink: 'Bundle Complete Aarti Thali PDF →',
    readAndPdfCta: 'Read & PDF',
    downloadPdfCta: 'Download PDF',
    deitiesHeading: 'Browse by Deity & Festival',
    todayLabel: "Today's Aarti Sequence",
    viewSequence: 'View Sequence',
    bundlePdf: 'Bundle Thali PDF',
    meaningToggle: '+ Meaning',
    customizePdfHeading: 'Customize & Download Vector A4 PDF',
    customizePdfSub:
      'Generate a crisp A4 Aarti sheet or bundle multiple Aartis with a custom family header — 100% client-side.',
    homeSeoTitle: 'AartiPDF.in — Ganesh Ji Ki Aarti PDF, Shiv Aarti & Puja Booklets',
    homeSeoDesc:
      'Read and download Ganesh Ji Ki Aarti PDF (Jai Ganesh Deva & Sukhkarta Dukhharta), Shiv Aarti, and Devi Aarti in Hindi, Marathi, Hinglish, and English.',
  },
  hi: {
    navMain: 'आरती संग्रह',
    navDeities: 'देवता',
    navFestivals: 'व्रत व पर्व',
    navBuilder: 'आरती पुस्तिका',
    homeBadge: '४ भाषाएँ · क्रमबद्ध पूजा थाली · वेक्टर PDF',
    homeH1: 'पावन आरती संग्रह एवं प्रिंट-रेडी पूजा PDF पुस्तिका',
    homeLead:
      'गणेश जी की आरती, शिव जी की आरती, दुर्गा आरती और मंत्रपुष्पांजलि हिंदी, मराठी, हिंग्लिश व अंग्रेजी में भावार्थ, घंटी/शंख व A4 PDF सहित पढ़ें।',
    sectionMainTitle: 'दैनिक एवं पर्व आरतियाँ (पाठ + PDF)',
    customBookletLink: 'संपूर्ण आरती थाली PDF बनाएँ →',
    readAndPdfCta: 'आरती व PDF',
    downloadPdfCta: 'PDF डाउनलोड',
    deitiesHeading: 'देवता एवं पर्व अनुसार आरती',
    todayLabel: 'आज का शुभ आरती क्रम',
    viewSequence: 'क्रम देखें',
    bundlePdf: 'आरती PDF बनाएँ',
    meaningToggle: '+ भावार्थ',
    customizePdfHeading: 'आरती का वेक्टर A4 PDF डाउनलोड करें',
    customizePdfSub:
      'हिंदी, मराठी, हिंग्लिश या द्विभाषी लेआउट और परिवार के नाम के साथ सुंदर A4 आरती PDF बनाएँ।',
    homeSeoTitle: 'AartiPDF.in — गणेश जी की आरती PDF, शिव आरती व संपूर्ण आरती संग्रह हिंदी में',
    homeSeoDesc:
      'गणेश जी की आरती (जय गणेश देवा व सुखकर्ता दुःखहर्ता), शिव जी की आरती व मंत्रपुष्पांजलि हिंदी PDF डाउनलोड करें।',
  },
  mr: {
    navMain: 'आरती संग्रह',
    navDeities: 'देवता',
    navFestivals: 'सण व उत्सव',
    navBuilder: 'आरती पुस्तिका',
    homeBadge: 'मराठी बाळबोध · गणेशोत्सव क्रम · वेक्टर PDF',
    homeH1: 'पावन मराठी आरती संग्रह व प्रिंट-रेडी पूजा PDF',
    homeLead:
      'सुखकर्ता दुःखहर्ता, लवथवती विक्राळा, दुर्गे दुर्घट भारी व मंत्रपुष्पांजली मराठी बाळबोध, हिंदी, हिंग्लिश व अर्थासह वाचा आणि A4 PDF डाउनलोड करा.',
    sectionMainTitle: 'नित्य व सण आरत्या (पठण + PDF)',
    customBookletLink: 'संपूर्ण आरती क्रम PDF बनवा →',
    readAndPdfCta: 'आरती व PDF',
    downloadPdfCta: 'PDF डाउनलोड',
    deitiesHeading: 'देवता व सणानुसार निवडा',
    todayLabel: 'आजचा आरती क्रम',
    viewSequence: 'क्रम पहा',
    bundlePdf: 'आरती PDF बनवा',
    meaningToggle: '+ भावार्थ',
    customizePdfHeading: 'तुमची आरती वेक्टर PDF प्रत डाउनलोड करा',
    customizePdfSub:
      'मराठी बाळबोध, हिंदी किंवा द्विभाषी मांडणीत कौटुंबिक नावासह सुबक A4 PDF तयार करा.',
    homeSeoTitle: 'AartiPDF.in — सुखकर्ता दुःखहर्ता गणपती आरती मराठी PDF व संपूर्ण आरती संग्रह',
    homeSeoDesc:
      'सुखकर्ता दुःखहर्ता गणपती आरती, लवथवती विक्राळा शिव आरती, दुर्गे दुर्घट भारी व मंत्रपुष्पांजली मराठी PDF.',
  },
  hinglish: {
    navMain: 'Aartis',
    navDeities: 'Deities',
    navFestivals: 'Festivals',
    navBuilder: 'PDF Booklet',
    homeBadge: '4 Languages · Ganesh Ji Ki Aarti · Instant PDF',
    homeH1: 'Ganesh Ji Ki Aarti, Shiv Aarti & Puja PDF Booklet',
    homeLead:
      'Padhiye Ganesh Ji Ki Aarti (Jai Ganesh Deva aur Sukhkarta Dukhharta), Shiv Ji Ki Aarti aur Devi Aarti Hinglish, Hindi aur Marathi mein — bina ad ke PDF download karein.',
    sectionMainTitle: 'Prasiddh Aartis (Lyrics + PDF)',
    customBookletLink: 'Complete Puja Aarti PDF Banayein →',
    readAndPdfCta: 'Padhein & PDF',
    downloadPdfCta: 'PDF Download',
    deitiesHeading: 'Bhagwan aur Festival ke Anusar Aarti',
    todayLabel: 'Aaj ki Puja Aarti Sequence',
    viewSequence: 'Sequence Dekhein',
    bundlePdf: 'Aarti PDF Banayein',
    meaningToggle: '+ Arth (Meaning)',
    customizePdfHeading: 'Custom Aarti Vector PDF Download Karein',
    customizePdfSub:
      'Hinglish, Hindi ya Marathi mein family header ke saath single ya multi-aarti A4 PDF banayein.',
    homeSeoTitle: 'AartiPDF.in — Ganesh Ji Ki Aarti PDF, Shiv Ji Ki Aarti Lyrics in Hinglish',
    homeSeoDesc:
      'Ganesh Ji Ki Aarti (Jai Ganesh Deva), Sukhkarta Dukhharta, Shiv Ji Ki Aarti aur Durga Aarti Hinglish & Hindi PDF free download karein.',
  },
} as const;
