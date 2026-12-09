/**
 * ─────────────────────────────────────────────────────────────
 *  RECENSIONI REALI — due fonti, unite nel carosello:
 *  1. google-reviews.json: generato da `npm run reviews`
 *     (Google Places API, serve la chiave GOOGLE_PLACES_API_KEY).
 *  2. REVIEWS qui sotto: recensioni copiate a mano dalla scheda Google.
 *  Nessuna recensione inventata: se entrambe sono vuote il sito mostra
 *  solo un invito a leggerle su Google.
 *
 *  Esempio di recensione a mano:
 *  { author: 'Mario R.', rating: 5, text: 'Servizio impeccabile…', date: '2026-10' },
 * ─────────────────────────────────────────────────────────────
 */
import google from './google-reviews.json';

export type Review = { author: string; rating: 1 | 2 | 3 | 4 | 5; text: string; date?: string; url?: string };

export const REVIEWS: Review[] = [];

/** Valutazione media e numero recensioni, se non arrivano da Google (lascia null per non mostrarli) */
export const GOOGLE_RATING: { value: number; count: number } | null = null;

type GoogleData = { rating: number | null; count: number | null; mapsUrl: string | null; reviews: Review[] };
const g = google as unknown as GoogleData;

/** Tutte le recensioni da mostrare: prima quelle a mano, poi quelle Google (senza doppioni) */
export const ALL_REVIEWS: Review[] = [
  ...REVIEWS,
  ...g.reviews.filter((r) => r.text && !REVIEWS.some((m) => m.author === r.author)),
];

/** Punteggio da mostrare: quello Google aggiornato, altrimenti quello inserito a mano */
export const RATING = g.rating && g.count ? { value: g.rating, count: g.count } : GOOGLE_RATING;
export const GOOGLE_MAPS_URL = g.mapsUrl;
