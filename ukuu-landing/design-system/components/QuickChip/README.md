# QuickChip

Chip de un toque que prellena el campo «Momento actual» del formulario (solo landing de Ads).

- Props: `icon`, `children` (la situación), `prefilled` (fondo `halo-teal` y un anillo turquesa que late dos veces), `onClick`.
- Al tocarlo: prellena `#f-momento`, hace scroll a `#agenda` y, en escritorio, enfoca `#f-nombre`. El consumidor maneja esa lógica en `onClick`.
- Ícono `jade-deep` de 24px; texto 700 de 16px.
- Agrúpalos en `.quick-moments` (2×2 desde 520px). Cuatro chips como máximo.
