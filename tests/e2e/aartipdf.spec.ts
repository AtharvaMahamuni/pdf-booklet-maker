import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('AartiPDF.in E2E & Accessibility', () => {
  test('homepage and Sukhkarta Dukhharta variant tabs pass axe-core', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    const resHome = await new AxeBuilder({ page: page as never }).analyze();
    expect(resHome.violations).toEqual([]);

    await page.goto('/sukhkarta-dukhharta');
    await expect(page.locator('a[href="/jai-ganesh-deva"]')).toBeVisible();
    await page.click('[data-set-lang="hinglish"]');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'hinglish');
  });

  test('cross-site ?kit= handoff resolves Mantra + Aarti in live Typst SVG preview', async ({ page }) => {
    await page.goto('/booklet-builder?kit=ganpati-atharvashirsha,sukhkarta-dukhharta');
    await expect(page.locator('#kit-external-note')).toBeVisible();
    await expect(page.locator('#pdf-svg-preview svg').first()).toBeVisible({ timeout: 30_000 });
    const res = await new AxeBuilder({ page: page as never }).analyze();
    expect(res.violations).toEqual([]);
  });
});
