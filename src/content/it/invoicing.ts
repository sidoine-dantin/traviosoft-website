import type { Article, Faq } from '../types';

const UPDATED = '2026-11-14';

type Country = {
  key: string; slug: string; metaTitle: string; metaDescription: string; title: string; lead: string; card: string;
  scheme: string[]; invoice: string[]; einvoice: string[]; change: string[]; tool: string; faq: Faq[]; sources: string;
  /** Data in cui è stata scritta questa guida, se diversa dalle altre (ISO e come scritta nell’avviso). */
  written?: { iso: string; text: string };
};

function guide(c: Country): Article {
  return {
    key: c.key, kind: 'invoicing', slug: c.slug, metaTitle: c.metaTitle, metaDescription: c.metaDescription,
    title: c.title, lead: c.lead, updated: c.written?.iso ?? UPDATED, card: c.card,
    blocks: [
      { type: 'callout', text: `Informazioni generali, scritte il ${c.written?.text ?? '14 novembre 2026'}. Non sono una consulenza legale o fiscale e non hanno valore legale. Regole e date cambiano: controlla le fonti ufficiali in fondo a questa pagina o rivolgiti a un consulente qualificato. Traviosoft non risponde delle decisioni prese sulla base di questa pagina.` },
      { type: 'h2', text: 'Il regime IVA delle agenzie di viaggio', id: 'regime' },
      ...c.scheme.map(text => ({ type: 'p' as const, text })),
      ...(c.invoice.length ? [{ type: 'h2' as const, text: 'Cosa riporta la fattura', id: 'fattura' }, { type: 'list' as const, items: c.invoice }] : []),
      { type: 'h2', text: 'Fatturazione elettronica: le date', id: 'fatturazione-elettronica' },
      { type: 'list', items: c.einvoice },
      ...(c.change.length ? [{ type: 'h2' as const, text: 'In pratica', id: 'in-pratica' }, { type: 'list' as const, items: c.change }] : []),
      { type: 'h2', text: 'In Traviosoft', id: 'traviosoft' },
      { type: 'p', text: c.tool },
      { type: 'h2', text: 'Domande frequenti', id: 'faq' },
      { type: 'faq', items: c.faq },
      { type: 'p', text: c.sources }
    ]
  };
}

const OUTSIDE_SPAIN = 'Le fatture di acconto e di saldo e le note di credito si creano dal viaggio, con gli importi del preventivo accettato e la dicitura del regime delle agenzie di viaggio quando la attivi. Fuori dalla Spagna, le fatture escono dal programma di fatturazione che usi già, quindi le regole di fatturazione elettronica del tuo paese sono gestite lì.';

