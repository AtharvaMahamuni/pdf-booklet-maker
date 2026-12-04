import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('AartiPDF.in Multilingual, Variant Tabs & Mobile E2E', () => {
  test('homepage and /hinglish/ganesh-ji-ki-aarti-pdf pass axe-core & hreflang', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="alternate"][hreflang="hi-Latn"]')).toBeAttached();
    const resHome = await new AxeBuilder({ page: page as never }).analyze();
    expect(resHome.violations).toEqual([]);

    await page.goto('/hinglish/ganesh-ji-ki-aarti-pdf');
    await expect(page.locator('html')).toHaveAttribute('lang', 'hi-Latn');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'hinglish');
    await expect(page.locator('a[href="/hinglish/sukhkarta-dukhharta-ganpati-aarti-pdf"]')).toBeVisible();
  });

  test('cross-site ?kit= handoff resolves Mantra + Aarti in live Typst SVG preview', async ({ page }) => {
    await page.goto('/booklet-builder?kit=ganpati-atharvashirsha-pdf,sukhkarta-dukhharta-ganpati-aarti-pdf');
    await expect(page.locator('#kit-external-note')).toBeVisible();
    await expect(page.locator('#pdf-svg-preview svg').first()).toBeVisible({ timeout: 30_000 });
    const res = await new AxeBuilder({ page: page as never }).analyze();
    expect(res.violations).toEqual([]);
  });

  test('Mobile 320px and 375px have zero overflow', async ({ page }) => {
    for (const width of [320, 375]) {
      await page.setViewportSize({ width, height: 812 });
      await page.goto('/ganesh-ji-ki-aarti-pdf');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow).toBe(false);
    }
  });
});
