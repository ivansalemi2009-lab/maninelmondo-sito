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

// ------------------------------------------------------------------
// Mappa del mondo vera (funzione «Mappa dei Mestieri», sezione Novità).
// Grafica SVG stilizzata dei continenti, incorporata nel pacchetto:
// nessun servizio esterno, nessuna chiave, funziona offline anche
// nella WebView Android. I contorni sono poligoni semplificati in
// proiezione equirettangolare (viewBox 1000 x 500): la stessa
// proiezione posiziona i segnaposto dei lavoratori, da coordinate
// [longitudine, latitudine] di città e Paesi.
// ------------------------------------------------------------------
export const WORLD_MAP_VIEWBOX = '0 0 1000 500';
export const WORLD_MAP_LAND = [
  { name: 'nordAmerica', d: 'M33.3 69.4L55.6 88.9L77.8 88.9L97.2 83.3L111.1 55.6L138.9 55.6L166.7 52.8L194.4 61.1L222.2 61.1L244.4 66.7L261.1 72.2L272.2 83.3L277.8 88.9L288.9 83.3L300 88.9L316.7 105.6L333.3 119.4L322.2 127.8L305.6 133.3L297.2 138.9L291.7 150L280.6 158.3L275 172.2L277.8 180.6L269.4 172.2L258.3 169.4L244.4 169.4L233.3 172.2L230.6 180.6L230.6 194.4L241.7 205.6L252.8 211.1L263.9 219.4L275 227.8L283.3 227.8L275 213.9L263.9 211.1L255.6 208.3L250 197.2L236.1 183.3L219.4 186.1L205.6 188.9L194.4 186.1L186.1 172.2L177.8 163.9L163.9 155.6L158.3 138.9L155.6 122.2L141.7 105.6L122.2 88.9L94.4 83.3L61.1 88.9L44.4 83.3Z' },
  { name: 'groenlandia', d: 'M372.2 83.3L400 72.2L422.2 63.9L441.7 55.6L447.2 44.4L433.3 30.6L405.6 22.2L355.6 33.3L338.9 50L344.4 66.7L352.8 77.8Z' },
  { name: 'sudAmerica', d: 'M283.3 227.8L300 219.4L319.4 222.2L338.9 230.6L355.6 238.9L361.1 250L377.8 258.3L400 266.7L402.8 275L394.4 288.9L391.7 302.8L383.3 313.9L366.7 325L355.6 341.7L341.7 355.6L327.8 361.1L325 372.2L319.4 380.6L313.9 394.4L311.1 402.8L302.8 400L297.2 383.3L297.2 361.1L300 338.9L305.6 311.1L305.6 300L291.7 291.7L283.3 275L277.8 263.9L275 252.8L280.6 241.7L286.1 233.3Z' },
  { name: 'africa', d: 'M483.3 152.8L505.6 150L525 147.2L530.6 155.6L550 161.1L569.4 161.1L586.1 163.9L591.7 169.4L597.2 177.8L605.6 191.7L611.1 205.6L619.4 216.7L630.6 219.4L641.7 219.4L630.6 233.3L619.4 250L613.9 266.7L611.1 283.3L608.3 300L600 311.1L594.4 325L583.3 336.1L572.2 344.4L555.6 347.2L550 341.7L544.4 330.6L538.9 313.9L536.1 294.4L533.3 277.8L536.1 263.9L527.8 252.8L525 238.9L513.9 236.1L494.4 236.1L480.6 238.9L466.7 230.6L455.6 219.4L452.8 208.3L455.6 194.4L458.3 180.6L463.9 172.2L472.2 166.7L477.8 161.1Z' },
  { name: 'madagascar', d: 'M622.2 283.3L630.6 288.9L638.9 297.2L636.1 308.3L627.8 319.4L622.2 316.7L619.4 302.8L619.4 291.7Z' },
  { name: 'eurasia', d: 'M475 147.2L475 130.6L491.7 127.8L497.2 122.2L488.9 116.7L500 113.9L508.3 108.3L519.4 100L522.2 94.4L519.4 88.9L513.9 86.1L513.9 80.6L525 72.2L538.9 63.9L555.6 58.3L575 52.8L594.4 58.3L591.7 69.4L580.6 66.7L591.7 58.3L616.7 61.1L644.4 61.1L672.2 58.3L700 55.6L727.8 52.8L755.6 50L783.3 47.2L811.1 44.4L838.9 47.2L866.7 50L894.4 50L922.2 52.8L944.4 55.6L972.2 63.9L994.4 66.7L997.2 75L975 83.3L952.8 88.9L938.9 105.6L919.4 111.1L897.2 116.7L891.7 127.8L888.9 141.7L877.8 152.8L863.9 158.3L855.6 150L841.7 147.2L836.1 158.3L838.9 169.4L825 180.6L805.6 191.7L800 205.6L797.2 225L788.9 236.1L780.6 230.6L775 219.4L766.7 208.3L758.3 202.8L750 188.9L744.4 188.9L736.1 197.2L727.8 205.6L719.4 213.9L713.9 227.8L711.1 219.4L702.8 202.8L691.7 191.7L683.3 180.6L669.4 180.6L655.6 177.8L644.4 175L636.1 169.4L638.9 180.6L647.2 183.3L655.6 183.3L663.9 188.9L661.1 194.4L652.8 202.8L641.7 211.1L627.8 213.9L619.4 216.7L613.9 211.1L608.3 197.2L600 186.1L597.2 175L600 163.9L597.2 155.6L591.7 150L580.6 150L572.2 144.4L561.1 147.2L555.6 141.7L547.2 141.7L541.7 144.4L544.4 138.9L538.9 133.3L533.3 127.8L525 127.8L516.7 130.6L508.3 133.3L502.8 138.9L497.2 144.4L486.1 150L477.8 147.2Z' },
  { name: 'britannia', d: 'M486.1 111.1L494.4 108.3L500 105.6L497.2 97.2L491.7 91.7L486.1 88.9L483.3 94.4L488.9 102.8L486.1 108.3Z' },
  { name: 'giappone', d: 'M861.1 163.9L866.7 158.3L875 155.6L883.3 152.8L888.9 150L891.7 141.7L891.7 133.3L894.4 127.8L897.2 130.6L894.4 138.9L888.9 147.2L883.3 152.8L875 158.3L866.7 161.1Z' },
  { name: 'indonesiaSumatra', d: 'M763.9 236.1L775 244.4L783.3 252.8L791.7 261.1L794.4 266.7L786.1 263.9L775 252.8L766.7 241.7Z' },
  { name: 'indonesiaGiava', d: 'M794.4 266.7L805.6 266.7L816.7 269.4L816.7 275L802.8 272.2L794.4 269.4Z' },
  { name: 'indonesiaBorneo', d: 'M802.8 247.2L808.3 241.7L819.4 238.9L827.8 241.7L830.6 250L822.2 258.3L811.1 258.3L802.8 252.8Z' },
  { name: 'indonesiaNuovaGuinea', d: 'M863.9 252.8L875 255.6L888.9 258.3L902.8 263.9L913.9 272.2L916.7 277.8L905.6 275L891.7 269.4L877.8 266.7L866.7 261.1Z' },
  { name: 'filippine', d: 'M833.3 202.8L836.1 208.3L838.9 213.9L836.1 216.7L833.3 211.1Z' },
  { name: 'australia', d: 'M816.7 311.1L813.9 322.2L819.4 338.9L825 347.2L841.7 341.7L855.6 338.9L866.7 338.9L872.2 341.7L877.8 347.2L883.3 347.2L886.1 352.8L894.4 355.6L905.6 358.3L913.9 352.8L922.2 341.7L925 327.8L922.2 313.9L913.9 302.8L902.8 291.7L894.4 283.3L891.7 291.7L891.7 297.2L883.3 294.4L877.8 288.9L875 283.3L866.7 280.6L858.3 286.1L847.2 291.7L836.1 300L825 305.6Z' },
  { name: 'nuovaZelanda', d: 'M963.9 375L972.2 369.4L977.8 366.7L983.3 358.3L988.9 352.8L986.1 361.1L980.6 366.7L975 372.2L966.7 377.8Z' }
];

