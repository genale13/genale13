# QuickChip

Chip de un toque que prellena el campo «Momento actual» del formulario (solo landing de Ads).

- Props: `icon`, `children` (la situación), `prefilled` (activa el anillo solar dos veces), `onClick`.
- Al tocarlo: prellena `#f-momento`, hace scroll a `#agenda` y, en escritorio, enfoca `#f-nombre`. El consumidor maneja esa lógica en `onClick`.
- Agrúpalos en `.quick-moments` (2×2 desde 520px). Cuatro chips como máximo.