const countries: Country[] = [
  {
    key: 'invoicing-spain',
    slug: 'fatturazione-agenzia-di-viaggi-spagna',
    metaTitle: 'Fatturazione per agenzie in Spagna: REAV e Veri*Factu',
    metaDescription: 'Come fattura un’agenzia di viaggi o una DMC in Spagna: il regime REAV, cosa riporta la fattura, le date di Veri*Factu e la fattura elettronica B2B.',
    title: 'Fatturazione per agenzie di viaggi in Spagna',
    lead: 'In Spagna, un’agenzia che vende viaggi in nome proprio di solito paga l’IVA sul margine con il REAV. Le fatture devono uscire da un software conforme alle regole antifrode (Veri*Factu), e la fattura elettronica tra imprese diventa obbligatoria per fasi.',
    card: 'REAV, Veri*Factu e fattura elettronica B2B, con le date in vigore.',
    scheme: [
      'Il REAV (régimen especial de las agencias de viajes, articoli da 141 a 147 della legge IVA spagnola) si applica quando l’agenzia vende in nome proprio e usa servizi acquistati da altre imprese: hotel, trasporti, guide. L’IVA si paga sul margine, cioè il prezzo fatturato meno quanto pagato ai fornitori, invece che sul prezzo intero.',
      'Un’agenzia che agisce solo come intermediaria e guadagna una commissione in nome del fornitore è tassata su quella commissione con il regime ordinario.'
    ],
    invoice: [
      'Con il REAV, la fattura al cliente non deve riportare l’IVA in una riga separata.',
      'Riporta la dicitura “Régimen especial de las agencias de viajes”.',
      'Ogni società tiene la propria serie di fatture, e le correzioni si fanno con una fattura rettificativa (factura rectificativa).'
    ],
    einvoice: [
      'Veri*Factu: il Real Decreto 1007/2023 impone un software di fatturazione che conservi ogni registro di fattura senza alterazioni. Il Real Decreto-ley 15/2025 fissa l’avvio al 1° gennaio 2027 per le società soggette all’imposta sulle società e al 1° luglio 2027 per i lavoratori autonomi e gli altri.',
      'Fattura elettronica B2B: il Real Decreto 238/2026 rende obbligatorie le fatture elettroniche strutturate tra imprese. Si applica 12 mesi dopo l’entrata in vigore del decreto ministeriale sulla soluzione pubblica di fatturazione elettronica per le società con più di 8 milioni di EUR di fatturato, e 24 mesi dopo per le altre.',
      'Le imprese che già comunicano tramite il SII, e i Paesi Baschi e la Navarra, hanno sistemi propri.'
    ],
    change: [
      'Ogni fattura riporta un codice QR che permette al cliente di verificarla sul sito dell’agenzia delle entrate spagnola.',
      'Le fatture ad altre imprese, come le agenzie che rivendono i tuoi viaggi, viaggeranno come fatture elettroniche strutturate.'
    ],
    tool: 'In Traviosoft la fatturazione per la Spagna è integrata: le fatture nascono dal viaggio con la dicitura REAV, ogni società tiene la propria serie, e Veri*Factu si attiva nelle impostazioni del paese Spagna.',
    faq: [
      { q: 'Il REAV si applica ai viaggi venduti alle imprese?', a: ['La legge IVA spagnola prevede opzioni per i clienti imprese e regole speciali per i servizi eseguiti fuori dall’UE.'] },
      { q: 'Veri*Factu sostituisce il SII?', a: ['No. Le imprese nel SII continuano a usarlo.'] }
    ],
    sources: 'Fonti ufficiali: [Agencia Tributaria](https://sede.agenciatributaria.gob.es) e il [BOE](https://www.boe.es).'
  },
  {
    key: 'invoicing-france',
    slug: 'fatturazione-agenzia-di-viaggi-francia',
    metaTitle: 'Fatturazione per agenzie di viaggi in Francia',
    metaDescription: 'Come fattura un’agenzia di viaggi in Francia: il regime del margine, cosa riporta la fattura e le date della fattura elettronica da settembre 2026.',
    title: 'Fatturazione per agenzie di viaggi in Francia',
    lead: 'Le agenzie di viaggi francesi che vendono in nome proprio pagano l’IVA sul margine. Dal 1° settembre 2026 ogni impresa deve poter ricevere fatture elettroniche tramite una piattaforma autorizzata, e le piccole e medie imprese devono emetterle dal 1° settembre 2027.',
    card: 'Il regime del margine, la fattura e le date della fattura elettronica.',
    scheme: [
      'Il regime speciale delle agenzie di viaggio si applica quando l’agenzia vende viaggi in nome proprio usando servizi acquistati da altri. L’IVA è dovuta sul margine. La parte di un viaggio relativa a servizi eseguiti fuori dall’Unione europea è esente.'
    ],
    invoice: [
      'La fattura deve fare riferimento al regime del margine, citando l’articolo del codice tributario o con una dicitura come “régime spécifique des agences de voyages”.',
      'Nelle fatture ai clienti business, l’amministrazione fiscale accetta che l’IVA non compaia separata.'
    ],
    einvoice: [
      'Dal 1° settembre 2026 ogni impresa stabilita in Francia e registrata ai fini IVA deve poter ricevere fatture elettroniche.',
      'Le grandi e medie imprese emettono fatture elettroniche dal 1° settembre 2026. Le piccole e microimprese le emettono dal 1° settembre 2027.',
      'Le fatture passano da una piattaforma autorizzata (plateforme agréée), registrata dall’amministrazione fiscale.'
    ],
    change: [],
    tool: OUTSIDE_SPAIN,
    faq: [
      { q: 'Devo poter ricevere fatture elettroniche se vendo solo a clienti privati?', a: ['Sì. Dal 1° settembre 2026 ogni impresa registrata ai fini IVA in Francia deve poterle ricevere, per esempio dai propri fornitori.'] },
      { q: 'Il regime del margine si applica ai viaggi venduti alle imprese?', a: ['Sì. Il regime dipende dall’operazione, non dal cliente, e si applica agli importi ricevuti da tutti i clienti.'] }
    ],
    sources: 'Fonti ufficiali: [BOFiP, regime delle agenzie di viaggio (BOI-TVA-SECT-60)](https://bofip.impots.gouv.fr/doctrine/BOI-TVA-SECT-60), [economie.gouv.fr, calendario della fattura elettronica](https://www.economie.gouv.fr/cedef/facturation-electronique-entreprises) e [impots.gouv.fr](https://www.impots.gouv.fr/professionnel/je-passe-la-facturation-electronique).'
  },
  {
    key: 'invoicing-germany',
    slug: 'fatturazione-agenzia-di-viaggi-germania',
    metaTitle: 'Fatturazione per agenzie di viaggi in Germania: §25 UStG',
    metaDescription: 'Come fattura un’agenzia di viaggi in Germania: il regime del margine del §25 UStG, la dicitura in fattura e le date per emettere fatture elettroniche.',
    title: 'Fatturazione per agenzie di viaggi in Germania',
    lead: 'I tour operator tedeschi pagano l’IVA sul margine secondo il §25 UStG. Per le vendite nazionali tra imprese devono emettere fatture elettroniche dal 2027 o dal 2028, secondo il fatturato.',
    card: '§25 UStG, la dicitura in fattura e le date della fattura elettronica.',
    scheme: [
      'Il regime del margine per i servizi di viaggio (§25 della legge IVA tedesca) si applica quando l’impresa vende viaggi in nome proprio usando servizi acquistati da altri. L’IVA è dovuta sul margine.'
    ],
    invoice: [
      'Una fattura secondo il §25 non riporta l’IVA separata.',
      'Riporta la dicitura “Sonderregelung für Reisebüros”.'
    ],
    einvoice: [
      'Dal 1° gennaio 2025 ogni impresa deve poter ricevere fatture elettroniche.',
      'Dal 1° gennaio 2027 devono emetterle le imprese con più di 800.000 EUR di fatturato nell’anno precedente.',
      'Dal 1° gennaio 2028 devono emetterle tutte le imprese.',
      'Una fattura elettronica segue lo standard europeo EN 16931. Un semplice PDF non vale.',
      'Sono esentate le fatture fino a 250 EUR e i titoli di viaggio.',
      'Le vendite ai clienti privati non sono coinvolte.'
    ],
    change: [
      'Le fatture ad altre imprese, come le agenzie che rivendono i tuoi viaggi, diventano file strutturati.',
      'Le fatture ai viaggiatori privati possono restare in PDF.'
    ],
    tool: OUTSIDE_SPAIN,
    faq: [
      { q: 'Devo emettere fatture elettroniche ai clienti privati?', a: ['No. L’obbligo riguarda le vendite nazionali tra imprese.'] }
    ],
    sources: 'Fonti ufficiali: la legge IVA tedesca, [§14](https://www.gesetze-im-internet.de/ustg_1980/__14.html), [§14a](https://www.gesetze-im-internet.de/ustg_1980/__14a.html), [§25](https://www.gesetze-im-internet.de/ustg_1980/__25.html) e [§27](https://www.gesetze-im-internet.de/ustg_1980/__27.html).'
  },
  {
    key: 'invoicing-belgium',
    slug: 'fatturazione-agenzia-di-viaggi-belgio',
    metaTitle: 'Fatturazione per agenzie di viaggi in Belgio: Peppol',
    metaDescription: 'Come fattura un’agenzia di viaggi in Belgio: il regime del margine e la fattura elettronica Peppol, obbligatoria tra imprese da gennaio 2026.',
    title: 'Fatturazione per agenzie di viaggi in Belgio',
    lead: 'Le agenzie di viaggi belghe pagano l’IVA sul margine con il regime speciale delle agenzie di viaggio. Dal 1° gennaio 2026 le fatture tra imprese belghe sono fatture elettroniche strutturate inviate tramite Peppol.',
    card: 'Il regime del margine e la fattura elettronica Peppol dal 2026.',
    scheme: [
      'Il regime speciale delle agenzie di viaggio, previsto dalla direttiva IVA europea, si applica quando l’agenzia vende viaggi in nome proprio usando servizi acquistati da altri. L’IVA è dovuta sul margine.'
    ],
    invoice: [],
    einvoice: [
      'Dal 1° gennaio 2026 le fatture tra imprese registrate ai fini IVA in Belgio sono fatture elettroniche strutturate, inviate tramite la rete Peppol.',
      'Le vendite ai clienti privati non sono coinvolte.'
    ],
    change: [
      'Le fatture ad altre agenzie e ad aziende passano da Peppol; le fatture ai viaggiatori privati possono restare in PDF.'
    ],
    tool: OUTSIDE_SPAIN,
    faq: [
      { q: 'Un PDF inviato per email vale ancora tra imprese?', a: ['No, non dal 1° gennaio 2026. Deve essere una fattura elettronica strutturata.'] }
    ],
    sources: 'Fonte ufficiale: [efacture.belgium.be](https://efacture.belgium.be/fr/article/les-factures-electroniques-structurees-entre-entreprises-sont-obligatoires-depuis-2026).'
  },
  {
    key: 'invoicing-italy',
    slug: 'fatturazione-agenzia-di-viaggi-italia',
    metaTitle: 'Fatturazione delle agenzie di viaggio in Italia: art. 74-ter',
    metaDescription: 'Come fattura un’agenzia di viaggi in Italia: il regime dell’articolo 74-ter, l’IVA sul margine, la fattura senza IVA separata, il nuovo articolo 141 del Testo unico IVA dal 2027 e la fattura elettronica.',
    title: 'Fatturazione per le agenzie di viaggio in Italia',
    lead: 'In Italia, i pacchetti turistici organizzati dalle agenzie di viaggio seguono il regime speciale dell’articolo 74-ter del DPR 633/1972: l’IVA si calcola sul margine e la fattura non indica l’imposta separatamente. Dal 1° gennaio 2027 la stessa regola si trova nell’articolo 141 del nuovo Testo unico IVA.',
    card: 'Il regime 74-ter, la fattura senza IVA separata, il Testo unico IVA dal 2027 e lo SdI.',
    written: { iso: '2026-11-29', text: '29 novembre 2026' },
    scheme: [
      'L’articolo 74-ter del DPR 633/1972 considera come un’unica prestazione di servizi i pacchetti turistici che l’agenzia organizza (viaggi, vacanze, circuiti tutto compreso e servizi connessi) verso un corrispettivo globale. Si applica anche quando l’agenzia opera tramite mandatari, e non si applica all’agenzia che agisce in nome e per conto dei clienti.',
      'La base imponibile è il margine: il corrispettivo dovuto all’agenzia meno i costi sostenuti per i beni e i servizi forniti da terzi a diretto vantaggio dei viaggiatori, al lordo della relativa IVA. L’IVA su questi costi non è detraibile.',
      'La parte della prestazione eseguita fuori dall’Unione europea non è soggetta a imposta; dal 2027 l’articolo 141 la indica come non imponibile.',
      'Dal 1° gennaio 2027 il Testo unico IVA (D.Lgs. 19 gennaio 2026, n. 10) sostituisce l’articolo 74-ter: la stessa disciplina si trova nell’articolo 141, intitolato «Disposizioni per le agenzie di viaggio e turismo».'
    ],
    invoice: [
      'Per i pacchetti turistici la fattura si emette senza indicare separatamente l’imposta.',
      'Il momento impositivo è il pagamento integrale del corrispettivo, oppure l’inizio del viaggio o del soggiorno se avviene prima.',
      'Se la vendita passa da intermediari, la fattura può essere emessa entro il mese successivo; per le provvigioni corrisposte a ciascun intermediario, l’agenzia organizzatrice emette una fattura riepilogativa mensile.',
      'La direttiva IVA europea (articolo 226) prevede in fattura la menzione «regime del margine — agenzie di viaggio».'
    ],
    einvoice: [
      'Tra soggetti residenti o stabiliti in Italia le fatture si emettono solo in formato elettronico tramite il Sistema di Interscambio (SdI), anche verso i consumatori: articolo 1, comma 3, del D.Lgs. 127/2015, nel testo in vigore fino al 31 dicembre 2026.',
      'Dal 1° gennaio 2027 il D.Lgs. 10/2026 abroga quell’articolo e riunisce le norme IVA nel Testo unico.'
    ],
    change: [
      'Se il costo dei servizi cambia dopo il contratto e il margine aumenta, la maggiore imposta resta a carico dell’agenzia; se diminuisce, il viaggiatore non ha diritto al rimborso della minore imposta.',
      'Per l’organizzazione di convegni, congressi e simili l’agenzia può applicare il regime ordinario e detrarre l’IVA sui servizi acquistati; se usa entrambi i regimi, registra le operazioni separatamente.'
    ],
    tool: OUTSIDE_SPAIN,
    faq: [
      { q: 'Cos’è il regime 74-ter?', a: ['È il regime speciale IVA delle agenzie di viaggio che organizzano pacchetti turistici: l’imposta si calcola sul margine e la fattura non la indica separatamente.'] },
      { q: 'Cosa cambia con il Testo unico IVA?', a: ['Dal 1° gennaio 2027 le regole dell’articolo 74-ter si trovano nell’articolo 141 del Testo unico IVA (D.Lgs. 10/2026), con le stesse regole principali: IVA sul margine, fattura senza imposta separata e trattamento dei servizi resi fuori dall’Unione europea.'] },
      { q: 'Il margine sui viaggi fuori dall’UE è tassato?', a: ['La parte della prestazione eseguita fuori dall’Unione europea non è soggetta a imposta secondo l’articolo 74-ter; dal 2027 l’articolo 141 del Testo unico IVA la indica come non imponibile.'] }
    ],
    sources: 'Fonti ufficiali: [articolo 74-ter del DPR 633/1972](https://www.normattiva.it/uri-res/N2Ls?urn:nir:presidente.repubblica:decreto:1972-10-26;633~art74ter), [articoli 141, 170 e 171 del Testo unico IVA, D.Lgs. 10/2026](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2026-01-19;10~art141) e [articolo 1 del D.Lgs. 127/2015](https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2015-08-05;127~art1) su Normattiva; la [direttiva IVA 2006/112/CE](https://eur-lex.europa.eu/legal-content/IT/TXT/HTML/?uri=CELEX:02006L0112-20250414) su EUR-Lex.'
  }
];

export const invoicingGuides: Article[] = countries.map(guide);
