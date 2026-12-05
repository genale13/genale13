# FormProgress

Barra de progreso del formulario (gradiente de meta). Empieza en 14 % y sube con cada campo obligatorio válido.

- Props: `value` (0–100; 14 por defecto), `label`, `status` (si no, se calcula).
- Estados aprobados: «Se completa en 1 min» → «{N} % completado» → «¡Listo para elegir horario! ✓».
- Fila de 15px; el estado en 800, `gold-deep` (`jade-deep` al completar).
- Ponla arriba del formulario, dentro de la caja `#agenda`.
