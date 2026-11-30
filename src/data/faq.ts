import { SITE } from './site';

export const HOME_FAQ = [
  {
    q: 'Dove si trova Laviamola a Crema?',
    a: `Siamo all’interno dell’autolavaggio “${SITE.partner}”, in ${SITE.address.street}, ${SITE.address.cap} Crema (CR). C’è spazio per parcheggiare e ci raggiungi facilmente da tutto il cremasco.`,
  },
  {
    q: 'Quali sono gli orari?',
    a: `Siamo aperti 7 giorni su 7, dalle ${SITE.hours.open} alle ${SITE.hours.close}. Al telefono e su WhatsApp rispondiamo dalle ${SITE.hours.phone.replace(' – ', ' alle ')}.`,
  },
  {
    q: 'Bisogna prenotare?',
    a: 'Non serve una prenotazione rigida. Per i trattamenti più lunghi (lucidatura, sanificazione, lavaggio tessuti) ti consigliamo di scriverci su WhatsApp: concordiamo insieme giorno e orario e ti evitiamo attese.',
  },
  {
    q: 'Quanto costa una pulizia completa?',
    a: 'La pulizia interni parte da €15 e il lavaggio sedili costa circa €20 a sedile. Per gli altri trattamenti il prezzo dipende da dimensioni e condizioni dell’auto: mandaci una foto su WhatsApp e ti rispondiamo con un preventivo chiaro e senza impegno.',
  },
  {
    q: 'Lavorate anche per aziende e flotte?',
    a: 'Sì. Curiamo auto aziendali, mezzi di lavoro e flotte con interventi programmati e preventivi su misura. Visita la pagina Aziende e Flotte o contattaci direttamente.',
  },
  {
    q: 'Il lavaggio a mano rovina la vernice?',
    a: 'Al contrario: lavorando a mano, con prodotti professionali e strumenti delicati, riduciamo l’attrito sulla vernice e il rischio di micrograffi tipico dei sistemi automatici.',
  },
];
