export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

/** A string in both languages. */
export type L10n = Record<Lang, string>;

export const ui = {
  es: {
    'meta.description': 'Hoja de vida, proyectos open source y canal de Steven Yepes, Senior Cloud Engineer.',
    'nav.projects': 'Proyectos',
    'nav.path': 'Trayectoria',
    'nav.channel': 'Canal',
    'nav.contact': 'Contacto',
    'nav.lang': 'Idioma',
    'status.open': 'abierto a remoto',
    'hero.location': '~/medellín, co · utc−5',
    'cta.pdf': 'Descargar CV',
    'whoami.role': 'rol',
    'whoami.experience': 'experiencia',
    'whoami.stack': 'stack',
    'whoami.building': 'construyendo',
    'pantheon.eyebrow': '01 · open source',
    'pantheon.title': 'Panteón',
    'pantheon.lede': 'Herramientas que construyo para mi propio flujo. Cada una lleva el nombre de un mito, y el mito explica lo que hace.',
    'status.active': 'activo',
    'status.prerelease': 'pre-release',
    'status.private': 'privado',
    'pantheon.privateRepo': 'gitlab privado',
    'path.eyebrow': '02 · el hilo',
    'path.title': 'Trayectoria',
    'path.present': 'hoy',
    'path.start': 'inicio',
    'path.education': 'educación',
    'stack.title': 'Stack',
    'certs.title': 'Certificaciones',
    'langs.title': 'Idiomas',
    'channel.eyebrow': '03 · @stvcloud',
    'channel.title': 'El canal',
    'channel.lede': 'Cómo trabajo con agentes de IA, infraestructura y mi homelab, contado en video y en español.',
    'channel.subscribe': 'Suscríbete',
    'channel.empty': 'Mira los videos directamente en el canal.',
    'contact.eyebrow': '04 · contacto',
    'contact.title': '¿Migración a la nube,\nplataforma o agentes?',
    'contact.cta': 'Hablemos.',
    'footer.built': 'hecho con astro · desplegado en cloudflare',
  },
  en: {
    'meta.description': 'Resume, open source projects and channel of Steven Yepes, Senior Cloud Engineer.',
    'nav.projects': 'Projects',
    'nav.path': 'Experience',
    'nav.channel': 'Channel',
    'nav.contact': 'Contact',
    'nav.lang': 'Language',
    'status.open': 'open to remote',
    'hero.location': '~/medellín, co · utc−5',
    'cta.pdf': 'Download resume',
    'whoami.role': 'role',
    'whoami.experience': 'experience',
    'whoami.stack': 'stack',
    'whoami.building': 'building',
    'pantheon.eyebrow': '01 · open source',
    'pantheon.title': 'Pantheon',
    'pantheon.lede': 'Tools I build for my own workflow. Each one is named after a myth, and the myth explains what it does.',
    'status.active': 'active',
    'status.prerelease': 'pre-release',
    'status.private': 'private',
    'pantheon.privateRepo': 'private gitlab',
    'path.eyebrow': '02 · the thread',
    'path.title': 'Experience',
    'path.present': 'now',
    'path.start': 'start',
    'path.education': 'education',
    'stack.title': 'Stack',
    'certs.title': 'Certifications',
    'langs.title': 'Languages',
    'channel.eyebrow': '03 · @stvcloud',
    'channel.title': 'The channel',
    'channel.lede': 'How I work with AI agents, infrastructure and my homelab, on video and in Spanish.',
    'channel.subscribe': 'Subscribe',
    'channel.empty': 'Watch the videos directly on the channel.',
    'contact.eyebrow': '04 · contact',
    'contact.title': 'Cloud migration,\nplatform or agents?',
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
