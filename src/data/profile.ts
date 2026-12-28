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
    es: 'Construyo soluciones de nube e IA. Los mitos griegos me recuerdan que hay que cuestionar hasta las respuestas más antiguas.',
    en: 'I build cloud and AI solutions. The Greek myths remind me to question even the oldest answers.',
  } satisfies L10n,
  intro: {
    es: 'Llevo proyectos de nube e IA desde la idea hasta producción, y acuerdo las reglas antes de escribir el código.',
    en: 'I take cloud and AI projects from idea to production, and I agree on the rules before writing the code.',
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

/** Quién soy: la historia en primera persona, entre la portada y el impacto. */
export const about = {
  title: { es: 'Primero entender, después construir', en: 'Understand first, then build' } satisfies L10n,
  photoAlt: { es: 'Retrato de Steven Yepes, con gafas y camiseta negra', en: 'Portrait of Steven Yepes, wearing glasses and a black shirt' } satisfies L10n,
  text: [
    {
      es: 'Mi escuela no tenía computadores. En quinto de primaria, el papá de una compañera compró uno e invitó a su casa a los niños que quisieran aprender. Fuimos pocos. Con unas enciclopedias nos enseñaba qué era el hardware y qué era el software, y al final nos dejaba jugar un rato. Desde entonces destapo cosas para ver cómo funcionan; una de las primeras fue un minicomponente que a veces no leía los casetes.',
      en: 'My school had no computers. In fifth grade, a classmate’s father bought one and invited any kids who wanted to learn to their house. Only a few of us went. He used encyclopedias to teach us what hardware was and what software was, and at the end he let us play for a while. I have been opening things up to see how they work ever since; one of the first was a stereo that sometimes wouldn’t play its cassettes.',
    },
    {
      es: 'En el colegio, mi primer proyecto de software empezó en panaderías y tiendas, preguntando qué necesitaban. El programa era sencillo; lo importante era entender el negocio. Años después, cuando llevé productos de seguros a la nube, volví a lo mismo: hablar constantemente con la gente de producto y entender las reglas antes de programarlas.',
      en: 'In high school, my first software project started in bakeries and corner shops, asking what they needed. The program was simple; what mattered was understanding the business. Years later, when I moved insurance products to the cloud, I went back to the same thing: talking constantly with the product people and understanding the rules before coding them.',
    },
    {
      es: 'Hoy trabajo con agentes de IA y empiezo por el mismo lugar: acordar qué hay que construir. En casa sigo destapando cosas, ahora con tres servidores y mi propio clúster de Kubernetes.',
      en: 'Today I work with AI agents and I start in the same place: agreeing on what to build. At home I am still opening things up, now with three servers and my own Kubernetes cluster.',
    },
  ] satisfies L10n[],
};

/** Por qué los griegos: el motivo detrás de los mitos del sitio. */
export const whyGreeks = {
  title: { es: 'Por qué los griegos', en: 'Why the Greeks' } satisfies L10n,
  text: [
    {
      es: 'Cuando la inteligencia artificial llegó con más fuerza, recordé mis clases de filosofía y las películas, series y videojuegos que me acercaron a los mitos: Hércules, La Odisea, Troya, Furia de titanes, God of War.',
      en: 'When artificial intelligence arrived in force, I remembered my philosophy classes and the films, series and video games that brought me to the myths: Hercules, The Odyssey, Troy, Clash of the Titans, God of War.',
    },
    {
      es: 'Esos mitos me recuerdan cómo los humanos desarrollamos el pensamiento crítico para no seguir ciegamente los designios de un dios. Sus enseñanzas siguen vivas después de milenios: la perseverancia para sobreponernos a todo, y la humildad para reconocer que solos no lograríamos nada.',
      en: 'Those myths remind me how we humans developed critical thinking so that we would not blindly follow a god’s will. Their lessons are still alive after millennia: the perseverance to overcome anything, and the humility to admit that we would achieve nothing alone.',
    },
    {
      es: 'Nuestro valor está en la artesanía y el pensamiento. De ahí nace el deseo de ir más allá, pero para eso necesitamos cuestionar y entender cuándo la respuesta que nos dieron hace siglos fue la sencilla, mas no la correcta.',
      en: 'Our worth lies in craft and thought. That is where the desire to go further comes from, but to do that we need to question, and to understand when the answer we were given centuries ago was the simple one, not the right one.',
    },
  ] satisfies L10n[],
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
      es: 'Equipos que usan la IA en todo el ciclo de desarrollo, no solo en el editor de código.',
      en: 'Teams that use AI across the whole development lifecycle, not just in the code editor.',
    },
    proof: {
      es: 'Trabajo con agentes desde la idea hasta la entrega: primero acordamos la especificación y después los agentes la implementan (spec-driven development). Con esa misma idea creé Demeteo, una herramienta open source que coordina agentes de código y pide aprobación humana antes de cada merge.',
      en: 'I work with agents from idea to delivery: we agree on the spec first, then the agents implement it (spec-driven development). I built Demeteo on the same idea: an open source tool that coordinates coding agents and asks for human approval before every merge.',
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
      es: 'Convierto las políticas en código, de modo que cada cambio de infraestructura se valida antes de llegar a producción. Con ese mismo enfoque defino estándares que otros equipos pueden adoptar.',
      en: 'I turn policies into code, so every infrastructure change is checked before it reaches production. I take the same approach to the standards I set for other teams to adopt.',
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
      es: 'Infraestructura que se puede volver a levantar desde cero, porque está escrita en código.',
      en: 'Infrastructure you can rebuild from scratch, because it is written as code.',
    },
    proof: {
      es: 'He liderado migraciones a AWS y he ayudado a adoptar el AWS Well-Architected Framework. Uso serverless en producción desde sus años menos maduros, así que conozco sus ventajas y también sus límites. Trabajo con Terraform y Kubernetes, también en mi laboratorio en casa.',
      en: 'I have led migrations to AWS and helped teams adopt the AWS Well-Architected Framework. I have used serverless in production since its less mature years, so I know its strengths and its limits too. I work with Terraform and Kubernetes, including in my homelab.',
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
      es: 'Menos riesgo, porque la seguridad entra desde el diseño.',
      en: 'Less risk, because security is built in from the design stage.',
    },
    proof: {
      es: 'Parto del mínimo privilegio en IAM: cada quien recibe solo el acceso que necesita. A eso le sumo gestión de secretos y cifrado, y en CI/CD escaneo el código, las dependencias y las imágenes antes de desplegar.',
      en: 'I start from least privilege in IAM: everyone gets only the access they need. On top of that come secrets management and encryption, and CI/CD scans code, dependencies and images before anything ships.',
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
      es: 'Mi primer trabajo con una empresa internacional. Construí pipelines e infraestructura con Kubernetes, Terraform y CloudFormation, y apliqué lo que ya había aprendido sobre serverless.',
      en: 'My first job with an international company. I built pipelines and infrastructure with Kubernetes, Terraform and CloudFormation, and applied what I had already learned about serverless.',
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
      es: 'Entré como practicante y lo primero que hice fue corregir en una tarde un error en una aplicación Java. Terminé liderando la migración de un proceso masivo de seguros, de PL/SQL a Scala y serverless.',
      en: 'I joined as an intern, and my first task was a bug in a Java application, which I fixed in an afternoon. I ended up leading the migration of a high-volume insurance process from PL/SQL to Scala and serverless.',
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
      es: 'Me enfoqué en la IA generativa, sin dejar de lado la clásica: modelos de regresión y clasificación.',
      en: 'I focused on generative AI without skipping the classical kind: regression and classification models.',
    },
  },
  {
    title: { es: 'Ingeniería de Sistemas', en: 'B.Eng. in Systems Engineering' },
    school: 'Universidad de Antioquia',
    start: '2011-01',
    end: '2017-12',
    summary: {
      es: 'Además de las clases, leí por mi cuenta libros de C, C++ y Java. Al final volví al hardware, con proyectos de grado sobre Arduino y sensores.',
      en: 'Beyond the classes, I read books on C, C++ and Java on my own. At the end I came back to hardware, with final projects on Arduino and sensors.',
    },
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
