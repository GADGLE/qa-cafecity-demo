import { test, expect } from '@playwright/test';

// Pruebas de regresión de los defectos encontrados en las pruebas exploratorias.
// Ver reportes-de-bugs.md.
test.describe('Regresión', () => {
  test('CP-27 (BUG-01) con cantidad inválida no se ofrece un pedido por WhatsApp con otra cantidad', async ({ page }) => {
    await page.goto('producto.html?id=villa-rica-lavado');
    await page.getByTestId('qty').fill('0');
    await expect(page.getByTestId('line-price')).toHaveText('—');
    await expect(page.getByTestId('whatsapp-product')).toHaveAttribute('aria-disabled', 'true');
    await expect(page.getByTestId('whatsapp-product')).not.toHaveAttribute('href', /.+/);
    await page.getByTestId('qty').fill('3');
    await expect(page.getByTestId('whatsapp-product')).toHaveAttribute('href', /3%20x%20Villa%20Rica%20Lavado/);
  });

  test('CP-28 (BUG-02) una cantidad decimal se rechaza en lugar de redondearse en silencio', async ({ page }) => {
    await page.goto('producto.html?id=villa-rica-lavado');
    await page.getByTestId('qty').fill('2.5');
    await page.getByTestId('add-to-cart').click();
    await expect(page.getByTestId('add-status')).toContainText('entre 1 y 20');
    await expect(page.getByTestId('cart-count')).toHaveText('0');
  });
});
