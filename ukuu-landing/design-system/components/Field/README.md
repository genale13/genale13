# Field

Campo de formulario con etiqueta, pista y error. El control es `white` con borde `ink-soft`. Al enfocarlo, el borde pasa a `jade-deep` y aparece el contorno de foco.

- Props: `id` (obligatorio), `label`, `as` (`input` | `select` | `textarea`), `type`, `options`, `hint`, `error`, `required`; el resto (`value`, `onChange`, `placeholder`…) va al control.
- El consumidor valida y pasa `error`. Mensajes aprobados: «Este campo es obligatorio.», «Escribe tu nombre.», «Escribe un email válido, por ejemplo nombre@dominio.com.», «Escribe tu número con prefijo de país, por ejemplo +34 600 000 000.», «Elige una opción.», «Para continuar, acepta la política de privacidad.»
- Pista de WhatsApp: «Con prefijo de país. Solo lo usaré para coordinar tu sesión.»
- Borde del control en `ink-soft` (3:1 o más): elección de este sistema, no de las fuentes.
