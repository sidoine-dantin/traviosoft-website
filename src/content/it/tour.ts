import type { TourText } from '../types';

export const tour: TourText = {
  metaTitle: 'Video tour di Traviosoft',
  metaDescription: 'Un video di 3 minuti: un viaggio su misura in Traviosoft, dalla prima richiesta alla fattura finale.',
  title: 'Guarda il tour in 3 minuti',
  lead: 'Un viaggio su misura in Traviosoft, dalla prima richiesta del cliente alla fattura finale.',
  showsTitle: 'Nel video',
  shows: [
    'Arriva la richiesta e diventa un preventivo',
    'I servizi dal catalogo, con il margine su ogni riga',
    'La proposta che il cliente apre sul telefono',
    'L’acconto, le prenotazioni e l’itinerario giorno per giorno',
    'Le fatture e la dashboard'
  ],
  formTitle: 'Dicci chi sei e il video parte subito',
  firstName: 'Nome',
  lastName: 'Cognome',
  email: 'Email di lavoro',
  workEmailError: 'Usa l’indirizzo email della tua agenzia, per favore.',
  jobTitle: 'Ruolo',
  company: 'Nome dell’azienda',
  companyType: 'Tipo di azienda',
  choose: 'Scegli',
  types: [
    { v: 'tailor-made', label: 'Viaggi su misura per privati (FIT)' },
    { v: 'dmc', label: 'DMC o agenzia incoming' },
    { v: 'mice', label: 'MICE ed eventi' },
    { v: 'groups', label: 'Gruppi' },
    { v: 'tour-operator', label: 'Tour operator' },
    { v: 'other', label: 'Altro' }
  ],
  phone: 'Telefono',
  optional: 'facoltativo',
  phoneHint: 'Con il prefisso internazionale, per esempio +39',
  monthly: 'Inviatemi un’email al mese con le novità di Traviosoft',
  privacyLine: 'Usiamo questi dati per risponderti e, se spunti la casella, per l’email mensile. Leggi la nostra {privacy}.',
  privacyLink: 'informativa sulla privacy',
  submit: 'Guarda il tour',
  sending: 'Invio in corso',
  requiredError: 'Compila questo campo, per favore.',
  sendError: 'Non è stato possibile inviare il modulo. Riprova oppure scrivi a contact@traviosoft.com.',
  doneTitle: 'Ecco il tuo tour',
  doneBody: 'Vuoi vederlo con i tuoi viaggi? Una demo di 30 minuti risponde alle tue domande.',
  demoCta: 'Prenota una demo',
  videoLabel: 'Video tour di Traviosoft'
};
