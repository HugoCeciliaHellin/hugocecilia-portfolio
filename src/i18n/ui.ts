export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const ui = {
  en: {
    'meta.title': 'Hugo Cecilia Hellín — Junior Software Engineer',
    'meta.description':
      'Junior software engineer based in Madrid. Full-stack (backend, frontend, databases), focused on reliable systems and data integrity. Open to work.',
    'meta.ogAlt': 'Hugo Cecilia Hellín — Junior Software Engineer, Madrid',
    'skip': 'Skip to content',
    'status.label': 'Status',
    'status.nominal': 'Nominal',
    'status.open': 'Open to work',
    'status.city': 'Madrid',
    'status.clock': 'Local time in Madrid',
    'role': 'Junior Software Engineer',
    'photo.alt': 'Portrait of Hugo Cecilia Hellín smiling, wearing a navy T-shirt',
    'tagline':
      'I build full-stack systems where reliability and data integrity are not optional.',
    'nav.label': 'Sections',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.education': 'Education',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'cv.download': 'Download CV (PDF)',
    'lang.label': 'Language',
    'lang.switch': 'Ver en español',
    'links.github': 'GitHub',
    'links.linkedin': 'LinkedIn',
    'links.email': 'Email',
    'email.noscript': 'hugo.cecilia.hellin [at] gmail [dot] com',
    'projects.featured': 'Featured',
    'projects.caseStudy': 'Read the case study',
    'projects.repo': 'Source code',
    'projects.stack': 'Stack',
    'skills.languages': 'Languages',
    'skills.frameworks': 'Frameworks',
    'skills.tools': 'Tools & platforms',
    'skills.spoken': 'Spoken languages',
    'contact.title': 'Let’s talk',
    'contact.body':
      'I’m available immediately for a junior role in a strong engineering team, in Madrid or remote. The fastest way to reach me is email.',
    'contact.cta': 'Send me an email',
    'footer.built': 'Built with Astro · Deployed on Cloudflare',
    'case.back': 'Back to portfolio',
    'case.problem': 'Problem',
    'case.architecture': 'Architecture',
    'case.decisions': 'Key decisions',
    'case.results': 'Results',
    'case.demo': 'Try it: FDIR state machine',
    'case.demoIntro':
      'A simplified, in-browser model of the flight software’s fault-protection logic. Inject faults and watch the spacecraft degrade gracefully; recover it step by step.',
    'case.repo': 'View the repository',
    'case.diagramTitle': 'Asterion One four-layer architecture',
    'demo.inject': 'Inject fault',
    'demo.recover': 'Recover',
    'demo.reset': 'Reset',
    'demo.state': 'Current state',
    'demo.restarts': 'Watchdog restarts',
    'demo.log': 'Event log',
    '404.title': 'Signal lost',
    '404.body': 'This page doesn’t exist or has moved.',
    '404.home': 'Return to base',
  },
  es: {
    'meta.title': 'Hugo Cecilia Hellín — Ingeniero de Software Junior',
    'meta.description':
      'Ingeniero de software junior en Madrid. Full-stack (backend, frontend, bases de datos), centrado en sistemas fiables e integridad de datos. Disponible.',
    'meta.ogAlt': 'Hugo Cecilia Hellín — Ingeniero de Software Junior, Madrid',
    'skip': 'Saltar al contenido',
    'status.label': 'Estado',
    'status.nominal': 'Nominal',
    'status.open': 'Disponible',
    'status.city': 'Madrid',
    'status.clock': 'Hora local en Madrid',
    'role': 'Ingeniero de Software Junior',
    'photo.alt': 'Retrato de Hugo Cecilia Hellín sonriendo, con camiseta azul marino',
    'tagline':
      'Construyo sistemas full-stack en los que la fiabilidad y la integridad de los datos no son opcionales.',
    'nav.label': 'Secciones',
    'nav.about': 'Sobre mí',
    'nav.projects': 'Proyectos',
    'nav.experience': 'Experiencia',
    'nav.education': 'Formación',
    'nav.skills': 'Habilidades',
    'nav.contact': 'Contacto',
    'cv.download': 'Descargar CV (PDF)',
    'lang.label': 'Idioma',
    'lang.switch': 'View in English',
    'links.github': 'GitHub',
    'links.linkedin': 'LinkedIn',
    'links.email': 'Correo',
    'email.noscript': 'hugo.cecilia.hellin [arroba] gmail [punto] com',
    'projects.featured': 'Destacado',
    'projects.caseStudy': 'Leer el caso de estudio',
    'projects.repo': 'Código fuente',
    'projects.stack': 'Tecnologías',
    'skills.languages': 'Lenguajes',
    'skills.frameworks': 'Frameworks',
    'skills.tools': 'Herramientas y plataformas',
    'skills.spoken': 'Idiomas',
    'contact.title': 'Hablemos',
    'contact.body':
      'Estoy disponible de inmediato para un puesto junior en un buen equipo de ingeniería, en Madrid o en remoto. La forma más rápida de contactarme es por correo.',
    'contact.cta': 'Escríbeme un correo',
    'footer.built': 'Hecho con Astro · Desplegado en Cloudflare',
    'case.back': 'Volver al portfolio',
    'case.problem': 'El problema',
    'case.architecture': 'Arquitectura',
    'case.decisions': 'Decisiones clave',
    'case.results': 'Resultados',
    'case.demo': 'Pruébalo: máquina de estados FDIR',
    'case.demoIntro':
      'Un modelo simplificado, en el navegador, de la lógica de protección ante fallos del software de vuelo. Inyecta fallos, observa cómo el satélite se degrada de forma controlada y recupéralo paso a paso.',
    'case.repo': 'Ver el repositorio',
    'case.diagramTitle': 'Arquitectura de cuatro capas de Asterion One',
    'demo.inject': 'Inyectar fallo',
    'demo.recover': 'Recuperar',
    'demo.reset': 'Reiniciar',
    'demo.state': 'Estado actual',
    'demo.restarts': 'Reinicios del watchdog',
    'demo.log': 'Registro de eventos',
    '404.title': 'Señal perdida',
    '404.body': 'Esta página no existe o se ha movido.',
    '404.home': 'Volver a la base',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export function useTranslations(lang: Locale) {
  return (key: UiKey): string => ui[lang][key] ?? ui[defaultLocale][key];
}

export function otherLocale(lang: Locale): Locale {
  return lang === 'en' ? 'es' : 'en';
}

export const cvFile: Record<Locale, string> = {
  en: '/cv/CvHugoCecilia.pdf',
  es: '/cv/CvHugoCecilia_ES.pdf',
};
