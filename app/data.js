export const OCCUPATION_CATEGORIES = {
  'Industria e artigianato': ['Magazziniere','Metalmeccanico','Saldatore','Meccanico','Elettricista','Idraulico','Carpentiere','Muratore','Falegname','Tornitore','Fresatore','Operaio di produzione','Tecnico di manutenzione','Carrellista','Magazziniere farmaceutico','Addetto logistica','Imballatore','Controllo qualità','Artigiano','Ceramista','Fabbro','Tappezziere','Vetraio','Orafo'],
  'Trasporti e mare': ['Camionista','Autista','Tassista','Marinaio','Capitano di nave','Ufficiale di bordo','Pescatore','Pilota','Assistente di volo','Macchinista ferroviario','Conduttore autobus','Corriere','Fattorino','Operatore portuale','Gruista','Pilota di droni','Meccanico navale','Addetto aeroportuale','Controllore del traffico aereo','Magazziniere portuale'],
  'Salute e cura': ['Dottore','Dentista','Infermiere','Ostetrica','Fisioterapista','Farmacista','Veterinario','Psicologo','Operatore sociosanitario','Tecnico di laboratorio','Radiologo','Paramedico','Badante','Educatore','Assistente sociale','Nutrizionista','Optometrista','Logopedista','Chirurgo','Anestesista'],
  'Cibo e ospitalità': ['Cuoco','Pizzaiolo','Panettiere','Pasticciere','Barista','Cameriere','Sommelier','Macellaio','Pescivendolo','Gelataio','Barman','Receptionist','Guida turistica','Albergatore','Addetto alle pulizie','Sommelier dell’olio','Casaro','Birraio','Torrefattore','Street food vendor'],
  'Terra e natura': ['Contadino','Agricoltore','Allevatore','Pastore','Giardiniere','Forestale','Viticoltore','Olivicoltore','Apicoltore','Pescatore artigianale','Guardiaparco','Agronomo','Vivaista','Potatore','Trattorista','Raccoglitore','Mugnaio','Selvicoltore','Orticoltore','Addetto serre'],
  'Commercio e servizi': ['Benzinaio','Commesso','Commerciante','Parrucchiere','Barbiere','Estetista','Sarto','Calzolaio','Fiorista','Libraio','Edicolante','Cassiere','Magazziniere retail','Agente immobiliare','Assicuratore','Consulente','Addetto call center','Tecnico informatico','Programmatore','Designer'],
  'Sicurezza e istituzioni': ['Militare','Poliziotto','Carabiniere','Vigile del fuoco','Guardia giurata','Soccorritore','Operatore protezione civile','Doganiere','Agente penitenziario','Ispettore del lavoro','Maestro','Professore','Ricercatore','Bibliotecario','Archivista','Traduttore','Interprete','Giornalista','Fotografo','Videomaker'],
  'Arte, sport e cultura': ['Musicista','Cantante','Attore','Ballerino','Pittore','Scultore','Scrittore','Poeta','Regista','Animatore','Allenatore','Atleta','Arbitro','Istruttore di nuoto','Guida alpina','Artista di strada','Tatuatore','Illustratore','Grafico','Content creator'],
  'Casa, energia e ambiente': ['Installatore fotovoltaico','Tecnico caldaie','Frigorista','Spazzacamino','Operatore ecologico','Addetto riciclo','Tecnico eolico','Geometra','Architetto','Ingegnere civile','Ingegnere meccanico','Ingegnere elettrico','Chimico','Biologo','Meteorologo','Operatore depurazione','Manutentore ascensori','Serramentista','Imbianchino','Piastrellista'],
  'Altri lavori e nuove professioni': ['Imprenditore','Libero professionista','Studente lavoratore','Casalinga o casalingo','Pensionato attivo','Volontario','Caregiver familiare','Data analyst','Specialista intelligenza artificiale','Cybersecurity specialist','Community manager','E-commerce manager','Influencer','Streamer','Podcaster','Personal trainer','Coach','Consulente finanziario','Avvocato','Commercialista']
};