export const CITY_COORDS = {
 "Catania": [
  15.07,
  37.5
 ],
 "Roma": [
  12.5,
  41.9
 ],
 "Livorno": [
  10.31,
  43.55
 ],
 "Siracusa": [
  15.29,
  37.08
 ],
 "Osaka": [
  135.5,
  34.69
 ],
 "Buenos Aires": [
  -58.44,
  -34.6
 ],
 "Marrakech": [
  -7.99,
  31.63
 ],
 "Jaipur": [
  75.79,
  26.91
 ],
 "Shenzhen": [
  114.06,
  22.55
 ],
 "Seattle": [
  -122.33,
  47.61
 ],
 "Belo Horizonte": [
  -43.94,
  -19.92
 ],
 "Minas Gerais": [
  -43.94,
  -19.92
 ],
 "Il Cairo": [
  31.24,
  30.04
 ],
 "Nairobi": [
  36.82,
  -1.29
 ],
 "Bergen": [
  5.32,
  60.39
 ],
 "Bengaluru": [
  77.59,
  12.97
 ],
 "Denver": [
  -104.99,
  39.74
 ],
 "Dakar": [
  -17.45,
  14.72
 ],
 "Valencia": [
  -0.38,
  39.47
 ],
 "Milano": [
  9.19,
  45.46
 ],
 "Napoli": [
  14.27,
  40.85
 ],
 "Torino": [
  7.7,
  45.07
 ],
 "Palermo": [
  13.36,
  38.12
 ],
 "Bologna": [
  11.34,
  44.49
 ],
 "Parigi": [
  2.35,
  48.86
 ],
 "Londra": [
  -0.13,
  51.51
 ],
 "Berlino": [
  13.4,
  52.52
 ],
 "Madrid": [
  -3.7,
  40.42
 ],
 "Lisbona": [
  -9.14,
  38.72
 ],
 "New York": [
  -74.01,
  40.71
 ],
 "Chicago": [
  -87.63,
  41.88
 ],
 "Los Angeles": [
  -118.24,
  34.05
 ],
 "Toronto": [
  -79.38,
  43.65
 ],
 "Città del Messico": [
  -99.13,
  19.43
 ],
 "San Paolo": [
  -46.63,
  -23.55
 ],
 "Sydney": [
  151.21,
  -33.87
 ],
 "Auckland": [
  174.76,
  -36.85
 ],
 "Tokyo": [
  139.69,
  35.69
 ],
 "Pechino": [
  116.4,
  39.9
 ],
 "Mumbai": [
  72.88,
  19.08
 ],
 "Delhi": [
  77.21,
  28.61
 ],
 "Lagos": [
  3.39,
  6.45
 ],
 "Johannesburg": [
  28.05,
  -26.2
 ],
 "Algeri": [
  3.04,
  36.75
 ],
 "Tunisi": [
  10.17,
  36.8
 ],
 "Atene": [
  23.73,
  37.98
 ],
 "Istanbul": [
  28.98,
  41.01
 ],
 "Mosca": [
  37.62,
  55.76
 ],
 "Varsavia": [
  21.01,
  52.23
 ],
 "Vienna": [
  16.37,
  48.21
 ],
 "Amsterdam": [
  4.9,
  52.37
 ],
 "Bruxelles": [
  4.35,
  50.85
 ],
 "Zurigo": [
  8.54,
  47.37
 ],
 "Stoccolma": [
  18.07,
  59.33
 ],
 "Oslo": [
  10.75,
  59.91
 ],
 "Helsinki": [
  24.94,
  60.17
 ],
 "Dublino": [
  -6.26,
  53.35
 ],
 "Praga": [
  14.44,
  50.07
 ],
 "Budapest": [
  19.05,
  47.5
 ],
 "Bucarest": [
  26.1,
  44.43
 ],
 "Kiev": [
  30.52,
  50.45
 ],
 "Minsk": [
  27.56,
  53.9
 ],
 "Dubai": [
  55.27,
  25.2
 ],
 "Riad": [
  46.68,
  24.71
 ],
 "Teheran": [
  51.39,
  35.69
 ],
 "Baghdad": [
  44.37,
  33.31
 ],
 "Karachi": [
  67,
  24.86
 ],
 "Bangkok": [
  100.5,
  13.76
 ],
 "Giacarta": [
  106.85,
  -6.21
 ],
 "Manila": [
  120.98,
  14.6
 ],
 "Hanoi": [
  105.85,
  21.03
 ],
 "Seoul": [
  126.98,
  37.57
 ],
 "Singapore": [
  103.82,
  1.35
 ],
 "Kuala Lumpur": [
  101.69,
  3.14
 ]
};

