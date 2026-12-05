"""Preguntas frecuentes de las dos páginas.

Cada pregunta es (pregunta_html, [párrafo_html, ...]). build.py genera con ellas el HTML
(<details>) y, en la página SEO, el bloque FAQPage de los datos estructurados.
Regla: solo cifras con fuente verificada (ver README) y nunca «certificada ICF».
"""

AP = '<span translate="no">ALINEA&nbsp;PRO®</span>'
CH = '<span translate="no">Coaching&nbsp;Hall</span>'

# ---------- Respuestas compartidas ----------
SESION = (
    "¿Qué pasa en la sesión diagnóstica? ¿Tiene costo?",
    ["Es una sesión individual de 30&nbsp;minutos por Google Meet, gratuita y sin compromiso. "
     "Revisamos tu momento profesional, lo que quieres cambiar y si " + AP + " encaja contigo. "
     "Si no es el proceso adecuado para ti, te lo diré."],
)
EVIDENCIA = (
    "¿Funciona el coaching? ¿Qué dice la evidencia?",
    ["Hay evidencia sólida. Un metaanálisis de 37 ensayos aleatorizados (de Haan y Nilsson, 2023) "
     "encontró mejoras en el bienestar, las habilidades y el logro de metas.",
     "En las encuestas globales de la ICF, realizadas con PwC, el 80&nbsp;% de los clientes mejoró su autoestima "
     "y su confianza, y el 96&nbsp;% volvería a hacer coaching (2009). Son promedios: tu resultado depende de tu caso "
     "y de tu compromiso. Por eso la primera sesión sirve para ver si el proceso encaja contigo."],
)
TRABAJO = (
    "¿Tengo que dejar mi trabajo para empezar el proceso?",
    ["No. Puedes hacer el proceso mientras sigues en tu trabajo actual. El objetivo es que decidas con criterio "
     "y a tu ritmo. A veces la conclusión es cambiar de empresa o de profesión; otras, replantear tu rol actual."],
)
EDAD = (
    "¿Es tarde para cambiar de carrera a los 40 o a los 50?",
    ["No hay una edad límite para replantear tu carrera. A los 40 o a los 50 tienes algo que al principio no tenías: "
     "experiencia, criterio y capacidades demostradas. Según la ICF (2023), casi 7 de cada 10 clientes de coaching "
     "tienen entre 35 y 54&nbsp;años. No necesitas empezar de cero: decides cómo usar lo que ya tienes en tu siguiente etapa."],
)
TERAPIA = (
    "¿En qué se diferencia el coaching de la terapia psicológica?",
    ["El coaching trabaja tu presente y tu futuro: objetivos, decisiones y acciones. No trata problemas de salud mental "
     "ni sustituye la atención psicológica, psiquiátrica o médica. Si en la sesión diagnóstica veo que necesitas otro "
     "tipo de apoyo, te lo diré y te recomendaré acudir a un profesional de la salud."],
)
SESIONES = (
    "¿Cuántas sesiones son en total?",
    ["Depende de tu objetivo y de tu punto de partida. Lo acordamos por escrito antes de empezar. Cada sesión de "
     + AP + " dura 45&nbsp;minutos por Google Meet y la frecuencia se adapta a tu agenda."],
)
ONLINE = (
    "¿Cómo funciona el coaching profesional online?",
    ["Las sesiones son individuales, de 45&nbsp;minutos, por videollamada en Google Meet. Solo necesitas una conexión "
     "estable y un espacio tranquilo.",
     "El formato online permite trabajar con la misma profundidad y te ahorra desplazamientos. Entre sesiones avanzas "
     "con ejercicios, un cuaderno de trabajo y tu plan de acción."],
)
NO_SE = (
    "¿Y si todavía no sé qué quiero?",
    ["Es el punto de partida más habitual. La primera etapa de " + AP + " consiste en reconocer dónde estás y qué es "
     "importante para ti ahora. No necesitas llegar con la respuesta: la construimos paso a paso."],
)

# ---------- Página SEO ----------
SEO_TOP = [
    SESION,
    ("¿Cuánto cuesta un proceso de coaching de carrera?",
     ["Es un proceso cerrado, con principio y fin, no una suscripción. La inversión depende del número de sesiones "
      "que necesite tu objetivo. En la sesión gratuita vemos primero si " + AP + " encaja contigo; si es así, te "
      "explico el alcance, los entregables (cuaderno de trabajo, herramientas propias y plan de acción escrito) y el "
      "valor exacto, sin presión para decidir en la llamada."]),
    EVIDENCIA,
    TRABAJO,
    EDAD,
    TERAPIA,
]

