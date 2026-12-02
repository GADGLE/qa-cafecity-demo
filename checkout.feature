# language: es
Característica: Compra sin registrarse
  Como cliente que no quiere crear una cuenta
  Quiero dejar mis datos de entrega y elegir cómo pagar
  Para recibir mi café en casa

  Escenario: Formulario vacío
    Dado que tengo un café en el carrito
    Y estoy en el checkout
    Cuando confirmo el pedido sin llenar datos
    Entonces veo un mensaje de error en cada campo
    Y el foco va al campo "Nombre completo"

  Esquema del escenario: Validación del celular
    Dado que estoy en el checkout con datos válidos
    Cuando escribo el celular "<celular>" y confirmo
    Entonces el celular es <resultado>

    Ejemplos:
      | celular     | resultado |
      | 812345678   | rechazado |
      | 98765432    | rechazado |
      | 9876543210  | rechazado |
      | 987 654 321 | aceptado  |

  Esquema del escenario: Instrucciones según el método de pago
    Dado que confirmo un pedido válido pagando con "<metodo>"
    Entonces veo un código de pedido "CAF-XXXXXX"
    Y las instrucciones mencionan "<instruccion>"

    Ejemplos:
      | metodo          | instruccion |
      | Yape            | Yapea       |
      | Plin            | Plin        |
      | Transferencia   | Transfiere  |
      | Contra entrega  | al recibir  |
