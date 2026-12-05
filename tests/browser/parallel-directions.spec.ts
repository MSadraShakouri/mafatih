import { expect, test } from '@playwright/test';

test('parallel source directions are labeled alternatives without losing either anchor',async({page})=>{
  await page.goto('./#/item/ziyarat-warith');
  const reader=page.locator('main[data-screen="reader"]');
  for(const [source,first,second] of [
    ['r00014','r00014-s9a4ab3fe55fb4971','r00014-sf3196e3d1d760387'],
    ['r00030','r00030-s81a75d445db1f026','r00030-s93adeda0869ecfdd'],
  ] as const){
    const a=reader.locator(`[data-row-id="${first}"]`),b=reader.locator(`[data-row-id="${second}"]`);
    await expect(a).toHaveAttribute('data-parallel-direction',source);await expect(b).toHaveAttribute('data-parallel-direction',source);
    await expect(a.locator('.reader-kind-label')).toHaveText('راهنما (دو بیان)');
    await expect(b.locator('.reader-kind-label')).toHaveText('بیان دیگر همان راهنما');
    await expect(a.locator('p.fa')).not.toBeEmpty();await expect(b.locator('p.fa')).not.toBeEmpty();
    await page.goto(`./#/item/ziyarat-warith?row=${second}&lang=fa&offset=0`);
    await expect(reader).toHaveAttribute('data-anchor-row',second);
  }
});
