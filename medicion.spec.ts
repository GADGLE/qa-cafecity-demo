import { test, expect, Page } from '@playwright/test';
import { whatsappText } from './helpers';

// Páginas públicas de la tienda. La ficha se prueba con un café concreto.
const PAGINAS = [
  './', 'hogar.html', 'cafeterias.html', 'oficinas.html', 'contacto.html',
  'producto.html?id=villa-rica-honey', 'carrito.html', 'checkout.html', 'privacidad.html',
];
const CONTACTO = 'a[href^="https://wa.me/"], a[href^="mailto:"], a[href^="tel:"]';
const CANAL: Record<string, string> = { 'https:': 'whatsapp', 'mailto:': 'correo', 'tel:': 'telefono' };

async function enlacesDeContacto(page: Page) {
  return page.locator(CONTACTO).evaluateAll((els) =>
    els.map((a) => ({
      href: a.getAttribute('href') ?? '',
      evento: a.getAttribute('data-umami-event'),
      ubicacion: a.getAttribute('data-umami-event-ubicacion'),
    })),
  );
}

async function llenarLead(page: Page, volumen: string) {
  await page.getByTestId('lead-nombre').fill('Ana Torres');
  await page.getByTestId('lead-correo').fill('ana@example.com');
  await page.getByTestId('lead-celular').fill('912345678');
  await page.getByTestId('lead-tipo_cliente').selectOption('Cafetería');
  await page.getByTestId('lead-volumen').selectOption(volumen);
  await page.getByTestId('lead-submit').click();
}

