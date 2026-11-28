import type { Content } from './types';
import { repos, skills } from './shared';

const content: Content = {
  about: [
    'Soy ingeniero de software formado en España y en Reino Unido, y trabajo en todo el stack: servicios backend, frontends y las bases de datos que hay debajo.',
    'Me atraen los sistemas en los que la fiabilidad y la integridad de los datos son lo esencial, no un añadido, y los problemas con un componente cuantitativo, en los que se puede medir si el diseño funciona de verdad.',
    'Vivo en Madrid, tengo disponibilidad inmediata y busco un puesto junior en un buen equipo de ingeniería, donde pueda seguir aprendiendo de gente a la que le importa hacer las cosas bien.',
  ],
  projects: [
    {
      slug: 'asterion-one',
      name: 'Asterion One',
      context: 'Simulador de operaciones de satélite · Trabajo de Fin de Grado · 2025–2026',
      summary:
        'Una misión de satélite a escala de escritorio: software de vuelo en Python, segmento de tierra en Node.js sobre PostgreSQL, consola de operador en React y gemelo digital en NumPy, funcionando como un único sistema sobre hardware convencional.',
      highlights: [
        'Telemetría store-and-forward de tipo DTN sobre WebSockets: cola en disco, IDs de secuencia y ACKs acumulativos reenvían todo lo retenido durante los cortes de enlace; cero mensajes perdidos o duplicados en las pruebas de inyección de fallos.',
        'Máquina de estados FDIR (BOOT / NOMINAL / SAFE / CRITICAL): recuperación a SAFE y escalado a CRITICAL verificados en reinicios simulados.',
        'Modelo térmico RC de primer orden en el gemelo digital que avisa con más de 15 minutos de antelación, explicando el motivo en lenguaje natural.',
        '374 tests automáticos (pytest + Jest) ejecutándose en CI con GitHub Actions.',
      ],
      stack: ['Python', 'NumPy', 'Node.js', 'WebSockets', 'React', 'PostgreSQL', 'Docker'],
      repo: repos.asterion,
      caseStudy: 'projects/asterion-one/',
      featured: true,
    },
    {
      slug: 'padeliox',
      name: 'Padeliox',
      context: 'Plataforma de reservas de pistas de pádel · Proyecto final de CFGS (individual) · 2025',
      summary:
        'Una plataforma completa de reservas de pistas de pádel, con cuentas de usuario, pagos reales en modo prueba y panel de administración, desarrollada de principio a fin por mi cuenta.',
      highlights: [
        'API REST (MVC, Sequelize, MySQL 8) para usuarios, pistas, reservas y pagos.',
        'Stripe Checkout: la reserva solo se crea después de que el servidor compruebe que la sesión está pagada, y las confirmaciones repetidas devuelven la reserva existente en lugar de duplicarla.',
        'Tokens JWT de acceso + refresco (los de refresco se guardan en el servidor y se revocan al cerrar sesión) y contraseñas con bcrypt.',
        'Control de solapamientos que rechaza las reservas en conflicto con HTTP 409.',
      ],
      stack: ['Node.js', 'Express', 'React', 'MySQL', 'Stripe'],
      repo: repos.padeliox,
      caseStudy: 'projects/padeliox/',
      featured: true,
    },
  ],
  experience: [
    {
      role: 'Ingeniero de Software en prácticas',
      company: 'Getecom',
      companyNote: 'Telecomunicaciones',
      location: 'Madrid',
      period: 'feb. – jun. 2025',
      datetime: { start: '2025-02', end: '2025-06' },
      bullets: [
        'Desarrollé paneles internos de monitorización de red (Python, Django, React) que ofrecen una vista unificada del estado y las métricas de los dispositivos.',
        'Implementé y optimicé las APIs REST en Django que sirven la telemetría de red a esos paneles.',
        'Escribí tests unitarios y de integración para que los despliegues en preproducción fueran estables.',
      ],
    },
  ],
  education: [
    {
      title: 'BSc (Hons) Software Engineering — First Class Honours (máxima calificación)',
      school: 'York St John University',
      location: 'York, Reino Unido',
      period: 'sep. 2025 – jun. 2026',
      details: [
        'Acceso directo al último curso.',
        'Asignaturas: Seguridad y cumplimiento en la nube, Seguridad de software y web, Pruebas de software, Internet de las cosas.',
      ],
    },
    {
      title: 'Técnico Superior en Desarrollo de Aplicaciones Web (CFGS DAW, MECU 5)',
      school: 'Instituto Nebrija',
      location: 'Madrid',
      period: 'sep. 2023 – jun. 2025',
      details: ['Nota media: 8,23 / 10.'],
    },
  ],
  skills: {
    ...skills,
    spoken: ['Español — nativo', 'Inglés — competencia profesional plena'],
  },
  asterion: {
    title: 'Asterion One',
    subtitle: 'Una misión de satélite a escala de escritorio: software de vuelo resiliente, enlaces intermitentes y un gemelo digital predictivo.',
    description:
      'Caso de estudio: Asterion One, simulador de operaciones de satélite con software de vuelo en Python, segmento de tierra en Node.js/PostgreSQL, consola en React y gemelo digital en NumPy.',
    problem: [
      'El software que mantiene vivo un satélite tiene que lidiar con cosas que casi ninguna aplicación web ve: el enlace con tierra desaparece durante gran parte de la órbita, un proceso caído no se puede arreglar a mano y los operadores necesitan saber que va a haber un problema antes de que ocurra, y por qué.',
      'Los simuladores de misión industriales con los que se forma a los ingenieros cuestan cifras de seis o siete dígitos, mientras que las herramientas open source están fragmentadas. Mi TFG se preguntaba cuánto de ese rigor operativo se puede reproducir en una máquina tipo Raspberry Pi usando solo herramientas open source.',
    ],
    layers: [
      {
        name: 'Software de vuelo',
        tech: 'Python 3.11 · systemd',
        text: 'Máquina de estados FDIR, recuperación por watchdog, generación de telemetría, cola en disco y verificación de comandos con Ed25519.',
      },
      {
        name: 'Segmento de tierra',
        tech: 'Node.js · Express · PostgreSQL',
        text: 'API REST y pasarela WebSocket, planificación de comandos y un log de auditoría con hash encadenado, a prueba de manipulaciones.',
      },
      {
        name: 'Consola de operador',
        tech: 'React · Vite',
        text: 'Cinco vistas de panel, entre ellas un planificador de ventanas de contacto y firma de comandos en el navegador.',
      },
      {
        name: 'Gemelo digital',
        tech: 'Python · NumPy',
        text: 'Modelos de primer orden (térmico RC y estado de carga) que predicen 30 minutos hacia delante y explican cada alerta.',
      },
    ],
    decisions: [
      {
        title: 'Semántica DTN sin la pila pesada',
        text: 'En lugar de implementar el Bundle Protocol completo, la telemetría pasa por una cola FIFO persistente en disco con IDs de secuencia crecientes. Tierra confirma con ACKs acumulativos, así que tras un corte el satélite simplemente reenvía todo lo posterior al último ACK, y los duplicados se descartan por número de secuencia.',
      },
      {
        title: 'Una máquina de estados explícita y testeable',
        text: 'La protección ante fallos es una máquina de cuatro estados (BOOT, NOMINAL, SAFE, CRITICAL) con transiciones con nombre. Si el proceso muere, systemd lo reinicia directamente en SAFE; si los reinicios del watchdog se repiten, se escala a CRITICAL en lugar de entrar en un bucle infinito.',
      },
      {
        title: 'Física antes que cajas negras',
        text: 'El gemelo digital usa un modelo térmico RC de primer orden en lugar de un modelo de ML opaco, de modo que cada alerta llega con una explicación causal: carga, pendiente de temperatura, umbral y hora prevista del fallo.',
      },
      {
        title: 'Evidencia que se puede volver a ejecutar',
        text: 'Un CLI de inyección de fallos (corte de red, matar el proceso, firma inválida, pico térmico) dirige cada experimento, y cada resultado se reproduce con comandos documentados, respaldado por suites de pytest y Jest en CI.',
      },
    ],
    results: [
      { value: '0', label: 'mensajes perdidos o duplicados durante un corte simulado de 120 s (20 encolados, 20 reenviados)' },
      { value: '215 ms', label: 'latencia p95 de comandos, frente a un requisito de 2.000 ms' },
      { value: '15,6 ms', label: 'para volver a SAFE tras matar el proceso de vuelo (requisito: ≤ 3 s)' },
      { value: '≥ 15 min', label: 'de antelación en el aviso de fallo térmico en los tests de validación, con explicación legible' },
      { value: '374', label: 'tests automáticos sobre ~12.000 líneas de código' },
    ],
    resultsNote:
      'Tres de los cuatro escenarios de inyección de fallos pasaron sin incidencias. El de comandos firmados quedó como parcial: la cadena de auditoría siguió siendo válida, pero la prueba destapó una carencia de observabilidad distribuida que documenté como hallazgo en lugar de ocultarla.',
    stack: ['Python', 'NumPy', 'Node.js', 'Express', 'WebSockets', 'React', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    repo: repos.asterion,
  },
  padeliox: {
    title: 'Padeliox',
    context: 'Plataforma de reservas de pistas de pádel · Proyecto final de CFGS (individual) · 2025',
    subtitle: 'Una plataforma full-stack de reservas de pistas de pádel, con pago online, dos roles y reservas sin solapamientos.',
    description:
      'Caso de estudio: Padeliox, plataforma de reservas de pistas de pádel desarrollada en solitario con Node.js, Express, Sequelize, MySQL, React y Stripe.',
    problem: [
      'El pádel es uno de los deportes que más crece en España, pero muchos clubes siguen gestionando las reservas por teléfono, con hojas de cálculo o en una agenda en papel. Así es difícil saber qué pistas están libres en tiempo real, aparecen reservas duplicadas y el cobro sigue siendo manual.',
      'Padeliox es mi respuesta desde el CFGS de Desarrollo de Aplicaciones Web: una única plataforma web en la que los jugadores se registran, consultan qué pistas están libres, reservan una franja y pagan online, y en la que el club puede ver y exportar todas las próximas reservas.',
    ],
    layers: [
      {
        name: 'Frontend',
        tech: 'React · React Router v6 · Axios',
        text: 'SPA responsive con un AuthContext para la sesión y un cliente Axios central cuyos interceptores añaden el JWT y muestran errores de red comprensibles.',
      },
      {
        name: 'API REST',
        tech: 'Node.js · Express',
        text: 'Estructura MVC (rutas, controladores y servicios) con middlewares para autenticación JWT, rutas solo para organizadores y limitación de peticiones.',
      },
      {
        name: 'Base de datos',
        tech: 'MySQL 8 · Sequelize',
        text: 'Modelo relacional con claves foráneas y borrado en cascada, para que cada reserva apunte siempre a un usuario y una pista reales.',
      },
      {
        name: 'Pagos',
        tech: 'Stripe Checkout (modo prueba)',
        text: 'El servidor crea la sesión de Checkout y después la verifica con Stripe antes de que exista ninguna reserva.',
      },
    ],
    dataModelIntro:
      'Tres tablas sostienen el dominio: un usuario hace muchas reservas, una pista recibe muchas reservas y cada reserva puede estar respaldada por un pago de Stripe.',
    dataModelNote:
      'Simplificado a partir de mis diagramas entidad–relación originales. El pago no se duplica en MySQL: la reserva guarda el id del PaymentIntent y Stripe sigue siendo la fuente de verdad del dinero.',
    useCases: [
      {
        actor: 'Jugador',
        items: [
          'Registrarse, iniciar y cerrar sesión',
          'Consultar pistas y franjas horarias libres',
          'Reservar una pista y pagarla con Stripe',
          'Ver reservas próximas y pasadas; editarlas o cancelarlas',
          'Registrar resultados de partidos y ver estadísticas propias',
        ],
      },
      {
        actor: 'Organizador del club',
        items: ['Ver todas las reservas del club', 'Exportar las próximas reservas a CSV'],
      },
    ],
    paymentFlow: [
      'El jugador elige pista y franja; la API consulta el precio de la pista en el servidor (sin fiarse del cliente) y crea una sesión de Stripe Checkout con los datos de la reserva en sus metadatos.',
      'El jugador paga en la página alojada por Stripe y vuelve a la web con el id de la sesión.',
      'La API recupera esa sesión desde Stripe. Si no está pagada, responde 402 y no se crea nada.',
      'Si ya existe una reserva del mismo usuario, pista y franja, devuelve esa reserva (200) en lugar de crear otra.',
      'Si no, comprueba solapamientos y crea la reserva (201) guardando el id del PaymentIntent, o responde 409 si la franja se ha ocupado mientras tanto.',
    ],
    decisions: [
      {
        title: 'Verificar el pago en el servidor',
        text: 'La redirección de éxito por sí sola no demuestra nada. La reserva solo se crea después de que el backend recupere la sesión de Checkout desde Stripe y vea payment_status = paid; los datos de la reserva salen de los metadatos de la sesión, no del navegador.',
      },
      {
        title: 'Confirmación idempotente',
        text: 'Recargar la página de éxito o repetir una petición no puede generar dos reservas. La confirmación busca primero una reserva idéntica y, si existe, la devuelve.',
      },
      {
        title: 'Tokens de acceso + refresco con revocación en servidor',
        text: 'Tokens de acceso que caducan a las 10 horas y un token de refresco de 7 días. El de refresco se guarda en el registro del usuario y tiene que coincidir en cada renovación; al cerrar sesión se borra, así que un token robado deja de funcionar. Las contraseñas se guardan con bcrypt.',
      },
      {
        title: 'Un solapamiento es un conflicto, no un error',
        text: 'Dos reservas chocan cuando una empieza antes de que termine la otra y termina después de que empiece. Esa comprobación se hace al crear y al editar, y el choque se responde con HTTP 409 para que la interfaz pida al jugador otra franja.',
      },
    ],
    testing: [
      'Probado de extremo a extremo a mano en entorno local: registro e inicio de sesión, reserva, edición, cancelación, vista del organizador y exportación a CSV.',
      'Pagos probados en modo test de Stripe con tarjetas de prueba, incluidas confirmaciones repetidas e intentos de reservar una franja ya ocupada.',
      'Este proyecto no tiene suite de tests automáticos. Esa carencia es justo lo que corregí en el siguiente: Asterion One tiene 374 tests automáticos en CI.',
    ],
    results: [
      { value: '409', label: 'ante cualquier reserva solapada, tanto al crear como al editar' },
      { value: '1', label: 'reserva por sesión de Stripe pagada: las confirmaciones repetidas devuelven la existente' },
      { value: '2', label: 'roles con permisos distintos: jugador y organizador del club' },
      { value: '7 d', label: 'de vida del token de refresco, guardado en servidor y revocado al cerrar sesión' },
    ],
    lessons: [
      'Las zonas horarias muerden: las fechas de JavaScript van en UTC por defecto y desplazaban las franjas en la interfaz. Lo resolví fijando la zona horaria de la base de datos y formateando siempre fechas ISO locales.',
      'Todo lo que toca dinero tiene que ser idempotente y verificarse en el servidor desde el primer día.',
      'Las pruebas manuales no escalan. La próxima vez, tests primero, que es como planteé Asterion One.',
    ],
    stack: ['Node.js', 'Express', 'Sequelize', 'MySQL 8', 'React', 'React Router', 'Axios', 'Stripe', 'JWT', 'bcrypt'],
    repo: repos.padeliox,
  },
};

export default content;
