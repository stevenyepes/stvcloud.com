import type { L10n } from '../i18n/ui';

/**
 * El hilo del sitio: cada idea antigua, unida a una práctica de hoy.
 * Las fuentes se verificaron en ediciones digitales (Perseus, Wikisource,
 * LacusCurtius); las citas en español son traducciones propias.
 */
export interface Bridge {
  ancient: L10n;
  modern: L10n;
  /** Posición en la constelación, en % (x, y) de cada extremo. */
  from: [number, number];
  to: [number, number];
  title: L10n;
  text: L10n;
  source: L10n;
}

export const bridges: Bridge[] = [
  {
    ancient: { es: 'Ulises y las sirenas', en: 'Odysseus and the Sirens' },
    modern: { es: 'Políticas como código', en: 'Policy as code' },
    from: [35, 6],
    to: [67, 5],
    title: { es: 'Decidir antes de la tentación', en: 'Decide before you are tempted' },
    text: {
      es: 'Ulises pidió que lo ataran al mástil antes de oír a las sirenas. Las políticas como código siguen la misma lógica: las reglas se fijan con calma, antes de que la prisa invite a saltárselas.',
      en: 'Odysseus asked to be tied to the mast before he heard the Sirens. Policy as code follows the same logic: the rules are set calmly, before anyone is in a hurry to skip them.',
    },
    source: { es: 'Homero, Odisea XII', en: 'Homer, Odyssey XII' },
  },
  {
    ancient: { es: 'Delfos', en: 'Delphi' },
    modern: { es: 'Mínimo privilegio', en: 'Least privilege' },
    from: [28, 28],
    to: [72, 27],
    title: { es: 'Nada en exceso', en: 'Nothing in excess' },
    text: {
      es: 'Esta máxima estaba inscrita en Delfos. En IAM hay una regla parecida, el mínimo privilegio: cada quien tiene el acceso que necesita, y nada más.',
      en: 'This maxim was inscribed at Delphi. IAM has a similar rule, least privilege: everyone gets the access they need, and nothing more.',
    },
    source: { es: 'Pausanias, Descripción de Grecia X, 24', en: 'Pausanias, Description of Greece X, 24' },
  },
  {
    ancient: { es: 'Platón', en: 'Plato' },
    modern: { es: 'Agentes de IA', en: 'AI agents' },
    from: [36, 50],
    to: [65, 50],
    title: { es: 'La herramienta no reemplaza el juicio', en: 'The tool does not replace judgment' },
    text: {
      es: 'El rey Thamus advierte que la escritura puede dar apariencia de sabiduría sin que la haya. Con la IA cabe la misma duda; por eso, en Demeteo, mi herramienta para agentes de código, una persona aprueba cada merge.',
      en: 'King Thamus warns that writing can give the appearance of wisdom without the real thing. AI invites the same doubt, so in Demeteo, my tool for coding agents, a person approves every merge.',
    },
    source: { es: 'Platón, Fedro 275a', en: 'Plato, Phaedrus 275a' },
  },
  {
    ancient: { es: 'Vitruvio', en: 'Vitruvius' },
    modern: { es: 'Well-Architected', en: 'Well-Architected' },
    from: [27, 72],
    to: [73, 71],
    title: { es: 'Lo que se sostiene', en: 'What holds up' },
    text: {
      es: 'Vitruvio pedía que toda obra pública tuviera firmeza, utilidad y belleza. El Well-Architected Framework cumple un papel parecido en la nube: describe qué debe tener una buena arquitectura.',
      en: 'Vitruvius wanted every public work to have strength, utility and beauty. The Well-Architected Framework plays a similar role in the cloud: it describes what a good architecture needs.',
    },
    source: { es: 'Vitruvio, De architectura I, 3, 2', en: 'Vitruvius, De architectura I, 3, 2' },
  },
  {
    ancient: { es: 'Ariadna', en: 'Ariadne' },
    modern: { es: 'Teseo, mi app', en: 'Teseo, my app' },
    from: [34, 94],
    to: [67, 95],
    title: { es: 'Un hilo para no perderse', en: 'A thread to find the way back' },
    text: {
      es: 'Ariadna le dio a Teseo un hilo para salir del laberinto. Mi app Teseo registra en qué estabas trabajando, para que puedas retomarlo cuando saltas entre tareas.',
      en: 'Ariadne gave Theseus a thread to find his way out of the labyrinth. My app Teseo, his name in Spanish, records what you were working on, so you can pick it up again when you switch tasks.',
    },
    source: { es: 'Apolodoro, Epítome I, 9', en: 'Apollodorus, Epitome I, 9' },
  },
];

/** Frase de cierre, en la sección de contacto. */
export const closing = {
  greek: 'ἁρμονίη ἀφανὴς φανερῆς κρείσσων',
  translation: {
    es: 'La armonía oculta es superior a la manifiesta.',
    en: 'The hidden harmony is better than the open one.',
  } satisfies L10n,
  source: { es: 'Heráclito, fragmento B54', en: 'Heraclitus, fragment B54' } satisfies L10n,
};
