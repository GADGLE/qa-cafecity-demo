import { test, expect } from '@playwright/test';
import { addToCart, money } from './helpers';

test.describe('Carrito', () => {
  test('CP-06 añadir un café actualiza el contador y los totales', async ({ page }) => {
    await addToCart(page, 'villa-rica-lavado', { grind: 'filtrado' });
    await expect(page.getByTestId('cart-count')).toHaveText('1');
    await page.goto('carrito.html');
    await expect(page.getByTestId('cart-line')).toHaveCount(1);
    await expect(page.getByTestId('subtotal')).toHaveText('S/ 35.00');
    await expect(page.getByTestId('shipping')).toHaveText('S/ 10.00');
    await expect(page.getByTestId('total')).toHaveText('S/ 45.00');
  });

  test('CP-07 el mismo café con las mismas opciones se suma en una sola línea', async ({ page }) => {
    await addToCart(page, 'villa-rica-honey', { grind: 'grano' });
    await addToCart(page, 'villa-rica-honey', { grind: 'grano', qty: 2 });
    await page.goto('carrito.html');
    await expect(page.getByTestId('cart-line')).toHaveCount(1);
    await expect(page.getByTestId('line-qty')).toHaveValue('3');
  });

  test('CP-08 otra molienda crea una línea aparte', async ({ page }) => {
    await addToCart(page, 'villa-rica-honey', { grind: 'grano' });
    await addToCart(page, 'villa-rica-honey', { grind: 'espresso' });
    await page.goto('carrito.html');
    await expect(page.getByTestId('cart-line')).toHaveCount(2);
  });

  test('CP-09 el envío es gratis desde S/ 100 exactos (valor límite)', async ({ page }) => {
    await addToCart(page, 'villa-rica-lavado', { qty: 2 }); // 70
    await addToCart(page, 'blend-de-la-casa'); // 30 -> 100
    await page.goto('carrito.html');
    await expect(page.getByTestId('subtotal')).toHaveText('S/ 100.00');
    await expect(page.getByTestId('shipping')).toHaveText('Gratis');
    await expect(page.getByTestId('total')).toHaveText('S/ 100.00');
  });

  test('CP-10 por debajo de S/ 100 se cobra envío (valor límite)', async ({ page }) => {
    await addToCart(page, 'villa-rica-honey', { qty: 2 }); // 76
    await page.goto('carrito.html');
    const subtotal = money(await page.getByTestId('subtotal').textContent());
    expect(subtotal).toBeLessThan(100);
    await expect(page.getByTestId('shipping')).toHaveText('S/ 10.00');
  });

  test('CP-11 cambiar la cantidad en el carrito recalcula los totales', async ({ page }) => {
    await addToCart(page, 'villa-rica-lavado');
    await page.goto('carrito.html');
    await page.getByTestId('line-qty').fill('3');
    await page.getByTestId('line-qty').press('Tab');
    await expect(page.getByTestId('subtotal')).toHaveText('S/ 105.00');
    await expect(page.getByTestId('shipping')).toHaveText('Gratis');
  });

  test('CP-12 la cantidad en el carrito se limita a 20', async ({ page }) => {
    await addToCart(page, 'villa-rica-lavado');
    await page.goto('carrito.html');
    await page.getByTestId('line-qty').fill('25');
    await page.getByTestId('line-qty').press('Tab');
    await expect(page.getByTestId('line-qty')).toHaveValue('20');
  });

  test('CP-13 quitar el último café deja el carrito vacío', async ({ page }) => {
    await addToCart(page, 'villa-rica-natural');
    await page.goto('carrito.html');
    await page.getByTestId('line-remove').click();
    await expect(page.getByTestId('cart-empty')).toBeVisible();
    await expect(page.getByTestId('cart-count')).toHaveText('0');
  });

  test('CP-14 la ficha rechaza una cantidad fuera de rango', async ({ page }) => {
    await page.goto('producto.html?id=villa-rica-lavado');
    await page.getByTestId('qty').fill('0');
    await page.getByTestId('add-to-cart').click();
    await expect(page.getByTestId('add-status')).toContainText('entre 1 y 20');
    await expect(page.getByTestId('cart-count')).toHaveText('0');
  });

  test('CP-15 el carrito se conserva al recargar la página', async ({ page }) => {
    await addToCart(page, 'blend-de-la-casa', { size: '1000' });
    await page.goto('carrito.html');
    await page.reload();
    await expect(page.getByTestId('cart-line')).toHaveCount(1);
    await expect(page.getByTestId('subtotal')).toHaveText('S/ 105.00');
  });
});
