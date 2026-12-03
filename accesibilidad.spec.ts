import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { addToCart } from './helpers';

const paginas = [
  { nombre: 'inicio', url: './' },
  { nombre: 'ficha de producto', url: 'producto.html?id=villa-rica-lavado' },
  { nombre: 'carrito', url: 'carrito.html', conProducto: true },
  { nombre: 'checkout', url: 'checkout.html', conProducto: true },
  { nombre: 'página de segmento', url: 'cafeterias.html' },
  { nombre: 'contacto', url: 'contacto.html' },
  { nombre: 'panel de métricas', url: 'metricas.html' },
];

test.describe('Accesibilidad (WCAG 2.1 AA con axe-core)', () => {
  for (const p of paginas) {
    test(`CP-24 ${p.nombre} sin violaciones graves o críticas`, async ({ page }) => {
      if (p.conProducto) await addToCart(page, 'villa-rica-lavado');
      await page.goto(p.url);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const graves = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      expect(graves.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
    });
  }

  test('CP-25 el primer Tab enfoca el enlace "Saltar al contenido"', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Solo aplica con teclado');
    await page.goto('./');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Saltar al contenido' })).toBeFocused();
  });

  test('CP-26 todos los campos del checkout tienen etiqueta', async ({ page }) => {
    await addToCart(page, 'villa-rica-lavado');
    await page.goto('checkout.html');
    for (const label of ['Nombre completo', 'Celular (WhatsApp)', 'Correo (para tu boleta)', 'Distrito', 'Dirección de entrega']) {
      await expect(page.getByLabel(label)).toBeVisible();
    }
  });
});
