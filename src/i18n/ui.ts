export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

/** A string in both languages. */
export type L10n = Record<Lang, string>;

export const ui = {
  es: {
    'meta.description': 'Hoja de vida, proyectos open source y canal de Steven Yepes.',
    'nav.about': 'Perfil',
    'nav.experience': 'Experiencia',
    'nav.projects': 'Proyectos',
    'nav.channel': 'Canal',
    'nav.contact': 'Contacto',
    'cta.pdf': 'Descargar CV (PDF)',
    'about.title': 'Perfil',
    'experience.title': 'Experiencia',
    'experience.present': 'Actualidad',
    'skills.title': 'Habilidades',
    'education.title': 'Educación',
    'certs.title': 'Certificaciones',
    'langs.title': 'Idiomas',
    'projects.title': 'Proyectos open source',
    'projects.more': 'Ver todos en GitHub',
    'projects.updated': 'Actualizado',
    'private.title': 'Trabajo en repositorios privados',
    'private.note': 'Proyectos alojados en mi GitLab privado; el código no es público.',
    'channel.title': 'Canal de YouTube',
    'channel.subscribe': 'Suscríbete a @stvcloud',
    'channel.empty': 'Mira los videos directamente en el canal.',
    'contact.title': 'Contacto',
    'footer.built': 'Sitio estático hecho con Astro.',
  },
  en: {
    'meta.description': 'Resume, open source projects and channel of Steven Yepes.',
    'nav.about': 'Profile',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.channel': 'Channel',
    'nav.contact': 'Contact',
    'cta.pdf': 'Download resume (PDF)',
    'about.title': 'Profile',
    'experience.title': 'Experience',
    'experience.present': 'Present',
    'skills.title': 'Skills',
    'education.title': 'Education',
    'certs.title': 'Certifications',
    'langs.title': 'Languages',
    'projects.title': 'Open source projects',
    'projects.more': 'See all on GitHub',
    'projects.updated': 'Updated',
    'private.title': 'Work in private repositories',
    'private.note': 'Projects hosted on my private GitLab; the code is not public.',
    'channel.title': 'YouTube channel',
    'channel.subscribe': 'Subscribe to @stvcloud',
    'channel.empty': 'Watch the videos directly on the channel.',
    'contact.title': 'Contact',
    'footer.built': 'Static site built with Astro.',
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
