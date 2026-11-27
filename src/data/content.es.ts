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
};

export default content;
