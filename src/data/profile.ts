import type { L10n } from '../i18n/ui';

/** Datos de la hoja de vida, tomados del perfil de LinkedIn. */

export const profile = {
  name: 'Jhonatan Steven Yepes',
  /** Nombre corto: el de la marca personal, para títulos y metadatos. */
  shortName: 'Steven Yepes',
  headline: {
    es: 'Senior Cloud & AI Engineer · Tech Lead',
    en: 'Senior Cloud & AI Engineer · Tech Lead',
  } satisfies L10n,
  /** País y zona horaria, junto a la bandera en la portada. */
  location: 'Colombia',
  timezone: 'GMT-5',
  tagline: {
    es: 'Construyo soluciones de nube e IA, y encuentro en los clásicos griegos y romanos ideas que siguen siendo útiles.',
    en: 'I build cloud and AI solutions, and I find ideas in the Greek and Roman classics that are still useful today.',
  } satisfies L10n,
  intro: {
    es: 'Soy Senior Cloud & AI Engineer y Tech Lead. Ayudo a las empresas a adoptar la nube y la IA con seguridad y control, desde la idea hasta producción.',
    en: 'I’m a Senior Cloud & AI Engineer and Tech Lead. I help companies adopt cloud and AI securely, with the right controls, from idea to production.',
  } satisfies L10n,
  summary: {
    es: 'Cuatro áreas en las que la seguridad y el control importan tanto como la velocidad. Junto a cada una, la idea clásica que la inspira.',
    en: 'Four areas where security and control matter as much as speed. Next to each one, the classical idea behind it.',
  } satisfies L10n,
  links: {
    github: 'https://github.com/stevenyepes',
    linkedin: 'https://www.linkedin.com/in/jstevenyepes',
    youtube: 'https://www.youtube.com/@stvcloud',
  },
  /** Correo público de contacto; vacío = no se muestra. */
  email: '',
};

export interface Pillar {
  title: L10n;
  /** Qué gana la empresa. */
  value: L10n;
  /** Qué he hecho que lo respalda. */
  proof: L10n;
  /** Nota al margen: la idea antigua detrás de la práctica. */
  scholion: { quote: L10n; context: L10n; source: L10n };
}

const same = (s: string): L10n => ({ es: s, en: s });

/** Las cuatro áreas de impacto. Solo afirmaciones respaldadas por experiencia real. */
export const pillars: Pillar[] = [
  {
    title: { es: 'Inteligencia artificial', en: 'Artificial intelligence' },
    value: {
      es: 'Ayudo a los equipos a usar la IA en todo el ciclo de desarrollo, más allá del editor de código.',
      en: 'I help teams use AI across the whole development lifecycle, beyond the code editor.',
    },
    proof: {
      es: 'Incorporo agentes desde la idea hasta la entrega: primero se acuerda la especificación y luego los agentes la implementan (spec-driven development). También creé Demeteo, una herramienta open source que coordina agentes de código, con aprobación humana antes de cada merge.',
      en: 'I use agents from idea to delivery: the spec is agreed first, then agents implement it (spec-driven development). I also created Demeteo, an open source tool that orchestrates coding agents, with human approval before every merge.',
    },
    scholion: {
      quote: { es: '«Das a tus discípulos apariencia de sabiduría, no la verdad.»', en: '“You offer your pupils the appearance of wisdom, not the truth of it.”' },
      context: { es: 'El rey Thamus, sobre la escritura', en: 'King Thamus on writing' },
      source: { es: 'Platón, Fedro 275a', en: 'Plato, Phaedrus 275a' },
    },
  },
  {
    title: same('Compliance'),
    value: {
      es: 'Reglas que se verifican automáticamente, sin frenar a los equipos de desarrollo.',
      en: 'Rules that are checked automatically, without slowing development teams down.',
    },
    proof: {
      es: 'Convierto las políticas en código para que cada cambio de infraestructura se valide antes de llegar a producción. También defino estándares que otros equipos pueden adoptar.',
      en: 'I turn policies into code so every infrastructure change is checked before it reaches production. I also set standards other teams can adopt.',
    },
    scholion: {
      quote: { es: '«Si les imploro que me suelten, átenme con más cuerdas todavía.»', en: '“If I implore you to let me go, tie me with more ropes still.”' },
      context: { es: 'Ulises a su tripulación', en: 'Odysseus to his crew' },
      source: { es: 'Homero, Odisea XII, 163-164', en: 'Homer, Odyssey XII, 163-164' },
    },
  },
  {
    title: { es: 'Cloud y plataforma', en: 'Cloud & platform' },
    value: {
      es: 'Una nube bien diseñada, automatizada y fácil de reproducir.',
      en: 'A cloud platform that is well designed, automated and easy to reproduce.',
    },
    proof: {
      es: 'He liderado migraciones a AWS y contribuido a la adopción del AWS Well-Architected Framework. Trabajo con infraestructura como código, Kubernetes y serverless.',
      en: 'I have led migrations to AWS and contributed to the adoption of the AWS Well-Architected Framework. I work with infrastructure as code, Kubernetes and serverless.',
    },
    scholion: {
      quote: { es: '«Que se tengan en cuenta la firmeza, la utilidad y la belleza.»', en: '“Let account be taken of strength, utility and beauty.”' },
      context: { es: 'Sobre las obras públicas', en: 'On public works' },
      source: { es: 'Vitruvio, De architectura I, 3, 2', en: 'Vitruvius, De architectura I, 3, 2' },
    },
  },
  {
    title: { es: 'Seguridad', en: 'Security' },
    value: {
      es: 'Menos riesgo, porque la seguridad se trabaja desde el diseño.',
      en: 'Less risk, because security is part of the design from the start.',
    },
    proof: {
      es: 'Aplico el mínimo privilegio en IAM, junto con gestión de secretos y cifrado. Además, integro en CI/CD el escaneo de código, dependencias e imágenes.',
      en: 'I apply least privilege in IAM, along with secrets management and encryption. I also add code, dependency and image scanning to CI/CD.',
    },
    scholion: {
      quote: { es: '«Nada en exceso.»', en: '“Nothing in excess.”' },
      context: { es: 'Inscripción de Delfos', en: 'Inscription at Delphi' },
      source: { es: 'Platón, Protágoras 343b', en: 'Plato, Protagoras 343b' },
    },
  },
];

