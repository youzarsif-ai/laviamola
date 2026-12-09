/**
 * ─────────────────────────────────────────────────────────────
 *  GALLERIA — coppie prima/dopo e foto singole.
 *  Foto singole: carica il file in src/assets/foto/lavori/ e aggiungi
 *  una riga a PHOTOS (src = "lavori/nome-file" senza estensione,
 *  title = modello dell'auto, mostrato come didascalia).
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

/**
 * Coppie prima/dopo: compaiono solo quando entrambe le foto sono caricate.
 * Le due foto devono essere inquadrate allo stesso modo (stesso taglio e
 * stesse dimensioni), altrimenti il cursore non combacia.
 *  - label:   nome breve usato nei selettori
 *  - text:    una riga che racconta il lavoro
 *  - ratio:   proporzione delle foto ('4 / 5' verticale, '16 / 10' orizzontale)
 *  - service: slug della pagina servizio in cui mostrare il confronto
 */
export type BeforeAfterPair = {
  id: string;
  label: string;
  title: string;
  text: string;
  before: string;
  after: string;
  ratio: string;
  service?: string;
};

export const BEFORE_AFTER: BeforeAfterPair[] = [
  {
    id: 'abitacolo',
    label: 'Abitacolo',
    title: 'Abitacolo — pulizia interni completa',
    text: 'Pedaliera, moquette e plastiche liberate da terra, sabbia e polvere incrostata.',
    before: 'galleria/abitacolo-prima',
    after: 'galleria/abitacolo-dopo',
    ratio: '4 / 5',
    service: 'pulizia-interni-auto',
  },
  {
    id: 'sedili-posteriori',
    label: 'Sedili',
    title: 'Sedili posteriori — lavaggio a estrazione',
    text: 'Tessuti e tappeto lavati in profondità: via macchie, briciole e aloni.',
    before: 'galleria/sedili-posteriori-prima',
    after: 'galleria/sedili-posteriori-dopo',
    ratio: '4 / 5',
    service: 'lavaggio-sedili-estrazione',
  },
  {
    id: 'volante',
    label: 'Volante',
    title: 'Volante in Alcantara — pulizia e igienizzazione',
    text: 'La superficie più toccata dell’auto, riportata morbida, uniforme e igienizzata.',
    before: 'galleria/volante-prima',
    after: 'galleria/volante-dopo',
    ratio: '4 / 5',
    service: 'sanificazione-auto-ozono',
  },
  {
    id: 'vano-motore',
    label: 'Vano motore',
    title: 'Vano motore — pulizia e rigenerazione',
    text: 'Polvere e grasso rimossi a mano, plastiche rigenerate con un finish satinato.',
    before: 'galleria/vano-motore-prima',
    after: 'galleria/vano-motore-dopo',
    ratio: '4 / 5',
    service: 'lavaggio-auto-a-mano',
  },
  {
    id: 'faro',
    label: 'Faro',
    title: 'Faro anteriore — ripristino e lucidatura',
    text: 'Plastica ingiallita e opaca riportata trasparente: più luce e un frontale come nuovo.',
    before: 'galleria/faro-prima',
    after: 'galleria/faro-dopo',
    ratio: '16 / 10',
    service: 'lucidatura-carrozzeria',
  },
];

export const PHOTOS = [
  { src: 'lavori/lamborghini-urus', title: 'Lamborghini Urus', alt: 'Lamborghini Urus arancione con la carrozzeria lucida dopo il lavaggio', category: 'lucidatura' as Category },
  { src: 'lavori/schiuma-cadillac-escalade', title: 'Cadillac Escalade', alt: 'Cadillac Escalade coperta di schiuma attiva durante il lavaggio a mano', category: 'esterni' as Category },
  { src: 'lavori/mclaren-570s-frontale', title: 'McLaren 570S', alt: 'Frontale di una McLaren 570S bianca: riflessi sulla vernice lucidata', category: 'lucidatura' as Category },
  { src: 'lavori/jeep-wrangler-rubicon', title: 'Jeep Wrangler Rubicon', alt: 'Jeep Wrangler Rubicon blu pulita e brillante, con cerchi e gomme trattati', category: 'esterni' as Category },
  { src: 'lavori/chiavi-porsche-carrozzeria-lucida', title: 'Porsche', alt: 'Chiavi Porsche e biglietto Laviamola su un cofano nero lucido che riflette gli alberi', category: 'lucidatura' as Category },
  { src: 'lavori/mclaren-570s-portiera-cerchio', title: 'McLaren 570S', alt: 'McLaren 570S con la portiera ad ali aperta e il cerchio pulito, pinze gialle in vista', category: 'esterni' as Category },
  { src: 'lavori/mclaren-570s-biglietto', title: 'McLaren 570S', alt: 'McLaren 570S bianca con il biglietto da visita Laviamola sul parafango', category: 'esterni' as Category },
];

import { findImage } from '../lib/images';
/** Coppie con entrambe le foto caricate */
export const READY_BEFORE_AFTER = BEFORE_AFTER.filter((b) => findImage(b.before) && findImage(b.after));
/** Foto realmente presenti e categorie che ne hanno almeno una */
export const READY_PHOTOS = PHOTOS.filter((p) => findImage(p.src));
export const USED_CATEGORIES = CATEGORIES.filter((c) => READY_PHOTOS.some((p) => p.category === c.id));
