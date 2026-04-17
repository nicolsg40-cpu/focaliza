import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'intro',
    text: "¡Hola! Nos alegra que estés aquí. Estamos construyendo un banco de datos de jóvenes del Caribe y el Pacífico que lideran o desean sumarse a procesos de transformación digital. ¿Te animas a completar este formulario? Toma menos de 5 minutos. ✨",
    type: 'message',
  },
  {
    id: 'nombreCompleto',
    text: "¿Cuál es tu nombre completo?",
    type: 'text',
    required: true,
  },
  {
    id: 'fechaNacimiento',
    text: "Mucho gusto, {nombreCompleto}. ¿Cuál es tu fecha de nacimiento?",
    type: 'date',
    required: true,
  },
  {
    id: 'correoElectronico',
    text: "¿Y tu correo electrónico?",
    type: 'email',
    required: true,
  },
  {
    id: 'whatsapp',
    text: "Déjanos tu número de WhatsApp para hacerte parte de nuestra comunidad (opcional).",
    type: 'tel',
  },
  {
    id: 'departamento',
    text: "¿En qué departamento vives?",
    type: 'select',
    options: ['Atlántico', 'Bolívar', 'Cesar', 'Córdoba', 'La Guajira', 'Magdalena', 'Sucre', 'Cauca', 'Chocó', 'Nariño', 'Valle del Cauca', 'Otro'],
    required: true,
  },
  {
    id: 'municipio',
    text: "¿Cuál es tu municipio o ciudad de residencia?",
    type: 'text',
    required: true,
  },
  {
    id: 'zona',
    text: "¿En qué zona vives actualmente?",
    type: 'select',
    options: ['Rural', 'Urbana'],
    required: true,
  },
  {
    id: 'identidadGenero',
    text: "¿Cómo te identificas?",
    type: 'select',
    options: ['Mujer', 'Hombre', 'Persona no binaria', 'Prefiero no decirlo', 'Otro'],
    required: true,
  },
  {
    id: 'gruposComunidades',
    text: "¿Perteneces a alguno de estos grupos o comunidades? (Puedes marcar varias)",
    type: 'multi-select',
    options: [
      'Comunidad indígena',
      'Población afrodescendiente, raizal o palenquera',
      'Persona LGBTIQ+',
      'Persona con discapacidad',
      'Persona migrante o en situación de movilidad',
      'Víctima del conflicto armado',
      'Joven cuidador/a',
      'Ninguna de las anteriores',
      'Prefiero no decirlo'
    ],
  },
  {
    id: 'tipoDiscapacidad',
    text: "¿Cuál es el tipo de discapacidad?",
    type: 'multi-select',
    options: ['Visual', 'Auditiva', 'Física / motriz', 'Intelectual o cognitiva', 'Psicosocial / mental', 'Múltiple', 'Prefiero no especificar'],
    condition: (data) => data.gruposComunidades?.includes('Persona con discapacidad') ?? false,
  },
  {
    id: 'conexionInternet',
    text: "¿Cómo te conectas principalmente a internet?",
    type: 'multi-select',
    options: ['WiFi en casa', 'Datos móviles (plan propio)', 'Datos móviles (plan de otra persona)', 'WiFi en sitios públicos (biblioteca, parque, café)', 'No tengo acceso a internet regularmente'],
  },
  {
    id: 'calidadInternet',
    text: "¿Cómo describirías la calidad de tu conexión?",
    type: 'select',
    options: [
      'Buena — puedo navegar y ver videos sin problemas',
      'Regular — a veces falla o es lenta',
      'Mala — solo puedo hacer cosas básicas (WhatsApp)',
      'Muy mala / sin conexión estable'
    ],
  },
  {
    id: 'dispositivos',
    text: "¿Con qué dispositivos cuentas para conectarte?",
    type: 'multi-select',
    options: ['Celular inteligente / smartphone', 'Computador portátil', 'Computador de escritorio', 'Tablet', 'Ninguno propio'],
  },
  {
    id: 'usoDispositivos',
    text: "¿Los dispositivos que usas son...?",
    type: 'select',
    options: ['Propios (míos)', 'Compartidos (de un familiar o alguien más)', 'Mixto (algunos propios, otros compartidos)'],
  },
  {
    id: 'nivelEstudios',
    text: "¿Cuál es tu nivel de estudios?",
    type: 'select',
    options: ['Secundaria / media sin finalizar', 'Secundaria / media finalizada', 'Técnico', 'Tecnológico', 'Universitario', 'Posgrado'],
  },
  {
    id: 'situacionActual',
    text: "¿Cuál de estas opciones describe mejor tu situación actual?",
    type: 'select',
    options: ['Estoy estudiando', 'Estoy estudiando y trabajando', 'Estoy buscando empleo', 'Estoy trabajando', 'Tengo un emprendimiento propio', 'Otra'],
  },
  {
    id: 'cursosDigitales',
    text: "¿Has tomado algún curso o formación en temas digitales?",
    type: 'boolean',
  },
  {
    id: 'queCursos',
    text: "¿En qué temas?",
    type: 'text',
    condition: (data) => data.cursosDigitales === true,
  },
  {
    id: 'interesTrabajoTech',
    text: "¿Te gustaría trabajar en áreas relacionadas con tecnología?",
    type: 'select',
    options: ['Sí, estoy buscando algo en ese sector', 'Me interesa, pero no he explorado opciones aún', 'Ya tengo experiencia en temas digitales'],
  },
  {
    id: 'lineasInteres',
    text: "¿En cuál(es) de estas líneas te gustaría participar o aportar?",
    type: 'multi-select',
    options: [
      'Empleabilidad digital — formación y oportunidades laborales',
      'Emprendimiento digital — ideas y negocios con tecnología',
      'Participación en política pública digital — derechos y gobernanza'
    ],
    required: true,
  },
  // Empleabilidad conditional
  {
    id: 'certificacionesEmpleabilidad',
    text: "¿En qué áreas tienes certificaciones de estudios?",
    type: 'multi-select',
    options: [
      'Ciberseguridad',
      'Internet de las Cosas (IoT)',
      'Desarrollo de apps móviles',
      'Desarrollo en la nube (cloud)',
      'Desarrollo de software',
      'Análisis de datos / Data science',
      'Sistemas teleinformáticos (redes)',
      'Inteligencia Artificial',
      'Diseño UX/UI',
      'Marketing digital',
      'Soporte técnico',
      'Otra'
    ],
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Empleabilidad')) ?? false,
  },
  // GAMIFICATION ELEMENTS
  {
    id: 'challenge_frontend',
    text: "¡Genial! Como mencionaste Diseño o Apps, aquí va un mini-desafío: Si quieres que un elemento en CSS ocupe todo el ancho de su contenedor y se centre horizontalmente, ¿cuál de estas opciones es la más moderna y recomendada?",
    type: 'select',
    options: [
      'float: left; width: 100%;',
      'display: flex; justify-content: center;',
      'position: absolute; left: 50%; opacity: 0.5;',
      'display: block; margin: 0 auto;'
    ],
    feedback: {
      answer: 'display: flex; justify-content: center;',
      correct: "¡Exacto! Flexbox es el estándar moderno para layouts flexibles. 🚀",
      incorrect: "Cerca, pero 'display: flex' es hoy la forma más potente y recomendada. ¡Seguimos! 😉"
    },
    condition: (data) => data.certificacionesEmpleabilidad?.some(c => c.includes('apps') || c.includes('UX/UI') || c.includes('Marketing')) ?? false,
  },
  {
    id: 'challenge_logic',
    text: "Para los amantes del Software y Datos: Si tengo un array con los números [10, 20, 30] y quiero obtener su suma total usando un método funcional de JavaScript, ¿cuál usarías?",
    type: 'select',
    options: [
      'array.filter()',
      'array.map()',
      'array.reduce()',
      'array.push()'
    ],
    feedback: {
      answer: 'array.reduce()',
      correct: "¡Impresionante! 'reduce' es la herramienta clave para acumuladores. 🧠",
      incorrect: "En realidad es 'reduce'. Pero no te preocupes, ¡aquí estamos para aprender! ⚡"
    },
    condition: (data) => data.certificacionesEmpleabilidad?.some(c => c.includes('software') || c.includes('datos') || c.includes('Sistemas')) ?? false,
  },
  {
    id: 'challenge_cyber',
    text: "Pregunta de Ciberseguridad: ¿Cómo se llama la técnica de engaño para obtener información confidencial (como contraseñas) suplantando una identidad legítima mediante correos falsos?",
    type: 'select',
    options: [
      'Phishing',
      'Firewalling',
      'Encryption',
      'Blockchaining'
    ],
    feedback: {
      answer: 'Phishing',
      correct: "¡Correcto! El Phishing es una de las amenazas más comunes hoy en día. 🛡️",
      incorrect: "Es el Phishing. ¡Mantener la guardia alta es clave en seguridad digital! 🔐"
    },
    condition: (data) => data.certificacionesEmpleabilidad?.some(c => c.includes('Ciberseguridad') || c.includes('nube')) ?? false,
  },
  // Emprendimiento conditional
  {
    id: 'tieneEmprendimiento',
    text: "¿Tienes o estás desarrollando un emprendimiento digital?",
    type: 'select',
    options: ['Sí', 'No, pero me interesa iniciar uno'],
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Emprendimiento')) ?? false,
  },
  {
    id: 'nombreEmprendimiento',
    text: "¿Cómo se llama tu iniciativa o idea?",
    type: 'text',
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Emprendimiento')) ?? false,
  },
  {
    id: 'temaEmprendimiento',
    text: "¿Qué tema aborda principalmente tu iniciativa?",
    type: 'multi-select',
    options: ['Educación', 'Salud', 'Medio ambiente', 'Comercio', 'Cultura y arte', 'Seguridad', 'Género', 'Gobierno', 'Conectividad', 'Turismo', 'Otro'],
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Emprendimiento')) ?? false,
  },
  {
    id: 'etapaEmprendimiento',
    text: "¿En qué etapa está tu iniciativa?",
    type: 'select',
    options: ['Es solo una idea', 'En diseño o prototipo', 'Ya está en marcha', 'Ya tiene usuarios o clientes'],
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Emprendimiento')) ?? false,
  },
  {
    id: 'enfoqueEmprendimiento',
    text: "Tu iniciativa está enfocada en...",
    type: 'multi-select',
    options: ['Tu comunidad local', 'En tu región', 'Cuenta con alcance nacional'],
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Emprendimiento')) ?? false,
  },
  {
    id: 'barrerasEmprendimiento',
    text: "¿Qué barreras has enfrentado?",
    type: 'multi-select',
    options: ['Falta de conexión', 'Falta de formación', 'Falta de recursos económicos', 'Falta de redes', 'Poco apoyo institucional', 'Otras'],
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Emprendimiento')) ?? false,
  },
  {
    id: 'objetivoEmprendimiento',
    text: "En una frase corta, cuéntanos el objetivo y cómo lo están cumpliendo.",
    type: 'text',
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Emprendimiento')) ?? false,
  },
  {
    id: 'enlacesEmprendimiento',
    text: "¿Tienes enlaces o redes del proyecto? (opcional)",
    type: 'text',
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Emprendimiento')) ?? false,
  },
  // Politica conditional
  {
    id: 'participacionPrevia',
    text: "¿Has participado antes en espacios de participación ciudadana o digital?",
    type: 'select',
    options: ['Sí, en procesos juveniles', 'Sí, en temas tecnológicos', 'No, pero me gustaría'],
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Participación')) ?? false,
  },
  {
    id: 'perteneceRedJuvenil',
    text: "¿Perteneces a alguna red o colectivo juvenil?",
    type: 'select',
    options: ['Sí', 'No'],
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Participación')) ?? false,
  },
  {
    id: 'queRedJuvenil',
    text: "¿A cuál?",
    type: 'text',
    condition: (data) => data.perteneceRedJuvenil === 'Sí',
  },
  {
    id: 'temasInteresPolitica',
    text: "¿Qué temas te interesan más dentro de la política pública digital?",
    type: 'multi-select',
    options: ['Derechos digitales', 'Protección de datos', 'Acceso e inclusión', 'Alfabetización', 'Gobernanza local', 'Inteligencia Artificial', 'Otro'],
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Participación')) ?? false,
  },
  {
    id: 'formaContribucionPolitica',
    text: "¿Cómo te gustaría participar o contribuir?",
    type: 'multi-select',
    options: ['Diálogo con el gobierno', 'Veeduría digital', 'Creando contenido', 'Representando a jóvenes', 'Formulando propuestas', 'Investigando', 'Otro'],
    condition: (data) => data.lineasInteres?.some(l => l.startsWith('Participación')) ?? false,
  },
  {
    id: 'outro',
    text: "¡Hemos terminado! Tus respuestas nos ayudarán a fortalecer esta red. La información será tratada con confidencialidad por OIT y UNFPA conforme a la política de privacidad de Naciones Unidas. ¿Deseas enviar tus datos ahora?",
    type: 'boolean',
  }
];
