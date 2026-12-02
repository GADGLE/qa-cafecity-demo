import { test, expect, Page } from '@playwright/test';
import { addToCart } from './helpers';

async function fillValid(page: Page, payment = 'pay-yape') {
  await page.getByTestId('f-name').fill('Ana Torres');
  await page.getByTestId('f-phone').fill('987654321');
  await page.getByTestId('f-email').fill('ana@example.com');
  await page.getByTestId('f-district').selectOption('La Molina');
  await page.getByTestId('f-address').fill('Av. La Fontana 123');
  await page.getByTestId(payment).check();
}

test.describe('Checkout como invitado', () => {
  test('CP-16 sin productos, el checkout lo indica', async ({ page }) => {
    await page.goto('checkout.html');
    await expect(page.getByTestId('checkout-empty')).toBeVisible();
  });

  test('CP-17 enviar el formulario vacío muestra todos los errores y enfoca el primero', async ({ page }) => {
    await addToCart(page, 'villa-rica-lavado');
    await page.goto('checkout.html');
    await page.getByTestId('place-order').click();
    for (const f of ['name', 'phone', 'email', 'district', 'address', 'payment']) {
      await expect(page.getByTestId(`e-${f}`)).not.toBeEmpty();
    }
    await expect(page.getByTestId('f-name')).toBeFocused();
    await expect(page.getByTestId('f-name')).toHaveAttribute('aria-invalid', 'true');
  });

  const celulares = [
    { valor: '812345678', valido: false, caso: 'no empieza con 9' },
    { valor: '98765432', valido: false, caso: '8 dígitos' },
    { valor: '9876543210', valido: false, caso: '10 dígitos' },
    { valor: '987 654 321', valido: true, caso: 'con espacios' },
  ];
  for (const c of celulares) {
    test(`CP-18 celular ${c.caso} → ${c.valido ? 'aceptado' : 'rechazado'}`, async ({ page }) => {
      await addToCart(page, 'villa-rica-lavado');
      await page.goto('checkout.html');
      await fillValid(page);
      await page.getByTestId('f-phone').fill(c.valor);
      await page.getByTestId('place-order').click();
      if (c.valido) await expect(page).toHaveURL(/confirmacion\.html/);
      else await expect(page.getByTestId('e-phone')).not.toBeEmpty();
    });
  }

  test('CP-19 un pedido válido llega a la confirmación con código y total, y vacía el carrito', async ({ page }) => {
    await addToCart(page, 'villa-rica-lavado'); // 35 + 10
    await page.goto('checkout.html');
    await expect(page.getByTestId('checkout-total')).toHaveText('S/ 45.00');
    await fillValid(page);
    await page.getByTestId('place-order').click();
    await expect(page).toHaveURL(/confirmacion\.html/);
    await expect(page.getByTestId('order-code')).toHaveText(/^CAF-[A-Z0-9]{6}$/);
    await expect(page.getByTestId('order-total')).toContainText('S/ 45.00');
    await expect(page.getByTestId('cart-count')).toHaveText('0');
  });

  const pagos = [
    { id: 'pay-yape', texto: /Yapea/ },
    { id: 'pay-plin', texto: /Plin/ },
    { id: 'pay-transfer', texto: /Transfiere/ },
    { id: 'pay-cod', texto: /al recibir/ },
  ];
  for (const p of pagos) {
    test(`CP-20 instrucciones de pago correctas para ${p.id}`, async ({ page }) => {
      await addToCart(page, 'blend-de-la-casa');
      await page.goto('checkout.html');
      await fillValid(page, p.id);
      await page.getByTestId('place-order').click();
      await expect(page.getByTestId('payment-help')).toHaveText(p.texto);
    });
  }
});
