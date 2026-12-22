import type { L10n } from '../i18n/ui';

/**
 * Datos de la hoja de vida. Todo lo marcado con TODO es texto de relleno:
 * reemplázalo con tu información real (p. ej. desde tu perfil de LinkedIn).
 */

export const profile = {
  name: 'Jhonatan Steven Yepes',
  headline: {
    es: 'Ingeniero de software · Cloud, DevOps y agentes de IA',
    en: 'Software engineer · Cloud, DevOps and AI agents',
  } satisfies L10n,
  location: 'Medellín, Colombia',
  summary: {
    es: 'Ingeniero de software enfocado en usar la tecnología para generar un impacto positivo. Trabajo en infraestructura cloud, automatización y herramientas para orquestar agentes de IA, y comparto lo que aprendo en mi canal. TODO: ajusta este resumen.',
    en: 'Software engineer focused on using technology to drive positive change. I work on cloud infrastructure, automation and tools to orchestrate AI agents, and I share what I learn on my channel. TODO: adjust this summary.',
  } satisfies L10n,
  links: {
    github: 'https://github.com/stevenyepes',
    linkedin: 'https://www.linkedin.com/in/stevenyepes',
    youtube: 'https://www.youtube.com/@stvcloud',
  },
  /** TODO: pon un correo público si quieres que te contacten por ahí. */
  email: '',
};

export interface Job {
  role: L10n;
  company: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM; vacío = actualidad
  bullets: L10n[];
}

// TODO: reemplaza con tu experiencia real (más reciente primero).
export const experience: Job[] = [
  {
    role: { es: 'TODO: Cargo actual', en: 'TODO: Current role' },
    company: 'TODO: Empresa',
    start: '2023-01',
    bullets: [
      { es: 'TODO: Logro con impacto medible.', en: 'TODO: Achievement with measurable impact.' },
      { es: 'TODO: Tecnologías y responsabilidades.', en: 'TODO: Technologies and responsibilities.' },
    ],
  },
  {
    role: { es: 'TODO: Cargo anterior', en: 'TODO: Previous role' },
    company: 'TODO: Empresa',
    start: '2019-01',
    end: '2022-12',
    bullets: [{ es: 'TODO: Logro principal.', en: 'TODO: Main achievement.' }],
  },
];

export interface Study {
  title: L10n;
  school: string;
  year: string;
}

// TODO: verifica título, institución y año.
export const education: Study[] = [
  {
    title: { es: 'TODO: Ingeniería de Sistemas', en: 'TODO: B.Sc. Systems Engineering' },
    school: 'TODO: Universidad',
    year: 'TODO',
  },
];

// TODO: ajusta a tu stack real.
export const skills: { group: L10n; items: string[] }[] = [
  { group: { es: 'Lenguajes', en: 'Languages' }, items: ['Rust', 'TypeScript', 'Java', 'Scala', 'Python', 'Go'] },
  { group: { es: 'Cloud e infraestructura', en: 'Cloud & infrastructure' }, items: ['AWS', 'Terraform', 'Kubernetes', 'Talos', 'Flux', 'Docker'] },
  { group: { es: 'IA', en: 'AI' }, items: ['Agentes de IA / AI agents', 'Claude Code', 'MCP'] },
];
