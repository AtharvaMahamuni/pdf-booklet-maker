import type { DevotionalDocument } from '../../types/devotional';
import { sukhkartaDukhharta } from './sukhkarta-dukhharta';
import { jaiGaneshDeva } from './jai-ganesh-deva';
import { lavthavtiVikrala } from './lavthavti-vikrala';
import { omJaiShivOmkara } from './om-jai-shiv-omkara';
import { durgeDurghatBhari } from './durge-durghat-bhari';
import { mantraPushpanjali } from './mantra-pushpanjali';
import { hanumanLalaAarti } from './hanuman-lala';
import { omJaiLakshmiMata } from './om-jai-lakshmi-mata';
import { aartiKunjBihariKi } from './aarti-kunj-bihari-ki';
import { hanumanChalisa } from './hanuman-chalisa';
import { omJaiJagdishHare } from './om-jai-jagdish-hare';
import { jaiAmbeGauri } from './jai-ambe-gauri';

export const PRAYERS: DevotionalDocument[] = [
  sukhkartaDukhharta,
  jaiGaneshDeva,
  lavthavtiVikrala,
  omJaiShivOmkara,
  durgeDurghatBhari,
  mantraPushpanjali,
  hanumanLalaAarti,
  omJaiLakshmiMata,
  aartiKunjBihariKi,
  hanumanChalisa,
  omJaiJagdishHare,
  jaiAmbeGauri,
];

export function getPrayerBySlug(slug: string): DevotionalDocument | undefined {
  return PRAYERS.find((p) => p.slug === slug);
}

export function getPrayersByDeity(deitySlug: string): DevotionalDocument[] {
  return PRAYERS.filter((p) => p.deitySlugs.includes(deitySlug));
}