export const COUNTRY_COORDS = {
 "IT": [
  12.5,
  42.5
 ],
 "FR": [
  2.5,
  46.5
 ],
 "ES": [
  -3.7,
  40.3
 ],
 "PT": [
  -8.2,
  39.6
 ],
 "DE": [
  10.4,
  51.1
 ],
 "GB": [
  -1.5,
  53
 ],
 "IE": [
  -8.2,
  53.4
 ],
 "NL": [
  5.3,
  52.2
 ],
 "BE": [
  4.5,
  50.5
 ],
 "CH": [
  8.2,
  46.8
 ],
 "AT": [
  14.1,
  47.6
 ],
 "PL": [
  19.1,
  52.1
 ],
 "CZ": [
  15.5,
  49.8
 ],
 "SK": [
  19.7,
  48.7
 ],
 "HU": [
  19.5,
  47.2
 ],
 "GR": [
  21.8,
  39.1
 ],
 "HR": [
  15.2,
  45.1
 ],
 "SI": [
  14.9,
  46.2
 ],
 "RO": [
  24.9,
  45.9
 ],
 "BG": [
  25.5,
  42.7
 ],
 "SE": [
  18.6,
  60.1
 ],
 "NO": [
  8.5,
  61
 ],
 "DK": [
  9.5,
  56.3
 ],
 "FI": [
  25.7,
  61.9
 ],
 "EE": [
  25,
  58.6
 ],
 "LV": [
  24.6,
  56.9
 ],
 "LT": [
  23.9,
  56
 ],
 "UA": [
  31.2,
  49
 ],
 "BY": [
  27.9,
  53.7
 ],
 "RU": [
  90,
  60
 ],
 "TR": [
  35.2,
  39
 ],
 "MA": [
  -7.1,
  31.8
 ],
 "DZ": [
  1.7,
  28
 ],
 "TN": [
  9.6,
  33.9
 ],
 "LY": [
  17.6,
  26.3
 ],
 "EG": [
  30.8,
  26.8
 ],
 "SN": [
  -14.4,
  14.4
 ],
 "NG": [
  8.7,
  9.6
 ],
 "KE": [
  37.9,
  0
 ],
 "ET": [
  40.5,
  9.1
 ],
 "ZA": [
  24.7,
  -29
 ],
 "AO": [
  17.9,
  -12.5
 ],
 "GH": [
  -1.2,
  7.9
 ],
 "CI": [
  -5.6,
  7.6
 ],
 "CM": [
  12.4,
  5.7
 ],
 "US": [
  -98.5,
  39.8
 ],
 "CA": [
  -106.3,
  56.1
 ],
 "MX": [
  -102.5,
  23.9
 ],
 "GT": [
  -90.4,
  15.5
 ],
 "CU": [
  -79.5,
  21.5
 ],
 "DO": [
  -70.2,
  18.7
 ],
 "CO": [
  -74.3,
  4.6
 ],
 "VE": [
  -66.6,
  7.1
 ],
 "PE": [
  -75,
  -9.2
 ],
 "BR": [
  -51.9,
  -14.2
 ],
 "AR": [
  -63.6,
  -38.4
 ],
 "CL": [
  -71.5,
  -31.8
 ],
 "UY": [
  -55.8,
  -32.5
 ],
 "PY": [
  -58.4,
  -23.4
 ],
 "BO": [
  -64.9,
  -16.3
 ],
 "EC": [
  -78.2,
  -1.5
 ],
 "SA": [
  45.1,
  23.9
 ],
 "AE": [
  53.8,
  24.2
 ],
 "IL": [
  34.9,
  31
 ],
 "IQ": [
  43.7,
  33.2
 ],
 "IR": [
  53.7,
  32.4
 ],
 "AF": [
  67.7,
  33.9
 ],
 "PK": [
  69.3,
  30.4
 ],
 "IN": [
  78.9,
  21.1
 ],
 "BD": [
  90.4,
  23.7
 ],
 "LK": [
  80.7,
  7.9
 ],
 "TH": [
  101,
  15.9
 ],
 "VN": [
  106.3,
  16.2
 ],
 "MM": [
  96,
  21.9
 ],
 "KH": [
  104.9,
  12.6
 ],
 "MY": [
  102,
  4.2
 ],
 "ID": [
  107,
  -2.2
 ],
 "PH": [
  121.8,
  13
 ],
 "CN": [
  104.2,
  35.9
 ],
 "JP": [
  138.3,
  37.5
 ],
 "KR": [
  127.8,
  36.4
 ],
 "TW": [
  121,
  23.7
 ],
 "AU": [
  134,
  -25
 ],
 "NZ": [
  172.8,
  -41.8
 ],
 "MG": [
  47,
  -18.9
 ]
};