export interface Job {
  role: L10n;
  company: string;
  start: string; // YYYY-MM
  end?: string; // YYYY-MM; vacío = actualidad
  /** Cliente para el que se trabajó como vendor. */
  client?: string;
  summary: L10n;
  bullets: L10n[];
  /** Aclaración breve, p. ej. un cambio de nombre de la empresa. */
  note?: L10n;
}

export const experience: Job[] = [
  {
    role: same('Tech Lead · Cloud Engineer'),
    company: 'Nortal',
    start: '2023-10',
    client: 'Bloomberg',
    summary: {
      es: 'Integro la IA en el ciclo de desarrollo de software, desde la idea hasta la entrega, en proyectos con arquitecturas cloud.',
      en: 'I bring AI into the software development lifecycle, from idea to delivery, on projects with cloud architectures.',
    },
    bullets: [
      {
        es: 'Lidero un equipo de desarrollo como tech lead.',
        en: 'Lead a development team as tech lead.',
      },
      {
        es: 'Aplico spec-driven development (SDD): primero acordamos qué construir y luego los agentes lo implementan.',
        en: 'Apply spec-driven development (SDD): first we agree on what to build, then agents implement it.',
      },
      {
        es: 'Evalúo nuevas formas de desarrollo asistido por IA y las pongo en práctica.',
        en: 'Evaluate new AI-assisted development practices and put them to use.',
      },
    ],
    note: {
      es: 'Antes Nearsure, adquirida por Nortal en 2025.',
      en: 'Formerly Nearsure, acquired by Nortal in 2025.',
    },
  },
  {
    role: same('Senior DevOps Engineer'),
    company: 'Uruit',
    start: '2021-04',
    end: '2024-04',
    client: 'Bloomberg',
    summary: {
      es: 'Optimicé la operación en AWS y ayudé a otros equipos a adoptar buenas prácticas.',
      en: 'I optimized AWS operations and helped other teams adopt good practices.',
    },
    bullets: [
      {
        es: 'Contribuí a la adopción del AWS Well-Architected Framework.',
        en: 'Contributed to the adoption of the AWS Well-Architected Framework.',
      },
      {
        es: 'Establecí estándares técnicos para otros equipos.',
        en: 'Established engineering standards for other teams.',
      },
    ],
  },
  {
    role: { es: 'Analista de desarrollo de tecnología', en: 'Software Developer Analyst' },
    company: 'Seguros SURA',
    start: '2017-01',
    end: '2021-04',
    summary: {
      es: 'La base de mi carrera: desarrollar software empresarial para el sector asegurador y llevarlo a la nube.',
      en: 'The foundation of my career: building enterprise software for the insurance sector and moving it to the cloud.',
    },
    bullets: [
      {
        es: 'Lideré la migración de proyectos a AWS.',
        en: 'Led the migration of projects to AWS.',
      },
      {
        es: 'Desarrollé aplicaciones empresariales en Java y Scala con bases de datos Oracle.',
        en: 'Built enterprise applications in Java and Scala on Oracle databases.',
      },
    ],
  },
];