export const OCCUPATIONS = Object.entries(OCCUPATION_CATEGORIES).flatMap(([category, names]) =>
  names.map(name => ({ name, category }))
);

export const EXAMPLE_PROFILES = [
  {id:'ex-salvatore',name:'Salvatore',occupation:'Metalmeccanico',countryCode:'IT',country:'Italia',city:'Catania',scene:'Officina',emotion:'Orgoglio',story:'Un pezzo finito bene e mani stanche ma contente.',reactions:128,complimenti:76,simulated:true},
  {id:'ex-marco',name:'Marco',occupation:'Benzinaio',countryCode:'IT',country:'Italia',city:'Roma',scene:'Distributore',emotion:'Energia',story:'Il primo caffè dei clienti e la giornata che parte.',reactions:96,complimenti:57,simulated:true},
  {id:'ex-giulia',name:'Giulia',occupation:'Infermiere',countryCode:'IT',country:'Italia',city:'Livorno',scene:'Ospedale',emotion:'Cura',story:'Un sorriso prima del turno di notte.',reactions:184,complimenti:110,simulated:true},
  {id:'ex-yuki',name:'Yuki',occupation:'Cuoco',countryCode:'JP',country:'Giappone',city:'Osaka',scene:'Cucina',emotion:'Precisione',story:'Il rumore del coltello e il profumo del brodo.',reactions:231,complimenti:138,simulated:true},
  {id:'ex-diego',name:'Diego',occupation:'Magazziniere',countryCode:'AR',country:'Argentina',city:'Buenos Aires',scene:'Magazzino',emotion:'Squadra',story:'Ultimo pallet sistemato insieme ai colleghi.',reactions:143,complimenti:85,simulated:true},
  {id:'ex-fatima',name:'Fatima',occupation:'Ceramista',countryCode:'MA',country:'Marocco',city:'Marrakech',scene:'Laboratorio',emotion:'Calma',story:'La creta prende forma piano, come le giornate buone.',reactions:176,complimenti:105,simulated:true},
  {id:'ex-raj',name:'Raj',occupation:'Benzinaio',countryCode:'IN',country:'India',city:'Jaipur',scene:'Distributore',emotion:'Movimento',story:'Moto, colori e saluti veloci all’alba.',reactions:119,complimenti:71,simulated:true},
  {id:'ex-liwei',name:'Li Wei',occupation:'Tecnico di manutenzione',countryCode:'CN',country:'Cina',city:'Shenzhen',scene:'Fabbrica',emotion:'Concentrazione',story:'Una macchina ripartita dopo un controllo paziente.',reactions:154,complimenti:92,simulated:true},
  {id:'ex-emma',name:'Emma',occupation:'Capitano di nave',countryCode:'US',country:'Stati Uniti',city:'Seattle',scene:'Nave',emotion:'Libertà',story:'Il porto si allontana e comincia il turno in mare.',reactions:267,complimenti:160,simulated:true},
  {id:'ex-ana',name:'Ana',occupation:'Contadino',countryCode:'BR',country:'Brasile',city:'Minas Gerais',scene:'Campagna',emotion:'Radici',story:'La terra dopo la pioggia ha un odore speciale.',reactions:201,complimenti:120,simulated:true},
  {id:'ex-omar',name:'Omar',occupation:'Tassista',countryCode:'EG',country:'Egitto',city:'Il Cairo',scene:'Taxi',emotion:'Storie',story:'Ogni passeggero lascia una piccola storia.',reactions:112,complimenti:67,simulated:true},
  {id:'ex-nia',name:'Nia',occupation:'Dentista',countryCode:'KE',country:'Kenya',city:'Nairobi',scene:'Studio medico',emotion:'Fiducia',story:'Un bambino che smette di avere paura.',reactions:165,complimenti:99,simulated:true},
  {id:'ex-lars',name:'Lars',occupation:'Marinaio',countryCode:'NO',country:'Norvegia',city:'Bergen',scene:'Nave',emotion:'Vento',story:'Corde fredde, mare calmo e caffè caldo.',reactions:138,complimenti:82,simulated:true},
  {id:'ex-priya',name:'Priya',occupation:'Programmatore',countryCode:'IN',country:'India',city:'Bengaluru',scene:'Ufficio',emotion:'Idea',story:'Un errore risolto dopo ore di tentativi.',reactions:149,complimenti:89,simulated:true},
  {id:'ex-john',name:'John',occupation:'Camionista',countryCode:'US',country:'Stati Uniti',city:'Denver',scene:'Strada',emotion:'Viaggio',story:'Tramonto sulla statale e radio accesa.',reactions:188,complimenti:112,simulated:true},
  {id:'ex-amina',name:'Amina',occupation:'Militare',countryCode:'SN',country:'Senegal',city:'Dakar',scene:'Divisa',emotion:'Disciplina',story:'Allenamento all’alba con la squadra.',reactions:121,complimenti:72,simulated:true},
  {id:'ex-luca',name:'Luca',occupation:'Dottore',countryCode:'IT',country:'Italia',city:'Siracusa',scene:'Ospedale',emotion:'Responsabilità',story:'Ascoltare bene è la prima cura.',reactions:172,complimenti:103,simulated:true},
  {id:'ex-maria',name:'Maria',occupation:'Autista',countryCode:'ES',country:'Spagna',city:'Valencia',scene:'Strada',emotion:'Pazienza',story:'La città si sveglia dal parabrezza.',reactions:104,complimenti:62,simulated:true}
];

