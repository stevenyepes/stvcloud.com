import type { L10n } from '../i18n/ui';

export const githubUser = 'stevenyepes';
export const youtubeChannelId = 'UCyFsPT8CLcyNumHRW1NhbwQ'; // @stvcloud

/**
 * Repos de GitHub que se destacan, en este orden. Los datos (lenguaje,
 * estrellas, fecha) se traen de la API de GitHub al construir el sitio;
 * aquí solo va la descripción en ambos idiomas.
 */
export const featured: { repo: string; description: L10n }[] = [
  {
    repo: 'demeteo',
    description: {
      es: 'Plano de control de escritorio para orquestar agentes de IA locales y remotos.',
      en: 'Desktop control plane for orchestrating local and remote AI coding agents.',
    },
  },
  {
    repo: 'teseo',
    description: {
      es: 'Registra tareas y compara trabajar en una sola tarea vs. multitarea con agentes de IA.',
      en: 'Track tasks and compare single-tasking vs multitasking with AI coding agents.',
    },
  },
  {
    repo: 'leteo',
    description: { es: 'TODO: describe leteo.', en: 'TODO: describe leteo.' },
  },
  {
    repo: 'stratos-bar',
    description: {
      es: 'Una paleta de comandos moderna para Linux.',
      en: 'A modern command palette for Linux.',
    },
  },
  {
    repo: 'iac-terraform-youtube',
    description: {
      es: 'Material del curso de infraestructura como código con Terraform de mi canal.',
      en: 'Course material for the Terraform infrastructure-as-code series on my channel.',
    },
  },
];

/**
 * Proyectos de tu GitLab privado: solo nombre, descripción y stack,
 * sin enlaces. No pongas nada confidencial ni de clientes.
 */
export const privateProjects: { name: string; description: L10n; stack: string[] }[] = [
  {
    name: 'TODO: Homelab',
    description: {
      es: 'TODO: Clúster Kubernetes (Talos + Flux) gestionado con GitOps e IaC.',
      en: 'TODO: Kubernetes cluster (Talos + Flux) managed with GitOps and IaC.',
    },
    stack: ['Talos', 'Flux', 'Terraform'],
  },
];
