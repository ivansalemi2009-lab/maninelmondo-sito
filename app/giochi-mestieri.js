// ------------------------------------------------------------------
// GIOCHI PER MESTIERE (espansione 2026-12-28, decisione di Ivan:
// «Pochissimi sono. Devi mettere tanti. Devono essere minigiochi per
// ogni mestiere.»). Oltre ai 6 giochi generali, nella sezione
// «Mini-giochi dei Mestieri» l'utente sceglie un mestiere dall'elenco
// ufficiale (src/data.js, OCCUPATIONS) e gioca a 4 giochi con i
// contenuti di QUEL mestiere: attrezzi, domande, sicurezza e fasi di
// lavoro propri del mestiere.
//
// I contenuti sono organizzati per FAMIGLIE di mestieri affini: ogni
// famiglia ha attrezzi, domande, frasi di sicurezza e lavori a fasi
// scritti per quei mestieri. La copertura è totale e sotto test: ogni
// mestiere dell'elenco ufficiale appartiene a una famiglia (test in
// test/giochi-mestieri.test.js). I motori sono quelli condivisi di
// src/novita.js (createChoiceGame, createTrueFalseGame,
// createOrderGame): qui vivono solo dati e la costruzione delle
// banche nel formato dei motori.
// Formato compatto delle famiglie:
//   tools:  [nome attrezzo, a cosa serve]
//   quiz:   [domanda, [4 opzioni], indice risposta giusta]
//   safety: [frase, vero/falso]
//   jobs:   [titolo del lavoro, [5 fasi in ordine]]
// ------------------------------------------------------------------