export const SAFETY_RULES = [
  'Niente dati aziendali, clienti, documenti, targhe o schermi con informazioni riservate.',
  'Niente volti di colleghi, clienti o minori senza consenso valido.',
  'Niente riprese in azienda, ospedale, nave, caserma o luoghi sensibili senza permesso.',
  'Niente contenuti pericolosi, violenti, discriminatori, sessuali o illegali.',
  'Non mostrare indirizzo di casa, posizione in tempo reale o documenti personali.'
];

// Barzellette brevi e pulite dei mestieri, per la funzione «La Pausa»
// della sezione Novità: si leggono in due minuti di respiro a turno.
export const TRADE_JOKES = [
  'Perché il magazziniere non perde mai la calma? Perché sa sempre dove mettere le cose… e le persone.',
  'Il saldatore a fine turno: «Oggi ho unito più io che il prete del paese».',
  'Perché il cuoco porta sempre un orologio? Per sapere quando la pasta è al dente, non al braccio.',
  'Il muratore guarda la luna e dice: «Bel lavoro, ma manca la malta».',
  'Perché l’elettricista è sempre positivo? Perché anche quando è negativo, fa contatto.',
  'Il camionista al casello: «La mia casa ha le ruote, ma il cuore è fermo in famiglia».',
  'Perché il falegname non racconta segreti? Perché il legno ha sempre le orecchie… e i nodi.',
  'L’idraulico arriva e il tubo smette di perdere: si era solo vergognato.',
  'Perché il meccanico dorme sotto l’auto? Per svegliarsi già al lavoro.',
  'Il pescatore torna a mani vuote: «Il pesce grosso? L’ho lasciato per domani, così torno».',
  'Perché il giardiniere è un ottimista? Perché vede sempre il bicchiere mezzo pieno… di terra buona.',
  'Il turno di notte chiede al giorno: «Tu vedi il sole, io vedo le stelle: pari e patta».'
];

