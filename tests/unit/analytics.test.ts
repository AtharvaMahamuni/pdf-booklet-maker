import { afterEach, describe, expect, it, vi } from 'vitest';
import { PRAYERS } from '../../src/data/prayers';
import { docToPdfRenderDoc } from '../../src/lib/typst-pdf';
import { buildPdfAnalyticsPayload, trackAnalyticsEvent } from '../../src/lib/analytics';

describe('PDF download analytics helper', () => {
  afterEach(() => {
    delete (globalThis as Record<string, unknown>).window;
  });

  it('builds single-prayer and multi-prayer booklet payloads with exact filename and slugs', () => {
    const first = docToPdfRenderDoc(PRAYERS[0]);
    const second = docToPdfRenderDoc(PRAYERS[1]);

    const single = buildPdfAnalyticsPayload(
      {
        docs: [first],
        primaryLang: 'mr',
        secondaryLang: 'en',
        layout: 'dual-stacked',
        theme: 'temple-manuscript',
        fontSizePt: 11.5,
      },
      'AartiPDF.in',
      '/mr/sukhkarta-dukhharta-ganpati-aarti-pdf'
    );

    expect(single.file_name).toBe(`${first.slug}-mr.pdf`);
    expect(single.pdf_slug).toBe(first.slug);
    expect(single.pdf_title).toBe(first.titleEn);
    expect(single.pdf_mode).toBe('single');
    expect(single.pdf_count).toBe(1);
    expect(single.pdf_secondary_lang).toBe('en');

    const booklet = buildPdfAnalyticsPayload(
      {
        docs: [first, second],
        primaryLang: 'hi',
        secondaryLang: 'en',
        layout: 'single',
        theme: 'minimal-print',
        fontSizePt: 12,
      },
      'AartiPDF.in',
      '/booklet-builder'
    );

    expect(booklet.file_name).toBe('puja-booklet-hi.pdf');
    expect(booklet.pdf_mode).toBe('booklet');
    expect(booklet.pdf_count).toBe(2);
    expect(booklet.pdf_slugs).toBe(`${first.slug},${second.slug}`);
    expect(booklet.pdf_secondary_lang).toBe('none');
  });

  it('sends events through gtag and pushes dl_* event objects to dataLayer', () => {
    const gtagSpy = vi.fn();
    const dataLayer: Array<unknown> = [];
    (globalThis as Record<string, unknown>).window = {
      gtag: gtagSpy,
      dataLayer,
    };

    trackAnalyticsEvent('pdf_download', {
      file_name: 'ganesh-ji-ki-aarti-pdf-hi.pdf',
      pdf_slug: 'ganesh-ji-ki-aarti-pdf',
    });

    expect(gtagSpy).toHaveBeenCalledWith('event', 'pdf_download', {
      file_name: 'ganesh-ji-ki-aarti-pdf-hi.pdf',
      pdf_slug: 'ganesh-ji-ki-aarti-pdf',
    });
    expect(dataLayer).toEqual([
      {
        event: 'dl_pdf_download',
        file_name: 'ganesh-ji-ki-aarti-pdf-hi.pdf',
        pdf_slug: 'ganesh-ji-ki-aarti-pdf',
      },
    ]);
  });

  it('distinguishes default downloads from modified downloads without leaking header text', () => {
    const first = docToPdfRenderDoc(PRAYERS[0]);
    const defaults = {
      primaryLang: 'hi',
      layout: 'single',
      theme: 'temple-manuscript',
      fontSizePt: 11,
      includeWatermark: true,
      includeAvartanGrid: false,
      initialSlugs: [first.slug],
    };

    const unedited = buildPdfAnalyticsPayload(
      {
        docs: [first],
        primaryLang: 'hi',
        layout: 'single',
        theme: 'temple-manuscript',
        fontSizePt: 11,
        includeWatermark: true,
        includeAvartanGrid: false,
        customHeader: '   ',
      },
      'AartiPDF.in',
      `/${first.slug}`,
      defaults
    );

    expect(unedited.pdf_variant).toBe('default');
    expect(unedited.is_customized).toBe(false);
    expect(unedited.customization_flags).toBe('none');
    expect(unedited.has_custom_header).toBe(false);
    expect(unedited.include_watermark).toBe(true);

    const edited = buildPdfAnalyticsPayload(
      {
        docs: [first],
        primaryLang: 'mr',
        layout: 'single',
        theme: 'temple-manuscript',
        fontSizePt: 14,
        includeWatermark: false,
        includeAvartanGrid: false,
        customHeader: 'Deshmukh Family Puja',
      },
      'AartiPDF.in',
      `/${first.slug}`,
      defaults
    );

    expect(edited.pdf_variant).toBe('modified');
    expect(edited.is_customized).toBe(true);
    expect(edited.changed_default_lang).toBe(true);
    expect(edited.has_custom_header).toBe(true);
    expect(edited.include_watermark).toBe(false);
    expect(edited.customization_flags).toBe('language,font,no_art,header');
    expect(JSON.stringify(edited)).not.toContain('Deshmukh Family Puja');
  });
});
