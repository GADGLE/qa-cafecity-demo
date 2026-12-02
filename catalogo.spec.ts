import { test, expect } from '@playwright/test';

test.describe('Catálogo', () => {
  test('CP-01 muestra los 4 cafés en la página de inicio', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByTestId('product-card')).toHaveCount(4);
  });

  const filtros = [
    { valor: 'medio', esperados: ['villa-rica-lavado', 'villa-rica-natural'] },
    { valor: 'medio-claro', esperados: ['villa-rica-honey'] },
    { valor: 'medio-oscuro', esperados: ['blend-de-la-casa'] },
  ];
  for (const f of filtros) {
    test(`CP-02 el filtro "${f.valor}" muestra solo los cafés de ese tueste`, async ({ page }) => {
      await page.goto('./');
      await page.getByTestId('roast-filter').selectOption(f.valor);
      const ids = await page.getByTestId('product-card').evaluateAll((els) => els.map((e) => e.getAttribute('data-id')));
      expect(ids.sort()).toEqual([...f.esperados].sort());
    });
  }

  test('CP-03 la tarjeta lleva a la ficha del café', async ({ page }) => {
    await page.goto('./');
    await page.getByRole('link', { name: 'Villa Rica Honey' }).click();
    await expect(page).toHaveURL(/producto\.html\?id=villa-rica-honey/);
    await expect(page.getByTestId('product-name')).toHaveText('Villa Rica Honey');
  });

  test('CP-04 un id de café inexistente muestra un mensaje claro', async ({ page }) => {
    await page.goto('producto.html?id=no-existe');
    await expect(page.getByTestId('not-found')).toBeVisible();
    await expect(page).toHaveTitle(/no encontrado/i);
  });

  test('CP-05 el precio se actualiza al cambiar presentación y cantidad', async ({ page }) => {
    await page.goto('producto.html?id=villa-rica-lavado');
    await expect(page.getByTestId('line-price')).toHaveText('S/ 35.00');
    await page.getByTestId('size-1000').check();
    await expect(page.getByTestId('line-price')).toHaveText('S/ 120.00');
    await page.getByTestId('qty').fill('2');
    await expect(page.getByTestId('line-price')).toHaveText('S/ 240.00');
  });
});
