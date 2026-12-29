import { expect, test } from '@playwright/test';

for (const item of ['dua-kumayl', 'item-mqdmh', 'ziyarat-warith']) {
  test(`reader keeps every runtime row and source order with display-only digit localization: ${item}`, async ({ page, request }) => {
    const response = await request.get(`./data/items/${item}.json`);
    expect(response.ok()).toBe(true);
    const data = await response.json() as { rows: { id: string; ar: string; fa: string; kind?: string }[] };
    await page.goto(`./#/item/${item}`);
    await expect(page.locator('main[data-screen="reader"]')).toHaveAttribute('data-item-id', item);
    const rendered = await page.locator('article [data-row-id]').evaluateAll(elements => elements.map(element => ({
      id: (element as HTMLElement).dataset.rowId!,
      ar: element.querySelector('p[lang="ar"]')?.textContent ?? '',
      fa: element.querySelector('p[lang="fa"]')?.textContent ?? '',
      kind: (element as HTMLElement).dataset.kind,
    })));
    const display = (text: string) => text.replace(/[0-9٠-٩]/gu, digit => '۰۱۲۳۴۵۶۷۸۹'['٠١٢٣٤٥٦٧٨٩'.includes(digit) ? '٠١٢٣٤٥٦٧٨٩'.indexOf(digit) : Number(digit)]!);
    expect(rendered).toEqual(data.rows.map(({ id, ar, fa, kind }) => ({ id, ar: display(ar), fa: display(fa), kind })));
    // Runtime/canonical strings are not rewritten by display.
    expect(await response.json()).toEqual(data);
  });
}

test('the comprehensive prayer shows the source recitation without an unrelated English title', async ({ page, request }) => {
  const entryResponse = await request.get('./data/items/amal-jama-dnya-akhrt.json');
  const sourceResponse = await request.get('./data/items/amal-fzylt-bsm-allh.json');
  expect(entryResponse.ok()).toBe(true);
  expect(sourceResponse.ok()).toBe(true);
  const entry = await entryResponse.json() as { title: { en: string }; rows: { id: string; ar: string; fa: string; kind: string }[] };
  const source = await sourceResponse.json() as { rows: { id: string; ar: string }[] };
  expect(entry.title.en).toBe('COMPREHENSIVE DUA FOR THE WORLD & HEREAFTER');
  const original = source.rows.find(row => row.id === 'r00004-sfe949c29d3dca676');
  expect(original).toBeDefined();
  expect(entry.rows[1]).toMatchObject({ id: 'r00002', ar: original!.ar, fa: '', kind: 'recitation' });
  await page.goto('./#/item/amal-jama-dnya-akhrt');
  await expect(page.locator('main[data-screen="reader"]')).toHaveAttribute('data-item-id', 'amal-jama-dnya-akhrt');
  await expect(page.locator('article [data-row-id="r00002"] p[lang="ar"]')).toHaveText(original!.ar);
});
