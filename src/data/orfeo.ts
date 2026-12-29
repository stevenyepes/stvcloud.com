import type { L10n } from '../i18n/ui';

/**
 * Contenido de la página de Orfeo. Cada frase se probó con `orfeo match`, y lo que se
 * afirma sobre privacidad se comprobó en el código: antes de cambiarlo, vuelve a mirarlo.
 */
const repo = 'https://github.com/stevenyepes/orfeo';

export const orfeo = {
  metaTitle: {
    es: 'Orfeo: control por voz para Linux, con modelos locales | Open source',
    en: 'Orfeo: voice control for Linux, with local models | Open source',
  } satisfies L10n,
  metaDescription: {
    es: 'Controla Hyprland con la voz, en español o inglés: ventanas, dictado, botones y preguntas sobre la pantalla. El reconocimiento de voz corre en tu equipo. Open source, licencia MIT.',
    en: 'Control Hyprland with your voice, in Spanish or English: windows, dictation, buttons and questions about your screen. Speech recognition runs on your machine. Open source, MIT license.',
  } satisfies L10n,
  role: { es: 'Control por voz para Linux, de código abierto', en: 'Open source voice control for Linux' } satisfies L10n,
  tagline: {
    es: 'Mantén pulsada una tecla, di lo que quieres y suéltala. Tu computador lo hace, y tu voz no sale de él.',
    en: 'Hold a key, say what you want and let go. Your computer does it, and your voice never leaves it.',
  } satisfies L10n,
  links: {
    repo,
    guide: `${repo}/blob/main/docs/getting-started.md`,
    status: `${repo}/blob/main/docs/status.md`,
  },
  actions: {
    repo: { es: 'Ver el código en GitHub', en: 'View the code on GitHub' } satisfies L10n,
    video: { es: 'Ver el video', en: 'Watch the video' } satisfies L10n,
    guide: { es: 'Leer la guía de instalación', en: 'Read the install guide' } satisfies L10n,
    status: { es: 'Qué funciona y qué falta', en: 'What works and what’s missing' } satisfies L10n,
  },

  /** Siete, como las cuerdas de la lira. */
  phrasesTitle: { es: 'Siete cosas que puedes decirle', en: 'Seven things you can say to it' } satisfies L10n,
  phrases: [
    {
      say: { es: 'Mueve esto al workspace 3', en: 'Move this to workspace 3' },
      does: { es: 'Mueve la ventana sin usar un modelo de lenguaje.', en: 'Moves the window, with no language model involved.' },
    },
    {
      say: { es: 'Empieza a dictar', en: 'Start dictation' },
      does: { es: 'Escribe lo que dices en la app que tengas abierta.', en: 'Types what you say into the app you’re using.' },
    },
    {
      say: { es: 'Hazlo más formal', en: 'Make it formal' },
      does: { es: 'Reescribe lo que acabas de dictar o seleccionar.', en: 'Rewrites what you just dictated or selected.' },
    },
    {
      say: { es: '¿Qué significa este error?', en: 'What does this error mean?' },
      does: { es: 'Mira la ventana activa y te responde.', en: 'Looks at the active window and answers.' },
    },
    {
      say: { es: 'Pulsa Guardar', en: 'Click Save' },
      does: { es: 'Encuentra el botón por su nombre.', en: 'Finds the button by its name.' },
    },
    {
      say: { es: 'Cierra esta ventana y abre Firefox en el workspace 2', en: 'Close this window and open Firefox on workspace 2' },
      does: { es: 'Hace los dos pasos, en orden.', en: 'Does both steps, in order.' },
    },
    {
      say: { es: 'Recuérdame llamar a Ana mañana a las 9', en: 'Remind me to call Ana tomorrow at 9' },
      does: { es: 'Lo anota y te avisa a esa hora.', en: 'Writes it down and tells you at nine.' },
    },
  ] satisfies { say: L10n; does: L10n }[],
  phrasesNote: {
    es: 'También entiende frases que mezclan los dos idiomas. Reescribir texto, preguntar por la pantalla y encadenar pasos necesitan un modelo de lenguaje, que puedes correr con Ollama. Los botones funcionan en las apps que exponen sus controles.',
    en: 'It also understands sentences that mix both languages. Rewriting text, asking about the screen and chaining steps need a language model, which you can run with Ollama. Buttons work in apps that expose their controls.',
  } satisfies L10n,
  myth: {
    text: {
      es: 'Orfeo cantaba, y hasta las piedras lo seguían.',
      en: 'Orpheus sang, and even the stones followed him.',
    } satisfies L10n,
    source: { es: 'Ovidio, Metamorfosis XI, 1-2', en: 'Ovid, Metamorphoses XI, 1-2' } satisfies L10n,
  },

  video: {
    title: { es: 'Orfeo en mi escritorio', en: 'Orfeo on my desktop' } satisfies L10n,
    text: {
      es: 'Tres minutos, con mi voz y en inglés. Al final le pido que abra Netflix, busque una serie y la reproduzca, todo en una frase.',
      en: 'Three minutes, in my own voice. At the end I ask it to open Netflix, find a show and play it, all in one sentence.',
    } satisfies L10n,
    note: {
      es: 'Grabé mi voz después, sobre las mismas órdenes. Las imágenes de la serie están difuminadas por derechos de autor.',
      en: 'I recorded my voice afterwards, over the same commands. The show’s footage is blurred for copyright.',
    } satisfies L10n,
    play: { es: 'Reproducir (3:15, 12 MB)', en: 'Play (3:15, 12 MB)' } satisfies L10n,
    loading: { es: 'Cargando', en: 'Loading' } satisfies L10n,
    poster: {
      es: 'Escritorio con dos terminales. Orfeo muestra la orden «Make this window float» y ofrece deshacerla',
      en: 'A desktop with two terminals. Orfeo shows the command “Make this window float” and offers to undo it',
    } satisfies L10n,
  },

  privacy: {
    title: { es: 'Tu voz se queda en tu computador', en: 'Your voice stays on your computer' } satisfies L10n,
    text: [
      {
        es: 'Un asistente de voz oye lo que pasa en tu cuarto. Si además controla el escritorio, puede ver tus ventanas, tu correo y lo que copias. Nada de eso tiene que pasar por un servidor para cerrar una ventana.',
        en: 'A voice assistant hears what happens in your room. If it also controls your desktop, it can see your windows, your mail and what you copy. None of that needs to go through a server just to close a window.',
      },
      {
        es: 'Cada tipo de dato tiene un límite, y todos empiezan en «local». Para usar un modelo en la nube tienes que subir el límite de ese dato a mano. Si un modelo lo supera, Orfeo rechaza la configuración y no arranca.',
        en: 'Each kind of data has a limit, and they all start at “local”. To use a cloud model, you have to raise that data’s limit by hand. If a model goes past it, Orfeo rejects the configuration and won’t start.',
      },
    ] satisfies L10n[],
    configNote: { es: 'Los valores por defecto', en: 'The defaults' } satisfies L10n,
    stays: {
      title: { es: 'Se queda en tu equipo', en: 'Stays on your machine' } satisfies L10n,
      items: [
        {
          what: { es: 'Tu voz', en: 'Your voice' },
          how: { es: 'Se transcribe en tu equipo. Orfeo no tiene código que suba o guarde el audio del micrófono.', en: 'Transcribed on your machine. Orfeo has no code that uploads or saves microphone audio.' },
        },
        {
          what: { es: 'Tu pantalla', en: 'Your screen' },
          how: { es: 'La mira cuando le preguntas por ella, con un modelo local salvo que subas el límite.', en: 'It looks when you ask about it, using a local model unless you raise the limit.' },
        },
        {
          what: { es: 'Lo que dictas', en: 'What you dictate' },
          how: { es: 'Se escribe donde está el cursor y no entra en el historial.', en: 'Typed where your cursor is, and left out of the history.' },
        },
        {
          what: { es: 'Tu uso', en: 'Your usage' },
          how: { es: 'No hay cuenta de Orfeo ni telemetría.', en: 'There’s no Orfeo account and no telemetry.' },
        },
      ] satisfies { what: L10n; how: L10n }[],
    },
    leaves: {
      title: { es: 'Sale, si tú lo pides', en: 'Goes out, if you ask' } satisfies L10n,
      items: [
        {
          what: { es: 'Búsquedas y páginas', en: 'Searches and sites' },
          how: { es: '«Busca…» abre Google en tu navegador. Puedes cambiar el buscador.', en: '“Search for…” opens Google in your browser. You can change the search engine.' },
        },
        {
          what: { es: 'Clima, divisas y acciones', en: 'Weather, currency and stocks' },
          how: { es: 'Son plugins apagados por defecto. Consultan servicios de internet.', en: 'These plugins are off by default. They query internet services.' },
        },
        {
          what: { es: 'Modelos en la nube y Claude Code', en: 'Cloud models and Claude Code' },
          how: { es: 'Bloqueados hasta que subas el límite.', en: 'Blocked until you raise the limit.' },
        },
        {
          what: { es: 'La descarga de modelos', en: 'Downloading the models' },
          how: { es: 'Vienen de Hugging Face y GitHub, cuando ejecutas el comando.', en: 'They come from Hugging Face and GitHub, when you run the command.' },
        },
      ] satisfies { what: L10n; how: L10n }[],
    },
    knowTitle: { es: 'Lo que conviene saber', en: 'What you should know' } satisfies L10n,
    know: [
      {
        es: 'El micrófono está abierto mientras Orfeo corre. Hasta que pulsas la tecla, solo guarda en memoria los últimos 0,3 segundos. La palabra de activación viene apagada.',
        en: 'The microphone is open while Orfeo runs. Until you press the key, it only holds the last 0.3 seconds in memory. The wake word is off by default.',
      },
      {
        es: 'Tus últimas 1000 órdenes quedan en un archivo de texto sin cifrar que solo tu usuario puede leer. Hoy se borra a mano.',
        en: 'Your last 1,000 commands stay in an unencrypted text file that only your user can read. For now, you delete it by hand.',
      },
      {
        es: 'Un plugin corre con tus permisos, sin aislamiento. Activa solo los que conozcas.',
        en: 'A plugin runs with your permissions and isn’t sandboxed. Only turn on ones you trust.',
      },
    ] satisfies L10n[],
  },

  safety: {
    title: { es: 'Para apagar el equipo, pregunta antes', en: 'It asks before it shuts anything down' } satisfies L10n,
    text: [
      {
        es: 'Cada acción tiene un nivel de riesgo. Mover una ventana se hace de una vez. Cerrarla muestra un aviso. Apagar el equipo o matar un programa espera a que lo confirmes en voz alta, y si callas cinco segundos, se cancela.',
        en: 'Every action has a risk level. Moving a window just happens. Closing one shows a notice. Shutting down or killing a program waits for you to confirm out loud, and five seconds of silence cancels it.',
      },
      {
        es: 'El modelo de lenguaje no escribe comandos. Elige de una lista de acciones definidas, y Orfeo comprueba cada una antes de ejecutarla. Muchas se pueden revertir con «deshaz eso».',
        en: 'The language model doesn’t write commands. It picks from a list of defined actions, and Orfeo checks each one before running it. You can take many of them back with “undo that”.',
      },
    ] satisfies L10n[],
    alt: {
      es: 'Aviso de Orfeo que muestra el comando exacto, una cuenta atrás de cinco segundos y las opciones «confirm» y «cancel»',
      en: 'An Orfeo prompt showing the exact command, a five-second countdown and the options “confirm” and “cancel”',
    } satisfies L10n,
  },

  install: {
    title: { es: 'Para instalarlo', en: 'What you need' } satisfies L10n,
    text: {
      es: 'Orfeo es un proyecto joven. Lo desarrollo en un solo equipo, con Arch y una GPU NVIDIA, y todavía no tiene una versión publicada. Se instala desde el repositorio.',
      en: 'Orfeo is a young project. I develop it on one machine, running Arch with an NVIDIA GPU, and there’s no packaged release yet. You install it from the repository.',
    } satisfies L10n,
    specs: [
      { title: { es: 'Escritorio', en: 'Desktop' }, text: { es: 'Hyprland 0.57 o posterior, con PipeWire. No funciona en X11.', en: 'Hyprland 0.57 or later, with PipeWire. X11 isn’t supported.' } },
      { title: { es: 'Hardware', en: 'Hardware' }, text: { es: 'GPU NVIDIA o solo CPU. Con NVIDIA ocupa unos 6 GB en disco.', en: 'An NVIDIA GPU, or just a CPU. The NVIDIA install takes about 6 GB of disk.' } },
      { title: { es: 'Voz', en: 'Speech' }, text: { es: 'Parakeet para transcribir y Kokoro, opcional, para responder en voz alta.', en: 'Parakeet for transcription and, optionally, Kokoro to answer out loud.' } },
      { title: { es: 'Licencia', en: 'License' }, text: { es: 'MIT. Algunos modelos y extras opcionales tienen la suya.', en: 'MIT. Some optional models and extras have their own.' } },
    ] satisfies { title: L10n; text: L10n }[],
  },
};