SEO_MORE = [
    SESIONES,
    ONLINE,
    ("¿Puedo hacerlo desde cualquier país? ¿Cómo funcionan los horarios?",
     ["Sí. El proceso es 100&nbsp;% online y en español: puedes hacerlo desde España, Latinoamérica, Estados Unidos o "
      "cualquier otro país. El calendario de reserva te muestra los horarios en tu zona horaria."]),
    ("Ya intenté resolverlo por mi cuenta. ¿Qué cambia con un proceso de coaching?",
     ["Pensar a solas suele llevar a repetir los mismos argumentos durante meses. Un proceso acompañado aporta método, "
      "herramientas escritas de autoconocimiento y seguimiento sesión a sesión. Cada encuentro cierra con acuerdos "
      "concretos para convertir la reflexión en pasos medibles."]),
    NO_SE,
    ("¿Cómo sé si debo cambiar de trabajo o de profesión?",
     ["Hay señales que conviene escuchar: sientes que podrías aportar más, algo ya no encaja con quien eres hoy o llevas "
      "tiempo aplazando una decisión. Antes de cambiar, ayuda distinguir si el malestar viene del puesto, de la empresa "
      "o de la profesión. En el proceso lo analizamos con criterios concretos para que decidas con información y no "
      "por cansancio."]),
    ("¿Cómo cambiar de trabajo sin empezar de cero?",
     ["Partiendo de lo que ya tienes. Identificamos tus capacidades, fortalezas y logros, y vemos cómo llevarlos a la "
      "etapa que quieres construir. Así diseñas un cambio realista, por pasos, en lugar de un salto al vacío."]),
    ("Me da miedo cambiar de carrera, ¿es normal? ¿Cómo se trabaja?",
     ["Sí, es normal sentir dudas ante una decisión importante. En el proceso trabajamos para que el miedo no decida "
      "por ti: aclaramos opciones, evaluamos riesgos y avanzamos con pasos que puedes sostener."]),
    ("¿Cómo salir del estancamiento profesional?",
     ["El estancamiento suele aparecer cuando tu trabajo funciona pero ya no te satisface. Primero conviene entender qué "
      "lo provoca y qué quieres en su lugar; después, convertir esa respuesta en decisiones y acciones medibles. Es el "
      "recorrido que hacemos en " + AP + "."]),
    ("¿Qué es la reorientación profesional y en qué se diferencia del coaching de carrera?",
     ["La reorientación profesional es replantear hacia dónde quieres llevar tu carrera, normalmente a partir de la "
      "experiencia que ya tienes. El coaching de carrera es una forma de acompañar ese proceso: no te digo qué camino "
      "elegir; te ayudo a ver tus opciones, decidir y avanzar con un plan."]),
    ("¿Cómo identificar mis fortalezas profesionales?",
     ["Tus fortalezas aparecen en lo que haces bien con naturalidad, en lo que otras personas te reconocen y en los "
      "logros que más valoras. En " + AP + " las identificamos con herramientas propias de autoconocimiento y con el "
      "análisis de tu trayectoria, para usarlas como base de tus decisiones."]),
    ("¿Cómo encontrar mi propósito profesional?",
     ["El propósito profesional rara vez aparece de golpe: se construye al conectar tus valores, tus fortalezas y el "
      "impacto que quieres tener. En el proceso lo trabajamos de forma práctica, para que se traduzca en criterios de "
      "decisión y en pasos concretos."]),
    ("¿Qué formación tiene Beatriz Terán?",
     ["Beatriz Terán es ingeniera de formación y se formó como coach en " + CH + ", un programa acreditado por la "
      "International Coaching Federation (ICF). Lleva más de 14&nbsp;años acompañando procesos de desarrollo en "
      "Colombia y Latinoamérica."]),
]

# ---------- Página Ads ----------
ADS_TOP = [
    SESION,
    ("¿Cuánto cuesta el proceso y por qué vale la pena invertir?",
     ["Es un proceso cerrado, con principio y fin, no una suscripción. La inversión depende del número de sesiones que "
      "necesite tu objetivo. En la sesión gratuita vemos primero si " + AP + " es lo que necesitas; si encaja, te "
      "explico el alcance, los entregables incluidos y el valor exacto, sin presión para decidir en la llamada."]),
    TRABAJO,
    EVIDENCIA,
    TERAPIA,
]

ADS_MORE = [
    SESIONES,
    ("Ya intenté darle vueltas por mi cuenta. ¿Qué cambia con un proceso?",
     ["Pensar a solas suele llevar a repetir los mismos argumentos durante meses. Un proceso acompañado aporta método, "
      "herramientas escritas de autoconocimiento y seguimiento sesión a sesión para convertir la reflexión en pasos "
      "medibles."]),
    ONLINE,
    NO_SE,
    EDAD,
]
