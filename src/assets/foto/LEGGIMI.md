# Foto del sito

Le foto stanno in `src/assets/foto/lavori/` (jpg, png, webp o avif, idealmente almeno 1600 px sul lato lungo).
Il sito le converte automaticamente in AVIF/WebP in più dimensioni per telefono, tablet e computer.

## Aggiungere foto alla galleria
1. Carica il file in `src/assets/foto/lavori/`, con un nome descrittivo (es. `bmw-x5-interni.jpg`).
2. Aggiungi una riga a `PHOTOS` in `src/data/gallery.ts` con il nome senza estensione, una descrizione e la categoria
   (`esterni`, `interni`, `tessuti`, `lucidatura`). I filtri mostrano solo le categorie che hanno almeno una foto.
   Le prime foto della lista compaiono anche nella sezione "Lavori recenti" della home.

## Cambiare la foto di una posizione
La tabella in `src/data/photos.ts` dice quale foto appare in ogni posizione (hero della home, pagine servizio,
Chi siamo, Aziende e flotte). Cambia il nome a destra.

Oppure carica una foto dedicata con il nome della posizione: ha la precedenza sulla tabella.

| File dedicato | Dove appare |
|---|---|
| `hero.jpg` | Home, grande foto in alto |
| `home/dettaglio.jpg` | Home, sezione "Perché Laviamola" (verticale 4:5) |
| `servizi/<nome-servizio>.jpg` | Pagina del servizio (es. `servizi/lavaggio-sedili-estrazione.jpg`) |
| `aziende/flotta.jpg` | Pagina Aziende e flotte (verticale 3:4) |
| `chi-siamo/sede.jpg` | Pagina Chi siamo (verticale 4:5) |

Nelle pagine servizio che hanno una coppia prima/dopo verticale, al posto della foto c'è il confronto
(vedi sotto): oggi Lavaggio a mano, Pulizia interni, Lavaggio sedili e Sanificazione.

## Prima e dopo
Le coppie stanno in `src/assets/foto/galleria/` (`<nome>-prima.jpg` + `<nome>-dopo.jpg`) e sono elencate in
`BEFORE_AFTER` in `src/data/gallery.ts`, ognuna con titolo, testo breve, proporzione e pagina servizio.

**Le due foto devono avere lo stesso taglio e le stesse dimensioni in pixel**, altrimenti il cursore non combacia.
Scattale dalla stessa posizione; se sono leggermente diverse vanno allineate e ritagliate prima di caricarle
(le coppie attuali sono state allineate così, in verticale 4:5 o in orizzontale 16:10).

Dove compaiono:
- **Home**: vetrina con selettore, con le prime 4 coppie verticali.
- **Galleria**: tutte le coppie (le orizzontali a tutta larghezza, le verticali in due colonne).
- **Pagina servizio** (campo `service`): la coppia verticale prende il posto della foto, quelle orizzontali
  hanno una sezione "Prima e dopo" dedicata.

## Logo e icone
- `src/assets/logo-bianco.webp`: logo per fondi scuri (intestazione e piè di pagina)
- `src/assets/logo-nero.webp`: logo per fondi chiari e per la stampa
- `public/favicon.ico`, `public/favicon-32.png`, `public/favicon-48.png`, `public/apple-touch-icon.png`,
  `public/icon-192.png`, `public/icon-512.png`: icona con la stellina
- `public/og-image.jpg`: anteprima quando il sito viene condiviso (1200×630)
