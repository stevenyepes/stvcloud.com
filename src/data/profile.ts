import type { L10n } from '../i18n/ui';

/** Datos de la hoja de vida, tomados del perfil de LinkedIn. */

export const profile = {
  name: 'Jhonatan Steven Yepes',
  /** Nombre corto: el de la marca personal, para títulos y metadatos. */
  shortName: 'Steven Yepes',
  headline: {
    es: 'Senior Cloud Engineer · AWS, IA y seguridad',
    en: 'Senior Cloud Engineer · AWS, AI & Security',
  } satisfies L10n,
  location: 'Medellín, Colombia',
  tagline: {
    es: 'Conecto ideas de más de dos mil años con la nube y la IA de hoy. De esos cruces salen mejores soluciones.',
    en: 'I connect ideas more than two thousand years old with today’s cloud and AI. Better solutions come from where they cross.',
  } satisfies L10n,
  intro: {
    es: 'Senior Cloud Engineer & Tech Lead en Medellín. Ayudo a las empresas a adoptar la nube y la IA con seguridad y control, de la idea a producción. Abierto a trabajo remoto.',
    en: 'Senior Cloud Engineer & Tech Lead in Medellín, Colombia. I help companies adopt cloud and AI securely and under control, from idea to production. Open to remote work.',
  } satisfies L10n,
  summary: {
    es: 'He trabajado con Bloomberg como vendor y en el sector asegurador con SURA, donde la seguridad y el control pesan tanto como la velocidad. Junto a cada práctica, como en los márgenes de los manuscritos antiguos, está la idea que hay detrás.',
    en: 'I have worked with Bloomberg as a vendor and in insurance at SURA, where security and control matter as much as speed. Beside each practice, as in the margins of ancient manuscripts, is the idea behind it.',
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
      es: 'Equipos que integran la IA en todo el ciclo de desarrollo, no solo en el editor.',
      en: 'Teams that use AI across the whole development lifecycle, not just in the editor.',
    },
    proof: {
      es: 'Incorporo agentes desde la ideación hasta el delivery con desarrollo guiado por especificaciones (SDD). También creé Demeteo, una herramienta open source que orquesta agentes de código con aprobación humana antes de cada merge.',
      en: 'I bring agents in from ideation to delivery using spec-driven development (SDD). I also created Demeteo, an open source tool that orchestrates coding agents with human approval before every merge.',
    },
    scholion: {
      quote: { es: '«Das a tus discípulos apariencia de sabiduría, no la verdad.»', en: '“You offer your pupils the appearance of wisdom, not the truth of it.”' },
      context: { es: 'El rey Thamus sobre la escritura', en: 'King Thamus on writing' },
      source: { es: 'Platón, Fedro 275a', en: 'Plato, Phaedrus 275a' },
    },
  },
  {
    title: same('Compliance'),
    value: {
      es: 'Reglas que se cumplen solas, sin frenar a los equipos de desarrollo.',
      en: 'Rules that enforce themselves without slowing development teams down.',
    },
    proof: {
      es: 'Convierto las políticas en código para que cada cambio de infraestructura se valide antes de llegar a producción, y defino estándares que otros equipos pueden adoptar.',
      en: 'I turn policies into code so every infrastructure change is checked before it reaches production, and I set standards other teams can adopt.',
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
      es: 'Una nube que se sostiene: bien diseñada, automatizada y repetible.',
      en: 'A cloud that holds up: well designed, automated and repeatable.',
    },
    proof: {
      es: 'He liderado migraciones a AWS e impulsado la adopción del AWS Well-Architected Framework, con infraestructura como código, Kubernetes y serverless.',
      en: 'I have led migrations to AWS and driven adoption of the AWS Well-Architected Framework, using infrastructure as code, Kubernetes and serverless.',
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
      es: 'Menos riesgo desde el diseño, no como revisión de último minuto.',
      en: 'Less risk by design, not as a last-minute review.',
    },
    proof: {
      es: 'Aplico mínimo privilegio en IAM, gestión de secretos y cifrado, e integro en CI/CD el escaneo de código, dependencias e imágenes.',
      en: 'I apply least-privilege IAM, secrets management and encryption, and build code, dependency and image scanning into CI/CD.',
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
    role: same('Cloud Engineer'),
    company: 'Nortal',
    start: '2023-10',
    client: 'Bloomberg',
    summary: {
      es: 'Llevo la IA al ciclo de desarrollo de software, de la ideación al delivery, sobre arquitecturas cloud.',
      en: 'I bring AI into the software development lifecycle, from ideation to delivery, on top of cloud architectures.',
    },
    bullets: [
      {
        es: 'Aplico desarrollo guiado por especificaciones (SDD): primero se acuerda qué construir y luego los agentes lo implementan.',
        en: 'I apply spec-driven development (SDD): first we agree on what to build, then agents implement it.',
      },
      {
        es: 'Evalúo y pongo en práctica formas emergentes de desarrollo asistido por IA.',
        en: 'I evaluate emerging AI-assisted development practices and put them to work.',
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
      es: 'Optimicé la operación en AWS y ayudé a que las buenas prácticas llegaran más allá de mi equipo.',
      en: 'I optimized AWS operations and helped good practices spread beyond my own team.',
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
      es: 'La base de mi carrera: software empresarial para el sector asegurador y su paso a la nube.',
      en: 'The foundation of my career: enterprise software for the insurance sector, and moving it to the cloud.',
    },
    bullets: [
      {
        es: 'Lideré la migración de proyectos hacia la nube de AWS.',
        en: 'Led projects migrating workloads to the AWS cloud.',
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
      es: 'Fortalecí mis habilidades para apoyar la transformación digital de las empresas, apalancada en la nube y la IA.',
      en: 'Strengthened my ability to support companies through digital transformation, built on cloud and AI.',
    },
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
