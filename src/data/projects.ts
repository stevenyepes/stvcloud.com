import type { L10n } from '../i18n/ui';

export const githubUser = 'stevenyepes';
export const youtubeChannelId = 'UCyFsPT8CLcyNumHRW1NhbwQ'; // @stvcloud

export type Status = 'active' | 'prerelease' | 'private';
export type Figure = 'wheat' | 'labyrinth' | 'river' | 'lyre';
export type Tone = 'indigo' | 'magenta' | 'emerald' | 'amber';

/** Projects with their own page on the site, and its address in each language. */
export const projectPages = {
  demeteo: { es: '/proyectos/demeteo', en: '/en/projects/demeteo' },
} satisfies Record<string, L10n>;

export interface PantheonEntry {
  name: string;
  /** GitHub repo; omit for private projects (no link is shown). */
  repo?: string;
  /** Own page on the site; the card links there instead of GitHub. */
  page?: L10n;
  myth: L10n;
  description: L10n;
  status: Status;
  stack: string[];
  /** Proyecto destacado: ocupa una fila completa. */
  lead?: boolean;
  /** Dibujo del mito, ver ProjectFigure.astro. */
  figure: Figure;
  tone: Tone;
}

/**
 * "Panteón": las herramientas con nombre de mito. La fecha de último push y
 * las estrellas se traen de la API de GitHub al construir el sitio.
 */
export const pantheon: PantheonEntry[] = [
  {
    name: 'Demeteo',
    lead: true,
    repo: 'demeteo',
    page: projectPages.demeteo,
    myth: { es: 'Deméter, la que hace crecer la cosecha', en: 'Demeter, who makes the harvest grow' },
    description: {
      es: 'App de escritorio de código abierto que convierte una idea en cambios de código listos para revisar. Aclara los requisitos contigo, divide el trabajo en tareas y las ejecuta en paralelo con agentes como Claude Code o Codex, en tu equipo o en un servidor. Por defecto, nada se integra sin tu aprobación.',
      en: 'Open-source desktop app that turns an idea into code changes ready for review. It clarifies requirements with you, splits the work into tasks and runs them in parallel with agents like Claude Code or Codex, on your machine or on a server. By default, nothing is merged without your approval.',
    },
    status: 'active',
    stack: ['Rust', 'Tauri', 'React', 'TypeScript'],
    figure: 'wheat',
    tone: 'indigo',
  },
  {
    name: 'Orfeo',
    lead: true,
    myth: { es: 'Orfeo, cuya voz movía las piedras', en: 'Orpheus, whose voice moved the stones' },
    description: {
      es: 'Asistente de voz para Linux que controla todo el escritorio, en español e inglés. Mueve ventanas, abre apps, dicta, pulsa botones y llena campos por su nombre, responde sobre lo que hay en pantalla y encadena varias acciones en una sola orden. Los modelos de voz, lenguaje y visión corren por defecto en tu propio equipo, así que ni tu voz ni tu pantalla salen de él. Las acciones delicadas piden confirmación.',
      en: 'Voice assistant for Linux that controls the whole desktop, in Spanish and English. It moves windows, opens apps, takes dictation, presses buttons and fills in fields by name, answers questions about what’s on screen and chains several actions in a single request. The speech, language and vision models run on your own machine by default, so neither your voice nor your screen leaves it. Sensitive actions ask for confirmation.',
    },
    status: 'private',
    stack: ['Python', 'LLM', 'STT/TTS', 'Hyprland'],
    figure: 'lyre',
    tone: 'amber',
  },
  {
    name: 'Teseo',
    repo: 'teseo',
    myth: { es: 'Teseo y el hilo de Ariadna', en: 'Theseus and Ariadne’s thread' },
    description: {
      es: 'Muestra en qué se va tu atención cuando trabajas con varios agentes de IA a la vez. Registra la actividad de Claude Code y Codex, sin guardar prompts ni código, y calcula cuánto tiempo pasas concentrado o esperando. Funciona sin conexión, en web y Android.',
      en: 'Shows where your attention goes when you work with several AI agents at once. It records Claude Code and Codex activity, without storing prompts or code, and works out how long you spend focused or waiting. Works offline, on web and Android.',
    },
    status: 'active',
    stack: ['TypeScript', 'Expo', 'Rust', 'Supabase'],
    figure: 'labyrinth',
    tone: 'magenta',
  },
  {
    name: 'Leteo',
    repo: 'leteo',
    myth: { es: 'Lete, el río del olvido', en: 'Lethe, the river of forgetting' },
    description: {
      es: 'Limpiador de disco para Arch Linux, diseñado para que borrar sea seguro. Muestra cada archivo o comando antes de ejecutarlo, limita lo que corre como administrador a una lista cerrada de operaciones y al final mide el espacio que de verdad se liberó.',
      en: 'Disk cleaner for Arch Linux, designed to make deleting safe. It shows every file or command before running it, limits what runs as administrator to a closed list of operations, and measures the space actually freed at the end.',
    },
    status: 'active',
    stack: ['Rust', 'Tauri', 'React'],
    figure: 'river',
    tone: 'emerald',
  },
];

/** Otros repos públicos, en filas compactas. */
export const others: { repo: string; description: L10n; tech: string }[] = [
  {
    repo: 'stratos-bar',
    description: {
      es: 'Paleta de comandos moderna para Linux, con IA local o en la nube.',
      en: 'A modern command palette for Linux, with local or cloud AI.',
    },
    tech: 'Vue · Tauri',
  },
  {
    repo: 'iac-terraform-youtube',
    description: {
      es: 'Material del curso de mi canal sobre infraestructura como código con Terraform.',
      en: 'Material for my channel’s course on infrastructure as code with Terraform.',
    },
    tech: 'HCL',
  },
];
