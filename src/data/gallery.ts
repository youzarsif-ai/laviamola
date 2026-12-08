/**
 * ─────────────────────────────────────────────────────────────
 *  GALLERIA — coppie prima/dopo e foto singole.
 *  Foto singole: carica il file in src/assets/foto/lavori/ e aggiungi
 *  una riga a PHOTOS (src = "lavori/nome-file" senza estensione).
 *  Prima/dopo: carica le due foto in src/assets/foto/galleria/ con i
 *  nomi indicati; la coppia appare da sola quando ci sono entrambe.
 *  I filtri mostrano solo le categorie che hanno almeno una foto.
 * ─────────────────────────────────────────────────────────────
 */
export type Category = 'esterni' | 'interni' | 'lucidatura' | 'tessuti';

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'esterni', label: 'Esterni' },
  { id: 'interni', label: 'Interni' },
  { id: 'tessuti', label: 'Sedili e tessuti' },
  { id: 'lucidatura', label: 'Lucidatura' },
];

/** Coppie prima/dopo: compaiono solo quando entrambe le foto sono caricate. */
export const BEFORE_AFTER = [
  { title: 'Sedile in tessuto — lavaggio a estrazione', before: 'galleria/sedile-prima', after: 'galleria/sedile-dopo', category: 'tessuti' as Category },
  { title: 'Cofano — lucidatura carrozzeria', before: 'galleria/cofano-prima', after: 'galleria/cofano-dopo', category: 'lucidatura' as Category },
  { title: 'Tappetini — pulizia interni', before: 'galleria/tappetini-prima', after: 'galleria/tappetini-dopo', category: 'interni' as Category },
];

export const PHOTOS = [
  { src: 'lavori/lamborghini-urus', alt: 'Lamborghini Urus arancione con la carrozzeria lucida dopo il lavaggio', category: 'lucidatura' as Category },
  { src: 'lavori/schiuma-cadillac-escalade', alt: 'Cadillac Escalade coperta di schiuma attiva durante il lavaggio a mano', category: 'esterni' as Category },
  { src: 'lavori/mclaren-570s-frontale', alt: 'Frontale di una McLaren 570S bianca: riflessi sulla vernice lucidata', category: 'lucidatura' as Category },
  { src: 'lavori/jeep-wrangler-rubicon', alt: 'Jeep Wrangler Rubicon blu pulita e brillante, con cerchi e gomme trattati', category: 'esterni' as Category },
  { src: 'lavori/chiavi-porsche-carrozzeria-lucida', alt: 'Chiavi Porsche e biglietto Laviamola su un cofano nero lucido che riflette gli alberi', category: 'lucidatura' as Category },
  { src: 'lavori/mclaren-570s-portiera-cerchio', alt: 'McLaren 570S con la portiera ad ali aperta e il cerchio pulito, pinze gialle in vista', category: 'esterni' as Category },
  { src: 'lavori/mclaren-570s-biglietto', alt: 'McLaren 570S bianca con il biglietto da visita Laviamola sul parafango', category: 'esterni' as Category },
];

import { findImage } from '../lib/images';
/** Coppie con entrambe le foto caricate */
export const READY_BEFORE_AFTER = BEFORE_AFTER.filter((b) => findImage(b.before) && findImage(b.after));
/** Foto realmente presenti e categorie che ne hanno almeno una */
export const READY_PHOTOS = PHOTOS.filter((p) => findImage(p.src));
export const USED_CATEGORIES = CATEGORIES.filter((c) => READY_PHOTOS.some((p) => p.category === c.id));
