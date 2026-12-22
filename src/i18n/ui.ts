export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

/** A string in both languages. */
export type L10n = Record<Lang, string>;

export const ui = {
  es: {
    'meta.description': 'Steven Yepes, Senior Cloud Engineer en Medellín. Ayudo a empresas a adoptar AWS e IA con seguridad y compliance. Experiencia con Bloomberg como vendor.',
    'nav.impact': 'Impacto',
    'nav.path': 'Trayectoria',
    'nav.projects': 'Proyectos',
    'nav.channel': 'Canal',
    'nav.contact': 'Contacto',
    'nav.lang': 'Idioma',
    'status.open': 'abierto a remoto',
    'hero.location': '~/medellín, co · utc−5',
    'whoami.role': 'rol',
    'whoami.experience': 'experiencia',
    'whoami.client': 'cliente',
    'whoami.stack': 'stack',
    'whoami.building': 'construyendo',
    'impact.eyebrow': '01 · impacto',
    'impact.title': 'Lo que aporto a tu empresa',
    'pantheon.eyebrow': '03 · open source',
    'pantheon.title': 'Panteón',
    'pantheon.lede': 'Herramientas que construyo para mi propio flujo. Cada una lleva el nombre de un mito, y el mito explica lo que hace.',
    'status.active': 'activo',
    'status.prerelease': 'pre-release',
    'status.private': 'privado',
    'pantheon.privateRepo': 'gitlab privado',
    'path.vendor': 'Vendor de',
    'path.eyebrow': '02 · el hilo',
    'path.title': 'Trayectoria',
    'path.present': 'hoy',
    'path.start': 'inicio',
    'path.education': 'educación',
    'stack.title': 'Habilidades',
    'certs.title': 'Certificaciones',
    'langs.title': 'Idiomas',
    'channel.eyebrow': '04 · @stvcloud',
    'channel.title': 'El canal',
    'channel.lede': 'Cómo trabajo con agentes de IA, infraestructura y mi homelab, contado en video y en español.',
    'channel.subscribe': 'Suscríbete',
    'channel.empty': 'Mira los videos directamente en el canal.',
    'contact.eyebrow': '05 · contacto',
    'contact.title': '¿Nube, IA\no seguridad?',
    'contact.cta': 'Hablemos.',
    'footer.built': 'hecho con astro · desplegado en cloudflare',
  },
  en: {
    'meta.description': 'Steven Yepes, Senior Cloud Engineer in Colombia. I help companies adopt AWS and AI with security and compliance. Experience with Bloomberg as a vendor.',
    'nav.impact': 'Impact',
    'nav.path': 'Experience',
    'nav.projects': 'Projects',
    'nav.channel': 'Channel',
    'nav.contact': 'Contact',
    'nav.lang': 'Language',
    'status.open': 'open to remote',
    'hero.location': '~/medellín, co · utc−5',
    'whoami.role': 'role',
    'whoami.experience': 'experience',
    'whoami.client': 'client',
    'whoami.stack': 'stack',
    'whoami.building': 'building',
    'impact.eyebrow': '01 · impact',
    'impact.title': 'What I bring to your company',
    'pantheon.eyebrow': '03 · open source',
    'pantheon.title': 'Pantheon',
    'pantheon.lede': 'Tools I build for my own workflow. Each one is named after a myth, and the myth explains what it does.',
    'status.active': 'active',
    'status.prerelease': 'pre-release',
    'status.private': 'private',
    'pantheon.privateRepo': 'private gitlab',
    'path.vendor': 'Vendor for',
    'path.eyebrow': '02 · the thread',
    'path.title': 'Experience',
    'path.present': 'now',
    'path.start': 'start',
    'path.education': 'education',
    'stack.title': 'Skills',
    'certs.title': 'Certifications',
    'langs.title': 'Languages',
    'channel.eyebrow': '04 · @stvcloud',
    'channel.title': 'The channel',
    'channel.lede': 'How I work with AI agents, infrastructure and my homelab, on video and in Spanish.',
    'channel.subscribe': 'Subscribe',
    'channel.empty': 'Watch the videos directly on the channel.',
    'contact.eyebrow': '05 · contact',
    'contact.title': 'Cloud, AI\nor security?',
    'contact.cta': 'Let’s talk.',
    'footer.built': 'built with astro · deployed on cloudflare',
  },
} as const;

export type UiKey = keyof (typeof ui)['es'];

export function useTranslations(lang: Lang) {
  return (key: UiKey) => ui[lang][key] ?? ui[defaultLang][key];
}

/** Path of the home page in a given language. */
export function homePath(lang: Lang) {
  return lang === defaultLang ? '/' : `/${lang}/`;
}
