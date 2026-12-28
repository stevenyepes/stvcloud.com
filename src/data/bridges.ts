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

/** Frase de cierre, en la sección de contacto. */
export const closing = {
  greek: 'ἁρμονίη ἀφανὴς φανερῆς κρείσσων',
  translation: {
    es: 'La armonía oculta es superior a la manifiesta.',
    en: 'The hidden harmony is better than the open one.',
  } satisfies L10n,
  source: { es: 'Heráclito, fragmento B54', en: 'Heraclitus, fragment B54' } satisfies L10n,
};
