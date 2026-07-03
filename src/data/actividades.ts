import type { Actividad, Dimension, DimensionInfo, PlataformaInfo, Ruta, RutaInfo } from '../types';

// Logos de plataformas (imágenes locales importadas con ES Modules).
import claudeLogo from '../assets/images/claude.svg';
import chatgptLogo from '../assets/images/chatgpt.svg';
import geminiLogo from '../assets/images/gemini.svg';
import perplexityLogo from '../assets/images/perplexity.svg';
import sunoLogo from '../assets/images/suno.svg';
import canvaLogo from '../assets/images/canva.svg';
import fireflyLogo from '../assets/images/firefly.svg';
import notebooklmLogo from '../assets/images/notebooklm.svg';
import googledocsLogo from '../assets/images/googledocs.svg';
import elevenlabsLogo from '../assets/images/elevenlabs.svg';
import capcutLogo from '../assets/images/capcut.svg';
import makeLogo from '../assets/images/make.svg';
import googleformsLogo from '../assets/images/googleforms.svg';
import pasoPromptImg from '../assets/images/paso-prompt-espontaneo.svg';
import tablaComparativaImg from '../assets/images/tabla-comparativa.svg';
import sunoCrearImg from '../assets/images/suno-crear.svg';
import notebooklmAudioImg from '../assets/images/notebooklm-audio.svg';
import paraTiFeedImg from '../assets/images/para-ti-feed.svg';
import chatMejoraImg from '../assets/images/chat-mejora.svg';
import respuestaIaImg from '../assets/images/respuesta-ia.svg';
import imagenGeneradaImg from '../assets/images/imagen-generada.svg';
import notasPodcastImg from '../assets/images/notas-podcast.svg';
import geminiAnalisisImg from '../assets/images/gemini-analisis.svg';

// ---------------------------------------------------------------------------
// PLATAFORMAS (nombre + color + logo), referenciadas por clave desde cada actividad.
// ---------------------------------------------------------------------------
export const PLATAFORMAS: Record<string, PlataformaInfo> = {
  claude: { nombre: 'Claude', color: '#D97757', logo: claudeLogo, url: 'https://claude.ai' },
  chatgpt: { nombre: 'ChatGPT', color: '#10A37F', logo: chatgptLogo, url: 'https://chatgpt.com' },
  gemini: { nombre: 'Gemini', color: '#4285F4', logo: geminiLogo, url: 'https://gemini.google.com' },
  perplexity: { nombre: 'Perplexity', color: '#20808D', logo: perplexityLogo, url: 'https://www.perplexity.ai' },
  suno: { nombre: 'Suno', color: '#0B0B0B', logo: sunoLogo, url: 'https://suno.com' },
  canva: { nombre: 'Canva', color: '#7D2AE8', logo: canvaLogo, url: 'https://www.canva.com' },
  firefly: { nombre: 'Firefly', color: '#FF5A57', logo: fireflyLogo, url: 'https://firefly.adobe.com' },
  notebooklm: { nombre: 'NotebookLM', color: '#1A73E8', logo: notebooklmLogo, url: 'https://notebooklm.google.com' },
  googledocs: { nombre: 'Google Docs', color: '#1A73E8', logo: googledocsLogo, url: 'https://docs.google.com' },
  elevenlabs: { nombre: 'ElevenLabs', color: '#0B0B0B', logo: elevenlabsLogo, url: 'https://elevenlabs.io' },
  capcut: { nombre: 'CapCut', color: '#111114', logo: capcutLogo, url: 'https://www.capcut.com' },
  make: { nombre: 'Make', color: '#6D00CC', logo: makeLogo, url: 'https://www.make.com' },
  googleforms: { nombre: 'Google Forms', color: '#7248B9', logo: googleformsLogo, url: 'https://forms.google.com' },
};

// ---------------------------------------------------------------------------
// RUTAS del módulo. Fase 1: solo "explorador" está disponible.
// ---------------------------------------------------------------------------
export const RUTAS: RutaInfo[] = [
  {
    id: 'explorador',
    nombre: 'Explorador',
    emoji: '🧭',
    descripcion: 'Descubre cómo la IA te lee, decide, crea y te acompaña.',
    disponible: true,
  },
  {
    id: 'creador',
    nombre: 'Creador',
    emoji: '🎨',
    descripcion: 'Produce con criterio: toma decisiones propias y crea outputs que puedes usar o publicar.',
    disponible: true,
  },
  {
    id: 'innovador',
    nombre: 'Innovador',
    emoji: '🚀',
    descripcion: 'Transforma tu entorno: propon soluciones reales, lidera y automatiza con impacto.',
    disponible: true,
  },
];

