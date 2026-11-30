# Foto del sito

Carica qui le foto (jpg, png, webp o avif, idealmente almeno 1600 px sul lato lungo).
Il sito le converte automaticamente in AVIF/WebP in più dimensioni.
Se un file manca, al suo posto viene mostrato un segnaposto elegante.

Usa **esattamente** questi nomi (l'estensione è libera):

| File | Dove appare |
|---|---|
| `hero.jpg` | Home, grande immagine in alto (sostituisce l'illustrazione con le gocce) |
| `home/dettaglio.jpg` | Home, sezione "Perché Laviamola" (verticale 4:5) |
| `servizi/lavaggio-auto-a-mano.jpg` | Pagina servizio |
| `servizi/pulizia-interni-auto.jpg` | Pagina servizio |
| `servizi/lavaggio-sedili-estrazione.jpg` | Pagina servizio |
| `servizi/sanificazione-auto-ozono.jpg` | Pagina servizio |
| `servizi/lucidatura-carrozzeria.jpg` | Pagina servizio |
| `servizi/trattamenti-nanotecnologici.jpg` | Pagina servizio |
| `galleria/sedile-prima.jpg` + `galleria/sedile-dopo.jpg` | Slider prima/dopo (anche in Home) |
| `galleria/cofano-prima.jpg` + `galleria/cofano-dopo.jpg` | Slider prima/dopo |
| `galleria/tappetini-prima.jpg` + `galleria/tappetini-dopo.jpg` | Slider prima/dopo |
| `galleria/foto-01.jpg` … `galleria/foto-08.jpg` | Griglia foto della galleria |
| `aziende/flotta.jpg` | Pagina Aziende e flotte (verticale 3:4) |
| `chi-siamo/youssef.jpg` | Pagina Chi siamo (verticale 4:5) |

Per i prima/dopo scatta le due foto **dalla stessa posizione e inquadratura**.
Titoli e didascalie si modificano in `src/data/gallery.ts`.

Il logo va in `src/assets/logo.svg` (oppure `.png` / `.webp` con sfondo trasparente).
