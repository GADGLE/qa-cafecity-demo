# language: es
Característica: Catálogo de cafés
  Como cliente que busca café de especialidad
  Quiero ver los cafés disponibles y filtrarlos por tueste
  Para elegir el que se ajusta a mi gusto

  Escenario: Ver todos los cafés
    Dado que estoy en la página de inicio
    Entonces veo 4 cafés en el catálogo

  Esquema del escenario: Filtrar por tueste
    Dado que estoy en la página de inicio
    Cuando filtro por tueste "<tueste>"
    Entonces solo veo los cafés "<cafes>"

    Ejemplos:
      | tueste       | cafes                                  |
      | medio        | Villa Rica Lavado, Villa Rica Natural  |
      | medio-claro  | Villa Rica Honey                       |
      | medio-oscuro | Blend de la casa                       |

  Escenario: Café inexistente
    Cuando abro la ficha del café "no-existe"
    Entonces veo el mensaje "Este café no existe"
