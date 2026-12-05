# IconChip

Caja de ícono turquesa sólida (v6): el ícono va en `ink` sobre `ukuu-jade` (5.48:1). Es el gesto de marca para «más turquesa» e «íconos más grandes».

- Props: `icon` (uno de `UKUU.iconNames`), `size` (`sm` 44px con ícono de 24 · `md` 52px con ícono de 28, por defecto · `lg` 64px con ícono de 34), `tone` (`jade` por defecto · `solar` · `night`), `title` (solo si va sin texto al lado).
- `solar`: degradé del sol con ícono `ink` y un anillo que irradia muy suave tras 2 s (`.sun-live`). Úsalo una vez por bloque, en el paso que lleva a la reserva.
- `night`: sobre `jade-night` (tinte turquesa con ícono `ukuu-jade`).
- Dentro de `.u-jade` pasa sola a `white` con ícono `brand-petrol`; `solar` no cambia.
- Pasos «Cómo empezar»: `lg`. Listas y tarjetas: `md`. Filas compactas y opciones: `sm`.
- Es decorativa (`aria-hidden`): el texto de al lado da el sentido. Con ratón, el ícono hace un pequeño gesto (`ukuu-nudge`) cuando la tarjeta que lo contiene recibe el cursor.
