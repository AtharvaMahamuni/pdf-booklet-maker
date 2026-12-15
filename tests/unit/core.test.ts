import { describe, expect, it } from 'vitest';
import { PRAYERS } from '../../src/data/prayers';
import { resolveWatermarkTheme } from '../../src/lib/sacred-graphics';
import {
  buildTypstSource,
  docToPdfRenderDoc,
  serializePdfOptionsCacheKey,
} from '../../src/lib/typst-pdf';

describe('AartiPDF content, SEO slugs & variant integrity', () => {
  it('all Aartis use -pdf SEO slugs, 4-language verses, and valid variant slugs', () => {
    const slugs = new Set(PRAYERS.map((p) => p.slug));
    for (const doc of PRAYERS) {
      expect(doc.slug.endsWith('-pdf')).toBe(true);
      expect(doc.segments.length).toBeGreaterThan(0);
      for (const v of doc.variantSlugs || []) {
        expect(slugs.has(v)).toBe(true);
      }
      for (const seg of doc.segments) {
        expect(seg.hi.trim().length).toBeGreaterThan(0);
        expect(seg.mr.trim().length).toBeGreaterThan(0);
        expect(seg.hinglish.trim().length).toBeGreaterThan(0);
        expect(seg.en.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('builds multi-Aarti sequence PDF source', () => {
    const typ = buildTypstSource({
      docs: [docToPdfRenderDoc(PRAYERS[0]), docToPdfRenderDoc(PRAYERS[2]), docToPdfRenderDoc(PRAYERS[5])],
      primaryLang: 'mr',
      layout: 'single',
      theme: 'temple-manuscript',
      siteBrand: 'AartiPDF.in',
    });
    expect(typ).toContain('Puja Booklet Contents');
    expect(typ).toContain('AartiPDF.in');
    expect(typ).toContain('#link("https://aartipdf.in/")');
  });

  it('resolves sacred motifs for Hanuman, Laxmi, and Kunj Bihari Aartis', () => {
    expect(resolveWatermarkTheme([{ slug: 'hanuman-ji-ki-aarti-pdf' }], 'AartiPDF.in')).toBe('hanuman-minimal');
    expect(resolveWatermarkTheme([{ slug: 'laxmi-ji-ki-aarti-pdf' }], 'AartiPDF.in')).toBe('devi-minimal');
    expect(resolveWatermarkTheme([{ slug: 'aarti-kunj-bihari-ki-pdf' }], 'AartiPDF.in')).toBe('bhajan-minimal');
  });

  it('keeps site footer link and prayer colophon distinct and renders composer in English', () => {
    const first = docToPdfRenderDoc(PRAYERS[0]);
    const pageUrl = `https://aartipdf.in/${first.slug}`;
    const enSource = buildTypstSource({
      docs: [first],
      primaryLang: 'en',
      layout: 'single',
      theme: 'temple-manuscript',
      siteBrand: 'AartiPDF.in',
      siteUrl: pageUrl,
    });

    expect(enSource).toContain('#link("https://aartipdf.in/")');
    expect(enSource).toContain(`#link("${pageUrl}")`);
    expect(enSource.match(/#link\(/g)?.length).toBe(2);
    expect(enSource).toContain('Tradition / Composer: Samartha Ramdas Swami');

    const k1 = serializePdfOptionsCacheKey({
      docs: [first],
      primaryLang: 'hi',
      layout: 'single',
      theme: 'temple-manuscript',
      fontSizePt: 11,
      siteUrl: pageUrl,
    });
    const k2 = serializePdfOptionsCacheKey({
      docs: [first],
      primaryLang: 'hi',
      layout: 'single',
      theme: 'temple-manuscript',
      fontSizePt: 14,
      siteUrl: pageUrl,
    });
    expect(k1).not.toBe(k2);
  });
});