// Proiezione equirettangolare: [longitudine, latitudine] -> [x, y]
// nel viewBox 1000 x 500 della mappa.
export function projectWorldPoint(lng, lat) {
  const x = (Number(lng) + 180) / 360 * 1000;
  const y = (90 - Number(lat) / 1) / 180 * 500;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// Risolve le coordinate di un profilo: prima la città (se nota), poi
// il Paese (codice ISO se presente, altrimenti dal nome in italiano
// cercato nell'elenco COUNTRIES). null se non si può posizionare.
export function worldCoordsForProfile(person) {
  if (!person) return null;
  const city = String(person.city || '').trim();
  if (city && CITY_COORDS[city]) return CITY_COORDS[city];
  const code = String(person.countryCode || '').trim().toUpperCase();
  if (code && COUNTRY_COORDS[code]) return COUNTRY_COORDS[code];
  const countryName = String(person.country || '').trim().toLowerCase();
  if (countryName) {
    const found = COUNTRIES.find(c => c.name.toLowerCase() === countryName);
    if (found && COUNTRY_COORDS[found.code]) return COUNTRY_COORDS[found.code];
  }
  return null;
}

// Raggruppa i lavoratori per posizione sulla mappa: un segnaposto per
// città/Paese, con conteggio e nomi. Restituisce [{key, x, y, count,
// place, label, names, people}] ordinati per conteggio decrescente:
// `key` identifica la zona (coordinate proiettate) e `people` tiene i
// profili della zona, per il riquadro di dettaglio al tocco sul
// segnaposto (release 1.2.6).
export function worldMapMarkers(people) {
  const groups = new Map();
  for (const person of people || []) {
    const coords = worldCoordsForProfile(person);
    if (!coords) continue;
    const [x, y] = projectWorldPoint(coords[0], coords[1]);
    const key = `${x},${y}`;
    const place = [person.city, person.country].filter(Boolean).join(', ');
    // lng/lat veri (release 1.7.1, punto 15): la mappa a
    // tasselli satellitare posiziona i segnaposto dalle
    // coordinate geografiche, non dalla proiezione schematica.
    const group = groups.get(key) || { key, x, y, lng: coords[0], lat: coords[1], count: 0, place, names: [], people: [] };
    group.count += 1;
    if (person.name) group.names.push(person.name);
    group.people.push(person);
    groups.set(key, group);
  }
  return [...groups.values()]
    .map(g => ({ ...g, label: g.place ? `${g.count} · ${g.place}` : String(g.count) }))
    .sort((a, b) => b.count - a.count);
}

// Selezione del segnaposto sulla Mappa dei Mestieri: toccare un
// segnaposto lo seleziona, toccare di nuovo lo stesso lo deseleziona
// (il dettaglio si chiude e torna l'elenco completo). Funzione pura,
// usata dal gestore di tocco/click in app.js.
export function toggleWorldMapSelection(selectedKey, tappedKey) {
  if (!tappedKey) return selectedKey || null;
  return selectedKey === tappedKey ? null : tappedKey;
}

// — Mappa a schermo intero (1.7.0) —
// La mappa piccola in Esplora non si allargava (prova reale
// 1.6.1): ora ha una schermata dedicata con zoom e spostamento.
// Queste tre funzioni pure calcolano il riquadro visibile
// (viewBox) tenendolo sempre dentro il mondo 1000×500: larghezza
// tra 120 (zoom massimo) e 1000 (mondo intero).
export const WORLD_MAP_W = 1000;
export const WORLD_MAP_H = 500;
export const MAP_MIN_VIEW_W = 120;

export function clampMapView(view) {
  const w = Math.min(WORLD_MAP_W, Math.max(MAP_MIN_VIEW_W, Number(view?.w) || WORLD_MAP_W));
  const h = w / 2;
  const x = Math.min(WORLD_MAP_W - w, Math.max(0, Number(view?.x) || 0));
  const y = Math.min(WORLD_MAP_H - h, Math.max(0, Number(view?.y) || 0));
  return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, w: Math.round(w * 10) / 10, h: Math.round(h * 10) / 10 };
}

// Zoom attorno a un centro (in coordinate mondo): factor < 1
// avvicina, > 1 allontana.
export function zoomMapView(view, factor, center) {
  const current = clampMapView(view);
  const cx = Number.isFinite(center?.x) ? center.x : current.x + current.w / 2;
  const cy = Number.isFinite(center?.y) ? center.y : current.y + current.h / 2;
  const nextW = current.w * (Number(factor) > 0 ? Number(factor) : 1);
  const ratio = nextW / current.w;
  return clampMapView({ x: cx - (cx - current.x) * ratio, y: cy - (cy - current.y) * ratio, w: nextW });
}

// Spostamento del riquadro di dx/dy unità mondo.
export function panMapView(view, dx, dy) {
  const current = clampMapView(view);
  return clampMapView({ x: current.x + (Number(dx) || 0), y: current.y + (Number(dy) || 0), w: current.w });
}

// Profili della zona di un segnaposto: [] se la chiave non è tra i
// segnaposto correnti (per esempio la ricerca l'ha filtrata via: in
// quel caso il dettaglio va chiuso).
export function worldMapZonePeople(markers, key) {
  if (!key) return [];
  const marker = (markers || []).find(m => m.key === key);
  return marker ? marker.people : [];
}
