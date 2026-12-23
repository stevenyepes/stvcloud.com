import type { L10n } from '../i18n/ui';

export const githubUser = 'stevenyepes';
export const youtubeChannelId = 'UCyFsPT8CLcyNumHRW1NhbwQ'; // @stvcloud

export type Status = 'active' | 'prerelease' | 'private';
export type Figure = 'wheat' | 'labyrinth' | 'river' | 'lyre';
export type Tone = 'indigo' | 'magenta' | 'emerald' | 'amber';

export interface PantheonEntry {
  name: string;
  /** GitHub repo; omit for private projects (no link is shown). */
  repo?: string;
  myth: L10n;
  description: L10n;
  status: Status;
  stack: string[];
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
    repo: 'demeteo',
    myth: { es: 'Deméter, la que hace crecer la cosecha', en: 'Demeter, who makes the harvest grow' },
    description: {
      es: 'App de escritorio para coordinar agentes de código. Te hace preguntas, divide el trabajo en tickets con dependencias y los ejecuta en un pipeline que puedes revisar, con aprobación humana antes de cada merge.',
      en: 'A desktop app for coordinating AI coding agents. It interviews you, breaks the work into tickets with dependencies and runs them through a pipeline you can review, with human approval before every merge.',
    },
    status: 'active',
    stack: ['Rust', 'Tauri', 'React'],
    figure: 'wheat',
    tone: 'indigo',
  },
  {
    name: 'Teseo',
    repo: 'teseo',
    myth: { es: 'Teseo y el hilo de Ariadna', en: 'Theseus and Ariadne’s thread' },
    description: {
      es: 'App para no perderte en la multitarea. Organiza tus features en un pipeline y mide el tiempo sin que lo anotes: los hooks de los agentes registran cuándo estás enfocado, probando o esperando.',
      en: 'An app for keeping your place when multitasking. It organizes your features in a pipeline and tracks time for you: agent hooks record when you are focused, testing or waiting.',
    },
    status: 'active',
    stack: ['TypeScript', 'Expo', 'Supabase'],
    figure: 'labyrinth',
    tone: 'magenta',
  },
  {
    name: 'Leteo',
    repo: 'leteo',
    myth: { es: 'Lete, el río del olvido', en: 'Lethe, the river of forgetting' },
    description: {
      es: 'Limpiador de disco para Arch Linux. Muestra exactamente qué va a borrar antes de borrar nada, y al final reporta lo borrado y el espacio que de verdad se liberó.',
      en: 'A disk-space cleaner for Arch Linux. It shows exactly what it will delete before deleting anything, then reports what was deleted and the space actually freed.',
    },
    status: 'prerelease',
    stack: ['Rust', 'Tauri', 'btrfs'],
    figure: 'river',
    tone: 'emerald',
  },
  {
    name: 'Orfeo',
    myth: { es: 'Orfeo, cuya voz movía las piedras', en: 'Orpheus, whose voice moved the stones' },
    description: {
      es: 'Control por voz local para Linux. Le hablas en español o inglés para mover ventanas, abrir apps, dictar o preguntar por lo que hay en pantalla. Todos los modelos corren en tu propia GPU.',
      en: 'Local voice control for Linux. Speak Spanish or English to move windows, open apps, dictate or ask about what is on screen. Every model runs on your own GPU.',
    },
    status: 'private',
    stack: ['Python', 'Hyprland', 'STT/TTS'],
    figure: 'lyre',
    tone: 'amber',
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
