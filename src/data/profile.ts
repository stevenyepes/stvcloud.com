import type { L10n } from '../i18n/ui';

/** Datos de la hoja de vida, tomados del perfil de LinkedIn. */

export const profile = {
  name: 'Jhonatan Steven Yepes',
  headline: {
    es: 'Senior Cloud Engineer & Tech Lead · AWS, Kubernetes y Serverless',
    en: 'Senior Cloud Engineer & Tech Lead · AWS, Kubernetes & Serverless',
  } satisfies L10n,
  location: 'Medellín, Colombia',
  tagline: {
    es: 'Senior Cloud Engineer & Tech Lead. Construyo infraestructura que no se cae, y herramientas para que los agentes de IA trabajen *conmigo*, no por mí.',
    en: 'Senior Cloud Engineer & Tech Lead. I build infrastructure that stays up, and tools that let AI agents work *with* me, not for me.',
  } satisfies L10n,
  /** Panel whoami del hero. */
  whoami: {
    role: 'Cloud Engineer · Nortal',
    experience: { es: '10+ años · sector financiero', en: '10+ years · financial sector' } satisfies L10n,
    stack: 'AWS · K8s · Terraform',
  },
  summary: {
    es: 'Ingeniero cloud y líder técnico con más de una década diseñando, escalando y automatizando infraestructura cloud-native. Uno la ingeniería de software sólida con arquitecturas cloud de alta disponibilidad, con experiencia optimizando flujos de trabajo y reduciendo costos operativos en el sector financiero. Priorizo la automatización, la seguridad y el diseño limpio de sistemas, y lidero equipos alineando la infraestructura con los objetivos de negocio. Abierto a oportunidades remotas internacionales, migraciones a la nube y retos de arquitectura de plataformas.',
    en: 'Senior Cloud Engineer and Technical Lead with over a decade of experience designing, scaling and automating cloud-native infrastructure. I bridge robust software engineering and high-availability cloud architecture, with a track record of optimizing workflows and reducing operational costs in the financial sector. I prioritize automation, security and clean system design, and I lead teams by aligning infrastructure with business goals. Open to remote international opportunities, cloud migrations and platform architecture challenges.',
  } satisfies L10n,
  links: {
    github: 'https://github.com/stevenyepes',
    linkedin: 'https://www.linkedin.com/in/jstevenyepes',
    youtube: 'https://www.youtube.com/@stvcloud',
  },
  /** Correo público de contacto; vacío = no se muestra. */
  email: '',
};

export interface Job {
  role: L10n;
  company: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM; vacío = actualidad
  bullets: L10n[];
}

export const experience: Job[] = [
  {
    role: { es: 'Cloud Engineer', en: 'Cloud Engineer' },
    company: 'Nortal (antes Nearsure)',
    start: '2023-10',
    bullets: [
      {
        es: 'Nearsure fue adquirida por Nortal en julio de 2025 y adoptó la marca Nortal en diciembre de 2025.',
        en: 'Nearsure was acquired by Nortal in July 2025 and rebranded to Nortal in December 2025.',
      },
    ],
  },
  {
    role: { es: 'DevOps Engineer', en: 'DevOps Engineer' },
    company: 'Uruit',
    start: '2021-04',
    end: '2024-04',
    bullets: [
      {
        es: 'Senior DevOps Engineer para una compañía de servicios financieros en Estados Unidos.',
        en: 'Senior DevOps Engineer for a financial services company in the US.',
      },
    ],
  },
  {
    role: { es: 'Analista de desarrollo de tecnología', en: 'Software Developer Analyst' },
    company: 'Seguros SURA',
    start: '2017-01',
    end: '2021-04',
    bullets: [
      {
        es: 'Diseño e implementación de software de alta calidad para cumplir objetivos de negocio.',
        en: 'Designed and implemented high-quality software to accomplish business goals.',
      },
    ],
  },
];

export interface Study {
  title: L10n;
  school: string;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
}

export const education: Study[] = [
  {
    title: { es: 'Especialización en Inteligencia Artificial', en: 'Artificial Intelligence Specialist' },
    school: 'Corporación Universitaria Minuto de Dios',
    start: '2023-03',
    end: '2024-03',
  },
  {
    title: { es: 'Ingeniería de Sistemas', en: 'B.Eng. Systems Engineering' },
    school: 'Universidad de Antioquia',
    start: '2011-01',
    end: '2017-12',
  },
];

export const certifications: string[] = [
  'LFS250: Kubernetes and Cloud Native Essentials',
  'Chatbot Building Essentials',
  'Seminario IA – Universidad Autónoma de Chile',
];

export const spokenLanguages: L10n[] = [
  { es: 'Español (nativo)', en: 'Spanish (native)' },
  { es: 'Inglés (profesional completo)', en: 'English (full professional)' },
];

export const skills: { group: L10n; items: string[] }[] = [
  {
    group: { es: 'Cloud y arquitectura', en: 'Cloud & architecture' },
    items: ['AWS', 'Serverless', 'Kubernetes', 'Docker', 'High availability', 'System design'],
  },
  {
    group: { es: 'IaC y automatización', en: 'IaC & automation' },
    items: ['Terraform', 'CI/CD', 'GitOps', 'FinOps'],
  },
  {
    group: { es: 'Ingeniería de software', en: 'Software engineering' },
    items: ['Python', 'Node.js', 'TypeScript', 'Rust', 'Backend architecture'],
  },
  {
    group: { es: 'Liderazgo', en: 'Leadership' },
    items: ['Tech lead', 'Mentoring', 'Agile'],
  },
];
