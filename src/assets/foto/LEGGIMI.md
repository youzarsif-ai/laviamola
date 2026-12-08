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

Mancano ancora foto dedicate per **Lavaggio sedili a estrazione** e **Sanificazione e ozono**
(ora usano una foto della McLaren e dell'insegna): appena ne hai, caricale con quei nomi.

## Prima e dopo
Carica le coppie in `src/assets/foto/galleria/` con i nomi di `BEFORE_AFTER` in `src/data/gallery.ts`
(es. `sedile-prima.jpg` + `sedile-dopo.jpg`), scattate dalla stessa posizione.
Quando c'è almeno una coppia completa, nella home la sezione "Prima e dopo" sostituisce "Lavori recenti"
e in Galleria compaiono gli slider da trascinare.

## Logo e icone
- `src/assets/logo-bianco.webp`: logo per fondi scuri (intestazione e piè di pagina)
- `src/assets/logo-nero.webp`: logo per fondi chiari e per la stampa
- `public/favicon.ico`, `public/favicon-32.png`, `public/favicon-48.png`, `public/apple-touch-icon.png`,
  `public/icon-192.png`, `public/icon-512.png`: icona con la stellina
- `public/og-image.jpg`: anteprima quando il sito viene condiviso (1200×630)
