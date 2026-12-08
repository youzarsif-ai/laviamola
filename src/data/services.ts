/**
 * ─────────────────────────────────────────────────────────────
 *  SERVIZI — testi, prezzi e FAQ di ogni pagina servizio.
 *  Prezzi: indica `price` (es. "da €15") oppure lascia null
 *  per mostrare "Su preventivo".
 * ─────────────────────────────────────────────────────────────
 */
export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  price: string | null;
  priceNote?: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  body: string[];
  includes: string[];
  benefits: { title: string; text: string }[];
  idealFor: string[];
  faq: { q: string; a: string }[];
  /** Nome file in src/assets/foto/servizi/ (senza estensione) */
  image: string;
  imageAlt: string;
  waMessage: string;
};

export const SERVICES: Service[] = [
  {
    slug: 'lavaggio-auto-a-mano',
    name: 'Lavaggio auto a mano',
    short: 'Esterni lavati interamente a mano, con prodotti professionali e massima delicatezza sulla vernice.',
    icon: 'hand',
    price: null,
    metaTitle: 'Lavaggio auto a mano a Crema | Laviamola',
    metaDescription:
      'Lavaggio auto a mano a Crema: carrozzeria, cerchi e vetri trattati con prodotti professionali e tecniche delicate. Aperti 7 giorni su 7, 09:00–19:00.',
    h1: 'Lavaggio auto a mano a Crema',
    lead: 'Niente rulli, niente fretta: la tua auto viene lavata a mano, pannello dopo pannello, per una pulizia profonda che rispetta la vernice.',
    body: [
      'Il lavaggio a mano è il modo più sicuro per pulire la carrozzeria. Ogni superficie viene trattata singolarmente, con prodotti professionali e strumenti delicati, così lo sporco viene rimosso senza trascinarlo sulla vernice.',
      'Curiamo anche i dettagli che un lavaggio automatico trascura: cerchi, passaruota, soglie delle portiere, vetri e specchietti. Il risultato è un’auto pulita davvero, non solo “a colpo d’occhio”.',
    ],
    includes: [
      'Prelavaggio per ammorbidire lo sporco',
      'Lavaggio carrozzeria interamente a mano',
      'Pulizia cerchi e passaruota',
      'Vetri e specchietti senza aloni',
      'Asciugatura delicata in microfibra',
      'Controllo pressione pneumatici su richiesta',
    ],
    benefits: [
      { title: 'Delicato sulla vernice', text: 'Meno attrito e meno micrograffi rispetto ai sistemi automatici.' },
      { title: 'Più accurato', text: 'Raggiungiamo i punti dove le spazzole non arrivano.' },
      { title: 'Prodotti professionali', text: 'Detergenti specifici per carrozzeria, cerchi e vetri.' },
    ],
    idealFor: ['Pendolari che vogliono un’auto sempre in ordine', 'Auto nuove o con vernice delicata', 'Chi vuole un risultato superiore all’autolavaggio automatico'],
    faq: [
      { q: 'Quanto dura un lavaggio a mano?', a: 'Dipende da dimensioni e condizioni dell’auto. Scrivici su WhatsApp con modello e servizio desiderato: ti diamo una stima precisa dei tempi.' },
      { q: 'Serve prenotare?', a: 'Non c’è una prenotazione rigida: siamo aperti 7 giorni su 7 dalle 09:00 alle 19:00. Per evitare attese ti consigliamo di avvisarci prima con un messaggio.' },
    ],
    image: 'lavaggio-auto-a-mano',
    imageAlt: 'Cadillac Escalade coperta di schiuma attiva durante il lavaggio a mano da Laviamola',
    waMessage: 'Ciao Laviamola! Vorrei un preventivo per il lavaggio auto a mano.',
  },
  {
    slug: 'pulizia-interni-auto',
    name: 'Pulizia interni',
    short: 'Aspirazione profonda, plastiche, cruscotto, vetri e tappetini: abitacolo come nuovo.',
    icon: 'steering-wheel',
    price: 'da €15',
    metaTitle: 'Pulizia interni auto a Crema da €15 | Laviamola',
    metaDescription:
      'Pulizia interni auto a Crema a partire da €15: aspirazione, plastiche, cruscotto, vetri e tappetini trattati a mano. Ripristino interni e rimozione macchie.',
    h1: 'Pulizia interni auto a Crema',
    lead: 'L’abitacolo è il posto in cui passi più tempo. Lo rimettiamo a nuovo, a mano, dalle bocchette dell’aria fino alle guide dei sedili.',
    body: [
      'Polvere, briciole, peli di animali e aloni si accumulano in fretta, soprattutto se usi l’auto ogni giorno. La nostra pulizia interni parte da un’aspirazione profonda e prosegue con la pulizia di tutte le superfici: plastiche, cruscotto, pannelli porta, vetri interni e tappetini.',
      'Per interni particolarmente provati proponiamo il ripristino: rimozione macchie, trattamento dei tessuti a estrazione e sanificazione, per ritrovare un abitacolo pulito, igienizzato e piacevole da vivere.',
    ],
    includes: [
      'Aspirazione completa di sedili, moquette e bagagliaio',
      'Pulizia plastiche, cruscotto e pannelli porta',
      'Bocchette, fessure e comandi',
      'Vetri interni senza aloni',
      'Pulizia tappetini',
      'Rimozione macchie su richiesta',
    ],
    benefits: [
      { title: 'Igiene reale', text: 'Rimuoviamo polvere e residui anche nei punti nascosti.' },
      { title: 'Cura dei materiali', text: 'Prodotti specifici per plastica, pelle e tessuto.' },
      { title: 'Prezzo chiaro', text: 'A partire da €15, con preventivo preciso prima di iniziare.' },
    ],
    idealFor: ['Famiglie con bambini e animali', 'Pendolari e chi usa l’auto ogni giorno', 'Chi deve vendere o restituire un’auto'],
    faq: [
      { q: 'Cosa influisce sul prezzo della pulizia interni?', a: 'Dimensioni dell’abitacolo, quantità di sporco e presenza di peli o macchie. Il prezzo parte da €15: ti confermiamo il costo esatto prima di iniziare.' },
      { q: 'Pulite anche gli interni in pelle?', a: 'Sì, con prodotti dedicati che puliscono senza seccare il materiale.' },
    ],
    image: 'pulizia-interni-auto',
    imageAlt: 'McLaren 570S con la portiera aperta e il cerchio pulito, curata da Laviamola',
    waMessage: 'Ciao Laviamola! Vorrei un preventivo per la pulizia interni della mia auto.',
  },
  {
    slug: 'lavaggio-sedili-estrazione',
    name: 'Lavaggio sedili e tessuti a estrazione',
    short: 'Iniezione-estrazione per rimuovere sporco profondo, macchie e odori da sedili e moquette.',
    icon: 'armchair',
    price: '€20',
    priceNote: 'circa, a sedile',
    metaTitle: 'Lavaggio sedili auto a estrazione a Crema | Laviamola',
    metaDescription:
      'Lavaggio sedili auto e tessuti a iniezione-estrazione a Crema, circa €20 a sedile. Rimozione macchie, sporco profondo e cattivi odori da sedili e moquette.',
    h1: 'Lavaggio sedili e tessuti a estrazione a Crema',
    lead: 'Il tessuto trattiene sporco, sudore e odori in profondità. Con l’iniezione-estrazione li portiamo fuori, fibra dopo fibra.',
    body: [
      'Il lavaggio a iniezione-estrazione spinge una soluzione detergente in profondità nel tessuto e la aspira subito dopo, insieme allo sporco disciolto. È il metodo più efficace per sedili, moquette, tappetini e cielo dell’auto.',
      'Il risultato si vede (macchie attenuate o eliminate, colori ravvivati) e si sente: l’abitacolo torna a profumare di pulito.',
    ],
    includes: [
      'Pre-trattamento delle macchie',
      'Iniezione-estrazione su sedili in tessuto',
      'Trattamento di moquette e tappetini',
      'Asciugatura controllata',
      'Su richiesta: cielo e bagagliaio',
    ],
    benefits: [
      { title: 'Pulizia profonda', text: 'Rimuove lo sporco che l’aspirapolvere non raggiunge.' },
      { title: 'Via gli odori', text: 'Elimina la causa dei cattivi odori, non li copre.' },
      { title: 'Tessuti ravvivati', text: 'Colori più vivi e fibre più morbide.' },
    ],
    idealFor: ['Sedili con macchie di caffè, cibo o trucco', 'Auto usate da bambini e animali', 'Auto usate o appena acquistate'],
    faq: [
      { q: 'Quanto costa il lavaggio dei sedili?', a: 'Circa €20 a sedile. Il prezzo finale dipende dal tipo di tessuto e dalle condizioni: ti diamo un preventivo chiaro prima di iniziare.' },
      { q: 'Quanto tempo serve perché i sedili si asciughino?', a: 'L’estrazione rimuove gran parte dell’umidità subito. Ti indichiamo i tempi di asciugatura in base al tessuto e alla stagione.' },
      { q: 'Tutte le macchie vanno via?', a: 'La maggior parte sì. Alcune macchie vecchie o di origine chimica possono essere attenuate ma non eliminate del tutto: te lo diciamo con onestà prima di iniziare.' },
    ],
    image: 'lavaggio-sedili-estrazione',
    imageAlt: 'McLaren 570S bianca con il biglietto da visita Laviamola sul parafango',
    waMessage: 'Ciao Laviamola! Vorrei un preventivo per il lavaggio dei sedili a estrazione.',
  },
  {
    slug: 'sanificazione-auto-ozono',
    name: 'Sanificazione e ozono',
    short: 'Igienizzazione dell’abitacolo e trattamento all’ozono contro batteri, muffe e cattivi odori.',
    icon: 'wind',
    price: null,
    metaTitle: 'Sanificazione auto all’ozono a Crema | Laviamola',
    metaDescription:
      'Sanificazione interni auto e trattamento all’ozono a Crema: elimina cattivi odori di fumo, animali e umidità. Ideale per privati, taxi e flotte aziendali.',
    h1: 'Sanificazione auto e trattamento all’ozono a Crema',
    lead: 'Un abitacolo pulito non è sempre un abitacolo sano. La sanificazione agisce dove lo sporco non si vede: aria, impianto di climatizzazione e superfici.',
    body: [
      'Il trattamento all’ozono raggiunge ogni angolo dell’abitacolo, comprese le zone che non si possono pulire a mano, e contrasta batteri, muffe e cattivi odori: fumo, animali, umidità, cibo.',
      'Abbinata alla pulizia degli interni, la sanificazione è ideale per chi trasporta persone ogni giorno, per le auto aziendali condivise e per chi soffre di allergie.',
    ],
    includes: [
      'Igienizzazione delle superfici a contatto',
      'Trattamento all’ozono dell’abitacolo',
      'Azione sull’impianto di aerazione',
      'Neutralizzazione dei cattivi odori',
    ],
    benefits: [
      { title: 'Aria più pulita', text: 'Contrasta batteri, muffe e allergeni nell’abitacolo.' },
      { title: 'Odori eliminati', text: 'Fumo, animali e umido: agiamo sulla causa.' },
      { title: 'Ideale per flotte', text: 'Perfetta per auto condivise, taxi e mezzi aziendali.' },
    ],
    idealFor: ['Auto di fumatori o con animali', 'Taxi, NCC e auto aziendali condivise', 'Persone allergiche o sensibili agli odori'],
    faq: [
      { q: 'L’ozono è sicuro?', a: 'Sì: il trattamento si esegue ad auto chiusa e senza persone a bordo. Al termine l’abitacolo viene arieggiato prima della riconsegna.' },
      { q: 'Ogni quanto conviene sanificare l’auto?', a: 'Per un uso privato una o due volte l’anno, ad esempio al cambio di stagione. Per taxi e flotte consigliamo interventi più frequenti: chiedici un piano su misura.' },
    ],
    image: 'sanificazione-auto-ozono',
    imageAlt: 'Insegna Laviamola a Crema con i servizi offerti: igienizzazione, sanificazione, tappezzeria e lucidatura',
    waMessage: 'Ciao Laviamola! Vorrei un preventivo per la sanificazione all’ozono della mia auto.',
  },
  {
    slug: 'lucidatura-carrozzeria',
    name: 'Lucidatura carrozzeria',
    short: 'Ridona profondità, brillantezza e uniformità alla vernice, attenuando aloni e micrograffi.',
    icon: 'sparkle',
    price: null,
    metaTitle: 'Lucidatura carrozzeria auto a Crema | Laviamola',
    metaDescription:
      'Lucidatura carrozzeria a Crema: ridona brillantezza alla vernice e attenua aloni, opacità e micrograffi. Trattamento manuale e professionale, preventivo gratuito.',
    h1: 'Lucidatura carrozzeria a Crema',
    lead: 'Sole, lavaggi aggressivi e smog spengono la vernice. La lucidatura le restituisce profondità e quel riflesso che hai visto il primo giorno.',
    body: [
      'Con il tempo la vernice si riempie di micrograffi, aloni e ossidazione superficiale che la rendono opaca. La lucidatura professionale lavora sullo strato superficiale della vernice per uniformarla e riportarla alla massima brillantezza.',
      'Valutiamo insieme lo stato della carrozzeria e ti proponiamo il livello di intervento più adatto, con un preventivo chiaro. Per proteggere il risultato nel tempo consigliamo di abbinare un trattamento nanotecnologico.',
    ],
    includes: [
      'Valutazione dello stato della vernice',
      'Lavaggio e decontaminazione preliminare',
      'Lucidatura professionale della carrozzeria',
      'Rifinitura per la massima brillantezza',
      'Consigli per mantenere il risultato',
    ],
    benefits: [
      { title: 'Vernice brillante', text: 'Più profondità di colore e riflessi nitidi.' },
      { title: 'Difetti attenuati', text: 'Aloni, opacità e micrograffi visibilmente ridotti.' },
      { title: 'Valore dell’auto', text: 'Un’auto curata si presenta e si rivende meglio.' },
    ],
    idealFor: ['Appassionati che vogliono una vernice perfetta', 'Auto da vendere o da preparare per un evento', 'Vernici opache o segnate dal tempo'],
    faq: [
      { q: 'La lucidatura elimina tutti i graffi?', a: 'Attenua molto micrograffi e segni superficiali. I graffi profondi, che hanno superato la vernice trasparente, possono richiedere interventi di carrozzeria: valutiamo ogni caso con te.' },
      { q: 'Quanto costa la lucidatura?', a: 'Dipende da dimensioni dell’auto e stato della vernice. Mandaci qualche foto su WhatsApp e ti diamo un preventivo senza impegno.' },
    ],
    image: 'lucidatura-carrozzeria',
    imageAlt: 'Frontale di una McLaren 570S bianca lucidata, con i riflessi sulla vernice',
    waMessage: 'Ciao Laviamola! Vorrei un preventivo per la lucidatura della carrozzeria.',
  },
  {
    slug: 'trattamenti-nanotecnologici',
    name: 'Trattamenti nanotecnologici',
    short: 'Protezione idrorepellente per vernice e vetri: l’acqua scivola via e lo sporco aderisce meno.',
    icon: 'drop',
    price: null,
    metaTitle: 'Trattamenti nanotecnologici auto a Crema | Laviamola',
    metaDescription:
      'Trattamenti nanotecnologici per auto a Crema: protezione idrorepellente per carrozzeria e vetri, più brillantezza e pulizia più facile nel tempo.',
    h1: 'Trattamenti nanotecnologici per auto a Crema',
    lead: 'Uno scudo invisibile sulla vernice: l’acqua forma gocce e scivola via, portando con sé lo sporco.',
    body: [
      'I trattamenti nanotecnologici creano sulla superficie un film protettivo sottilissimo e idrorepellente. La vernice resta brillante più a lungo, lo sporco fa più fatica ad aderire e i lavaggi successivi diventano più rapidi e delicati.',
      'Sono il complemento ideale dopo una lucidatura, per proteggere il risultato, ma anche su auto nuove per preservarne la vernice fin dal primo giorno. Possono essere applicati anche sui vetri, per una visibilità migliore sotto la pioggia.',
    ],
    includes: [
      'Lavaggio e preparazione della superficie',
      'Applicazione del trattamento protettivo',
      'Trattamento idrorepellente dei vetri su richiesta',
      'Indicazioni per la manutenzione',
    ],
    benefits: [
      { title: 'Effetto idrorepellente', text: 'Acqua e sporco scivolano via dalla superficie.' },
      { title: 'Brillantezza duratura', text: 'La vernice resta lucida più a lungo.' },
      { title: 'Lavaggi più facili', text: 'Meno sporco aderente, meno tempo e meno attrito.' },
    ],
    idealFor: ['Auto nuove da proteggere fin da subito', 'Dopo una lucidatura, per preservarla', 'Chi parcheggia all’aperto tutto l’anno'],
    faq: [
      { q: 'Quanto dura un trattamento nanotecnologico?', a: 'La durata dipende dal prodotto scelto, dall’uso dell’auto e dalla manutenzione. Ti spieghiamo le opzioni disponibili e come far durare al massimo la protezione.' },
      { q: 'Posso lavare l’auto normalmente dopo il trattamento?', a: 'Sì, rispettando i tempi di indurimento che ti indichiamo. Consigliamo lavaggi a mano con prodotti delicati per preservare la protezione.' },
    ],
    image: 'trattamenti-nanotecnologici',
    imageAlt: 'Jeep Wrangler Rubicon blu con la carrozzeria brillante dopo il trattamento',
    waMessage: 'Ciao Laviamola! Vorrei informazioni sui trattamenti nanotecnologici.',
  },
];

export const EXTRAS = [
  { name: 'Controllo pressione pneumatici', icon: 'gauge', text: 'Verifichiamo la pressione delle gomme su richiesta, per sicurezza e consumi corretti.' },
  { name: 'Rimozione macchie', icon: 'spray-bottle', text: 'Trattamento mirato su macchie ostinate di tessuti e moquette.' },
  { name: 'Ripristino interni', icon: 'paint-brush-broad', text: 'Pulizia approfondita e cura dei materiali per abitacoli molto vissuti.' },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