export interface Study {
  title: L10n;
  school: string;
  start: string; // YYYY-MM
  end: string; // YYYY-MM
  summary?: L10n;
}

export const education: Study[] = [
  {
    title: { es: 'Especialización en Inteligencia Artificial', en: 'Specialization in Artificial Intelligence' },
    school: 'Corporación Universitaria Minuto de Dios',
    start: '2023-03',
    end: '2024-03',
    summary: {
      es: 'Profundicé en cómo apoyar la transformación digital de las empresas con la nube y la IA.',
      en: 'I studied in depth how to support companies’ digital transformation with cloud and AI.',
    },
  },
  {
    title: { es: 'Ingeniería de Sistemas', en: 'B.Eng. in Systems Engineering' },
    school: 'Universidad de Antioquia',
    start: '2011-01',
    end: '2017-12',
  },
];

/** `years` is the validity period, or the year of issue; a closed range means it has expired. */
export type CredIcon = 'ai' | 'cloud' | 'kube' | 'school' | 'lang';

export const certifications: { icon: CredIcon; name: string; years?: string }[] = [
  { icon: 'ai', name: 'IBM Applied AI Professional Certificate', years: '2023' },
  { icon: 'cloud', name: 'AWS Certified SysOps Administrator – Associate', years: '2022–2025' },
  { icon: 'cloud', name: 'AWS Certified Solutions Architect – Associate', years: '2019–2022' },
  { icon: 'kube', name: 'LFS250: Kubernetes and Cloud Native Essentials' },
  { icon: 'ai', name: 'Seminario IA – Universidad Autónoma de Chile' },
  { icon: 'school', name: 'Arquitecturas avanzadas con microservicios y DevOps – Universidad de Antioquia', years: '2018' },
];

export const spokenLanguages: L10n[] = [
  { es: 'Español (nativo)', en: 'Spanish (native)' },
  { es: 'Inglés (competencia profesional completa)', en: 'English (full professional)' },
];

export const skills: { group: L10n; items: L10n[] }[] = [
  {
    group: { es: 'IA aplicada', en: 'Applied AI' },
    items: [
      { es: 'Agentes de IA', en: 'AI agents' },
      same('Spec-driven development'),
      { es: 'Desarrollo asistido por IA', en: 'AI-assisted development' },
    ],
  },
  {
    group: { es: 'Seguridad y compliance', en: 'Security & compliance' },
    items: [
      { es: 'Políticas como código', en: 'Policy as code' },
      same('IAM'),
      { es: 'Gestión de secretos', en: 'Secrets management' },
      same('DevSecOps'),
    ],
  },
  {
    group: { es: 'Cloud y arquitectura', en: 'Cloud & architecture' },
    items: [
      same('AWS'),
      same('Well-Architected'),
      same('Serverless'),
      same('Kubernetes'),
      same('Docker'),
      { es: 'Alta disponibilidad', en: 'High availability' },
    ],
  },
  {
    group: { es: 'IaC y automatización', en: 'IaC & automation' },
    items: [same('Terraform'), same('CI/CD'), same('GitOps'), same('FinOps')],
  },
  {
    group: { es: 'Ingeniería de software', en: 'Software engineering' },
    items: [
      same('Java'),
      same('Scala'),
      same('Oracle'),
      same('Python'),
      same('Node.js'),
      same('TypeScript'),
      same('Rust'),
    ],
  },
  {
    group: { es: 'Liderazgo', en: 'Leadership' },
    items: [same('Tech lead'), { es: 'Mentoría', en: 'Mentoring' }, same('Agile')],
  },
];
