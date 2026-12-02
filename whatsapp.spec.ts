import { test, expect } from '@playwright/test';
import { addToCart, whatsappText } from './helpers';

test.describe('Pedidos por WhatsApp', () => {
  test('CP-21 el enlace de la ficha incluye café, presentación, molienda y total', async ({ page }) => {
    await page.goto('producto.html?id=villa-rica-natural');
    await page.getByTestId('size-1000').check();
    await page.getByTestId('grind').selectOption('prensa');
    await page.getByTestId('qty').fill('2');
    const text = whatsappText(await page.getByTestId('whatsapp-product').getAttribute('href'));
    expect(text).toContain('2 x Villa Rica Natural 1 kg');
    expect(text).toContain('prensa francesa');
    expect(text).toContain('S/ 276.00');
  });

  test('CP-22 el enlace del carrito resume todas las líneas y el total', async ({ page }) => {
    await addToCart(page, 'villa-rica-lavado', { grind: 'espresso' });
    await addToCart(page, 'villa-rica-honey', { grind: 'filtrado' });
    await page.goto('carrito.html');
    const href = await page.getByTestId('whatsapp-cart').getAttribute('href');
    expect(href).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
    const text = whatsappText(href);
    expect(text).toContain('Villa Rica Lavado 250 g (Molido para espresso)');
    expect(text).toContain('Villa Rica Honey 250 g');
    expect(text).toContain('Total: S/ 83.00');
  });

  test('CP-23 el mensaje de confirmación incluye el código de pedido', async ({ page }) => {
    await addToCart(page, 'blend-de-la-casa');
    await page.goto('checkout.html');
    await page.getByTestId('f-name').fill('Luis Pérez');
    await page.getByTestId('f-phone').fill('912345678');
    await page.getByTestId('f-email').fill('luis@example.com');
    await page.getByTestId('f-district').selectOption('Santiago de Surco');
    await page.getByTestId('f-address').fill('Jr. Las Begonias 456');
    await page.getByTestId('pay-cod').check();
    await page.getByTestId('place-order').click();
    const code = await page.getByTestId('order-code').textContent();
    const text = whatsappText(await page.getByTestId('whatsapp-order').getAttribute('href'));
    expect(text).toContain(`Código: ${code}`);
    expect(text).toContain('Santiago de Surco');
  });
});
