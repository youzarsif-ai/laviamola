/**
 * ─────────────────────────────────────────────────────────────
 *  RECENSIONI REALI — copia qui le recensioni dalla scheda Google.
 *  Finché l'elenco è vuoto, il sito mostra un invito a leggere
 *  le recensioni direttamente su Google (nessuna recensione inventata).
 *
 *  Esempio:
 *  { author: 'Mario R.', rating: 5, text: 'Servizio impeccabile…', date: '2026-10' },
 * ─────────────────────────────────────────────────────────────
 */
export type Review = { author: string; rating: 1 | 2 | 3 | 4 | 5; text: string; date?: string };

export const REVIEWS: Review[] = [];

/** Valutazione media e numero recensioni Google (lascia null se non vuoi mostrarli) */
export const GOOGLE_RATING: { value: number; count: number } | null = null;
