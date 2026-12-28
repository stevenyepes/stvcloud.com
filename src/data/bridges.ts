import type { L10n } from '../i18n/ui';

/**
 * El hilo del sitio: una idea antigua, unida a una práctica de hoy.
 * Las fuentes se verificaron en ediciones digitales (Perseus, Wikisource,
 * LacusCurtius); las citas en español son traducciones propias.
 */

/** La escena del inicio: Ulises atado al mástil. */
export const mast = {
  title: { es: 'Decidir antes de la tentación', en: 'Decide before you are tempted' },
  text: {
    es: 'Ulises pidió que lo ataran al mástil antes de oír a las sirenas. Las políticas como código siguen la misma lógica: las reglas se fijan con calma, antes de que la prisa invite a saltárselas.',
    en: 'Odysseus asked to be tied to the mast before he heard the Sirens. Policy as code follows the same logic: the rules are set calmly, before anyone is in a hurry to skip them.',
  },
  source: { es: 'Homero, Odisea XII', en: 'Homer, Odyssey XII' },
} satisfies Record<string, L10n>;

/** El mito de la caverna, en tres actos: preguntar, decidir, buscar. */
export const cave = {
  title: { es: 'Salir de la caverna', en: 'Leaving the cave' } satisfies L10n,
  scene: {
    es: 'Una persona encadenada frente a las sombras de un muro se libera, ve el fuego que las proyectaba y sale de la caverna hacia el sol',
    en: 'A person chained before the shadows on a wall is freed, sees the fire that cast them and walks out of the cave towards the sun',
  } satisfies L10n,
  acts: [
    {
      title: { es: 'Preguntar', en: 'Question' },
      text: {
        es: 'Platón imaginó a unas personas encadenadas que toman por reales las sombras de un muro. El pensamiento crítico empieza con una pregunta: ¿qué las proyecta?',
        en: 'Plato imagined people in chains who mistake the shadows on a wall for the real thing. Critical thinking starts with a question: what’s casting them?',
      },
      source: { es: 'Platón, República VII, 514a-515c', en: 'Plato, Republic VII, 514a-515c' },
    },
    {
      title: { es: 'Decidir', en: 'Decide' },
      text: {
        es: 'Sin cadenas, uno puede darse la vuelta y ver el fuego. Hoy las sombras también llegan en un feed o en la respuesta de una IA. Recuperar el control es mirar qué hay detrás antes de decidir.',
        en: 'Without the chains, you can turn around and see the fire. Today the shadows also show up in a feed or in an AI’s answer. Taking back control means looking at what’s behind them before you decide.',
      },
      source: { es: 'Platón, República VII, 515c-e', en: 'Plato, Republic VII, 515c-e' },
    },
    {
      title: { es: 'Buscar', en: 'Seek' },
      text: {
        es: 'Afuera, la luz deslumbra y los ojos tardan en acostumbrarse. Sócrates creía que valía la pena: «Una vida sin examen no merece ser vivida».',
        en: 'Outside, the light is blinding and your eyes take time to adjust. Socrates thought it was worth it: “The unexamined life is not worth living.”',
      },
      source: { es: 'Platón, República VII, 516a-b; Apología 38a', en: 'Plato, Republic VII, 516a-b; Apology 38a' },
    },
  ] satisfies Record<string, L10n>[],
};

/** Frase de cierre, en la sección de contacto. */
export const closing = {
  greek: 'ἁρμονίη ἀφανὴς φανερῆς κρείσσων',
  translation: {
    es: 'La armonía oculta es superior a la manifiesta.',
    en: 'The hidden harmony is better than the open one.',
  } satisfies L10n,
  source: { es: 'Heráclito, fragmento B54', en: 'Heraclitus, fragment B54' } satisfies L10n,
};
