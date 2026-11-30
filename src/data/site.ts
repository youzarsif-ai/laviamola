/**
 * ─────────────────────────────────────────────────────────────
 *  DATI AZIENDALI — modifica qui, si aggiorna tutto il sito.
 * ─────────────────────────────────────────────────────────────
 */
export const SITE = {
  name: 'Laviamola',
  legalName: 'LAVIAMOLA di Youssef Gharmin',
  owner: 'Youssef Gharmin',
  vat: '01824160194',
  url: 'https://laviamola.it',

  phone: '+39 388 799 4845',
  phoneHref: 'tel:+393887994845',
  /** Numero WhatsApp in formato internazionale senza "+" né spazi */
  whatsapp: '393887994845',
  email: 'info@laviamola.it',

  address: {
    street: 'Viale Alcide De Gasperi 73',
    cap: '26013',
    city: 'Crema',
    province: 'CR',
    region: 'Lombardia',
    country: 'IT',
  },
  /** Autolavaggio partner all'interno del quale opera Laviamola */
  partner: 'Auto Lavami',

  hours: {
    label: 'Lun – Dom',
    open: '09:00',
    close: '19:00',
    /** Reperibilità telefonica / WhatsApp */
    phone: '09:00 – 22:00',
  },

  social: {
    instagram: 'https://www.instagram.com/laviamola.it/',
    facebook: 'https://www.facebook.com/laviamola.it/',
    handle: '@laviamola.it',
  },

  /** Link Google Maps (indicazioni) */
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Laviamola%2C%20Viale%20Alcide%20De%20Gasperi%2073%2C%2026013%20Crema%20CR',
  /** Incorporamento mappa (caricato solo dopo il clic dell'utente) */
  mapsEmbed:
    'https://www.google.com/maps?q=Viale%20Alcide%20De%20Gasperi%2073%2C%2026013%20Crema%20CR&output=embed',
  /**
   * Link alla scheda Google Business Profile per leggere / lasciare recensioni.
   * Sostituisci con il link "Chiedi recensioni" della tua scheda (es. https://g.page/r/XXXX/review).
   */
  reviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Laviamola%20Crema',

  /**
   * Google Analytics 4 — inserisci il tuo ID (es. "G-ABC123XYZ").
   * Se vuoto: nessun cookie di terze parti e nessun banner cookie.
   */
  gaId: '',

  /**
   * Web3Forms — chiave gratuita da https://web3forms.com (inserisci info@laviamola.it).
   * Se vuota, il pulsante "Invia via email" apre il programma di posta del cliente.
   */
  web3formsKey: '',
} as const;

export const fullAddress = `${SITE.address.street}, ${SITE.address.cap} ${SITE.address.city} (${SITE.address.province})`;

/** Crea un link WhatsApp con messaggio precompilato */
export function waLink(text = 'Ciao Laviamola! Vorrei informazioni su un trattamento per la mia auto.') {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const NAV = [
  { href: '/servizi/', label: 'Servizi' },
  { href: '/prezzi/', label: 'Prezzi' },
  { href: '/galleria/', label: 'Galleria' },
  { href: '/aziende-flotte/', label: 'Aziende' },
  { href: '/chi-siamo/', label: 'Chi siamo' },
  { href: '/contatti/', label: 'Contatti' },
] as const;
