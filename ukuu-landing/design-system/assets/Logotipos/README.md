# Logotipos

Las 5 versiones oficiales del manual de marca (págs. 3 y 4), en PNG transparente de 505×234, más la versión web y el favicon.

| Archivo | Versión | Fondo |
| --- | --- | --- |
| `ukuu-logo-color.png` | 1. Color principal | `white` o claro |
| `ukuu-logo-color-296.webp` | 1. Color principal, web (296×137, se muestra a 148 px) | `white` o claro |
| `ukuu-logo-grises.png` | 2. Escala de grises | Impresión en blanco y negro |
| `ukuu-logo-contorno.png` | 3. Contorno | Grabado o sello |
| `ukuu-logo-negativo-blanco.png` | 4. Negativo oficial: blanco | Solo sobre `ukuu-sun` (#EA7926) |
| `ukuu-logo-positivo-petroleo.png` | 5. Positivo oficial: `brand-petrol` | Solo sobre `ukuu-jade` (#3FB296) |
| `ukuu-logo-positivo-petroleo-296.webp` | 5. Positivo oficial, web (296×137, 11,6 KB). Desde v6 | Solo sobre `ukuu-jade` |
| `ukuu-favicon-64.png` | Favicon (64×64) | Pestaña del navegador |

- No hay versión para fondo oscuro: no pongas el logo directamente sobre `jade-night`. Desde v6, para firmar una superficie oscura, pon el positivo petróleo dentro de una caja `ukuu-jade` (`<Logo boxed>`, 112 px): el logo sigue sobre turquesa.
- Tamaño: 148 px en la cabecera de escritorio; mínimo 82 px en digital y 2,9 × 1,4 cm impreso.
- Área de respeto: 14 px de aire vertical en la cabecera (10 px en móvil compacto).
- Usos prohibidos (manual, págs. 8–10): no distorsionar, no cambiar la fuente, no alterar los colores, no apilar el texto sobre el símbolo.
- En código usa el componente `Logo`: `variant="color"` (por defecto) o `variant="petrol"`, con `boxed` para la caja.
