# language: es
Característica: Carrito de compras
  Como cliente
  Quiero armar mi pedido y ver el costo de envío
  Para saber cuánto voy a pagar antes de comprar

  Escenario: Añadir un café al carrito
    Dado que estoy en la ficha de "Villa Rica Lavado"
    Cuando elijo 250 g, molienda "filtrado" y cantidad 1
    Y lo añado al carrito
    Entonces el contador del carrito muestra 1
    Y el carrito muestra subtotal "S/ 35.00", envío "S/ 10.00" y total "S/ 45.00"

  Esquema del escenario: Envío gratis desde S/ 100
    Dado que mi carrito tiene un subtotal de <subtotal>
    Entonces el envío es "<envio>"

    Ejemplos:
      | subtotal | envio   |
      | 76.00    | S/ 10.00 |
      | 100.00   | Gratis  |
      | 105.00   | Gratis  |

  Escenario: El mismo café con distinta molienda va en líneas separadas
    Dado que añado "Villa Rica Honey" en grano
    Y añado "Villa Rica Honey" molido para espresso
    Entonces el carrito tiene 2 líneas
