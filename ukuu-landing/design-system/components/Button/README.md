# Button

Botón de acción. **Primary** (`grad-solar`, texto `ink`) es la conversión: uno por vista o bloque.

- Props: `variant` (`primary` | `jade` | `ghost`), `shine` (brillo cada 6 s), `icon` (`cal-spark` en todo CTA de reserva), `href` (renderiza `<a>`), `children` (el texto, con «→» cuando lleva a la agenda).
- `jade`: acción secundaria fuerte sobre claro (`jade-deep`, texto `white`). `ghost`: alternativa sin peso («Haz el autodiagnóstico · 30 s», «Escríbeme por WhatsApp»).
- Nunca texto blanco sobre `grad-solar`. Pon `Guarantees` debajo del CTA principal.
- Copy aprobado: «Agenda tu sesión diagnóstica →», «Agenda tu sesión gratuita →», «Elegir día y hora →», «Continuar y elegir horario →». Cabecera: «Agenda tu sesión».
- Texto 800 de 16px; ícono de 22px. `ghost` con borde de 2px (`ink` sobre `.u-jade`).
- «Radiación UKUU»: al pulsar (clic, toque, Intro o Espacio) salen dos anillos y un brillo desde el punto de contacto; si el ratón se queda 0,65 s encima, un aura late alrededor. Lo hace `bindRadiation()` (se activa sola). Con ratón, el botón sube 2px; al pulsar, baja a `scale(.97)`.
- Alto mínimo 48px y radio `radius-pill`: valores de este sistema, no documentados en las fuentes.
