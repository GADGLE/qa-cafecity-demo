# QA · Tienda Cafecity (demo)

![Pruebas E2E](https://github.com/GADGLE/qa-cafecity-demo/actions/workflows/e2e.yml/badge.svg)

Proyecto de aseguramiento de la calidad sobre la [demo de la tienda Cafecity](https://gadgle.github.io/cafecity-demo/) ([código](https://github.com/GADGLE/cafecity-demo)): plan de pruebas, casos de prueba, escenarios en Gherkin, reportes de defectos y una suite automatizada con **Playwright + TypeScript** que corre en GitHub Actions.

## Resultados
| | |
|---|---|
| Casos de prueba | 37 (53 ejecuciones por dispositivo, contando los casos con varios datos) |
| Dispositivos | Chrome de escritorio y celular (Pixel 7 emulado) |
| Resultado actual | 105 ejecuciones pasan y 1 se omite a propósito (la prueba de teclado no aplica en celular) |
| Defectos encontrados | 2, en pruebas exploratorias; ambos corregidos y con prueba de regresión |
| Accesibilidad | 0 violaciones graves o críticas de WCAG 2.1 AA (axe-core) en 7 páginas |

## Qué hay aquí
| Archivo | Contenido |
|---|---|
| [plan-de-pruebas.md](plan-de-pruebas.md) | Objetivo, alcance, enfoque, técnicas (valores límite, particiones, tabla de decisión), riesgos y criterios de salida |
| [casos-de-prueba.md](casos-de-prueba.md) | 37 casos con datos, resultado esperado, prioridad y archivo que los automatiza |
| [reportes-de-bugs.md](reportes-de-bugs.md) | Defectos encontrados, con pasos, causa y corrección, y una plantilla |
| `*.feature` | Escenarios en Gherkin (en español) para catálogo, carrito y checkout |
| `*.spec.ts` | Suite automatizada: catálogo, carrito, checkout, WhatsApp, medición y calificación de consultas, accesibilidad y regresión |
| `e2e.yml` | Integración continua: corre la suite en cada cambio y todos los días contra la demo publicada |

## Cómo ejecutarlo
```bash
npm ci
npx playwright install chromium
npx playwright test            # contra la demo publicada
npx playwright show-report     # reporte HTML
```
Para probar una copia local de la tienda: `BASE_URL=http://localhost:4173/ npx playwright test`.

## Decisiones
- **Selectores estables:** la tienda expone atributos `data-testid`, y en lo visible se usan roles y etiquetas accesibles (`getByRole`, `getByLabel`), como recomienda Playwright.
- **Valores límite donde está el riesgo:** el envío gratis empieza en S/ 100 exactos y la cantidad va de 1 a 20.
- **La medición también se prueba:** si alguien agrega un botón de WhatsApp sin evento de analítica, o cambia una opción del formulario sin regenerar `formulario-config.json`, la suite falla (CP-29 y CP-35).
- **Cada defecto deja una prueba:** BUG-01 y BUG-02 tienen sus pruebas en `regresion.spec.ts` para que no vuelvan.

---
Hecho por [Josué Llancari](https://gadgle.github.io/) · [LinkedIn](https://www.linkedin.com/in/josue-llancari-8a0451210)
