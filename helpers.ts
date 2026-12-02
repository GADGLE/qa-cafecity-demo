import { expect, Page } from '@playwright/test';

/** Abre la ficha de un café y lo añade al carrito con las opciones dadas. */
export async function addToCart(
  page: Page,
  id: string,
  opts: { size?: '250' | '1000'; grind?: string; qty?: number } = {},
) {
  await page.goto(`producto.html?id=${id}`);
  await page.getByTestId(opts.size === '1000' ? 'size-1000' : 'size-250').check();
  if (opts.grind) await page.getByTestId('grind').selectOption(opts.grind);
  await page.getByTestId('qty').fill(String(opts.qty ?? 1));
  await page.getByTestId('add-to-cart').click();
  await expect(page.getByTestId('add-status')).toHaveText('Añadido al carrito.');
}

/** Convierte "S/ 45.00" en 45. */
export function money(text: string | null): number {
  return Number((text ?? '').replace(/[^\d.]/g, ''));
}

/** Decodifica el texto que viaja en un enlace de WhatsApp. */
export function whatsappText(href: string | null): string {
  const url = new URL(href ?? '');
  return url.searchParams.get('text') ?? '';
}
