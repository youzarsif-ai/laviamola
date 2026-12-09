/**
 * Scarica valutazione e recensioni Google della scheda Laviamola (Places API New)
 * e le salva in src/data/google-reviews.json.
 *
 *   GOOGLE_PLACES_API_KEY=... npm run reviews
 *
 * Google restituisce al massimo 5 recensioni ("più pertinenti").
 * Ripeti il comando quando vuoi aggiornarle.
 */
import { writeFileSync } from 'node:fs';

const KEY = process.env.GOOGLE_PLACES_API_KEY;
const QUERY = process.env.GOOGLE_PLACE_QUERY || 'Laviamola, Viale Alcide De Gasperi 73, 26013 Crema CR';
if (!KEY) {
  console.error('Manca GOOGLE_PLACES_API_KEY');
  process.exit(1);
}
const headers = { 'Content-Type': 'application/json', 'X-Goog-Api-Key': KEY };

const search = await fetch('https://places.googleapis.com/v1/places:searchText', {
  method: 'POST',
  headers: { ...headers, 'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress' },
  body: JSON.stringify({ textQuery: QUERY, languageCode: 'it', regionCode: 'IT' }),
}).then((r) => r.json());
const place = search.places?.[0];
if (!place) {
  console.error('Scheda non trovata per:', QUERY, JSON.stringify(search));
  process.exit(1);
}
console.log('Scheda:', place.displayName?.text, '—', place.formattedAddress);

const details = await fetch(`https://places.googleapis.com/v1/places/${place.id}?languageCode=it`, {
  headers: { ...headers, 'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews' },
}).then((r) => r.json());

const reviews = (details.reviews || []).map((r) => ({
  author: r.authorAttribution?.displayName || 'Cliente Google',
  rating: r.rating,
  text: (r.originalText?.text || r.text?.text || '').trim(),
  date: r.publishTime ? r.publishTime.slice(0, 7) : undefined,
  url: r.authorAttribution?.uri,
}));

const out = {
  fetchedAt: new Date().toISOString(),
  rating: details.rating ?? null,
  count: details.userRatingCount ?? null,
  mapsUrl: details.googleMapsUri ?? null,
  reviews,
};
writeFileSync(new URL('../src/data/google-reviews.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log(`Salvate ${reviews.length} recensioni · media ${out.rating} su ${out.count}`);
