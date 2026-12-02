# Reportes de defectos

Defectos encontrados en una sesión de pruebas exploratorias de la demo (diciembre de 2026), en Chrome con emulación de Pixel 7. Ambos se corrigieron en [GADGLE/cafecity-demo](https://github.com/GADGLE/cafecity-demo) y quedaron cubiertos con pruebas de regresión.

---

## BUG-01 · Con una cantidad inválida, el botón de WhatsApp envía un pedido con otra cantidad

| Campo | Valor |
|---|---|
| Severidad | Media: el cliente puede enviar un pedido distinto al que ve en pantalla |
| Prioridad | Alta |
| Módulo | Ficha de producto |
| Estado | Corregido · prueba de regresión CP-27 |

**Pasos para reproducir**
1. Abrir `producto.html?id=villa-rica-lavado`.
2. Escribir `0` en **Cantidad**.
3. Revisar el precio y pulsar **Pedir por WhatsApp**.

**Resultado esperado:** con una cantidad inválida no se muestra precio y el pedido por WhatsApp no está disponible hasta corregir la cantidad.

**Resultado obtenido:** el precio sigue en "S/ 35.00" y el mensaje de WhatsApp dice "quiero 1 x Villa Rica Lavado", aunque el campo muestra 0.

**Causa:** la función que arma el mensaje reemplazaba cualquier valor inválido por 1 sin avisar.

**Corrección:** la cantidad se valida en un solo lugar (`readQty`). Si no es válida, el precio muestra "—" y el enlace de WhatsApp se desactiva (`aria-disabled="true"`, sin `href`).

---

## BUG-02 · Una cantidad decimal se acepta y se redondea sin avisar

| Campo | Valor |
|---|---|
| Severidad | Baja |
| Prioridad | Media |
| Módulo | Ficha de producto |
| Estado | Corregido · prueba de regresión CP-28 |

**Pasos para reproducir**
1. Abrir la ficha de cualquier café.
2. Escribir `2.5` en **Cantidad** y pulsar **Añadir al carrito**.

**Resultado esperado:** mensaje "Ingresa una cantidad entre 1 y 20" y el carrito no cambia.

**Resultado obtenido:** aparece "Añadido al carrito." y se añaden 2 unidades.

**Causa:** `parseInt("2.5")` devuelve 2, así que la validación de entero siempre pasaba.

**Corrección:** se usa `Number()` con `Number.isInteger()` sobre el texto completo del campo.

---

## Plantilla para nuevos reportes

```markdown
## BUG-XX · Título corto: qué falla y dónde

| Campo | Valor |
|---|---|
| Severidad | Alta / Media / Baja (impacto para el cliente) |
| Prioridad | Alta / Media / Baja (urgencia de corregir) |
| Módulo | |
| Entorno | Navegador, dispositivo, URL |
| Estado | Abierto / En corrección / Corregido / Cerrado |

**Pasos para reproducir**
1.

**Resultado esperado:**

**Resultado obtenido:**

**Evidencia:** captura, video o traza de Playwright
```