function normalizeName(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function shuffleWith(rng, arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const TRADE_GAME_FAMILIES = [
  // ---------------------------------------------------------- Industria e artigianato
  { id: 'magazzino', label: 'Magazzino e logistica', icon: '📦', color: '#1d6fb8',
    occupations: ['Magazziniere', 'Magazziniere farmaceutico', 'Addetto logistica', 'Imballatore', 'Carrellista'],
    tools: [
      ['Transpallet', 'Spostare i bancali di merce tra scaffali e baie di carico'],
      ['Muletto', 'Sollevare e impilare i bancali sugli scaffali alti'],
      ['Lettore di codici a barre', 'Leggere le etichette e registrare entrate e uscite della merce'],
      ['Reggiatrice', 'Chiudere e fissare colli e bancali con le regge in plastica o metallo'],
      ['Film estensibile', 'Avvolgere e stabilizzare la merce sui bancali'],
      ['Bilancia industriale', 'Pesare colli e bancali prima della spedizione']
    ],
    quiz: [
      ['Cosa significa la sigla DDT?', ['Documento di trasporto', 'Dichiarazione di tesoreria', 'Documento tecnico di tornitura', 'Distinta di taglio'], 0],
      ['Nel metodo FIFO, quale merce esce per prima dal magazzino?', ['Quella entrata per prima', 'Quella entrata per ultima', 'Quella più costosa', 'Quella più leggera'], 0],
      ['A cosa serve la lista di prelievo (picking)?', ['Elenca la merce da prelevare per un ordine', 'È la fattura del cliente', 'Autorizza le ferie', 'Registra le presenze'], 0],
      ['Cosa identifica il codice a barre su un collo?', ['Il prodotto e la sua destinazione', 'Il prezzo al pubblico soltanto', 'Il nome del corriere', 'La data di assunzione'], 0],
      ['Perché i bancali si avvolgono col film estensibile?', ['Per stabilizzare il carico durante il trasporto', 'Per nascondere la merce', 'Per renderli più leggeri', 'Per contarli meglio'], 0]
    ],
    safety: [
      ['I corridoi del magazzino vanno tenuti liberi da colli e bancali.', true],
      ['Con il muletto si può sollevare un collega sulla forca per raggiungere uno scaffale alto.', false],
      ['Le merci pesanti si stivano in basso, quelle leggere in alto.', true],
      ['Per fare prima si può correre tra gli scaffali col transpallet carico.', false],
      ['Prima di sollevare un collo pesante a mano si valuta il peso e si chiede aiuto se serve.', true],
      ['Le uscite di emergenza possono restare bloccate dai bancali per poche ore.', false]
    ],
    jobs: [
      ['Preparare una spedizione in magazzino', ['Ricevi l’ordine e la lista di prelievo', 'Prelevi la merce dagli scaffali', 'Controlli quantità e integrità dei colli', 'Imballi ed etichetti i colli', 'Carichi il mezzo e consegni i documenti']],
      ['Ricevere la merce in entrata', ['Scarichi il mezzo in baia di carico', 'Controlli i colli contro il documento di trasporto', 'Segnali subito danni o differenze', 'Registri la merce a sistema', 'Smisti i bancali nelle posizioni di stoccaggio']]
    ] },
  { id: 'metalmeccanica', label: 'Metalmeccanica e officina meccanica', icon: '⚙️', color: '#546e7a',
    occupations: ['Metalmeccanico', 'Tornitore', 'Fresatore', 'Operaio di produzione', 'Tecnico di manutenzione', 'Controllo qualità'],
    tools: [
      ['Tornio', 'Sagomare pezzi cilindrici di metallo che ruotano contro un utensile'],
      ['Fresatrice', 'Lavorare superfici piane e scanalature sui pezzi di metallo'],
      ['Calibro', 'Misurare diametri e spessori con precisione al decimo di millimetro'],
      ['Trapano a colonna', 'Fare fori precisi e perpendicolari sui pezzi'],
      ['Chiave dinamometrica', 'Serrare bulloni con la coppia esatta prevista dal progetto'],
      ['Micrometro', 'Misurare spessori con precisione al centesimo di millimetro']
    ],
    quiz: [
      ['Al tornio, durante la lavorazione…', ['Il pezzo ruota e l’utensile avanza', 'Il pezzo resta fermo e ruota solo l’utensile', 'Il pezzo si riscalda in forno', 'Il pezzo si misura col metro da sarto'], 0],
      ['Cosa misura il calibro?', ['Diametri, spessori e profondità', 'La temperatura del pezzo', 'La durezza del metallo', 'Il peso del pezzo'], 0],
      ['Perché si usa il liquido refrigerante nelle lavorazioni?', ['Raffredda utensile e pezzo e aiuta il taglio', 'Lucida il pezzo finito', 'Colora il metallo', 'Rende il pezzo più leggero'], 0],
      ['Un pezzo fuori tolleranza…', ['Va scartato o rilavorato, mai montato', 'Si monta lo stesso', 'Si nasconde tra quelli buoni', 'Si vende scontato'], 0],
      ['La chiave dinamometrica serve a…', ['Serrare con la coppia giusta', 'Misurare le lunghezze', 'Tagliare i bulloni', 'Sollevare i pezzi pesanti'], 0]
    ],
    safety: [
      ['Gli occhiali di protezione sono obbligatori vicino alle macchine utensili.', true],
      ['I trucioli metallici si tolgono a mani nude mentre la macchina gira.', false],
      ['Prima della manutenzione si ferma la macchina e si blocca l’avvio accidentale.', true],
      ['Guanti larghi e maniche svolazzanti sono comodi vicino al tornio in rotazione.', false],
      ['Un utensile scheggiato va sostituito, non usato finché tiene.', true],
      ['Se il pezzo è piccolo si può tenere in mano sotto il trapano a colonna.', false]
    ],
    jobs: [
      ['Tornire un perno su misura', ['Leggi il disegno tecnico e le tolleranze', 'Monta il pezzo grezzo nel mandrino', 'Imposta velocità e utensile', 'Esegui le passate di sgrossatura e finitura', 'Misura il pezzo e controlla le tolleranze']],
      ['Fermare una linea per manutenzione', ['Segnali il fermo e metti in sicurezza la linea', 'Togli energia e blocca gli avviamenti accidentali', 'Sostituisci il pezzo usurato', 'Rimonti e allinei le parti', 'Provi la macchina e riavvii la produzione']]
    ] },
  { id: 'saldatura', label: 'Saldatura, fabbro e carpenteria metallica', icon: '🔥', color: '#b45309',
    occupations: ['Saldatore', 'Fabbro', 'Carpentiere'],
    tools: [
      ['Saldatrice', 'Unire pezzi di metallo fondendoli con l’arco elettrico o il filo continuo'],
      ['Smerigliatrice angolare', 'Tagliare e sbavare il metallo con il disco'],
      ['Maschera da saldatore', 'Proteggere occhi e viso da scintille e raggi dell’arco'],
      ['Morsetto a C', 'Bloccare i pezzi in posizione prima di saldarli'],
      ['Martello da fabbro', 'Piegare e sagomare il ferro sul banco e sull’incudine'],
      ['Squadra da carpentiere', 'Controllare angoli e allineamenti delle strutture metalliche']
    ],
    quiz: [
      ['Prima di saldare due pezzi bisogna…', ['Pulirli e fissarli in posizione', 'Bagnarli con acqua', 'Verniciarli', 'Oliarli bene'], 0],
      ['La maschera da saldatore protegge da…', ['Raggi ultravioletti e scintille', 'Rumore della smerigliatrice', 'Polvere di legno', 'Freddo del capannone'], 0],
      ['Un cordone di saldatura regolare indica…', ['Una fusione uniforme e resistente', 'Una saldatura da rifare', 'Un pezzo da scartare', 'Corrente troppo bassa'], 0],
      ['Il carpentiere metallico monta soprattutto…', ['Strutture e telai in metallo', 'Tetti in legno', 'Impianti idraulici', 'Pavimenti in ceramica'], 0],
      ['Dopo il taglio con la smerigliatrice, i bordi…', ['Si sbavano per togliere le parti taglienti', 'Si lasciano taglienti', 'Si bagnano', 'Si vernicia subito sopra'], 0]
    ],
    safety: [
      ['Prima di saldare si allontanano i materiali infiammabili dalla zona.', true],
      ['Si può saldare senza maschera se il punto è piccolo e veloce.', false],
      ['Le bombole del gas vanno tenute in piedi e fissate perché non cadano.', true],
      ['I guanti da saldatore, anche bagnati, proteggono dalla corrente elettrica.', false],
      ['Dopo la saldatura il pezzo resta caldo a lungo: non si tocca a mani nude.', true],
      ['Se la protezione della smerigliatrice dà fastidio si può togliere.', false]
    ],
    jobs: [
      ['Saldare un cancello in ferro', ['Prendi le misure e taglia i profili', 'Prepara e accoppia i pezzi sul banco', 'Punta i pezzi e controlla squadro e diagonali', 'Salda tutti i giunti', 'Sbava, carteggia e passa l’antiruggine']]
    ] },
  { id: 'meccanico', label: 'Meccanico d’auto', icon: '🔧', color: '#37474f',
    occupations: ['Meccanico'],
    tools: [
      ['Chiave a bussola', 'Svitare e serrare dadi e bulloni delle varie misure'],
      ['Ponte sollevatore', 'Sollevare l’auto per lavorare sotto in sicurezza'],
      ['Tester OBD', 'Leggere gli errori registrati dalla centralina dell’auto'],
      ['Cric idraulico', 'Sollevare un lato dell’auto per togliere una ruota'],
      ['Avvitatore pneumatico', 'Svitare rapidamente i bulloni delle ruote'],
      ['Pinza', 'Afferrare, piegare e tagliare fili e piccoli pezzi']
    ],
    quiz: [
      ['La diagnosi elettronica si collega…', ['Alla presa OBD della centralina', 'Solo alla batteria', 'Al serbatoio', 'Al tubo di scarico'], 0],
      ['L’olio motore si controlla bene…', ['A motore freddo e con l’auto in piano', 'A motore bollente', 'Solo dopo un lungo viaggio', 'Mai, ci pensa il meccanico'], 0],
      ['Se la frenata si allunga e i freni fischiano…', ['Vanno controllate pastiglie e dischi', 'È normale, succede sempre', 'Basta alzare il volume della radio', 'Si aggiunge acqua nel serbatoio'], 0],
      ['La convergenza regola…', ['L’allineamento delle ruote', 'La pressione dell’olio', 'La carica della batteria', 'Il climatizzatore'], 0],
      ['Dopo aver cambiato una ruota, i bulloni…', ['Si serrano in croce con la coppia giusta', 'Si lasciano leggermente lenti', 'Si serrano a caso', 'Si ingrassano prima'], 0]
    ],
    safety: [
      ['Sotto un’auto sollevata si lavora solo con ponte o cavalletti sicuri, mai col solo cric.', true],
      ['La benzina si può travasare vicino a una fiamma libera se si fa in fretta.', false],
      ['L’olio esausto si smaltisce negli appositi contenitori, mai negli scarichi.', true],
      ['Per provare i freni basta una frenata brusca in mezzo al traffico.', false],
      ['Prima di lavorare sull’impianto elettrico si scollega la batteria.', true],
      ['In officina i guanti non servono mai, nemmeno con i solventi.', false]
    ],
    jobs: [
      ['Un tagliando completo', ['Solleva l’auto e scarica l’olio vecchio', 'Sostituisci filtro olio e filtro aria', 'Controlla freni, gomme e livelli', 'Riempi con l’olio nuovo e azzera la spia di manutenzione', 'Prova l’auto e consegna la scheda dei controlli']]
    ] },
  { id: 'elettricista', label: 'Elettricista', icon: '⚡', color: '#d97706',
    occupations: ['Elettricista'],
    tools: [
      ['Multimetro', 'Misurare tensione, continuità e resistenza nei circuiti'],
      ['Cacciavite cercafase', 'Verificare se un conduttore è in tensione'],
      ['Pinza amperometrica', 'Misurare la corrente senza interrompere il circuito'],
      ['Forbici da elettricista', 'Tagliare e spelare i cavi elettrici'],
      ['Nastro isolante', 'Isolare giunzioni e tratti spellati dei cavi'],
      ['Sonda guidacavo', 'Far passare i cavi dentro i tubi corrugati']
    ],
    quiz: [
      ['Prima di lavorare su un quadro elettrico bisogna…', ['Togliere tensione e verificare che non ci sia corrente', 'Bagnare le mani', 'Togliere i guanti', 'Accendere tutte le luci'], 0],
      ['Il cavo giallo-verde è…', ['La messa a terra', 'La fase', 'Il neutro', 'Il cavo del citofono'], 0],
      ['L’interruttore differenziale (salvavita) scatta quando…', ['C’è una dispersione di corrente verso terra', 'Si accende una lampadina', 'Fuori piove', 'Si accende il forno'], 0],
      ['Il multimetro impostato sui volt misura…', ['La tensione elettrica', 'Solo la lunghezza dei cavi', 'Il peso delle batterie', 'La temperatura dei cavi'], 0],
      ['Una presa con troppe spine collegate…', ['Può surriscaldarsi ed è pericolosa', 'Diventa più potente', 'Fa risparmiare corrente', 'È vietata solo in cucina'], 0]
    ],
    safety: [
      ['Con le mani bagnate non si toccano prese e interruttori.', true],
      ['Un cavo danneggiato si ripara con un giro di nastro e si usa come prima.', false],
      ['Prima di cambiare una lampadina si spegne l’interruttore.', true],
      ['Per provare se c’è corrente basta toccare il cavo con un dito.', false],
      ['Gli attrezzi isolati proteggono solo se integri e asciutti.', true],
      ['Se il salvavita scatta spesso si può escludere e andare avanti.', false]
    ],
    jobs: [
      ['Installare un punto luce nuovo', ['Stendi il tubo corrugato e fai passare i cavi', 'Monta scatola e frutti', 'Collega fase, neutro e terra', 'Rimetti tensione e prova col tester', 'Chiudi le placche e verifica il funzionamento']]
    ] },
  { id: 'idraulico', label: 'Idraulico', icon: '🚿', color: '#0284c7',
    occupations: ['Idraulico'],
    tools: [
      ['Tagliatubi', 'Tagliare tubi di rame e plastica a misura e in squadro'],
      ['Chiave a pappagallo', 'Stringere raccordi e dadi dei tubi'],
      ['Sonda sturalavandini', 'Liberare gli scarichi ostruiti'],
      ['Teflon', 'Sigillare le filettature dei raccordi idraulici'],
      ['Livella', 'Dare la giusta pendenza a tubi e sanitari'],
      ['Polifusore', 'Unire i tubi in plastica saldandoli a caldo']
    ],
    quiz: [
      ['Il sifone sotto il lavandino serve a…', ['Bloccare i cattivi odori con la sua acqua', 'Riscaldare l’acqua', 'Aumentare la pressione', 'Filtrare l’acqua potabile'], 0],
      ['Prima di riparare un rubinetto che perde bisogna…', ['Chiudere l’acqua dalla valvola o dal contatore', 'Togliere la corrente di casa', 'Svuotare la caldaia', 'Coprire il pavimento'], 0],
      ['La pendenza dei tubi di scarico serve a…', ['Far defluire l’acqua verso la colonna di scarico', 'Bloccare l’acqua nei tubi', 'Riscaldare i tubi', 'Ridurre solo il rumore'], 0],
      ['Il teflon si avvolge…', ['Sul filetto, nel senso dell’avvitamento', 'Sulla maniglia del rubinetto', 'Fuori dal tubo', 'Intorno allo scarico'], 0],
      ['Una caldaia che perde acqua da sotto può indicare…', ['Un raccordo o una valvola da controllare subito', 'Che funziona meglio', 'Che va solo rabboccata e dimenticata', 'Un errore del contatore'], 0]
    ],
    safety: [
      ['Prima di aprire un impianto si chiude l’acqua e si scarica la pressione residua.', true],
      ['Per sturare uno scarico si possono mescolare prodotti chimici diversi a caso.', false],
      ['Fiamme libere e bombole vanno tenute lontane dai materiali infiammabili.', true],
      ['Se senti odore di gas, accendi un fiammifero per trovare la perdita.', false],
      ['Acqua e prese elettriche vicine sono un pericolo: prima si mette in sicurezza la zona.', true],
      ['Un tubo che perde poco si può lasciare così per mesi senza conseguenze.', false]
    ],
    jobs: [
      ['Sostituire un rubinetto che perde', ['Chiudi l’acqua e scarica l’impianto', 'Smonta il vecchio rubinetto', 'Pulisci le filettature e metti il teflon nuovo', 'Monta e collega il rubinetto nuovo', 'Apri l’acqua e controlla che non perda']]
    ] },
  { id: 'muratore', label: 'Muratore ed edilizia', icon: '🧱', color: '#9a3412',
    occupations: ['Muratore'],
    tools: [
      ['Cazzuola', 'Stendere e lisciare la malta tra i mattoni'],
      ['Livella a bolla', 'Controllare che muri e piani siano diritti e a livello'],
      ['Filo a piombo', 'Verificare la verticalità dei muri'],
      ['Frattazzo', 'Lisciare intonaci e massetti'],
      ['Betoniera', 'Preparare malta e calcestruzzo nelle giuste dosi'],
      ['Staggia', 'Tirare le linee di riferimento e livellare le superfici']
    ],
    quiz: [
      ['La malta è fatta di…', ['Sabbia, cemento, calce e acqua', 'Solo acqua e terra', 'Vernice e sabbia', 'Gesso e olio'], 0],
      ['Il filo a piombo controlla…', ['La verticalità', 'L’orizzontalità', 'La temperatura', 'L’umidità dell’aria'], 0],
      ['I mattoni si posano a giunti sfalsati per…', ['Dare più resistenza al muro', 'Usare meno malta', 'Finire prima', 'Nascondere i difetti'], 0],
      ['Dopo il getto, il calcestruzzo…', ['Va tenuto umido nei primi giorni di presa', 'Si scalda col fuoco', 'Si copre di olio', 'Si lascia seccare al vento forte'], 0],
      ['Prima di intonacare una parete…', ['Si pulisce e si bagna il supporto', 'Si vernicia a smalto', 'Si copre di carta', 'Si riscalda con la stufa'], 0]
    ],
    safety: [
      ['In cantiere il casco si porta sempre, anche solo per attraversare l’area.', true],
      ['Dai ponteggi si possono togliere i pezzi che danno fastidio.', false],
      ['Le scale vanno appoggiate stabili e controllate prima di salire.', true],
      ['Sollevare i blocchi pesanti da soli e di schiena è il modo più veloce.', false],
      ['Quando si taglia o si impasta a secco serve la mascherina contro le polveri.', true],
      ['Un ponteggio senza parapetto è sicuro se si sta attenti.', false]
    ],
    jobs: [
      ['Alzare un muro in mattoni', ['Traccia la linea del muro e prepara la malta', 'Posa la prima fila a piombo e in squadro', 'Alza le file successive a giunti sfalsati', 'Controlla piombo e livello a ogni fila', 'Rifinisci i giunti e pulisci la parete']]
    ] },
  { id: 'falegname', label: 'Falegname e legno', icon: '🪚', color: '#92400e',
    occupations: ['Falegname'],
    tools: [
      ['Sega circolare', 'Tagliare tavole e pannelli di legno a misura'],
      ['Pialla', 'Lisciare e portare a spessore le tavole di legno'],
      ['Scalpello', 'Incidere e scavare il legno per incastri e finiture'],
      ['Metro pieghevole', 'Misurare lunghezze e segnare i tagli sul legno'],
      ['Morsetti da falegname', 'Tenere fermi i pezzi durante incollaggio e taglio'],
      ['Carta abrasiva', 'Levigare le superfici prima della finitura']
    ],
    quiz: [
      ['Prima di tagliare un pannello bisogna…', ['Misurare due volte e segnare la linea di taglio', 'Tagliare a occhio', 'Bagnare il legno', 'Oliare la lama'], 0],
      ['La venatura del legno indica…', ['La direzione delle fibre, utile per tagli e piallature', 'Il prezzo della tavola', 'L’età esatta del mobile', 'Il colore della vernice'], 0],
      ['Un incastro a coda di rondine serve a…', ['Unire due pezzi in modo robusto e preciso', 'Decorare soltanto', 'Nascondere i chiodi', 'Alleggerire il mobile'], 0],
      ['La colla vinilica si usa per…', ['Incollare legno con legno', 'Verniciare i mobili', 'Pulire gli attrezzi', 'Colorare il legno'], 0],
      ['Un mobile su misura si consegna dopo…', ['Il controllo di squadro, ante e finitura', 'La prima mano di vernice', 'Averlo fotografato', 'Averlo pesato'], 0]
    ],
    safety: [
      ['Vicino alla sega circolare: mani lontane dalla lama e pezzo sempre guidato.', true],
      ['Un pezzo piccolo si tiene con le dita vicino alla lama, così non scappa.', false],
      ['La polvere di legno si aspira e si lavora con la mascherina.', true],
      ['I guanti larghi sono ideali con le macchine rotanti del legno.', false],
      ['Prima di cambiare una lama si stacca la spina della macchina.', true],
      ['Gli scarti di legno sul pavimento si possono calpestare senza problemi.', false]
    ],
    jobs: [
      ['Costruire un armadio su misura', ['Prendi le misure della parete e disegna il progetto', 'Taglia i pannelli a misura', 'Assembla la struttura e controlla lo squadro', 'Monta ante e cassetti', 'Leviga, rifinisci e consegna']]
    ] },
  { id: 'artigiano', label: 'Artigianato artistico', icon: '🏺', color: '#7c3aed',
    occupations: ['Artigiano', 'Ceramista', 'Tappezziere', 'Vetraio', 'Orafo'],
    tools: [
      ['Tornio da ceramista', 'Modellare vasi e oggetti con l’argilla che ruota'],
      ['Tagliavetro', 'Incidere e tagliare le lastre di vetro a misura'],
      ['Lime da orafo', 'Rifinire e sagomare i metalli preziosi'],
      ['Ago e filo robusto', 'Cucire tessuti, pelli e imbottiture'],
      ['Smalti e pennelli', 'Decorare e smaltare ceramiche e superfici'],
      ['Martelletto', 'Sagomare e dare texture a metalli e materiali delicati']
    ],
    quiz: [
      ['La ceramica si cuoce…', ['In forno ad alta temperatura', 'In frigorifero', 'In acqua fredda', 'Solo al sole'], 0],
      ['Il vetro si taglia…', ['Incidendo la superficie e spezzando lungo la linea', 'Con la sega da legno', 'A martellate leggere', 'Col calore di una candela'], 0],
      ['Un tessuto da tappezzeria deve essere…', ['Resistente all’uso e ben teso sul telaio', 'Il più sottile possibile', 'Sempre bianco', 'Elastico come la gomma'], 0],
      ['L’oro si lavora bene perché…', ['È malleabile e non si ossida', 'È il metallo più duro', 'Si scioglie al sole', 'Costa pochissimo'], 0],
      ['Prima di smaltare un pezzo di ceramica…', ['Deve aver fatto la prima cottura (biscotto)', 'Va tenuto in acqua un giorno', 'Va dipinto a olio', 'Va messo in congelatore'], 0]
    ],
    safety: [
      ['Nel taglio del vetro, guanti e occhiali proteggono da schegge e bordi taglienti.', true],
      ['Le schegge di vetro si raccolgono a mani nude per fare prima.', false],
      ['Smalti e polveri si maneggiano con mascherina e in ambienti ventilati.', true],
      ['Il forno da ceramica si apre appena spento per controllare subito i pezzi.', false],
      ['Aghi, lame e taglierini si ripongono sempre al loro posto dopo l’uso.', true],
      ['I solventi si possono tenere aperti vicino alle fiamme del laboratorio.', false]
    ],
    jobs: [
      ['Realizzare un vaso in ceramica', ['Prepara e impasta l’argilla', 'Modella il vaso al tornio', 'Lascia asciugare lentamente', 'Cuoci il biscotto in forno', 'Smalta e fai la seconda cottura']]
    ] },
  // ---------------------------------------------------------- Trasporti e mare
  { id: 'strada-merci', label: 'Trasporto merci su strada', icon: '🚚', color: '#0f766e',
    occupations: ['Camionista', 'Corriere', 'Fattorino'],
    tools: [
      ['Tachigrafo', 'Registrare tempi di guida, soste e velocità del camion'],
      ['Cinghie di fissaggio', 'Bloccare il carico perché non si sposti durante il viaggio'],
      ['Sponda idraulica', 'Caricare e scaricare colli pesanti dal cassone'],
      ['Navigatore per mezzi pesanti', 'Scegliere strade adatte a peso e altezza del camion'],
      ['Palmare delle consegne', 'Registrare le consegne e raccogliere la firma del cliente'],
      ['Carrello a mano', 'Portare i colli dal furgone alla porta del cliente']
    ],
    quiz: [
      ['Il tachigrafo registra…', ['Tempi di guida e di riposo', 'Solo la velocità massima', 'Il consumo di carburante', 'Le telefonate del conducente'], 0],
      ['Prima di partire, il conducente deve…', ['Controllare il fissaggio del carico e il giro del mezzo', 'Solo fare il pieno', 'Solo firmare i documenti', 'Accendere la radio'], 0],
      ['Le ore di guida e riposo servono a…', ['Evitare la stanchezza al volante', 'Far risparmiare carburante', 'Pagare meno pedaggi', 'Arrivare prima'], 0],
      ['Se un collo è danneggiato alla consegna…', ['Si fa scrivere la riserva sul documento', 'Si nasconde sotto gli altri', 'Si consegna senza dire nulla', 'Si butta via'], 0],
      ['In caso di pioggia forte con il camion carico…', ['Si aumenta la distanza di sicurezza', 'Si va più forte per finire prima', 'Si spengono le luci', 'Si guida sulla corsia di emergenza'], 0]
    ],
    safety: [
      ['Le pause di riposo durante la guida sono obbligatorie, non un optional.', true],
      ['Se si è stanchi basta aprire il finestrino e si può guidare tutta la notte.', false],
      ['Il carico va fissato anche per i viaggi brevi.', true],
      ['Durante le manovre in retromarcia non serve guardarsi intorno se c’è la telecamera.', false],
      ['Prima di salire in cabina si controllano gomme, luci e freni.', true],
      ['Il telefono in mano mentre si guida è permesso per le consegne urgenti.', false]
    ],
    jobs: [
      ['Una giornata di consegne', ['Ritiri documenti e lista delle consegne', 'Carichi i colli in ordine di giro', 'Controlli il fissaggio del carico', 'Consegni ai clienti e raccogli le firme', 'Rientri e scarichi resi e documenti']]
    ] },
  { id: 'autista-persone', label: 'Trasporto persone', icon: '🚌', color: '#0369a1',
    occupations: ['Autista', 'Tassista', 'Conduttore autobus'],
    tools: [
      ['Tassametro', 'Calcolare il costo della corsa in taxi in base a tempo e distanza'],
      ['Obliteratrice', 'Convalidare i biglietti dei passeggeri sull’autobus'],
      ['Radio di bordo', 'Ricevere chiamate e indicazioni dalla centrale'],
      ['Specchi e telecamere', 'Controllare porte e angoli ciechi del mezzo'],
      ['Rampa per disabili', 'Far salire in sicurezza le persone in carrozzina'],
      ['App delle corse', 'Ricevere le richieste dei clienti e il percorso']
    ],
    quiz: [
      ['Prima di chiudere le porte dell’autobus, il conducente…', ['Controlla che nessuno stia salendo o scendendo', 'Accelera subito', 'Spegne le luci', 'Apre tutte le porte'], 0],
      ['Il tassametro misura la corsa in base a…', ['Distanza e tempo', 'Solo il traffico', 'Il numero di passeggeri', 'Il modello dell’auto'], 0],
      ['Un passeggero senza biglietto sull’autobus…', ['Va invitato a comprarlo o a scendere, secondo le regole', 'Viaggia gratis se è simpatico', 'Paga il doppio in contanti al conducente', 'Si nasconde'], 0],
      ['In caso di malore di un passeggero…', ['Si ferma in sicurezza e si chiama il 112 se serve', 'Si prosegue fino al capolinea', 'Si apre la porta in corsa', 'Si ignora'], 0],
      ['La cintura di sicurezza in auto…', ['Va allacciata sempre, anche dietro', 'Serve solo in autostrada', 'È optional per i tragitti brevi', 'La usa solo il conducente'], 0]
    ],
    safety: [
      ['La stanchezza al volante è pericolosa quanto l’alcol: se si è stanchi ci si ferma.', true],
      ['Per guardare il telefono basta un secondo, anche in mezzo al traffico.', false],
      ['Le porte si chiudono solo quando la salita e la discesa sono finite.', true],
      ['Con la pioggia si può mantenere la stessa distanza di sicurezza del sole.', false],
      ['Prima del turno si controllano freni, luci e porte del mezzo.', true],
      ['Un passeggero che disturba si fa scendere dove capita, anche in galleria.', false]
    ],
    jobs: [
      ['Iniziare il turno in autobus', ['Ritiri il mezzo e controlli documenti e dotazioni', 'Fai il giro di controllo: gomme, luci, porte', 'Accendi obliteratrice e display della linea', 'Parti in orario dalla rimessa', 'Raggiungi il capolinea e apri le porte ai passeggeri']]
    ] },
  { id: 'mare', label: 'Mare e navigazione', icon: '⚓', color: '#155e75',
    occupations: ['Marinaio', 'Capitano di nave', 'Ufficiale di bordo', 'Operatore portuale', 'Meccanico navale', 'Magazziniere portuale'],
    tools: [
      ['Bussola', 'Mantenere la rotta della nave rispetto ai punti cardinali'],
      ['Radar di bordo', 'Vedere altre navi e ostacoli anche con buio e nebbia'],
      ['Cime e parabordi', 'Ormeggiate la nave e proteggerla dagli urti in banchina'],
      ['Giubbotto di salvataggio', 'Restare a galla in caso di caduta in mare'],
      ['Carte nautiche', 'Pianificare la rotta conoscendo fondali e pericoli'],
      ['Gru portuale', 'Caricare e scaricare container e merci dalle navi']
    ],
    quiz: [
      ['La dritta di una nave è…', ['Il lato destro guardando verso prua', 'Il lato sinistro', 'La parte posteriore', 'Il ponte più alto'], 0],
      ['Il radar di bordo serve a…', ['Individuare navi e ostacoli intorno', 'Misurare la profondità soltanto', 'Chiamare il porto', 'Prevedere il vento'], 0],
      ['Prima di mollare gli ormeggi si controlla…', ['Meteo, carburante e dotazioni di sicurezza', 'Solo la cambusa', 'Solo la radio', 'Il menu di bordo'], 0],
      ['Un container si sposta in porto con…', ['Gru e mezzi di sollevamento dedicati', 'Il transpallet a mano', 'La forza dei marinai', 'Il carrello della spesa'], 0],
      ['In caso di uomo in mare si deve…', ['Dare l’allarme, lanciare un salvagente e non perderlo di vista', 'Tuffarsi subito senza pensare', 'Proseguire la rotta', 'Aspettare il porto'], 0]
    ],
    safety: [
      ['Sul ponte scivoloso si cammina con calzature adatte e ci si tiene ai corrimano.', true],
      ['Il giubbotto di salvataggio serve solo se non si sa nuotare.', false],
      ['Prima di lavorare sulle macchine di bordo si avvisa la plancia e si mette in sicurezza.', true],
      ['Le cime in tensione non si scavalciano mai: se si spezzano colpiscono come fruste.', true],
      ['In porto si può stare sotto un container sospeso se si fa in fretta.', false],
      ['Le dotazioni di sicurezza si controllano prima di ogni partenza.', true]
    ],
    jobs: [
      ['Preparare la nave alla partenza', ['Controlla documenti, meteo e rotta', 'Verifica carburante, acqua e dotazioni di sicurezza', 'Controlla ormeggi e passerella', 'Molla le cime con l’equipaggio pronto ai posti', 'Esci dal porto a velocità ridotta e segnalata']]
    ] },
  { id: 'pescatore', label: 'Pesca', icon: '🎣', color: '#0e7490',
    occupations: ['Pescatore', 'Pescatore artigianale'],
    tools: [
      ['Reti da pesca', 'Catturare il pesce in mare secondo le regole e le stagioni'],
      ['Ecoscandaglio', 'Trovare i banchi di pesce e conoscere il fondale'],
      ['Cassette e ghiaccio', 'Conservare il pescato fresco fino allo sbarco'],
      ['Salvagente anulare', 'Lanciare a chi cade in mare per tenerlo a galla'],
      ['Coltello da pesca', 'Pulire il pesce e tagliare lenze e cime'],
      ['Lampare', 'Attirare i pesci con la luce nelle pesche notturne']
    ],
    quiz: [
      ['L’ecoscandaglio aiuta a…', ['Vedere fondale e banchi di pesce', 'Chiamare altre barche', 'Misurare il vento', 'Cucinare il pesce'], 0],
      ['Il pesce appena pescato va…', ['Messo subito al ghiaccio', 'Lasciato al sole', 'Tenuto in acqua calda', 'Nascosto sotto coperta'], 0],
      ['Le maglie delle reti hanno misure minime per…', ['Lasciare liberi i pesci troppo piccoli', 'Pescare più in fretta', 'Risparmiare filo', 'Colorare la rete'], 0],
      ['Prima di uscire in mare si controlla…', ['Il meteo e le dotazioni di bordo', 'Solo il carburante', 'Solo le reti', 'Il prezzo del pesce'], 0],
      ['Il pescato si vende…', ['Con le regole igieniche e la tracciabilità del prodotto', 'Direttamente in spiaggia senza documenti', 'Solo ai ristoranti amici', 'Senza ghiaccio'], 0]
    ],
    safety: [
      ['In barca da soli si indossa il giubbotto di salvataggio, sempre.', true],
      ['Se il mare si alza, si rientra solo dopo aver finito di calare tutte le reti.', false],
      ['Le mani vanno tenute lontane dai verricelli e dalle cime in tensione.', true],
      ['Di notte si naviga senza luci per non spaventare i pesci.', false],
      ['Il ghiaccio sul pescato protegge anche chi lo mangia: la catena del freddo non si interrompe.', true],
      ['Un coltello che cade sul ponte si raccoglie con i piedi per non piegarsi.', false]
    ],
    jobs: [
      ['Una notte di pesca', ['Controlla meteo, barca e dotazioni', 'Esci dal porto e raggiungi la zona di pesca', 'Cala le reti nei punti scelti', 'Recupera le reti e seleziona il pescato', 'Metti il pesce al ghiaccio e rientri per l’asta']]
    ] },
  { id: 'aria', label: 'Aviazione', icon: '✈️', color: '#1e40af',
    occupations: ['Pilota', 'Assistente di volo', 'Addetto aeroportuale', 'Controllore del traffico aereo'],
    tools: [
      ['Checklist di cabina', 'Verificare uno a uno i controlli prima del decollo'],
      ['Torre di controllo', 'Coordinare decolli e atterraggi degli aerei'],
      ['Giubbotto ad alta visibilità', 'Essere visti dal personale e dai mezzi in pista'],
      ['Cuffie antirumore', 'Proteggere l’udito vicino ai motori in pista'],
      ['Carrello bagagli', 'Portare i bagagli dei passeggeri alla stiva'],
      ['Maschere d’ossigeno', 'Dare ossigeno ai passeggeri in caso di depressurizzazione']
    ],
    quiz: [
      ['La checklist prima del decollo serve a…', ['Non dimenticare nessun controllo di sicurezza', 'Riempire il tempo in pista', 'Contare i passeggeri', 'Scegliere il menu di bordo'], 0],
      ['Chi autorizza decollo e atterraggio?', ['La torre di controllo', 'Il passeggero più anziano', 'La compagnia pubblicitaria', 'Il meteo da solo'], 0],
      ['In pista, il personale a terra porta il giubbotto alta visibilità per…', ['Essere visto da piloti e mezzi in movimento', 'Riconoscere la compagnia', 'Proteggersi dal freddo', 'Tradizione'], 0],
      ['Durante il briefing di sicurezza, i passeggeri devono…', ['Ascoltare e sapere dove sono uscite e giubbotti', 'Tenere le cuffie con la musica', 'Dormire', 'Fotografare tutto'], 0],
      ['Un oggetto dimenticato in pista (FOD)…', ['Va rimosso subito: può danneggiare i motori', 'Si lascia, lo sposta il vento', 'Si fotografa e basta', 'Si usa come segnale'], 0]
    ],
    safety: [
      ['In pista si cammina solo nei percorsi segnati e con alta visibilità.', true],
      ['Vicino a un motore acceso ci si può passare davanti se si fa in fretta.', false],
      ['Le cuffie antirumore sono obbligatorie nelle zone di rullaggio e rifornimento.', true],
      ['Se un bagaglio perde liquido sospetto si maneggia a mani nude per capire cos’è.', false],
      ['Ogni anomalia in pista si segnala subito alla torre o al responsabile.', true],
      ['Durante il rifornimento i passeggeri possono fumare vicino all’aereo.', false]
    ],
    jobs: [
      ['Preparare un volo alla partenza', ['Controlla piano di volo e meteo', 'Fai i controlli esterni e di cabina con la checklist', 'Imbarca passeggeri e completa i controlli di sicurezza', 'Ricevi l’autorizzazione e decolla', 'Segui la rotta in contatto con la torre']]
    ] },
  { id: 'treno-gru-droni', label: 'Treni, gru e droni', icon: '🚆', color: '#334155',
    occupations: ['Macchinista ferroviario', 'Gruista', 'Pilota di droni'],
    tools: [
      ['Freno di emergenza', 'Fermare il treno in caso di pericolo sulla linea'],
      ['Radiocomando della gru', 'Muovere i carichi sospesi restando a distanza di sicurezza'],
      ['Anemometro', 'Misurare il vento prima di sollevare carichi con la gru'],
      ['Controller del drone', 'Pilotare il drone e controllarne quota e posizione'],
      ['Segnali ferroviari', 'Sapere quando il treno può avanzare o deve fermarsi'],
      ['Imbracature di sollevamento', 'Agganciare i carichi alla gru in modo equilibrato']
    ],
    quiz: [
      ['Se il vento supera i limiti previsti, il gruista…', ['Ferma i sollevamenti e mette in sicurezza la gru', 'Solleva lo stesso ma più piano', 'Solleva solo carichi leggeri a occhio', 'Chiede aiuto al vento'], 0],
      ['Un segnale ferroviario rosso significa…', ['Stop: non si avanza', 'Si può passare piano', 'È solo un avviso', 'La stazione è vicina'], 0],
      ['Prima di far volare un drone si controlla…', ['Zona consentita, meteo e batteria', 'Solo la fotocamera', 'Solo il colore del drone', 'Il numero di foto'], 0],
      ['Sotto un carico sospeso…', ['Non si passa e non si sosta mai', 'Si passa in fretta', 'Si passa solo col casco', 'Si può sostare se il carico è leggero'], 0],
      ['Il macchinista prima della partenza verifica…', ['Freni, segnali e documenti di viaggio', 'Solo i biglietti', 'Solo il carburante', 'La cambusa'], 0]
    ],
    safety: [
      ['Nessuno deve trovarsi sotto un carico sospeso, in nessun caso.', true],
      ['Con vento forte la gru può lavorare se il carico è ben imbracato.', false],
      ['Il drone non si fa volare sopra le persone né vicino agli aeroporti.', true],
      ['Sui binari si può camminare se il treno sembra lontano.', false],
      ['L’imbracatura del carico si controlla prima di ogni sollevamento.', true],
      ['Se il radiocomando della gru si scarica, si continua a gesti improvvisati.', false]
    ],
    jobs: [
      ['Sollevare un carico con la gru', ['Controlla vento, area e piano di sollevamento', 'Scegli e verifica le imbracature', 'Aggancia il carico in equilibrio', 'Solleva lentamente seguendo i segnali dell’aiutante', 'Deposita il carico e libera le imbracature']]
    ] },
  // ---------------------------------------------------------- Salute e cura
  { id: 'medico', label: 'Medicina e chirurgia', icon: '🩺', color: '#0f766e',
    occupations: ['Dottore', 'Chirurgo', 'Anestesista', 'Radiologo'],
    tools: [
      ['Stetoscopio', 'Ascoltare cuore, polmoni e addome del paziente'],
      ['Sfigmomanometro', 'Misurare la pressione arteriosa'],
      ['Bisturi', 'Incidere con precisione durante gli interventi chirurgici'],
      ['Monitor dei parametri', 'Controllare battito, ossigeno e pressione durante l’anestesia'],
      ['Lastre e immagini diagnostiche', 'Vedere dentro il corpo per trovare fratture e problemi'],
      ['Camice e guanti sterili', 'Proteggere paziente e operatore dalle infezioni']
    ],
    quiz: [
      ['La pressione si misura in…', ['Millimetri di mercurio (mmHg)', 'Chili', 'Litri', 'Gradi soltanto'], 0],
      ['Prima di un intervento, il paziente deve…', ['Essere informato e firmare il consenso', 'Mangiare abbondante', 'Non sapere nulla', 'Portare i documenti dell’auto'], 0],
      ['L’anestesista durante l’intervento…', ['Controlla respiro, battito e profondità del sonno', 'Opera al posto del chirurgo', 'Accoglie i parenti', 'Prepara i pasti'], 0],
      ['Una radiografia serve a vedere bene…', ['Ossa e alcuni organi interni', 'Solo la pelle', 'Il colore degli occhi', 'I pensieri'], 0],
      ['Lavarsi le mani prima di visitare un paziente…', ['Riduce il rischio di infezioni', 'È solo una formalità', 'Serve solo in chirurgia', 'Si fa una volta al giorno'], 0]
    ],
    safety: [
      ['Guanti e igiene delle mani proteggono pazienti e operatori dalle infezioni.', true],
      ['Un ago usato si può richiudere col cappuccio usando due mani.', false],
      ['Prima di somministrare un farmaco si controllano paziente, farmaco e dose.', true],
      ['I dati sanitari dei pazienti si possono raccontare in giro se sono interessanti.', false],
      ['In sala operatoria entrano solo persone autorizzate e con abbigliamento sterile.', true],
      ['Se si è molto stanchi si può operare lo stesso, basta il caffè.', false]
    ],
    jobs: [
      ['Una visita medica completa', ['Accogli il paziente e ascolta i sintomi', 'Visita e misura i parametri vitali', 'Valuta esami e immagini se servono', 'Spiega la diagnosi e la cura in modo chiaro', 'Scrivi la documentazione e fissa il controllo']]
    ] },
  { id: 'infermiere', label: 'Assistenza infermieristica e cura', icon: '💉', color: '#0891b2',
    occupations: ['Infermiere', 'Operatore sociosanitario', 'Paramedico', 'Badante'],
    tools: [
      ['Termometro', 'Misurare la temperatura corporea del paziente'],
      ['Saturimetro', 'Misurare l’ossigeno nel sangue dal dito'],
      ['Carrello delle terapie', 'Preparare e portare i farmaci ai pazienti in sicurezza'],
      ['Sollevatore per pazienti', 'Spostare persone non autosufficienti senza farsi male'],
      ['Cerotti e garze sterili', 'Medicare ferite e proteggere la pelle'],
      ['Guanti monouso', 'Proteggersi e proteggere i pazienti durante l’assistenza']
    ],
    quiz: [
      ['Il saturimetro misura…', ['L’ossigeno nel sangue', 'La pressione', 'La glicemia', 'La temperatura'], 0],
      ['Prima di dare un farmaco al paziente si verifica…', ['Nome del paziente, farmaco, dose e orario', 'Solo il colore della compressa', 'Solo la fame del paziente', 'Niente, si va a memoria'], 0],
      ['La febbre si considera alta sopra…', ['38 gradi circa', '35 gradi', '40 gradi sempre', 'Non esiste un valore'], 0],
      ['Un paziente allettato va cambiato di posizione per…', ['Prevenire le piaghe da decubito', 'Fargli fare ginnastica', 'Controllare il materasso', 'Tradizione'], 0],
      ['In ambulanza, la prima cosa da valutare è…', ['Vie aeree, respiro e circolazione', 'Il nome del paziente', 'I documenti', 'Il colore dell’ambulanza'], 0]
    ],
    safety: [
      ['Le mani si igienizzano prima e dopo ogni assistenza al paziente.', true],
      ['Gli aghi usati si buttano nella spazzatura normale.', false],
      ['Per spostare un paziente pesante si usano ausili o si chiede aiuto.', true],
      ['Un farmaco scaduto si può dare se è scaduto da poco.', false],
      ['I guanti monouso si cambiano tra un paziente e l’altro.', true],
      ['Se un paziente cade, lo si rialza subito da soli senza valutare come sta.', false]
    ],
    jobs: [
      ['Il giro delle terapie in reparto', ['Prepara il carrello con le terapie prescritte', 'Verifica per ogni paziente farmaco e dose', 'Somministra e osserva la reazione', 'Registra tutto nella cartella', 'Segnala al medico eventuali problemi']]
    ] },
  { id: 'dentista', label: 'Dentista e igiene orale', icon: '🦷', color: '#0284c7',
    occupations: ['Dentista'],
    tools: [
      ['Trapano odontoiatrico', 'Rimuovere la carie e preparare il dente all’otturazione'],
      ['Specchietto dentale', 'Vedere le facce nascoste dei denti'],
      ['Aspiratore chirurgico', 'Tenere asciutto e pulito il campo di lavoro in bocca'],
      ['Sonda dentale', 'Controllare carie e stato delle gengive'],
      ['Lampada polimerizzante', 'Indurire i materiali delle otturazioni con la luce'],
      ['Radiografie dentali', 'Vedere radici e ossa sotto le gengive']
    ],
    quiz: [
      ['La carie è causata soprattutto da…', ['Batteri che attaccano lo smalto con gli zuccheri', 'Troppa acqua', 'Il freddo', 'Lo spazzolino duro'], 0],
      ['I denti definitivi in un adulto sono…', ['32', '20', '28 sempre', '40'], 0],
      ['La pulizia dei denti professionale rimuove…', ['Placca e tartaro', 'Lo smalto', 'Le otturazioni', 'Le gengive'], 0],
      ['Il filo interdentale serve a…', ['Pulire tra dente e dente dove lo spazzolino non arriva', 'Misurare i denti', 'Tenere fermi i denti', 'Sbiancare'], 0],
      ['Dopo un’estrazione è meglio…', ['Non sciacquare forte nelle prime ore e seguire le indicazioni', 'Mangiare subito cibi duri', 'Fumare per disinfettare', 'Toccare la ferita con le dita'], 0]
    ],
    safety: [
      ['Strumenti sterili e guanti nuovi per ogni paziente, senza eccezioni.', true],
      ['Lo stesso paio di guanti va bene per tutta la giornata.', false],
      ['Gli schermi e gli occhiali proteggono da spruzzi e frammenti.', true],
      ['Le radiografie si fanno a raffica anche senza necessità.', false],
      ['Gli aghi e i taglienti usati vanno negli appositi contenitori rigidi.', true],
      ['La mascherina serve solo se il paziente tossisce.', false]
    ],
    jobs: [
      ['Un’otturazione completa', ['Accogli il paziente e fai l’anestesia se serve', 'Isola il dente e rimuovi la carie', 'Prepara la cavità e applica il materiale', 'Polimerizza e modella l’otturazione', 'Controlla la chiusura e dai le indicazioni al paziente']]
    ] },
  { id: 'farmacia', label: 'Farmacia e laboratorio', icon: '💊', color: '#059669',
    occupations: ['Farmacista', 'Tecnico di laboratorio'],
    tools: [
      ['Bilancia di precisione', 'Pesare le sostanze per le preparazioni galeniche'],
      ['Microscopio', 'Osservare cellule e campioni nelle analisi'],
      ['Provetta e centrifuga', 'Separare i componenti dei campioni di sangue'],
      ['Ricettario e gestionale', 'Controllare prescrizioni e dispensare i farmaci giusti'],
      ['Mortaio e pestello', 'Preparare creme e polveri in farmacia'],
      ['Termometro da frigo', 'Controllare che i farmaci termolabili restino alla giusta temperatura']
    ],
    quiz: [
      ['Un farmaco con ricetta si può dare senza ricetta se il cliente insiste?', ['No, serve sempre la prescrizione prevista', 'Sì, se è urgente a giudizio del cliente', 'Sì, la prima volta', 'Sì, se è un conoscente'], 0],
      ['La data di scadenza di un farmaco indica…', ['Il limite entro cui va usato', 'Il giorno di produzione', 'Un consiglio senza importanza', 'La scadenza della scatola soltanto'], 0],
      ['La centrifuga in laboratorio serve a…', ['Separare i componenti di un campione', 'Riscaldare i campioni', 'Sterilizzare i vetri', 'Pesare i campioni'], 0],
      ['I farmaci termolabili si conservano…', ['In frigorifero alla temperatura indicata', 'Vicino alla finestra', 'In magazzino caldo', 'Dove capita'], 0],
      ['Prima di consegnare un farmaco si controlla…', ['Nome, dosaggio e paziente giusto', 'Solo il prezzo', 'Solo la scatola colorata', 'Niente, si fa in fretta'], 0]
    ],
    safety: [
      ['Ogni campione in laboratorio si tratta come potenzialmente infetto.', true],
      ['In laboratorio si può mangiare al banco tra un’analisi e l’altra.', false],
      ['Guanti e camice proteggono da sostanze chimiche e campioni biologici.', true],
      ['Un reagente senza etichetta si annusa per capire cos’è.', false],
      ['Gli errori di dispensazione si segnalano subito, mai nascosti.', true],
      ['I farmaci scaduti si possono regalare a chi ne ha bisogno.', false]
    ],
    jobs: [
      ['Preparare una crema galenica in farmacia', ['Leggi la ricetta e verifica dosi e sostanze', 'Pesa gli ingredienti con la bilancia di precisione', 'Mescola nel mortaio fino a crema omogenea', 'Confeziona ed etichetta con nome e scadenza', 'Consegna al cliente con le indicazioni d’uso']]
    ] },
  { id: 'benessere-mente', label: 'Cura della persona, mente e riabilitazione', icon: '🧠', color: '#db2777',
    occupations: ['Ostetrica', 'Fisioterapista', 'Psicologo', 'Nutrizionista', 'Optometrista', 'Logopedista', 'Educatore', 'Assistente sociale'],
    tools: [
      ['Lettino da fisioterapia', 'Fare esercizi e trattamenti riabilitativi in sicurezza'],
      ['Tabella ottometrica', 'Misurare la vista e controllare gli occhi'],
      ['Bilancia e metro', 'Valutare peso e misure per i piani alimentari'],
      ['Schede e giochi educativi', 'Aiutare bambini e adulti a esercitare linguaggio e abilità'],
      ['Tappetino ed elastici', 'Guidare gli esercizi di riabilitazione e movimento'],
      ['Cartella e ascolto', 'Raccogliere la storia della persona e costruire il percorso di aiuto']
    ],
    quiz: [
      ['La fisioterapia dopo un infortunio serve a…', ['Recuperare movimento e forza in modo graduale', 'Stare fermi per sempre', 'Evitare ogni esercizio', 'Sostituire il medico'], 0],
      ['Un piano alimentare serio tiene conto di…', ['Salute, abitudini e gusti della persona', 'Solo delle calorie', 'Solo della moda del momento', 'Solo del peso in un giorno'], 0],
      ['L’ostetrica accompagna soprattutto…', ['Gravidanza, parto e prime cure di mamma e bambino', 'Interventi agli occhi', 'Analisi del sangue', 'Fisioterapia sportiva'], 0],
      ['La logopedia aiuta chi ha difficoltà di…', ['Linguaggio e comunicazione', 'Vista', 'Udito soltanto', 'Digestione'], 0],
      ['Il segreto professionale per psicologi e assistenti sociali…', ['Protegge ciò che la persona racconta', 'È un optional', 'Vale solo per i famosi', 'Si può rompere per curiosità'], 0]
    ],
    safety: [
      ['Le informazioni personali degli assistiti restano riservate.', true],
      ['Un esercizio riabilitativo che fa male si continua comunque fino alla fine.', false],
      ['L’igiene di mani e strumenti vale anche fuori dagli ospedali.', true],
      ['Per aiutare una persona in crisi si può promettere qualsiasi cosa.', false],
      ['Gli ausili e i lettini si controllano prima dell’uso.', true],
      ['I consigli sulla salute si possono dare a chiunque sui social senza conoscere il caso.', false]
    ],
    jobs: [
      ['Una seduta di riabilitazione', ['Accogli la persona e valuta come sta oggi', 'Riscalda e prepara la zona da trattare', 'Guida gli esercizi con le correzioni', 'Controlla dolore e progressi', 'Assegna gli esercizi per casa e fissa il prossimo incontro']]
    ] },
  { id: 'veterinario', label: 'Veterinaria e animali', icon: '🐾', color: '#65a30d',
    occupations: ['Veterinario'],
    tools: [
      ['Stetoscopio veterinario', 'Ascoltare cuore e polmoni degli animali'],
      ['Microchip e lettore', 'Identificare gli animali e ritrovare i proprietari'],
      ['Gabbie di degenza', 'Tenere gli animali ricoverati al sicuro e sotto controllo'],
      ['Bilancia per animali', 'Pesare gli animali per dosare cure e farmaci'],
      ['Otoscopio', 'Guardare dentro le orecchie degli animali'],
      ['Guanti e mascherina', 'Proteggersi durante visite e interventi']
    ],
    quiz: [
      ['Il microchip negli animali serve a…', ['Identificarli e ritrovare il proprietario', 'Localizzarli col GPS in tempo reale', 'Misurare la febbre', 'Non serve a nulla'], 0],
      ['La vaccinazione antirabbica per i cani…', ['È importante e in molti casi obbligatoria per viaggiare', 'È vietata', 'Si fa una volta nella vita a caso', 'Serve solo ai gatti'], 0],
      ['Un cane che non mangia da giorni e sembra abbattuto…', ['Va visitato dal veterinario', 'Si lascia stare, passa da solo', 'Gli si dà un farmaco a caso', 'Si porta solo a passeggio'], 0],
      ['I farmaci per animali…', ['Hanno dosi calcolate su specie e peso', 'Sono uguali a quelli umani', 'Si danno a occhio', 'Non scadono mai'], 0],
      ['La sterilizzazione degli animali aiuta a…', ['Controllare le nascite e prevenire alcune malattie', 'Farli correre più forte', 'Cambiare il colore del pelo', 'Farli vivere senza cibo'], 0]
    ],
    safety: [
      ['Un animale spaventato o dolorante può mordere: si avvicina con calma e con le giuste contenzioni.', true],
      ['Gli animali malati si tengono tutti insieme, tanto si curano uguale.', false],
      ['Dopo ogni visita si puliscono e disinfettano superfici e strumenti.', true],
      ['I farmaci veterinari si possono usare anche sulle persone in caso di bisogno.', false],
      ['Le mani si lavano tra un animale e l’altro.', true],
      ['Un animale aggressivo si visita senza protezioni per fare prima.', false]
    ],
    jobs: [
      ['Una visita veterinaria completa', ['Accogli animale e proprietario e ascolta il problema', 'Visita l’animale e misura peso e temperatura', 'Fai gli esami necessari', 'Spiega diagnosi e cura al proprietario', 'Registra la visita e fissa il controllo']]
    ] },
  // ---------------------------------------------------------- Cibo e ospitalità
  { id: 'cucina', label: 'Cucina e pizzeria', icon: '👨‍🍳', color: '#c2410c',
    occupations: ['Cuoco', 'Pizzaiolo'],
    tools: [
      ['Pala da pizzaiolo', 'Infornare e girare la pizza nel forno'],
      ['Coltello da chef', 'Tagliare e preparare gli ingredienti con precisione'],
      ['Forno a legna', 'Cuocere la pizza ad alta temperatura in poco tempo'],
      ['Impastatrice', 'Lavorare gli impasti per pane e pizza'],
      ['Termometro da cucina', 'Controllare la temperatura di cottura dei cibi'],
      ['Mandolina', 'Tagliare le verdure a fette sottili e regolari']
    ],
    quiz: [
      ['La pizza nel forno a legna cuoce in…', ['Circa 60-90 secondi ad altissima temperatura', 'Un’ora a bassa temperatura', 'Dieci minuti in padella', 'Non si cuoce, si scalda'], 0],
      ['La lievitazione dell’impasto serve a…', ['Far crescere l’impasto e renderlo digeribile e soffice', 'Colorare la pizza', 'Togliere il glutine', 'Raffreddare l’impasto'], 0],
      ['La catena del freddo per gli alimenti…', ['Non va mai interrotta, dal fornitore al piatto', 'Si può interrompere per poche ore', 'Vale solo per il pesce', 'È un consiglio facoltativo'], 0],
      ['Un coltello si affila con…', ['L’acciaino o la pietra per affilare', 'Il bordo del piatto', 'La forchetta', 'Il tagliere'], 0],
      ['Il cliente allergico va servito…', ['Con piatti sicuri e utensili puliti, dichiarando gli ingredienti', 'Come tutti gli altri', 'Solo con insalate', 'Mai, si rimanda a casa'], 0]
    ],
    safety: [
      ['Mani lavate e capelli raccolti prima di toccare gli alimenti.', true],
      ['Lo stesso tagliere per carne cruda e verdure da mangiare crude va bene.', false],
      ['I coltelli si portano con la lama rivolta in basso e si avvisa chi sta intorno.', true],
      ['Un alimento caduto sul pavimento si rimette nel piatto se sembra pulito.', false],
      ['Olio bollente e acqua non si mescolano: gli schizzi ustionano.', true],
      ['Gli alimenti scaduti si possono servire se l’odore sembra buono.', false]
    ],
    jobs: [
      ['Preparare le pizze per il servizio serale', ['Prepara e fai lievitare l’impasto', 'Prepara i condimenti e la linea di lavoro', 'Accendi il forno e portalo in temperatura', 'Stendi, condisci e inforna le pizze', 'Controlla la cottura e servi subito']],
      ['Aprire la cucina per il servizio', ['Controlla frighi, scadenze e pulizia', 'Ricevi e sistema la merce dei fornitori', 'Prepara basi, sughi e ingredienti (mise en place)', 'Accendi forni e piastre', 'Apri il servizio con le postazioni pronte']]
    ] },
  { id: 'forno-dolci', label: 'Forno, pasticceria e gelateria', icon: '🧁', color: '#be185d',
    occupations: ['Panettiere', 'Pasticciere', 'Gelataio'],
    tools: [
      ['Impastatrice a spirale', 'Impastare grandi quantità di farina per pane e dolci'],
      ['Forno da panettiere', 'Cuocere pane e prodotti da forno in modo uniforme'],
      ['Sac à poche', 'Decorare torte e riempire dolci con le creme'],
      ['Mantecatore', 'Trasformare la miscela in gelato cremoso'],
      ['Bilancia da pasticceria', 'Dosare gli ingredienti con precisione, grammo per grammo'],
      ['Raschia e tagliapasta', 'Dividere e lavorare gli impasti sul banco']
    ],
    quiz: [
      ['Il lievito madre è…', ['Un impasto vivo di farina e acqua con fermenti naturali', 'Una polvere chimica', 'Un tipo di zucchero', 'Un forno speciale'], 0],
      ['Il gelato si manteca…', ['Mescolando e raffreddando insieme la miscela', 'Solo congelandola ferma', 'Cuocendolo in forno', 'Con la panna montata soltanto'], 0],
      ['In pasticceria gli ingredienti si pesano perché…', ['Le ricette dolci richiedono dosi precise', 'È più veloce a occhio', 'Si risparmia farina', 'Lo dice la tradizione soltanto'], 0],
      ['La pasta sfoglia diventa a strati grazie a…', ['Pieghe ripetute con il burro tra uno strato e l’altro', 'Una lunga lievitazione', 'Il forno freddo', 'Lo zucchero a velo'], 0],
      ['Il pane si sforna quando…', ['La crosta è dorata e suona vuoto sotto', 'È ancora pallido', 'Il forno è freddo', 'La superficie è umida'], 0]
    ],
    safety: [
      ['Farina e polveri in aria: in laboratorio si lavora con ordine e si pulisce spesso.', true],
      ['I vassoi appena sfornati si prendono a mani nude se si fa in fretta.', false],
      ['I presine e i guanti da forno proteggono dalle ustioni: si usano sempre.', true],
      ['Assaggiare le creme con le dita è il modo giusto per controllare.', false],
      ['Gli allergeni (uova, latte, frutta a guscio) vanno separati e dichiarati.', true],
      ['Il gelato si può ricongelare dopo che si è sciolto.', false]
    ],
    jobs: [
      ['La produzione del pane del mattino', ['Impasta farina, acqua, lievito e sale', 'Lascia lievitare l’impasto', 'Forma le pagnotte e falle riposare', 'Inforna nel forno già caldo', 'Sforna e sistema il pane per la vendita']]
    ] },
  { id: 'bar-sala', label: 'Bar e sala', icon: '☕', color: '#854d0e',
    occupations: ['Barista', 'Barman', 'Cameriere', 'Sommelier', 'Sommelier dell’olio'],
    tools: [
      ['Macchina espresso', 'Estrarre il caffè alla giusta pressione e temperatura'],
      ['Macinadosatore', 'Macinare i chicchi al momento con la giusta finezza'],
      ['Shaker', 'Miscelare e raffreddare i cocktail con il ghiaccio'],
      ['Cavatappi da sommelier', 'Aprire le bottiglie di vino in modo pulito e professionale'],
      ['Vassoio antiscivolo', 'Portare bicchieri e piatti tra i tavoli in sicurezza'],
      ['Leva e bricco del latte', 'Montare il latte per cappuccini e caffè macchiati']
    ],
    quiz: [
      ['Un espresso ben estratto dura circa…', ['25-30 secondi di erogazione', '5 secondi', '2 minuti', 'Non ha importanza'], 0],
      ['Il sommelier si occupa soprattutto di…', ['Vini e abbinamenti col cibo', 'Dolci al cucchiaio', 'Pulizia dei tavoli', 'Caffè'], 0],
      ['Il vino rosso in genere si serve…', ['A temperatura ambiente fresca, circa 16-18 gradi', 'Ghiacciato a 2 gradi', 'Caldo', 'Con ghiaccio nel bicchiere'], 0],
      ['Il cameriere serve i piatti…', ['Dal lato destro del cliente, annunciando il piatto', 'Da dietro le spalle in silenzio', 'Lanciandoli sul tavolo', 'Solo quando il cliente chiama'], 0],
      ['L’olio extravergine si riconosce anche da…', ['Profumo fruttato e gusto leggermente piccante', 'Colore sempre verde scuro', 'Prezzo più alto', 'Bottiglia più grande'], 0]
    ],
    safety: [
      ['I bicchieri rotti si raccolgono con scopa e paletta, mai a mani nude.', true],
      ['Il vassoio carico si porta guardando i bicchieri, non dove si va.', false],
      ['Vapore e acqua bollente della macchina espresso possono ustionare: attenzione a mani e viso.', true],
      ['Un pavimento bagnato si lascia così, tanto i clienti stanno attenti.', false],
      ['Gli alcolici non si servono a chi è già visibilmente ubriaco.', true],
      ['Le bottiglie si stappano puntando il tappo verso i clienti per spettacolo.', false]
    ],
    jobs: [
      ['Aprire il bar al mattino', ['Accendi macchina espresso e scaldatazze', 'Controlla scorte di caffè, latte e cornetti', 'Prepara banco, vetrina e cassa', 'Fai la prima estrazione di prova', 'Apri le porte e accogli i primi clienti']]
    ] },
  { id: 'banco-fresco', label: 'Macelleria, pescheria e caseificio', icon: '🥩', color: '#991b1b',
    occupations: ['Macellaio', 'Pescivendolo', 'Casaro'],
    tools: [
      ['Coltello da macellaio', 'Sezionare e rifilare le carni in modo preciso'],
      ['Bilancia da banco', 'Pesare i prodotti freschi per i clienti'],
      ['Sega per ossi', 'Tagliare le ossa e i pezzi grandi di carne'],
      ['Caldaia del latte', 'Riscaldare il latte per fare i formaggi'],
      ['Fuscelle', 'Dare la forma alle caciotte e far spurgare il siero'],
      ['Squamatora', 'Togliere le squame dai pesci prima della vendita']
    ],
    quiz: [
      ['La carne fresca si conserva…', ['In frigo tra 0 e 4 gradi', 'A temperatura ambiente', 'In freezer sempre', 'Vicino al forno'], 0],
      ['Il pesce fresco si riconosce da…', ['Occhio vivo, branchie rosse e odore di mare', 'Occhio opaco e odore forte', 'Pelle secca', 'Colore grigio'], 0],
      ['Il casaro trasforma il latte in formaggio grazie a…', ['Caglio e fermenti che fanno coagulare il latte', 'Semplice bollitura', 'Congelamento', 'Zucchero'], 0],
      ['Carne e pesce crudi vanno tenuti…', ['Separati, per evitare contaminazioni', 'Nello stesso contenitore', 'Sullo stesso tagliere sempre', 'Fuori dal frigo'], 0],
      ['La stagionatura del formaggio avviene…', ['In locali freschi e controllati, per settimane o mesi', 'Al sole in un giorno', 'In acqua salata bollente', 'Nel congelatore'], 0]
    ],
    safety: [
      ['Coltelli affilati e guanti antitaglio dove previsti: le lame non si lasciano in giro.', true],
      ['La carne caduta sul pavimento si lava e si vende lo stesso.', false],
      ['La catena del freddo non si interrompe mai, dal banco al cliente.', true],
      ['Per tagliare si spinge la lama verso di sé, così si controlla meglio.', false],
      ['Mani e superfici si lavano spesso, specie passando da un prodotto all’altro.', true],
      ['Il pesce si può lasciare sul banco senza ghiaccio per tutta la giornata.', false]
    ],
    jobs: [
      ['Preparare il banco del pesce al mattino', ['Controlla e sistema il ghiaccio nel banco', 'Verifica freschezza e qualità del pesce arrivato', 'Pulisci e squama il pesce da esporre', 'Disponi il pesce sul ghiaccio con i cartellini', 'Apri la vendita con banco e bilancia pronti']]
    ] },
  { id: 'ospitalita', label: 'Ospitalità e turismo', icon: '🛎️', color: '#6d28d9',
    occupations: ['Receptionist', 'Guida turistica', 'Albergatore', 'Addetto alle pulizie'],
    tools: [
      ['Gestionale delle prenotazioni', 'Registrare arrivi, partenze e camere libere'],
      ['Chiave magnetica', 'Dare accesso alla camera solo all’ospite giusto'],
      ['Microfono e bandierina', 'Farsi seguire e sentire dai gruppi in visita'],
      ['Carrello delle pulizie', 'Portare prodotti e biancheria per sistemare le camere'],
      ['Mappa della città', 'Indicare ai turisti luoghi e percorsi'],
      ['Centralino', 'Rispondere ai clienti e smistare le richieste']
    ],
    quiz: [
      ['Il check-in è il momento in cui…', ['L’ospite arriva, si registra e riceve la camera', 'L’ospite lascia l’hotel', 'Si rifanno i letti', 'Si chiude la cassa'], 0],
      ['I dati dei documenti degli ospiti…', ['Vanno trattati con riservatezza e secondo la legge', 'Si possono condividere con altri ospiti', 'Non servono mai', 'Si buttano subito'], 0],
      ['Una guida turistica brava…', ['Racconta luoghi e storie adattandosi al gruppo', 'Parla solo a memoria senza guardare il gruppo', 'Cammina sempre davanti velocissima', 'Non risponde alle domande'], 0],
      ['Una camera si consegna all’ospite…', ['Pulita, controllata e completa di tutto', 'Appena è libera, com’è', 'Solo dopo le 18', 'Con le finestre chiuse ermeticamente'], 0],
      ['Se un ospite segnala un problema in camera…', ['Si ascolta, ci si scusa e si attiva subito la soluzione', 'Si dice che non è colpa nostra', 'Si aspetta il giorno dopo', 'Si ignora'], 0]
    ],
    safety: [
      ['I prodotti per le pulizie non si mescolano mai tra loro: possono creare gas pericolosi.', true],
      ['Il cartello «pavimento bagnato» è solo decorativo.', false],
      ['I dati e le chiavi delle camere non si lasciano mai incustoditi.', true],
      ['Per pulire in alto ci si arrampica sui mobili della camera.', false],
      ['Oggetti di valore dimenticati si consegnano subito alla reception, senza trattenerli.', true],
      ['In caso di allarme incendio si usa l’ascensore per uscire prima.', false]
    ],
    jobs: [
      ['Il turno di reception del mattino', ['Controlla arrivi, partenze e note del turno precedente', 'Prepara chiavi e documenti per i nuovi ospiti', 'Accogli gli ospiti e fai i check-in', 'Smista richieste e segnalazioni alle squadre', 'Aggiorna il gestionale e passa le consegne']]
    ] },
  { id: 'birra-caffe', label: 'Birra, caffè e street food', icon: '🍺', color: '#a16207',
    occupations: ['Birraio', 'Torrefattore', 'Street food vendor'],
    tools: [
      ['Tino di fermentazione', 'Far fermentare il mosto che diventa birra'],
      ['Tostatrice', 'Tostare i chicchi di caffè verde fino al punto giusto'],
      ['Piastra e friggitrice da food truck', 'Cuocere panini e fritti per la vendita in strada'],
      ['Spillatore', 'Servire la birra con la schiuma giusta'],
      ['Densimetro', 'Misurare gli zuccheri del mosto durante la produzione'],
      ['Assaggio (cupping)', 'Valutare profumo e gusto di caffè e birra prima della vendita']
    ],
    quiz: [
      ['Gli ingredienti base della birra sono…', ['Acqua, malto, luppolo e lievito', 'Solo acqua e zucchero', 'Latte e cacao', 'Uva e alcool'], 0],
      ['La tostatura del caffè…', ['Sviluppa aromi e colore dei chicchi', 'Serve solo a conservarli', 'Si fa a freddo', 'Toglie la caffeina sempre'], 0],
      ['Chi vende cibo in strada deve rispettare…', ['Le norme igieniche HACCP come qualsiasi cucina', 'Solo le regole del comune per il posteggio', 'Nessuna norma, è in strada', 'Le regole solo d’estate'], 0],
      ['La schiuma della birra…', ['Protegge la birra e ne fa parte del gusto', 'È un difetto da eliminare', 'Si toglie sempre col cucchiaio', 'Indica che è andata a male'], 0],
      ['Il caffè verde si conserva bene…', ['In luogo fresco e asciutto, lontano da odori', 'In frigo aperto', 'Al sole', 'In acqua'], 0]
    ],
    safety: [
      ['Olio di frittura e superfici bollenti: guanti, ordine e niente acqua nell’olio.', true],
      ['Gli alimenti cotti e crudi possono stare insieme se il turno è quasi finito.', false],
      ['Le bombole del gas del food truck si controllano e si chiudono a fine servizio.', true],
      ['La temperatura dei frighi si controlla «a occhio», senza termometro.', false],
      ['Chi ha ferite alle mani usa cerotti e guanti prima di toccare il cibo.', true],
      ['I soldi e il cibo si toccano con le stesse mani senza lavarsele.', false]
    ],
    jobs: [
      ['Aprire il food truck per la giornata', ['Posiziona il mezzo e collega acqua e gas in sicurezza', 'Controlla frighi, scadenze e scorte', 'Prepara ingredienti e postazione di cottura', 'Accendi piastre e friggitrice', 'Apri la vendita con menu e cassa pronti']]
    ] },
  // ---------------------------------------------------------- Terra e natura
  { id: 'coltivazioni', label: 'Campagna e coltivazioni', icon: '🚜', color: '#4d7c0f',
    occupations: ['Contadino', 'Agricoltore', 'Trattorista', 'Raccoglitore', 'Orticoltore', 'Addetto serre', 'Mugnaio'],
    tools: [
      ['Trattore', 'Lavorare i campi: arare, seminare e trainare gli attrezzi'],
      ['Aratro', 'Rivoltare la terra prima della semina'],
      ['Zappa e vanga', 'Lavorare la terra a mano in orti e piccoli appezzamenti'],
      ['Impianto di irrigazione', 'Portare l’acqua alle colture nei tempi giusti'],
      ['Forbici da raccolta', 'Raccogliere frutta e verdura senza rovinarle'],
      ['Macine del mulino', 'Trasformare il grano in farina']
    ],
    quiz: [
      ['L’aratura serve a…', ['Preparare e arieggiare il terreno per la semina', 'Raccogliere i frutti', 'Potare le piante', 'Asciugare il fieno'], 0],
      ['La rotazione delle colture aiuta a…', ['Non impoverire il terreno e limitare le malattie', 'Usare più concime', 'Seminare sempre lo stesso', 'Risparmiare semi soltanto'], 0],
      ['In serra si controllano soprattutto…', ['Temperatura, umidità e ventilazione', 'Solo il colore delle piante', 'Il prezzo di vendita', 'La musica'], 0],
      ['Il grano maturo si riconosce da…', ['Spighe dorate e chicchi duri', 'Foglie verdi e alte', 'Fiori bianchi', 'Odore di pioggia'], 0],
      ['La raccolta della frutta si fa…', ['Al giusto grado di maturazione e con delicatezza', 'Tutta insieme a caso', 'Solo di notte', 'Scuotendo forte le piante sempre'], 0]
    ],
    safety: [
      ['Le parti in movimento del trattore (presa di forza) non si toccano mai a motore acceso.', true],
      ['Per salire sul trattore si usa il cassone se è più comodo.', false],
      ['I prodotti per le piante si usano con guanti e mascherina, leggendo l’etichetta.', true],
      ['Sotto il sole forte si lavora senza pause né acqua, per finire prima.', false],
      ['Prima di collegare un attrezzo al trattore si spegne il motore.', true],
      ['I sacchi pesanti si sollevano piegando la schiena, è più naturale.', false]
    ],
    jobs: [
      ['Seminare un campo', ['Prepara il terreno con aratura e livellamento', 'Scegli il seme e regola la seminatrice', 'Semina seguendo le file tracciate', 'Controlla profondità e copertura dei semi', 'Segna data e coltura nel quaderno di campagna']]
    ] },
  { id: 'allevamento', label: 'Allevamento e pastorizia', icon: '🐄', color: '#78716c',
    occupations: ['Allevatore', 'Pastore'],
    tools: [
      ['Mungitrice', 'Mungere le vacche in modo igienico e regolare'],
      ['Recinzioni e cancelli', 'Tenere gli animali al sicuro nei loro spazi'],
      ['Forcone e carriola', 'Portare fieno e pulire le stalle'],
      ['Cane da pastore', 'Guidare e radunare il gregge al pascolo'],
      ['Marchio e registro di stalla', 'Identificare gli animali e tenere la loro storia sanitaria'],
      ['Abbeveratoi', 'Dare acqua pulita e sempre disponibile agli animali']
    ],
    quiz: [
      ['Il latte appena munto va…', ['Raffreddato subito e conservato al freddo', 'Tenuto al sole', 'Mescolato a quello vecchio', 'Bollito dopo una settimana'], 0],
      ['La transumanza è…', ['Lo spostamento stagionale delle greggi tra pascoli', 'Una malattia delle pecore', 'La tosatura estiva', 'La vendita del latte'], 0],
      ['Gli animali si identificano per…', ['Tracciare salute, cure e spostamenti di ciascuno', 'Dargli un nome simpatico', 'Contarli a occhio', 'Tradizione soltanto'], 0],
      ['Una stalla pulita e asciutta…', ['Riduce malattie e stress degli animali', 'È solo questione di bellezza', 'Non serve, tanto sono animali', 'Fa produrre meno latte'], 0],
      ['Il fieno di qualità si riconosce da…', ['Profumo buono, niente muffe e colore vivo', 'Colore grigio e polvere', 'Odore acido', 'Presenza di terra'], 0]
    ],
    safety: [
      ['Con animali grandi e spaventati si lavora con calma e vie di fuga sempre libere.', true],
      ['Dietro a un cavallo o una vacca si passa in silenzio e vicinissimi, tanto non scalcia.', false],
      ['Le mani si lavano dopo aver lavorato con gli animali.', true],
      ['Un animale malato si lascia nel gruppo, si cura da solo.', false],
      ['Le recinzioni elettriche si segnalano e si maneggiano con attenzione.', true],
      ['I farmaci degli animali si conservano insieme a quelli di casa.', false]
    ],
    jobs: [
      ['La mungitura del mattino', ['Prepara stalla e mungitrice pulita', 'Raduna e fai entrare le vacche in ordine', 'Pulisci le mammelle e mungi', 'Controlla il latte e raffreddalo subito', 'Pulisci la mungitrice e registra la produzione']]
    ] },
  { id: 'verde', label: 'Verde, giardini e boschi', icon: '🌳', color: '#15803d',
    occupations: ['Giardiniere', 'Vivaista', 'Potatore', 'Guardiaparco', 'Forestale', 'Selvicoltore'],
    tools: [
      ['Forbici da potatura', 'Tagliare rami e siepi con tagli netti'],
      ['Motosega', 'Tagliare tronchi e rami grandi nel bosco e in giardino'],
      ['Tagliaerba', 'Tenere prati e aiuole alla giusta altezza'],
      ['Soffiatore', 'Radunare foglie e residui dai vialetti'],
      ['Imbracatura da potatura', 'Lavorare sugli alberi alti restando in sicurezza'],
      ['Innaffiatoio e tubi', 'Dare acqua a piante e nuove piantumazioni']
    ],
    quiz: [
      ['La potatura si fa soprattutto per…', ['Dare forma, togliere il secco e far crescere bene la pianta', 'Far soffrire la pianta', 'Riempire la giornata', 'Tagliare a caso i rami bassi'], 0],
      ['Un taglio di potatura corretto…', ['È netto e vicino al collare del ramo, senza strappi', 'Lascia monconi lunghi', 'Si fa con la sega sporca di terra', 'Si fa sempre in fioritura piena'], 0],
      ['Le piante in vivaio si tengono…', ['In vaso con acqua e luce giuste per la specie', 'Al buio totale', 'Senza acqua per rinforzarle', 'Tutte uguali in un unico vaso'], 0],
      ['Il guardiaparco si occupa di…', ['Proteggere natura, sentieri e animali del parco', 'Solo tagliare l’erba', 'Vendere biglietti', 'Cacciare gli animali'], 0],
      ['Dopo la pioggia forte, il prato…', ['Non si taglia finché è bagnato e pesante', 'Si taglia subito più basso', 'Si concima a caso', 'Si copre con teli'], 0]
    ],
    safety: [
      ['Con la motosega: protezioni complete, catena controllata e nessuno nel raggio di caduta.', true],
      ['Sugli alberi si può lavorare senza imbracatura se l’albero sembra basso.', false],
      ['I rami tagliati si calano con le corde, non si lanciano a caso.', true],
      ['I prodotti contro i parassiti si spruzzano col vento verso di sé.', false],
      ['Prima di tagliare un albero si valuta la direzione di caduta e si libera la zona.', true],
      ['Le forbici da potatura si portano in tasca aperte, pronte all’uso.', false]
    ],
    jobs: [
      ['Potare un albero da frutto', ['Osserva la pianta e decidi i tagli', 'Togli il secco e i rami che si incrociano', 'Accorcia i rami con tagli netti al punto giusto', 'Raccogli e smaltisci i rami tagliati', 'Controlla la forma finale e pulisci la zona']]
    ] },
  { id: 'vite-api', label: 'Vite, olivo, api e agronomia', icon: '🍇', color: '#65a30d',
    occupations: ['Viticoltore', 'Olivicoltore', 'Apicoltore', 'Agronomo'],
    tools: [
      ['Forbici da vigneto', 'Potare le viti e raccogliere l’uva'],
      ['Abbacchiatore', 'Far cadere le olive dai rami durante la raccolta'],
      ['Affumicatore', 'Calmare le api con il fumo durante le visite alle arnie'],
      ['Telaio dell’arnia', 'Ospitare i favi dove le api fanno miele e cova'],
      ['Torchio e vasche', 'Premere uva e olive e raccogliere mosto e olio'],
      ['Rifrattometro', 'Misurare gli zuccheri in uva e mosto per decidere la raccolta']
    ],
    quiz: [
      ['La vendemmia si decide in base a…', ['Maturazione e zuccheri dell’uva', 'Solo al calendario fisso', 'Al colore delle foglie', 'Alla luna soltanto'], 0],
      ['L’olio nuovo si ottiene…', ['Dalla frangitura e spremitura delle olive raccolte al giusto punto', 'Dalla bollitura delle olive', 'Dalle foglie dell’olivo', 'Dai semi soltanto'], 0],
      ['L’affumicatore in apicoltura serve a…', ['Calmare le api durante l’ispezione dell’arnia', 'Cuocere il miele', 'Asciugare i telai', 'Allontanare i ladri'], 0],
      ['L’agronomo aiuta le aziende agricole a…', ['Scegliere colture, cure e tecniche con basi scientifiche', 'Vendere trattori', 'Solo a compilare moduli', 'Potare al posto loro'], 0],
      ['Un vino nasce dalla fermentazione di…', ['Mosto d’uva, trasformato dai lieviti', 'Acqua e zucchero soltanto', 'Succo cotto al sole', 'Grappa diluita'], 0]
    ],
    safety: [
      ['In apiario si entra con tuta e velo, con movimenti calmi e senza profumi forti.', true],
      ['Se uno sciame si alza si corre e si agita le braccia per difendersi.', false],
      ['Le scale tra i filari e sugli olivi vanno piantate stabili prima di salire.', true],
      ['I trattamenti alle viti si fanno senza protezioni se c’è fretta.', false],
      ['Chi è allergico alle punture di api deve dirlo e avere con sé i farmaci prescritti.', true],
      ['Il mosto in fermentazione produce gas: nelle cantine si entra senza pensare all’aria.', false]
    ],
    jobs: [
      ['La vendemmia', ['Controlla maturazione e zuccheri dell’uva', 'Prepara cassette, forbici e squadra', 'Raccogli i grappoli sani e integri', 'Porta l’uva in cantina senza schiacciarla', 'Pigia e avvia la fermentazione']]
    ] },
  // ---------------------------------------------------------- Commercio e servizi
  { id: 'negozio', label: 'Negozio e vendita al dettaglio', icon: '🛒', color: '#7c2d12',
    occupations: ['Benzinaio', 'Commesso', 'Commerciante', 'Cassiere', 'Magazziniere retail', 'Edicolante', 'Libraio', 'Fiorista'],
    tools: [
      ['Registratore di cassa', 'Incassare e registrare le vendite dei clienti'],
      ['Erogatore di carburante', 'Fare rifornimento ai veicoli in sicurezza'],
      ['Bilancia e prezzatrice', 'Pesare e prezzare i prodotti sfusi'],
      ['Espositore e vetrina', 'Presentare i prodotti in modo ordinato e invitante'],
      ['Terminale POS', 'Accettare pagamenti con carta e telefono'],
      ['Tagliafiori e secchi d’acqua', 'Tenere i fiori freschi e pronti per mazzi e composizioni']
    ],
    quiz: [
      ['Lo scontrino fiscale va…', ['Consegnato sempre al cliente', 'Dato solo se richiesto con insistenza', 'Tenuto in cassa', 'Stampato una volta al giorno'], 0],
      ['Alla stazione di servizio, durante il rifornimento…', ['Motore spento e niente fiamme libere', 'Si può fumare lontano dalla pompa', 'Il motore può restare acceso', 'Si usa il telefono sulla pompa'], 0],
      ['Un cliente che cerca un libro fuori catalogo…', ['Si può ordinare e avvisare quando arriva', 'Si manda via senza alternative', 'Gli si vende un altro a caso', 'Si finge che non esista'], 0],
      ['I fiori recisi durano di più…', ['Con acqua pulita e taglio fresco del gambo', 'Senza acqua', 'Al sole diretto', 'In una busta chiusa'], 0],
      ['A fine giornata la cassa si chiude…', ['Controllando incassi e registrando il totale', 'Lasciando tutto al giorno dopo', 'Senza contare', 'Solo quando manca denaro'], 0]
    ],
    safety: [
      ['In caso di sversamento di carburante si ferma tutto e si mette in sicurezza la zona.', true],
      ['Le casse pesanti in negozio si sollevano di schiena per fare prima.', false],
      ['Le scale per gli scaffali alti si usano solo se stabili e in buono stato.', true],
      ['I soldi dell’incasso si portano in giro per il negozio senza custodia.', false],
      ['Taglierini e forbici si ripongono chiusi dopo l’uso.', true],
      ['Se un cliente si sente male in negozio si aspetta che passi da solo.', false]
    ],
    jobs: [
      ['Aprire il negozio al mattino', ['Controlla vetrina, luci e pulizia', 'Sistema la merce sugli scaffali e verifica i prezzi', 'Prepara cassa e fondo iniziale', 'Alza la serranda e accogli i clienti', 'Aggiorna le giacenze della merce in arrivo']]
    ] },
  { id: 'bellezza', label: 'Parrucchiere, barbiere ed estetica', icon: '💇', color: '#a21caf',
    occupations: ['Parrucchiere', 'Barbiere', 'Estetista'],
    tools: [
      ['Forbici da parrucchiere', 'Tagliare i capelli con precisione'],
      ['Rasoio', 'Rifinire barba e contorni del viso'],
      ['Phon e spazzole', 'Asciugare e mettere in piega i capelli'],
      ['Tinta e ciotola', 'Preparare e applicare il colore ai capelli'],
      ['Lettino estetico', 'Fare trattamenti viso e corpo in modo comodo e igienico'],
      ['Lima e strumenti per unghie', 'Curare unghie e cuticole in manicure e pedicure']
    ],
    quiz: [
      ['Le forbici e i rasoi tra un cliente e l’altro…', ['Si puliscono e disinfettano', 'Si usano così come sono', 'Si sciacquano una volta al giorno', 'Si prestano ai colleghi'], 0],
      ['Prima di una tinta completa si fa…', ['La prova su una ciocca e la prova allergica se prevista', 'Subito tutta la testa', 'Nessuna prova mai', 'La permanente insieme'], 0],
      ['Il taglio si concorda col cliente…', ['Ascoltando desideri e consigliando in base a viso e capelli', 'Decidendo tutto da soli', 'Copiando la foto di un altro', 'Tagliando prima e spiegando dopo'], 0],
      ['La barba col rasoio si rifinisce meglio…', ['Con pelle preparata, calda e ammorbidita', 'A secco in fretta', 'Senza guardare lo specchio', 'Con la lametta usata'], 0],
      ['Gli asciugamani e gli strumenti in estetica…', ['Devono essere puliti o monouso per ogni cliente', 'Si cambiano a fine settimana', 'Si condividono senza problemi', 'Non contano per l’igiene'], 0]
    ],
    safety: [
      ['Prodotti chimici per tinte e permanenti: guanti e attenzione agli occhi.', true],
      ['Un rasoio usato si può riutilizzare su un altro cliente se sembra pulito.', false],
      ['Le apparecchiature elettriche non si usano con le mani bagnate vicino ai lavandini.', true],
      ['I capelli tagliati sul pavimento si raccolgono a fine giornata, tanto non scivolano.', false],
      ['Prima di un trattamento si chiede sempre di allergie e problemi della pelle.', true],
      ['Le lame usate si buttano nel cestino normale avvolte in un fazzoletto.', false]
    ],
    jobs: [
      ['Un taglio e piega completo', ['Accogli la cliente e ascolta cosa desidera', 'Lava i capelli e prepara la postazione', 'Taglia seguendo la forma concordata', 'Asciuga e metti in piega', 'Mostra il risultato e dai i consigli per casa']]
    ] },
  { id: 'sartoria', label: 'Sartoria e calzoleria', icon: '🧵', color: '#9d174d',
    occupations: ['Sarto', 'Calzolaio'],
    tools: [
      ['Macchina da cucire', 'Cucire tessuti e assemblare i capi'],
      ['Metro da sarto', 'Prendere le misure del corpo per i capi su misura'],
      ['Ago e ditale', 'Fare cuciture e rifiniture a mano'],
      ['Trincetto da calzolaio', 'Tagliare cuoio e suole per le scarpe'],
      ['Forme per scarpe', 'Tenere la forma delle scarpe durante le riparazioni'],
      ['Ferro da stiro professionale', 'Stirare e dare forma a capi e cuciture']
    ],
    quiz: [
      ['Per un abito su misura servono…', ['Misure precise prese sul cliente', 'Solo l’altezza', 'La taglia del negozio', 'Una foto soltanto'], 0],
      ['Il risvolto ai pantaloni si fa dopo…', ['Aver provato la lunghezza con le scarpe giuste', 'Averli stirati', 'Aver tolto le etichette', 'La prima lavata a casa'], 0],
      ['Una suola consumata si può…', ['Risolare la scarpa se la tomaia è in buono stato', 'Solo buttare sempre', 'Incollare con colla qualsiasi', 'Nascondere con vernice'], 0],
      ['Il cartamodello è…', ['Il modello in carta da cui si tagliano i pezzi del capo', 'Il conto del cliente', 'Un tipo di tessuto', 'La lista delle misure'], 0],
      ['Prima di tagliare un tessuto pregiato…', ['Si controlla il diritto del filo e si fa una prova', 'Si taglia subito', 'Si bagna sempre', 'Si stira a vapore bollente'], 0]
    ],
    safety: [
      ['Aghi e spilli si contano e si ripongono nel puntaspilli, mai in bocca o sui vestiti.', true],
      ['La macchina da cucire si pulisce con le dita vicino all’ago mentre è accesa.', false],
      ['Colle e solventi per il cuoio si usano in ambienti ventilati.', true],
      ['Le forbici da tessuto si portano aperte in mano camminando.', false],
      ['Prima di usare il ferro professionale si controlla cavo e temperatura.', true],
      ['Un ago spezzato si cerca con calma… o si lascia nel capo finito.', false]
    ],
    jobs: [
      ['Confezionare un paio di pantaloni su misura', ['Prendi le misure del cliente', 'Taglia il tessuto dal cartamodello', 'Assembla e fai la prima prova', 'Correggi e rifinisci su misura', 'Stira e consegna il capo finito']]
    ] },
  { id: 'servizi-ufficio', label: 'Servizi, ufficio e informatica', icon: '💼', color: '#1e3a8a',
    occupations: ['Agente immobiliare', 'Assicuratore', 'Consulente', 'Addetto call center', 'Tecnico informatico', 'Programmatore', 'Designer'],
    tools: [
      ['Computer e software gestionali', 'Lavorare su documenti, dati e programmi dei clienti'],
      ['Cuffia con microfono', 'Parlare coi clienti al telefono tenendo le mani libere'],
      ['Metro laser', 'Misurare gli ambienti degli immobili in vendita'],
      ['Backup e antivirus', 'Proteggere dati e computer da perdite e attacchi'],
      ['Tavoletta grafica', 'Disegnare e progettare grafiche al computer'],
      ['Documenti e contratti', 'Formalizzare accordi in modo chiaro e corretto']
    ],
    quiz: [
      ['Una password sicura deve essere…', ['Lunga, unica e non condivisa', 'Il nome del cane', 'Uguale per tutti i siti', 'Scritta sul monitor'], 0],
      ['L’agente immobiliare prima di vendere una casa verifica…', ['Documenti, conformità e stato dell’immobile', 'Solo il colore delle pareti', 'Solo il prezzo desiderato', 'Niente, si fida'], 0],
      ['Un’assicurazione serve a…', ['Coprire i danni di un rischio in cambio di un premio', 'Far guadagnare senza rischi', 'Evitare ogni controllo', 'Pagare le multe'], 0],
      ['Al call center, con un cliente arrabbiato…', ['Si ascolta, si resta calmi e si cerca la soluzione', 'Si riattacca subito', 'Si alza la voce più di lui', 'Si passa la colpa a un collega'], 0],
      ['Il backup dei dati serve a…', ['Recuperare i file se il computer si rompe o viene attaccato', 'Rendere il computer più veloce', 'Nascondere i file', 'Risparmiare la corrente'], 0]
    ],
    safety: [
      ['I dati personali dei clienti si trattano con riservatezza e solo per il lavoro.', true],
      ['La password dei clienti si può chiedere per telefono e annotarla sul taccuino.', false],
      ['Schiena dritta, schermo all’altezza degli occhi e pause regolari: anche l’ufficio ha la sua ergonomia.', true],
      ['Un’email sospetta con allegato urgente si apre subito per vedere cos’è.', false],
      ['I cavi di computer e spine non devono creare grovigli dove si inciampa.', true],
      ['I documenti con dati sensibili si possono lasciare sulla scrivania incustodita.', false]
    ],
    jobs: [
      ['Vendere un immobile, dall’incarico alla firma', ['Visita l’immobile e raccogli i documenti', 'Valuta il prezzo e prepara l’annuncio con foto', 'Organizza le visite con gli interessati', 'Raccogli e negozia le proposte', 'Segui la pratica fino alla firma dal notaio']]
    ] },
  // ---------------------------------------------------------- Sicurezza e istituzioni
  { id: 'sicurezza-soccorso', label: 'Sicurezza, divise e soccorso', icon: '🚨', color: '#b91c1c',
    occupations: ['Militare', 'Poliziotto', 'Carabiniere', 'Guardia giurata', 'Doganiere', 'Agente penitenziario', 'Vigile del fuoco', 'Soccorritore', 'Operatore protezione civile'],
    tools: [
      ['Radio ricetrasmittente', 'Comunicare con la centrale e le altre pattuglie'],
      ['Autorespiratore', 'Respirare in ambienti pieni di fumo durante gli incendi'],
      ['Manichetta antincendio', 'Portare l’acqua sul fuoco per spegnerlo'],
      ['Barella e zaino di soccorso', 'Immobilizzare e trasportare i feriti in sicurezza'],
      ['Torcia e giubbotto alta visibilità', 'Essere visti e vedere nelle emergenze notturne'],
      ['Metal detector', 'Controllare persone e bagagli ai varchi di sicurezza']
    ],
    quiz: [
      ['Il numero unico di emergenza in Europa è…', ['112', '113 soltanto', '118 soltanto', '911'], 0],
      ['Davanti a un incendio in una stanza, la prima cosa è…', ['Dare l’allarme e mettere le persone in sicurezza', 'Aprire tutte le finestre', 'Entrare a prendere le cose', 'Aspettare che si spenga'], 0],
      ['L’autorespiratore del vigile del fuoco serve a…', ['Respirare aria pulita in mezzo al fumo', 'Spegnere il fuoco', 'Vedere al buio', 'Comunicare via radio'], 0],
      ['In dogana si controllano…', ['Merci e documenti per far rispettare regole e divieti', 'Solo le valigie rosse', 'Solo chi sembra sospetto a occhio', 'I biglietti del treno'], 0],
      ['Un soccorritore che arriva su un incidente deve prima…', ['Mettere in sicurezza la scena e valutare i feriti', 'Spostare subito tutti i feriti', 'Fotografare la scena', 'Chiamare i parenti'], 0]
    ],
    safety: [
      ['Nelle emergenze si lavora in squadra e si seguono le procedure, mai da eroi solitari.', true],
      ['In un ambiente con fumo si entra senza protezioni se l’incendio sembra piccolo.', false],
      ['I dispositivi di protezione si controllano prima di ogni turno.', true],
      ['Un ferito con sospetta lesione alla colonna si sposta trascinandolo per le braccia.', false],
      ['Dopo un intervento difficile se ne parla in squadra: anche la testa va curata.', true],
      ['Le informazioni sulle persone fermate o soccorse si possono raccontare sui social.', false]
    ],
    jobs: [
      ['Intervento per un incendio in un’abitazione', ['Ricevi la chiamata e parti con la squadra', 'Arrivi, valuti la scena e metti in sicurezza la zona', 'Verifichi che non ci sia nessuno dentro', 'Spegni l’incendio con le manichette', 'Bonifichi e controlli che non restino focolai']]
    ] },
  { id: 'scuola-media', label: 'Scuola, cultura e informazione', icon: '📚', color: '#0d9488',
    occupations: ['Maestro', 'Professore', 'Ricercatore', 'Bibliotecario', 'Archivista', 'Traduttore', 'Interprete', 'Giornalista', 'Fotografo', 'Videomaker', 'Ispettore del lavoro'],
    tools: [
      ['Lavagna e libri', 'Insegnare e far esercitare gli studenti'],
      ['Catalogo della biblioteca', 'Trovare e prestare libri e documenti'],
      ['Registratore e taccuino', 'Raccogliere interviste e informazioni per gli articoli'],
      ['Fotocamera', 'Raccontare fatti e storie con le immagini'],
      ['Dizionari e glossari', 'Tradurre testi rispettando senso e contesto'],
      ['Schedari e archivi digitali', 'Conservare documenti in modo ordinato e ritrovabile']
    ],
    quiz: [
      ['Una notizia prima di essere pubblicata va…', ['Verificata con fonti affidabili', 'Pubblicata subito per arrivare primi', 'Copiata dai social', 'Inventata se manca'], 0],
      ['Tradurre un testo significa…', ['Riportare senso e tono in un’altra lingua, non parola per parola', 'Sostituire ogni parola col dizionario', 'Rendere tutto più corto', 'Cambiare il significato'], 0],
      ['In archivio i documenti si conservano…', ['Ordinati, protetti e catalogati per ritrovarli', 'In scatole a caso', 'Solo in digitale senza copie', 'Dove capita'], 0],
      ['L’ispettore del lavoro controlla…', ['Sicurezza e regolarità dei rapporti di lavoro', 'I compiti degli studenti', 'Le foto dei giornali', 'I libri in biblioteca'], 0],
      ['Una buona foto giornalistica…', ['Racconta il fatto senza trucchi ingannevoli', 'Si modifica per renderla più drammatica', 'Si scatta senza consenso sempre', 'Vale più se è sfocata'], 0]
    ],
    safety: [
      ['I dati e le immagini degli studenti minorenni si trattano con massima riservatezza.', true],
      ['Per un’intervista si può registrare di nascosto senza mai dirlo.', false],
      ['In biblioteca e a scuola le vie di uscita vanno tenute libere e conosciute.', true],
      ['Un documento d’archivio fragile si maneggia senza guanti e in fretta.', false],
      ['Sul lavoro da inviato si valutano i rischi prima di avvicinarsi a scene pericolose.', true],
      ['Le fonti confidenziali si possono rivelare se l’articolo vende di più.', false]
    ],
    jobs: [
      ['Preparare e tenere una lezione', ['Studia l’argomento e prepara materiali ed esempi', 'Organizza la lezione in parti chiare', 'Spiega e coinvolgi gli studenti con domande', 'Fai esercitare e correggi insieme', 'Verifica cosa hanno capito e assegna il lavoro per casa']]
    ] },
  // ---------------------------------------------------------- Arte, sport e cultura
  { id: 'spettacolo', label: 'Musica e spettacolo', icon: '🎭', color: '#c026d3',
    occupations: ['Musicista', 'Cantante', 'Attore', 'Ballerino', 'Regista', 'Animatore', 'Artista di strada'],
    tools: [
      ['Strumento musicale', 'Suonare e accompagnare brani e spettacoli'],
      ['Microfono e mixer', 'Amplificare e bilanciare voci e strumenti'],
      ['Copione', 'Studiare battute e movimenti di scena'],
      ['Scarpe da danza', 'Ballare proteggendo piedi e articolazioni'],
      ['Costumi e trucco di scena', 'Trasformarsi nei personaggi dello spettacolo'],
      ['Spartito', 'Leggere e seguire la musica scritta']
    ],
    quiz: [
      ['Prima di un concerto, i musicisti fanno…', ['Il sound check: prova di suoni e volumi', 'Subito la foto di gruppo', 'La scaletta dei bis soltanto', 'Niente, si va a orecchio'], 0],
      ['Il regista di uno spettacolo…', ['Coordina attori, scene e tempi della rappresentazione', 'Suona tutti gli strumenti', 'Vende i biglietti', 'Trucca gli attori'], 0],
      ['Riscaldamento e stretching per un ballerino servono a…', ['Preparare muscoli e articolazioni ed evitare infortuni', 'Perdere tempo', 'Solo a sembrare professionali', 'Raffreddare il corpo'], 0],
      ['Uno spartito indica…', ['Note, ritmo e indicazioni per eseguire il brano', 'Solo il titolo della canzone', 'I prezzi dei concerti', 'I nomi dei musicisti'], 0],
      ['L’animatore in un villaggio o a una festa deve…', ['Coinvolgere le persone con giochi e attività in sicurezza', 'Gridare più forte di tutti', 'Ignorare i timidi', 'Fare solo ciò che piace a lui'], 0]
    ],
    safety: [
      ['Cavi e pedane sul palco si fissano e si segnalano per non inciampare.', true],
      ['Con i volumi altissimi le orecchie si abituano, le protezioni non servono.', false],
      ['Le prove di sollevamenti e prese in danza si fanno con assistenza e gradualità.', true],
      ['Un cavo elettrico danneggiato sul palco si usa finché funziona.', false],
      ['Trucchi e cosmetici di scena si condividono tra attori senza problemi.', false],
      ['Prima degli spettacoli si controllano uscite di emergenza e vie di fuga del pubblico.', true]
    ],
    jobs: [
      ['Preparare uno spettacolo dal vivo', ['Studia copione o scaletta e il tuo ruolo', 'Prova con gli altri artisti', 'Fai prova tecnica di suoni, luci e costumi', 'Riscaldati e concentrati prima di entrare', 'Vai in scena e dai il meglio al pubblico']]
    ] },
  { id: 'arti-visive', label: 'Arti visive e contenuti', icon: '🎨', color: '#e11d48',
    occupations: ['Pittore', 'Scultore', 'Scrittore', 'Poeta', 'Tatuatore', 'Illustratore', 'Grafico', 'Content creator'],
    tools: [
      ['Pennelli e colori', 'Dipingere su tela e altre superfici'],
      ['Scalpello e mazzuolo', 'Scolpire legno e pietra togliendo materiale'],
      ['Macchinetta per tatuaggi', 'Disegnare sulla pelle con aghi sterili e inchiostri'],
      ['Tavoletta grafica e software', 'Disegnare e impaginare al computer'],
      ['Cavalletto', 'Tenere la tela stabile mentre si dipinge'],
      ['Fotocamera e luci', 'Creare foto e video per i contenuti online']
    ],
    quiz: [
      ['I colori primari nella pittura sono…', ['Rosso, blu e giallo', 'Verde, viola e arancione', 'Bianco e nero', 'Solo il rosso e il blu'], 0],
      ['Un tatuaggio si fa sempre con…', ['Aghi sterili monouso e materiali sigillati', 'Aghi riutilizzati se lavati', 'Inchiostro qualsiasi', 'Senza consenso scritto'], 0],
      ['La bozza di un libro o di un disegno serve a…', ['Provare e correggere prima della versione finale', 'Perdere tempo', 'Solo a riempire pagine', 'Nascondere gli errori'], 0],
      ['Un grafico che prepara un logo deve pensare a…', ['Chiarezza, leggibilità e uso su ogni dimensione', 'Solo ai colori di moda', 'A copiarne uno famoso', 'A riempire tutto lo spazio'], 0],
      ['Per pubblicare contenuti online bisogna rispettare…', ['Diritti d’autore e privacy delle persone', 'Solo l’algoritmo', 'Nessuna regola', 'Solo le regole degli sponsor'], 0]
    ],
    safety: [
      ['Nel tatuaggio: aghi monouso, guanti e superfici disinfettate, sempre.', true],
      ['Le polveri di pietra e legno in scultura si respirano senza mascherina.', false],
      ['Solventi e vernici si usano con ventilazione e lontano da fiamme.', true],
      ['Un ago da tatuaggio usato si può riaffilare e riusare sul prossimo cliente.', false],
      ['Le posture lunghe al computer richiedono pause e postazione corretta.', true],
      ['I dati e le foto dei clienti si possono pubblicare senza chiedere, fanno pubblicità.', false]
    ],
    jobs: [
      ['Realizzare un dipinto su commissione', ['Ascolta il cliente e fai gli schizzi preparatori', 'Prepara tela, colori e postazione', 'Imposta il disegno e le prime campiture', 'Rifinisci dettagli, luci e ombre', 'Lascia asciugare, proteggi e consegna l’opera']]
    ] },
  { id: 'sport', label: 'Sport e attività fisica', icon: '🏅', color: '#16a34a',
    occupations: ['Allenatore', 'Atleta', 'Arbitro', 'Istruttore di nuoto', 'Guida alpina'],
    tools: [
      ['Cronometro', 'Misurare tempi e progressi degli atleti'],
      ['Fischietto', 'Fermare il gioco e segnalare le decisioni dell’arbitro'],
      ['Salvagente e asta di salvataggio', 'Intervenire in piscina in caso di pericolo'],
      ['Corda e moschettoni', 'Assicurare le persone durante le arrampicate e le escursioni'],
      ['Scheda di allenamento', 'Programmare esercizi, carichi e recuperi'],
      ['Zaino e kit di primo soccorso', 'Affrontare le uscite in montagna preparati']
    ],
    quiz: [
      ['Il riscaldamento prima dello sport serve a…', ['Preparare muscoli e cuore e ridurre gli infortuni', 'Stancarsi prima', 'Solo a occupare tempo', 'A sembrare professionisti'], 0],
      ['L’arbitro deve essere…', ['Imparziale e attento per tutta la gara', 'Amico della squadra di casa', 'Veloce a chiudere un occhio', 'Protagonista assoluto'], 0],
      ['In piscina, un bambino va sorvegliato…', ['Sempre, anche se sa nuotare', 'Solo se non sa nuotare', 'Solo in acqua alta', 'A turno dai genitori degli altri'], 0],
      ['In montagna il meteo…', ['Si controlla prima di partire e può far cambiare i piani', 'Non conta se c’è il sole al mattino', 'Si guarda solo in vetta', 'È uguale tutto l’anno'], 0],
      ['Il recupero tra gli allenamenti…', ['Fa parte dell’allenamento: muscoli e testa si ricaricano', 'È tempo perso', 'Serve solo ai principianti', 'Si sostituisce con più allenamento'], 0]
    ],
    safety: [
      ['In acqua e in montagna non si lascia mai nessuno da solo in difficoltà.', true],
      ['Un dolore forte durante l’esercizio si «stringe i denti» e si continua sempre.', false],
      ['Attrezzature e impianti si controllano prima dell’uso.', true],
      ['Per fare prima, in arrampicata la corda di sicurezza è optional.', false],
      ['Idratazione e protezione dal sole fanno parte della sicurezza sportiva.', true],
      ['Un atleta infortunato torna in gara appena dice «sto bene», senza valutazione.', false]
    ],
    jobs: [
      ['Una sessione di allenamento completa', ['Prepara campo, attrezzi e scheda del giorno', 'Guida il riscaldamento del gruppo', 'Spiega e mostra gli esercizi', 'Correggi la tecnica e dosi i carichi', 'Defaticamento, stretching e riepilogo dei progressi']]
    ] },
  // ---------------------------------------------------------- Casa, energia e ambiente
  { id: 'impianti', label: 'Impianti, energia e manutenzione casa', icon: '🔆', color: '#ca8a04',
    occupations: ['Installatore fotovoltaico', 'Tecnico caldaie', 'Frigorista', 'Spazzacamino', 'Tecnico eolico', 'Manutentore ascensori'],
    tools: [
      ['Pannelli fotovoltaici', 'Trasformare la luce del sole in energia elettrica'],
      ['Analizzatore di combustione', 'Controllare fumi ed efficienza delle caldaie'],
      ['Manometri e cercafughe', 'Controllare pressioni e perdite negli impianti frigoriferi'],
      ['Spazzola e aspiratore per camini', 'Pulire canne fumarie da fuliggine e incrostazioni'],
      ['Imbracatura anticaduta', 'Lavorare sui tetti e sulle turbine restando agganciati'],
      ['Chiavi di manovra ascensori', 'Intervenire sugli ascensori in sicurezza e sbloccare le cabine']
    ],
    quiz: [
      ['Un pannello fotovoltaico produce di più…', ['Con sole diretto e giusta inclinazione', 'Di notte', 'All’ombra', 'Sotto la pioggia'], 0],
      ['Il controllo periodico della caldaia serve a…', ['Sicurezza, efficienza e meno consumi', 'Solo a pagare un bollino', 'A farla durare meno', 'A cambiare caldaia ogni anno'], 0],
      ['Il monossido di carbonio è pericoloso perché…', ['È inodore e velenoso', 'Ha un forte odore di uova', 'Si vede come fumo nero', 'Fa solo tossire'], 0],
      ['Una canna fumaria sporca può causare…', ['Incendi di fuliggine e cattivo tiraggio', 'Migliore riscaldamento', 'Risparmio di legna', 'Nessun problema'], 0],
      ['In un ascensore bloccato, le persone devono…', ['Restare calme e attendere i soccorsi autorizzati', 'Forzare le porte da sole', 'Saltare per sbloccarlo', 'Uscire dal tetto della cabina'], 0]
    ],
    safety: [
      ['Sui tetti si lavora agganciati a linee vita o con protezioni anticaduta.', true],
      ['Un impianto elettrico fotovoltaico è spento e sicuro appena si stacca l’interruttore di casa.', false],
      ['Le caldaie si provano con locali ventilati e controllo dei fumi.', true],
      ['Per liberare un ascensore bloccato si può intervenire senza formazione, basta la chiave.', false],
      ['I gas refrigeranti si maneggiano con guanti e occhiali: congelano la pelle.', true],
      ['La fuliggine rimossa dal camino si può lasciare aperta in casa del cliente.', false]
    ],
    jobs: [
      ['Installare un impianto fotovoltaico sul tetto', ['Sopralluogo e verifica del tetto e dei consumi', 'Monta le staffe e metti in sicurezza il cantiere sul tetto', 'Posa i pannelli e collega le stringhe', 'Installa inverter e quadri elettrici', 'Collauda l’impianto e spiega il monitoraggio al cliente']]
    ] },
  { id: 'ambiente-scienza', label: 'Ambiente e scienze', icon: '🌍', color: '#0e7490',
    occupations: ['Operatore ecologico', 'Addetto riciclo', 'Operatore depurazione', 'Chimico', 'Biologo', 'Meteorologo'],
    tools: [
      ['Contenitori per la differenziata', 'Separare i rifiuti per poterli riciclare'],
      ['Kit di analisi delle acque', 'Misurare la qualità di acque e scarichi'],
      ['Microscopio e provette', 'Studiare campioni di laboratorio'],
      ['Stazione meteo', 'Misurare pioggia, vento, temperatura e pressione'],
      ['Guanti e mascherine da laboratorio', 'Proteggersi da sostanze e campioni'],
      ['Bilancia e pressa per riciclo', 'Pesare e compattare i materiali recuperati']
    ],
    quiz: [
      ['La raccolta differenziata serve a…', ['Recuperare materiali e ridurre i rifiuti in discarica', 'Riempire più camion', 'Solo a colorare i cassonetti', 'A far pagare di più'], 0],
      ['Un depuratore tratta le acque per…', ['Pulirle prima di restituirle all’ambiente', 'Renderle potabili sempre', 'Colorarle', 'Riscaldarle'], 0],
      ['Il meteorologo prevede il tempo grazie a…', ['Dati di satelliti, stazioni e modelli matematici', 'Detti popolari soltanto', 'Oroscopi', 'Intuito'], 0],
      ['In laboratorio chimico, ogni contenitore deve avere…', ['Etichetta con nome e pericoli della sostanza', 'Solo un colore', 'Il nome di chi l’ha comprato', 'Niente, si riconosce dall’odore'], 0],
      ['Il biologo studia…', ['Gli esseri viventi e i loro ambienti', 'Solo le rocce', 'Le previsioni del tempo', 'I metalli'], 0]
    ],
    safety: [
      ['I rifiuti speciali e pericolosi seguono percorsi dedicati, mai la differenziata normale.', true],
      ['Una sostanza sconosciuta si assaggia per capire cos’è.', false],
      ['In laboratorio occhi protetti e niente cibo o bevande ai banchi.', true],
      ['Per sollevare i sacchi dei rifiuti si usa la schiena piegata, è più rapido.', false],
      ['Chi lavora sulle strade si rende visibile con alta visibilità e segnaletica.', true],
      ['Le siringhe trovate tra i rifiuti si raccolgono a mani nude con attenzione.', false]
    ],
    jobs: [
      ['Un giro di raccolta differenziata', ['Controlla mezzo, percorso e dotazioni', 'Raccogli i contenitori strada per strada', 'Segnala errori di conferimento e rifiuti abbandonati', 'Scarica all’impianto giusto per tipo di rifiuto', 'Pulisci il mezzo e registra il giro']]
    ] },
  { id: 'progettazione', label: 'Progettazione tecnica', icon: '📐', color: '#475569',
    occupations: ['Geometra', 'Architetto', 'Ingegnere civile', 'Ingegnere meccanico', 'Ingegnere elettrico'],
    tools: [
      ['Stazione totale', 'Misurare distanze e angoli nei rilievi del terreno'],
      ['Software CAD', 'Disegnare progetti tecnici precisi al computer'],
      ['Tavolo da disegno e squadre', 'Impostare disegni e dettagli di progetto'],
      ['Livella laser', 'Tracciare quote e allineamenti nei cantieri'],
      ['Calcoli strutturali', 'Verificare che ponti e edifici reggano i carichi'],
      ['Plastici e rendering', 'Mostrare al cliente come verrà il progetto finito']
    ],
    quiz: [
      ['Il rilievo topografico serve a…', ['Misurare e rappresentare terreno ed edifici esistenti', 'Scegliere i colori delle pareti', 'Piantare gli alberi', 'Vendere l’immobile'], 0],
      ['Una scala 1:100 su un disegno significa…', ['1 centimetro sul disegno vale 1 metro reale', 'Il disegno è 100 volte più grande', 'Servono 100 copie', 'Il progetto è al 100% finito'], 0],
      ['L’ingegnere strutturale calcola…', ['Carichi e resistenze di travi, pilastri e fondazioni', 'I colori degli interni', 'Il prezzo degli affitti', 'Le piastrelle del bagno'], 0],
      ['Prima di costruire serve…', ['Progetto approvato e permessi previsti dalla legge', 'Solo l’accordo col vicino', 'Una foto del terreno', 'Niente, si inizia'], 0],
      ['Il geometra si occupa spesso di…', ['Rilievi, pratiche catastali e cantieri', 'Solo di arredamento', 'Solo di giardini', 'Analisi del sangue'], 0]
    ],
    safety: [
      ['In cantiere anche i tecnici portano casco e scarpe di sicurezza.', true],
      ['Un calcolo strutturale «a occhio» è accettabile per fare prima.', false],
      ['Le misure in quota si prendono con protezioni e strumenti sicuri.', true],
      ['Se un rilievo non torna, si correggono i numeri a piacere.', false],
      ['La sicurezza di un progetto viene prima di tempi e costi.', true],
      ['I disegni vecchi si possono riusare senza verificare nulla sul posto.', false]
    ],
    jobs: [
      ['Dal rilievo al progetto di una casa', ['Fai il sopralluogo e il rilievo dell’area', 'Disegna lo stato di fatto', 'Progetta la soluzione col cliente', 'Prepara disegni tecnici e pratiche', 'Segui il cantiere fino alla consegna']]
    ] },
  { id: 'finiture', label: 'Finiture per la casa', icon: '🪟', color: '#0369a1',
    occupations: ['Serramentista', 'Imbianchino', 'Piastrellista'],
    tools: [
      ['Tagliapiastrelle', 'Tagliare le piastrelle a misura durante la posa'],
      ['Spatola dentata', 'Stendere la colla per piastrelle in modo uniforme'],
      ['Rullo e pennelli', 'Dipingere pareti e soffitti in modo uniforme'],
      ['Profilati e guarnizioni', 'Montare finestre e porte che chiudono bene'],
      ['Silicone e pistola', 'Sigillare giunti di finestre, bagni e cucine'],
      ['Carta vetrata e stucco', 'Preparare e lisciare le pareti prima della pittura']
    ],
    quiz: [
      ['Prima di posare le piastrelle, il fondo deve essere…', ['Pulito, piano e asciutto', 'Bagnato e polveroso', 'Già dipinto', 'Irregolare, tanto copre la colla'], 0],
      ['Le fughe tra piastrelle servono a…', ['Assorbire piccoli movimenti e rifinire la posa', 'Nascondere gli errori', 'Far entrare l’acqua', 'Solo decorazione'], 0],
      ['Una finestra che isola bene riduce…', ['Dispersioni di caldo e freddo e rumori', 'La luce soltanto', 'Il valore della casa', 'Le tasse'], 0],
      ['Prima di imbiancare si stuccano e carteggiano le pareti per…', ['Avere una superficie liscia e uniforme', 'Usare più pittura', 'Nascondere la muffa sotto', 'Fare prima'], 0],
      ['La muffa su una parete va…', ['Trattata alla causa (umidità) e rimossa con prodotti adatti', 'Coperta con una mano di pittura', 'Ignorata', 'Asciugata col phon e dimenticata'], 0]
    ],
    safety: [
      ['Polveri di taglio e carteggiatura: mascherina e occhiali proteggono.', true],
      ['Le scale e i trabattelli si usano anche se traballano un po’.', false],
      ['Solventi e vernici si tengono lontani da fiamme e in locali ventilati.', true],
      ['I frammenti di piastrella si raccolgono a mani nude.', false],
      ['Prima di forare una parete si verifica dove passano tubi e cavi.', true],
      ['Il silicone si può applicare con le dita intinte nel detersivo dei piatti del cliente senza chiedere.', false]
    ],
    jobs: [
      ['Posare il pavimento di un bagno', ['Prepara il fondo: pulito, piano e asciutto', 'Imposta la partenza e le linee di posa', 'Stendi la colla e posa le piastrelle con i distanziatori', 'Taglia i pezzi di bordo a misura', 'Stuccale fughe e sigilla gli angoli col silicone']]
    ] },
  // ---------------------------------------------------------- Altri lavori e nuove professioni
  { id: 'digitale', label: 'Digitale e nuovi media', icon: '📱', color: '#4f46e5',
    occupations: ['Data analyst', 'Specialista intelligenza artificiale', 'Cybersecurity specialist', 'Community manager', 'E-commerce manager', 'Influencer', 'Streamer', 'Podcaster'],
    tools: [
      ['Fogli di calcolo e dashboard', 'Analizzare i dati e mostrarli in grafici chiari'],
      ['Pannello di sicurezza informatica', 'Controllare accessi e minacce ai sistemi'],
      ['Piattaforma e-commerce', 'Gestire prodotti, ordini e spedizioni del negozio online'],
      ['Microfono e software di registrazione', 'Registrare podcast e dirette con audio pulito'],
      ['Calendario editoriale', 'Pianificare i contenuti da pubblicare sui social'],
      ['Telecamera e luci da studio', 'Girare video e dirette con buona qualità']
    ],
    quiz: [
      ['I dati personali degli utenti vanno trattati…', ['Secondo la privacy: solo per gli scopi dichiarati', 'Vendendoli a chi offre di più', 'Pubblicandoli per trasparenza', 'Senza regole online'], 0],
      ['Un attacco di phishing cerca di…', ['Rubare credenziali con messaggi falsi che sembrano veri', 'Migliorare la sicurezza', 'Velocizzare il computer', 'Aggiornare i programmi'], 0],
      ['Un negozio online chiaro deve mostrare…', ['Prezzi totali, spedizione e diritto di recesso', 'Solo il prezzo senza spese', 'Prezzi diversi alla cassa', 'Niente informazioni'], 0],
      ['L’intelligenza artificiale può sbagliare: per questo…', ['I suoi risultati vanno controllati, specie su cose importanti', 'Ha sempre ragione', 'Non va mai usata', 'Sostituisce ogni verifica'], 0],
      ['Una community sana si costruisce con…', ['Regole chiare, moderazione e rispetto tra le persone', 'Insulti liberi per fare traffico', 'Solo contenuti sponsorizzati', 'Bloccando chiunque chieda'], 0]
    ],
    safety: [
      ['Password diverse per ogni servizio e verifica in due passaggi dove possibile.', true],
      ['Le credenziali dei clienti si possono condividere nel gruppo di lavoro in chat.', false],
      ['Pause e postura corretta: anche chi lavora sullo schermo deve curare schiena e occhi.', true],
      ['Un contenuto che umilia una persona si può pubblicare se porta visualizzazioni.', false],
      ['Prima di pubblicare foto di altri serve il loro consenso.', true],
      ['Gli aggiornamenti di sicurezza si rimandano sempre: tanto il sistema funziona.', false]
    ],
    jobs: [
      ['Lanciare un prodotto in un negozio online', ['Prepara foto, descrizione e prezzo del prodotto', 'Carica il prodotto sulla piattaforma', 'Imposta spedizioni e pagamenti', 'Promuovi il lancio sui canali del negozio', 'Controlla ordini e recensioni e rispondi ai clienti']]
    ] },
  { id: 'professioni', label: 'Professioni e consulenza', icon: '⚖️', color: '#713f12',
    occupations: ['Imprenditore', 'Libero professionista', 'Consulente finanziario', 'Avvocato', 'Commercialista'],
    tools: [
      ['Codici e testi di legge', 'Trovare le norme giuste per ogni caso'],
      ['Bilancio e libri contabili', 'Tenere in ordine conti, tasse e scadenze'],
      ['Agenda e fascicoli', 'Organizzare pratiche, udienze e appuntamenti'],
      ['Fogli di calcolo finanziari', 'Confrontare costi, ricavi e piani di risparmio'],
      ['Firma digitale', 'Firmare documenti ufficiali a distanza in modo valido'],
      ['Registro delle imprese', 'Verificare dati e situazione delle aziende']
    ],
    quiz: [
      ['La partita IVA serve a…', ['Identificare fiscalmente chi svolge un’attività', 'Pagare meno in generale', 'Evitare ogni controllo', 'Solo alle grandi aziende'], 0],
      ['Un avvocato è tenuto al segreto professionale…', ['Sempre, sulle informazioni dei clienti', 'Solo se il cliente lo chiede', 'Solo in tribunale', 'Mai'], 0],
      ['Il bilancio di un’azienda mostra…', ['Costi, ricavi e situazione economica', 'Solo i guadagni', 'Le ferie dei dipendenti', 'I prezzi dei concorrenti'], 0],
      ['Un consulente finanziario serio prima di consigliare chiede…', ['Obiettivi, situazione e rischi che la persona può sostenere', 'Solo quanti soldi ha', 'Di fidarsi e basta', 'Di decidere in un minuto'], 0],
      ['Una scadenza fiscale dimenticata può comportare…', ['Sanzioni e interessi da pagare', 'Nessuna conseguenza', 'Un premio', 'La chiusura automatica dell’azienda sempre'], 0]
    ],
    safety: [
      ['Documenti e dati dei clienti si conservano protetti e riservati.', true],
      ['Un consiglio «sicuro» per guadagnare in fretta è sempre affidabile.', false],
      ['Le scadenze si tengono sotto controllo con agenda e promemoria.', true],
      ['Per un cliente si può firmare al posto suo se si ha fretta.', false],
      ['Conflitti di interesse e dubbi si dichiarano con trasparenza.', true],
      ['Le password degli home banking dei clienti si possono conservare in ufficio.', false]
    ],
    jobs: [
      ['Aprire una nuova attività', ['Studia l’idea e fai i conti di costi e ricavi', 'Scegli la forma giuridica col commercialista', 'Apri partita IVA e posizioni fiscali', 'Organizza sede, strumenti e fornitori', 'Avvia l’attività e tieni i conti sotto controllo']]
    ] },
  { id: 'cura-casa', label: 'Casa, cura e benessere', icon: '🏠', color: '#be123c',
    occupations: ['Studente lavoratore', 'Casalinga o casalingo', 'Pensionato attivo', 'Volontario', 'Caregiver familiare', 'Personal trainer', 'Coach'],
    tools: [
      ['Agenda e promemoria', 'Organizzare giornate tra studio, lavoro e famiglia'],
      ['Elettrodomestici di casa', 'Gestire pulizie, bucato e cucina di ogni giorno'],
      ['Kit di primo soccorso domestico', 'Intervenire su piccoli tagli e incidenti in casa'],
      ['Tappetino e pesi leggeri', 'Allenare le persone in modo sicuro e graduale'],
      ['Bilancio familiare', 'Tenere sotto controllo entrate e spese della casa'],
      ['Ascolto e pazienza', 'Stare vicino a chi si assiste, ogni giorno']
    ],
    quiz: [
      ['Un caregiver che assiste un familiare deve anche…', ['Prendersi pause e chiedere aiuto: chi aiuta deve reggere nel tempo', 'Fare tutto da solo sempre', 'Saltare i propri controlli medici', 'Non dormire mai'], 0],
      ['Il personal trainer prima di allenare una persona valuta…', ['Salute, obiettivi e livello di partenza', 'Solo il peso', 'Solo l’età', 'Niente, si parte forte'], 0],
      ['I prodotti per la pulizia della casa…', ['Non si mescolano mai tra loro (candeggina e acidi sono pericolosissimi)', 'Si possono provare a caso', 'Più se ne mescolano, meglio puliscono', 'Si travasano in bottiglie senza etichetta'], 0],
      ['Il volontariato funziona bene quando…', ['È organizzato, affidabile e rispettoso delle persone aiutate', 'Ognuno fa come vuole', 'Si improvvisa tutto', 'Si pubblicano foto di chi si aiuta senza consenso'], 0],
      ['Studiare e lavorare insieme richiede…', ['Organizzazione e priorità chiare', 'Di non dormire', 'Di saltare le lezioni', 'Solo fortuna'], 0]
    ],
    safety: [
      ['Candeggina e altri prodotti non si mescolano: possono liberare gas velenosi.', true],
      ['Le medicine di casa si possono condividere tra familiari se il sintomo è simile.', false],
      ['Scale e sgabelli per le pulizie alte si usano solo se stabili.', true],
      ['Un anziano che cade si rialza tirandolo per un braccio, in fretta.', false],
      ['Chi assiste deve curare anche la propria salute e il proprio riposo.', true],
      ['Gli esercizi fisici si possono copiare dai video senza valutare la persona.', false]
    ],
    jobs: [
      ['Organizzare la giornata di assistenza a un familiare', ['Prepara farmaci e agenda delle visite del giorno', 'Aiuta nelle attività del mattino e nella colazione', 'Accompagna a visite o commissioni', 'Prepara i pasti secondo le indicazioni mediche', 'Segna come è andata la giornata e cosa serve domani']]
    ] }
];

// Famiglia di ripiego per mestieri non ancora mappati (la copertura
// dei 204 mestieri ufficiali è totale e verificata dai test: il
// ripiego serve solo se in futuro si aggiunge un mestiere nuovo).
const FALLBACK_FAMILY = TRADE_GAME_FAMILIES.find(f => f.id === 'artigiano');

const familyByOccupation = new Map();
for (const family of TRADE_GAME_FAMILIES) {
  for (const occupation of family.occupations) {
    familyByOccupation.set(normalizeName(occupation), family);
  }
}

// La famiglia di contenuti di un mestiere (nome dall'elenco
// ufficiale): corrispondenza esatta sul nome normalizzato.
export function tradeGameFamily(occupationName) {
  return familyByOccupation.get(normalizeName(occupationName)) || FALLBACK_FAMILY;
}

// Costruisce le banche dei 4 giochi per-mestiere nel formato dei
// motori di src/novita.js:
// - attrezzoBank: createChoiceGame — «a cosa serve» → attrezzo giusto
//   tra 4 (l'attrezzo giusto + 3 distrattori della stessa famiglia);
// - quizBank: createChoiceGame — domande del mestiere;
// - sicurezzaBank: createTrueFalseGame — frasi del mestiere;
// - fasiEntry: createOrderGame — un lavoro del mestiere, 5 fasi.
export function tradeGameProfile(occupationName, rng = Math.random) {
  const family = tradeGameFamily(occupationName);
  const tools = family.tools.map(([tool, use]) => ({ tool, use }));
  const attrezzoBank = tools.map(entry => {
    const distractors = shuffleWith(rng, tools.filter(t => t.tool !== entry.tool)).slice(0, 3).map(t => t.tool);
    return { task: entry.use, answer: entry.tool, options: shuffleWith(rng, [entry.tool, ...distractors]) };
  });
  const quizBank = family.quiz.map(([question, options, answerIndex]) => ({ question, options: [...options], answerIndex }));
  const sicurezzaBank = family.safety.map(([statement, truth]) => ({ statement, truth }));
  const job = family.jobs[Math.floor(rng() * family.jobs.length)];
  return {
    occupation: String(occupationName ?? ''),
    family,
    attrezzoBank,
    quizBank,
    sicurezzaBank,
    fasiEntry: { job: job[0], phases: [...job[1]] }
  };
}

// Quanti mestieri coprono le famiglie (per la schermata e i test).
export function tradeGameCoverage() {
  return {
    families: TRADE_GAME_FAMILIES.length,
    occupations: familyByOccupation.size,
    gamesPerTrade: 4
  };
}

