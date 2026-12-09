# Laviamola — sito web

Sito vetrina di **Laviamola di Youssef Gharmin**, lavaggio auto a mano e car detailing a Crema (CR).
Costruito con [Astro](https://astro.build): genera pagine HTML statiche, velocissime e ottimizzate per la SEO locale.
Titoli in **Fraunces**, testi in **Manrope**; colori: navy scuro e ciano del logo (`#00c3e1`).

## Pagine

| URL | Contenuto |
|---|---|
| `/` | Home: hero, numeri, perché noi, servizi, vetrina prima/dopo, lavori recenti, per chi, come funziona, recensioni, dove siamo, FAQ |
| `/servizi/` | Panoramica servizi + extra |
| `/servizi/<servizio>/` | 6 pagine servizio con prezzo, cosa include, FAQ (dati strutturati Service + FAQPage) |
| `/prezzi/` | Listino "a partire da" / su preventivo |
| `/galleria/` | Slider prima/dopo, griglia foto con filtri e lightbox |
| `/aziende-flotte/` | Offerta per flotte con modulo dedicato |
| `/chi-siamo/` | Storia, valori, dove siamo |
| `/contatti/` | Canali di contatto, modulo preventivo, mappa |
| `/privacy/`, `/cookie/` | Note legali |

## Cosa personalizzare (senza toccare il codice delle pagine)

| Cosa | File |
|---|---|
| Telefono, email, indirizzo, orari, social, **ID Google Analytics**, **chiave Web3Forms** | `src/data/site.ts` |
| Testi, prezzi e FAQ dei servizi | `src/data/services.ts` |
| Recensioni Google reali (carosello) + valutazione media | `npm run reviews` (automatico, vedi sotto) oppure a mano in `src/data/reviews.ts` |
| Prima/dopo e foto della galleria | `src/data/gallery.ts` |
| Quale foto appare in ogni pagina | `src/data/photos.ts` |
| FAQ della home | `src/data/faq.ts` |
| Foto, logo e icone | vedi `src/assets/foto/LEGGIMI.md` |

### Google Analytics 4
Inserisci l'ID (es. `G-ABC123XYZ`) in `gaId` dentro `src/data/site.ts`. Da quel momento compare il banner cookie
(conforme alle linee guida del Garante: Accetta/Rifiuta con pari evidenza, X = rifiuto) e GA4 si carica solo dopo il consenso.
Eventi tracciati per i KPI: `click_whatsapp`, `click_call`, `click_email`, `click_directions`, `click_quote`,
`form_submit` (con `method` = whatsapp / email / mailto), `click_reviews`, `click_social`, `map_load`.
Segna `click_whatsapp`, `click_call` e `form_submit` come **eventi chiave** in GA4.

### Modulo preventivo
- **Invia su WhatsApp**: apre la chat con il messaggio già compilato (nessuna configurazione).
- **Invia via email**: crea una chiave gratuita su [web3forms.com](https://web3forms.com) con `info@laviamola.it`
  e incollala in `web3formsKey`. Senza chiave, il pulsante apre il programma di posta del cliente.

## Sviluppo

Serve Node.js 22.

```bash
npm install
npm run dev      # anteprima con ricarica automatica su http://localhost:4321
npm run build    # genera il sito in dist/
npm run preview  # anteprima della build
```

## Pubblicazione su Cloudflare Pages

1. Cloudflare → **Workers & Pages → Create → Pages → Connect to Git** e seleziona questo repository.
2. Impostazioni di build: framework **Astro**, comando `npm run build`, cartella di output `dist`.
   La versione di Node è letta da `.node-version`.
3. **Custom domains** → aggiungi `laviamola.it` e `www.laviamola.it`.
4. Per reindirizzare `www` → dominio principale: **Rules → Redirect Rules** (o Bulk Redirects) con redirect 301.
5. Dopo la pubblicazione, invia `https://laviamola.it/sitemap-index.xml` a Google Search Console.

Header di sicurezza e cache sono in `public/_headers`.

## Dopo la messa online (SEO locale)
- Collega il sito alla scheda **Google Business Profile** e imposta in `reviewsUrl` il link "Chiedi recensioni".
- Verifica che nome, indirizzo e telefono siano identici su sito, Google, Facebook e Instagram.
- Fai rivedere i testi di privacy e cookie da un consulente.

## Recensioni Google nel carosello

Il carosello compare da solo appena c'è almeno una recensione reale. Due modi:

1. **Automatico** (Google Places API): crea una chiave API su Google Cloud con "Places API (New)" attiva, poi
   `GOOGLE_PLACES_API_KEY=la-tua-chiave npm run reviews` → scrive `src/data/google-reviews.json`
   (media, numero recensioni e fino a 5 recensioni). Ripeti quando vuoi aggiornarle, poi pubblica.
2. **A mano**: copia le recensioni dalla scheda Google in `REVIEWS` dentro `src/data/reviews.ts`.

Le due fonti si sommano. Mai recensioni inventate: senza dati il sito mostra solo il rimando alla scheda Google.
