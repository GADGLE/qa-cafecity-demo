# Casos de prueba

Prioridad: **A** crítica, **M** media, **B** baja. Todos están automatizados en Playwright y se ejecutan en escritorio y celular.

| ID | Módulo | Caso | Datos / técnica | Resultado esperado | Prioridad | Archivo |
|---|---|---|---|---|---|---|
| CP-01 | Catálogo | Ver los cafés en inicio | — | Se muestran 4 cafés | A | catalogo.spec.ts |
| CP-02 | Catálogo | Filtrar por tueste | medio, medio-claro, medio-oscuro (partición) | Solo aparecen los cafés de ese tueste | M | catalogo.spec.ts |
| CP-03 | Catálogo | Abrir la ficha desde la tarjeta | Villa Rica Honey | Abre la ficha correcta | A | catalogo.spec.ts |
| CP-04 | Ficha | Café inexistente | `?id=no-existe` | Mensaje "no encontrado" y título acorde | B | catalogo.spec.ts |
| CP-05 | Ficha | Precio según presentación y cantidad | 250 g, 1 kg, cantidad 2 | S/ 35 → S/ 120 → S/ 240 | A | catalogo.spec.ts |
| CP-06 | Carrito | Añadir un café | Lavado 250 g | Contador 1, subtotal 35, envío 10, total 45 | A | carrito.spec.ts |
| CP-07 | Carrito | Mismo café y mismas opciones | 1 + 2 unidades | Una sola línea con 3 | M | carrito.spec.ts |
| CP-08 | Carrito | Mismo café, otra molienda | grano y espresso | Dos líneas | M | carrito.spec.ts |
| CP-09 | Carrito | Envío gratis en el límite | Subtotal S/ 100 (valor límite) | Envío "Gratis", total 100 | A | carrito.spec.ts |
| CP-10 | Carrito | Envío por debajo del límite | Subtotal S/ 76 | Envío S/ 10 | A | carrito.spec.ts |
| CP-11 | Carrito | Cambiar cantidad | 1 → 3 | Subtotal 105 y envío gratis | A | carrito.spec.ts |
| CP-12 | Carrito | Cantidad máxima | 25 (valor límite) | Se ajusta a 20 | M | carrito.spec.ts |
| CP-13 | Carrito | Quitar el último café | — | Carrito vacío y contador 0 | M | carrito.spec.ts |
| CP-14 | Ficha | Cantidad fuera de rango | 0 | Mensaje de error, no se añade | M | carrito.spec.ts |
| CP-15 | Carrito | Persistencia | Recargar la página | El carrito se mantiene | M | carrito.spec.ts |
| CP-16 | Checkout | Checkout sin productos | Carrito vacío | Mensaje y enlace al catálogo | B | checkout.spec.ts |
| CP-17 | Checkout | Formulario vacío | — | 6 errores, foco en el primer campo, `aria-invalid` | A | checkout.spec.ts |
| CP-18 | Checkout | Validación de celular | 812345678, 98765432, 9876543210, "987 654 321" (partición) | Solo el último se acepta | A | checkout.spec.ts |
| CP-19 | Checkout | Pedido válido | Datos válidos, Yape | Confirmación, código CAF-XXXXXX, total 45, carrito vacío | A | checkout.spec.ts |
| CP-20 | Checkout | Instrucciones por método de pago | 4 métodos (tabla de decisión) | Texto correcto para cada método | A | checkout.spec.ts |
| CP-21 | WhatsApp | Mensaje desde la ficha | Natural 1 kg, prensa, 2 unidades | Incluye café, presentación, molienda y S/ 276 | A | whatsapp.spec.ts |
| CP-22 | WhatsApp | Mensaje desde el carrito | 2 líneas | Incluye ambas líneas y total S/ 83 | A | whatsapp.spec.ts |
| CP-23 | WhatsApp | Mensaje de confirmación | Pedido contra entrega | Incluye el código y el distrito | M | whatsapp.spec.ts |
| CP-24 | Accesibilidad | Análisis axe por página | Inicio, ficha, carrito, checkout, segmento, contacto, métricas | 0 violaciones graves o críticas | A | accesibilidad.spec.ts |
| CP-25 | Accesibilidad | Teclado | Primer Tab | Enfoca "Saltar al contenido" | M | accesibilidad.spec.ts |
| CP-26 | Accesibilidad | Etiquetas del formulario | 5 campos | Cada campo tiene etiqueta | A | accesibilidad.spec.ts |
| CP-27 | Regresión | BUG-01 | Cantidad 0 en la ficha | Sin precio ni enlace de WhatsApp hasta corregir | A | regresion.spec.ts |
| CP-28 | Regresión | BUG-02 | Cantidad 2.5 | Se rechaza con mensaje | M | regresion.spec.ts |
| CP-29 | Medición | Todos los enlaces de contacto están medidos | 9 páginas; WhatsApp, correo y teléfono | Cada enlace tiene `data-umami-event` igual a su canal y una ubicación | A | medicion.spec.ts |
| CP-30 | Medición | El mensaje dice desde qué página se escribe | Página de cafeterías | El texto de WhatsApp y el asunto del correo nombran la página | A | medicion.spec.ts |
| CP-31 | Medición | Títulos únicos | 10 páginas | Ningún título se repite | M | medicion.spec.ts |
| CP-32 | Medición | Enlaces internos y anclas | Todos los enlaces internos de 9 páginas | Responden 200 y las anclas existen | A | medicion.spec.ts |
| CP-33 | Formulario | Preguntas obligatorias | Formulario vacío | Errores en tipo de cliente, consumo y nombre; no se prepara la consulta | A | medicion.spec.ts |
| CP-34 | Formulario | Etiqueta de prioridad | Más de 15 kg, de 5 a 15 kg, de 2 a 5 kg (tabla de decisión) | Solo los dos primeros llevan «[Pedido mayorista]»; el asunto incluye la página de origen | A | medicion.spec.ts |
| CP-35 | Formulario | Una sola fuente para las listas | formulario-config.json | Las opciones del formulario son exactamente las del archivo | M | medicion.spec.ts |
| CP-36 | Segmentos | Selector y submenú | Página de oficinas | Un solo `aria-current` y conteos de cafés iguales a la configuración | M | medicion.spec.ts |
| CP-37 | Medición | Panel de métricas y privacidad | 1 clic en WhatsApp y 1 consulta | El panel cuenta 1 clic, 1 consulta y 1 mayorista; no se guardan nombre, correo ni celular | A | medicion.spec.ts |
