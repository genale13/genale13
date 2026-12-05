# Button

Botón de acción. **Primary** (`grad-solar`, texto `ink`) es la conversión: uno por vista o bloque.

- Props: `variant` (`primary` | `jade` | `ghost`), `shine` (brillo cada 6 s), `icon` (`cal-spark` en todo CTA de reserva), `href` (renderiza `<a>`), `children` (el texto, con «→» cuando lleva a la agenda).
- `jade`: acción secundaria fuerte sobre claro (`jade-deep`, texto `white`). `ghost`: alternativa sin peso («Haz el autodiagnóstico · 30 s», «Escríbeme por WhatsApp»).
- Nunca texto blanco sobre `grad-solar`. Pon `Guarantees` debajo del CTA principal.
- Copy aprobado: «Agenda tu sesión diagnóstica →», «Agenda tu sesión gratuita →», «Elegir día y hora →», «Continuar y elegir horario →». Cabecera: «Agenda tu sesión».
- Alto mínimo 48px y radio `radius-pill`: valores de este sistema, no documentados en las fuentes.
