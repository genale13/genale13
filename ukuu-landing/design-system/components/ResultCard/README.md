# ResultCard

Tarjeta oscura de resultado (`jade-night-2`): ícono animado, número, barra solar, título, frase y un panel «Cómo lo trabajamos».

- Props: `num` («01»…«05»), `icon` (`rays` Confianza · `needle` Dirección · `arrow-up` Decisión · `spark` Acción · `rings` Coherencia), `title`, `text`, `detail`, `detailTitle`, `defaultOpen`.
- Ícono de resultado de 36px en una caja de 52px con borde turquesa. Título a escala `h3` (20–24px).
- En hover el ícono hace su coreografía y la barra se extiende al 100 %.
- Tras 2 s, los rayos de `rays` (Confianza) brillan muy suave (`.sun-live`).
- Agrúpalas en `.grid--five` sobre `jade-night`. Usa los cinco resultados aprobados, en orden.
