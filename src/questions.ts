import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'intro',
    text: "¡Hola! Nos alegra que estés aquí. Estamos construyendo una red de jóvenes del Caribe y el Pacífico colombiano que lideran procesos de transformación digital. Este formulario nos ayuda a conocerte y conectarte con oportunidades. ✨",
    type: 'message',
  },
  // --- SECCIÓN 1: QUIÉN SOY ---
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
    text: "¿Cuál es tu correo electrónico?",
    type: 'email',
    required: true,
  },
  {
    id: 'whatsapp',
    text: "¿Tu número de WhatsApp? (Opcional, para mantenerte conectado/a)",
    type: 'tel',
  },
  {
    id: 'departamento',
    text: "¿En qué departamento vives?",
    type: 'select',
    options: ['Antioquia', 'Atlántico', 'Bolívar', 'Cesar', 'Córdoba', 'La Guajira', 'Magdalena', 'Sucre', 'Cauca', 'Chocó', 'Nariño', 'Valle del Cauca', 'Otro'],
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
    id: 'identidadGeneroOtro',
    text: "Por favor, especifica cómo te identificas:",
    type: 'text',
    condition: (data) => data.identidadGenero === 'Otro',
    required: true,
  },
  {
    id: 'pertenenciaGrupos',
    text: "¿Perteneces a alguno de los siguientes grupos o comunidades? (Marca los que apliquen)",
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
      'Prefiero no decirlo',
      'Otro'
    ],
  },
  {
    id: 'pertenenciaGruposOtro',
    text: "¿A qué otro grupo o comunidad perteneces?",
    type: 'text',
    condition: (data) => data.pertenenciaGrupos?.includes('Otro') ?? false,
    required: true,
  },
  {
    id: 'tipoDiscapacidad',
    text: "Ya que marcaste 'persona con discapacidad', ¿cuál es el tipo? (Marca los que apliquen)",
    type: 'multi-select',
    options: ['Visual', 'Auditiva', 'Física / motriz', 'Intelectual o cognitiva', 'Psicosocial / mental', 'Múltiple', 'Prefiero no especificar'],
    condition: (data) => data.pertenenciaGrupos?.includes('Persona con discapacidad') ?? false,
  },
  {
    id: 'nivelEstudios',
    text: "¿Cuál es tu nivel de estudios actual?",
    type: 'select',
    options: ['Secundaria / media sin finalizar', 'Secundaria / media finalizada', 'Técnico', 'Tecnológico', 'Universitario', 'Posgrado'],
    required: true,
  },
  {
    id: 'situacionActual',
    text: "¿Cuál de estas opciones describe mejor tu situación actual?",
    type: 'select',
    options: ['Estoy estudiando', 'Estoy estudiando y trabajando', 'Estoy buscando empleo', 'Estoy trabajando', 'Tengo un emprendimiento propio', 'Otra'],
    required: true,
  },
  {
    id: 'situacionActualOtra',
    text: "Por favor, especifica tu situación actual:",
    type: 'text',
    condition: (data) => data.situacionActual === 'Otra',
    required: true,
  },

  // --- SECCIÓN 2: CÓMO ME CONECTO ---
  {
    id: 'conexionInternet',
    text: "¿Cómo te conectas principalmente a internet? (Marca los que apliquen)",
    type: 'multi-select',
    options: ['WiFi en casa', 'Datos móviles — plan propio', 'Datos móviles — plan de otra persona', 'WiFi en sitios públicos (biblioteca, parque, café)', 'No tengo acceso a internet regularmente'],
    required: true,
  },
  {
    id: 'calidadInternet',
    text: "¿Cómo describirías la calidad de tu conexión a internet?",
    type: 'select',
    options: [
      'Buena — puedo navegar, ver videos y hacer videollamadas sin problemas',
      'Regular — a veces falla o es lenta',
      'Mala — solo puedo hacer cosas básicas como usar WhatsApp',
      'Muy mala / sin conexión estable'
    ],
    required: true,
  },
  {
    id: 'dispositivos',
    text: "¿Con qué dispositivos cuentas para conectarte? (Marca los que apliquen)",
    type: 'multi-select',
    options: ['Celular inteligente / smartphone', 'Computador portátil', 'Computador de escritorio', 'Tablet', 'Ninguno propio'],
    required: true,
  },
  {
    id: 'dispositivosUso',
    text: "¿Los dispositivos que usas son...?",
    type: 'select',
    options: ['Propios (míos)', 'Compartidos (de un familiar u otra persona)', 'Mixto (algunos propios, algunos compartidos)'],
    required: true,
  },
  {
    id: 'pagoInternet',
    text: "Para ti, pagar internet es...",
    type: 'select',
    options: ['Fácil', 'Difícil', 'Muy difícil', 'No pago directamente / dependo de acceso gratuito'],
    required: true,
  },

  // --- SECCIÓN 3: HABILIDADES Y TRAYECTORIA ---
  {
    id: 'nivelHabilidadesDigitales',
    text: "¿Cómo calificarías tu nivel general de manejo de herramientas digitales?",
    type: 'select',
    options: [
      'Básico — uso redes sociales, WhatsApp y búsqueda simple',
      'Intermedio — uso herramientas para estudiar, ofimática, formularios y trámites',
      'Avanzado — creación de contenido, trabajo digital o herramientas especializadas'
    ],
    required: true,
  },
  {
    id: 'capacidadBuscarInformacion',
    text: "¿Qué tan capaz te sientes para buscar información confiable en internet? (1 = nada capaz, 5 = totalmente capaz)",
    type: 'scale',
    required: true,
  },
  {
    id: 'capacidadUsarHerramientas',
    text: "¿Qué tan capaz para usar herramientas digitales para estudiar o trabajar? (1 a 5)",
    type: 'scale',
    required: true,
  },
  {
    id: 'capacidadProtegerDatos',
    text: "¿Qué tan capaz para proteger tus datos personales en línea? (1 a 5)",
    type: 'scale',
    required: true,
  },
  {
    id: 'usoIA',
    text: "¿Has usado herramientas de inteligencia artificial (IA)?",
    type: 'boolean',
    required: true,
  },
  {
    id: 'usoIADetalle',
    text: "¿Para qué las usas o las has usado? (Marca los que apliquen)",
    type: 'multi-select',
    options: ['Estudiar o hacer tareas', 'Crear contenido', 'Trabajo o generación de ingresos', 'Resolver dudas', 'No las uso actualmente'],
    condition: (data) => data.usoIA === true,
  },
  {
    id: 'usoPrincipalInternet',
    text: "¿Para qué usas internet principalmente? (Marca máximo 2 opciones)",
    type: 'multi-select',
    options: ['Redes sociales / chatear', 'Estudiar o aprender', 'Trabajar o generar ingresos', 'Emprender o crear contenido', 'Participar en causas, colectivos o temas sociales', 'Entretenimiento'],
    required: true,
  },
  {
    id: 'deseosInternet',
    text: "¿Qué te gustaría hacer en internet y hoy no puedes o te cuesta? (Marca los que apliquen)",
    type: 'multi-select',
    options: ['Estudiar o acceder a cursos', 'Conseguir trabajo o generar ingresos', 'Emprender o crear contenido', 'Participar en proyectos o comunidades', 'Nada en particular'],
  },
  {
    id: 'cursoTemasDigitales',
    text: "¿Has tomado algún curso o formación en temas digitales?",
    type: 'boolean',
    required: true,
  },
  {
    id: 'cursoTemasDigitalesDetalle',
    text: "¿Cuál o cuáles temas?",
    type: 'text',
    condition: (data) => data.cursoTemasDigitales === true,
    required: true,
  },

  // --- 3A: EMPLEABILIDAD ---
  {
    id: 'msg_3A',
    text: "Sección 3A: Empleabilidad digital. Esta parte es para quienes tienen formación técnica o superior certificada en TIC.",
    type: 'message',
    condition: (data) => ['Técnico', 'Tecnológico', 'Universitario', 'Posgrado'].includes(data.nivelEstudios || ''),
  },
  {
    id: 'areasCertificacionTIC',
    text: "¿En cuál(es) de las siguientes áreas tienes certificación de estudios? (Marca los que apliquen)",
    type: 'multi-select',
    options: [
      'Ciberseguridad', 'Internet de las Cosas (IoT)', 'Desarrollo de apps móviles', 'Desarrollo en la nube (cloud)',
      'Desarrollo de software', 'Análisis de datos / Data science', 'Sistemas teleinformáticos (redes)', 'Inteligencia Artificial',
      'Diseño UX/UI', 'Marketing digital', 'Soporte técnico', 'Otra'
    ],
    condition: (data) => ['Técnico', 'Tecnológico', 'Universitario', 'Posgrado'].includes(data.nivelEstudios || ''),
  },
  {
    id: 'areasCertificacionTICOtra',
    text: "Especifica la otra área de certificación:",
    type: 'text',
    condition: (data) => (data.areasCertificacionTIC?.includes('Otra') ?? false) && ['Técnico', 'Tecnológico', 'Universitario', 'Posgrado'].includes(data.nivelEstudios || ''),
    required: true,
  },
  {
    id: 'interesTrabajoTech',
    text: "¿Te gustaría trabajar o ya trabajas en áreas relacionadas con tecnología o entornos digitales?",
    type: 'select',
    options: [
      'Sí, estoy buscando algo en ese sector',
      'Me interesa, pero no he explorado opciones aún',
      'Ya tengo experiencia laboral en temas digitales',
      'No me interesa orientarme laboralmente hacia lo digital'
    ],
    required: true,
  },

  // --- 3B: EMPRENDIMIENTO ---
  {
    id: 'msg_3B',
    text: "Sección 3B: Emprendimiento digital.",
    type: 'message',
  },
  {
    id: 'tieneEmprendimientoDigital',
    text: "¿Tienes o estás desarrollando un emprendimiento digital?",
    type: 'select',
    options: [
      'Sí, ya está en marcha',
      'Estoy en fase de diseño o prototipo',
      'Tengo la idea, aún no he comenzado',
      'No, pero me interesa iniciar uno'
    ],
    required: true,
  },
  {
    id: 'nombreEmprendimientoDigital',
    text: "¿Cómo se llama tu iniciativa o idea de emprendimiento digital?",
    type: 'text',
    condition: (data) => data.tieneEmprendimientoDigital !== 'No, pero me interesa iniciar uno',
    required: true,
  },
  {
    id: 'temaEmprendimientoDigital',
    text: "¿Qué tema aborda principalmente tu iniciativa? (Marca los que apliquen)",
    type: 'multi-select',
    options: [
      'Educación', 'Salud', 'Medio ambiente / sostenibilidad', 'Comercio / economía local',
      'Cultura y arte', 'Seguridad y convivencia', 'Género e inclusión', 'Gobierno y trámites ciudadanos',
      'Conectividad e infraestructura digital', 'Turismo', 'Otro'
    ],
    condition: (data) => data.tieneEmprendimientoDigital !== 'No, pero me interesa iniciar uno',
  },
  {
    id: 'temaEmprendimientoDigitalOtro',
    text: "Especifica el otro tema de tu iniciativa:",
    type: 'text',
    condition: (data) => data.temaEmprendimientoDigital?.includes('Otro') ?? false,
    required: true,
  },
  {
    id: 'focoEmprendimientoDigital',
    text: "Tu iniciativa está enfocada en...",
    type: 'multi-select',
    options: ['Tu comunidad local', 'Tu región', 'Alcance nacional'],
    condition: (data) => data.tieneEmprendimientoDigital !== 'No, pero me interesa iniciar uno',
  },
  {
    id: 'barrerasEmprendimientoDigital',
    text: "¿Qué barreras has enfrentado para desarrollarla? (Marca los que apliquen)",
    type: 'multi-select',
    options: ['Falta de conexión a internet', 'Falta de formación', 'Falta de recursos económicos', 'Falta de redes o contactos', 'Poco apoyo institucional', 'Otra'],
    condition: (data) => data.tieneEmprendimientoDigital !== 'No, pero me interesa iniciar uno',
  },
  {
    id: 'barrerasEmprendimientoDigitalOtra',
    text: "Especifica la otra barrera:",
    type: 'text',
    condition: (data) => data.barrerasEmprendimientoDigital?.includes('Otra') ?? false,
    required: true,
  },
  {
    id: 'objetivoEmprendimientoDigital',
    text: "En una frase corta, cuéntanos el objetivo principal de tu iniciativa y cómo lo están cumpliendo (Opcional).",
    type: 'text',
    condition: (data) => data.tieneEmprendimientoDigital !== 'No, pero me interesa iniciar uno',
  },
  {
    id: 'redesEmprendimientoDigital',
    text: "¿Tienes enlaces o redes sociales donde podamos conocer más? (Opcional)",
    type: 'text',
    condition: (data) => data.tieneEmprendimientoDigital !== 'No, pero me interesa iniciar uno',
  },

  // --- SECCIÓN 4: POLÍTICA PÚBLICA ---
  {
    id: 'msg_4',
    text: "✊ SECCIÓN 4: QUIERO INCIDIR EN POLÍTICA PÚBLICA DIGITAL. Esta sección es para todos.",
    type: 'message',
  },
  {
    id: 'problemasInternetAccion',
    text: "Cuando tienes problemas con internet (conexión, costo, acceso), normalmente tú:",
    type: 'select',
    options: [
      'No hago nada',
      'Busco alternativas por mi cuenta (cambio de horario, busco WiFi, comparto datos)',
      'Me organizo con otras personas (familia, amigos, comunidad)',
      'He participado en acciones colectivas (quejas formales, peticiones, iniciativas)'
    ],
    required: true,
  },
  {
    id: 'usoRedesAcciones',
    text: "¿Has usado internet o redes para hacer alguna de estas cosas? (Marca los que apliquen)",
    type: 'multi-select',
    options: [
      'Informarme sobre derechos digitales o acceso a internet',
      'Denunciar o visibilizar violencias en línea',
      'Apoyar causas, campañas o iniciativas',
      'Aprender sobre oportunidades o formación',
      'No he usado internet para eso'
    ],
  },
  {
    id: 'participacionCiudadanaPrevia',
    text: "¿Has participado antes en espacios de participación ciudadana, juvenil o digital?",
    type: 'select',
    options: [
      'Sí, en procesos juveniles o comunitarios',
      'Sí, en temas tecnológicos o digitales',
      'No, pero me gustaría'
    ],
    required: true,
  },
  {
    id: 'perteneceRedJuvenil',
    text: "¿Perteneces a alguna red, colectivo u organización juvenil?",
    type: 'boolean',
    required: true,
  },
  {
    id: 'queRedJuvenil',
    text: "¿A cuál?",
    type: 'text',
    condition: (data) => data.perteneceRedJuvenil === true,
    required: true,
  },
  {
    id: 'temasInteresPoliticaDigital',
    text: "¿Qué temas te interesan más dentro de la política pública digital? (Marca los que apliquen)",
    type: 'multi-select',
    options: [
      'Derechos digitales', 'Protección de datos personales', 'Acceso e inclusión digital',
      'Alfabetización y educación digital', 'Participación en decisiones tecnológicas',
      'Gobernanza digital local', 'Empleo y trabajo en la economía digital / comercio electrónico',
      'Regulación de plataformas', 'Inteligencia artificial y sus impactos', 'Otro'
    ],
    required: true,
  },
  {
    id: 'temasInteresPoliticaDigitalOtro',
    text: "Especifica el otro tema de interés:",
    type: 'text',
    condition: (data) => data.temasInteresPoliticaDigital?.includes('Otro') ?? false,
    required: true,
  },
  {
    id: 'formaContribucionPoliticaDigital',
    text: "¿Cómo te gustaría participar o contribuir en temas de política digital? (Marca los que apliquen)",
    type: 'multi-select',
    options: [
      'Participando en espacios de consulta o diálogo con el gobierno',
      'Haciendo veeduría o seguimiento a políticas digitales',
      'Creando contenido para informar a mi comunidad sobre temas digitales',
      'Representando a jóvenes de mi territorio en espacios de toma de decisión',
      'Formulando propuestas o iniciativas de política pública',
      'Investigando y documentando problemáticas digitales de mi región',
      'Conectando a otros jóvenes con oportunidades y espacios digitales',
      'Aprendiendo más sobre el tema antes de participar activamente',
      'Otro'
    ],
    required: true,
  },
  {
    id: 'formaContribucionPoliticaDigitalOtra',
    text: "Especifica la otra forma de contribución:",
    type: 'text',
    condition: (data) => data.formaContribucionPoliticaDigital?.includes('Otro') ?? false,
    required: true,
  },

  {
    id: 'outro',
    text: "¡Hemos terminado! Gracias por ser parte de este proceso. Al enviar tus respuestas, autorizas a la OIT y al UNFPA a contactarte para fines relacionados con estas iniciativas. La información será tratada conforme a la Política de Privacidad de las Naciones Unidas. ¿Deseas enviar tus datos ahora?",
    type: 'boolean',
    required: true,
  }
];
