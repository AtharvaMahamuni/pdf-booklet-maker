import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('AartiPDF.in Multilingual, Variant Tabs & Mobile E2E', () => {
  test('homepage and /hinglish/ganesh-ji-ki-aarti-pdf pass axe-core & noindex policy', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="alternate"][hreflang="hi"]')).toBeAttached();
    await expect(page.locator('link[rel="alternate"][hreflang="mr"]')).toBeAttached();
    await expect(page.locator('link[rel="alternate"][hreflang="hi-Latn"]')).toHaveCount(0);
    const resHome = await new AxeBuilder({ page: page as never }).analyze();
    expect(resHome.violations).toEqual([]);

    await page.goto('/hinglish/ganesh-ji-ki-aarti-pdf/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'hi-Latn');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'hinglish');
    await expect(page.locator('a[href="/hinglish/sukhkarta-dukhharta-ganpati-aarti-pdf/"]')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/hinglish\/ganesh-ji-ki-aarti-pdf\/$/
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.locator('link[rel="alternate"]')).toHaveCount(0);

    for (const noindexRoute of ['/about/', '/privacy/', '/guides/', '/booklet-builder/', '/deity/ganesh/', '/festival/ganeshotsav/']) {
      await page.goto(noindexRoute);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
      await expect(page.locator('link[rel="alternate"]')).toHaveCount(0);
    }
  });

  test('default prayer preview & download run cleanly with 0 WASM requests, and custom edit shows progress', async ({ page }) => {
    const wasmRequests: string[] = [];
    page.on('request', (req) => {
      if (req.url().includes('.wasm')) wasmRequests.push(req.url());
    });

    await page.goto('/sukhkarta-dukhharta-ganpati-aarti-pdf/');
    await expect(page.locator('#pdf-svg-preview svg').first()).toBeVisible({ timeout: 10_000 });
    expect(wasmRequests).toEqual([]);

    const [defaultDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.click('#pdf-download-btn'),
    ]);
    expect(defaultDownload.suggestedFilename()).toBe('sukhkarta-dukhharta-ganpati-aarti-pdf-hi.pdf');
    expect(wasmRequests).toEqual([]);

    await page.click('#pdf-font-inc');
    await expect(page.locator('#pdf-font-label')).toHaveText('12.5pt');
    await expect(page.locator('#pdf-status-line')).toContainText('Ready', { timeout: 30_000 });
    const [customDownload] = await Promise.all([
      page.waitForEvent('download'),
      page.click('#pdf-download-btn'),
    ]);
    expect(customDownload.suggestedFilename()).toBe('sukhkarta-dukhharta-ganpati-aarti-pdf-hi.pdf');
  });

  test('cross-site ?kit= handoff resolves Mantra + Aarti in live Typst SVG preview', async ({ page }) => {
    await page.goto('/booklet-builder/?kit=ganpati-atharvashirsha-pdf,sukhkarta-dukhharta-ganpati-aarti-pdf');
    await expect(page.locator('#kit-external-note')).toBeVisible();
    await expect(page.locator('#pdf-svg-preview svg').first()).toBeVisible({ timeout: 30_000 });
    const res = await new AxeBuilder({ page: page as never }).analyze();
    expect(res.violations).toEqual([]);
  });

  test('Mobile 320px and 375px have zero overflow', async ({ page }) => {
    for (const width of [320, 375]) {
      await page.setViewportSize({ width, height: 812 });
      await page.goto('/ganesh-ji-ki-aarti-pdf/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow).toBe(false);
    }
  });
});
