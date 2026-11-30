/**
 * ─────────────────────────────────────────────────────────────
 *  GALLERIA — coppie prima/dopo e foto singole.
 *  Carica i file in src/assets/foto/galleria/ con i nomi indicati
 *  (jpg, png, webp o avif). Se un file manca, viene mostrato un
 *  segnaposto elegante al suo posto.
 * ─────────────────────────────────────────────────────────────
 */
export type Category = 'esterni' | 'interni' | 'lucidatura' | 'tessuti';

export const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'esterni', label: 'Esterni' },
  { id: 'interni', label: 'Interni' },
  { id: 'tessuti', label: 'Sedili e tessuti' },
  { id: 'lucidatura', label: 'Lucidatura' },
];

export const BEFORE_AFTER = [
  { title: 'Sedile in tessuto — lavaggio a estrazione', before: 'galleria/sedile-prima', after: 'galleria/sedile-dopo', category: 'tessuti' as Category },
  { title: 'Cofano — lucidatura carrozzeria', before: 'galleria/cofano-prima', after: 'galleria/cofano-dopo', category: 'lucidatura' as Category },
  { title: 'Tappetini — pulizia interni', before: 'galleria/tappetini-prima', after: 'galleria/tappetini-dopo', category: 'interni' as Category },
];

export const PHOTOS = [
  { src: 'galleria/foto-01', alt: 'Carrozzeria lucida dopo il lavaggio a mano', category: 'esterni' as Category },
  { src: 'galleria/foto-02', alt: 'Cruscotto pulito e igienizzato', category: 'interni' as Category },
  { src: 'galleria/foto-03', alt: 'Cerchio in lega pulito a mano', category: 'esterni' as Category },
  { src: 'galleria/foto-04', alt: 'Riflessi sulla vernice dopo la lucidatura', category: 'lucidatura' as Category },
  { src: 'galleria/foto-05', alt: 'Sedili in tessuto dopo il lavaggio a estrazione', category: 'tessuti' as Category },
  { src: 'galleria/foto-06', alt: 'Gocce d’acqua su vernice con trattamento nanotecnologico', category: 'esterni' as Category },
  { src: 'galleria/foto-07', alt: 'Abitacolo completo dopo la pulizia interni', category: 'interni' as Category },
  { src: 'galleria/foto-08', alt: 'Dettaglio dei sedili in pelle trattati', category: 'interni' as Category },
];