// ---------------------------------------------------------------------------
// DIMENSIONES pedagógicas (label + color de acento), compartidas entre rutas.
// ---------------------------------------------------------------------------
export const DIMENSIONES: Record<Dimension, DimensionInfo> = {
  lenguaje: { label: 'IA y lenguaje', color: '#7C3AED' },
  decisiones: { label: 'IA y decisiones', color: '#0D9488' },
  creacion: { label: 'IA y creación', color: '#F59E0B' },
  trabajo: { label: 'IA y trabajo', color: '#DB2777' },
  sociedad: { label: 'IA y sociedad', color: '#2563EB' },
};

// ---------------------------------------------------------------------------
// ACTIVIDADES. Fase 1 = solo ruta "explorador".
// Para agregar Creador/Innovador basta con añadir objetos aquí con su ruta.
// ---------------------------------------------------------------------------
export const actividades: Actividad[] = [
  {
    id: 'A1',
    ruta: 'explorador',
    dimension: 'lenguaje',
    titulo: 'Prompt Battle',
    emoji: '⚔️',
    tiempoEstimado: '50–60 min',
    herramientas: ['Claude o ChatGPT (free)'],
    plataformas: ['claude', 'chatgpt'],
    objetivo: 'Iterar un prompt sobre algo real hasta lograr un resultado útil.',
    detonante:
      'La IA no lee tu mente. Lee exactamente lo que le escribes. Hoy vas a descubrir eso con algo que tú necesitas, no con un ejemplo inventado.',
    pasos: [
      'Elige una situación real (explicar un tema que no entiendes, escribir un mensaje difícil, desarrollar una idea, prepararte para un examen).',
      'Ronda 1: escribe el prompt espontáneo, tal como lo pensarías. Guarda la respuesta.',
      'Ronda 2: agrega contexto (quién eres, para qué lo necesitas, qué ya sabes, formato deseado). Compara con la Ronda 1.',
      'Ronda 3: pide a la IA que critique su propia respuesta y la mejore. Esta es tu versión final.',
      'Reflexiona (este es tu mini-producto): ¿qué cambió entre el Prompt 1 y el 3?, ¿qué tuviste que explicarle a la IA?, ¿lo seguirás usando?',
    ],
    imagenesPasos: { 1: pasoPromptImg, 3: chatMejoraImg },
    miniProducto: 'Documento con los 3 prompts, sus respuestas y la reflexión.',
    ejemploPrompt: {
      titulo: 'Prompt de ejemplo (Ronda 2, con contexto)',
      texto:
        'Eres un tutor de biología. Soy estudiante de 10° y no entiendo la fotosíntesis. Explícamela con una analogía de la vida diaria, en 5 pasos cortos, y al final hazme una pregunta para comprobar si entendí.',
    },
    checklist: [
      'Hice las 3 rondas con la misma situación real.',
      'El Prompt 3 es notablemente diferente al Prompt 1.',
      'Respondí la reflexión con honestidad.',
      'El resultado me sirve de verdad.',
    ],
    planB:
      'Sin internet: escribe los 3 prompts a mano e imagina la respuesta esperada de cada uno. Pruébalos después cuando tengas conexión y compara con lo que imaginaste.',
  },
  {
    id: 'B1',
    ruta: 'explorador',
    dimension: 'decisiones',
    titulo: 'Tres IAs, una pregunta',
    emoji: '🔀',
    tiempoEstimado: '55–65 min',
    herramientas: ['ChatGPT, Gemini y Perplexity (free)'],
    plataformas: ['chatgpt', 'gemini', 'perplexity'],
    objetivo:
      'Comparar cómo distintas IAs responden la misma pregunta y construir una respuesta propia informada.',
    detonante:
      'Distintas IAs fueron entrenadas distinto. Hoy vas a comparar tres en la misma pregunta y decidir tú cuál tiene más razón.',
    pasos: [
      'Elige una pregunta que te importe, con respuesta no obvia.',
      'Pregunta exactamente lo mismo a las tres IAs. Guarda las tres respuestas.',
      'Llena una tabla comparativa con 5 criterios: ¿cita fuentes?, ¿da postura o es neutral?, ¿algo parece incorrecto?, ¿qué enfoque usa?, ¿cuánto confiarías en ella (1-5)?',
      'Construye tu propia respuesta combinando lo mejor de las tres, con tus palabras (mínimo 5 líneas, no copiada).',
      'Completa: "Después de comparar las tres IAs, ahora uso la IA así: ___".',
    ],
    imagenesPasos: { 1: respuestaIaImg, 2: tablaComparativaImg },
    miniProducto: 'Tabla comparativa + respuesta propia sintetizada + frase de conclusión.',
    ejemploPrompt: {
      titulo: 'Pregunta de ejemplo (la misma para las 3 IAs)',
      texto:
        '¿Conviene más estudiar de noche o de día para un examen importante? Dame una postura clara, con evidencia, y una recomendación práctica para un estudiante de colegio.',
    },
    checklist: [
      'Usé la misma pregunta en las tres IAs.',
      'Llené toda la tabla con observaciones propias.',
      'Mi respuesta es mía, no copiada.',
      'Puedo explicar en qué difirieron las tres.',
    ],
    planB:
      'Sin internet: compara la misma pregunta en 3 fuentes offline (libros, apuntes, personas) usando la misma tabla comparativa.',
  },
  {
    id: 'C1',
    ruta: 'explorador',
    dimension: 'creacion',
    titulo: 'Una canción sobre mi mundo',
    emoji: '🎵',
    tiempoEstimado: '45–55 min',
    herramientas: ['Suno + Canva AI o Adobe Firefly (free)'],
    plataformas: ['suno', 'canva', 'firefly'],
    objetivo:
      'Usar IA generativa de audio e imagen sobre algo personal y articular qué capturó la IA y qué no.',
    detonante:
      'La IA puede generar una canción en 10 segundos. Pero no sabe qué significa algo para ti. Hoy vas a dirigirla para que hable de tu mundo.',
    pasos: [
      'Elige un tema concreto y personal (tu barrio, una emoción de este año, un lugar, una persona).',
      'Genera 3 versiones en Suno cambiando el estilo musical (ej: trap, cumbia, folk). Suno free no permite descarga — guarda las URLs.',
      'Elige la mejor versión y genera una imagen que la acompañe en Canva AI o Firefly.',
      'Responde: ¿qué capturó la IA que te sorprendió?, ¿qué no pudo capturar?, ¿qué cambiarías?',
    ],
    imagenesPasos: { 1: sunoCrearImg, 2: imagenGeneradaImg },
    miniProducto: 'URL de la canción + imagen descargada + reflexión de 3 preguntas.',
    ejemploPrompt: {
      titulo: 'Prompt de ejemplo para Suno',
      texto:
        'Una cumbia alegre sobre mi barrio, con acordeón y coros. Que hable de las tardes jugando en la calle y el olor del almuerzo. Tono nostálgico pero feliz.',
    },
    checklist: [
      'Elegí un tema concreto y personal.',
      'Generé al menos 3 versiones con estilos distintos.',
      'La imagen conecta con la canción.',
      'Respondí la reflexión con honestidad.',
    ],
    planB:
      'Sin internet: escribe la letra que le hubieras pedido a Suno y describe la imagen imaginada. Prodúcelas después cuando tengas conexión.',
  },
  {
    id: 'D1',
    ruta: 'explorador',
    dimension: 'trabajo',
    titulo: 'El podcast que no grabé',
    emoji: '🎙️',
    tiempoEstimado: '55–70 min',
    herramientas: ['NotebookLM (free)'],
    plataformas: ['notebooklm'],
    objetivo:
      'Convertir contenido sobre una profesión de interés en un podcast generado por IA y re-evaluar su percepción de esa profesión.',
    detonante:
      'Hay profesiones cambiando tan rápido por la IA que lo aprendido hace 2 años ya no aplica. Hoy investigas una que te interesa — pero generando tu propio podcast.',
    pasos: [
      'Elige una profesión que te llame la atención.',
      'Busca 2–3 fuentes (artículo, video de YouTube, PDF) sobre cómo la IA está cambiando esa profesión.',
      'Crea un notebook en NotebookLM, sube las fuentes y genera el Audio Overview.',
      'Escucha y anota: 2 cosas que destacó, 1 que omitió y 1 dato sorprendente.',
      'Usa el chat del notebook para preguntar algo específico sobre la profesión.',
      'Responde: ¿qué pensabas antes?, ¿cambió algo?, ¿seguirías considerándola para tu futuro?',
    ],
    imagenesPasos: { 2: notebooklmAudioImg, 3: notasPodcastImg },
    miniProducto: 'Notebook guardado + resumen de 4 puntos + reflexión de 3 preguntas.',
    ejemploPrompt: {
      titulo: 'Pregunta de ejemplo (chat del notebook)',
      texto:
        'Según mis fuentes, ¿qué habilidades tendré que aprender para esta profesión que hace 5 años no eran necesarias por la IA? Resúmelo en 3 puntos.',
    },
    checklist: [
      'Subí al menos 2 fuentes reales.',
      'Generé y escuché el Audio Overview completo.',
      'Tomé notas mientras escuchaba.',
      'Respondí la reflexión con honestidad.',
    ],
    planB:
      'Sin internet: investiga la profesión con recursos offline y escribe el guión del podcast imaginado que generarías después.',
  },
  {
    id: 'E1',
    ruta: 'explorador',
    dimension: 'sociedad',
    titulo: 'Mi algoritmo me delata',
    emoji: '📱',
    tiempoEstimado: '30–40 min',
    herramientas: ['Gemini (free)'],
    plataformas: ['gemini'],
    objetivo:
      'Analizar el perfil que los algoritmos han construido del estudiante y reflexionar sobre su uso.',
    detonante:
      'Hay alguien que te conoce mejor que tus amigos: sabe qué ves a las 11pm, qué música pones triste. No es una persona. Es un algoritmo.',
    pasos: [
      'Registra en 10 min lo que aparece en "Para ti" o recomendaciones de tus plataformas (mínimo 6 observaciones: plataforma, qué apareció, si lo buscaste o apareció solo).',
      'Pega tus observaciones en Gemini (sin datos sensibles como tu dirección o contraseñas) con este prompt: "Estas son las recomendaciones que recibí: [pega]. Analiza qué patrón detectas, qué perfil inferiría un algoritmo, y qué tipo de anunciante estaría interesado."',
      'Evalúa: ¿el análisis de Gemini fue acertado, exagerado o incómodo?',
      'Completa: "Mi algoritmo cree que soy alguien que...", "Eso me parece [acertado/exagerado/preocupante] porque...", "Una decisión que cambiaría es...".',
    ],
    imagenesPasos: { 0: paraTiFeedImg, 1: geminiAnalisisImg },
    miniProducto: 'Registro de observaciones + análisis de Gemini + reflexión de 3 frases.',
    ejemploPrompt: {
      titulo: 'Prompt de ejemplo para Gemini',
      texto:
        'Estas son las recomendaciones que recibí esta semana: [pega tus 6 observaciones]. Analiza qué patrón detectas, qué perfil inferiría un algoritmo sobre mí y qué tipo de anunciante estaría interesado en llegarme.',
    },
    checklist: [
      'Registré al menos 6 observaciones reales.',
      'Usé Gemini con el prompt indicado.',
      'Evalué si el análisis fue correcto.',
      'Respondí la reflexión con honestidad.',
    ],
    planB:
      'Sin internet: haz el análisis de patrón manualmente (sin Gemini) sobre tus observaciones y compáralo después con lo que responda la IA.',
  },
  {
    id: 'A2',
    ruta: 'creador',
    dimension: 'lenguaje',
    titulo: 'Mi asistente personal de estudio',
    emoji: '🗂️',
    tiempoEstimado: '60–75 min',
    herramientas: ['Claude (free) + Google Docs'],
    plataformas: ['claude', 'googledocs'],
    objetivo:
      'Diseñar un sistema propio de prompts para tareas académicas recurrentes y probarlo con contenido real del colegio.',
    detonante:
      'Un buen prompt no se usa una vez — se guarda y se reutiliza. Hoy vas a construir tu kit personal de prompts para el resto del año escolar.',
    pasos: [
      'Identifica 3 tareas académicas que repites seguido (resumir textos largos, preparar un examen, entender un tema difícil, escribir un ensayo).',
      'Para cada tarea diseña un prompt con estructura fija: contexto + instrucción + formato de respuesta esperado.',
      'Prueba cada prompt con contenido real de tus clases actuales. Ajusta hasta que funcione bien.',
      'Documenta la versión final de cada prompt con una nota de por qué cada parte importa.',
      'Responde: ¿cuál de los 3 te va a ahorrar más tiempo? ¿Por qué?',
    ],
    miniProducto:
      '3 plantillas de prompt documentadas + ejemplos reales de uso + respuesta de cierre. Este kit lo usarás de verdad el resto del año.',
    ejemploPrompt: {
      titulo: 'Estructura de prompt reutilizable',
      texto:
        'Contexto: soy estudiante de 10° y estudio [materia]. Instrucción: resume este texto en 5 ideas clave y 3 posibles preguntas de examen. Formato: lista con viñetas, en lenguaje simple.',
    },
    checklist: [
      'Diseñé 3 prompts con estructura clara (contexto + instrucción + formato).',
      'Probé cada uno con contenido real de mis clases.',
      'Ajusté al menos uno después de la primera prueba.',
      'Puedo explicar por qué cada parte del prompt importa.',
    ],
    planB:
      'Sin internet: diseña las plantillas a mano pensando en qué necesitarías explicarle a alguien para que hiciera esa tarea exacta; pruébalas con IA después.',
  },
  {
    id: 'B2',
    ruta: 'creador',
    dimension: 'decisiones',
    titulo: 'Defensora o amenaza: elige tu caso',
    emoji: '⚖️',
    tiempoEstimado: '65–80 min',
    herramientas: ['Perplexity + Claude (free)'],
    plataformas: ['perplexity', 'claude'],
    objetivo:
      'Investigar un caso real donde una IA causó un impacto significativo y construir una postura argumentada con evidencia.',
    detonante:
      'No es ética abstracta. Son casos reales con personas reales afectadas. Hoy vas a elegir uno, entenderlo a fondo y decidir qué piensas tú.',
    pasos: [
      'Elige un caso real (o busca el tuyo): algoritmo de contratación que discriminó por género (Amazon, 2018), IA de salud que diagnosticó mejor que médicos (dermatología, Stanford), vigilancia con reconocimiento facial en ciudades, o IA que predijo reincidencia criminal (COMPAS, EE. UU.).',
      'Investiga con Perplexity: qué pasó, quién se benefició, quién fue afectado y qué se hizo después.',
      'Usa Claude para construir tu argumento: ¿debería haberse usado esta IA? ¿Bajo qué condiciones sí o no?',
      'Escribe tu postura en 250–350 palabras con al menos 2 fuentes citadas.',
      'Prepara 2 posibles contraargumentos y tu respuesta a cada uno.',
    ],
    miniProducto:
      'Ficha del caso (qué pasó, quién, impacto) + argumento propio con fuentes + 2 contraargumentos respondidos.',
    ejemploPrompt: {
      titulo: 'Pide a Claude que arme tu argumento',
      texto:
        'Voy a defender una postura sobre el caso [nombre]. Estos son los hechos: [pega]. Ayúdame a estructurar un argumento con tesis, 2 evidencias y una objeción anticipada.',
    },
    checklist: [
      'Investigué el caso con fuentes reales.',
      'Mi argumento tiene postura clara y evidencia.',
      'Cité al menos 2 fuentes.',
      'Preparé y respondí 2 contraargumentos.',
    ],
    planB:
      'Sin internet: investiga el caso con recursos offline y construye el argumento sin IA — el ejercicio de pensamiento crítico funciona igual.',
  },
  {
    id: 'C2',
    ruta: 'creador',
    dimension: 'creacion',
    titulo: 'Contenido que suena a mí',
    emoji: '🎬',
    tiempoEstimado: '75–90 min',
    herramientas: ['ElevenLabs + CapCut + Claude (free)'],
    plataformas: ['elevenlabs', 'capcut', 'claude'],
    objetivo:
      'Producir una pieza audiovisual con IA que tenga identidad propia reconocible — voz, estética y punto de vista.',
    detonante:
      'La IA puede generar contenido genérico en segundos. Lo difícil — y lo que vale — es que se note que eres tú quien está detrás. Hoy produces algo que podrías publicar.',
    pasos: [
      'Elige un tema que te importe: una causa, una pasión, algo de tu comunidad o algo que quieras enseñar.',
      'Escribe el guion con Claude: pídele que escriba en primera persona con tu tono, dándole contexto de quién eres y qué quieres transmitir. Edítalo hasta que suene como tú.',
      'Genera la narración en ElevenLabs con la voz que más se acerque a tu estilo (free: ~10 min de audio/mes).',
      'Monta el video en CapCut: narración + imágenes o video de fondo + texto en pantalla.',
      'Escribe una “nota del autor” (150 palabras): qué decidiste tú y qué hizo la IA.',
    ],
    miniProducto:
      'Video final (mínimo 60 s) + nota del autor. Algo que puedes publicar en Instagram, TikTok o YouTube.',
    ejemploPrompt: {
      titulo: 'Guion en primera persona (con Claude)',
      texto:
        'Escribe un guion de 60 segundos en primera persona, con mi tono cercano y directo. Soy [tú] y quiero hablar de [tema] para [audiencia]. Que suene humano, no publicitario.',
    },
    checklist: [
      'El guion fue editado por mí hasta sonar como yo.',
      'Usé ElevenLabs para la narración.',
      'Monté el video completo en CapCut.',
      'Escribí la nota del autor con honestidad.',
    ],
    planB:
      'Sin internet: escribe el guion completo y graba la narración con tu propia voz en el teléfono; monta el video cuando haya conexión.',
  },
  {
    id: 'D2',
    ruta: 'creador',
    dimension: 'trabajo',
    titulo: 'Rediseña tu semana',
    emoji: '🗓️',
    tiempoEstimado: '60–75 min + 3 días de observación',
    herramientas: ['Gemini + Google Docs (free)'],
    plataformas: ['gemini', 'googledocs'],
    objetivo:
      'Mapear tareas repetitivas de la semana e implementar un flujo de trabajo con IA que ahorre tiempo real y medible.',
    detonante:
      'La IA no es solo para tareas grandes. Las ganancias de tiempo más reales vienen de automatizar las cosas pequeñas y repetitivas que haces todos los días.',
    pasos: [
      'Durante 3 días registra las tareas que te consumen más tiempo o que sientes que podrías hacer más rápido (copiar apuntes, buscar información, organizar pendientes, redactar mensajes similares).',
      'Elige 2 de esas tareas y diseña un flujo paso a paso donde la IA aparece en al menos 2 momentos del proceso.',
      'Implementa el flujo usando Gemini integrado con Google Docs / Drive / Gmail.',
      'Mide: ¿cuánto tardabas antes? ¿Cuánto tardas ahora? (aunque sea estimado).',
      'Documenta qué mejoró y qué no pudo hacer la IA.',
    ],
    miniProducto:
      'Registro de 3 días + diagrama del flujo + comparación de tiempo antes/después + reflexión. Un flujo que puedes seguir usando.',
    ejemploPrompt: {
      titulo: 'Diseña tu flujo con Gemini',
      texto:
        'Estas son 2 tareas que repito cada semana: [tarea 1], [tarea 2]. Propón un flujo paso a paso donde la IA me ayude en al menos 2 momentos y estima el tiempo que ahorraría.',
    },
    checklist: [
      'Registré mis tareas reales durante al menos 3 días.',
      'Diseñé un flujo con IA en mínimo 2 momentos.',
      'Lo implementé y medí el tiempo.',
      'Documenté qué mejoró y qué limitó la IA.',
    ],
    planB:
      'Sin internet: diseña el flujo en papel identificando en qué pasos entraría la IA; impleméntalo después con conexión.',
  },
  {
    id: 'E2',
    ruta: 'creador',
    dimension: 'sociedad',
    titulo: 'Fábrica de desinformación (para entenderla)',
    emoji: '📰',
    tiempoEstimado: '65–80 min',
    herramientas: ['ChatGPT + Canva AI + ElevenLabs (free)'],
    plataformas: ['chatgpt', 'canva', 'elevenlabs'],
    objetivo:
      'Crear contenido sintético creíble para comprender cómo se produce desinformación con IA y construir un kit de detección basado en lo aprendido.',
    detonante:
      'La mejor forma de aprender a detectar una trampa es aprender a construirla. Hoy vas a hacer exactamente eso — con un propósito claro: entender para defenderte.',
    pasos: [
      'Inventa un evento falso que suene plausible (no uses personas reales ni eventos sensibles).',
      'Crea la noticia falsa: texto con ChatGPT, imagen con Canva AI y un clip de audio con una “cita de experto” falsa en ElevenLabs.',
      'Revisa que sea creíble: ¿alguien podría creerla? ¿Por qué sí o por qué no?',
      'Escribe un kit de 5 señales concretas para detectar que esa noticia es falsa, basado exactamente en lo que usaste para crearla.',
      'Reflexión obligatoria: “Hacer esto me hizo pensar en…”.',
    ],
    miniProducto:
      'Noticia sintética completa (texto + imagen + audio) + kit de detección de 5 señales + reflexión ética. El kit puedes compartirlo.',
    ejemploPrompt: {
      titulo: 'Kit de detección (a partir de tu propia trampa)',
      texto:
        'Acabo de crear una noticia falsa usando IA (texto, imagen y audio). Con base en cómo la hice, dame 5 señales concretas para detectar contenido sintético como este.',
    },
    checklist: [
      'La noticia usa al menos 3 formatos (texto, imagen, audio).',
      'El kit tiene 5 señales concretas basadas en el proceso de creación.',
      'El evento es inventado y no usa personas reales.',
      'Escribí la reflexión ética con honestidad.',
    ],
    planB:
      'Sin internet: crea la noticia solo con texto escrito a mano y describe la imagen y el audio que hubieras generado; construye el kit igualmente.',
  },
  {
    id: 'A3',
    ruta: 'innovador',
    dimension: 'lenguaje',
    titulo: 'Tutorial para alguien que quiero',
    emoji: '🧑‍🏫',
    tiempoEstimado: '90–120 min',
    herramientas: ['Claude + ElevenLabs + CapCut (free)'],
    plataformas: ['claude', 'elevenlabs', 'capcut'],
    objetivo:
      'Diseñar y producir un tutorial de uso de IA para alguien real del entorno, probarlo con esa persona e iterar.',
    detonante:
      'Saber usar IA es valioso. Saber enseñarla es poderoso. Hoy vas a diseñar algo para alguien real — y vas a aprender más enseñando que estudiando.',
    pasos: [
      'Identifica a alguien real (familiar, vecino, docente, compañero de otro grado) que podría beneficiarse de usar IA pero no sabe cómo.',
      'Define para qué le serviría la IA a esa persona específica (3 casos de uso concretos de su vida diaria).',
      'Diseña el tutorial con Claude: pídele que escriba en lenguaje simple para esa persona, con ejemplos de su contexto específico.',
      'Graba el tutorial en video con CapCut o usa ElevenLabs para una versión de audio.',
      'Pruébalo con esa persona. Documenta qué entendió, qué no, y qué cambiaste en la versión final.',
    ],
    miniProducto:
      'Tutorial en formato libre (video, audio o PDF) + registro de prueba con usuario real + versión iterada con cambios documentados.',
    ejemploPrompt: {
      titulo: 'Tutorial a la medida de esa persona',
      texto:
        'Voy a enseñarle a usar IA a [persona: p. ej. mi abuela, 68 años]. Explícale en lenguaje muy simple, con ejemplos de su vida diaria, cómo usar [herramienta] en 3 pasos.',
    },
    checklist: [
      'El tutorial está diseñado para una persona real y específica.',
      'Incluye al menos 3 casos de uso concretos de su vida.',
      'Lo probé con esa persona y documenté su reacción.',
      'Hice al menos un cambio basado en la prueba.',
    ],
    planB:
      'Sin internet: diseña el tutorial completo en papel o documento offline; grábalo o prodúcelo cuando haya conexión.',
  },
  {
    id: 'B3',
    ruta: 'innovador',
    dimension: 'decisiones',
    titulo: 'Código de IA para mi cole',
    emoji: '📜',
    tiempoEstimado: '90–120 min',
    herramientas: ['Perplexity + Claude (free)'],
    plataformas: ['perplexity', 'claude'],
    objetivo:
      'Investigar cómo instituciones reales están regulando el uso de IA y proponer un código concreto, aplicable y debatible para tu colegio.',
    detonante:
      'Tu colegio probablemente no tiene reglas claras sobre IA todavía. Alguien tiene que proponer las primeras. ¿Por qué no tú?',
    pasos: [
      'Investiga con Perplexity cómo 3 colegios o universidades del mundo están regulando el uso de IA (hay casos reales en EE. UU., Europa y América Latina).',
      'Identifica qué tienen en común y qué vacíos dejan esas políticas.',
      'Diseña el “Código de IA” de tu colegio con Claude: qué se permite, qué no, en qué contextos y quién es responsable. Cada regla debe tener un argumento.',
      'El código debe ser específico y aplicable desde el lunes siguiente — sin frases vacías.',
      'Prepara una presentación de 5 min como si fuera para aprobación real ante directivos.',
    ],
    miniProducto:
      'Documento de política (1–2 páginas) + presentación lista para defender. Algo que podrías entregar realmente a tu colegio.',
    ejemploPrompt: {
      titulo: 'Redacta el Código de IA de tu colegio',
      texto:
        'Con base en estas políticas reales [pega hallazgos], propón un código de uso de IA para mi colegio: qué se permite, qué no, en qué contextos y quién es responsable. Un argumento por regla.',
    },
    checklist: [
      'Investigué al menos 3 casos reales con fuentes.',
      'Cada regla del código tiene un argumento concreto.',
      'El código es aplicable (no frases genéricas).',
      'Tengo lista la presentación de 5 min.',
    ],
    planB:
      'Sin internet: investiga casos con recursos offline; redacta el código sin IA y compáralo después con lo que sugeriría Claude.',
  },
  {
    id: 'C3',
    ruta: 'innovador',
    dimension: 'creacion',
    titulo: 'Campaña que mueve algo',
    emoji: '📣',
    tiempoEstimado: '2–3 sesiones distribuibles',
    herramientas: ['Claude + ElevenLabs + Canva AI + CapCut (free)'],
    plataformas: ['claude', 'elevenlabs', 'canva', 'capcut'],
    objetivo:
      'Liderar la producción de una campaña de comunicación con IA sobre una causa real, con al menos 3 piezas en formatos distintos y evidencia de lanzamiento.',
    detonante:
      'Una campaña no es un trabajo escolar. Es un mensaje dirigido a personas reales con el objetivo de que hagan o sientan algo. Hoy produces una de verdad.',
    pasos: [
      'Elige un problema o causa que te importe en tu comunidad, colegio o ciudad.',
      'Define: ¿a quién va dirigida?, ¿qué quieres que hagan o sientan?, ¿en qué plataformas la lanzarás?',
      'Escribe el brief creativo con Claude: mensaje central, tono, formatos y llamado a la acción.',
      'Produce las 3 piezas: visual con Canva AI, narración o spot de audio con ElevenLabs y video corto con CapCut.',
      'Lanza la campaña aunque sea a pequeña escala (historia de Instagram, grupo de WhatsApp, muro del colegio) y documenta el alcance o reacción.',
    ],
    miniProducto:
      'Brief creativo + 3 piezas finales en distintos formatos + registro de lanzamiento con evidencia (capturas, métricas, reacciones). Una campaña real con audiencia real.',
    ejemploPrompt: {
      titulo: 'Brief creativo de la campaña',
      texto:
        'Quiero una campaña sobre [causa]. Audiencia: [quién]. Objetivo: que [hagan/sientan] algo. Dame mensaje central, tono, 3 formatos y un llamado a la acción claro.',
    },
    checklist: [
      'El brief define audiencia, mensaje y plataforma.',
      'Produje exactamente 3 piezas en formatos distintos.',
      'Lancé la campaña y tengo evidencia de ello.',
      'Documenté qué funcionó y qué cambiaría.',
    ],
    planB:
      'Sin internet: diseña el brief y el guion de todas las piezas offline; prodúcelas cuando haya conexión.',
  },
  {
    id: 'D3',
    ruta: 'innovador',
    dimension: 'trabajo',
    titulo: 'Automatiza algo que importa',
    emoji: '⚙️',
    tiempoEstimado: '90–120 min',
    herramientas: ['Make.com + Google Forms/Sheets/Gmail (free)'],
    plataformas: ['make', 'googleforms'],
    objetivo:
      'Diseñar e implementar una automatización real con Make.com que resuelva un problema concreto de tu vida estudiantil o de alguien cercano, y que siga funcionando después de la clase.',
    detonante:
      'Una automatización no es un demo que se cierra. Es un sistema que trabaja por ti mientras haces otra cosa. Hoy construyes uno real.',
    pasos: [
      'Identifica una tarea repetitiva y aburrida con impacto real: recordatorios de tareas del grupo, confirmación de asistencia a un evento, recolección de respuestas de formularios con notificación automática, u organización de información que llega por distintos canales.',
      'Diseña el flujo en papel primero: qué dispara la automatización, qué pasos tiene y qué produce al final.',
      'Implementa en Make.com (free: 1.000 operaciones/mes, multi-step, webhooks). Ejemplo accesible: Google Forms → Google Sheets → email de confirmación automático a quien respondió.',
      'Prueba la automatización con datos reales. Documenta que funciona.',
      'Calcula: ¿cuánto tiempo ahorraría en un mes si se activa regularmente?',
    ],
    miniProducto:
      'Captura del escenario en Make.com funcionando + descripción del flujo + prueba documentada + cálculo de tiempo ahorrado. Una automatización que sigue activa después de la clase.',
    ejemploPrompt: {
      titulo: 'Diseña la automatización antes de construirla',
      texto:
        'Quiero automatizar [tarea repetitiva]. Ayúdame a definir: qué la dispara, qué pasos intermedios tiene y qué produce al final, para armarla en Make.com.',
    },
    checklist: [
      'Mi automatización resuelve un problema real.',
      'Está implementada en Make.com y probada con datos reales.',
      'Documenté el flujo completo.',
      'Calculé el impacto en tiempo.',
    ],
    planB:
      'Sin internet: diseña el flujo completo en papel con todos los pasos y conexiones; impleméntalo cuando haya conexión.',
  },
  {
    id: 'E3',
    ruta: 'innovador',
    dimension: 'sociedad',
    titulo: 'Carta desde el 2035',
    emoji: '✉️',
    tiempoEstimado: '80–100 min',
    herramientas: ['NotebookLM + ElevenLabs + Canva AI (free)'],
    plataformas: ['notebooklm', 'elevenlabs', 'canva'],
    objetivo:
      'Construir dos escenarios argumentados sobre el futuro de la IA en un área que te importa, tomar una postura y convertirla en un mensaje audiovisual.',
    detonante:
      'El futuro no está decidido. Lo construyen las decisiones que tomamos hoy. Hoy vas a escribir — y grabar — una carta desde el 2035 explicando qué decidiste tú.',
    pasos: [
      'Elige un área que te importe: educación, salud, trabajo, arte, medio ambiente o justicia.',
      'Sube 2–3 fuentes sobre tendencias reales de IA en esa área a NotebookLM. Genera el Audio Overview y escúchalo.',
      'Usa el chat del notebook para preguntar: “¿Cuáles son los mayores riesgos de la IA en esta área para 2035?” y “¿Cuáles son los mayores potenciales?”.',
      'Construye dos escenarios (1 párrafo c/u, con base en las fuentes): uno donde la IA fue bien usada y uno donde no.',
      'Escribe la carta desde tu yo del 2035 (300–400 palabras): qué decisiones tomaste hoy para que el buen escenario fuera posible.',
      'Graba la carta: narración con ElevenLabs + imagen de futuro generada con Canva AI.',
    ],
    miniProducto:
      'Dos escenarios documentados con base en fuentes + carta narrada en audio (2–3 min) + imagen de futuro. Una pieza personal sobre tu propio futuro.',
    ejemploPrompt: {
      titulo: 'Preguntas al notebook (futuro 2035)',
      texto:
        '¿Cuáles son los mayores riesgos de la IA en [área] para 2035? ¿Y los mayores potenciales? Responde solo con base en mis fuentes y cita de cuál sale cada idea.',
    },
    checklist: [
      'Mis dos escenarios están basados en fuentes reales.',
      'La carta es personal y específica sobre mis decisiones.',
      'Grabé el audio con ElevenLabs.',
      'Generé la imagen de futuro con IA.',
    ],
    planB:
      'Sin internet: construye los escenarios y escribe la carta con recursos offline; grábala después con conexión.',
  },
];

/** Devuelve las actividades de una ruta, en orden. */
export const actividadesDeRuta = (ruta: Ruta): Actividad[] =>
  actividades.filter((a) => a.ruta === ruta);

/** Devuelve la metadata de una ruta por id. */
export const rutaInfo = (ruta: Ruta): RutaInfo =>
  RUTAS.find((r) => r.id === ruta) as RutaInfo;
