# Fact

Cifra cinética: al entrar en pantalla rueda como un odómetro (2.6 s) y se fija con un rebote. En hover vuelve a rodar (1.55 s, espera 1.8 s).

- Props: `value` (número), `prefix` («+»), `unit` («min», «etapas», «años», «%»), `label`, `icon`, `delay` (115 ms por tarjeta en una fila).
- Las cuatro cifras aprobadas: 30 min (sesión diagnóstica gratuita) · 5 etapas · +14 años · 100 % online. Las sesiones del proceso duran 45 min: no las confundas con la sesión gratuita. No inventes otras.
- El ícono va en una caja `ukuu-jade` sólida de 52px (ícono `ink` de 28px). Con ratón, la tarjeta sube 3px y el ícono hace un gesto.
- Agrúpalas en `.facts__grid`. Con movimiento reducido, se muestra el valor final.