test.describe('Medición y calificación de consultas', () => {
  test('CP-29 cada enlace de WhatsApp, correo y teléfono está medido con canal y ubicación', async ({ page }) => {
    for (const url of PAGINAS) {
      await page.goto(url);
      const enlaces = await enlacesDeContacto(page);
      expect(enlaces.length, `${url} no tiene enlaces de contacto`).toBeGreaterThan(0);
      for (const e of enlaces) {
        const esperado = CANAL[new URL(e.href).protocol];
        expect(e.evento, `${url}: ${e.href}`).toBe(esperado);
        expect(e.ubicacion, `${url}: ${e.href} sin ubicación`).toBeTruthy();
      }
    }
  });

  test('CP-30 los mensajes de WhatsApp y los asuntos de correo dicen desde qué página se escribe', async ({ page }) => {
    await page.goto('cafeterias.html');
    const enlaces = await enlacesDeContacto(page);
    const wa = enlaces.filter((e) => e.href.startsWith('https://wa.me/'));
    const mail = enlaces.filter((e) => e.href.startsWith('mailto:'));
    expect(wa.length).toBeGreaterThan(0);
    expect(mail.length).toBeGreaterThan(0);
    for (const e of wa) expect(whatsappText(e.href)).toContain('Café para cafeterías y restaurantes');
    for (const e of mail) {
      const asunto = new URLSearchParams(e.href.split('?')[1] ?? '').get('subject') ?? '';
      expect(asunto).toContain('Café para cafeterías y restaurantes');
    }
  });

  test('CP-31 cada página tiene un título propio', async ({ page }) => {
    const titulos = new Map<string, string>();
    for (const url of [...PAGINAS, 'metricas.html']) {
      await page.goto(url);
      const t = await page.title();
      expect(titulos.has(t), `«${t}» repetido en ${url} y ${titulos.get(t)}`).toBe(false);
      titulos.set(t, url);
    }
  });

  test('CP-32 los enlaces internos y las anclas existen', async ({ page, request }) => {
    const revisados = new Set<string>();
    for (const url of PAGINAS) {
      await page.goto(url);
      const hrefs = await page.locator('a[href]').evaluateAll((els) => els.map((a) => (a as HTMLAnchorElement).href));
      for (const href of hrefs) {
        const u = new URL(href);
        if (u.origin !== new URL(page.url()).origin || revisados.has(href)) continue;
        revisados.add(href);
        const res = await request.get(u.origin + u.pathname + u.search);
        expect(res.status(), href).toBe(200);
        if (u.hash.length > 1 && u.pathname === new URL(page.url()).pathname) {
          await expect(page.locator(u.hash), `ancla ${href}`).toHaveCount(1);
        }
      }
    }
  });

  test('CP-33 el formulario exige las dos preguntas obligatorias', async ({ page }) => {
    await page.goto('contacto.html');
    await page.getByTestId('lead-submit').click();
    await expect(page.getByTestId('e-lead-tipo_cliente')).not.toBeEmpty();
    await expect(page.getByTestId('e-lead-volumen')).not.toBeEmpty();
    await expect(page.getByTestId('e-lead-nombre')).not.toBeEmpty();
    await expect(page.getByTestId('lead-result')).toBeHidden();
  });

  for (const caso of [
    { volumen: 'Más de 15 kg al mes', prioridad: true },
    { volumen: 'De 5 a 15 kg al mes', prioridad: true },
    { volumen: 'De 2 a 5 kg al mes', prioridad: false },
  ]) {
    test(`CP-34 «${caso.volumen}» ${caso.prioridad ? 'lleva' : 'no lleva'} la etiqueta de prioridad`, async ({ page }) => {
      await page.goto('contacto.html?desde=Café%20para%20oficinas%20y%20empresas#volumen');
      await expect(page.getByTestId('lead-origen')).toHaveText('Café para oficinas y empresas');
      await llenarLead(page, caso.volumen);
      const asunto = page.getByTestId('lead-subject');
      await expect(asunto).toContainText('Consulta desde la web: Café para oficinas y empresas');
      if (caso.prioridad) await expect(asunto).toHaveText(/^\[Pedido mayorista\] /);
      else await expect(asunto).not.toContainText('[Pedido mayorista]');
      const wa = whatsappText(await page.getByTestId('lead-whatsapp').getAttribute('href'));
      expect(wa).toContain(`Consumo o cantidad aproximada: ${caso.volumen}`);
    });
  }

  test('CP-35 las opciones del formulario son las de formulario-config.json', async ({ page, request }) => {
    const cfg = await (await request.get('formulario-config.json')).json();
    await page.goto('contacto.html');
    for (const [clave, campo] of Object.entries<{ opciones: string[] }>(cfg.calificacion)) {
      const opciones = await page.getByTestId(`lead-${clave}`).locator('option').evaluateAll((os) =>
        os.map((o) => (o as HTMLOptionElement).value).filter(Boolean),
      );
      expect(opciones, clave).toEqual(campo.opciones);
    }
    for (const p of cfg.prioritarios) expect(cfg.calificacion.volumen.opciones).toContain(p);
  });

  test('CP-36 el selector de segmentos marca la página actual y el submenú cuenta los cafés', async ({ page }) => {
    const cfg = await (await page.request.get('formulario-config.json')).json();
    await page.goto('oficinas.html');
    const actual = page.getByTestId('seg-selector').locator('[aria-current="page"]');
    await expect(actual).toHaveCount(1);
    await expect(actual).toContainText('Oficinas y empresas');
    const conteos = await page.getByTestId('seg-count').allTextContents();
    expect(conteos.map((t) => parseInt(t, 10))).toEqual(cfg.segmentos.map((s: { cafes: number }) => s.cafes));
  });

  test('CP-37 el panel cuenta visitas, clics y consultas sin guardar datos personales', async ({ page }) => {
    await page.goto('producto.html?id=villa-rica-honey');
    await page.getByTestId('whatsapp-product').evaluate((a) => a.addEventListener('click', (e) => e.preventDefault()));
    await page.getByTestId('whatsapp-product').click();
    await page.goto('contacto.html');
    await llenarLead(page, 'Más de 15 kg al mes');
    await page.goto('metricas.html');
    await expect(page.getByTestId('m-clics')).toHaveText('1');
    await expect(page.getByTestId('m-solicitudes')).toHaveText('1');
    await expect(page.getByTestId('m-mayoristas')).toHaveText('1');
    const guardado = await page.evaluate(() => localStorage.getItem('cafecity-solicitudes') ?? '');
    expect(guardado).not.toContain('Ana Torres');
    expect(guardado).not.toContain('ana@example.com');
    expect(guardado).not.toContain('912345678');
  });
});
