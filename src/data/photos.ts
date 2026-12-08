/**
 * ─────────────────────────────────────────────────────────────
 *  FOTO — quale foto appare in ogni posizione del sito.
 *  Le foto stanno in src/assets/foto/lavori/ (ognuna una volta sola).
 *  Per cambiare una foto, cambia il nome a destra.
 *  Per una foto dedicata, carica un file con il nome della posizione
 *  (es. src/assets/foto/servizi/lavaggio-sedili-estrazione.jpg):
 *  ha la precedenza su questa tabella.
 *  Nelle pagine servizio che hanno una coppia prima/dopo verticale
 *  (vedi gallery.ts, campo `service`) al posto della foto c’è il confronto.
 * ─────────────────────────────────────────────────────────────
 */
export const PHOTO_SLOTS: Record<string, string> = {
  hero: 'lavori/lamborghini-urus',
  'home/dettaglio': 'lavori/chiavi-porsche-carrozzeria-lucida',
  'servizi/lavaggio-auto-a-mano': 'lavori/schiuma-cadillac-escalade',
  'servizi/pulizia-interni-auto': 'lavori/mclaren-570s-portiera-cerchio',
  'servizi/lavaggio-sedili-estrazione': 'lavori/mclaren-570s-biglietto',
  'servizi/sanificazione-auto-ozono': 'lavori/insegna-sede-crema',
  'servizi/lucidatura-carrozzeria': 'lavori/mclaren-570s-frontale',
  'servizi/trattamenti-nanotecnologici': 'lavori/jeep-wrangler-rubicon',
  'aziende/flotta': 'lavori/schiuma-cadillac-escalade',
  'chi-siamo/sede': 'lavori/insegna-sede-crema',
};
