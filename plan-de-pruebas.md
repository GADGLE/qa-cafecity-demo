# Plan de pruebas · Tienda Cafecity (demo)

| | |
|---|---|
| **Producto** | [Cafecity demo](https://gadgle.github.io/cafecity-demo/), tienda online de café de especialidad |
| **Versión** | Rama `main` de [GADGLE/cafecity-demo](https://github.com/GADGLE/cafecity-demo) |
| **Responsable** | Josué Llancari |
| **Fecha** | Diciembre de 2026 |

## 1. Objetivo
Verificar que un cliente pueda elegir un café, armar su carrito, pedir sin registrarse o por WhatsApp, y recibir instrucciones de pago correctas, en escritorio y en celular.

## 2. Alcance
**Dentro del alcance**
- Catálogo y filtro por tueste.
- Ficha de producto: presentación, molienda, cantidad y precio.
- Carrito: sumar, separar líneas, cambiar cantidades, quitar, persistencia y costo de envío.
- Checkout como invitado: validaciones, confirmación y código de pedido.
- Mensajes de pedido por WhatsApp.
- Páginas por segmento, formulario de cotización calificado (preguntas obligatorias y etiqueta de prioridad) y medición de cada enlace de contacto.
- Títulos únicos y enlaces internos sin romper.
- Accesibilidad básica (WCAG 2.1 AA con axe-core y teclado).

**Fuera del alcance**
- Cobros reales, pasarelas de pago y backend: la demo no los tiene.
- Rendimiento y seguridad.
- Navegadores distintos de Chromium: quedan como mejora futura.

## 3. Enfoque
| Tipo | Cómo | Herramienta |
|---|---|---|
| Funcional automatizada (E2E) | Casos derivados de los requisitos, con particiones de equivalencia y valores límite | Playwright + TypeScript |
| Exploratoria | Sesiones de 30 minutos buscando datos inválidos, casos borde y problemas de diseño en celular | Manual, con notas |
| Accesibilidad | Análisis automático por página y prueba de teclado | axe-core + Playwright |
| Regresión | Cada defecto corregido recibe una prueba automatizada | Playwright |

Técnicas usadas:
- **Valores límite:** envío gratis desde S/ 100 (99 vs. 100), cantidad de 1 a 20 (0, 1, 20, 25).
- **Particiones de equivalencia:** celular válido o inválido (no empieza con 9, 8 dígitos, 10 dígitos, con espacios).
- **Tabla de decisión:** las instrucciones dependen del método de pago (Yape, Plin, transferencia, contra entrega).

## 4. Entorno
- Escritorio: Chrome de escritorio (1280×720).
- Celular: emulación de Pixel 7.
- Integración continua: GitHub Actions en cada cambio y todos los días contra la demo publicada.

## 5. Criterios de entrada y salida
- **Entrada:** la demo está publicada y responde.
- **Salida:** el 100 % de los casos críticos pasan, no quedan defectos de severidad alta abiertos y no hay violaciones de accesibilidad graves o críticas.

## 6. Riesgos
| Riesgo | Mitigación |
|---|---|
| Cálculo de envío o totales incorrecto | Pruebas de valores límite (CP-09, CP-10, CP-11) |
| Pedido por WhatsApp con datos distintos a lo elegido | CP-21 a CP-23 y CP-27 |
| Formulario que acepta datos inválidos | CP-17, CP-18, CP-28 |
| Barreras para personas con discapacidad | CP-24 a CP-26 |

## 7. Entregables
- [Casos de prueba](casos-de-prueba.md)
- [Reportes de defectos](reportes-de-bugs.md)
- Escenarios en Gherkin: [catalogo.feature](catalogo.feature), [carrito.feature](carrito.feature), [checkout.feature](checkout.feature)
- Suite automatizada (`*.spec.ts`) y reporte HTML de Playwright como artefacto de cada ejecución en GitHub Actions.
