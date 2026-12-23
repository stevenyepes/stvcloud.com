import type { L10n } from '../i18n/ui';

/** Contenido de la página de Demeteo, tomado del README público del repositorio. */

export const demeteo = {
  metaTitle: {
    es: 'Demeteo: agentes de código IA en paralelo | Open source',
    en: 'Demeteo: run AI coding agents in parallel | Open source',
  } satisfies L10n,
  metaDescription: {
    es: 'App de escritorio open source que divide una idea en tickets y los ejecuta en paralelo con Claude Code, Codex y otros agentes. Por defecto, tú apruebas cada merge.',
    en: 'Open source desktop app that splits an idea into tickets and runs them in parallel with Claude Code, Codex and other agents. By default, you approve every merge.',
  } satisfies L10n,
  role: {
    es: 'App open source para coordinar agentes de código',
    en: 'Open source app to coordinate AI coding agents',
  } satisfies L10n,
  tagline: {
    es: 'Describe lo que quieres construir. Los agentes hacen el trabajo y tú tomas las decisiones.',
    en: 'Describe what you want to build. The agents do the work and you make the decisions.',
  } satisfies L10n,
  intro: {
    es: 'Demeteo te entrevista, divide la idea en tickets y los ejecuta en paralelo con agentes como Claude Code o Codex. Por defecto, nada se integra sin tu aprobación.',
    en: 'Demeteo interviews you, splits the idea into tickets and runs them in parallel with agents like Claude Code or Codex. By default, nothing is merged without your approval.',
  } satisfies L10n,
  links: {
    docs: 'https://stevenyepes.github.io/demeteo/',
    download: 'https://github.com/stevenyepes/demeteo/releases/latest',
    repo: 'https://github.com/stevenyepes/demeteo',
    video: 'https://www.youtube.com/watch?v=PDLcUuBeC6A',
  },
  actions: {
    download: { es: 'Descargar Demeteo', en: 'Download Demeteo' } satisfies L10n,
    repo: { es: 'Ver el código en GitHub', en: 'View the code on GitHub' } satisfies L10n,
    docs: { es: 'Leer la documentación', en: 'Read the docs' } satisfies L10n,
    video: { es: 'Ver el video en YouTube', en: 'Watch the video on YouTube' } satisfies L10n,
  },
  graphAlt: {
    es: 'Grafo de tickets de Demeteo con las dependencias entre ellos, todos integrados, y el detalle de un ticket a la derecha',
    en: 'Demeteo’s ticket graph showing the dependencies between tickets, all of them landed, with the details of one ticket on the right',
  } satisfies L10n,
  why: {
    title: { es: 'Por qué lo construí', en: 'Why I built it' } satisfies L10n,
    text: {
      es: 'Pedirle una app entera a la IA de una sola vez produce una buena demo, hasta que la segunda función rompe la primera. Demeteo parte de la idea contraria: decidir primero, dividir el trabajo en piezas que un agente pueda terminar y dejar a una persona en los puntos que importan.',
      en: 'Asking AI for a whole app in one go gets you a good demo, until the second feature breaks the first. Demeteo starts from the opposite idea: decide first, split the work into pieces an agent can finish, and keep a person at the points that matter.',
    } satisfies L10n,
  },
  how: { es: 'De la idea al código, en cuatro pasos', en: 'From idea to code, in four steps' } satisfies L10n,
  steps: [
    {
      title: { es: 'Entrevista', en: 'Interview' },
      text: {
        es: 'Un agente te pregunta por lo que aún no has decidido y anota lo que dio por supuesto, para que puedas corregirlo.',
        en: 'An agent asks about what you haven’t decided yet and writes down the defaults it picked, so you can correct them.',
      },
    },
    {
      title: { es: 'Tickets', en: 'Tickets' },
      text: {
        es: 'La conversación se convierte en tickets con su motivo y sus dependencias. Cada uno espera a que terminen los anteriores, y puedes editarlo antes de empezar.',
        en: 'The conversation becomes tickets, each with a reason and its dependencies. Each one waits for the ones before it, and you can edit it until it starts.',
      },
    },
    {
      title: { es: 'Ejecución en paralelo', en: 'Parallel runs' },
      text: {
        es: 'Cada ticket se investiga, se especifica, se implementa y se valida en su propio worktree de Git. Después, un agente crítico busca lo que los demás hicieron mal.',
        en: 'Each ticket is researched, specified, implemented and validated in its own Git worktree. Then a critic agent looks for what the others got wrong.',
      },
    },
    {
      title: { es: 'Aprobación', en: 'Approval' },
      text: {
        es: 'Revisas los cambios y los informes, y decides si apruebas, pides correcciones o cancelas. Puedes publicar el resultado como pull request en GitHub o GitLab.',
        en: 'You review the changes and the reports, then approve, ask for fixes or abort. You can publish the result as a pull request on GitHub or GitLab.',
      },
    },
  ] satisfies { title: L10n; text: L10n }[],
  interview: {
    alt: {
      es: 'Pregunta de la entrevista de Demeteo con tres opciones, la primera marcada como elegida',
      en: 'A Demeteo interview question with three options, the first one marked as chosen',
    } satisfies L10n,
    caption: { es: 'La entrevista: el agente propone opciones y tú eliges.', en: 'The interview: the agent suggests options and you choose.' } satisfies L10n,
  },
  pipeline: {
    alt: {
      es: 'Pasos de un ticket en Demeteo: investigación, especificación, tareas, revisión humana e implementación, con el agente, el costo y la duración',
      en: 'The steps of a ticket in Demeteo: research, spec, tasks, human review and implementation, with agent, cost and duration',
    } satisfies L10n,
    caption: { es: 'El recorrido de un ticket: cada paso puede usar un agente distinto.', en: 'One ticket’s run: each step can use a different agent.' } satisfies L10n,
  },
  gate: {
    title: { es: 'Una persona aprueba, no la IA', en: 'A person approves, not the AI' } satisfies L10n,
    text: [
      {
        es: 'En cada punto de control ves todo lo que se produjo hasta ahí: la especificación, los cambios de código, la validación y la revisión del agente crítico.',
        en: 'At each gate you see everything produced so far: the spec, the code changes, the validation and the critic agent’s review.',
      },
      {
        es: 'Tú eliges cuánta autonomía dar en cada proyecto. Por defecto, todos los puntos de control te esperan.',
        en: 'You choose how much autonomy to give each project. By default, every gate waits for you.',
      },
    ] satisfies L10n[],
    alt: {
      es: 'Punto de control de Demeteo con la revisión del agente crítico y los botones para cancelar, pedir correcciones o aprobar',
      en: 'A Demeteo approval gate showing the critic agent’s review and the buttons to abort, redirect or approve',
    } satisfies L10n,
  },
  specsTitle: { es: 'Agentes y plataformas compatibles', en: 'Supported agents and platforms' } satisfies L10n,
  specs: [
    { title: { es: 'Agentes', en: 'Agents' }, text: { es: 'Claude Code, Codex, OpenCode, Hermes y pi.', en: 'Claude Code, Codex, OpenCode, Hermes and pi.' } },
    { title: { es: 'Sistemas', en: 'Systems' }, text: { es: 'Linux y Windows (x86_64), y macOS con Apple Silicon.', en: 'Linux and Windows (x86_64), and macOS on Apple Silicon.' } },
    {
      title: { es: 'Dónde se ejecuta', en: 'Where it runs' },
      text: {
        es: 'En tu equipo, en otra máquina por SSH o en un servidor Linux que sigue trabajando con el portátil cerrado.',
        en: 'On your machine, on another one over SSH, or on a Linux server that keeps going with your laptop closed.',
      },
    },
    { title: { es: 'Tecnología', en: 'Built with' }, text: { es: 'Rust, Tauri, React y TypeScript.', en: 'Rust, Tauri, React and TypeScript.' } },
    { title: { es: 'Licencia', en: 'License' }, text: { es: 'MIT, con el código abierto en GitHub.', en: 'MIT, with the source on GitHub.' } },
  ] satisfies { title: L10n; text: L10n }[],
  video: {
    title: { es: 'Míralo en acción: de una idea a 52 tickets', en: 'See it in action: from one idea to 52 tickets' } satisfies L10n,
    text: { es: 'Recorrido completo de 18 minutos, en español.', en: 'Full 18-minute walkthrough, in Spanish.' } satisfies L10n,
  },
};
