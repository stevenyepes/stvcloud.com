export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

/** A string in both languages. */
export type L10n = Record<Lang, string>;

export const ui = {
  es: {
    'meta.title': 'Steven Yepes · Ingeniero Cloud e IA en Colombia | AWS',
    'meta.description': 'Steven Yepes, Senior Cloud & AI Engineer y Tech Lead en Colombia. Ayudo a las empresas a adoptar AWS e IA con seguridad y compliance.',
    'nav.impact': 'Impacto',
    'nav.path': 'Trayectoria',
    'nav.projects': 'Proyectos',
    'nav.channel': 'YouTube',
    'nav.contact': 'Hablemos',
    'nav.lang': 'Idioma',
    'hero.cta': 'Escríbeme por LinkedIn',
    'hero.work': 'Ver mis proyectos',
    'hero.scene': 'Ulises atado al mástil de su nave, rodeado por las sirenas mientras su tripulación rema',
    'impact.title': 'Experiencia en AWS, IA y seguridad',
    'pantheon.title': 'Proyectos de IA y open source',
    'pantheon.others': 'Otros repositorios',
    'pantheon.lede': 'Herramientas que construyo para mi propio trabajo. Sus nombres vienen de la mitología griega, y cada mito da una pista de lo que hacen.',
    'project.back': 'Ver los demás proyectos',
    'status.active': 'activo',
    'status.prerelease': 'en pruebas',
    'status.private': 'privado',
    'path.vendor': 'Cliente:',
    'path.title': 'Mi trayectoria hasta hoy',
    'path.more': 'Ver detalles',
    'path.present': 'hoy',
    'certs.title': 'Certificaciones',
    'langs.title': 'Idiomas',
    'channel.title': 'YouTube',
    'channel.lede': 'Videos en español sobre cómo trabajo con agentes de IA, infraestructura y mi laboratorio en casa.',
    'channel.subscribe': 'Ver en YouTube',
    'channel.empty': 'Mira los videos directamente en el canal.',
    'contact.title': '¿Necesitas ayuda con nube, IA o seguridad? Hablemos.',
    'notFound.label': '404 · perdido en el laberinto',
    'notFound.title': 'Aquí no hay nada.',
    'notFound.back': 'Sigue el hilo de vuelta:',
    'notFound.home': 'inicio',
    'footer.built': 'hecho con astro · desplegado en cloudflare',
  },
  en: {
    'meta.title': 'Steven Yepes · Senior Cloud & AI Engineer | AWS, Colombia',
    'meta.description': 'Steven Yepes, Senior Cloud & AI Engineer and Tech Lead in Colombia. I help companies adopt AWS and AI securely and in line with compliance.',
    'nav.impact': 'Impact',
    'nav.path': 'Experience',
    'nav.projects': 'Projects',
    'nav.channel': 'YouTube',
    'nav.contact': 'Let’s talk',
    'nav.lang': 'Language',
    'hero.cta': 'Message me on LinkedIn',
    'hero.work': 'See my projects',
    'hero.scene': 'Odysseus tied to the mast of his ship, surrounded by the Sirens while his crew rows',
    'impact.title': 'AWS, AI and security expertise',
    'pantheon.title': 'AI and open source projects',
    'pantheon.others': 'Other repos',
    'pantheon.lede': 'Tools I build for my own workflow. Their names come from Greek myths, in Spanish form, and each myth hints at what the tool does.',
    'project.back': 'See the other projects',
    'status.active': 'active',
    'status.prerelease': 'pre-release',
    'status.private': 'private',
    'path.vendor': 'Client:',
    'path.title': 'My path so far',
    'path.more': 'See details',
    'path.present': 'present',
    'certs.title': 'Certifications',
    'langs.title': 'Languages',
    'channel.title': 'YouTube',
    'channel.lede': 'Videos in Spanish about how I work with AI agents, infrastructure and my homelab.',
    'channel.subscribe': 'Watch on YouTube',
    'channel.empty': 'Watch the videos directly on the channel.',
    'contact.title': 'Need help with cloud, AI or security? Let’s talk.',
    'notFound.label': '404 · lost in the labyrinth',
    'notFound.title': 'There is nothing here.',
    'notFound.back': 'Follow the thread back:',
    'notFound.home': 'home',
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

export const homePaths: L10n = { es: homePath('es'), en: homePath('en') };