// 249 Paesi e territori ISO 3166-1 alpha-2, nomi italiani.
export const COUNTRIES = [
  {
    "code": "AF",
    "name": "Afghanistan"
  },
  {
    "code": "AL",
    "name": "Albania"
  },
  {
    "code": "DZ",
    "name": "Algeria"
  },
  {
    "code": "AD",
    "name": "Andorra"
  },
  {
    "code": "AO",
    "name": "Angola"
  },
  {
    "code": "AI",
    "name": "Anguilla"
  },
  {
    "code": "AQ",
    "name": "Antartide"
  },
  {
    "code": "AG",
    "name": "Antigua e Barbuda"
  },
  {
    "code": "SA",
    "name": "Arabia Saudita"
  },
  {
    "code": "AR",
    "name": "Argentina"
  },
  {
    "code": "AM",
    "name": "Armenia"
  },
  {
    "code": "AW",
    "name": "Aruba"
  },
  {
    "code": "AU",
    "name": "Australia"
  },
  {
    "code": "AT",
    "name": "Austria"
  },
  {
    "code": "AZ",
    "name": "Azerbaigian"
  },
  {
    "code": "BS",
    "name": "Bahamas"
  },
  {
    "code": "BH",
    "name": "Bahrein"
  },
  {
    "code": "BD",
    "name": "Bangladesh"
  },
  {
    "code": "BB",
    "name": "Barbados"
  },
  {
    "code": "BE",
    "name": "Belgio"
  },
  {
    "code": "BZ",
    "name": "Belize"
  },
  {
    "code": "BJ",
    "name": "Benin"
  },
  {
    "code": "BM",
    "name": "Bermuda"
  },
  {
    "code": "BT",
    "name": "Bhutan"
  },
  {
    "code": "BY",
    "name": "Bielorussia"
  },
  {
    "code": "BO",
    "name": "Bolivia"
  },
  {
    "code": "BA",
    "name": "Bosnia ed Erzegovina"
  },
  {
    "code": "BW",
    "name": "Botswana"
  },
  {
    "code": "BR",
    "name": "Brasile"
  },
  {
    "code": "BN",
    "name": "Brunei"
  },
  {
    "code": "BG",
    "name": "Bulgaria"
  },
  {
    "code": "BF",
    "name": "Burkina Faso"
  },
  {
    "code": "BI",
    "name": "Burundi"
  },
  {
    "code": "KH",
    "name": "Cambogia"
  },
  {
    "code": "CM",
    "name": "Camerun"
  },
  {
    "code": "CA",
    "name": "Canada"
  },
  {
    "code": "CV",
    "name": "Capo Verde"
  },
  {
    "code": "BQ",
    "name": "Caraibi Olandesi"
  },
  {
    "code": "CZ",
    "name": "Cechia"
  },
  {
    "code": "TD",
    "name": "Ciad"
  },
  {
    "code": "CL",
    "name": "Cile"
  },
  {
    "code": "CN",
    "name": "Cina"
  },
  {
    "code": "CY",
    "name": "Cipro"
  },
  {
    "code": "VA",
    "name": "Città del Vaticano"
  },
  {
    "code": "CO",
    "name": "Colombia"
  },
  {
    "code": "KM",
    "name": "Comore"
  },
  {
    "code": "CD",
    "name": "Congo - Kinshasa"
  },
  {
    "code": "CG",
    "name": "Congo-Brazzaville"
  },
  {
    "code": "KP",
    "name": "Corea del Nord"
  },
  {
    "code": "KR",
    "name": "Corea del Sud"
  },
  {
    "code": "CI",
    "name": "Costa d’Avorio"
  },
  {
    "code": "CR",
    "name": "Costa Rica"
  },
  {
    "code": "HR",
    "name": "Croazia"
  },
  {
    "code": "CU",
    "name": "Cuba"
  },
  {
    "code": "CW",
    "name": "Curaçao"
  },
  {
    "code": "DK",
    "name": "Danimarca"
  },
  {
    "code": "DM",
    "name": "Dominica"
  },
  {
    "code": "EC",
    "name": "Ecuador"
  },
  {
    "code": "EG",
    "name": "Egitto"
  },
  {
    "code": "SV",
    "name": "El Salvador"
  },
  {
    "code": "AE",
    "name": "Emirati Arabi Uniti"
  },
  {
    "code": "ER",
    "name": "Eritrea"
  },
  {
    "code": "EE",
    "name": "Estonia"
  },
  {
    "code": "SZ",
    "name": "Eswatini"
  },
  {
    "code": "ET",
    "name": "Etiopia"
  },
  {
    "code": "FJ",
    "name": "Figi"
  },
  {
    "code": "PH",
    "name": "Filippine"
  },
  {
    "code": "FI",
    "name": "Finlandia"
  },
  {
    "code": "FR",
    "name": "Francia"
  },
  {
    "code": "GA",
    "name": "Gabon"
  },
  {
    "code": "GM",
    "name": "Gambia"
  },
  {
    "code": "GE",
    "name": "Georgia"
  },
  {
    "code": "GS",
    "name": "Georgia del Sud e Sandwich Australi"
  },
  {
    "code": "DE",
    "name": "Germania"
  },
  {
    "code": "GH",
    "name": "Ghana"
  },
  {
    "code": "JM",
    "name": "Giamaica"
  },
  {
    "code": "JP",
    "name": "Giappone"
  },
  {
    "code": "GI",
    "name": "Gibilterra"
  },
  {
    "code": "DJ",
    "name": "Gibuti"
  },
  {
    "code": "JO",
    "name": "Giordania"
  },
  {
    "code": "GR",
    "name": "Grecia"
  },
  {
    "code": "GD",
    "name": "Grenada"
  },
  {
    "code": "GL",
    "name": "Groenlandia"
  },
  {
    "code": "GP",
    "name": "Guadalupa"
  },
  {
    "code": "GU",
    "name": "Guam"
  },
  {
    "code": "GT",
    "name": "Guatemala"
  },
  {
    "code": "GG",
    "name": "Guernsey"
  },
  {
    "code": "GN",
    "name": "Guinea"
  },
  {
    "code": "GQ",
    "name": "Guinea Equatoriale"
  },
  {
    "code": "GW",
    "name": "Guinea-Bissau"
  },
  {
    "code": "GY",
    "name": "Guyana"
  },
  {
    "code": "GF",
    "name": "Guyana Francese"
  },
  {
    "code": "HT",
    "name": "Haiti"
  },
  {
    "code": "HN",
    "name": "Honduras"
  },
  {
    "code": "IN",
    "name": "India"
  },
  {
    "code": "ID",
    "name": "Indonesia"
  },
  {
    "code": "IR",
    "name": "Iran"
  },
  {
    "code": "IQ",
    "name": "Iraq"
  },
  {
    "code": "IE",
    "name": "Irlanda"
  },
  {
    "code": "IS",
    "name": "Islanda"
  },
  {
    "code": "BV",
    "name": "Isola Bouvet"
  },
  {
    "code": "CX",
    "name": "Isola Christmas"
  },
  {
    "code": "IM",
    "name": "Isola di Man"
  },
  {
    "code": "NF",
    "name": "Isola Norfolk"
  },
  {
    "code": "AX",
    "name": "Isole Åland"
  },
  {
    "code": "KY",
    "name": "Isole Cayman"
  },
  {
    "code": "CC",
    "name": "Isole Cocos (Keeling)"
  },
  {
    "code": "CK",
    "name": "Isole Cook"
  },
  {
    "code": "FO",
    "name": "Isole Fær Øer"
  },
  {
    "code": "FK",
    "name": "Isole Falkland"
  },
  {
    "code": "HM",
    "name": "Isole Heard e McDonald"
  },
  {
    "code": "MP",
    "name": "Isole Marianne Settentrionali"
  },
  {
    "code": "MH",
    "name": "Isole Marshall"
  },
  {
    "code": "UM",
    "name": "Isole Minori Esterne degli Stati Uniti"
  },
  {
    "code": "PN",
    "name": "Isole Pitcairn"
  },
  {
    "code": "SB",
    "name": "Isole Salomone"
  },
  {
    "code": "TC",
    "name": "Isole Turks e Caicos"
  },
  {
    "code": "VI",
    "name": "Isole Vergini Americane"
  },
  {
    "code": "VG",
    "name": "Isole Vergini Britanniche"
  },
  {
    "code": "IL",
    "name": "Israele"
  },
  {
    "code": "IT",
    "name": "Italia"
  },
  {
    "code": "JE",
    "name": "Jersey"
  },
  {
    "code": "KZ",
    "name": "Kazakistan"
  },
  {
    "code": "KE",
    "name": "Kenya"
  },
  {
    "code": "KG",
    "name": "Kirghizistan"
  },
  {
    "code": "KI",
    "name": "Kiribati"
  },
  {
    "code": "KW",
    "name": "Kuwait"
  },
  {
    "code": "LA",
    "name": "Laos"
  },
  {
    "code": "LS",
    "name": "Lesotho"
  },
  {
    "code": "LV",
    "name": "Lettonia"
  },
  {
    "code": "LB",
    "name": "Libano"
  },
  {
    "code": "LR",
    "name": "Liberia"
  },
  {
    "code": "LY",
    "name": "Libia"
  },
  {
    "code": "LI",
    "name": "Liechtenstein"
  },
  {
    "code": "LT",
    "name": "Lituania"
  },
  {
    "code": "LU",
    "name": "Lussemburgo"
  },
  {
    "code": "MK",
    "name": "Macedonia del Nord"
  },
  {
    "code": "MG",
    "name": "Madagascar"
  },
  {
    "code": "MW",
    "name": "Malawi"
  },
  {
    "code": "MY",
    "name": "Malaysia"
  },
  {
    "code": "MV",
    "name": "Maldive"
  },
  {
    "code": "ML",
    "name": "Mali"
  },
  {
    "code": "MT",
    "name": "Malta"
  },
  {
    "code": "MA",
    "name": "Marocco"
  },
  {
    "code": "MQ",
    "name": "Martinica"
  },
  {
    "code": "MR",
    "name": "Mauritania"
  },
  {
    "code": "MU",
    "name": "Mauritius"
  },
  {
    "code": "YT",
    "name": "Mayotte"
  },
  {
    "code": "MX",
    "name": "Messico"
  },
  {
    "code": "FM",
    "name": "Micronesia"
  },
  {
    "code": "MD",
    "name": "Moldavia"
  },
  {
    "code": "MC",
    "name": "Monaco"
  },
  {
    "code": "MN",
    "name": "Mongolia"
  },
  {
    "code": "ME",
    "name": "Montenegro"
  },
  {
    "code": "MS",
    "name": "Montserrat"
  },
  {
    "code": "MZ",
    "name": "Mozambico"
  },
  {
    "code": "MM",
    "name": "Myanmar (Birmania)"
  },
  {
    "code": "NA",
    "name": "Namibia"
  },
  {
    "code": "NR",
    "name": "Nauru"
  },
  {
    "code": "NP",
    "name": "Nepal"
  },
  {
    "code": "NI",
    "name": "Nicaragua"
  },
  {
    "code": "NE",
    "name": "Niger"
  },
  {
    "code": "NG",
    "name": "Nigeria"
  },
  {
    "code": "NU",
    "name": "Niue"
  },
  {
    "code": "NO",
    "name": "Norvegia"
  },
  {
    "code": "NC",
    "name": "Nuova Caledonia"
  },
  {
    "code": "NZ",
    "name": "Nuova Zelanda"
  },
  {
    "code": "OM",
    "name": "Oman"
  },
  {
    "code": "NL",
    "name": "Paesi Bassi"
  },
  {
    "code": "PK",
    "name": "Pakistan"
  },
  {
    "code": "PW",
    "name": "Palau"
  },
  {
    "code": "PA",
    "name": "Panama"
  },
  {
    "code": "PG",
    "name": "Papua Nuova Guinea"
  },
  {
    "code": "PY",
    "name": "Paraguay"
  },
  {
    "code": "PE",
    "name": "Perù"
  },
  {
    "code": "PF",
    "name": "Polinesia Francese"
  },
  {
    "code": "PL",
    "name": "Polonia"
  },
  {
    "code": "PT",
    "name": "Portogallo"
  },
  {
    "code": "PR",
    "name": "Portorico"
  },
  {
    "code": "QA",
    "name": "Qatar"
  },
  {
    "code": "HK",
    "name": "RAS di Hong Kong"
  },
  {
    "code": "MO",
    "name": "RAS di Macao"
  },
  {
    "code": "GB",
    "name": "Regno Unito"
  },
  {
    "code": "CF",
    "name": "Repubblica Centrafricana"
  },
  {
    "code": "DO",
    "name": "Repubblica Dominicana"
  },
  {
    "code": "RE",
    "name": "Riunione"
  },
  {
    "code": "RO",
    "name": "Romania"
  },
  {
    "code": "RW",
    "name": "Ruanda"
  },
  {
    "code": "RU",
    "name": "Russia"
  },
  {
    "code": "EH",
    "name": "Sahara Occidentale"
  },
  {
    "code": "KN",
    "name": "Saint Kitts e Nevis"
  },
  {
    "code": "LC",
    "name": "Saint Lucia"
  },
  {
    "code": "MF",
    "name": "Saint Martin"
  },
  {
    "code": "VC",
    "name": "Saint Vincent e Grenadine"
  },
  {
    "code": "BL",
    "name": "Saint-Barthélemy"
  },
  {
    "code": "PM",
    "name": "Saint-Pierre e Miquelon"
  },
  {
    "code": "WS",
    "name": "Samoa"
  },
  {
    "code": "AS",
    "name": "Samoa Americane"
  },
  {
    "code": "SM",
    "name": "San Marino"
  },
  {
    "code": "SH",
    "name": "Sant’Elena"
  },
  {
    "code": "ST",
    "name": "São Tomé e Príncipe"
  },
  {
    "code": "SN",
    "name": "Senegal"
  },
  {
    "code": "RS",
    "name": "Serbia"
  },
  {
    "code": "SC",
    "name": "Seychelles"
  },
  {
    "code": "SL",
    "name": "Sierra Leone"
  },
  {
    "code": "SG",
    "name": "Singapore"
  },
  {
    "code": "SX",
    "name": "Sint Maarten"
  },
  {
    "code": "SY",
    "name": "Siria"
  },
  {
    "code": "SK",
    "name": "Slovacchia"
  },
  {
    "code": "SI",
    "name": "Slovenia"
  },
  {
    "code": "SO",
    "name": "Somalia"
  },
  {
    "code": "ES",
    "name": "Spagna"
  },
  {
    "code": "LK",
    "name": "Sri Lanka"
  },
  {
    "code": "US",
    "name": "Stati Uniti"
  },
  {
    "code": "SS",
    "name": "Sud Sudan"
  },
  {
    "code": "ZA",
    "name": "Sudafrica"
  },
  {
    "code": "SD",
    "name": "Sudan"
  },
  {
    "code": "SR",
    "name": "Suriname"
  },
  {
    "code": "SJ",
    "name": "Svalbard e Jan Mayen"
  },
  {
    "code": "SE",
    "name": "Svezia"
  },
  {
    "code": "CH",
    "name": "Svizzera"
  },
  {
    "code": "TJ",
    "name": "Tagikistan"
  },
  {
    "code": "TW",
    "name": "Taiwan"
  },
  {
    "code": "TZ",
    "name": "Tanzania"
  },
  {
    "code": "TF",
    "name": "Terre Australi Francesi"
  },
  {
    "code": "PS",
    "name": "Territori Palestinesi"
  },
  {
    "code": "IO",
    "name": "Territorio Britannico dell’Oceano Indiano"
  },
  {
    "code": "TH",
    "name": "Thailandia"
  },
  {
    "code": "TL",
    "name": "Timor Est"
  },
  {
    "code": "TG",
    "name": "Togo"
  },
  {
    "code": "TK",
    "name": "Tokelau"
  },
  {
    "code": "TO",
    "name": "Tonga"
  },
  {
    "code": "TT",
    "name": "Trinidad e Tobago"
  },
  {
    "code": "TN",
    "name": "Tunisia"
  },
  {
    "code": "TR",
    "name": "Turchia"
  },
  {
    "code": "TM",
    "name": "Turkmenistan"
  },
  {
    "code": "TV",
    "name": "Tuvalu"
  },
  {
    "code": "UA",
    "name": "Ucraina"
  },
  {
    "code": "UG",
    "name": "Uganda"
  },
  {
    "code": "HU",
    "name": "Ungheria"
  },
  {
    "code": "UY",
    "name": "Uruguay"
  },
  {
    "code": "UZ",
    "name": "Uzbekistan"
  },
  {
    "code": "VU",
    "name": "Vanuatu"
  },
  {
    "code": "VE",
    "name": "Venezuela"
  },
  {
    "code": "VN",
    "name": "Vietnam"
  },
  {
    "code": "WF",
    "name": "Wallis e Futuna"
  },
  {
    "code": "YE",
    "name": "Yemen"
  },
  {
    "code": "ZM",
    "name": "Zambia"
  },
  {
    "code": "ZW",
    "name": "Zimbabwe"
  }
];

