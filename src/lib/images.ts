/** Ricerca delle foto caricate in src/assets/foto/ per nome (senza estensione). */
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/foto/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}', { eager: true });

export function findImage(key: string): ImageMetadata | undefined {
  const match = Object.entries(files).find(([path]) => path.replace(/\.[^.]+$/, '').endsWith(`/foto/${key}`));
  return match?.[1].default;
}
