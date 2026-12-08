/** Ricerca delle foto caricate in src/assets/foto/ per nome (senza estensione). */
import { PHOTO_SLOTS } from '../data/photos';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/foto/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}', { eager: true });

function findFile(key: string): ImageMetadata | undefined {
  const match = Object.entries(files).find(([path]) => path.replace(/\.[^.]+$/, '').endsWith(`/foto/${key}`));
  return match?.[1].default;
}

/**
 * Cerca prima un file con quel nome esatto (es. servizi/lavaggio-auto-a-mano.jpg);
 * se non c'è, usa la foto assegnata a quella posizione in src/data/photos.ts.
 */
export function findImage(key: string): ImageMetadata | undefined {
  return findFile(key) ?? (PHOTO_SLOTS[key] ? findFile(PHOTO_SLOTS[key]) : undefined);
}
