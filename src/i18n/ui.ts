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
    'nav.projects': 'Panteón',
    'nav.channel': 'Canal',
    'nav.contact': 'Hablemos',
    'nav.lang': 'Idioma',
    'hero.cta': 'Escríbeme por LinkedIn',
    'hero.work': 'Ver lo que construyo',
    'hero.constellation': 'Ideas antiguas unidas a prácticas de hoy',
    'impact.title': 'Lo que aporto a tu empresa',
    'pantheon.title': 'Panteón',
    'pantheon.others': 'Otros repos',
    'pantheon.lede': 'Herramientas que construyo para mi propio flujo. Cada una lleva el nombre de un mito, y el mito explica lo que hace.',
    'status.active': 'activo',
    'status.prerelease': 'pre-release',
    'status.private': 'privado',
    'path.vendor': 'Vendor de',
    'path.title': 'El hilo hasta aquí',
    'path.more': 'Qué hice',
    'path.present': 'hoy',
    'certs.title': 'Certificaciones e idiomas',
    'channel.title': 'El canal',
    'channel.lede': 'Cómo trabajo con agentes de IA, infraestructura y mi homelab, contado en video y en español.',
    'channel.subscribe': 'Ver en YouTube',
    'channel.empty': 'Mira los videos directamente en el canal.',
    'contact.title': '¿Qué puntos te falta conectar? Nube, IA o seguridad: hablemos.',
    'footer.built': 'hecho con astro · desplegado en cloudflare',
  },
  en: {
    'meta.description': 'Steven Yepes, Senior Cloud Engineer in Colombia. I help companies adopt AWS and AI with security and compliance. Experience with Bloomberg as a vendor.',
    'nav.impact': 'Impact',
    'nav.path': 'Experience',
    'nav.projects': 'Pantheon',
    'nav.channel': 'Channel',
    'nav.contact': 'Let’s talk',
    'nav.lang': 'Language',
    'hero.cta': 'Message me on LinkedIn',
    'hero.work': 'See what I build',
    'hero.constellation': 'Ancient ideas linked to today’s practices',
    'impact.title': 'What I bring to your company',
    'pantheon.title': 'Pantheon',
    'pantheon.others': 'Other repos',
    'pantheon.lede': 'Tools I build for my own workflow. Each one is named after a myth, and the myth explains what it does.',
    'status.active': 'active',
    'status.prerelease': 'pre-release',
    'status.private': 'private',
    'path.vendor': 'Vendor for',
    'path.title': 'The thread so far',
    'path.more': 'What I did',
    'path.present': 'now',
    'certs.title': 'Certifications and languages',
    'channel.title': 'The channel',
    'channel.lede': 'How I work with AI agents, infrastructure and my homelab, on video and in Spanish.',
    'channel.subscribe': 'Watch on YouTube',
    'channel.empty': 'Watch the videos directly on the channel.',
    'contact.title': 'Which dots are you missing? Cloud, AI or security: let’s talk.',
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