// Vetrina della pagina iniziale (decisione di Ivan del 2026-12-28):
// SOLO gli spot brevi ufficiali già pubblicati (30–45 secondi), in
// streaming da YouTube — nessun file video dentro il pacchetto app.
// I video lunghi (presentazione «dalla A alla Z», discorso del CEO)
// NON stanno in Vetrina: restano sui canali ufficiali.
export const VETRINA_VIDEOS = [
  { title: 'Il countdown del lancio', youtubeId: 'fDvZDy_AOWM', seconds: 32 },
  { title: 'Le Novità in arrivo — gruppo 1', youtubeId: 'kITngmGeFcE', seconds: 40 },
  { title: 'Le Novità — gruppo 2', youtubeId: 'kqsvSxFY1NM', seconds: 40 },
  { title: 'Le Novità — gruppo 3', youtubeId: 'kKT-8Bp7Pi4', seconds: 42 },
  { title: 'Le Novità — gruppo 4', youtubeId: 'MM0xXULFWUg', seconds: 42 },
  { title: 'La Mappa dei Mestieri', youtubeId: 'IFfstdMdnf8', seconds: 44 },
  { title: 'Traduzione in Diretta', youtubeId: 'iItwcJUYx-I', seconds: 43 },
  { title: 'Traduttore di Cantiere', youtubeId: 'ddvsC6ZJODA', seconds: 40 },
  { title: 'La sveglia delle cinque', youtubeId: '5hXLqEISkrU', seconds: 39 }
];

// Vetrina DEFINITIVA (forma approvata da Ivan e Laura il
// 2026-12-28): il logo completo — mondo grande e mani sotto
// visibili — è sospeso al centro come un OLOGRAMMA, e un ANELLO
// ORBITALE a 360° gli gira attorno: i video piccolini degli spot
// ufficiali orbitano intorno al mondo, passano DAVANTI nella
// parte bassa dell'orbita e DIETRO nella parte alta (effetto
// anello da telegiornale), senza mai coprire le mani. Animazione
// in ciclo continuo di 12 secondi, senza audio, in cima alla
// home dopo l'accesso. Il file NON è nel pacchetto app: è sullo
// spazio video del progetto (Cloudinary) e arriva in streaming.
// Sorgente e generatore:
// ~/workspace/video-projects/vetrina-carrellata/vetrina-ologramma.mp4
// ~/workspace/video-projects/vetrina-carrellata/build_holo.py
export const VETRINA_CARRELLATA = {
  url: 'https://res.cloudinary.com/wdfsa7tx/video/upload/v1798453860/mani-nel-mondo/vetrina-ologramma.mp4',
  clips: 9,
  clipSeconds: 2.5,
  seconds: 12
};
