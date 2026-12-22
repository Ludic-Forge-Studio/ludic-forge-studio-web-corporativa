# Design

## Idea

La página es la mesa. Cada sección es una superficie de verdad: tablero de roble, tapete de color, hueco de carbón. Se pasa de una a otra con uniones de carpintería y las cosas se manejan como en una mesa: se quita la tapa, se desliza la pieza, se abre la mano de cartas.

## Color

Paleta completa y en campos enteros, no en detalles sueltos.

| Token | Valor | Uso |
| --- | --- | --- |
| `--carbon` | #191715 | Noche, cabecera, pie, hueco |
| `--brown` | #302720 | Superficie sobre carbón |
| `--earth` | #69503B | Líneas y texto secundario sobre claro |
| `--wood` | #C5A47D | Texto de apoyo sobre oscuro |
| `--parch` | #E5DED2 | Texto principal sobre oscuro, papel del plano |
| `--forest` | #42664D | Tapete de tablero |
| `--clay` | #963F36 | Tapete de rol y cierre |
| `--steel` | #345B78 | Tapete de wargames |
| `--amber` | #BF8144 | Solo la acción principal |

Superficies: `.on-carbon`, `.on-brown`, `.on-wood` (foto de roble), `.on-felt` (con `--felt`), `.on-plan` (papel de plano con cuadrícula de 10 cm). Cada una fija `--ink`, `--ink-2` y `--line`.

## Tipografía

- Grenze 700 para titulares, en caja baja. Letra cortada, con aire de cartel de taberna, sin gótico. Nunca en mayúsculas.
- Archivo Variable para todo lo demás. Precios y medidas en Archivo ancho (`font-stretch: 112%`), cifras alineadas.
- Escala: h1 hasta 6rem, h2 hasta 4.25rem, h3 1.75rem, texto 1.0625rem.

## Piezas

- Botón: una tapa. Al pasar el ratón se desliza y asoma el tapete.
- Campo de formulario: un hueco, con sombra hacia dentro.
- Opción: una ficha de madera. Elegida, se forra de tapete.
- Unión: cola de milano entre dos superficies. Se encaja al hacer scroll. Solo donde cambia el material.
- Mesa cenital: el mismo dibujo a escala en toda la web, con 1 unidad = 1 cm.
- Hueco de foto: panel con esquinas de encuadre y el encargo escrito. En móvil no pasa de media pantalla.
- Hoja de pruebas: papel pegado con cinta sobre el roble, con un sello por prueba.
- Bloc de puntos: solo en el taller, en blanco hasta que haya opiniones.
- Cierre de página: tapete liso con «Avísame». Con la tienda abierta pasa a «Monta la tuya».

## Movimiento

Cada animación dice algo de la mesa. Se abre, se desliza, se reparte, se despieza. No hay entradas genéricas. Curva `cubic-bezier(.16,1,.3,1)`. Con «reducir movimiento» se ve el estado final y nada se queda fijo.

## No

Pergaminos rotos, espadas, letra gótica, neón, RGB, brillos, rótulo pequeño en mayúsculas sobre cada sección, rejillas de icono con texto.
