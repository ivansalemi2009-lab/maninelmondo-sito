'use strict';
(() => {
const OCCUPATION_CATEGORIES = {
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

const OCCUPATIONS = Object.entries(OCCUPATION_CATEGORIES).flatMap(([category, names]) =>
  names.map(name => ({ name, category }))
);

const EXAMPLE_PROFILES = [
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

const SAFETY_RULES = [
  'Niente dati aziendali, clienti, documenti, targhe o schermi con informazioni riservate.',
  'Niente volti di colleghi, clienti o minori senza consenso valido.',
  'Niente riprese in azienda, ospedale, nave, caserma o luoghi sensibili senza permesso.',
  'Niente contenuti pericolosi, violenti, discriminatori, sessuali o illegali.',
  'Non mostrare indirizzo di casa, posizione in tempo reale o documenti personali.'
];

// Barzellette brevi e pulite dei mestieri, per la funzione «La Pausa»
// della sezione Novità: si leggono in due minuti di respiro a turno.
const TRADE_JOKES = [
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
const COUNTRIES = [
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
const VETRINA_VIDEOS = [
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
const VETRINA_CARRELLATA = {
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
const WORLD_MAP_VIEWBOX = '0 0 1000 500';
const WORLD_MAP_LAND = [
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

const CITY_COORDS = {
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

const COUNTRY_COORDS = {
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
function projectWorldPoint(lng, lat) {
  const x = (Number(lng) + 180) / 360 * 1000;
  const y = (90 - Number(lat) / 1) / 180 * 500;
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}

// Risolve le coordinate di un profilo: prima la città (se nota), poi
// il Paese (codice ISO se presente, altrimenti dal nome in italiano
// cercato nell'elenco COUNTRIES). null se non si può posizionare.
function worldCoordsForProfile(person) {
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
function worldMapMarkers(people) {
  const groups = new Map();
  for (const person of people || []) {
    const coords = worldCoordsForProfile(person);
    if (!coords) continue;
    const [x, y] = projectWorldPoint(coords[0], coords[1]);
    const key = `${x},${y}`;
    const place = [person.city, person.country].filter(Boolean).join(', ');
    const group = groups.get(key) || { key, x, y, count: 0, place, names: [], people: [] };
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
function toggleWorldMapSelection(selectedKey, tappedKey) {
  if (!tappedKey) return selectedKey || null;
  return selectedKey === tappedKey ? null : tappedKey;
}

// Profili della zona di un segnaposto: [] se la chiave non è tra i
// segnaposto correnti (per esempio la ricerca l'ha filtrata via: in
// quel caso il dettaglio va chiuso).
function worldMapZonePeople(markers, key) {
  if (!key) return [];
  const marker = (markers || []).find(m => m.key === key);
  return marker ? marker.people : [];
}

;
const normalize = value => String(value ?? '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function searchItems(items, query, fields) {
  const q = normalize(query);
  if (!q) return [...items];
  return items.filter(item => fields.some(field => normalize(item[field]).includes(q)));
}

// ---------------------------------------------------------------
// HASHTAG (release 1.3.2, richiesta di Ivan e Laura 2026-12-29).
// Le parole #tag in titoli e racconti vengono riconosciute alla
// creazione, salvate nel campo hashtags del contenuto e mostrate
// cliccabili nel feed: toccando un tag si vedono tutti i contenuti
// con quel tag, e la ricerca del feed trova anche per hashtag.
// Un hashtag è # seguito da lettere (anche accentate), cifre o _,
// da 2 a 40 caratteri: «#» da solo o seguito da punteggiatura non
// è un hashtag. I tag salvati sono normalizzati (minuscole, senza
// accenti) e senza duplicati.
// ---------------------------------------------------------------
const HASHTAG_PATTERN = /#([\p{L}\p{N}_]{2,40})/gu;

function extractHashtags(...texts) {
  const found = [];
  const seen = new Set();
  for (const text of texts) {
    for (const match of String(text ?? '').matchAll(HASHTAG_PATTERN)) {
      const tag = normalize(match[1]);
      if (tag && !seen.has(tag)) { seen.add(tag); found.push(tag); }
    }
  }
  return found;
}

// Tag di un contenuto: il campo hashtags salvato alla creazione;
// per i contenuti vecchi (senza campo) si estrae al volo da
// titolo e racconto, così nulla resta fuori dalla ricerca.
function hashtagsOf(item) {
  if (Array.isArray(item?.hashtags) && item.hashtags.length) {
    return item.hashtags.map(t => normalize(t)).filter(Boolean);
  }
  return extractHashtags(item?.title, item?.story, item?.caption);
}

function filterByHashtag(items, tag) {
  const wanted = normalize(String(tag ?? '').replace(/^#/, ''));
  if (!wanted) return [...items];
  return items.filter(item => hashtagsOf(item).includes(wanted));
}

// La query di ricerca è un hashtag se inizia con # (o è un tag
// esatto di un contenuto): in quel caso il feed filtra per tag.
function searchMoments(items, query, fields) {
  const q = String(query ?? '').trim();
  if (q.startsWith('#')) return filterByHashtag(items, q);
  const byText = searchItems(items, q, fields);
  if (!q) return byText;
  const byTag = filterByHashtag(items, q).filter(item => !byText.includes(item));
  return [...byText, ...byTag];
}

function validateMoment(input) {
  const errors = [];
  if (!String(input.title ?? '').trim()) errors.push('Inserisci un titolo.');
  if (!String(input.occupation ?? '').trim()) errors.push('Scegli o scrivi il mestiere.');
  if (!String(input.country ?? '').trim() || !String(input.countryCode ?? '').trim()) errors.push('Scegli un Paese dall’elenco.');
  if (!input.rulesAccepted) errors.push('Conferma le regole di sicurezza.');
  if (String(input.name ?? '').length > 60) errors.push('Nome troppo lungo: massimo 60 caratteri.');
  if (String(input.occupation ?? '').length > 80) errors.push('Mestiere troppo lungo: massimo 80 caratteri.');
  if (String(input.city ?? '').length > 80) errors.push('Città o zona troppo lunga: massimo 80 caratteri.');
  if (String(input.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (String(input.story ?? '').length > 500) errors.push('Racconto troppo lungo: massimo 500 caratteri.');
  return errors;
}

function sanitizeState(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const arrayOfObjects = items => Array.isArray(items) ? items.filter(item => item && typeof item === 'object' && !Array.isArray(item)) : [];
  const arrayOfStrings = items => Array.isArray(items) ? [...new Set(items.filter(item => typeof item === 'string' && item))] : [];
  const comments = {};
  if (source.comments && typeof source.comments === 'object' && !Array.isArray(source.comments)) {
    for (const [momentId, items] of Object.entries(source.comments)) {
      const clean = arrayOfObjects(items).filter(item => typeof item.text === 'string' && item.text.trim());
      if (clean.length) comments[momentId] = clean;
    }
  }
  const profile = source.profile && typeof source.profile === 'object' && !Array.isArray(source.profile) ? source.profile : {};
  return {
    moments: arrayOfObjects(source.moments).filter(item => typeof item.id === 'string' && item.id),
    reactedIds: arrayOfStrings(source.reactedIds),
    complimentiIds: arrayOfStrings(source.complimentiIds),
    comments,
    reports: arrayOfObjects(source.reports),
    blockedIds: arrayOfStrings(source.blockedIds),
    profile: Object.fromEntries(Object.entries(profile).filter(([, v]) => typeof v === 'string'))
  };
}

function uniqueId(prefix, now) {
  const random = globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2, 10);
  return `${prefix}-${now.getTime()}-${random}`;
}

function createMoment(input, now = new Date()) {
  return {
    id: uniqueId('local', now),
    name: String(input.name || 'Io').trim(),
    occupation: String(input.occupation).trim(),
    country: String(input.country).trim(),
    countryCode: String(input.countryCode || '').trim(),
    city: String(input.city || '').trim(),
    scene: String(input.scene || 'Giornata di lavoro').trim(),
    emotion: String(input.emotion || 'Orgoglio').trim(),
    title: String(input.title).trim(),
    story: String(input.story || '').trim(),
    hashtags: extractHashtags(input.title, input.story),
    reactions: 0,
    simulated: false,
    localOnly: true,
    createdAt: now.toISOString()
  };
}

function toggleReaction(state, id) {
  const reacted = new Set(state.reactedIds ?? []);
  if (reacted.has(id)) reacted.delete(id); else reacted.add(id);
  return { ...state, reactedIds: [...reacted] };
}

// «Complimenti»: la reazione tipica di Mani nel Mondo, distinta dal
// semplice Mi piace/Mi emoziona: pulsante dedicato e conteggio proprio.
function toggleComplimenti(state, id) {
  const given = new Set(state.complimentiIds ?? []);
  if (given.has(id)) given.delete(id); else given.add(id);
  return { ...state, complimentiIds: [...given] };
}

function complimentiCount(moment, state) {
  const base = Number(moment?.complimenti || 0);
  return base + ((state?.complimentiIds ?? []).includes(moment?.id) ? 1 : 0);
}

function addComment(state, momentId, text, now = new Date()) {
  const clean = String(text ?? '').trim();
  if (!clean) return state;
  const comments = { ...(state.comments ?? {}) };
  comments[momentId] = [...(comments[momentId] ?? []), {
    id: uniqueId('comment', now),
    text: clean.slice(0, 280),
    createdAt: now.toISOString(),
    localOnly: true
  }];
  return { ...state, comments };
}

function reportContent(state, targetId, reason, now = new Date()) {
  const cleanReason = String(reason ?? '').trim();
  if (!targetId || !cleanReason) return state;
  return {
    ...state,
    reports: [...(state.reports ?? []), {
      id: uniqueId('report', now),
      targetId,
      reason: cleanReason.slice(0, 300),
      status: 'locale-da-inviare',
      createdAt: now.toISOString()
    }]
  };
}

function blockProfile(state, profileId) {
  const blocked = new Set(state.blockedIds ?? []);
  if (profileId) blocked.add(profileId);
  return { ...state, blockedIds: [...blocked] };
}

function visibleProfiles(profiles, state) {
  const blocked = new Set(state.blockedIds ?? []);
  return profiles.filter(profile => !blocked.has(profile.id));
}


function deleteMoment(state, momentId) {
  const comments = { ...(state.comments ?? {}) };
  delete comments[momentId];
  return {
    ...state,
    moments: (state.moments ?? []).filter(moment => moment.id !== momentId),
    reactedIds: (state.reactedIds ?? []).filter(id => id !== momentId),
    complimentiIds: (state.complimentiIds ?? []).filter(id => id !== momentId),
    comments
  };
}

function deleteComment(state, momentId, commentId) {
  const comments = { ...(state.comments ?? {}) };
  comments[momentId] = (comments[momentId] ?? []).filter(comment => comment.id !== commentId);
  if (!comments[momentId].length) delete comments[momentId];
  return { ...state, comments };
}


function createNavigation(home = 'feed') {
  return [{ view: home, catalogMode: 'people', modal: null }];
}

function pushNavigation(stack, entry) {
  const clean = {
    view: String(entry?.view || 'feed'),
    catalogMode: String(entry?.catalogMode || 'people'),
    modal: entry?.modal ? String(entry.modal) : null
  };
  const current = stack?.[stack.length - 1];
  if (current && current.view === clean.view && current.catalogMode === clean.catalogMode && current.modal === clean.modal) {
    return [...stack];
  }
  return [...(stack || createNavigation()), clean];
}

// Occhio mostra/nascondi password nei moduli di accesso e registrazione
// (richiesta di Ivan, release 1.2.5). Logica separata dal DOM, così è
// sotto test: riceve il campo password e il suo pulsante occhio e li
// aggiorna insieme — type password <-> text, aria-label e aria-pressed
// del pulsante. Ritorna true se la password ora è visibile.
function togglePasswordVisibility(input, button) {
  if (!input) return false;
  const show = input.type === 'password';
  input.type = show ? 'text' : 'password';
  if (button) {
    if (typeof button.setAttribute === 'function') {
      button.setAttribute('aria-label', show ? 'Nascondi password' : 'Mostra password');
      button.setAttribute('aria-pressed', show ? 'true' : 'false');
    }
    if (button.classList && typeof button.classList.toggle === 'function') {
      button.classList.toggle('pw-visible', show);
    }
  }
  return show;
}

function popNavigation(stack) {
  if (!Array.isArray(stack) || stack.length <= 1) {
    return { stack: createNavigation(stack?.[0]?.view || 'feed'), entry: stack?.[0] || { view: 'feed', catalogMode: 'people', modal: null }, handled: false };
  }
  const next = stack.slice(0, -1);
  return { stack: next, entry: next[next.length - 1], handled: true };
}

;
// ARCHIVIO DATI UNICO — fondamenta Blocco 4 della versione definitiva.
//
// Un solo livello dati per le funzioni dell'app: profili, annunci di
// lavoro, mercatino, recensioni, messaggi, momenti, video, dirette.
// Interfaccia unica: insert / getById / list / query / update / remove /
// count per collezione. Adapter attivo: LOCALE (localStorage o memoria).
// Quando il progetto Firebase sarà creato, l'adapter Firestore avrà la
// stessa interfaccia e le funzioni non cambieranno.

const DATA_STORAGE_KEY = 'mani-nel-mondo-data-v1';

const DATA_COLLECTIONS = ['profiles', 'jobPosts', 'marketItems', 'reviews', 'messages', 'moments', 'videos', 'lives', 'follows', 'notifications', 'stories',
  // Collezioni delle funzioni «Novità» (i 30 servizi della sezione
  // Novità, vedi src/novita.js): domande ai mestieri, gruppi, turni,
  // SOS, listino, colleghi, maestri, notte, sfide, radio, lezioni,
  // storie di famiglia, fiera, prima/dopo, trucchi, badge, segnala-
  // zioni di passaparola e voti della foto del turno.
  'questions', 'groups', 'shiftSwaps', 'sosRequests', 'priceItems', 'colleagueSearches', 'mentorOffers', 'nightPosts', 'challenges', 'radioPosts', 'lessons', 'familyStories', 'fairEvents', 'beforeAfter', 'tricks', 'badges', 'referrals', 'photoVotes',
  // Completamento 2026-12-28: risultati dei mini-giochi dei Mestieri
  // (punti classifica), regali virtuali delle dirette e registro
  // monete del portafoglio interno.
  'gameResults', 'gifts', 'coinLedger',
  // Sfide tra persone ai giochi (release 1.2.6): sfide asincrone
  // con sfidante, sfidato, gioco, mestiere e punteggi.
  'gameChallenges',
  // Video generati con AI (release 1.3.0): richieste degli utenti
  // con tipo, livello, durata, costo in monete e stato.
  'aiVideos',
  // Chat private e videochiamate (release 1.3.0): conversazioni a
  // due partecipanti (i messaggi vivono nella sottocollezione
  // conversations/{id}/messages, vedi CHAT_MESSAGES_PATTERN) e
  // chiamate uno-a-uno con stato e motivo di chiusura.
  'conversations', 'calls',
  // Mani nel Mondo Shop (blocco E, release 1.3.0): prodotti dei
  // commercianti e aste in diretta (le offerte vivono nella
  // sottocollezione liveAuctions/{id}/bids).
  'liveProducts', 'liveAuctions',
  // Pagamenti veloci Stripe Connect (blocco F): ordini Shop con
  // commissione piattaforma 6%, stato e scadenza di pagamento.
  'orders'];

// I messaggi di una conversazione privata stanno nella
// sottocollezione Firestore conversations/{id}/messages: il nome
// della collezione è dinamico e gli adapter (locale e Firestore)
// lo riconoscono da questo schema.
const CHAT_MESSAGES_PATTERN = /^conversations\/[^/]+\/messages$/;
function isChatMessagesCollection(name) {
  return typeof name === 'string' && CHAT_MESSAGES_PATTERN.test(name);
}

const AUCTION_BIDS_PATTERN = /^liveAuctions\/[^/]+\/bids$/;
function isAuctionBidsCollection(name) {
  return typeof name === 'string' && AUCTION_BIDS_PATTERN.test(name);
}

function dataRandomHex(bytes) {
  const size = bytes || 6;
  const cryptoObj = globalThis.crypto;
  if (cryptoObj?.getRandomValues) {
    const data = new Uint8Array(size);
    cryptoObj.getRandomValues(data);
    return [...data].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let out = '';
  for (let i = 0; i < size * 2; i++) out += Math.floor(Math.random() * 16).toString(16);
  return out;
}

function dataId(prefix, now = new Date()) {
  return `${prefix}-${now.getTime()}-${dataRandomHex(6)}`;
}

function validateJobPost(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Inserisci il titolo dell’annuncio.');
  if (!String(data.occupation ?? '').trim()) errors.push('Indica il mestiere cercato o offerto.');
  if (!String(data.country ?? '').trim()) errors.push('Indica il Paese dell’annuncio.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (String(data.description ?? '').length > 600) errors.push('Descrizione troppo lunga: massimo 600 caratteri.');
  if (data.kind !== undefined && !['cerco', 'offro'].includes(data.kind)) errors.push('Tipo annuncio non valido: cerco oppure offro.');
  return errors;
}

function validateMarketItem(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Inserisci il nome dell’attrezzo.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (String(data.description ?? '').length > 600) errors.push('Descrizione troppo lunga: massimo 600 caratteri.');
  if (data.priceCents !== undefined && (!Number.isFinite(Number(data.priceCents)) || Number(data.priceCents) < 0)) errors.push('Prezzo non valido.');
  if (data.status !== undefined && !['disponibile', 'riservato', 'venduto'].includes(data.status)) errors.push('Stato annuncio non valido.');
  return errors;
}

function validateReview(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.targetProfileId ?? '').trim()) errors.push('Manca il profilo recensito.');
  const rating = Number(data.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.push('Valutazione non valida: da 1 a 5 stelle.');
  if (String(data.text ?? '').length > 400) errors.push('Recensione troppo lunga: massimo 400 caratteri.');
  return errors;
}

function validateMessage(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.text ?? '').trim()) errors.push('Il messaggio è vuoto.');
  if (String(data.text ?? '').length > 1000) errors.push('Messaggio troppo lungo: massimo 1000 caratteri.');
  if (!String(data.fromId ?? '').trim()) errors.push('Manca il mittente del messaggio.');
  return errors;
}

function validateFollow(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.followerId ?? '').trim()) errors.push('Manca chi segue.');
  if (!String(data.followedId ?? '').trim()) errors.push('Manca il collega da seguire.');
  if (String(data.followerId ?? '') && String(data.followerId) === String(data.followedId)) errors.push('Non puoi seguire te stesso.');
  return errors;
}

function validateNotification(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.userId ?? '').trim()) errors.push('Manca il destinatario della notifica.');
  if (!String(data.type ?? '').trim()) errors.push('Manca il tipo di notifica.');
  if (!String(data.text ?? '').trim()) errors.push('Manca il testo della notifica.');
  if (String(data.text ?? '').length > 300) errors.push('Testo notifica troppo lungo: massimo 300 caratteri.');
  return errors;
}

function validateStory(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.ownerName ?? '').trim()) errors.push('Manca l’autore della storia.');
  if (!['foto', 'video'].includes(data.mediaType)) errors.push('La storia deve essere una foto o un video.');
  if (data.mediaType === 'video' && Number.isFinite(Number(data.durationSec)) && Number(data.durationSec) > 120) errors.push('Video troppo lungo per una storia: massimo 120 secondi.');
  if (String(data.caption ?? '').length > 200) errors.push('Testo della storia troppo lungo: massimo 200 caratteri.');
  return errors;
}

// --- Validatori delle funzioni «Novità» --------------------------------

function novitaRequired(data, field, message, errors) {
  if (!String(data[field] ?? '').trim()) errors.push(message);
}
function novitaMax(data, field, max, label, errors) {
  if (String(data[field] ?? '').length > max) errors.push(`${label}: massimo ${max} caratteri.`);
}

function validateQuestion(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'text', 'Scrivi la domanda.', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere a cui chiedere.', errors);
  novitaRequired(data, 'authorName', 'Manca l’autore della domanda.', errors);
  novitaMax(data, 'text', 500, 'Domanda troppo lunga', errors);
  return errors;
}

function validateGroup(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'name', 'Inserisci il nome del gruppo.', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere del gruppo.', errors);
  novitaRequired(data, 'city', 'Indica la città o la zona del gruppo.', errors);
  novitaMax(data, 'name', 90, 'Nome troppo lungo', errors);
  return errors;
}

function validateShiftSwap(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'occupation', 'Indica il mestiere.', errors);
  novitaRequired(data, 'offerText', 'Descrivi il turno che offri.', errors);
  novitaMax(data, 'offerText', 300, 'Testo troppo lungo', errors);
  novitaMax(data, 'wantText', 300, 'Testo troppo lungo', errors);
  return errors;
}

function validateSosRequest(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'text', 'Descrivi l’emergenza.', errors);
  novitaRequired(data, 'city', 'Indica la città o la zona.', errors);
  novitaMax(data, 'text', 300, 'Testo troppo lungo', errors);
  if (data.state !== undefined && !['aperta', 'risolta'].includes(data.state)) errors.push('Stato SOS non valido.');
  return errors;
}

function validatePriceItem(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'jobTitle', 'Indica il lavoro (es. sostituzione caldaia).', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere.', errors);
  novitaRequired(data, 'priceText', 'Indica il prezzo vero (es. 250 €).', errors);
  novitaMax(data, 'jobTitle', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'priceText', 120, 'Prezzo troppo lungo', errors);
  return errors;
}

function validateColleagueSearch(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'lookingFor', 'Indica il nome del collega che cerchi.', errors);
  novitaMax(data, 'lookingFor', 90, 'Nome troppo lungo', errors);
  novitaMax(data, 'text', 300, 'Testo troppo lungo', errors);
  return errors;
}

function validateMentorOffer(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!['maestro', 'apprendista'].includes(data.role)) errors.push('Ruolo non valido: maestro oppure apprendista.');
  novitaRequired(data, 'occupation', 'Indica il mestiere.', errors);
  novitaRequired(data, 'text', 'Racconta in breve chi sei e cosa cerchi.', errors);
  novitaMax(data, 'text', 400, 'Testo troppo lungo', errors);
  return errors;
}

function validateNightPost(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'text', 'Scrivi il tuo messaggio della notte.', errors);
  novitaMax(data, 'text', 200, 'Testo troppo lungo', errors);
  return errors;
}

function validateChallenge(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo della sfida.', errors);
  novitaRequired(data, 'country', 'Indica la tua nazione.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 300, 'Testo troppo lungo', errors);
  return errors;
}

function validateRadioPost(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo della storia audio.', errors);
  novitaRequired(data, 'text', 'Scrivi la storia: verrà letta a voce dall’app.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 1000, 'Storia troppo lunga', errors);
  return errors;
}

function validateLesson(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo della lezione.', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere spiegato.', errors);
  novitaRequired(data, 'text', 'Scrivi la spiegazione.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 1000, 'Spiegazione troppo lunga', errors);
  return errors;
}

function validateFamilyStory(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo della storia.', errors);
  novitaRequired(data, 'text', 'Racconta la storia di famiglia.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 600, 'Storia troppo lunga', errors);
  return errors;
}

function validateFairEvent(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo dell’evento.', errors);
  novitaRequired(data, 'date', 'Indica la data dell’evento.', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere presentato.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 400, 'Testo troppo lungo', errors);
  return errors;
}

function validateBeforeAfter(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo del lavoro.', errors);
  novitaRequired(data, 'beforeText', 'Racconta com’era PRIMA.', errors);
  novitaRequired(data, 'afterText', 'Racconta com’è DOPO il tuo lavoro.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'beforeText', 400, 'Testo troppo lungo', errors);
  novitaMax(data, 'afterText', 400, 'Testo troppo lungo', errors);
  return errors;
}

function validateTrick(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'title', 'Inserisci il titolo del trucco.', errors);
  novitaRequired(data, 'occupation', 'Indica il mestiere.', errors);
  novitaRequired(data, 'text', 'Racconta il trucco in poche righe.', errors);
  novitaMax(data, 'title', 90, 'Titolo troppo lungo', errors);
  novitaMax(data, 'text', 300, 'Trucco troppo lungo', errors);
  return errors;
}

function validateBadge(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'occupation', 'Indica il mestiere da verificare.', errors);
  const years = Number(data.years);
  if (!Number.isInteger(years) || years < 0 || years > 80) errors.push('Anni di mestiere non validi: da 0 a 80.');
  return errors;
}

function validateReferral(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'workerName', 'Manca il lavoratore segnalato.', errors);
  return errors;
}

function validatePhotoVote(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'storyId', 'Manca la storia votata.', errors);
  novitaRequired(data, 'userId', 'Manca chi vota.', errors);
  return errors;
}

// Giochi dei Mestieri (sezione Sfide): i giochi ammessi e il tetto di
// punteggio per partita. I punti veri li calcola il servizio Novità
// (src/novita.js, GAME_DEFS): qui il validatore fa da seconda rete,
// così un punteggio gonfiato non entra nell'archivio.
const GAME_RESULT_LIMITS = { 'indovina-mestiere': 5, 'quiz-lampo': 8, 'memoria-attrezzi': 6, 'vero-o-falso': 6, 'ordine-fasi': 5, 'attrezzo-giusto': 5, 'mestiere-attrezzo': 5, 'mestiere-quiz': 5, 'mestiere-sicurezza': 6, 'mestiere-fasi': 5, 'acchiappa-attrezzi': 30, 'riflessi-cantiere': 20, 'smista-velocita': 30, 'schiva-pericoli': 30, 'sequenza-attrezzi': 20, 'fasi-velocita': 30, 'pesca-attrezzi': 30, 'centra-bersaglio': 24, 'trova-intruso': 16, 'conta-attrezzi': 12, 'memoria-tempo': 12, 'percorso-sicuro': 30, 'ruota-attrezzi': 18, 'bilancia-carico': 20, 'abbina-mestiere': 10, 'completa-parola': 16, 'caccia-attrezzi': 30, 'impila-colli': 30, 'spunta-attrezzo': 30, 'memoria-flash': 20, 'coppie-attrezzo-uso': 12, 'e-del-mestiere': 12, 'fase-mancante': 12, 'sicurezza-lampo': 16 };

function validateGameResult(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'userId', 'Manca chi ha giocato.', errors);
  novitaRequired(data, 'userName', 'Manca il nome di chi ha giocato.', errors);
  const limit = GAME_RESULT_LIMITS[String(data.game || '')];
  if (!limit) errors.push('Gioco non riconosciuto.');
  const score = Number(data.score);
  if (!Number.isInteger(score) || score < 0 || (limit && score > limit)) errors.push('Punteggio della partita non valido.');
  const points = Number(data.points);
  if (!Number.isInteger(points) || points < 0 || (limit && points > limit)) errors.push('Punti della partita non validi.');
  return errors;
}

// Sfide tra persone ai giochi (release 1.2.6): collezione
// «gameChallenges» (distinta da «challenges», che è la funzione
// Novità «Sfida tra Nazioni»). Forma del record: sfidante e sfidato
// (id e nome), gioco, mestiere scelto, punteggio dello sfidante,
// punteggio dello sfidato (null finché non gioca) e stato
// ('in-attesa' | 'completata'). Niente auto-sfide; punteggi interi
// entro il tetto del gioco.
function validateGameChallenge(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'challengerId', 'Manca lo sfidante.', errors);
  novitaRequired(data, 'challengerName', 'Manca il nome dello sfidante.', errors);
  novitaRequired(data, 'opponentId', 'Manca la persona sfidata.', errors);
  novitaRequired(data, 'opponentName', 'Manca il nome della persona sfidata.', errors);
  if (data.challengerId && data.opponentId && String(data.challengerId) === String(data.opponentId)) {
    errors.push('Non puoi sfidare te stesso.');
  }
  // Partecipanti in forma elenco (correzione inviti del
  // 2026-12-28 sera): le sfide nuove li portano sempre, perché la
  // scoperta lato destinatario passa dalla query su
  // «participantIds». Se il campo c'è, deve essere esattamente
  // [sfidante, sfidato]; le sfide vecchie senza il campo restano
  // valide.
  if (data.participantIds !== undefined) {
    const ids = Array.isArray(data.participantIds) ? data.participantIds.map(String) : null;
    if (!ids || ids.length !== 2 || ids[0] !== String(data.challengerId || '') || ids[1] !== String(data.opponentId || '')) {
      errors.push('Elenco partecipanti della sfida non valido.');
    }
  }
  const limit = GAME_RESULT_LIMITS[String(data.game || '')];
  if (!limit) errors.push('Gioco della sfida non riconosciuto.');
  const challengerScore = Number(data.challengerScore);
  if (data.challengerScore === null || data.challengerScore === undefined || data.challengerScore === ''
    || !Number.isInteger(challengerScore) || challengerScore < 0 || (limit && challengerScore > limit)) {
    errors.push('Punteggio dello sfidante non valido.');
  }
  const status = String(data.status || '');
  if (!['in-attesa', 'completata'].includes(status)) errors.push('Stato della sfida non valido.');
  if (status === 'completata') {
    const opponentScore = Number(data.opponentScore);
    if (data.opponentScore === null || data.opponentScore === undefined || data.opponentScore === ''
      || !Number.isInteger(opponentScore) || opponentScore < 0 || (limit && opponentScore > limit)) {
      errors.push('Punteggio dello sfidato non valido.');
    }
  } else if (data.opponentScore !== null && data.opponentScore !== undefined) {
    errors.push('La sfida in attesa non può avere il punteggio dello sfidato.');
  }
  if (data.trade !== undefined && String(data.trade).length > 80) errors.push('Mestiere della sfida troppo lungo.');
  return errors;
}

// Video AI (release 1.3.0): la richiesta di generazione di un
// utente. Stati ammessi: 'in-coda', 'in-generazione', 'pronto',
// 'fallito'. Il costo deve essere uno dei prezzi ufficiali
// (livello × durata): 50/100 (base), 100/200 (Veo Lite),
// 1500 (premium, 2 clip). Durate vendute: 10, 20 e ~16 secondi.
const AI_VIDEO_COSTS = [50, 100, 200, 1500];
function validateAiVideo(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'userId', 'Manca l’utente del video AI.', errors);
  if (!['testo', 'foto'].includes(String(data.kind || ''))) errors.push('Tipo di video AI non valido: testo oppure foto.');
  if (!['base', 'lite', 'premium'].includes(String(data.tier || ''))) errors.push('Livello del video AI non valido.');
  if (![10, 16, 20].includes(Number(data.durationSeconds))) errors.push('Durata del video AI non valida: 10, 20 o circa 16 secondi.');
  if (!AI_VIDEO_COSTS.includes(Number(data.cost))) errors.push('Costo in monete del video AI non valido.');
  if (!['in-coda', 'in-generazione', 'pronto', 'fallito'].includes(String(data.status || ''))) errors.push('Stato del video AI non valido.');
  if (String(data.prompt ?? '').length > 500) errors.push('Descrizione del video AI troppo lunga.');
  if (data.status === 'pronto' && !String(data.videoUrl || '').trim()) errors.push('Video pronto senza indirizzo del file.');
  return errors;
}

// Chat private uno-a-uno (release 1.3.0): una conversazione ha
// ESATTAMENTE due partecipanti diversi; i nomi visualizzati sono
// una copia comoda per l'elenco. I contatori «non letti» sono una
// mappa {uid: numero} con valori interi non negativi.
function validateConversation(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  const participants = Array.isArray(data.participants) ? data.participants.map(String) : [];
  if (participants.length !== 2 || participants.some(p => !p.trim())) {
    errors.push('La conversazione deve avere esattamente due partecipanti.');
  } else if (participants[0] === participants[1]) {
    errors.push('I due partecipanti devono essere persone diverse.');
  }
  if (String(data.lastMessageText ?? '').length > 300) errors.push('Anteprima dell’ultimo messaggio troppo lunga.');
  if (data.unreadCounts !== undefined) {
    const counts = data.unreadCounts && typeof data.unreadCounts === 'object' ? data.unreadCounts : null;
    if (!counts || Object.values(counts).some(v => !Number.isInteger(Number(v)) || Number(v) < 0 || Number(v) > 100000)) {
      errors.push('Contatori dei messaggi non letti non validi.');
    }
  }
  return errors;
}

// Messaggio di chat privata: testo (con tetto di lunghezza)
// oppure un media — foto, video o vocale — caricato sullo spazio
// esterno (URL del file) con testo di accompagnamento facoltativo
// (può essere vuoto: conta il media). Almeno uno dei due deve
// esserci: un messaggio senza testo e senza media è vuoto.
const CHAT_MESSAGE_MAX = 1000;
const CHAT_MEDIA_TYPES = ['foto', 'video', 'audio'];
function validateChatMessage(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'senderId', 'Manca il mittente del messaggio.', errors);
  const text = String(data.text ?? '');
  if (text.length > CHAT_MESSAGE_MAX) errors.push(`Messaggio troppo lungo: massimo ${CHAT_MESSAGE_MAX} caratteri.`);
  const mediaUrl = String(data.mediaUrl ?? '');
  if (mediaUrl) {
    if (!CHAT_MEDIA_TYPES.includes(String(data.mediaType || ''))) {
      errors.push('Tipo di allegato del messaggio non valido.');
    }
    if (!/^https:\/\/\S+$/.test(mediaUrl) || mediaUrl.length > 1000) {
      errors.push('Indirizzo dell’allegato del messaggio non valido.');
    }
  } else if (!text.trim()) {
    errors.push('Il messaggio è vuoto.');
  }
  return errors;
}

// Videochiamate (release 1.3.0 uno-a-uno; videochiamate di
// gruppo aggiunte dopo, su richiesta di Ivan): due forme di
// record nella stessa collezione «calls».
// - «singolo» (o kind assente): chiamante e chiamato diversi,
//   canale dedicato, stato tra quelli previsti; da chiusa il
//   motivo è obbligatorio e tra quelli previsti. Le chiamate
//   nuove portano anche «participantIds» = [chiamante, chiamato]
//   (serve alla query di rilevamento in arrivo in cloud); i
//   record vecchi senza il campo restano validi.
// - «gruppo»: chi crea è il chiamante; i partecipanti sono in
//   «participantIds» (almeno 3 persone diverse, creatore incluso);
//   «calleeId» resta vuoto oppure è uno dei partecipanti (nelle
//   chiamate nate uno-a-uno e poi allargate); «joinedIds» (chi è
//   dentro in questo momento) e «declinedIds» (chi ha detto «non
//   ora») sono sottoinsiemi dei partecipanti.
const CALL_STATUSES = ['chiamata', 'in-corso', 'chiusa'];
const CALL_END_REASONS = ['rifiutata', 'nessuna-risposta', 'terminata', 'annullata'];
const CALL_KINDS = ['singolo', 'gruppo'];
function validateCall(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  const kind = String(data.kind || 'singolo');
  if (!CALL_KINDS.includes(kind)) errors.push('Tipo di chiamata non valido.');
  novitaRequired(data, 'callerId', 'Manca chi chiama.', errors);
  novitaRequired(data, 'channel', 'Manca il canale della chiamata.', errors);
  if (String(data.channel ?? '').length > 120) errors.push('Nome del canale troppo lungo.');
  const status = String(data.status || '');
  if (!CALL_STATUSES.includes(status)) errors.push('Stato della chiamata non valido.');
  if (status === 'chiusa' && !CALL_END_REASONS.includes(String(data.endReason || ''))) {
    errors.push('Motivo di chiusura della chiamata non valido.');
  }
  if (kind === 'gruppo') {
    const ids = Array.isArray(data.participantIds) ? data.participantIds.map(String) : [];
    if (ids.length < 3 || ids.some(p => !p.trim()) || new Set(ids).size !== ids.length) {
      errors.push('La videochiamata di gruppo deve avere almeno tre partecipanti diversi.');
    } else if (data.callerId && !ids.includes(String(data.callerId))) {
      errors.push('Chi crea la videochiamata di gruppo deve essere tra i partecipanti.');
    }
    if (data.calleeId && !ids.includes(String(data.calleeId))) {
      errors.push('Chi riceve la chiamata deve essere tra i partecipanti del gruppo.');
    }
    for (const field of ['joinedIds', 'declinedIds']) {
      if (data[field] === undefined) continue;
      const sub = Array.isArray(data[field]) ? data[field].map(String) : null;
      if (!sub || sub.some(p => !ids.includes(p))) {
        errors.push(`Elenco «${field}» della chiamata di gruppo non valido.`);
      }
    }
    return errors;
  }
  novitaRequired(data, 'calleeId', 'Manca chi riceve la chiamata.', errors);
  if (data.callerId && data.calleeId && String(data.callerId) === String(data.calleeId)) {
    errors.push('Non puoi videochiamare te stesso.');
  }
  // Partecipanti in forma elenco (correzione squillo del
  // 2026-12-28 sera): le chiamate nuove li portano sempre, perché
  // il rilevamento in arrivo in cloud passa dalla query su
  // «participantIds». I record vecchi senza il campo restano
  // validi (sono chiamate morte da tempo); se il campo c'è, deve
  // essere esattamente [chi chiama, chi riceve], nello stesso
  // ordine in cui lo scrive il servizio chiamate.
  if (data.participantIds !== undefined) {
    const ids = Array.isArray(data.participantIds) ? data.participantIds.map(String) : null;
    if (!ids || ids.length !== 2 || ids[0] !== String(data.callerId || '') || ids[1] !== String(data.calleeId || '')) {
      errors.push('Elenco partecipanti della chiamata non valido.');
    }
  }
  if (data.participantNames !== undefined
    && (typeof data.participantNames !== 'object' || data.participantNames === null || Array.isArray(data.participantNames))) {
    errors.push('Nomi dei partecipanti della chiamata non validi.');
  }
  return errors;
}

// Regali virtuali nelle dirette: il catalogo dei regali (id e costo
// in monete) vive in src/live.js (GIFT_CATALOG); qui si valida la
// forma del record: chi manda, chi riceve, quale diretta, quale
// regalo e quante monete.
function validateGift(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'fromId', 'Manca chi manda il regalo.', errors);
  novitaRequired(data, 'toId', 'Manca chi riceve il regalo.', errors);
  novitaRequired(data, 'liveId', 'Manca la diretta del regalo.', errors);
  novitaRequired(data, 'giftId', 'Manca il regalo scelto.', errors);
  if (data.fromId && data.toId && String(data.fromId) === String(data.toId)) errors.push('Non puoi mandare un regalo a te stesso.');
  const coins = Number(data.coins);
  if (!Number.isInteger(coins) || coins <= 0 || coins > 100000) errors.push('Costo in monete del regalo non valido.');
  return errors;
}

// Registro monete (portafoglio interno): ogni movimento è una riga
// con delta positivo (accredito) o negativo (addebito); il saldo è
// la somma delle righe dell'utente. Nessun movimento si cancella.
function validateCoinEntry(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  novitaRequired(data, 'userId', 'Manca il proprietario delle monete.', errors);
  const delta = Number(data.delta);
  if (!Number.isInteger(delta) || delta === 0 || Math.abs(delta) > 1000000) errors.push('Movimento monete non valido.');
  const reasons = ['bonus-benvenuto', 'acquisto', 'regalo-inviato', 'regalo-ricevuto', 'ai-video', 'ai-rimborso'];
  if (!reasons.includes(String(data.reason || ''))) errors.push('Motivo del movimento monete non valido.');
  return errors;
}

const SHOP_LIMITS = { businessName: 120, productName: 80, productDescription: 300, priceCentsMax: 100000000, shippingCentsMax: 99999, photoUrl: 600 };
const AUCTION_DURATIONS_SEC = [60, 120, 300];
const AUCTION_MODES = ['fissa', 'prolungata'];
const AUCTION_STATUSES = ['aperta', 'chiusa'];
const AUCTION_OUTCOMES = ['venduta', 'riserva-non-raggiunta', 'nessuna-offerta'];

function validateLiveProduct(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.ownerId ?? '').trim()) errors.push('Prodotto senza venditore.');
  if (!String(data.name ?? '').trim()) errors.push('Dai un nome al prodotto.');
  if (String(data.name ?? '').length > SHOP_LIMITS.productName) errors.push(`Nome prodotto troppo lungo: massimo ${SHOP_LIMITS.productName} caratteri.`);
  if (!Number.isInteger(data.priceCents) || data.priceCents <= 0 || data.priceCents > SHOP_LIMITS.priceCentsMax) errors.push('Prezzo del prodotto non valido (in centesimi, maggiore di zero).');
  if (!Number.isInteger(data.shippingCents) || data.shippingCents < 0 || data.shippingCents > SHOP_LIMITS.shippingCentsMax) errors.push('Spedizione non valida: da 0,00 € (gratuita) a 999,99 €.');
  if (String(data.description ?? '').length > SHOP_LIMITS.productDescription) errors.push(`Descrizione troppo lunga: massimo ${SHOP_LIMITS.productDescription} caratteri.`);
  if (data.photoUrl !== undefined && data.photoUrl !== '' && (typeof data.photoUrl !== 'string' || data.photoUrl.length > SHOP_LIMITS.photoUrl || !/^https:\/\//.test(data.photoUrl))) errors.push('Foto del prodotto non valida (serve un indirizzo https).');
  return errors;
}

function validateLiveAuction(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.sellerId ?? '').trim()) errors.push('Asta senza venditore.');
  if (!String(data.liveId ?? '').trim()) errors.push('Asta senza diretta.');
  if (!String(data.productId ?? '').trim()) errors.push('Asta senza prodotto.');
  if (!String(data.productName ?? '').trim()) errors.push('Asta senza nome prodotto.');
  if (!Number.isInteger(data.startPriceCents) || data.startPriceCents <= 0) errors.push('Prezzo di partenza non valido.');
  if (!Number.isInteger(data.minRaiseCents) || data.minRaiseCents <= 0) errors.push('Rilancio minimo non valido.');
  if (!Number.isInteger(data.shippingCents) || data.shippingCents < 0 || data.shippingCents > SHOP_LIMITS.shippingCentsMax) errors.push('Spedizione asta non valida.');
  if (!AUCTION_DURATIONS_SEC.includes(data.durationSec)) errors.push('Durata asta non valida: 60, 120 o 300 secondi.');
  if (!AUCTION_MODES.includes(data.mode)) errors.push('Tipo di asta non valido: fissa o prolungata.');
  if (data.reserveCents !== undefined && data.reserveCents !== null && (!Number.isInteger(data.reserveCents) || data.reserveCents <= 0)) errors.push('Prezzo di riserva non valido.');
  if (data.status !== undefined && !AUCTION_STATUSES.includes(data.status)) errors.push('Stato asta non valido.');
  if (data.outcome !== undefined && data.outcome !== null && !AUCTION_OUTCOMES.includes(data.outcome)) errors.push('Esito asta non valido.');
  if (data.highestBidCents !== undefined && data.highestBidCents !== null && (!Number.isInteger(data.highestBidCents) || data.highestBidCents <= 0)) errors.push('Migliore offerta non valida.');
  return errors;
}

const ORDER_STATUSES = ['in-attesa', 'pagato', 'scaduto', 'spedito'];

function validateOrder(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.buyerId ?? '').trim()) errors.push('Ordine senza compratore.');
  if (!String(data.sellerId ?? '').trim()) errors.push('Ordine senza venditore.');
  if (!String(data.productName ?? '').trim()) errors.push('Ordine senza prodotto.');
  if (!Number.isInteger(data.priceCents) || data.priceCents <= 0) errors.push('Prezzo ordine non valido.');
  if (!Number.isInteger(data.shippingCents) || data.shippingCents < 0 || data.shippingCents > SHOP_LIMITS.shippingCentsMax) errors.push('Spedizione ordine non valida.');
  if (!Number.isInteger(data.feeCents) || data.feeCents < 0) errors.push('Commissione ordine non valida.');
  if (!Number.isInteger(data.netCents) || data.netCents < 0) errors.push('Netto venditore non valido.');
  if (data.status !== undefined && !ORDER_STATUSES.includes(data.status)) errors.push('Stato ordine non valido.');
  return errors;
}

function validateAuctionBid(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.bidderId ?? '').trim()) errors.push('Offerta senza offerente.');
  if (!Number.isInteger(data.amountCents) || data.amountCents <= 0) errors.push('Importo offerta non valido.');
  return errors;
}

const DATA_VALIDATORS = { jobPosts: validateJobPost, marketItems: validateMarketItem, reviews: validateReview, messages: validateMessage, follows: validateFollow, notifications: validateNotification, stories: validateStory,
  questions: validateQuestion, groups: validateGroup, shiftSwaps: validateShiftSwap, sosRequests: validateSosRequest, priceItems: validatePriceItem, colleagueSearches: validateColleagueSearch, mentorOffers: validateMentorOffer, nightPosts: validateNightPost, challenges: validateChallenge, radioPosts: validateRadioPost, lessons: validateLesson, familyStories: validateFamilyStory, fairEvents: validateFairEvent, beforeAfter: validateBeforeAfter, tricks: validateTrick, badges: validateBadge, referrals: validateReferral, photoVotes: validatePhotoVote,
  gameResults: validateGameResult, gifts: validateGift, coinLedger: validateCoinEntry, gameChallenges: validateGameChallenge, aiVideos: validateAiVideo,
  conversations: validateConversation, calls: validateCall, liveProducts: validateLiveProduct, liveAuctions: validateLiveAuction, orders: validateOrder };

// Validatore per nome di collezione, anche per i nomi dinamici
// delle sottocollezioni (messaggi delle conversazioni private).
function dataValidatorFor(name) {
  if (DATA_VALIDATORS[name]) return DATA_VALIDATORS[name];
  if (isChatMessagesCollection(name)) return validateChatMessage;
  if (isAuctionBidsCollection(name)) return validateAuctionBid;
  return null;
}
function isKnownCollection(name) {
  return DATA_COLLECTIONS.includes(name) || isChatMessagesCollection(name) || isAuctionBidsCollection(name);
}

function sanitizeDataStore(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const clean = {};
  for (const name of DATA_COLLECTIONS) {
    const items = Array.isArray(source[name]) ? source[name] : [];
    clean[name] = items.filter(item => item && typeof item === 'object' && !Array.isArray(item) && typeof item.id === 'string' && item.id);
  }
  // Sottocollezioni dinamiche (messaggi delle chat private): si
  // conservano le chiavi riconosciute dallo schema dedicato.
  for (const name of Object.keys(source)) {
    if (isChatMessagesCollection(name) || isAuctionBidsCollection(name)) {
      const items = Array.isArray(source[name]) ? source[name] : [];
      clean[name] = items.filter(item => item && typeof item === 'object' && !Array.isArray(item) && typeof item.id === 'string' && item.id);
    }
  }
  return clean;
}

function createDataStore(storage) {
  const backend = storage || (() => {
    try { if (globalThis.localStorage) return globalThis.localStorage; } catch { /* senza localStorage */ }
    const map = new Map();
    return { getItem: k => (map.has(k) ? map.get(k) : null), setItem: (k, v) => { map.set(k, String(v)); }, removeItem: k => { map.delete(k); } };
  })();
  const load = () => {
    try { return sanitizeDataStore(JSON.parse(backend.getItem(DATA_STORAGE_KEY) || '{}')); }
    catch { return sanitizeDataStore({}); }
  };
  const save = data => backend.setItem(DATA_STORAGE_KEY, JSON.stringify(data));
  const checkCollection = name => { if (!isKnownCollection(name)) throw new Error(`Collezione sconosciuta: ${name}`); };
  const rows = (data, collection) => {
    if (!Array.isArray(data[collection])) data[collection] = [];
    return data[collection];
  };

  return {
    collections: [...DATA_COLLECTIONS],

    insert(collection, record) {
      checkCollection(collection);
      const validator = dataValidatorFor(collection);
      const errors = validator ? validator(record) : [];
      if (errors.length) return { ok: false, errors };
      const data = load();
      const now = new Date().toISOString();
      const item = { ...(record || {}), id: (record && typeof record.id === 'string' && record.id) || dataId(collection), createdAt: (record && record.createdAt) || now, updatedAt: now };
      rows(data, collection).unshift(item);
      save(data);
      return { ok: true, errors: [], item };
    },

    getById(collection, id) {
      checkCollection(collection);
      return (load()[collection] || []).find(item => item.id === id) || null;
    },

    list(collection) {
      checkCollection(collection);
      return [...(load()[collection] || [])];
    },

    query(collection, predicate) {
      checkCollection(collection);
      const items = load()[collection] || [];
      return typeof predicate === 'function' ? items.filter(predicate) : [...items];
    },

    update(collection, id, patch) {
      checkCollection(collection);
      const data = load();
      const items = rows(data, collection);
      const index = items.findIndex(item => item.id === id);
      if (index < 0) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = { ...items[index], ...(patch || {}), id, updatedAt: new Date().toISOString() };
      const validator = dataValidatorFor(collection);
      const errors = validator ? validator(next) : [];
      if (errors.length) return { ok: false, errors };
      items[index] = next;
      save(data);
      return { ok: true, errors: [], item: next };
    },

    remove(collection, id) {
      checkCollection(collection);
      const data = load();
      const before = (data[collection] || []).length;
      data[collection] = (data[collection] || []).filter(item => item.id !== id);
      if (data[collection].length === before) return { ok: false, errors: ['Elemento non trovato.'] };
      save(data);
      return { ok: true, errors: [] };
    },

    count(collection) {
      checkCollection(collection);
      return (load()[collection] || []).length;
    },

    clearAll() {
      backend.removeItem(DATA_STORAGE_KEY);
      return { ok: true, errors: [] };
    }
  };
}

;
// Livello servizi ACCOUNT — fondamenta Blocco 1 della versione definitiva.
//
// Interfaccia unica verso il backend account:
//   register(input) / login(credenziali) / logout() / currentUser()
//   updateProfile(patch) / changePassword(...) / deleteAccount()
//
// Adapter attivo: LOCALE. Gli utenti sono salvati sul dispositivo
// (localStorage o memoria) e le password NON sono mai in chiaro: viene
// salvato solo hash SHA-256 con salt casuale per utente, calcolato lato
// client. Onestà tecnica: questo hash locale è una fondamenta, non è
// sicurezza da produzione. Quando Ivan crea il progetto Firebase, si
// scrive un adapter Firebase Auth con la stessa interfaccia e le
// schermate restano identiche; la sicurezza vera (hash lato server,
// verifica email, recupero password) la darà Firebase.

const ACCOUNT_STORAGE_KEY = 'mani-nel-mondo-account-v1';

const ACCOUNT_LIMITS = { name: 60, occupation: 80, country: 80, bio: 280, passwordMin: 8, passwordMax: 128 };

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: key => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => { map.set(key, String(value)); },
    removeItem: key => { map.delete(key); }
  };
}

function accountDefaultStorage() {
  try { if (globalThis.localStorage) return globalThis.localStorage; } catch { /* ambiente senza localStorage */ }
  return createMemoryStorage();
}

function accountNormalizeEmail(value) {
  return String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
}

function accountRandomHex(bytes) {
  const size = bytes || 16;
  const cryptoObj = globalThis.crypto;
  if (cryptoObj?.getRandomValues) {
    const data = new Uint8Array(size);
    cryptoObj.getRandomValues(data);
    return [...data].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let out = '';
  for (let i = 0; i < size * 2; i++) out += Math.floor(Math.random() * 16).toString(16);
  return out;
}

async function accountSha256Hex(text) {
  const subtle = globalThis.crypto?.subtle;
  if (subtle?.digest) {
    const buffer = await subtle.digest('SHA-256', new TextEncoder().encode(text));
    return [...new Uint8Array(buffer)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  // Ripiego non crittografico, solo per ambienti senza WebCrypto:
  // NON usare come sicurezza, serve a non salvare mai testo in chiaro.
  let h = 0x811c9dc5;
  const input = String(text);
  let out = '';
  for (let round = 0; round < 4; round++) {
    for (let i = 0; i < input.length; i++) {
      h ^= input.charCodeAt(i) + round;
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    out += h.toString(16).padStart(8, '0');
  }
  return out;
}

async function accountHashPassword(password, salt) {
  return accountSha256Hex(`${salt}:${String(password ?? '')}`);
}

function validateRegistration(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  const name = String(data.name ?? '').trim();
  const email = accountNormalizeEmail(data.email);
  const password = String(data.password ?? '');
  const passwordConfirm = String(data.passwordConfirm ?? '');
  if (!name) errors.push('Inserisci il tuo nome.');
  if (name.length > ACCOUNT_LIMITS.name) errors.push(`Nome troppo lungo: massimo ${ACCOUNT_LIMITS.name} caratteri.`);
  if (!email) errors.push('Inserisci la tua email.');
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.push('Email non valida: controlla il formato.');
  if (!String(data.occupation ?? '').trim()) errors.push('Scegli o scrivi il tuo mestiere.');
  if (String(data.occupation ?? '').length > ACCOUNT_LIMITS.occupation) errors.push(`Mestiere troppo lungo: massimo ${ACCOUNT_LIMITS.occupation} caratteri.`);
  if (!String(data.country ?? '').trim()) errors.push('Scegli il tuo Paese.');
  if (String(data.country ?? '').length > ACCOUNT_LIMITS.country) errors.push(`Paese troppo lungo: massimo ${ACCOUNT_LIMITS.country} caratteri.`);
  if (password.length < ACCOUNT_LIMITS.passwordMin) errors.push(`Password troppo corta: minimo ${ACCOUNT_LIMITS.passwordMin} caratteri.`);
  if (password.length > ACCOUNT_LIMITS.passwordMax) errors.push(`Password troppo lunga: massimo ${ACCOUNT_LIMITS.passwordMax} caratteri.`);
  if (passwordConfirm && password !== passwordConfirm) errors.push('Le due password non coincidono.');
  return errors;
}

function validateLogin(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!accountNormalizeEmail(data.email)) errors.push('Inserisci la tua email.');
  if (!String(data.password ?? '')) errors.push('Inserisci la password.');
  return errors;
}

// Controllo di formato della partita IVA italiana (11 cifre con
// cifra di controllo): duplicato minimo locale per non creare
// cicli di importazione col modulo Shop.
function accountIsValidVat(value) {
  const vat = String(value ?? '').replace(/\s+/g, '');
  if (!/^\d{11}$/.test(vat)) return false;
  let total = 0;
  for (let i = 0; i < 10; i++) {
    const digit = Number(vat[i]);
    if (i % 2 === 0) total += digit;
    else { const doubled = digit * 2; total += doubled > 9 ? doubled - 9 : doubled; }
  }
  return (10 - (total % 10)) % 10 === Number(vat[10]);
}

function validateProfileUpdate(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (data.name !== undefined && !String(data.name).trim()) errors.push('Il nome non può essere vuoto.');
  if (String(data.name ?? '').length > ACCOUNT_LIMITS.name) errors.push(`Nome troppo lungo: massimo ${ACCOUNT_LIMITS.name} caratteri.`);
  if (String(data.occupation ?? '').length > ACCOUNT_LIMITS.occupation) errors.push(`Mestiere troppo lungo: massimo ${ACCOUNT_LIMITS.occupation} caratteri.`);
  if (String(data.country ?? '').length > ACCOUNT_LIMITS.country) errors.push(`Paese troppo lungo: massimo ${ACCOUNT_LIMITS.country} caratteri.`);
  if (String(data.bio ?? '').length > ACCOUNT_LIMITS.bio) errors.push(`Presentazione troppo lunga: massimo ${ACCOUNT_LIMITS.bio} caratteri.`);
  if (data.sellerBusinessName !== undefined && String(data.sellerBusinessName).length > 120) errors.push('Ragione sociale troppo lunga: massimo 120 caratteri.');
  if (data.sellerVat !== undefined && String(data.sellerVat).trim() && !accountIsValidVat(data.sellerVat)) errors.push('Partita IVA non valida: servono 11 cifre con cifra di controllo corretta.');
  if (data.sellerPlan !== undefined && !['', 'lancio_gratuito'].includes(data.sellerPlan)) errors.push('Piano commerciante non valido.');
  if (data.sellerActive !== undefined && typeof data.sellerActive !== 'boolean') errors.push('Stato commerciante non valido.');
  if (data.stripeAccountId !== undefined && String(data.stripeAccountId).length > 100) errors.push('Account Stripe non valido.');
  if (data.stripeOnboarded !== undefined && typeof data.stripeOnboarded !== 'boolean') errors.push('Stato pagamenti Stripe non valido.');
  if (data.pushToken !== undefined && String(data.pushToken).length > 4096) errors.push('Token notifiche push non valido.');
  return errors;
}

function accountCleanUser(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const strings = {};
  for (const key of ['id', 'email', 'name', 'occupation', 'country', 'bio', 'salt', 'passwordHash', 'createdAt', 'updatedAt', 'sellerBusinessName', 'sellerVat', 'sellerPlan', 'stripeAccountId', 'pushToken']) {
    if (typeof raw[key] === 'string') strings[key] = raw[key];
  }
  if (!strings.id || !strings.email || !strings.passwordHash || !strings.salt) return null;
  return { bio: '', occupation: '', country: '', sellerBusinessName: '', sellerVat: '', sellerPlan: '', stripeAccountId: '', ...strings, sellerActive: raw.sellerActive === true, stripeOnboarded: raw.stripeOnboarded === true };
}

function sanitizeAccountStore(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const users = (Array.isArray(source.users) ? source.users : []).map(accountCleanUser).filter(Boolean);
  const session = source.session && typeof source.session === 'object' && !Array.isArray(source.session)
    && typeof source.session.userId === 'string' && typeof source.session.token === 'string'
    ? { userId: source.session.userId, token: source.session.token, createdAt: typeof source.session.createdAt === 'string' ? source.session.createdAt : '' }
    : null;
  return { users, session };
}

function publicAccountUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    email: user.email,
    name: user.name,
    occupation: user.occupation || '',
    country: user.country || '',
    bio: user.bio || '',
    sellerActive: user.sellerActive === true,
    sellerBusinessName: user.sellerBusinessName || '',
    sellerVat: user.sellerVat || '',
    sellerPlan: user.sellerPlan || '',
    stripeAccountId: user.stripeAccountId || '',
    stripeOnboarded: user.stripeOnboarded === true,
    createdAt: user.createdAt || '',
    updatedAt: user.updatedAt || ''
  };
}

function createAccountService(storage = accountDefaultStorage()) {
  const load = () => {
    try { return sanitizeAccountStore(JSON.parse(storage.getItem(ACCOUNT_STORAGE_KEY) || '{}')); }
    catch { return { users: [], session: null }; }
  };
  const save = store => storage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(store));

  const findByEmail = (store, email) => store.users.find(u => u.email === accountNormalizeEmail(email));
  const sessionUser = store => (store.session ? store.users.find(u => u.id === store.session.userId) || null : null);
  const openSession = (store, userId) => {
    store.session = { userId, token: accountRandomHex(24), createdAt: new Date().toISOString() };
  };

  return {
    async register(input) {
      const errors = validateRegistration(input);
      if (errors.length) return { ok: false, errors };
      const store = load();
      const email = accountNormalizeEmail(input.email);
      if (findByEmail(store, email)) return { ok: false, errors: ['Esiste già un account con questa email su questo dispositivo.'] };
      const salt = accountRandomHex(16);
      const now = new Date().toISOString();
      const user = {
        id: `user-${Date.now()}-${accountRandomHex(6)}`,
        email,
        name: String(input.name).trim(),
        occupation: String(input.occupation).trim(),
        country: String(input.country).trim(),
        bio: '',
        salt,
        passwordHash: await accountHashPassword(input.password, salt),
        createdAt: now,
        updatedAt: now
      };
      store.users.push(user);
      openSession(store, user.id);
      save(store);
      return { ok: true, errors: [], user: publicAccountUser(user) };
    },

    async login(input) {
      const errors = validateLogin(input);
      if (errors.length) return { ok: false, errors };
      const store = load();
      const user = findByEmail(store, input.email);
      if (!user) return { ok: false, errors: ['Nessun account con questa email su questo dispositivo.'] };
      const hash = await accountHashPassword(input.password, user.salt);
      if (hash !== user.passwordHash) return { ok: false, errors: ['Password non corretta.'] };
      openSession(store, user.id);
      save(store);
      return { ok: true, errors: [], user: publicAccountUser(user) };
    },

    logout() {
      const store = load();
      store.session = null;
      save(store);
      return { ok: true, errors: [] };
    },

    currentUser() {
      return publicAccountUser(sessionUser(load()));
    },

    async updateProfile(patch) {
      const errors = validateProfileUpdate(patch);
      if (errors.length) return { ok: false, errors };
      const store = load();
      const user = sessionUser(store);
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      for (const key of ['name', 'occupation', 'country', 'bio', 'sellerBusinessName', 'sellerVat', 'sellerPlan', 'stripeAccountId', 'pushToken']) {
        if (patch[key] !== undefined) user[key] = String(patch[key]).trim();
      }
      if (patch.sellerActive !== undefined) user.sellerActive = patch.sellerActive === true;
      if (patch.stripeOnboarded !== undefined) user.stripeOnboarded = patch.stripeOnboarded === true;
      user.updatedAt = new Date().toISOString();
      save(store);
      return { ok: true, errors: [], user: publicAccountUser(user) };
    },

    async changePassword(input) {
      const store = load();
      const user = sessionUser(store);
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      const current = await accountHashPassword(input?.currentPassword, user.salt);
      if (current !== user.passwordHash) return { ok: false, errors: ['La password attuale non è corretta.'] };
      const next = String(input?.newPassword ?? '');
      if (next.length < ACCOUNT_LIMITS.passwordMin) return { ok: false, errors: [`Password troppo corta: minimo ${ACCOUNT_LIMITS.passwordMin} caratteri.`] };
      if (next.length > ACCOUNT_LIMITS.passwordMax) return { ok: false, errors: [`Password troppo lunga: massimo ${ACCOUNT_LIMITS.passwordMax} caratteri.`] };
      user.salt = accountRandomHex(16);
      user.passwordHash = await accountHashPassword(next, user.salt);
      user.updatedAt = new Date().toISOString();
      save(store);
      return { ok: true, errors: [] };
    },

    deleteAccount() {
      const store = load();
      const user = sessionUser(store);
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      store.users = store.users.filter(u => u.id !== user.id);
      store.session = null;
      save(store);
      return { ok: true, errors: [] };
    }
  };
}

;


// Livello servizi VIDEO — fondamenta Blocco 2 della versione definitiva.
//
// Struttura di caricamento e riproduzione dei video degli utenti:
// validazione del file, scheda video nell'archivio dati unico (Blocco 4),
// stati del video e riproduzione. Adapter attivo: LOCALE — il file resta
// sul dispositivo e viene riprodotto con un URL oggetto di sessione
// (createObjectURL), quindi il player nel feed è vero ma il video non
// lascia il telefono. Punto di innesto cloud dichiarato: l'adapter per
// lo spazio foto/video esterno qui sotto. Nota di stato (2026-12-26):
// Firebase Storage NON si usa, perché sul piano Spark non è attivabile
// (richiede Blaze con fatturazione); Ivan ha deciso «spazio gratuito a
// parte», così gli utenti pubblicano foto e video senza problemi e
// senza carta. Servizio consigliato: Cloudinary (vedi piano, Blocco 2).

const VIDEO_LIMITS = {
  maxBytes: 200 * 1024 * 1024,
  maxDurationSec: 300,
  mimeTypes: ['video/mp4', 'video/webm', 'video/quicktime', 'video/3gpp']
};

const VIDEO_STATES = ['locale', 'in-revisione', 'pubblico', 'nascosto'];

function validateVideoFile(meta) {
  const data = meta && typeof meta === 'object' ? meta : {};
  const errors = [];
  const type = String(data.type ?? '');
  if (!type.startsWith('video/')) errors.push('Scegli un file video valido.');
  if (type.startsWith('video/') && VIDEO_LIMITS.mimeTypes.length && !VIDEO_LIMITS.mimeTypes.includes(type) && type !== '') {
    // Tipi video rari ma legittimi: avviso morbido, non blocco.
    if (!/^video\/[a-z0-9.+-]+$/i.test(type)) errors.push('Formato video non riconosciuto.');
  }
  const size = Number(data.size);
  if (!Number.isFinite(size) || size <= 0) errors.push('Dimensione del video non valida.');
  if (Number.isFinite(size) && size > VIDEO_LIMITS.maxBytes) errors.push('Video troppo grande: massimo 200 MB.');
  const duration = Number(data.durationSec);
  if (data.durationSec !== undefined && (!Number.isFinite(duration) || duration <= 0)) errors.push('Durata del video non valida.');
  if (Number.isFinite(duration) && duration > VIDEO_LIMITS.maxDurationSec) errors.push('Video troppo lungo: massimo 5 minuti.');
  return errors;
}

// SPAZIO FOTO/VIDEO ESTERNO — adapter per un servizio gratuito a parte.
//
// Interfaccia unica: upload(file, meta) -> { ok, remoteUrl, publicId }
// e remove(remoteId). Adapter preparato: Cloudinary, scelto perché il
// suo piano gratuito è fatto per foto e video brevi di un social
// (caricamento diretto dall'app con preset non firmato, consegna da
// rete CDN, anteprime e conversioni incluse) e per partire non chiede
// carta né fatturazione. I valori in EXTERNAL_MEDIA_CONFIG sono
// quelli VERI dell'account Cloudinary gratuito di Ivan (piano Free,
// 0 €, nessun pagamento), creato nella console del servizio:
// nome cloud «wdfsa7tx», preset di caricamento NON firmato
// «mani_unsigned», cartella «mani-nel-mondo». Con questi valori
// isExternalMediaConfigured() è true e i servizi media caricano
// foto e video sullo spazio esterno; nome cloud e preset non
// firmato sono valori pubblici di configurazione (il preset non
// firmato è fatto apposta per il caricamento diretto dall'app),
// non credenziali segrete.

const MEDIA_CONFIG_PLACEHOLDER = 'DA COMPILARE';

const EXTERNAL_MEDIA_CONFIG = {
  provider: 'cloudinary',
  cloudName: 'wdfsa7tx',
  uploadPreset: 'mani_unsigned',
  folder: 'mani-nel-mondo'
};

function isExternalMediaConfigured(config) {
  const data = config && typeof config === 'object' ? config : {};
  return ['cloudName', 'uploadPreset'].every(field => typeof data[field] === 'string' && data[field].trim() !== '' && !data[field].includes(MEDIA_CONFIG_PLACEHOLDER));
}

function createCloudinaryMediaStorage(config = EXTERNAL_MEDIA_CONFIG, fetchImpl) {
  const doFetch = fetchImpl || ((...args) => globalThis.fetch(...args));
  return {
    name: 'cloudinary',

    async upload(file, meta = {}) {
      if (!isExternalMediaConfigured(config)) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: servono nome cloud e preset di caricamento.'] };
      if (!file) return { ok: false, errors: ['Nessun file da caricare.'] };
      const form = new FormData();
      form.append('file', file);
      form.append('upload_preset', config.uploadPreset);
      if (meta.folder) form.append('folder', String(meta.folder));
      try {
        const response = await doFetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/auto/upload`, { method: 'POST', body: form });
        const payload = typeof response?.json === 'function' ? await response.json().catch(() => null) : null;
        if (!response?.ok || !payload?.secure_url) return { ok: false, errors: ['Caricamento non riuscito: riprova.'] };
        return { ok: true, errors: [], remoteUrl: payload.secure_url, publicId: payload.public_id || null, provider: 'cloudinary' };
      } catch { return { ok: false, errors: ['Connessione assente: il caricamento riesce quando sei online.'] }; }
    },

    async remove() {
      // La cancellazione remota richiede una firma lato server: dall'app
      // si scollega la scheda, la pulizia vera si fa nella console.
      return { ok: false, errors: ['La cancellazione remota si fa dalla console del servizio: qui scollego solo la scheda.'] };
    }
  };
}

function createUnconfiguredMediaStorage() {
  return {
    name: 'non-configurato',
    async upload() {
      return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: il file resta sul dispositivo.'] };
    },
    async remove() {
      return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato.'] };
    }
  };
}

const STORY_TTL_MS = 24 * 60 * 60 * 1000;
const STORY_MAX_VIDEO_SEC = 120;
const STORY_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

function storyExpiresAt(createdAt) {
  const start = new Date(createdAt || Date.now()).getTime();
  return new Date(start + STORY_TTL_MS).toISOString();
}

function isStoryExpired(story, now = new Date()) {
  if (!story?.expiresAt) return true;
  return new Date(story.expiresAt).getTime() <= new Date(now).getTime();
}

function validateStoryMedia(mediaType, fileMeta) {
  const data = fileMeta && typeof fileMeta === 'object' ? fileMeta : {};
  const errors = [];
  const type = String(data.type ?? '');
  if (mediaType === 'foto') {
    if (!type.startsWith('image/')) errors.push('Scegli una foto valida.');
    if (type.startsWith('image/') && !STORY_IMAGE_TYPES.includes(type)) errors.push('Formato foto non supportato: usa JPG, PNG o WebP.');
  } else if (mediaType === 'video') {
    errors.push(...validateVideoFile(data));
    if (Number.isFinite(Number(data.durationSec)) && Number(data.durationSec) > STORY_MAX_VIDEO_SEC) errors.push(`Video troppo lungo per una storia: massimo ${STORY_MAX_VIDEO_SEC} secondi.`);
  } else {
    errors.push('La storia deve essere una foto o un video.');
  }
  const size = Number(data.size);
  if (mediaType === 'foto' && Number.isFinite(size) && size > 25 * 1024 * 1024) errors.push('Foto troppo grande: massimo 25 MB.');
  return errors;
}

function createStoryService(dataStore, options = {}) {
  if (!dataStore) throw new Error('createStoryService richiede l’archivio dati unico (Blocco 4).');
  // URL oggetto di sessione per vedere le proprie storie su questo
  // dispositivo; con lo spazio esterno attivo diventa l'URL remoto.
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    createStory(input, fileMeta) {
      const mediaType = input?.mediaType;
      const errors = [...validateStoryMedia(mediaType, fileMeta || {})];
      if (!String(input?.ownerName ?? '').trim()) errors.push('Manca l’autore della storia.');
      if (String(input?.caption ?? '').length > 200) errors.push('Testo della storia troppo lungo: massimo 200 caratteri.');
      if (errors.length) return { ok: false, errors };
      const now = new Date();
      const result = dataStore.insert('stories', {
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        mediaType,
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        caption: String(input.caption || '').trim(),
        storage: 'dispositivo',
        remoteUrl: null,
        views: [],
        createdAt: now.toISOString(),
        expiresAt: storyExpiresAt(now)
      });
      return result;
    },

    attachLocalBlob(storyId, objectUrl) {
      if (!storyId || !objectUrl) return { ok: false, errors: ['Storia o anteprima mancanti.'] };
      if (!dataStore.getById('stories', storyId)) return { ok: false, errors: ['Storia non trovata.'] };
      sessionUrls.set(storyId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadStory(storyId, file) {
      const story = dataStore.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: la storia resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/storie' });
      if (!result.ok) return result;
      return dataStore.update('stories', storyId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null });
    },

    storyUrl(story) {
      if (!story) return null;
      if (story.remoteUrl) return story.remoteUrl;
      return sessionUrls.get(story.id) || null;
    },

    listActiveStories(now = new Date()) {
      return dataStore.list('stories').filter(story => !isStoryExpired(story, now));
    },

    listExpiredStories(now = new Date()) {
      return dataStore.list('stories').filter(story => isStoryExpired(story, now));
    },

    viewStory(storyId, viewerId) {
      const story = dataStore.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (isStoryExpired(story)) return { ok: false, errors: ['Questa storia è scaduta.'] };
      const viewer = String(viewerId || 'anonimo');
      const views = Array.isArray(story.views) ? story.views : [];
      if (views.includes(viewer)) return { ok: true, errors: [], item: story, viewCount: views.length };
      const updated = dataStore.update('stories', storyId, { views: [...views, viewer] });
      return { ok: true, errors: [], item: updated.item, viewCount: views.length + 1 };
    },

    storyViewCount(story) {
      return Array.isArray(story?.views) ? story.views.length : 0;
    },

    removeStory(storyId) {
      sessionUrls.delete(storyId);
      return dataStore.remove('stories', storyId);
    }
  };
}

function validateVideoRecord(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Inserisci un titolo per il video.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (data.state !== undefined && !VIDEO_STATES.includes(data.state)) errors.push('Stato video non valido.');
  if (data.hashtags !== undefined && !Array.isArray(data.hashtags)) errors.push('Hashtag del video non validi.');
  return errors;
}

function createMediaService(dataStore, options = {}) {
  if (!dataStore) throw new Error('createMediaService richiede l’archivio dati unico (Blocco 4).');
  // Registro di sessione: id video -> URL oggetto locale. Non viene
  // salvato: alla chiusura dell'app gli URL oggetto scadono, la scheda
  // video resta nell'archivio con stato "locale".
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    registerVideo(input, fileMeta) {
      // Musica scelta nel montaggio/creazione (catalogo in music.js):
      // id vuoto = nessuna musica; id sconosciuto = errore.
      const music = normalizeMusicSelection(input?.musicTrackId);
      const errors = [...validateVideoRecord(input), ...validateVideoFile(fileMeta || {}), ...(music.ok ? [] : music.errors)];
      if (errors.length) return { ok: false, errors };
      const record = {
        title: String(input.title).trim(),
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName || ''),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        hashtags: Array.isArray(input.hashtags) ? input.hashtags.map(t => String(t)).filter(Boolean) : extractHashtags(input.title),
        musicTrackId: music.musicTrackId,
        musicTitle: music.musicTitle,
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        state: 'locale',
        storage: 'dispositivo',
        remoteUrl: null
      };
      const result = dataStore.insert('videos', record);
      if (!result.ok) return result;
      return { ok: true, errors: [], item: result.item };
    },

    attachLocalBlob(videoId, objectUrl) {
      if (!videoId || !objectUrl) return { ok: false, errors: ['Video o anteprima mancanti.'] };
      if (!dataStore.getById('videos', videoId)) return { ok: false, errors: ['Scheda video non trovata.'] };
      sessionUrls.set(videoId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadVideo(videoId, file) {
      const video = dataStore.getById('videos', videoId);
      if (!video) return { ok: false, errors: ['Scheda video non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: il video resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/video' });
      if (!result.ok) return result;
      return dataStore.update('videos', videoId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null, state: 'in-revisione' });
    },

    playbackUrl(video) {
      if (!video) return null;
      if (video.remoteUrl) return video.remoteUrl;
      return sessionUrls.get(video.id) || null;
    },

    listVideos(filter) {
      const items = dataStore.list('videos');
      return typeof filter === 'function' ? items.filter(filter) : items;
    },

    setVideoState(videoId, state) {
      if (!VIDEO_STATES.includes(state)) return { ok: false, errors: ['Stato video non valido.'] };
      return dataStore.update('videos', videoId, { state });
    },

    removeVideo(videoId) {
      sessionUrls.delete(videoId);
      return dataStore.remove('videos', videoId);
    }
  };
}

;
// ------------------------------------------------------------------
// MUSICA NEI VIDEO — catalogo di sottofondi liberi (release 1.3.2,
// richiesta di Ivan e Laura del 2026-12-29).
//
// Come funziona, in breve:
// - nel flusso di creazione/montaggio del video l'utente sceglie
//   «Aggiungi musica» e uno dei brani del catalogo (o nessuno);
// - i brani sono file dell'app (assets/music/), loop brevi di 24 s,
//   liberi da diritti con attribuzione CC BY 4.0 (Kevin MacLeod,
//   incompetech.com — licenze in assets/music/LICENZE.md);
// - la scheda video salva musicTrackId e musicTitle; nel player del
//   feed la traccia suona sotto il video (elemento audio in loop
//   sincronizzato con play/pausa del video), con pulsante dedicato
//   per silenziare SOLO la musica;
// - il mix avviene nel player, non riscrive il file video: il video
//   originale resta intatto e la scelta si può cambiare/togliere.
//
// Modulo puro + funzioni di appoggio al player: collaudabile senza
// rete né DOM vero (gli elementi audio/video sono iniettabili).
// ------------------------------------------------------------------

const MUSIC_TRACKS = [
  {
    id: 'turno-calmo',
    title: 'Turno calmo',
    originalTitle: 'Local Forecast - Elevator',
    mood: 'Calma, da sottofondo di lavoro',
    src: 'assets/music/turno-calmo.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'atmosfera',
    title: 'Atmosfera',
    originalTitle: 'Wallpaper',
    mood: 'Leggera e moderna',
    src: 'assets/music/atmosfera.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'energia-giocosa',
    title: 'Energia giocosa',
    originalTitle: 'Itty Bitty 8 Bit',
    mood: 'Allegra, stile videogioco',
    src: 'assets/music/energia-giocosa.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'positiva',
    title: 'Positiva',
    originalTitle: 'Carefree',
    mood: 'Serena e positiva',
    src: 'assets/music/positiva.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  }
];

function musicTrackById(trackId) {
  return MUSIC_TRACKS.find(t => t.id === String(trackId || '')) || null;
}

// Normalizza la scelta musicale di un video: id vuoto/null = nessuna
// musica (scelta valida); id presente ma sconosciuto = errore, così
// un catalogo cambiato non salva mai riferimenti rotti.
function normalizeMusicSelection(trackId) {
  if (trackId === undefined || trackId === null || String(trackId).trim() === '') {
    return { ok: true, errors: [], musicTrackId: '', musicTitle: '' };
  }
  const track = musicTrackById(trackId);
  if (!track) return { ok: false, errors: ['Brano musicale non presente nel catalogo dell’app.'] };
  return { ok: true, errors: [], musicTrackId: track.id, musicTitle: track.title };
}

// Crediti obbligatori della licenza CC BY, da mostrare dove l'app
// elenca i brani.
function musicCredits() {
  return MUSIC_TRACKS.map(t => `«${t.originalTitle}» di ${t.attribution} — Licensed under Creative Commons: By Attribution 4.0 License (http://creativecommons.org/licenses/by/4.0/)`);
}

// Collega una traccia musicale a un elemento video: la musica parte
// e si ferma con il video, ricomincia da capo a ogni play e va in
// loop. Ritorna il comando per silenziare/riattivare solo la musica.
// Funziona con elementi veri del DOM e con doppi di test.
function attachMusicToVideo(videoEl, audioEl, trackId) {
  const track = musicTrackById(trackId);
  if (!videoEl || !audioEl || !track) return null;
  audioEl.src = track.src;
  audioEl.loop = true;
  audioEl.preload = 'metadata';
  const onPlay = () => { audioEl.play?.()?.catch?.(() => {}); };
  const onPause = () => { audioEl.pause?.(); };
  const onEnded = () => { audioEl.pause?.(); if ('currentTime' in audioEl) audioEl.currentTime = 0; };
  videoEl.addEventListener?.('play', onPlay);
  videoEl.addEventListener?.('pause', onPause);
  videoEl.addEventListener?.('ended', onEnded);
  return {
    track,
    isMusicMuted: () => Boolean(audioEl.muted),
    toggleMusicMute() {
      audioEl.muted = !audioEl.muted;
      return audioEl.muted;
    },
    detach() {
      videoEl.removeEventListener?.('play', onPlay);
      videoEl.removeEventListener?.('pause', onPause);
      videoEl.removeEventListener?.('ended', onEnded);
      audioEl.pause?.();
    }
  };
}

;
// ------------------------------------------------------------------
// NOTIFICHE PUSH (FCM) — release 1.3.2, richiesta esplicita di Ivan
// del 2026-12-29.
//
// Lato app (questo modulo):
// - sull'app Android (Capacitor) chiede il permesso notifiche e
//   registra il dispositivo con il plugin Push Notifications;
// - il token del dispositivo viene salvato sul PROPRIO profilo
//   (campo pushToken): le regole Firestore permettono a ciascuno di
//   aggiornare solo il proprio profilo, quindi nessun cambio regole;
// - sul web o senza plugin non fa nulla e lo dichiara (best-effort:
//   le notifiche in app continuano a funzionare comunque).
//
// Lato server (token-server, rotta /push/send):
// - quando nasce una notifica in app (diretta che parte → seguaci;
//   sfida ricevuta → sfidato) l'app chiede al server di spedirla
//   anche come push ai token dei destinatari;
// - il server invia via FCM SOLO se è configurata la credenziale
//   Firebase Admin (variabile d'ambiente FIREBASE_SERVICE_ACCOUNT_JSON
//   su Render): senza, risponde available:false e non invia nulla
//   (gate pulito, nessun errore per l'utente).
//
// Il plugin è raggiunto in modo dinamico da window.Capacitor.Plugins:
// se in una build il plugin nativo non c'è, la registrazione si
// chiude in silenzio con motivo «plugin-assente».
// ------------------------------------------------------------------

const PUSH_SERVER_BASE = 'https://mani-token-server.onrender.com';

function capacitorPushPlugin(globalRef = globalThis) {
  try {
    return globalRef?.Capacitor?.Plugins?.PushNotifications || null;
  } catch { return null; }
}

function isNativeCapacitor(globalRef = globalThis) {
  try {
    return Boolean(globalRef?.Capacitor?.isNativePlatform?.());
  } catch { return false; }
}

// Registra il dispositivo per le push e salva il token sul profilo.
// Dipendenze iniettabili per i test: plugin, salvataggio token.
// Non lancia mai: ogni fallimento ritorna { ok:false, reason }.
async function registerPushToken({ plugin, saveToken, requestPermission = true } = {}) {
  const push = plugin || capacitorPushPlugin();
  if (!push) return { ok: false, reason: 'plugin-assente' };
  if (typeof saveToken !== 'function') return { ok: false, reason: 'salvataggio-mancante' };
  try {
    if (requestPermission && typeof push.requestPermissions === 'function') {
      const permission = await push.requestPermissions();
      if (permission && permission.receive && permission.receive !== 'granted') {
        return { ok: false, reason: 'permesso-negato' };
      }
    }
    const tokenPromise = new Promise(resolve => {
      let settled = false;
      const done = value => { if (!settled) { settled = true; resolve(value); } };
      push.addListener?.('registration', async token => {
        const value = typeof token === 'string' ? token : token?.value;
        if (!value) { done({ ok: false, reason: 'token-vuoto' }); return; }
        try {
          await saveToken(String(value));
          done({ ok: true, token: String(value) });
        } catch { done({ ok: false, reason: 'salvataggio-fallito' }); }
      });
      push.addListener?.('registrationError', () => done({ ok: false, reason: 'registrazione-fallita' }));
      setTimeout(() => done({ ok: false, reason: 'tempo-scaduto' }), 15000);
    });
    await push.register();
    return await tokenPromise;
  } catch {
    return { ok: false, reason: 'registrazione-fallita' };
  }
}

// Chiede al token server di spedire una push ai token indicati.
// Best-effort: rete assente, server senza credenziale FCM o errore
// qualsiasi → { sent: 0 } senza mai lanciare, perché la notifica
// in app esiste già e non deve dipendere dalla push.
async function sendPushViaServer({ tokens, title, body, data = {} }, { serverBase = PUSH_SERVER_BASE, fetchFn } = {}) {
  const list = [...new Set((tokens || []).map(t => String(t || '').trim()).filter(Boolean))];
  if (!list.length || !String(title || '').trim()) return { sent: 0, reason: 'dati-mancanti' };
  const doFetch = fetchFn || (typeof globalThis !== 'undefined' ? globalThis.fetch : null);
  if (!doFetch) return { sent: 0, reason: 'rete-non-disponibile' };
  try {
    const res = await doFetch(`${String(serverBase).replace(/\/+$/, '')}/push/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tokens: list, title: String(title), body: String(body || ''), data })
    });
    if (!res || !res.ok) return { sent: 0, reason: 'server-non-pronto' };
    const payload = await res.json().catch(() => null);
    return { sent: Number(payload?.sent) || 0, available: Boolean(payload?.available) };
  } catch {
    return { sent: 0, reason: 'server-non-raggiungibile' };
  }
}

// Token push dai profili dei destinatari (campo pushToken salvato
// alla registrazione): profili senza token vengono saltati.
function pushTokensOf(profiles) {
  return [...new Set((profiles || []).map(p => String(p?.pushToken || '').trim()).filter(Boolean))];
}

;
// CONFIGURAZIONE AGORA — provider streaming delle dirette (Blocco 3).
//
// Stato reale (2026-12-26): l'account Agora gratuito di Ivan ESISTE e
// il progetto «Mani nel Mondo» è stato creato nella Console Agora.
// Piano Free: 10.000 minuti di diretta gratuiti al mese, nessuna carta
// inserita. L'App ID qui sotto è quello ufficiale del progetto: è un
// valore pubblico di configurazione dell'app (identifica il progetto,
// come l'apiKey di Firebase), NON è una password.
//
// PUNTO TOKEN — dichiarato onestamente: nel progetto Agora è ATTIVO
// l'App Certificate, quindi l'autenticazione è «App ID + Token»: per
// entrare in un canale serve un token valido, senza token l'accesso
// viene rifiutato da Agora. Stato dei campi qui sotto:
//   - channel: segnaposto vuoto. Vuoto significa che il nome del
//     canale viene ricavato dall'identificativo della diretta
//     («mani-live-<id>»); si può fissare un nome qui per le prove.
//   - token: segnaposto vuoto. In produzione resta vuoto: i token li
//     serve il generatore (campo sotto). Si compila solo per prove
//     manuali con un token temporaneo da Console (vale 24 ore).
//   - tokenProviderUrl: PUBBLICATO (2026-12-26). Il generatore di
//     token lato server (cartella «token-server/» di questo
//     progetto, firma AccessToken2 con la libreria ufficiale
//     Agora, credenziali solo da variabili d'ambiente) è online
//     su Render: https://mani-token-server.onrender.com/token
//     (endpoint /token verificato funzionante, /health ok).
//     L'app chiede i token a quell'indirizzo e le dirette vere
//     partono per tutti. Il campo token statico resta vuoto:
//     i token li serve il generatore, mai scritti nel sorgente.

const AGORA_CONFIG_PLACEHOLDER = 'DA COMPILARE';

const AGORA_CONFIG = {
  appId: 'ad25e8bb0aff416995caeb50874d6cec',
  channel: '',
  token: '',
  tokenProviderUrl: 'https://mani-token-server.onrender.com/token',
  appCertificateEnabled: true
};

// ---------------------------------------------------------------------
// CONFIGURAZIONE DI PROVA — SOLO per la prima diretta vera di prova.
//
// Il campo token qui sotto è un SEGNAPOSTO VUOTO: il token temporaneo
// usato per la prova del 2026-12-26 (canale «mani-live-prova», uid 1001,
// token unico RTC+RTM generato dalla Console Agora) è stato rimosso
// dal sorgente e non viene versionato. Per rifare una prova va
// generato un token nuovo e inserito solo nella copia locale.
// NON è la configurazione definitiva e NON va usata in produzione:
// quella è AGORA_CONFIG qui sopra, con i token serviti dal generatore
// (tokenProviderUrl). Questa configurazione si passa a mano a
// createAgoraStreamingProvider solo per la prova; a prova conclusa,
// o a token scaduto, questo blocco va rimosso.
const AGORA_PROVA_UID = 1001;

// Spettatore della prova (videocall di verifica con Ivan spettatore):
// per entrare nel canale come spettatore serve un SECONDO token
// temporaneo, generato dalla Console Agora per un altro uid (1002),
// stesso canale «mani-live-prova». Anche qui il campo token è un
// SEGNAPOSTO VUOTO nel sorgente versionato: il token usato nella
// prova del 2026-12-26 è stato rimosso. Finché il campo token resta
// vuoto l'ingresso spettatore ripiega sul locale dichiarato
// «locale-simulato» con motivo «token-mancante»: la prova lato
// spettatore parte solo con un token nuovo inserito in copia locale.
const AGORA_PROVA_VIEWER_UID = 1002;

// Solo l'App ID è indispensabile per dire che Agora è collegato: il
// token ha il suo stato separato (agoraConfigStatus), perché con il
// certificato attivo una diretta vera parte solo con un token valido.
const AGORA_REQUIRED_FIELDS = ['appId'];

function agoraFieldReady(value) {
  return typeof value === 'string' && value.trim() !== '' && !value.includes(AGORA_CONFIG_PLACEHOLDER);
}

function isAgoraConfigured(config) {
  const data = config && typeof config === 'object' ? config : {};
  return AGORA_REQUIRED_FIELDS.every(field => agoraFieldReady(data[field]));
}

// Come si ottiene il token con questa configurazione:
//   'provider'     → da tokenProviderUrl (generatore in token-server/);
//   'statico'      → dal campo token (token temporaneo da Console);
//   'non-richiesto'→ certificato spento, si entra con il solo App ID;
//   'mancante'     → certificato attivo ma nessun token disponibile:
//                    le dirette vere NON possono partire e l'adapter
//                    ripiega sul locale dichiarato simulato.
function agoraTokenMode(config) {
  const data = config && typeof config === 'object' ? config : {};
  if (agoraFieldReady(data.tokenProviderUrl)) return 'provider';
  if (agoraFieldReady(data.token)) return 'statico';
  if (data.appCertificateEnabled === false) return 'non-richiesto';
  return 'mancante';
}

function agoraConfigStatus(config) {
  const data = config && typeof config === 'object' ? config : {};
  const missing = AGORA_REQUIRED_FIELDS.filter(field => !agoraFieldReady(data[field]));
  return { configured: missing.length === 0, missing, tokenMode: agoraTokenMode(data) };
}

;
// Livello servizi DIRETTE — fondamenta Blocco 3 della versione definitiva.
//
// Interfaccia del servizio dirette: creazione, stati (programmata ->
// in-diretta -> conclusa), commenti in tempo reale sull'archivio dati
// unico (Blocco 4). Lo streaming video vero passa da un provider
// dedicato tramite l'interfaccia StreamingProvider:
//   start(diretta) -> { streamId, playbackUrl, mode }
//   stop(diretta)  -> { ok }
// Adapter disponibili in questo file:
//   - LOCALE SIMULATO (predefinito): dichiara mode "locale-simulato",
//     nessun video viene trasmesso e playbackUrl è null.
//   - AGORA (createAgoraStreamingProvider): provider vero scelto da
//     Ivan, account gratuito attivo e App ID inserito in
//     src/agora-config.js. Senza token valido o senza rete ripiega
//     sull'adapter locale dichiarato: la simulazione è dichiarata
//     in app e nel risultato (campo fallback), mai nascosta.


const LIVE_STATES = ['programmata', 'in-diretta', 'conclusa'];

function validateLive(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (!String(data.title ?? '').trim()) errors.push('Dai un titolo alla diretta.');
  if (String(data.title ?? '').length > 90) errors.push('Titolo troppo lungo: massimo 90 caratteri.');
  if (!String(data.hostName ?? '').trim()) errors.push('Indica chi tiene la diretta.');
  if (data.state !== undefined && !LIVE_STATES.includes(data.state)) errors.push('Stato diretta non valido.');
  if (data.isSaleLive !== undefined && typeof data.isSaleLive !== 'boolean') errors.push('Tipo di diretta non valido.');
  if (data.showcaseProductId !== undefined && (typeof data.showcaseProductId !== 'string' || data.showcaseProductId.length > 200)) errors.push('Prodotto in vetrina non valido.');
  return errors;
}

function createLocalStreamingProvider() {
  return {
    name: 'locale-simulato',
    async start() {
      return { streamId: null, playbackUrl: null, mode: 'locale-simulato' };
    },
    async stop() {
      return { ok: true, mode: 'locale-simulato' };
    },
    // Nessun video locale da mostrare o filtrare nella simulazione.
    playLocalPreview() { return false; },
    setVideoFilter() { return false; }
  };
}

// ---------------------------------------------------------------------
// FILTRI VIDEO DELLA DIRETTA (completamento 2026-12-28).
// Preset di filtri/effetti applicati con CSS `filter` all'elemento
// che mostra il video (anteprima del conduttore e riproduzione sul
// dispositivo di chi guarda): l'effetto sul rendering locale è REALE
// e immediato. Limite tecnico dichiarato: il CSS non modifica il
// flusso codificato pubblicato verso Agora — per filtrare il flusso
// in uscita servirebbero le estensioni di elaborazione video di
// Agora, fuori da questo stack WebView. Due preset («cuori» e
// «festa») aggiungono un livello decorativo animato sopra il video:
// effetti locali gratuiti, generati sul dispositivo.
// ---------------------------------------------------------------------
const LIVE_VIDEO_FILTERS = [
  { id: 'nessuno', name: 'Nessuno', css: '', overlay: '' },
  { id: 'luminoso', name: 'Luminoso', css: 'brightness(1.25) contrast(1.05)', overlay: '' },
  { id: 'contrasto', name: 'Contrasto forte', css: 'contrast(1.35) saturate(1.1)', overlay: '' },
  { id: 'vivido', name: 'Colori vividi', css: 'saturate(1.6) contrast(1.05)', overlay: '' },
  { id: 'caldo', name: 'Toni caldi', css: 'sepia(0.35) saturate(1.2) brightness(1.05)', overlay: '' },
  { id: 'freddo', name: 'Toni freddi', css: 'hue-rotate(18deg) saturate(0.9) brightness(1.05)', overlay: '' },
  { id: 'seppia', name: 'Seppia', css: 'sepia(0.65)', overlay: '' },
  { id: 'biancoenero', name: 'Bianco e nero', css: 'grayscale(1) contrast(1.1)', overlay: '' },
  { id: 'cuori', name: 'Pioggia di cuori', css: '', overlay: 'cuori' },
  { id: 'festa', name: 'Festa', css: 'saturate(1.4)', overlay: 'festa' }
];

function liveVideoFilter(filterId) {
  return LIVE_VIDEO_FILTERS.find(f => f.id === filterId) || LIVE_VIDEO_FILTERS[0];
}

function liveVideoFilterCss(filterId) {
  return liveVideoFilter(filterId).css;
}

// Raffica di cuori delle reazioni: descrive `count` cuori animati
// (posizione, ritardo, dimensione, durata) senza toccare il DOM —
// la schermata li crea e li lascia salire. rng iniettabile per i test.
function heartBurst(count = 8, rng = Math.random) {
  const total = Math.max(1, Math.min(24, Math.floor(Number(count) || 0) || 1));
  return Array.from({ length: total }, (_, i) => ({
    id: i,
    left: Math.round(5 + rng() * 88),
    delay: Math.round(rng() * 350),
    size: Math.round(18 + rng() * 18),
    duration: Math.round(1500 + rng() * 1200)
  }));
}

// ---------------------------------------------------------------------
// REGALI VIRTUALI E MONETE (completamento 2026-12-28, modello deciso
// da Ivan: «I regali poi le persone le comprano. Io c'ho guadagno.»).
// Le monete si COMPRANO con denaro vero tramite Google Play Billing
// (prodotti in-app dell'account sviluppatore di Ivan, che incassa i
// proventi al netto della commissione Google) e si spendono per i
// regali ai creator durante le dirette. Il creator riceve le monete
// del regalo sul suo portafoglio e il regalo resta nel registro dei
// regali ricevuti del suo profilo.
// IN QUESTO PASSAGGIO NESSUN PAGAMENTO REALE È ATTIVO: l'acquisto è
// predisposto dietro il ponte «ManiPlayBilling» (vedi purchaseCoins).
// ---------------------------------------------------------------------
const GIFT_CATALOG = [
  { id: 'caffe', name: 'Un caffè', icon: '☕', coins: 10 },
  { id: 'applauso', name: 'Applauso', icon: '👏', coins: 20 },
  { id: 'cuore', name: 'Cuore grande', icon: '❤️', coins: 50 },
  { id: 'stella', name: 'Stella del mestiere', icon: '⭐', coins: 100 },
  { id: 'trofeo', name: 'Trofeo', icon: '🏆', coins: 250 },
  { id: 'corona', name: 'Corona del cantiere', icon: '👑', coins: 500 }
];

function giftById(giftId) {
  return GIFT_CATALOG.find(g => g.id === giftId) || null;
}

// Pacchetti di monete = prodotti in-app di Google Play Billing.
// productId è l'ID da creare IDENTICO in Play Console (Prodotti
// in-app) perché il ponte nativo lo ritrovi; priceLabel è solo
// indicativo in schermata: il prezzo vero lo mostra Google Play
// nella scheda di acquisto.
const COIN_PACKS = [
  { productId: 'mani_monete_120', coins: 120, priceLabel: '€ 0,99' },
  { productId: 'mani_monete_650', coins: 650, priceLabel: '€ 4,99' },
  { productId: 'mani_monete_1400', coins: 1400, priceLabel: '€ 9,99' },
  { productId: 'mani_monete_3000', coins: 3000, priceLabel: '€ 19,99' }
];

function coinPackById(productId) {
  return COIN_PACKS.find(p => p.productId === productId) || null;
}

// Monete di benvenuto: accreditate una sola volta, alla prima
// apertura del portafoglio, perché chiunque possa provare i regali
// prima di decidere se comprare un pacchetto.
const COIN_WELCOME_BONUS = 100;

// Servizio regali e portafoglio monete sull'archivio dati unico
// (collezioni gifts e coinLedger; i validatori sono in src/store.js).
function createGiftService(dataStore) {
  if (!dataStore) throw new Error('createGiftService richiede l’archivio dati unico.');
  const store = dataStore;

  async function ledger(userId) {
    const entries = await store.list('coinLedger');
    return entries.filter(e => String(e.userId) === String(userId));
  }

  async function balance(userId) {
    const entries = await ledger(userId);
    return entries.reduce((sum, e) => sum + (Number(e.delta) || 0), 0);
  }

  async function ensureWallet(userId) {
    const entries = await ledger(userId);
    if (!entries.length) {
      await store.insert('coinLedger', { userId: String(userId), delta: COIN_WELCOME_BONUS, reason: 'bonus-benvenuto', ref: 'benvenuto' });
    }
    return balance(userId);
  }

  async function listGiftsReceived(userId) {
    const all = await store.list('gifts');
    return all.filter(g => String(g.toId) === String(userId));
  }

  return {
    balance,
    ensureWallet,

    async ledger(userId) { return ledger(userId); },

    // Invia un regalo durante una diretta: controlla il saldo,
    // registra il regalo (registro del creator), addebita chi manda
    // e accredita chi riceve. Niente monete, niente regalo.
    async sendGift(input) {
      const gift = giftById(input?.giftId);
      if (!gift) return { ok: false, errors: ['Regalo non riconosciuto.'] };
      const fromId = String(input?.fromId || '');
      const toId = String(input?.toId || '');
      if (!fromId || !toId) return { ok: false, errors: ['Manca chi manda o chi riceve il regalo.'] };
      if (fromId === toId) return { ok: false, errors: ['Non puoi mandare un regalo a te stesso.'] };
      await ensureWallet(fromId);
      const available = await balance(fromId);
      if (available < gift.coins) return { ok: false, errors: [`Monete insufficienti: il regalo costa ${gift.coins} monete e ne hai ${available}.`] };
      const inserted = await store.insert('gifts', {
        fromId, fromName: String(input?.fromName || ''), toId, toName: String(input?.toName || ''),
        liveId: String(input?.liveId || ''), giftId: gift.id, giftName: gift.name, coins: gift.coins
      });
      if (!inserted.ok) return inserted;
      await store.insert('coinLedger', { userId: fromId, delta: -gift.coins, reason: 'regalo-inviato', ref: inserted.item.id });
      await store.insert('coinLedger', { userId: toId, delta: gift.coins, reason: 'regalo-ricevuto', ref: inserted.item.id });
      return { ok: true, errors: [], item: inserted.item, balance: await balance(fromId) };
    },

    listGiftsReceived,

    async listGiftsForLive(liveId) {
      const all = await store.list('gifts');
      return all.filter(g => String(g.liveId) === String(liveId));
    },

    // Registro riassuntivo per il profilo del creator: per tipo di
    // regalo, quante volte è arrivato e quante monete ha portato.
    async giftTotalsReceived(userId) {
      const received = await listGiftsReceived(userId);
      const byGift = new Map();
      for (const gift of received) {
        const row = byGift.get(gift.giftId) || { giftId: gift.giftId, name: gift.giftName || gift.giftId, count: 0, coins: 0 };
        row.count += 1;
        row.coins += Number(gift.coins) || 0;
        byGift.set(gift.giftId, row);
      }
      return [...byGift.values()].sort((a, b) => b.coins - a.coins);
    },

    // ACQUISTO MONETE — predisposto per Google Play Billing, NON
    // attivo in questo passaggio. Punto di integrazione: il livello
    // nativo Android (plugin Capacitor con la libreria Play Billing)
    // deve esporre globalThis.ManiPlayBilling.purchase(productId),
    // che apre la scheda di pagamento di Google Play e risolve
    // { ok: true, purchaseToken } a pagamento riuscito. Senza quel
    // ponte la funzione dichiara che gli acquisti non sono attivi e
    // NON accredita nulla. A ponte presente e pagamento riuscito,
    // accredita le monete del pacchetto nel registro (motivo
    // «acquisto», riferimento = ID prodotto).
    async purchaseCoins(productId, billingBridge) {
      const pack = coinPackById(productId);
      if (!pack) return { ok: false, active: false, errors: ['Pacchetto monete non riconosciuto.'] };
      const bridge = billingBridge || (typeof globalThis !== 'undefined' ? globalThis.ManiPlayBilling : null);
      if (!bridge || typeof bridge.purchase !== 'function') {
        return { ok: false, active: false, errors: ['Gli acquisti di monete non sono ancora attivi: saranno disponibili nell’app Android.'] };
      }
      const result = await bridge.purchase(pack.productId);
      if (!result || result.ok !== true) {
        return { ok: false, active: true, errors: (result && result.errors) || ['Pagamento non completato.'] };
      }
      return { ok: true, active: true, errors: [], pack, purchaseToken: result.purchaseToken || '' };
    },

    // Accredita un pacchetto già pagato (chiamata dalla schermata
    // SOLO dopo purchaseCoins riuscito col ponte Billing).
    async creditPurchasedPack(userId, productId, purchaseToken) {
      const pack = coinPackById(productId);
      if (!pack) return { ok: false, errors: ['Pacchetto monete non riconosciuto.'] };
      if (!String(purchaseToken || '').trim()) return { ok: false, errors: ['Prova di acquisto mancante: senza il token di Google Play le monete non vengono accreditate.'] };
      const inserted = await store.insert('coinLedger', { userId: String(userId), delta: pack.coins, reason: 'acquisto', ref: pack.productId, purchaseToken: String(purchaseToken || '') });
      if (!inserted.ok) return inserted;
      return { ok: true, errors: [], balance: await balance(userId) };
    }
  };
}

// ---------------------------------------------------------------------
// ADAPTER AGORA — streaming vero, stessa interfaccia StreamingProvider.
//
// L'SDK Web ufficiale di Agora (agora-rtc-sdk-ng, oggetto globale
// AgoraRTC) viene caricato in modo pigro dallo script ufficiale sulla
// rete CDN di Agora SOLO quando parte una diretta vera: la build non
// include l'SDK. Ripieghi dichiarati, mai errori bloccanti per le
// schermate — in ogni ripiego il risultato ha mode «locale-simulato»
// e il campo fallback con il motivo:
//   configurazione assente          -> «agora-non-configurato»
//   token mancante (certificato su) -> «token-mancante»
//   SDK non raggiungibile (no rete) -> «sdk-non-raggiungibile»
//   ingresso nel canale fallito     -> «connessione-agora-non-riuscita»
// playbackUrl resta null anche con Agora: gli spettatori guardano la
// diretta dentro l'app tramite lo stesso SDK (joinAsViewer), non
// esiste un indirizzo pubblico di riproduzione.
// Oltre a start/stop, per la schermata della diretta:
//   joinAsViewer(diretta, opzioni): entra come spettatore (ruolo
//     «audience»), non pubblica nulla e si sottoscrive ai flussi del
//     conduttore appena arrivano;
//   on(evento, gestore): eventi del canale «user-joined»,
//     «user-left», «user-published», «user-unpublished»;
//   getSession(): sessione corrente oppure null.
// opzioni di ingresso (start e joinAsViewer): uid, token (vince sulla
// configurazione), localElement (anteprima video del conduttore),
// remoteElement (video del conduttore per gli spettatori).

const AGORA_SDK_VERSION = '4.22.0';
const AGORA_SDK_URL = `https://download.agora.io/sdk/release/AgoraRTC_N-${AGORA_SDK_VERSION}.js`;

function agoraDefaultDocument() {
  try { return typeof document !== 'undefined' ? document : null; } catch { return null; }
}

function agoraSdkPresent() {
  const sdk = globalThis.AgoraRTC;
  return sdk && typeof sdk.createClient === 'function' ? sdk : null;
}

// Caricamento pigro dell'SDK dallo script ufficiale. Restituisce null
// se non c'è un documento (ambiente di prova), se la rete manca o se
// lo script fallisce: chi chiama ripiega sul locale dichiarato.
function loadAgoraSdk(doc = agoraDefaultDocument()) {
  const present = agoraSdkPresent();
  if (present) return Promise.resolve(present);
  if (!doc || typeof doc.createElement !== 'function') return Promise.resolve(null);
  return new Promise(resolve => {
    const script = doc.createElement('script');
    script.src = AGORA_SDK_URL;
    script.onload = () => resolve(agoraSdkPresent());
    script.onerror = () => resolve(null);
    (doc.head || doc.documentElement).appendChild(script);
  }).catch(() => null);
}

// Errori di accesso a telecamera/microfono (permesso negato dal
// browser, oppure dispositivi non disponibili): vanno distinti dagli
// altri guasti di connessione, perché per l'utente il rimedio è
// diverso (autorizzare i permessi nelle impostazioni del browser,
// non «riprovare e basta»). Restituisce il motivo di ripiego
// specifico, oppure null se l'errore non riguarda i media — 1.2.6.
function agoraMediaErrorReason(error) {
  const text = `${error?.name || ''} ${error?.code || ''} ${error?.message || ''}`;
  if (/notallowed|permission|denied/i.test(text)) return 'permessi-camera-microfono-negati';
  if (/notsupported|not supported|can_not_get_media|mediastream|getusermedia|notfound|no device/i.test(text)) return 'camera-microfono-non-disponibili';
  return null;
}

// Nome del canale di una diretta: quello fissato in configurazione,
// altrimenti ricavato dall'identificativo della diretta. Agora accetta
// lettere, cifre e pochi simboli, massimo 64 caratteri: gli altri
// caratteri vengono sostituiti con trattini.
function agoraChannelForLive(config, diretta) {
  const data = config && typeof config === 'object' ? config : {};
  const fixed = typeof data.channel === 'string' ? data.channel.trim() : '';
  const raw = fixed || `mani-live-${String(diretta?.id || diretta?.hostId || 'generale')}`;
  return raw.replace(/[^a-zA-Z0-9 !#$%&()+\-:;<=>.?@[\]^_`{|}~]/g, '-').slice(0, 64);
}

// Risoluzione del token secondo la configurazione (vedi
// src/agora-config.js): statico da Console, oppure dal generatore
// lato server (tokenProviderUrl: il generatore nella cartella
// «token-server/» del progetto è pubblicato su Render e il suo
// indirizzo è in configurazione), oppure nessun token se il
// certificato fosse spento. Se il generatore non risponde o non
// restituisce un token, il risultato è «token mancante» e chi chiama
// ripiega sul locale dichiarato simulato.
async function resolveAgoraToken(config, request, fetchImpl) {
  const mode = agoraTokenMode(config);
  if (mode === 'statico') return { ok: true, token: String(config.token).trim() };
  if (mode === 'non-richiesto') return { ok: true, token: null };
  if (mode === 'provider') {
    try {
      const response = await fetchImpl(String(config.tokenProviderUrl).trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // «channelName» è il nome atteso dal generatore in
        // token-server/; «channel» resta per compatibilità.
        body: JSON.stringify({ ...request, channelName: request.channel })
      });
      const payload = response && typeof response.json === 'function' ? await response.json().catch(() => null) : null;
      if (response && response.ok && payload && typeof payload.token === 'string' && payload.token.trim()) {
        return { ok: true, token: payload.token.trim() };
      }
    } catch { /* generatore non raggiungibile: trattato come token mancante */ }
  }
  return { ok: false, token: null };
}

function createAgoraStreamingProvider(config = AGORA_CONFIG, options = {}) {
  const cfg = config && typeof config === 'object' ? config : AGORA_CONFIG;
  const localFallback = createLocalStreamingProvider();
  const doFetch = options.fetchImpl || ((...args) => globalThis.fetch(...args));
  const listeners = new Map();
  let session = null;
  // Filtri video: il CSS scelto si applica agli elementi che
  // mostrano il video (anteprima locale e riproduzione remota su
  // questo dispositivo). Vedi LIVE_VIDEO_FILTERS per il limite
  // tecnico dichiarato (rendering locale, non flusso codificato).
  let videoFilterCss = '';
  const videoElements = { local: null, remote: null };
  function applyVideoFilter(element) {
    if (element && element.style) element.style.filter = videoFilterCss;
  }

  function emit(event, payload) {
    for (const handler of listeners.get(event) || []) {
      try { handler(payload); } catch { /* un gestore rotto non ferma la diretta */ }
    }
  }

  async function fallbackStart(diretta, reason) {
    const result = await localFallback.start(diretta);
    return { ...result, fallback: reason };
  }

  async function closeTracks(joined) {
    for (const track of [joined?.localAudioTrack, joined?.localVideoTrack]) {
      try { track?.stop?.(); } catch { /* traccia già chiusa */ }
      try { track?.close?.(); } catch { /* traccia già chiusa */ }
    }
  }

  async function leaveSession() {
    if (!session) return;
    const current = session;
    session = null;
    await closeTracks(current);
    try { await current.client.leave(); } catch { /* uscita già avvenuta */ }
  }

  async function joinSession(diretta, joinOptions = {}) {
    const role = joinOptions.role === 'audience' ? 'audience' : 'host';
    if (session) await leaveSession();
    if (!isAgoraConfigured(cfg)) return fallbackStart(diretta, 'agora-non-configurato');
    const channel = agoraChannelForLive(cfg, diretta);
    const uid = joinOptions.uid ?? diretta?.hostId ?? null;
    const tokenConfig = joinOptions.token ? { ...cfg, token: joinOptions.token } : cfg;
    const tokenResult = await resolveAgoraToken(tokenConfig, { channel, uid, role }, doFetch);
    if (!tokenResult.ok) return fallbackStart(diretta, 'token-mancante');
    const sdk = options.sdk || await (options.loadSdk ? options.loadSdk() : loadAgoraSdk());
    if (!sdk || typeof sdk.createClient !== 'function') return fallbackStart(diretta, 'sdk-non-raggiungibile');
    let joined = null;
    try {
      const client = sdk.createClient({ mode: 'live', codec: 'vp8' });
      joined = { client, channel, uid: null, role, localAudioTrack: null, localVideoTrack: null, remoteUsers: new Map() };
      client.on('user-joined', user => {
        joined.remoteUsers.set(user?.uid, user);
        emit('user-joined', { user, channel });
      });
      client.on('user-left', user => {
        joined.remoteUsers.delete(user?.uid);
        emit('user-left', { user, channel });
      });
      client.on('user-published', async (user, mediaType) => {
        joined.remoteUsers.set(user?.uid, user);
        try { await client.subscribe(user, mediaType); } catch { /* flusso non disponibile */ }
        if (mediaType === 'video' && joinOptions.remoteElement && user?.videoTrack) {
          try { user.videoTrack.play(joinOptions.remoteElement); videoElements.remote = joinOptions.remoteElement; applyVideoFilter(joinOptions.remoteElement); } catch { /* anteprima non disponibile */ }
        }
        if (mediaType === 'audio' && user?.audioTrack) {
          try { user.audioTrack.play(); } catch { /* audio non disponibile */ }
        }
        emit('user-published', { user, mediaType, channel });
      });
      client.on('user-unpublished', (user, mediaType) => {
        emit('user-unpublished', { user, mediaType, channel });
      });
      if (typeof client.setClientRole === 'function') await client.setClientRole(role);
      joined.uid = await client.join(cfg.appId, channel, tokenResult.token, uid);
      if (role === 'host') {
        // Conduttore: pubblica microfono e telecamera nel canale.
        // Se il browser nega i permessi (o non ha i dispositivi), il
        // ripiego dichiara il motivo specifico: la schermata lo
        // mostra all'utente, mai un fallimento muto — 1.2.6.
        try {
          joined.localAudioTrack = await sdk.createMicrophoneAudioTrack();
          joined.localVideoTrack = await sdk.createCameraVideoTrack();
        } catch (trackError) {
          const reason = agoraMediaErrorReason(trackError);
          await closeTracks(joined);
          try { await joined.client.leave(); } catch { /* mai entrato davvero */ }
          return fallbackStart(diretta, reason || 'connessione-agora-non-riuscita');
        }
        if (joinOptions.localElement && joined.localVideoTrack) {
          try { joined.localVideoTrack.play(joinOptions.localElement); videoElements.local = joinOptions.localElement; applyVideoFilter(joinOptions.localElement); } catch { /* anteprima non disponibile */ }
        }
        await client.publish([joined.localAudioTrack, joined.localVideoTrack]);
      }
      session = joined;
      return { streamId: channel, playbackUrl: null, mode: 'agora', channel, uid: joined.uid, role };
    } catch {
      if (joined) {
        await closeTracks(joined);
        try { await joined.client.leave(); } catch { /* mai entrato davvero */ }
      }
      return fallbackStart(diretta, 'connessione-agora-non-riuscita');
    }
  }

  return {
    name: 'agora',

    on(event, handler) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(handler);
      return () => listeners.get(event)?.delete(handler);
    },

    getSession() {
      if (!session) return null;
      return { channel: session.channel, uid: session.uid, role: session.role, remoteUsers: [...session.remoteUsers.values()] };
    },

    // Filtro video corrente (CSS) sugli elementi video di questa
    // sessione: si può cambiare anche a diretta in corso.
    setVideoFilter(css) {
      videoFilterCss = String(css || '');
      applyVideoFilter(videoElements.local);
      applyVideoFilter(videoElements.remote);
      return true;
    },

    getVideoFilter() { return videoFilterCss; },

    // Microfono e camera locali (videochiamate uno-a-uno, 1.3.0):
    // spegnere/riaccendere la traccia pubblicata nel canale.
    async setLocalAudioEnabled(enabled) {
      if (!session?.localAudioTrack || typeof session.localAudioTrack.setEnabled !== 'function') return false;
      try { await session.localAudioTrack.setEnabled(Boolean(enabled)); return true; } catch { return false; }
    },

    async setLocalVideoEnabled(enabled) {
      if (!session?.localVideoTrack || typeof session.localVideoTrack.setEnabled !== 'function') return false;
      try { await session.localVideoTrack.setEnabled(Boolean(enabled)); return true; } catch { return false; }
    },

    // Mostra (o rimostra) l'anteprima della telecamera del
    // conduttore nell'elemento dato, col filtro corrente applicato.
    playLocalPreview(element) {
      if (!session?.localVideoTrack || !element) return false;
      try {
        session.localVideoTrack.play(element);
        videoElements.local = element;
        applyVideoFilter(element);
        return true;
      } catch { return false; }
    },

    // StreamingProvider: avvio della diretta del conduttore.
    async start(diretta, joinOptions = {}) {
      return joinSession(diretta, { ...joinOptions, role: 'host' });
    },

    // Spettatore: entra nel canale senza pubblicare e si sottoscrive
    // ai flussi del conduttore (vedi evento «user-published»).
    async joinAsViewer(diretta, joinOptions = {}) {
      return joinSession(diretta, { ...joinOptions, role: 'audience' });
    },

    // StreamingProvider: chiusura. Senza sessione Agora (diretta
    // ripiegata sul locale) risponde l'adapter locale dichiarato.
    async stop() {
      if (!session) return localFallback.stop();
      await leaveSession();
      return { ok: true, mode: 'agora' };
    }
  };
}

function createLiveService(dataStore, streamingProvider = createLocalStreamingProvider(), options = {}) {
  if (!dataStore) throw new Error('createLiveService richiede l’archivio dati unico (Blocco 4).');
  const provider = streamingProvider || createLocalStreamingProvider();
  // Push best-effort (release 1.3.2): se l'app passa un pushSender,
  // ogni notifica «collega in diretta» viene anche spedita come
  // push FCM tramite il token server. Senza, solo notifica in app.
  const pushSender = typeof options.pushSender === 'function' ? options.pushSender : null;

  return {
    providerName: provider.name,

    // Filtri video e anteprima locale: inoltrati al provider di
    // streaming (Agora li applica agli elementi video; l'adapter
    // locale simulato dichiara false perché non c'è video).
    setVideoFilter(css) {
      return typeof provider.setVideoFilter === 'function' ? provider.setVideoFilter(css) : false;
    },

    playLocalPreview(element) {
      return typeof provider.playLocalPreview === 'function' ? provider.playLocalPreview(element) : false;
    },

    async startLive(input, joinOptions = {}) {
      const errors = validateLive(input);
      if (errors.length) return { ok: false, errors };
      const inserted = dataStore.insert('lives', {
        title: String(input.title).trim(),
        hostId: String(input.hostId || 'locale'),
        hostName: String(input.hostName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        state: 'programmata',
        isSaleLive: input.isSaleLive === true,
        showcaseProductId: '',
        streamId: null,
        playbackUrl: null,
        streamMode: provider.name,
        startedAt: null,
        endedAt: null
      });
      if (!inserted.ok) return inserted;
      const stream = await provider.start(inserted.item, joinOptions);
      const updated = dataStore.update('lives', inserted.item.id, {
        state: 'in-diretta',
        streamId: stream.streamId ?? null,
        playbackUrl: stream.playbackUrl ?? null,
        streamMode: stream.mode || provider.name,
        startedAt: new Date().toISOString()
      });
      const live = updated.item || inserted.item;
      // Notifiche «collega in diretta»: ogni seguace del conduttore
      // riceve una notifica nell'archivio dati. Nel cloud le stesse
      // notifiche diventeranno push (FCM) senza cambiare le schermate.
      const followers = dataStore.query('follows', f => f.followedId === live.hostId);
      for (const follow of followers) {
        dataStore.insert('notifications', {
          userId: follow.followerId,
          type: 'collega-in-diretta',
          liveId: live.id,
          hostId: live.hostId,
          hostName: live.hostName,
          text: `${live.hostName} è in diretta ora: «${live.title}».`,
          read: false
        });
        if (pushSender) {
          try {
            await pushSender({
              userId: follow.followerId,
              title: 'Mani nel Mondo — diretta ora',
              body: `${live.hostName} è in diretta ora: «${live.title}».`,
              data: { type: 'collega-in-diretta', liveId: live.id }
            });
          } catch { /* push mancata: la notifica in app resta */ }
        }
      }
      // streamMode e streamFallback viaggiano nel risultato: la
      // schermata deve poter dire all'utente se è davvero in onda
      // oppure se il video non è partito, e perché — 1.2.6.
      return { ok: true, errors: [], item: live, notificationsSent: followers.length, streamMode: live.streamMode, streamFallback: stream.fallback || null };
    },

    async endLive(liveId) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['La diretta non è in corso.'] };
      await provider.stop(live);
      const updated = dataStore.update('lives', liveId, { state: 'conclusa', endedAt: new Date().toISOString() });
      return { ok: true, errors: [], item: updated.item };
    },

    getLive(liveId) {
      return dataStore.getById('lives', liveId);
    },

    followColleague(followerId, followedId) {
      const existing = dataStore.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (existing.length) return { ok: true, errors: [], item: existing[0], alreadyFollowing: true };
      return dataStore.insert('follows', { followerId: String(followerId || ''), followedId: String(followedId || '') });
    },

    unfollowColleague(followerId, followedId) {
      const existing = dataStore.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (!existing.length) return { ok: false, errors: ['Non segui questo collega.'] };
      return dataStore.remove('follows', existing[0].id);
    },

    isFollowing(followerId, followedId) {
      return dataStore.query('follows', f => f.followerId === followerId && f.followedId === followedId).length > 0;
    },

    listFollowers(userId) {
      return dataStore.query('follows', f => f.followedId === userId);
    },

    listFollowing(userId) {
      return dataStore.query('follows', f => f.followerId === userId);
    },

    listNotifications(userId) {
      return dataStore.query('notifications', n => n.userId === userId);
    },

    unreadNotificationCount(userId) {
      return dataStore.query('notifications', n => n.userId === userId && !n.read).length;
    },

    markNotificationRead(notificationId) {
      return dataStore.update('notifications', notificationId, { read: true });
    },

    markAllNotificationsRead(userId) {
      const unread = dataStore.query('notifications', n => n.userId === userId && !n.read);
      for (const notification of unread) dataStore.update('notifications', notification.id, { read: true });
      return { ok: true, errors: [], count: unread.length };
    },

    listLives(stateFilter) {
      const items = dataStore.list('lives');
      return stateFilter ? items.filter(live => live.state === stateFilter) : items;
    },

    addLiveComment(liveId, input) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I commenti sono aperti solo durante la diretta.'] };
      return dataStore.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: String(input?.text || ''),
        liveId,
        kind: 'commento-diretta'
      });
    },

    listLiveComments(liveId) {
      // L'archivio restituisce dai più recenti: inverto per avere l'ordine
      // di arrivo, poi ordino per data (stabile: a pari data resta l'ordine
      // di arrivo, anche per commenti nello stesso millisecondo).
      // Solo i commenti veri: i sottotitoli della diretta viaggiano
      // nella stessa collezione ma con kind dedicato e NON devono
      // comparire tra i commenti.
      return dataStore.query('messages', message => message.liveId === liveId && message.kind !== 'sottotitolo-diretta')
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    },

    // Sottotitoli della diretta: il conduttore parla, il riconoscimento
    // vocale del suo dispositivo trascrive (vedi schermata in app.js) e
    // ogni frase finisce qui come messaggio con kind
    // «sottotitolo-diretta» e la lingua parlata (campo lang). Gli
    // spettatori leggono i sottotitoli da listLiveCaptions e li
    // traducono nella propria lingua con il servizio unico
    // (src/translate.js). Solo il conduttore può pubblicare
    // sottotitoli sulla propria diretta.
    addLiveCaption(liveId, input) {
      const live = dataStore.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I sottotitoli sono aperti solo durante la diretta.'] };
      if (String(input?.fromId || '') !== String(live.hostId)) return { ok: false, errors: ['Solo il conduttore può pubblicare i sottotitoli.'] };
      return dataStore.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: String(input?.text || ''),
        lang: String(input?.lang || 'it'),
        liveId,
        kind: 'sottotitolo-diretta'
      });
    },

    listLiveCaptions(liveId) {
      return dataStore.query('messages', message => message.liveId === liveId && message.kind === 'sottotitolo-diretta')
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    }
  };
}

;
// CONFIGURAZIONE FIREBASE — innesto cloud della versione definitiva.
//
// Stato reale (2026-12-26): il progetto Firebase «mani-nel-mondo» ESISTE
// (creato con l'account Google di Ivan, piano gratuito Spark).
// Servizi attivi nel progetto: Authentication (email/password) e
// Firestore (sede eur3, Europa, modalità di produzione).
// Firebase Storage NON è attivo: su Spark non si può attivare (richiede
// il piano Blaze con fatturazione). Per foto e video Ivan ha deciso
// «spazio gratuito a parte» (vedi src/media.js e il piano, Blocco 2):
// il campo storageBucket qui sotto è quello assegnato da Firebase alla
// registrazione dell'app Web, ma il servizio Storage resta spento
// finché il progetto è su Spark.
//
// CONFIGURAZIONE VERA INSERITA (2026-12-26): l'app Web «Mani nel Mondo
// Web» è stata registrata nella Console Firebase del progetto
// «mani-nel-mondo» e i valori qui sotto sono quelli ufficiali mostrati
// dalla Console. Sono chiavi pubbliche di configurazione dell'app (come
// in ogni app Firebase per il web): identificano il progetto, NON sono
// password e NON danno accesso da sole — la protezione vera sta nelle
// regole di sicurezza Firestore (file firestore.rules alla radice del
// progetto, da applicare in Console) e nelle regole di Authentication.
// Con questi valori isFirebaseConfigured() restituisce true e all'avvio
// l'app prepara il backend cloud (src/firebase.js).

const FIREBASE_CONFIG_PLACEHOLDER = 'DA COMPILARE dalla Console Firebase';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAoSAhBhdk1bUZoFKFLnlswPKWj94b00NA',
  authDomain: 'mani-nel-mondo.firebaseapp.com',
  projectId: 'mani-nel-mondo',
  storageBucket: 'mani-nel-mondo.firebasestorage.app',
  messagingSenderId: '238225398946',
  appId: '1:238225398946:web:284f9d655404d434b90bfb'
};

// Campi indispensabili per accendere l'innesto cloud (Auth + Firestore).
// storageBucket e messagingSenderId non sono richiesti: Storage resta
// fuori (spazio media esterno) e le push FCM arrivano in un passo dopo.
const FIREBASE_REQUIRED_FIELDS = ['apiKey', 'authDomain', 'projectId', 'appId'];

function isFirebaseConfigured(config) {
  const data = config && typeof config === 'object' ? config : {};
  return FIREBASE_REQUIRED_FIELDS.every(field => {
    const value = data[field];
    return typeof value === 'string' && value.trim() !== '' && !value.includes(FIREBASE_CONFIG_PLACEHOLDER);
  });
}

function firebaseConfigStatus(config) {
  const data = config && typeof config === 'object' ? config : {};
  const missing = FIREBASE_REQUIRED_FIELDS.filter(field => {
    const value = data[field];
    return typeof value !== 'string' || value.trim() === '' || value.includes(FIREBASE_CONFIG_PLACEHOLDER);
  });
  return { configured: missing.length === 0, missing };
}

;
// ADAPTER FIREBASE — innesto cloud della versione definitiva.
//
// Stato reale (2026-12-26): il progetto Firebase «mani-nel-mondo» esiste
// (piano Spark, account di Ivan). Authentication email/password ATTIVA,
// Firestore ATTIVO (eur3, produzione). Firebase Storage NON è attivo
// (su Spark richiede Blaze): foto e video vanno sullo spazio gratuito
// esterno preparato in src/media.js, non qui.
//
// Questo modulo mette gli adapter cloud DIETRO le stesse interfacce
// degli adapter locali:
// - createFirebaseAccountService: stessa interfaccia di src/account.js
//   (register/login/logout/currentUser/updateProfile/changePassword/
//   deleteAccount), con i profili salvati nella collezione «profiles»
//   di Firestore e le credenziali gestite da Firebase Auth.
// - createFirestoreDataStore: stessi nomi e stessi risultati di
//   src/store.js (insert/getById/list/query/update/remove/count/
//   clearAll, stesse collezioni e stessi validatori). Differenza
//   dichiarata: i metodi Firestore sono ASINCRONI (restituiscono
//   Promise), quelli locali sono sincroni.
// - createCloudMediaService / createCloudStoryService /
//   createCloudLiveService: versioni asincrone dei servizi di
//   src/media.js e src/live.js, costruite sull'adapter Firestore.
//   Stesse regole e stessi risultati dei servizi locali, ma ogni
//   metodo che tocca l'archivio restituisce una Promise. Le schermate
//   (src/app.js) attendono i servizi con await: con gli adapter
//   locali il comportamento resta identico, perché attendere un
//   valore già pronto non cambia il risultato.
//
// Attivazione: solo se la configurazione in src/firebase-config.js è
// compilata (isFirebaseConfigured). L'SDK Firebase (build «compat»
// ufficiale Google, versione in FIREBASE_SDK_VERSION) è INCLUSO
// nell'app: i file in src/vendor/ vengono caricati da index.html con
// tag script classici PRIMA del bundle, così nella WebView Android
// l'SDK è già presente all'avvio e non dipende dalla rete.
// loadFirebaseSdk resta come rete di sicurezza: se l'SDK locale
// manca, lo carica dagli script ufficiali Google (CDN gstatic).
// createBackendServices riprova l'inizializzazione più volte prima
// di dichiarare il cloud non raggiungibile: niente ripieghi
// silenziosi al primo intoppo.








const FIREBASE_SDK_VERSION = '10.12.5';

const FIREBASE_SDK_URLS = [
  `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app-compat.js`,
  `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-auth-compat.js`,
  `https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-firestore-compat.js`
];

function fbDefaultDocument() {
  try { return typeof document !== 'undefined' ? document : null; } catch { return null; }
}

function fbSdkPresent() {
  const sdk = globalThis.firebase;
  return sdk && typeof sdk.initializeApp === 'function' && typeof sdk.auth === 'function' && typeof sdk.firestore === 'function' ? sdk : null;
}

// Caricamento dell'SDK. La via normale è quella locale: index.html
// carica i file ufficiali da src/vendor/ prima del bundle e qui si
// trova l'SDK già pronto (globalThis.firebase). Se manca, si prova il
// caricamento pigro dagli script ufficiali Google (build «compat»).
// Restituisce null se non c'è un documento (ambiente test), se la
// rete manca o se lo script fallisce: mai un errore bloccante, chi
// chiama decide (createBackendServices riprova, poi dichiara il
// ripiego in modo visibile nelle schermate).
function loadFirebaseSdk(doc = fbDefaultDocument()) {
  const present = fbSdkPresent();
  if (present) return Promise.resolve(present);
  if (!doc || typeof doc.createElement !== 'function') return Promise.resolve(null);
  let chain = Promise.resolve();
  for (const url of FIREBASE_SDK_URLS) {
    chain = chain.then(() => new Promise(resolve => {
      const script = doc.createElement('script');
      script.src = url;
      script.async = false;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      (doc.head || doc.documentElement).appendChild(script);
    }));
  }
  return chain.then(() => fbSdkPresent()).catch(() => null);
}

// Inizializza app + Auth + Firestore. options.sdk e options.loadSdk
// sono i punti di innesto per i test (SDK finto, nessun accesso rete).
const initFirebase = async (config = FIREBASE_CONFIG, options = {}) => {
  if (!isFirebaseConfigured(config)) return null;
  const sdk = options.sdk || await (options.loadSdk ? options.loadSdk() : loadFirebaseSdk());
  if (!sdk || typeof sdk.initializeApp !== 'function') return null;
  try {
    const app = Array.isArray(sdk.apps) && sdk.apps.length ? sdk.app() : sdk.initializeApp(config);
    const auth = sdk.auth();
    // Persistenza della sessione ESPLICITA (release 1.2.6, riscontro
    // di Ivan: «l'app non mi memorizza email e password»). Il default
    // dell'SDK web è già la persistenza locale, ma finché non era
    // scritta nel codice non c'era garanzia su ogni ambiente
    // (WebView Android compresa): qui si imposta LOCAL — la sessione
    // resta sul dispositivo tra una chiusura e l'altra dell'app,
    // finché l'utente non esce con «Esci». Le credenziali vere e
    // proprie (email/password) le propone il browser/gestore
    // password dopo un accesso riuscito, grazie ai campi
    // autocomplete dei moduli; l'app non le salva mai da sé.
    try {
      const persistence = sdk.auth?.Auth?.Persistence?.LOCAL;
      if (persistence && typeof auth.setPersistence === 'function') await auth.setPersistence(persistence);
    } catch { /* persistenza non impostabile: l'SDK usa il suo default */ }
    return { app, auth, db: sdk.firestore() };
  } catch { return null; }
};

const FB_AUTH_ERRORS = {
  'auth/email-already-in-use': 'Esiste già un account con questa email.',
  'auth/invalid-email': 'Email non valida: controlla il formato.',
  'auth/weak-password': 'Password troppo debole: scegline una più lunga.',
  'auth/user-not-found': 'Nessun account con questa email.',
  'auth/wrong-password': 'Password non corretta.',
  'auth/invalid-credential': 'Email o password non corretti.',
  'auth/too-many-requests': 'Troppi tentativi: riprova tra qualche minuto.',
  'auth/network-request-failed': 'Connessione assente: riprova quando sei online.',
  'auth/requires-recent-login': 'Per sicurezza, esci e rientra prima di questa operazione.'
};

function fbAuthError(error) {
  const code = error && typeof error.code === 'string' ? error.code : '';
  const errors = [FB_AUTH_ERRORS[code] || 'Operazione non riuscita: riprova.'];
  // Diagnosi onesta (richiesta dopo il blocco del 2026-12-28): il
  // messaggio amichevole resta il primo, ma il codice vero dell'errore
  // viene conservato e mostrato come dettaglio tecnico, così un
  // eventuale nuovo blocco si capisce subito invece di restare un
  // generico «Connessione assente».
  if (code) errors.push(`Dettaglio tecnico: ${code}`);
  return errors;
}

function fbPublicProfile(uid, data, authUser) {
  const source = data && typeof data === 'object' ? data : {};
  return {
    id: uid,
    email: source.email || authUser?.email || '',
    name: source.name || authUser?.displayName || '',
    occupation: source.occupation || '',
    country: source.country || '',
    bio: source.bio || '',
    sellerActive: source.sellerActive === true,
    sellerBusinessName: source.sellerBusinessName || '',
    sellerVat: source.sellerVat || '',
    sellerPlan: source.sellerPlan || '',
    stripeAccountId: source.stripeAccountId || '',
    stripeOnboarded: source.stripeOnboarded === true,
    pushToken: source.pushToken || '',
    createdAt: source.createdAt || '',
    updatedAt: source.updatedAt || ''
  };
}

function createFirebaseAccountService(auth, db) {
  if (!auth || !db) throw new Error('createFirebaseAccountService richiede Auth e Firestore.');
  let cachedProfile = null;
  const profiles = () => db.collection('profiles');
  const authUser = () => auth.currentUser || null;

  const loadProfile = async uid => {
    const snap = await profiles().doc(uid).get();
    return snap && snap.exists ? fbPublicProfile(uid, snap.data()) : null;
  };

  // Lettura del profilo PROTETTA (correzione del login «muto» del
  // 2026-12-28): nella WebView la get() di Firestore può restare
  // appesa senza risolvere né rifiutare; senza un limite di tempo
  // login() non restituiva mai e la schermata restava ferma, senza
  // errori e senza entrare. Qui la lettura ha un timeout: oltre il
  // limite, o in caso di errore di lettura, si prosegue con il
  // profilo ricavato dai dati Auth e l'accesso si conclude comunque.
  const PROFILE_READ_TIMEOUT_MS = 9000;
  const loadProfileSafe = async (uid, authUser) => {
    let timer = null;
    try {
      const profile = await Promise.race([
        loadProfile(uid),
        new Promise(resolve => {
          timer = setTimeout(() => resolve(null), PROFILE_READ_TIMEOUT_MS);
          if (timer && typeof timer.unref === 'function') timer.unref();
        })
      ]);
      return profile || fbPublicProfile(uid, null, authUser);
    } catch {
      return fbPublicProfile(uid, null, authUser);
    } finally {
      if (timer) clearTimeout(timer);
    }
  };

  const service = {
    async register(input) {
      const errors = validateRegistration(input);
      if (errors.length) return { ok: false, errors };
      try {
        const credential = await auth.createUserWithEmailAndPassword(String(input.email).trim(), String(input.password));
        const user = credential.user;
        const now = new Date().toISOString();
        const profile = {
          email: String(input.email).trim().toLowerCase(),
          name: String(input.name).trim(),
          occupation: String(input.occupation).trim(),
          country: String(input.country).trim(),
          bio: '',
          createdAt: now,
          updatedAt: now
        };
        await profiles().doc(user.uid).set(profile);
        if (typeof user.updateProfile === 'function') await user.updateProfile({ displayName: profile.name });
        cachedProfile = fbPublicProfile(user.uid, profile, user);
        return { ok: true, errors: [], user: cachedProfile };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async login(input) {
      const errors = validateLogin(input);
      if (errors.length) return { ok: false, errors };
      try {
        const credential = await auth.signInWithEmailAndPassword(String(input.email).trim(), String(input.password));
        const user = credential.user;
        cachedProfile = await loadProfileSafe(user.uid, user);
        return { ok: true, errors: [], user: cachedProfile };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async logout() {
      try { await auth.signOut(); } catch { /* sessione già chiusa */ }
      cachedProfile = null;
      return { ok: true, errors: [] };
    },

    currentUser() {
      const user = authUser();
      if (!user) return null;
      if (cachedProfile && cachedProfile.id === user.uid) return cachedProfile;
      return fbPublicProfile(user.uid, null, user);
    },

    async updateProfile(patch) {
      const errors = validateProfileUpdate(patch);
      if (errors.length) return { ok: false, errors };
      const user = authUser();
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      const clean = {};
      for (const key of ['name', 'occupation', 'country', 'bio', 'sellerBusinessName', 'sellerVat', 'sellerPlan', 'stripeAccountId', 'pushToken']) {
        if (patch[key] !== undefined) clean[key] = String(patch[key]).trim();
      }
      if (patch.sellerActive !== undefined) clean.sellerActive = patch.sellerActive === true;
      if (patch.stripeOnboarded !== undefined) clean.stripeOnboarded = patch.stripeOnboarded === true;
      clean.updatedAt = new Date().toISOString();
      try {
        await profiles().doc(user.uid).set(clean, { merge: true });
        if (clean.name && typeof user.updateProfile === 'function') await user.updateProfile({ displayName: clean.name });
        cachedProfile = (await loadProfile(user.uid)) || fbPublicProfile(user.uid, { ...cachedProfile, ...clean }, user);
        return { ok: true, errors: [], user: cachedProfile };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async changePassword(input) {
      const user = authUser();
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      const next = String(input?.newPassword ?? '');
      if (next.length < 8) return { ok: false, errors: ['Password troppo corta: minimo 8 caratteri.'] };
      if (next.length > 128) return { ok: false, errors: ['Password troppo lunga: massimo 128 caratteri.'] };
      try {
        await user.updatePassword(next);
        return { ok: true, errors: [] };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    },

    async deleteAccount() {
      const user = authUser();
      if (!user) return { ok: false, errors: ['Devi prima accedere con il tuo account.'] };
      try {
        await profiles().doc(user.uid).delete();
        await user.delete();
        cachedProfile = null;
        return { ok: true, errors: [] };
      } catch (error) { return { ok: false, errors: fbAuthError(error) }; }
    }
  };

  // Elenco pubblico dei profili (per la Mappa dei mestieri e le
  // funzioni «Novità»): legge la collezione «profiles» e restituisce
  // i profili pubblici, senza dati sensibili.
  service.listProfiles = async () => {
    const snap = await profiles().get();
    const out = [];
    if (snap && typeof snap.forEach === 'function') {
      snap.forEach(doc => out.push(fbPublicProfile(doc.id, typeof doc.data === 'function' ? doc.data() : {})));
    }
    return out;
  };

  // Ripristino della sessione al riavvio: Firebase Auth conserva la
  // sessione sul dispositivo ma la rende disponibile in modo
  // ASINCRONO (onAuthStateChanged). Senza questo aggancio,
  // currentUser() letto troppo presto restituisce null e il cancello
  // «solo iscritti» rimanda alla schermata di accesso anche chi è
  // già dentro. Qui si tiene aggiornato il profilo in cache e si
  // avvisano le schermate quando la sessione cambia o si ripristina.
  const sessionListeners = new Set();
  let sessionReadyResolve = null;
  const sessionReadyPromise = new Promise(resolve => { sessionReadyResolve = resolve; });
  const markSessionReady = () => {
    if (sessionReadyResolve) { sessionReadyResolve(); sessionReadyResolve = null; }
  };
  service.whenSessionReady = () => sessionReadyPromise;
  service.onSessionChange = listener => {
    if (typeof listener !== 'function') return () => {};
    sessionListeners.add(listener);
    return () => sessionListeners.delete(listener);
  };
  if (typeof auth.onAuthStateChanged === 'function') {
    try {
      auth.onAuthStateChanged(async user => {
        if (user) {
          // Stessa protezione del login: il ripristino sessione NON
          // deve restare appeso alla lettura del profilo; le
          // schermate vanno avvisate comunque (markSessionReady e
          // listener qui sotto girano solo quando questa attesa
          // si chiude).
          cachedProfile = await loadProfileSafe(user.uid, user);
        } else {
          cachedProfile = null;
        }
        markSessionReady();
        for (const listener of [...sessionListeners]) {
          try { listener(service.currentUser()); } catch { /* listener guasto: si ignora */ }
        }
      });
    } catch { markSessionReady(); }
  } else {
    markSessionReady();
  }
  return service;
}

const FIRESTORE_VALIDATORS = {
  jobPosts: validateJobPost,
  marketItems: validateMarketItem,
  reviews: validateReview,
  messages: validateMessage,
  follows: validateFollow,
  notifications: validateNotification,
  stories: validateStory,
  questions: validateQuestion,
  groups: validateGroup,
  shiftSwaps: validateShiftSwap,
  sosRequests: validateSosRequest,
  priceItems: validatePriceItem,
  colleagueSearches: validateColleagueSearch,
  mentorOffers: validateMentorOffer,
  nightPosts: validateNightPost,
  challenges: validateChallenge,
  radioPosts: validateRadioPost,
  lessons: validateLesson,
  familyStories: validateFamilyStory,
  fairEvents: validateFairEvent,
  beforeAfter: validateBeforeAfter,
  tricks: validateTrick,
  badges: validateBadge,
  referrals: validateReferral,
  photoVotes: validatePhotoVote,
  gameResults: validateGameResult,
  gifts: validateGift,
  coinLedger: validateCoinEntry,
  gameChallenges: validateGameChallenge,
  aiVideos: validateAiVideo,
  conversations: validateConversation,
  calls: validateCall,
  liveProducts: validateLiveProduct,
  liveAuctions: validateLiveAuction,
  orders: validateOrder
};

// Validatore per nome di collezione, anche per i nomi dinamici
// delle sottocollezioni (messaggi delle conversazioni private).
function firestoreValidatorFor(name) {
  if (FIRESTORE_VALIDATORS[name]) return FIRESTORE_VALIDATORS[name];
  if (isChatMessagesCollection(name)) return validateChatMessage;
  if (isAuctionBidsCollection(name)) return validateAuctionBid;
  return null;
}

function fbRandomHex(bytes) {
  const size = bytes || 6;
  const cryptoObj = globalThis.crypto;
  if (cryptoObj?.getRandomValues) {
    const data = new Uint8Array(size);
    cryptoObj.getRandomValues(data);
    return [...data].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let out = '';
  for (let i = 0; i < size * 2; i++) out += Math.floor(Math.random() * 16).toString(16);
  return out;
}

function createFirestoreDataStore(db) {
  if (!db) throw new Error('createFirestoreDataStore richiede Firestore.');
  const checkCollection = name => { if (!isKnownCollection(name)) throw new Error(`Collezione sconosciuta: ${name}`); };
  const coll = name => db.collection(name);
  const docToItem = doc => ({ ...(typeof doc.data === 'function' ? doc.data() : {}), id: doc.id });

  const snapToItems = snap => {
    const items = [];
    if (snap && typeof snap.forEach === 'function') snap.forEach(doc => items.push(docToItem(doc)));
    // Stesso ordine dell'adapter locale: dai più recenti ai più vecchi.
    return items.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  };

  const listInternal = async collection => {
    checkCollection(collection);
    return snapToItems(await coll(collection).get());
  };

  return {
    collections: [...DATA_COLLECTIONS],

    async insert(collection, record) {
      checkCollection(collection);
      const validator = firestoreValidatorFor(collection);
      const errors = validator ? validator(record) : [];
      if (errors.length) return { ok: false, errors };
      const now = new Date().toISOString();
      const item = { ...(record || {}), id: (record && typeof record.id === 'string' && record.id) || `${collection}-${Date.now()}-${fbRandomHex(6)}`, createdAt: (record && record.createdAt) || now, updatedAt: now };
      await coll(collection).doc(item.id).set(item);
      return { ok: true, errors: [], item };
    },

    async getById(collection, id) {
      checkCollection(collection);
      const snap = await coll(collection).doc(id).get();
      return snap && snap.exists ? docToItem(snap) : null;
    },

    async list(collection) {
      return listInternal(collection);
    },

    // Elenco vincolato «il campo elenco contiene il valore»: per le
    // collezioni le cui regole di lettura dipendono dal documento
    // (conversations: solo i partecipanti), Firestore nega sia la
    // lista libera sia — se la regola fa anche il controllo di tipo
    // «is list» — le query non dimostrabili; la query array-contains
    // sul campo partecipanti è la forma che le regole possono
    // verificare. L'adapter locale non ne ha bisogno (filtra in
    // memoria): chi chiama la usa solo se l'archivio la offre.
    async listWhereArrayContains(collection, field, value) {
      checkCollection(collection);
      const snap = await coll(collection).where(field, 'array-contains', value).get();
      return snapToItems(snap);
    },

    async query(collection, predicate) {
      const items = await listInternal(collection);
      return typeof predicate === 'function' ? items.filter(predicate) : items;
    },

    async update(collection, id, patch) {
      checkCollection(collection);
      const snap = await coll(collection).doc(id).get();
      if (!snap || !snap.exists) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = { ...docToItem(snap), ...(patch || {}), id, updatedAt: new Date().toISOString() };
      const validator = firestoreValidatorFor(collection);
      const errors = validator ? validator(next) : [];
      if (errors.length) return { ok: false, errors };
      await coll(collection).doc(id).set(next);
      return { ok: true, errors: [], item: next };
    },

    async remove(collection, id) {
      checkCollection(collection);
      const snap = await coll(collection).doc(id).get();
      if (!snap || !snap.exists) return { ok: false, errors: ['Elemento non trovato.'] };
      await coll(collection).doc(id).delete();
      return { ok: true, errors: [] };
    },

    async count(collection) {
      const items = await listInternal(collection);
      return items.length;
    },

    async clearAll() {
      for (const collection of DATA_COLLECTIONS) {
        const items = await listInternal(collection);
        for (const item of items) await coll(collection).doc(item.id).delete();
      }
      return { ok: true, errors: [] };
    }
  };
}

// SERVIZI CLOUD ASINCRONI — versioni Firestore dei servizi media,
// storie e dirette. I servizi locali (src/media.js, src/live.js)
// chiamano l'archivio in modo sincrono e restano i predefiniti con
// l'adapter locale; questi hanno le stesse regole e gli stessi
// risultati, ma attendono l'archivio asincrono riga per riga. Le
// schermate li usano con await, esattamente come usano quelli locali.

function createCloudMediaService(store, options = {}) {
  if (!store) throw new Error('createCloudMediaService richiede l’archivio dati cloud (Firestore).');
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    async registerVideo(input, fileMeta) {
      const music = normalizeMusicSelection(input?.musicTrackId);
      const errors = [...validateVideoRecord(input), ...validateVideoFile(fileMeta || {}), ...(music.ok ? [] : music.errors)];
      if (errors.length) return { ok: false, errors };
      const record = {
        title: String(input.title).trim(),
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName || ''),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        hashtags: Array.isArray(input.hashtags) ? input.hashtags.map(t => String(t)).filter(Boolean) : extractHashtags(input.title),
        musicTrackId: music.musicTrackId,
        musicTitle: music.musicTitle,
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        state: 'locale',
        storage: 'dispositivo',
        remoteUrl: null
      };
      const result = await store.insert('videos', record);
      if (!result.ok) return result;
      return { ok: true, errors: [], item: result.item };
    },

    async attachLocalBlob(videoId, objectUrl) {
      if (!videoId || !objectUrl) return { ok: false, errors: ['Video o anteprima mancanti.'] };
      if (!(await store.getById('videos', videoId))) return { ok: false, errors: ['Scheda video non trovata.'] };
      sessionUrls.set(videoId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadVideo(videoId, file) {
      const video = await store.getById('videos', videoId);
      if (!video) return { ok: false, errors: ['Scheda video non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: il video resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/video' });
      if (!result.ok) return result;
      return store.update('videos', videoId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null, state: 'in-revisione' });
    },

    playbackUrl(video) {
      if (!video) return null;
      if (video.remoteUrl) return video.remoteUrl;
      return sessionUrls.get(video.id) || null;
    },

    async listVideos(filter) {
      const items = await store.list('videos');
      return typeof filter === 'function' ? items.filter(filter) : items;
    },

    async setVideoState(videoId, state) {
      if (!VIDEO_STATES.includes(state)) return { ok: false, errors: ['Stato video non valido.'] };
      return store.update('videos', videoId, { state });
    },

    async removeVideo(videoId) {
      sessionUrls.delete(videoId);
      return store.remove('videos', videoId);
    }
  };
}

function createCloudStoryService(store, options = {}) {
  if (!store) throw new Error('createCloudStoryService richiede l’archivio dati cloud (Firestore).');
  const sessionUrls = new Map();
  const mediaStorage = options.storageAdapter || null;

  return {
    async createStory(input, fileMeta) {
      const mediaType = input?.mediaType;
      const errors = [...validateStoryMedia(mediaType, fileMeta || {})];
      if (!String(input?.ownerName ?? '').trim()) errors.push('Manca l’autore della storia.');
      if (String(input?.caption ?? '').length > 200) errors.push('Testo della storia troppo lungo: massimo 200 caratteri.');
      if (errors.length) return { ok: false, errors };
      const now = new Date();
      return store.insert('stories', {
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        mediaType,
        mimeType: String(fileMeta?.type || ''),
        sizeBytes: Number(fileMeta?.size || 0),
        durationSec: Number.isFinite(Number(fileMeta?.durationSec)) ? Number(fileMeta.durationSec) : null,
        caption: String(input.caption || '').trim(),
        storage: 'dispositivo',
        remoteUrl: null,
        views: [],
        createdAt: now.toISOString(),
        expiresAt: storyExpiresAt(now)
      });
    },

    async attachLocalBlob(storyId, objectUrl) {
      if (!storyId || !objectUrl) return { ok: false, errors: ['Storia o anteprima mancanti.'] };
      if (!(await store.getById('stories', storyId))) return { ok: false, errors: ['Storia non trovata.'] };
      sessionUrls.set(storyId, String(objectUrl));
      return { ok: true, errors: [] };
    },

    async uploadStory(storyId, file) {
      const story = await store.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (!mediaStorage) return { ok: false, errors: ['Spazio foto/video esterno non ancora configurato: la storia resta sul dispositivo.'] };
      const result = await mediaStorage.upload(file, { folder: 'mani-nel-mondo/storie' });
      if (!result.ok) return result;
      return store.update('stories', storyId, { storage: mediaStorage.name, remoteUrl: result.remoteUrl, remoteId: result.publicId || null });
    },

    storyUrl(story) {
      if (!story) return null;
      if (story.remoteUrl) return story.remoteUrl;
      return sessionUrls.get(story.id) || null;
    },

    async listActiveStories(now = new Date()) {
      const items = await store.list('stories');
      return items.filter(story => !isStoryExpired(story, now));
    },

    async listExpiredStories(now = new Date()) {
      const items = await store.list('stories');
      return items.filter(story => isStoryExpired(story, now));
    },

    async viewStory(storyId, viewerId) {
      const story = await store.getById('stories', storyId);
      if (!story) return { ok: false, errors: ['Storia non trovata.'] };
      if (isStoryExpired(story)) return { ok: false, errors: ['Questa storia è scaduta.'] };
      const viewer = String(viewerId || 'anonimo');
      const views = Array.isArray(story.views) ? story.views : [];
      if (views.includes(viewer)) return { ok: true, errors: [], item: story, viewCount: views.length };
      const updated = await store.update('stories', storyId, { views: [...views, viewer] });
      return { ok: true, errors: [], item: updated.item, viewCount: views.length + 1 };
    },

    storyViewCount(story) {
      return Array.isArray(story?.views) ? story.views.length : 0;
    },

    async removeStory(storyId) {
      sessionUrls.delete(storyId);
      return store.remove('stories', storyId);
    }
  };
}

function createCloudLiveService(store, streamingProvider = createLocalStreamingProvider(), options = {}) {
  if (!store) throw new Error('createCloudLiveService richiede l’archivio dati cloud (Firestore).');
  const provider = streamingProvider || createLocalStreamingProvider();
  // Push best-effort (release 1.3.2): come nel servizio locale.
  const pushSender = typeof options.pushSender === 'function' ? options.pushSender : null;

  return {
    providerName: provider.name,

    // Filtri video e anteprima locale del conduttore: inoltrati al
    // provider di streaming, come nel servizio locale (live.js).
    // Senza questi due passaggi la schermata della diretta in cloud
    // si rompeva a metà disegno («playLocalPreview is not a
    // function»): anteprima nera e pulsanti sotto il riquadro video
    // — filtri, cuori, regali, sottotitoli, negozio e perfino
    // «Termina diretta» — mai collegati (difetto segnalato da Ivan
    // il 2026-12-28: «la diretta non me la fa fare»).
    setVideoFilter(css) {
      return typeof provider.setVideoFilter === 'function' ? provider.setVideoFilter(css) : false;
    },

    playLocalPreview(element) {
      return typeof provider.playLocalPreview === 'function' ? provider.playLocalPreview(element) : false;
    },

    async startLive(input, joinOptions = {}) {
      const errors = validateLive(input);
      if (errors.length) return { ok: false, errors };
      const inserted = await store.insert('lives', {
        title: String(input.title).trim(),
        hostId: String(input.hostId || 'locale'),
        hostName: String(input.hostName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        state: 'programmata',
        isSaleLive: input.isSaleLive === true,
        showcaseProductId: '',
        streamId: null,
        playbackUrl: null,
        streamMode: provider.name,
        startedAt: null,
        endedAt: null
      });
      if (!inserted.ok) return inserted;
      const stream = await provider.start(inserted.item, joinOptions);
      const updated = await store.update('lives', inserted.item.id, {
        state: 'in-diretta',
        streamId: stream.streamId ?? null,
        playbackUrl: stream.playbackUrl ?? null,
        streamMode: stream.mode || provider.name,
        startedAt: new Date().toISOString()
      });
      const live = updated.item || inserted.item;
      const followers = await store.query('follows', f => f.followedId === live.hostId);
      for (const follow of followers) {
        await store.insert('notifications', {
          userId: follow.followerId,
          type: 'collega-in-diretta',
          liveId: live.id,
          hostId: live.hostId,
          hostName: live.hostName,
          text: `${live.hostName} è in diretta ora: «${live.title}».`,
          read: false
        });
        if (pushSender) {
          try {
            await pushSender({
              userId: follow.followerId,
              title: 'Mani nel Mondo — diretta ora',
              body: `${live.hostName} è in diretta ora: «${live.title}».`,
              data: { type: 'collega-in-diretta', liveId: live.id }
            });
          } catch { /* push mancata: la notifica in app resta */ }
        }
      }
      // streamMode e streamFallback devono arrivare alla schermata
      // anche in cloud, come nel servizio locale: senza, il modulo
      // non può dire «sei in onda» né spiegare perché il video non
      // è partito (permessi negati, token mancante…) e il fallimento
      // del video restava muto — garanzia «mai muto» della 1.2.6.
      return { ok: true, errors: [], item: live, notificationsSent: followers.length, streamMode: live.streamMode, streamFallback: stream.fallback || null };
    },

    async endLive(liveId) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['La diretta non è in corso.'] };
      await provider.stop(live);
      const updated = await store.update('lives', liveId, { state: 'conclusa', endedAt: new Date().toISOString() });
      return { ok: true, errors: [], item: updated.item };
    },

    async getLive(liveId) {
      return store.getById('lives', liveId);
    },

    async followColleague(followerId, followedId) {
      const existing = await store.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (existing.length) return { ok: true, errors: [], item: existing[0], alreadyFollowing: true };
      return store.insert('follows', { followerId: String(followerId || ''), followedId: String(followedId || '') });
    },

    async unfollowColleague(followerId, followedId) {
      const existing = await store.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      if (!existing.length) return { ok: false, errors: ['Non segui questo collega.'] };
      return store.remove('follows', existing[0].id);
    },

    async isFollowing(followerId, followedId) {
      const existing = await store.query('follows', f => f.followerId === followerId && f.followedId === followedId);
      return existing.length > 0;
    },

    async listFollowers(userId) {
      return store.query('follows', f => f.followedId === userId);
    },

    async listFollowing(userId) {
      return store.query('follows', f => f.followerId === userId);
    },

    async listNotifications(userId) {
      return store.query('notifications', n => n.userId === userId);
    },

    async unreadNotificationCount(userId) {
      const unread = await store.query('notifications', n => n.userId === userId && !n.read);
      return unread.length;
    },

    async markNotificationRead(notificationId) {
      return store.update('notifications', notificationId, { read: true });
    },

    async markAllNotificationsRead(userId) {
      const unread = await store.query('notifications', n => n.userId === userId && !n.read);
      for (const notification of unread) await store.update('notifications', notification.id, { read: true });
      return { ok: true, errors: [], count: unread.length };
    },

    async listLives(stateFilter) {
      const items = await store.list('lives');
      return stateFilter ? items.filter(live => live.state === stateFilter) : items;
    },

    async addLiveComment(liveId, input) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I commenti sono aperti solo durante la diretta.'] };
      return store.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: String(input?.text || ''),
        liveId,
        kind: 'commento-diretta'
      });
    },

    async listLiveComments(liveId) {
      const items = await store.query('messages', message => message.liveId === liveId && message.kind !== 'sottotitolo-diretta');
      return items
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    },

    // Sottotitoli della diretta (vedi src/live.js): stessa collezione
    // «messages» dei commenti, kind «sottotitolo-diretta», pubblica
    // solo il conduttore; le regole Firestore esistenti coprono già
    // la collezione (creazione a proprio nome, lettura da iscritti).
    async addLiveCaption(liveId, input) {
      const live = await store.getById('lives', liveId);
      if (!live) return { ok: false, errors: ['Diretta non trovata.'] };
      if (live.state !== 'in-diretta') return { ok: false, errors: ['I sottotitoli sono aperti solo durante la diretta.'] };
      if (String(input?.fromId || '') !== String(live.hostId)) return { ok: false, errors: ['Solo il conduttore può pubblicare i sottotitoli.'] };
      return store.insert('messages', {
        fromId: String(input?.fromId || 'locale'),
        authorName: String(input?.authorName || ''),
        text: String(input?.text || ''),
        lang: String(input?.lang || 'it'),
        liveId,
        kind: 'sottotitolo-diretta'
      });
    },

    async listLiveCaptions(liveId) {
      const items = await store.query('messages', message => message.liveId === liveId && message.kind === 'sottotitolo-diretta');
      return items
        .slice()
        .reverse()
        .sort((a, b) => String(a.createdAt).localeCompare(String(b.createdAt)));
    }
  };
}

// Adapter dello spazio foto/video esterno (Cloudinary, config in
// src/media.js): con la configurazione compilata i video e le storie
// vengono caricati davvero fuori dal dispositivo; senza, i servizi
// media dichiarano l'errore e i file restano locali.
function cloudMediaStorageAdapter() {
  try { return isExternalMediaConfigured() ? createCloudinaryMediaStorage() : null; }
  catch { return null; }
}

// Prova VERA di raggiungibilità del cloud (regola fissata dopo il
// blocco del 2026-12-28: mai più «Cloud attivo» sulla fiducia).
// L'inizializzazione dell'SDK NON basta: nelle build 1.1.1/1.2.0
// l'SDK si inizializzava ma Android negava ogni chiamata di rete
// (permesso INTERNET assente dal manifest) e l'app dichiarava il
// cloud attivo mentre registrazione e accesso fallivano. Questa
// prova fa una chiamata HTTP reale all'endpoint REST di Firestore
// del progetto: QUALUNQUE risposta HTTP (anche 403 PERMISSION_DENIED
// da sloggati, che è la risposta attesa senza login) prova che rete
// e backend rispondono; se la richiesta non parte o non arriva
// (rete bloccata, timeout), la prova fallisce e restituisce il
// codice/nome vero dell'errore, da mostrare all'utente come
// dettaglio tecnico invece di un generico «Senza connessione».
const probeBackendReachable = async (config, options = {}) => {
  const doFetch = typeof options.fetchImpl === 'function'
    ? options.fetchImpl
    : (typeof fetch === 'function' ? fetch : null);
  if (!doFetch) return { ok: false, code: 'probe/fetch-non-disponibile' };
  const projectId = config && typeof config.projectId === 'string' ? config.projectId : '';
  if (!projectId) return { ok: false, code: 'probe/config-senza-progetto' };
  const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/profiles?pageSize=1`;
  const timeoutMs = Math.max(0, Number(options.probeTimeoutMs ?? 10000) || 0);
  let timer = null;
  try {
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    if (controller && timeoutMs > 0) timer = setTimeout(() => controller.abort(), timeoutMs);
    const response = await doFetch(url, { method: 'GET', signal: controller ? controller.signal : undefined });
    return { ok: true, status: response && typeof response.status === 'number' ? response.status : 0 };
  } catch (error) {
    const name = error && typeof error.name === 'string' && error.name ? error.name : 'fetch-failed';
    return { ok: false, code: name === 'AbortError' ? 'probe/timeout' : `probe/${name}` };
  } finally {
    if (timer) clearTimeout(timer);
  }
};

// Selettore del backend: con la configurazione compilata prepara gli
// adapter Firebase; in ogni altro caso (segnaposto, SDK non caricato,
// rete assente) restituisce gli adapter locali. È il punto unico da
// cui le schermate prendono i servizi: account, archivio dati, media,
// storie e dirette, locali sincroni oppure cloud asincroni.
// Con la configurazione compilata l'inizializzazione viene RITENTATA
// (options.retries, predefinito 3 tentativi con attesa crescente,
// options.sleep iniettabile dai test): un intoppo passeggero al primo
// avvio — WebView fredda, rete che si sta collegando — non deve più
// condannare l'app alla modalità locale in silenzio. Se tutti i
// tentativi falliscono, il risultato dichiara il ripiego nel campo
// «fallback» e le schermate lo mostrano con l'avviso di riprova.
// Con options.probe === true (lo passa l'app vera in src/app.js) ogni
// tentativo deve superare ANCHE la prova vera di rete qui sopra:
// mode 'firebase' viene dichiarato solo dopo che una chiamata reale
// a Firestore è riuscita; se la prova fallisce, il risultato porta
// «probeError» col codice vero, mostrato nel banner dell'app.
const createBackendServices = async (options = {}) => {
  const config = options.config || FIREBASE_CONFIG;
  const storageAdapter = cloudMediaStorageAdapter();
  const local = () => {
    const localStore = createDataStore(options.storage);
    return {
      mode: 'locale',
      accountService: createAccountService(options.storage),
      dataStore: localStore,
      mediaService: createMediaService(localStore, { storageAdapter }),
      storyService: createStoryService(localStore, { storageAdapter }),
      liveService: createLiveService(localStore, createAgoraStreamingProvider())
    };
  };
  if (!isFirebaseConfigured(config)) return local();
  const maxAttempts = Math.max(1, Math.floor(Number(options.retries ?? 3)) || 1);
  const retryDelayMs = Math.max(0, Number(options.retryDelayMs ?? 900) || 0);
  const sleep = typeof options.sleep === 'function'
    ? options.sleep
    : (ms => new Promise(resolve => setTimeout(resolve, ms)));
  let lastProbeError = '';
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const backend = await initFirebase(config, options);
    if (backend) {
      if (options.probe === true) {
        const probe = await probeBackendReachable(config, options);
        if (!probe.ok) {
          // SDK inizializzato ma rete/backend non raggiunti: NON
          // dichiarare il cloud attivo. Si ritenta come un tentativo
          // fallito e, a tentativi esauriti, il codice vero della
          // prova viaggia nel risultato («probeError»).
          lastProbeError = probe.code;
          if (attempt < maxAttempts && retryDelayMs > 0) await sleep(retryDelayMs * attempt);
          continue;
        }
      }
      const cloudStore = createFirestoreDataStore(backend.db);
      return {
        mode: 'firebase',
        attempts: attempt,
        accountService: createFirebaseAccountService(backend.auth, backend.db),
        dataStore: cloudStore,
        mediaService: createCloudMediaService(cloudStore, { storageAdapter }),
        storyService: createCloudStoryService(cloudStore, { storageAdapter }),
        liveService: createCloudLiveService(cloudStore, createAgoraStreamingProvider(), { pushSender: options.pushSender })
      };
    }
    if (attempt < maxAttempts && retryDelayMs > 0) await sleep(retryDelayMs * attempt);
  }
  const failure = { ...local(), fallback: 'firebase-non-raggiungibile', attempts: maxAttempts };
  if (lastProbeError) failure.probeError = lastProbeError;
  return failure;
};

;
// SERVIZIO DI TRADUZIONE UNICO — Mani nel Mondo.
//
// Requisito di Ivan (2026-12-28): «la traduzione deve essere con tutte
// le lingue del mondo» e nei due sensi: Ivan parla italiano e l'altro
// capisce nella sua lingua (es. giapponese); l'altro parla la sua
// lingua e Ivan capisce in italiano.
//
// Questo modulo è l'UNICO servizio di traduzione dell'app e alimenta:
//   - «Traduzione automatica dei post» (sezione Novità);
//   - «Traduttore di Cantiere» (bidirezionale, con dettatura e voce);
//   - i sottotitoli tradotti delle dirette (riconoscimento vocale del
//     conduttore -> questo servizio -> sottotitolo nella lingua dello
//     spettatore).
//
// Motori, entrambi gratuiti e senza chiave:
//   1. MyMemory (api.mymemory.translated.net): motore principale.
//      L'elenco TRANSLATION_LANGUAGES qui sotto contiene SOLO lingue
//      che MyMemory accetta davvero (elenco delle lingue accettate
//      dall'API, verificato il 2026-12-28): 115 lingue, giapponese
//      incluso. Limite del piano gratuito anonimo: circa 5.000
//      caratteri al giorno per indirizzo (10.000 con parametro email,
//      che qui NON usiamo: nessuna email degli utenti viene inviata).
//   2. LibreTranslate pubblico (libretranslate.com): riserva, solo per
//      le lingue che supporta (modelli Argos, ~49 codici lingua: il
//      sottoinsieme è marcato con il campo «libre» nell'elenco, 47
//      lingue). L'istanza pubblica può limitare le richieste: se
//      anche la riserva fallisce, l'app lo DICE (errore onesto),
//      non inventa una traduzione.
//
// Onestà dichiarata in app: se una coppia di lingue non è disponibile
// o i servizi gratuiti sono esauriti/non raggiungibili, le schermate
// mostrano l'errore vero. Nessuna traduzione viene mai simulata.

// code: codice per la coppia MyMemory (ISO 639-1 dove esiste; zh-CN e
// zh-TW per il cinese; codici ISO 639-2/3 dove MyMemory li accetta,
// es. ceb, haw, ckb). speech: etichetta BCP-47 per dettatura (STT) e
// lettura a voce (TTS) del dispositivo. libre: codice LibreTranslate
// se la lingua è tra quelle della riserva, altrimenti null.
const TRANSLATION_LANGUAGES = [
  { code: 'it', name: 'Italiano', speech: 'it-IT', libre: 'it' },
  { code: 'af', name: 'Afrikaans', speech: 'af-ZA', libre: null },
  { code: 'sq', name: 'Albanese', speech: 'sq-AL', libre: 'sq' },
  { code: 'am', name: 'Amarico', speech: 'am-ET', libre: null },
  { code: 'ar', name: 'Arabo', speech: 'ar-SA', libre: 'ar' },
  { code: 'hy', name: 'Armeno', speech: 'hy-AM', libre: null },
  { code: 'az', name: 'Azero', speech: 'az-AZ', libre: 'az' },
  { code: 'eu', name: 'Basco', speech: 'eu-ES', libre: 'eu' },
  { code: 'be', name: 'Bielorusso', speech: 'be-BY', libre: null },
  { code: 'bn', name: 'Bengalese', speech: 'bn-IN', libre: null },
  { code: 'my', name: 'Birmano', speech: 'my-MM', libre: null },
  { code: 'bs', name: 'Bosniaco', speech: 'bs-BA', libre: null },
  { code: 'br', name: 'Bretone', speech: 'br-FR', libre: null },
  { code: 'bg', name: 'Bulgaro', speech: 'bg-BG', libre: 'bg' },
  { code: 'ca', name: 'Catalano', speech: 'ca-ES', libre: 'ca' },
  { code: 'ceb', name: 'Cebuano', speech: 'ceb-PH', libre: null },
  { code: 'zh-CN', name: 'Cinese (semplificato)', speech: 'zh-CN', libre: 'zh' },
  { code: 'zh-TW', name: 'Cinese (tradizionale)', speech: 'zh-TW', libre: null },
  { code: 'ko', name: 'Coreano', speech: 'ko-KR', libre: 'ko' },
  { code: 'ht', name: 'Creolo haitiano', speech: 'ht-HT', libre: null },
  { code: 'hr', name: 'Croato', speech: 'hr-HR', libre: 'hr' },
  { code: 'ku', name: 'Curdo', speech: 'ku-TR', libre: null },
  { code: 'ckb', name: 'Curdo sorani', speech: 'ckb-IQ', libre: null },
  { code: 'da', name: 'Danese', speech: 'da-DK', libre: 'da' },
  { code: 'dz', name: 'Dzongkha', speech: 'dz-BT', libre: null },
  { code: 'he', name: 'Ebraico', speech: 'he-IL', libre: 'he' },
  { code: 'eo', name: 'Esperanto', speech: 'eo', libre: 'eo' },
  { code: 'et', name: 'Estone', speech: 'et-EE', libre: 'et' },
  { code: 'fo', name: 'Faroese', speech: 'fo-FO', libre: null },
  { code: 'fi', name: 'Finlandese', speech: 'fi-FI', libre: 'fi' },
  { code: 'fr', name: 'Francese', speech: 'fr-FR', libre: 'fr' },
  { code: 'gl', name: 'Galiziano', speech: 'gl-ES', libre: 'gl' },
  { code: 'cy', name: 'Gallese', speech: 'cy-GB', libre: null },
  { code: 'gd', name: 'Gaelico scozzese', speech: 'gd-GB', libre: 'gd' },
  { code: 'ka', name: 'Georgiano', speech: 'ka-GE', libre: null },
  { code: 'ja', name: 'Giapponese', speech: 'ja-JP', libre: 'ja' },
  { code: 'jv', name: 'Giavanese', speech: 'jv-ID', libre: null },
  { code: 'el', name: 'Greco', speech: 'el-GR', libre: 'el' },
  { code: 'kl', name: 'Groenlandese', speech: 'kl-GL', libre: null },
  { code: 'gu', name: 'Gujarati', speech: 'gu-IN', libre: null },
  { code: 'ha', name: 'Hausa', speech: 'ha-NE', libre: null },
  { code: 'haw', name: 'Hawaiano', speech: 'haw-US', libre: null },
  { code: 'hi', name: 'Hindi', speech: 'hi-IN', libre: 'hi' },
  { code: 'id', name: 'Indonesiano', speech: 'id-ID', libre: 'id' },
  { code: 'en', name: 'Inglese', speech: 'en-US', libre: 'en' },
  { code: 'ga', name: 'Irlandese', speech: 'ga-IE', libre: 'ga' },
  { code: 'is', name: 'Islandese', speech: 'is-IS', libre: null },
  { code: 'kn', name: 'Kannada', speech: 'kn-IN', libre: null },
  { code: 'kk', name: 'Kazako', speech: 'kk-KZ', libre: null },
  { code: 'kea', name: 'Capoverdiano', speech: 'kea-CV', libre: null },
  { code: 'km', name: 'Khmer', speech: 'km-KM', libre: null },
  { code: 'rw', name: 'Kinyarwanda', speech: 'rw-RW', libre: null },
  { code: 'ky', name: 'Kirghiso', speech: 'ky-KG', libre: null },
  { code: 'lo', name: 'Laotiano', speech: 'lo-LA', libre: null },
  { code: 'la', name: 'Latino', speech: 'la', libre: null },
  { code: 'lv', name: 'Lettone', speech: 'lv-LV', libre: 'lv' },
  { code: 'lt', name: 'Lituano', speech: 'lt-LT', libre: 'lt' },
  { code: 'lb', name: 'Lussemburghese', speech: 'lb-LU', libre: null },
  { code: 'mk', name: 'Macedone', speech: 'mk-MK', libre: null },
  { code: 'mg', name: 'Malgascio', speech: 'mg-MG', libre: null },
  { code: 'ms', name: 'Malese', speech: 'ms-MY', libre: 'ms' },
  { code: 'dv', name: 'Maldiviano', speech: 'dv-MV', libre: null },
  { code: 'mt', name: 'Maltese', speech: 'mt-MT', libre: null },
  { code: 'gv', name: 'Mannese', speech: 'gv-IM', libre: null },
  { code: 'mi', name: 'Maori', speech: 'mi-NZ', libre: null },
  { code: 'mh', name: 'Marshallese', speech: 'mh-MH', libre: null },
  { code: 'mn', name: 'Mongolo', speech: 'mn-MN', libre: null },
  { code: 'ne', name: 'Nepalese', speech: 'ne-NP', libre: null },
  { code: 'no', name: 'Norvegese', speech: 'no-NO', libre: 'nb' },
  { code: 'ny', name: 'Nyanja', speech: 'ny-MW', libre: null },
  { code: 'nl', name: 'Olandese', speech: 'nl-NL', libre: 'nl' },
  { code: 'pa', name: 'Punjabi', speech: 'pa-IN', libre: null },
  { code: 'ps', name: 'Pashto', speech: 'ps-PK', libre: null },
  { code: 'fa', name: 'Persiano', speech: 'fa-IR', libre: 'fa' },
  { code: 'pl', name: 'Polacco', speech: 'pl-PL', libre: 'pl' },
  { code: 'pt', name: 'Portoghese', speech: 'pt-PT', libre: 'pt' },
  { code: 'qu', name: 'Quechua', speech: 'qu-PE', libre: null },
  { code: 'ro', name: 'Rumeno', speech: 'ro-RO', libre: 'ro' },
  { code: 'ru', name: 'Russo', speech: 'ru-RU', libre: 'ru' },
  { code: 'sm', name: 'Samoano', speech: 'sm-WS', libre: null },
  { code: 'sg', name: 'Sango', speech: 'sg-CF', libre: null },
  { code: 'sr', name: 'Serbo', speech: 'sr-RS', libre: null },
  { code: 'sn', name: 'Shona', speech: 'sn-ZW', libre: null },
  { code: 'si', name: 'Singalese', speech: 'si-LK', libre: null },
  { code: 'syc', name: 'Siriaco', speech: 'syc-TR', libre: null },
  { code: 'sk', name: 'Slovacco', speech: 'sk-SK', libre: 'sk' },
  { code: 'sl', name: 'Sloveno', speech: 'sl-SI', libre: 'sl' },
  { code: 'so', name: 'Somalo', speech: 'so-SO', libre: null },
  { code: 'es', name: 'Spagnolo', speech: 'es-ES', libre: 'es' },
  { code: 'sw', name: 'Swahili', speech: 'sw-KE', libre: null },
  { code: 'sv', name: 'Svedese', speech: 'sv-SE', libre: 'sv' },
  { code: 'tl', name: 'Tagalog', speech: 'tl-PH', libre: 'tl' },
  { code: 'tg', name: 'Tagiko', speech: 'tg-TJ', libre: null },
  { code: 'ta', name: 'Tamil', speech: 'ta-IN', libre: null },
  { code: 'cs', name: 'Ceco', speech: 'cs-CZ', libre: 'cs' },
  { code: 'de', name: 'Tedesco', speech: 'de-DE', libre: 'de' },
  { code: 'te', name: 'Telugu', speech: 'te-IN', libre: null },
  { code: 'tet', name: 'Tetum', speech: 'tet-TL', libre: null },
  { code: 'th', name: 'Thailandese', speech: 'th-TH', libre: 'th' },
  { code: 'bo', name: 'Tibetano', speech: 'bo-CN', libre: null },
  { code: 'ti', name: 'Tigrino', speech: 'ti-ET', libre: null },
  { code: 'tpi', name: 'Tok Pisin', speech: 'tpi-PG', libre: null },
  { code: 'to', name: 'Tongano', speech: 'to-TO', libre: null },
  { code: 'tn', name: 'Tswana', speech: 'tn-BW', libre: null },
  { code: 'tr', name: 'Turco', speech: 'tr-TR', libre: 'tr' },
  { code: 'tk', name: 'Turkmeno', speech: 'tk-TM', libre: null },
  { code: 'uk', name: 'Ucraino', speech: 'uk-UA', libre: 'uk' },
  { code: 'hu', name: 'Ungherese', speech: 'hu-HU', libre: 'hu' },
  { code: 'ur', name: 'Urdu', speech: 'ur-PK', libre: 'ur' },
  { code: 'uz', name: 'Uzbeko', speech: 'uz-UZ', libre: null },
  { code: 'vi', name: 'Vietnamita', speech: 'vi-VN', libre: 'vi' },
  { code: 'wo', name: 'Wolof', speech: 'wo-SN', libre: null },
  { code: 'xh', name: 'Xhosa', speech: 'xh-ZA', libre: null },
  { code: 'yi', name: 'Yiddish', speech: 'yi', libre: null },
  { code: 'zu', name: 'Zulu', speech: 'zu-ZA', libre: null }
];

const LANGUAGE_BY_CODE = new Map(TRANSLATION_LANGUAGES.map(entry => [entry.code.toLowerCase(), entry]));

// Cerca una lingua per codice (accetta anche forme regionali, es.
// «ja-JP» -> giapponese, «en-GB» -> inglese, «zh» -> cinese
// semplificato). Restituisce null se la lingua non è nell'elenco.
function translationLanguage(code) {
  const raw = String(code || '').trim().toLowerCase();
  if (!raw) return null;
  if (LANGUAGE_BY_CODE.has(raw)) return LANGUAGE_BY_CODE.get(raw);
  if (raw === 'zh') return LANGUAGE_BY_CODE.get('zh-cn');
  const base = raw.split('-')[0];
  return LANGUAGE_BY_CODE.get(base) || null;
}

// Etichetta vocale BCP-47 di una lingua (per dettatura e lettura a
// voce del dispositivo). Se la lingua non è nell'elenco, restituisce
// il codice così com'è.
function speechTagFor(code) {
  const entry = translationLanguage(code);
  return entry ? entry.speech : String(code || '');
}

// Trova la voce di sintesi del dispositivo adatta a una lingua, tra
// le voci installate ([{lang, name, ...}] da speechSynthesis).
// Confronto prima sull'etichetta completa, poi sulla lingua base:
// restituisce la voce o null (lingua senza voce su quel dispositivo:
// le schermate lo dichiarano e mostrano almeno il testo tradotto).
function findVoiceForLang(voices, code) {
  const entry = translationLanguage(code);
  const tag = (entry ? entry.speech : String(code || '')).toLowerCase();
  const base = tag.split('-')[0];
  const list = Array.isArray(voices) ? voices : [];
  return list.find(voice => String(voice?.lang || '').toLowerCase() === tag)
    || list.find(voice => String(voice?.lang || '').toLowerCase().split('-')[0] === base)
    || null;
}

// Spezza un testo in pezzi da al massimo maxChars caratteri, tagliando
// sulle frasi o sugli spazi: MyMemory accetta al massimo 500 byte per
// richiesta, quindi i testi lunghi (post, sottotitoli) vanno a pezzi.
function chunkTranslationText(text, maxChars = 450) {
  const source = String(text || '').trim();
  if (!source) return [];
  if (source.length <= maxChars) return [source];
  const chunks = [];
  let rest = source;
  while (rest.length > maxChars) {
    const window = rest.slice(0, maxChars);
    let cut = Math.max(window.lastIndexOf('. '), window.lastIndexOf('! '), window.lastIndexOf('? '), window.lastIndexOf('\n'));
    if (cut < maxChars * 0.4) cut = window.lastIndexOf(' ');
    if (cut <= 0) cut = maxChars;
    chunks.push(rest.slice(0, cut + 1).trim());
    rest = rest.slice(cut + 1).trim();
  }
  if (rest) chunks.push(rest);
  return chunks.filter(Boolean);
}

// Errori tipizzati: le schermate distinguono il motivo vero del
// fallimento (rete, limite gratuito, coppia non disponibile).
class TranslationError extends Error {
  constructor(kind, message) {
    super(message);
    this.name = 'TranslationError';
    this.kind = kind; // 'rete' | 'limite' | 'coppia' | 'testo'
  }
}

const MYMEMORY_URL = 'https://api.mymemory.translated.net/get';
const LIBRETRANSLATE_URL = 'https://libretranslate.com/translate';

async function translateChunkMyMemory(chunk, fromEntry, toEntry, doFetch) {
  const url = `${MYMEMORY_URL}?q=${encodeURIComponent(chunk)}&langpair=${encodeURIComponent(fromEntry.code)}|${encodeURIComponent(toEntry.code)}`;
  let response;
  try {
    response = await doFetch(url);
  } catch {
    throw new TranslationError('rete', 'Servizio di traduzione non raggiungibile: controlla la connessione e riprova.');
  }
  if (!response || !response.ok) {
    throw new TranslationError('rete', 'Servizio di traduzione non raggiungibile: riprova tra poco.');
  }
  const payload = await response.json().catch(() => null);
  const status = String(payload?.responseStatus ?? '');
  const details = String(payload?.responseDetails || '');
  const translated = payload?.responseData?.translatedText;
  if (/INVALID|NO QUERY|NOT SUPPORTED/i.test(details)) {
    throw new TranslationError('coppia', `Traduzione da ${fromEntry.name} a ${toEntry.name} non disponibile nei servizi gratuiti.`);
  }
  if (status === '403' || status === '429' || /QUOTA|LIMIT/i.test(details) || /MYMEMORY WARNING/i.test(String(translated || ''))) {
    throw new TranslationError('limite', 'Limite gratuito giornaliero di traduzione raggiunto: riprova domani.');
  }
  if (!translated || (status && status !== '200')) {
    throw new TranslationError('rete', 'Traduzione non riuscita: riprova.');
  }
  return translated;
}

async function translateChunkLibre(chunk, fromEntry, toEntry, doFetch) {
  let response;
  try {
    response = await doFetch(LIBRETRANSLATE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ q: chunk, source: fromEntry.libre, target: toEntry.libre, format: 'text' })
    });
  } catch {
    throw new TranslationError('rete', 'Servizio di traduzione di riserva non raggiungibile.');
  }
  if (!response || !response.ok) {
    throw new TranslationError('rete', 'Servizio di traduzione di riserva non raggiungibile: riprova tra poco.');
  }
  const payload = await response.json().catch(() => null);
  const translated = payload?.translatedText;
  if (!translated) throw new TranslationError('rete', 'Traduzione di riserva non riuscita: riprova.');
  return translated;
}

// Traduce un testo da una lingua qualsiasi a un'altra qualsiasi
// dell'elenco. options: { from, to } con i codici dell'elenco
// (predefinito: italiano -> inglese). fetchImpl iniettabile per i
// test. Se le due lingue coincidono restituisce il testo com'è.
// Ordine dei motori: MyMemory, poi LibreTranslate come riserva per
// le coppie che supporta. Se tutti i motori falliscono, lancia un
// TranslationError con il motivo più informativo (coppia non
// disponibile > limite gratuito > rete).
async function translateBetweenLanguages(text, options = {}, fetchImpl) {
  const doFetch = fetchImpl || globalThis.fetch;
  if (typeof doFetch !== 'function') throw new TranslationError('rete', 'Traduzione non disponibile su questo dispositivo.');
  const source = String(text || '').trim();
  if (!source) throw new TranslationError('testo', 'Scrivi prima il testo da tradurre.');
  const fromEntry = translationLanguage(options.from || 'it');
  const toEntry = translationLanguage(options.to || 'en');
  if (!fromEntry || !toEntry) {
    throw new TranslationError('coppia', 'Una delle lingue scelte non è tra quelle disponibili.');
  }
  if (fromEntry.code === toEntry.code) return source;
  const chunks = chunkTranslationText(source);
  const errors = [];
  const engines = [
    { name: 'mymemory', run: chunk => translateChunkMyMemory(chunk, fromEntry, toEntry, doFetch) },
    ...(fromEntry.libre && toEntry.libre
      ? [{ name: 'libre', run: chunk => translateChunkLibre(chunk, fromEntry, toEntry, doFetch) }]
      : [])
  ];
  for (const engine of engines) {
    try {
      const parts = [];
      for (const chunk of chunks) parts.push(await engine.run(chunk));
      return parts.join(' ');
    } catch (error) {
      errors.push(error instanceof TranslationError ? error : new TranslationError('rete', 'Traduzione non riuscita: riprova.'));
    }
  }
  const priority = { coppia: 3, limite: 2, rete: 1, testo: 0 };
  errors.sort((a, b) => (priority[b.kind] || 0) - (priority[a.kind] || 0));
  throw errors[0] || new TranslationError('rete', 'Traduzione non riuscita: riprova.');
}

;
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

const TRADE_GAME_FAMILIES = [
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
function tradeGameFamily(occupationName) {
  return familyByOccupation.get(normalizeName(occupationName)) || FALLBACK_FAMILY;
}

// Costruisce le banche dei 4 giochi per-mestiere nel formato dei
// motori di src/novita.js:
// - attrezzoBank: createChoiceGame — «a cosa serve» → attrezzo giusto
//   tra 4 (l'attrezzo giusto + 3 distrattori della stessa famiglia);
// - quizBank: createChoiceGame — domande del mestiere;
// - sicurezzaBank: createTrueFalseGame — frasi del mestiere;
// - fasiEntry: createOrderGame — un lavoro del mestiere, 5 fasi.
function tradeGameProfile(occupationName, rng = Math.random) {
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
function tradeGameCoverage() {
  return {
    families: TRADE_GAME_FAMILIES.length,
    occupations: familyByOccupation.size,
    gamesPerTrade: 4
  };
}


;
// ------------------------------------------------------------------
// ACCHIAPPA GLI ATTREZZI — minigioco arcade vero (release 1.2.6,
// richiesta di Ivan: «i giochi attuali sono quasi tutti quiz a
// tocchi; manca un minigioco vero, giocabile, tipo videogioco»).
// Motore PURO, niente DOM: gli attrezzi cadono dall'alto, il
// giocatore muove la cassetta degli attrezzi in basso e deve
// prendere gli attrezzi GIUSTI del mestiere scelto, evitando quelli
// sbagliati e gli oggetti pericolosi. 60 secondi, 3 vite (oggetto
// sbagliato o pericoloso preso = una vita in meno), 1 punto per
// attrezzo giusto, caduta sempre più veloce col passare del tempo.
// La schermata (app.js) disegna lo stato e inoltra tocchi e tasti;
// qui vivono solo regole e fisica semplificata per posizione, così
// tutto è collaudabile da test.
// Coordinate in percentuale dell'area di gioco: x 0-100 da sinistra,
// y 0-100 dall'alto; la cassetta sta in basso (zona di presa y>=92).
// ------------------------------------------------------------------

const ARCADE_DURATION_MS = 60000;
const ARCADE_START_LIVES = 3;
const ARCADE_CATCH_Y = 92;        // altezza (%) dove la cassetta prende gli oggetti
const ARCADE_BASKET_HALF = 11;    // semilarghezza (%) della zona di presa
const ARCADE_MAX_POINTS = 30;     // tetto punti per partita (1 punto a cattura giusta)
const ARCADE_DANGERS = ['⚠️', '💣', '☠️', '🧨', '⚡'];

// Velocità di caduta (% dell'altezza al secondo): cresce col tempo.
function arcadeFallSpeed(state) {
  const seconds = (state?.elapsedMs || 0) / 1000;
  return 24 + seconds * 0.6;
}

// Intervallo tra un oggetto e il prossimo (ms): si accorcia col tempo.
function arcadeSpawnEvery(state) {
  const seconds = (state?.elapsedMs || 0) / 1000;
  return Math.max(520, 950 - seconds * 7);
}

// Crea la partita. goods/wrongs: nomi degli attrezzi giusti (del
// mestiere scelto) e sbagliati (di altri mestieri). rng iniettabile.
function createArcadeGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const goodLabels = [...new Set((goods || []).map(String).filter(Boolean))];
  const wrongLabels = [...new Set((wrongs || []).map(String).filter(Boolean))].filter(label => !goodLabels.includes(label));
  return {
    items: [],
    basketX: 50,
    lives: ARCADE_START_LIVES,
    score: 0,
    total: ARCADE_MAX_POINTS,
    elapsedMs: 0,
    durationMs: ARCADE_DURATION_MS,
    spawnInMs: 250,
    nextId: 1,
    finished: false,
    over: null, // 'tempo' | 'vite'
    caughtGood: 0,
    caughtBad: 0,
    missed: 0,
    pools: { goodLabels, wrongLabels },
    rng: typeof rng === 'function' ? rng : Math.random
  };
}

// Muove la cassetta alla posizione x (%), tenendola dentro l'area.
function arcadeMoveBasket(state, xPercent) {
  if (!state || state.finished) return state;
  const x = Number(xPercent);
  if (Number.isFinite(x)) state.basketX = Math.max(6, Math.min(94, x));
  return state;
}

function spawnItem(state) {
  const rng = state.rng;
  const roll = rng();
  let kind = 'good';
  if (roll >= 0.85) kind = 'danger';
  else if (roll >= 0.55) kind = 'wrong';
  if (kind === 'good' && !state.pools.goodLabels.length) kind = 'wrong';
  if (kind === 'wrong' && !state.pools.wrongLabels.length) kind = 'good';
  const label = kind === 'danger'
    ? ARCADE_DANGERS[Math.floor(rng() * ARCADE_DANGERS.length)]
    : (kind === 'good' ? state.pools.goodLabels : state.pools.wrongLabels)[Math.floor(rng() * (kind === 'good' ? state.pools.goodLabels : state.pools.wrongLabels).length)];
  state.items.push({
    id: state.nextId++,
    kind,
    label,
    x: Math.round((8 + rng() * 84) * 10) / 10,
    y: -6,
    speedFactor: 0.9 + rng() * 0.25
  });
}

// Avanza la partita di dtMs millisecondi: genera oggetti, li fa
// cadere, risolve prese e cadute a terra, aggiorna tempo e vite.
// Restituisce gli eventi del passo ({type:'good'|'bad', item}) per
// i riscontri visivi della schermata.
function arcadeStep(state, dtMs) {
  const events = [];
  if (!state || state.finished) return events;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.elapsedMs += dt;
  state.spawnInMs -= dt;
  if (state.spawnInMs <= 0) {
    spawnItem(state);
    state.spawnInMs = arcadeSpawnEvery(state);
  }
  const speed = arcadeFallSpeed(state);
  const stillFalling = [];
  for (const item of state.items) {
    item.y += speed * item.speedFactor * (dt / 1000);
    if (item.y >= ARCADE_CATCH_Y) {
      const caught = Math.abs(item.x - state.basketX) <= ARCADE_BASKET_HALF;
      if (caught) {
        if (item.kind === 'good') {
          state.score += 1;
          state.caughtGood += 1;
          events.push({ type: 'good', item });
        } else {
          state.lives -= 1;
          state.caughtBad += 1;
          events.push({ type: 'bad', item });
        }
        continue;
      }
      if (item.y > 106) { state.missed += 1; continue; }
    }
    stillFalling.push(item);
  }
  state.items = stillFalling;
  if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; }
  else if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return events;
}

// Secondi interi mancanti alla fine (per la barra del tempo).
function arcadeSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// ------------------------------------------------------------------
// RIFLESSI DA CANTIERE — griglia 3×3 di attrezzi: il gioco nomina
// l'attrezzo giusto del mestiere scelto e il giocatore deve toccare
// proprio quello, in fretta, tra i distrattori. 10 manche; risposta
// giusta veloce (entro 1,5 s) = 2 punti, giusta lenta = 1 punto;
// tocco sbagliato = −3 secondi sul tempo della manche (5 s). Tetto
// 20 punti. Motore puro: il tempo avanza solo con reflexTick.
// ------------------------------------------------------------------
const REFLEX_ROUNDS = 10;
const REFLEX_ROUND_MS = 5000;
const REFLEX_FAST_MS = 1500;
const REFLEX_WRONG_PENALTY_MS = 3000;
const REFLEX_MAX_POINTS = 20;

function createReflexGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    cells: [], target: '', targetIndex: -1,
    index: 0, total: REFLEX_ROUNDS, score: 0,
    roundElapsedMs: 0, finished: false, hits: 0, misses: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  reflexDealRound(state);
  return state;
}

function reflexDealRound(state) {
  const rng = state.rng;
  const goods = state.pools.goodLabels.length ? state.pools.goodLabels : ['Martello'];
  const wrongs = state.pools.wrongLabels;
  state.target = goods[Math.floor(rng() * goods.length)];
  const pool = wrongs.filter(label => label !== state.target);
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  const distractors = pool.slice(0, 8);
  while (distractors.length < 8) distractors.push(goods[Math.floor(rng() * goods.length)]);
  state.cells = [...distractors];
  state.targetIndex = Math.floor(rng() * 9);
  state.cells.splice(state.targetIndex, 0, state.target);
  state.cells = state.cells.slice(0, 9);
  state.targetIndex = state.cells.indexOf(state.target);
  state.roundElapsedMs = 0;
}

function reflexTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.roundElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.roundElapsedMs >= REFLEX_ROUND_MS) reflexAdvance(state);
  return state;
}

function reflexAdvance(state) {
  state.index += 1;
  if (state.index >= state.total) { state.finished = true; return; }
  reflexDealRound(state);
}

// Tocca una cella: giusta → punti per velocità e manche successiva;
// sbagliata → penalità di tempo sulla manche corrente.
function reflexTap(state, cellIndex) {
  if (!state || state.finished) return { correct: false, ignored: true };
  if (state.cells[Number(cellIndex)] === state.target) {
    const fast = state.roundElapsedMs <= REFLEX_FAST_MS;
    state.score += fast ? 2 : 1;
    state.hits += 1;
    reflexAdvance(state);
    return { correct: true, fast };
  }
  state.misses += 1;
  state.roundElapsedMs += REFLEX_WRONG_PENALTY_MS;
  if (state.roundElapsedMs >= REFLEX_ROUND_MS) reflexAdvance(state);
  return { correct: false, fast: false };
}

// ------------------------------------------------------------------
// SMISTA IN VELOCITÀ — gli attrezzi compaiono uno alla volta e il
// giocatore li smista toccando la cassa giusta: «Del mestiere» o
// «Non è del mestiere». 60 secondi, massimo 3 errori, 1 punto per
// smistamento corretto. Tetto 30 punti. Motore puro.
// ------------------------------------------------------------------
const SORT_DURATION_MS = 60000;
const SORT_MAX_ERRORS = 3;
const SORT_MAX_POINTS = 30;

function createSortGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    current: null, score: 0, total: SORT_MAX_POINTS,
    errors: 0, sorted: 0, elapsedMs: 0, durationMs: SORT_DURATION_MS,
    finished: false, over: null,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  sortDeal(state);
  return state;
}

function sortDeal(state) {
  const rng = state.rng;
  const wantGood = rng() < 0.5 && state.pools.goodLabels.length > 0;
  const isGood = wantGood || state.pools.wrongLabels.length === 0;
  const pool = isGood ? state.pools.goodLabels : state.pools.wrongLabels;
  state.current = { label: pool.length ? pool[Math.floor(rng() * pool.length)] : 'Martello', isGood };
}

function sortTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}

// claim=true: il giocatore dice «è del mestiere». Restituisce
// l'esito; a 3 errori la partita finisce subito.
function sortChoose(state, claim) {
  if (!state || state.finished || !state.current) return { correct: false, ignored: true };
  const correct = Boolean(claim) === state.current.isGood;
  if (correct) { state.score += 1; state.sorted += 1; }
  else {
    state.errors += 1;
    if (state.errors >= SORT_MAX_ERRORS) { state.finished = true; state.over = 'errori'; return { correct }; }
  }
  sortDeal(state);
  return { correct };
}

function sortSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// ------------------------------------------------------------------
// SCHIVA I PERICOLI — il lavoratore si muove in basso col dito o
// con le frecce: dall'alto cadono pericoli (⚠️ e oggetti pesanti)
// da evitare e attrezzi giusti da raccogliere al volo. 3 vite
// (pericolo preso = una vita in meno), 60 secondi; punti: 1 per
// attrezzo raccolto + 1 ogni 5 secondi sopravvissuti. Tetto 30.
// Stessa fisica per posizione di Acchiappa gli attrezzi.
// ------------------------------------------------------------------
const DODGE_DURATION_MS = 60000;
const DODGE_MAX_POINTS = 30;
const DODGE_DANGERS = ['⚠️', '🧱', '🔩', '🪨', '💣', '☠️'];

function createDodgeGame({ goods = [], rng = Math.random } = {}) {
  return {
    items: [], basketX: 50, lives: ARCADE_START_LIVES,
    score: 0, total: DODGE_MAX_POINTS,
    elapsedMs: 0, durationMs: DODGE_DURATION_MS,
    spawnInMs: 250, nextId: 1, finished: false, over: null,
    caughtGood: 0, hitDanger: 0, survivalAwarded: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
}

function dodgeMoveBasket(state, xPercent) {
  return arcadeMoveBasket(state, xPercent);
}

function dodgeStep(state, dtMs) {
  const events = [];
  if (!state || state.finished) return events;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.elapsedMs += dt;
  state.spawnInMs -= dt;
  if (state.spawnInMs <= 0) {
    const rng = state.rng;
    const danger = rng() < 0.6 || !state.pools.goodLabels.length;
    state.items.push({
      id: state.nextId++,
      kind: danger ? 'danger' : 'good',
      label: danger ? DODGE_DANGERS[Math.floor(rng() * DODGE_DANGERS.length)] : state.pools.goodLabels[Math.floor(rng() * state.pools.goodLabels.length)],
      x: Math.round((8 + rng() * 84) * 10) / 10,
      y: -6,
      speedFactor: 0.95 + rng() * 0.3
    });
    state.spawnInMs = arcadeSpawnEvery(state);
  }
  const speed = arcadeFallSpeed(state) * 1.1;
  const stillFalling = [];
  for (const item of state.items) {
    item.y += speed * item.speedFactor * (dt / 1000);
    if (item.y >= ARCADE_CATCH_Y) {
      const caught = Math.abs(item.x - state.basketX) <= ARCADE_BASKET_HALF;
      if (caught) {
        if (item.kind === 'good') { state.score += 1; state.caughtGood += 1; events.push({ type: 'good', item }); }
        else { state.lives -= 1; state.hitDanger += 1; events.push({ type: 'bad', item }); }
        continue;
      }
      if (item.y > 106) continue;
    }
    stillFalling.push(item);
  }
  state.items = stillFalling;
  const survival = Math.floor(state.elapsedMs / 5000);
  if (survival > state.survivalAwarded) {
    state.score += survival - state.survivalAwarded;
    state.survivalAwarded = survival;
  }
  if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; }
  else if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return events;
}

// ------------------------------------------------------------------
// SEQUENZA DEGLI ATTREZZI (stile Simon) — una sequenza di attrezzi
// del mestiere si illumina uno dopo l'altro e il giocatore la
// ripete toccando gli attrezzi nello stesso ordine. Ogni round la
// sequenza cresce di uno; un errore chiude la partita. Punteggio:
// lunghezza della sequenza più lunga ripetuta per intero. Tetto 20.
// Motore puro: la schermata mostra la sequenza (sequenceToShow) e
// poi raccoglie i tocchi con sequenceTap.
// ------------------------------------------------------------------
const SEQUENCE_MAX_POINTS = 20;

function createSequenceGame({ goods = [], rng = Math.random } = {}) {
  const pads = [...new Set((goods || []).map(String).filter(Boolean))];
  const state = {
    pads: pads.length >= 2 ? pads : ['Martello', 'Chiave inglese'],
    sequence: [], inputIndex: 0, score: 0, total: SEQUENCE_MAX_POINTS,
    finished: false, round: 0,
    rng: typeof rng === 'function' ? rng : Math.random
  };
  sequenceGrow(state);
  return state;
}

function sequenceGrow(state) {
  const label = state.pads[Math.floor(state.rng() * state.pads.length)];
  state.sequence.push(label);
  state.round += 1;
  state.inputIndex = 0;
}

// La sequenza da mostrare in questo round (copia, così la schermata
// non può mutare il motore).
function sequenceToShow(state) {
  return state ? [...state.sequence] : [];
}

// Tocca un attrezzo: giusto → avanza; completata la sequenza →
// punteggio aggiornato e round successivo; sbagliato → fine.
function sequenceTap(state, label) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const expected = state.sequence[state.inputIndex];
  if (String(label) !== expected) {
    state.finished = true;
    return { correct: false, expected };
  }
  state.inputIndex += 1;
  if (state.inputIndex >= state.sequence.length) {
    state.score = state.sequence.length;
    if (state.score >= SEQUENCE_MAX_POINTS) { state.finished = true; return { correct: true, roundComplete: true, finished: true }; }
    sequenceGrow(state);
    return { correct: true, roundComplete: true };
  }
  return { correct: true, roundComplete: false };
}

// ------------------------------------------------------------------
// FASI IN VELOCITÀ — gli elementi delle fasi di un lavoro del
// mestiere compaiono sparsi sullo schermo e vanno toccati
// nell'ordine giusto, contro il tempo (60 secondi). Tocco fuori
// ordine: penalità di 3 secondi. Punti: 1 per fase giusta + 2 di
// bonus a lavoro completato; completato un lavoro, ne parte un
// altro. Tetto 30 punti. Motore puro.
// ------------------------------------------------------------------
const PHASES_DURATION_MS = 60000;
const PHASES_WRONG_PENALTY_MS = 3000;
const PHASES_MAX_POINTS = 30;

function createPhasesGame({ jobs = [], rng = Math.random } = {}) {
  const cleanJobs = (jobs || []).filter(j => j && Array.isArray(j.phases) && j.phases.length >= 3);
  const state = {
    jobs: cleanJobs.length ? cleanJobs : [{ job: 'Lavoro del mestiere', phases: ['Prepara', 'Esegui', 'Controlla'] }],
    jobIndex: -1, job: '', order: [], shuffled: [], picked: [],
    score: 0, total: PHASES_MAX_POINTS, jobsDone: 0, wrongTaps: 0,
    elapsedMs: 0, durationMs: PHASES_DURATION_MS,
    finished: false, over: null,
    rng: typeof rng === 'function' ? rng : Math.random
  };
  phasesDealJob(state);
  return state;
}

function phasesDealJob(state) {
  state.jobIndex = (state.jobIndex + 1) % state.jobs.length;
  const entry = state.jobs[state.jobIndex];
  state.job = entry.job;
  state.order = [...entry.phases];
  state.shuffled = [...entry.phases];
  const rng = state.rng;
  for (let i = state.shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [state.shuffled[i], state.shuffled[j]] = [state.shuffled[j], state.shuffled[i]];
  }
  if (state.shuffled.every((p, i) => p === state.order[i]) && state.shuffled.length > 1) {
    state.shuffled.push(state.shuffled.shift());
  }
  state.picked = [];
}

function phasesTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}

// Tocca un elemento: se è la prossima fase giusta → punto e
// avanza (a lavoro finito: bonus e nuovo lavoro); altrimenti
// penalità di tempo.
function phasesTap(state, label) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const expected = state.order[state.picked.length];
  if (String(label) === expected) {
    state.picked.push(label);
    state.score += 1;
    if (state.picked.length >= state.order.length) {
      state.score += 2;
      state.jobsDone += 1;
      phasesDealJob(state);
      return { correct: true, jobComplete: true };
    }
    return { correct: true, jobComplete: false };
  }
  state.wrongTaps += 1;
  state.elapsedMs += PHASES_WRONG_PENALTY_MS;
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return { correct: false, expected };
}

function phasesSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// ==================================================================
// CATALOGO ARCADE COMPLETO (decisione di Ivan del 2026-12-28 ore
// 17:30: 24 minigiochi veri già in questa versione, con grafica
// curata). Qui sotto gli altri 18 motori, tutti puri e collaudabili
// come i primi 6: niente DOM, tempo che avanza solo coi tick della
// schermata, casualità iniettabile. Ogni gioco ha punteggio,
// tetto proprio e condizione di fine; le schermate (app.js)
// disegnano lo stato e raccolgono i tocchi.
// ==================================================================

// Nucleo condiviso delle manche a scelta con tempo: prompt,
// opzioni, risposta giusta, orologio per manche. Ogni gioco lo
// specializza con i suoi contenuti e il suo punteggio.
function createRoundCore({ items = [], roundMs = 6000, rng = Math.random } = {}) {
  return {
    items, roundMs, index: 0, total: items.length, score: 0,
    roundElapsedMs: 0, finished: items.length === 0, hits: 0, misses: 0,
    rng: typeof rng === 'function' ? rng : Math.random,
    current() { return this.items[this.index] || null; },
    tick(dtMs) {
      if (this.finished) return this;
      this.roundElapsedMs += Math.max(0, Number(dtMs) || 0);
      if (this.roundElapsedMs >= this.roundMs) this.advance(false);
      return this;
    },
    advance() {
      this.index += 1;
      this.roundElapsedMs = 0;
      if (this.index >= this.total) this.finished = true;
    }
  };
}

// 7. PESCA L'ATTREZZO GIUSTO — gli attrezzi scorrono sul nastro da
// sinistra a destra su 3 corsie: tocca quelli del mestiere prima
// che escano; sbagliati o pericolosi toccati = una vita in meno.
const CONVEYOR_DURATION_MS = 60000;
const CONVEYOR_MAX_POINTS = 30;
function createConveyorGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  return {
    items: [], lives: ARCADE_START_LIVES, score: 0, total: CONVEYOR_MAX_POINTS,
    elapsedMs: 0, durationMs: CONVEYOR_DURATION_MS, spawnInMs: 200, nextId: 1,
    finished: false, over: null, caughtGood: 0, caughtBad: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
}
function conveyorTick(state, dtMs) {
  const events = [];
  if (!state || state.finished) return events;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.elapsedMs += dt;
  state.spawnInMs -= dt;
  if (state.spawnInMs <= 0) {
    const rng = state.rng;
    const roll = rng();
    const kind = roll >= 0.82 ? 'danger' : roll >= 0.5 ? 'wrong' : 'good';
    const pool = kind === 'good' ? state.pools.goodLabels : state.pools.wrongLabels;
    state.items.push({
      id: state.nextId++, kind,
      label: kind === 'danger' ? ARCADE_DANGERS[Math.floor(rng() * ARCADE_DANGERS.length)] : (pool.length ? pool[Math.floor(rng() * pool.length)] : 'Martello'),
      x: -8, lane: Math.floor(rng() * 3), speed: 14 + rng() * 8 + state.elapsedMs / 4000
    });
    state.spawnInMs = 700;
  }
  const still = [];
  for (const item of state.items) {
    item.x += item.speed * (dt / 1000);
    if (item.x > 108) { events.push({ type: 'exit', item }); continue; }
    still.push(item);
  }
  state.items = still;
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return events;
}
function conveyorTap(state, itemId) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const idx = state.items.findIndex(i => i.id === itemId);
  if (idx < 0) return { correct: false, ignored: true };
  const [item] = state.items.splice(idx, 1);
  if (item.kind === 'good') { state.score += 1; state.caughtGood += 1; return { correct: true, item }; }
  state.lives -= 1; state.caughtBad += 1;
  if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; }
  return { correct: false, item };
}

// 8. CENTRA IL BERSAGLIO — un indicatore corre avanti e indietro
// sulla barra: fermalo nella zona verde dell'attrezzo nominato.
// 8 manche: centro perfetto 3 punti, zona verde 2, vicino 1.
const AIM_ROUNDS = 8;
const AIM_MAX_POINTS = 24;
function createAimGame({ goods = [], rng = Math.random } = {}) {
  const labels = [...new Set((goods || []).map(String).filter(Boolean))];
  const state = {
    pos: 0, dir: 1, speed: 55, index: 0, total: AIM_ROUNDS, score: 0,
    zoneCenter: 50, zoneHalf: 12, target: '', finished: false, hits: 0,
    labels: labels.length ? labels : ['Martello'],
    rng: typeof rng === 'function' ? rng : Math.random
  };
  aimDeal(state);
  return state;
}
function aimDeal(state) {
  const rng = state.rng;
  state.zoneCenter = 22 + Math.floor(rng() * 56);
  state.zoneHalf = Math.max(6, 12 - state.index);
  state.target = state.labels[Math.floor(rng() * state.labels.length)];
  state.speed = 55 + state.index * 9;
  state.pos = rng() < 0.5 ? 0 : 100;
  state.dir = state.pos === 0 ? 1 : -1;
}
function aimTick(state, dtMs) {
  if (!state || state.finished) return state;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.pos += state.dir * state.speed * (dt / 1000);
  if (state.pos >= 100) { state.pos = 100; state.dir = -1; }
  if (state.pos <= 0) { state.pos = 0; state.dir = 1; }
  return state;
}
function aimStop(state) {
  if (!state || state.finished) return { points: 0, ignored: true };
  const dist = Math.abs(state.pos - state.zoneCenter);
  const points = dist <= 2 ? 3 : dist <= state.zoneHalf ? 2 : dist <= state.zoneHalf + 8 ? 1 : 0;
  state.score += points;
  if (points >= 2) state.hits += 1;
  state.index += 1;
  if (state.index >= state.total) state.finished = true; else aimDeal(state);
  return { points, dist };
}

// 9. TROVA L'INTRUSO — griglia di attrezzi del mestiere con UN
// attrezzo di un altro mestiere nascosto dentro: trovalo in fretta.
// 8 manche, 8 secondi a manche: intruso trovato 2 punti, tocco
// sbagliato −1 punto (minimo 0).
const INTRUDER_ROUNDS = 8;
const INTRUDER_ROUND_MS = 8000;
const INTRUDER_MAX_POINTS = 16;
function createIntruderGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    cells: [], intruderIndex: -1, index: 0, total: INTRUDER_ROUNDS, score: 0,
    roundElapsedMs: 0, finished: false, found: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  intruderDeal(state);
  return state;
}
function intruderDeal(state) {
  const rng = state.rng;
  const goods = state.pools.goodLabels.length ? state.pools.goodLabels : ['Martello'];
  const wrongs = state.pools.wrongLabels.length ? state.pools.wrongLabels : ['Stetoscopio'];
  const cells = [];
  while (cells.length < 8) cells.push(goods[Math.floor(rng() * goods.length)]);
  const intruder = wrongs[Math.floor(rng() * wrongs.length)];
  state.intruderIndex = Math.floor(rng() * 9);
  cells.splice(state.intruderIndex, 0, intruder);
  state.cells = cells.slice(0, 9);
  state.intruderIndex = state.cells.indexOf(intruder);
  state.roundElapsedMs = 0;
}
function intruderTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.roundElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.roundElapsedMs >= INTRUDER_ROUND_MS) intruderAdvance(state);
  return state;
}
function intruderAdvance(state) {
  state.index += 1;
  if (state.index >= state.total) { state.finished = true; return; }
  intruderDeal(state);
}
function intruderTap(state, cellIndex) {
  if (!state || state.finished) return { correct: false, ignored: true };
  if (Number(cellIndex) === state.intruderIndex) {
    state.score += 2; state.found += 1;
    intruderAdvance(state);
    return { correct: true };
  }
  state.score = Math.max(0, state.score - 1);
  return { correct: false };
}

// 10. CONTA GLI ATTREZZI — un gruppo di attrezzi si mostra per
// 3 secondi, poi sparisce: quanti erano quelli nominati? 6 manche,
// risposta giusta 2 punti. Tetto 12.
const COUNT_ROUNDS = 6;
const COUNT_SHOW_MS = 3000;
const COUNT_MAX_POINTS = 12;
function createCountGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    shown: [], target: '', answer: 0, options: [], phase: 'show', showElapsedMs: 0,
    index: 0, total: COUNT_ROUNDS, score: 0, finished: false, hits: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  countDeal(state);
  return state;
}
function countDeal(state) {
  const rng = state.rng;
  const goods = state.pools.goodLabels.length ? state.pools.goodLabels : ['Martello'];
  const wrongs = state.pools.wrongLabels;
  state.target = goods[Math.floor(rng() * goods.length)];
  const targetCount = 2 + Math.floor(rng() * 5);
  const shown = [];
  for (let i = 0; i < targetCount; i++) shown.push(state.target);
  const others = 2 + Math.floor(rng() * 3);
  const otherPool = [...goods.filter(g => g !== state.target), ...wrongs];
  for (let i = 0; i < others && otherPool.length; i++) shown.push(otherPool[Math.floor(rng() * otherPool.length)]);
  for (let i = shown.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [shown[i], shown[j]] = [shown[j], shown[i]]; }
  state.shown = shown;
  state.answer = targetCount;
  const candidates = [targetCount + 1, targetCount + 2, Math.max(0, targetCount - 1), Math.max(0, targetCount - 2), targetCount + 3]
    .filter((v, i, arr) => v !== targetCount && arr.indexOf(v) === i);
  state.options = [targetCount, candidates[0], candidates[1]].sort((a, b) => a - b);
  state.phase = 'show';
  state.showElapsedMs = 0;
}
function countTick(state, dtMs) {
  if (!state || state.finished || state.phase !== 'show') return state;
  state.showElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.showElapsedMs >= COUNT_SHOW_MS) state.phase = 'ask';
  return state;
}
function countAnswer(state, value) {
  if (!state || state.finished || state.phase !== 'ask') return { correct: false, ignored: true };
  const correct = Number(value) === state.answer;
  if (correct) { state.score += 2; state.hits += 1; }
  state.index += 1;
  if (state.index >= state.total) state.finished = true; else countDeal(state);
  return { correct };
}

// 11. MEMORIA A TEMPO — coppie di attrezzi uguali da scoprire
// contro il tempo (60 secondi): 6 coppie, 2 punti a coppia.
const TIMED_MEMORY_PAIRS = 6;
const TIMED_MEMORY_MS = 60000;
const TIMED_MEMORY_MAX_POINTS = 12;
function createTimedMemoryGame({ goods = [], rng = Math.random } = {}) {
  const labels = [...new Set((goods || []).map(String).filter(Boolean))];
  const chosen = [];
  const rngFn = typeof rng === 'function' ? rng : Math.random;
  const pool = [...labels];
  while (chosen.length < TIMED_MEMORY_PAIRS && pool.length) {
    chosen.push(pool.splice(Math.floor(rngFn() * pool.length), 1)[0]);
  }
  while (chosen.length < TIMED_MEMORY_PAIRS) chosen.push('Martello');
  const deck = [];
  for (const label of chosen) { deck.push({ label, matched: false }); deck.push({ label, matched: false }); }
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(rngFn() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  return {
    deck, open: [], found: 0, pairs: TIMED_MEMORY_PAIRS, total: TIMED_MEMORY_MAX_POINTS, moves: 0, score: 0,
    elapsedMs: 0, durationMs: TIMED_MEMORY_MS, finished: false, over: null,
    rng: rngFn
  };
}
function timedMemoryTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}
function timedMemoryFlip(state, index) {
  if (!state || state.finished) return { ignored: true };
  const card = state.deck[Number(index)];
  if (!card || card.matched || state.open.includes(Number(index)) || state.open.length >= 2) return { ignored: true };
  state.open.push(Number(index));
  if (state.open.length === 2) {
    state.moves += 1;
    const [a, b] = state.open;
    if (state.deck[a].label === state.deck[b].label) {
      state.deck[a].matched = true; state.deck[b].matched = true;
      state.found += 1; state.score += 2;
      state.open = [];
      if (state.found >= state.pairs) { state.finished = true; state.over = 'completata'; }
      return { match: true };
    }
    return { match: false, pendingClose: true };
  }
  return { match: null };
}
function timedMemoryClose(state) {
  if (state && state.open.length === 2) state.open = [];
  return state;
}

// 12. PERCORSO SICURO — griglia 4×5: sali riga per riga toccando
// solo le caselle sicure; ogni riga nasconde dei pericoli (una vita
// in meno se li tocchi). Riga superata 1 punto, percorso completo
// (5 righe) 3 punti di bonus. 60 secondi, 3 vite. Tetto 30.
const PATH_ROWS = 5;
const PATH_COLS = 4;
const PATH_DURATION_MS = 60000;
const PATH_MAX_POINTS = 30;
function createPathGame({ rng = Math.random } = {}) {
  const state = {
    dangers: [], revealed: [], row: PATH_ROWS - 1, score: 0, total: PATH_MAX_POINTS,
    lives: ARCADE_START_LIVES, pathsDone: 0, elapsedMs: 0, durationMs: PATH_DURATION_MS,
    finished: false, over: null,
    rng: typeof rng === 'function' ? rng : Math.random
  };
  pathDeal(state);
  return state;
}
function pathDeal(state) {
  const rng = state.rng;
  state.dangers = [];
  state.revealed = [];
  for (let r = 0; r < PATH_ROWS; r++) {
    const rowDangers = new Set();
    const count = r === PATH_ROWS - 1 ? 1 : 2;
    while (rowDangers.size < count) rowDangers.add(Math.floor(rng() * PATH_COLS));
    state.dangers.push(rowDangers);
    state.revealed.push(new Set());
  }
  state.row = PATH_ROWS - 1;
}
function pathTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}
function pathTap(state, row, col) {
  if (!state || state.finished) return { correct: false, ignored: true };
  if (Number(row) !== state.row) return { correct: false, ignored: true, wrongRow: true };
  const c = Number(col);
  if (state.dangers[state.row].has(c)) {
    state.revealed[state.row].add(c);
    state.lives -= 1;
    if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; }
    return { correct: false, danger: true };
  }
  state.score += 1;
  state.row -= 1;
  if (state.row < 0) {
    state.score += 3;
    state.pathsDone += 1;
    pathDeal(state);
    return { correct: true, pathComplete: true };
  }
  return { correct: true };
}

// 13. RUOTA DEGLI ATTREZZI — l'evidenziazione gira sulla ruota
// degli attrezzi sempre più in fretta: fermala sull'attrezzo
// nominato. 6 manche: fermata giusta 3 punti. Tetto 18.
const WHEEL_ROUNDS = 6;
const WHEEL_MAX_POINTS = 18;
function createWheelGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const rngFn = typeof rng === 'function' ? rng : Math.random;
  const goodLabels = [...new Set((goods || []).map(String).filter(Boolean))];
  const wrongLabels = [...new Set((wrongs || []).map(String).filter(Boolean))].filter(l => !goodLabels.includes(l));
  const ring = [];
  const pool = [...goodLabels, ...wrongLabels];
  while (ring.length < 8 && pool.length) ring.push(pool.splice(Math.floor(rngFn() * pool.length), 1)[0]);
  while (ring.length < 8) ring.push('Martello');
  const state = {
    ring, highlight: 0, stepMs: 380, stepElapsedMs: 0,
    target: '', index: 0, total: WHEEL_ROUNDS, score: 0, finished: false, hits: 0,
    goodLabels: goodLabels.length ? goodLabels : ['Martello'],
    rng: rngFn
  };
  wheelDeal(state);
  return state;
}
function wheelDeal(state) {
  state.target = state.goodLabels[Math.floor(state.rng() * state.goodLabels.length)];
  if (!state.ring.includes(state.target)) state.ring[Math.floor(state.rng() * state.ring.length)] = state.target;
  state.stepMs = Math.max(140, 380 - state.index * 45);
  state.stepElapsedMs = 0;
}
function wheelTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.stepElapsedMs += Math.max(0, Number(dtMs) || 0);
  while (state.stepElapsedMs >= state.stepMs) {
    state.stepElapsedMs -= state.stepMs;
    state.highlight = (state.highlight + 1) % state.ring.length;
  }
  return state;
}
function wheelStop(state) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const correct = state.ring[state.highlight] === state.target;
  if (correct) { state.score += 3; state.hits += 1; }
  state.index += 1;
  if (state.index >= state.total) state.finished = true; else wheelDeal(state);
  return { correct };
}

// 14. BILANCIA IL CARICO — l'indicatore del carico scivola da solo
// fuori centro: riportalo nella zona verde coi pulsanti ◀ ▶ e
// tienilo lì. 45 secondi: 1 punto ogni 2 secondi in zona verde.
// Tetto 20.
const BALANCE_DURATION_MS = 45000;
const BALANCE_ZONE = 15;
const BALANCE_MAX_POINTS = 20;
function createBalanceGame({ rng = Math.random } = {}) {
  return {
    value: 0, pull: 6, elapsedMs: 0, durationMs: BALANCE_DURATION_MS,
    inZoneMs: 0, score: 0, total: BALANCE_MAX_POINTS, finished: false,
    rng: typeof rng === 'function' ? rng : Math.random
  };
}
function balanceTick(state, dtMs) {
  if (!state || state.finished) return state;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.elapsedMs += dt;
  if (state.rng() < 0.02) state.pull = (state.rng() * 2 - 1) * 14;
  state.value += state.pull * (dt / 1000) + (state.rng() * 2 - 1) * 6 * (dt / 1000);
  state.value = Math.max(-60, Math.min(60, state.value));
  if (Math.abs(state.value) <= BALANCE_ZONE) {
    state.inZoneMs += dt;
    state.score = Math.min(state.total, Math.floor(state.inZoneMs / 2000));
  }
  if (state.elapsedMs >= state.durationMs) state.finished = true;
  return state;
}
function balancePush(state, dir) {
  if (!state || state.finished) return state;
  state.value = Math.max(-60, Math.min(60, state.value + (Number(dir) < 0 ? -11 : 11)));
  return state;
}
function balanceSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// 15. ABBINA ATTREZZO E MESTIERE — un attrezzo al centro: di quale
// mestiere è? 10 manche a tempo (6 s), 1 punto per abbinamento
// giusto. Contenuti: attrezzi e famiglie di TUTTI i mestieri.
// Tetto 10.
const MATCH_MAX_POINTS = 10;
function createMatchGame({ items = [], rng = Math.random } = {}) {
  const core = createRoundCore({ items, roundMs: 6000, rng });
  core.total = items.length;
  return Object.assign(core, { maxPoints: MATCH_MAX_POINTS });
}
function matchTick(state, dtMs) { return state?.tick(dtMs); }
function matchAnswer(state, optionIndex) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const item = state.current();
  if (!item) return { correct: false, ignored: true };
  const correct = Number(optionIndex) === item.answerIndex;
  if (correct) { state.score += 1; state.hits += 1; } else state.misses += 1;
  state.advance();
  return { correct };
}

// 16. COMPLETA LA PAROLA — il nome di un attrezzo del mestiere con
// un pezzo mancante: scegli il pezzo giusto tra 3, in fretta.
// 8 manche (6 s): giusto veloce 2 punti, giusto lento 1. Tetto 16.
const WORD_MAX_POINTS = 16;
function createWordGame({ items = [], rng = Math.random } = {}) {
  return Object.assign(createRoundCore({ items, roundMs: 6000, rng }), { maxPoints: WORD_MAX_POINTS });
}
function wordTick(state, dtMs) { return state?.tick(dtMs); }
function wordAnswer(state, optionIndex) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const item = state.current();
  if (!item) return { correct: false, ignored: true };
  const correct = Number(optionIndex) === item.answerIndex;
  const fast = state.roundElapsedMs <= 2000;
  if (correct) { state.score += fast ? 2 : 1; state.hits += 1; } else state.misses += 1;
  state.advance();
  return { correct, fast };
}

// 17. CACCIA AGLI ATTREZZI — attrezzi sparsi sullo schermo: trova e
// tocca i 3 attrezzi del mestiere richiesti, tra i distrattori.
// Tocco sbagliato: −2 secondi. Trovati tutti, parte una nuova
// ondata. 45 secondi, 1 punto per attrezzo trovato. Tetto 30.
const HUNT_DURATION_MS = 45000;
const HUNT_MAX_POINTS = 30;
function createHuntGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    items: [], targets: [], foundInWave: 0, waves: 0, score: 0, total: HUNT_MAX_POINTS,
    elapsedMs: 0, durationMs: HUNT_DURATION_MS, finished: false, over: null, nextId: 1,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  huntDeal(state);
  return state;
}
function huntDeal(state) {
  const rng = state.rng;
  const goods = state.pools.goodLabels.length ? state.pools.goodLabels : ['Martello'];
  const wrongs = state.pools.wrongLabels;
  const targetPool = [...goods];
  const targets = [];
  while (targets.length < 3 && targetPool.length) targets.push(targetPool.splice(Math.floor(rng() * targetPool.length), 1)[0]);
  while (targets.length < 3) targets.push(goods[0]);
  state.targets = targets;
  state.foundInWave = 0;
  const items = [];
  const usedSpots = [];
  const spot = () => {
    for (let tries = 0; tries < 12; tries++) {
      const x = 6 + Math.floor(rng() * 84);
      const y = 6 + Math.floor(rng() * 78);
      if (usedSpots.every(([ux, uy]) => Math.abs(ux - x) > 14 || Math.abs(uy - y) > 16)) { usedSpots.push([x, y]); return { x, y }; }
    }
    return { x: 6 + Math.floor(rng() * 84), y: 6 + Math.floor(rng() * 78) };
  };
  for (const label of targets) items.push({ id: state.nextId++, label, kind: 'target', found: false, ...spot() });
  const distractors = 6;
  for (let i = 0; i < distractors; i++) {
    const pool = wrongs.length ? wrongs : goods;
    items.push({ id: state.nextId++, label: pool[Math.floor(rng() * pool.length)], kind: 'distractor', found: false, ...spot() });
  }
  state.items = items;
}
function huntTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}
function huntTap(state, itemId) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const item = state.items.find(i => i.id === itemId);
  if (!item || item.found) return { correct: false, ignored: true };
  if (item.kind === 'target') {
    item.found = true;
    state.score += 1;
    state.foundInWave += 1;
    if (state.foundInWave >= state.targets.length) { state.waves += 1; huntDeal(state); return { correct: true, waveComplete: true }; }
    return { correct: true };
  }
  state.elapsedMs += 2000;
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return { correct: false };
}
function huntSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// 18. IMPILA I COLLI — un collo scorre sopra la pila: tocca per
// lasciarlo cadere nel punto giusto. Allineamento perfetto 3
// punti, buono 2, sufficiente 1; fuori pila: una vita in meno.
// 10 lanci o 3 errori. Tetto 30.
const STACK_DROPS = 10;
const STACK_MAX_POINTS = 30;
function createStackGame({ rng = Math.random } = {}) {
  return {
    x: 0, dir: 1, speed: 46, baseX: 50, drops: 0, total: STACK_MAX_POINTS,
    maxDrops: STACK_DROPS, score: 0, lives: ARCADE_START_LIVES, stack: [],
    finished: false, over: null,
    rng: typeof rng === 'function' ? rng : Math.random
  };
}
function stackTick(state, dtMs) {
  if (!state || state.finished) return state;
  const dt = Math.max(0, Math.min(100, Number(dtMs) || 0));
  state.x += state.dir * state.speed * (dt / 1000);
  if (state.x >= 92) { state.x = 92; state.dir = -1; }
  if (state.x <= 8) { state.x = 8; state.dir = 1; }
  return state;
}
function stackDrop(state) {
  if (!state || state.finished) return { points: 0, ignored: true };
  const diff = Math.abs(state.x - state.baseX);
  const points = diff <= 3 ? 3 : diff <= 10 ? 2 : diff <= 18 ? 1 : 0;
  state.drops += 1;
  if (points > 0) {
    state.score += points;
    state.stack.push(state.x);
    state.baseX = state.x;
    state.speed += 4;
  } else {
    state.lives -= 1;
    if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; return { points, diff }; }
  }
  if (state.drops >= state.maxDrops) { state.finished = true; state.over = 'lanci'; }
  return { points, diff };
}

// 19. SPUNTA L'ATTREZZO — gli attrezzi spuntano a sorpresa nelle
// caselle della griglia: tocca in fretta quelli del mestiere,
// lascia stare i distrattori ed evita i pericoli (una vita in
// meno). 45 secondi, 3 vite, 1 punto per attrezzo giusto. Tetto 30.
const POP_DURATION_MS = 45000;
const POP_SHOW_MS = 950;
const POP_MAX_POINTS = 30;
function createPopGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    current: null, gapMs: 0, score: 0, total: POP_MAX_POINTS,
    lives: ARCADE_START_LIVES, elapsedMs: 0, durationMs: POP_DURATION_MS,
    finished: false, over: null, caught: 0,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  popSpawn(state);
  return state;
}
function popSpawn(state) {
  const rng = state.rng;
  const roll = rng();
  const kind = roll >= 0.82 ? 'danger' : roll >= 0.55 ? 'wrong' : 'good';
  const pool = kind === 'good' ? state.pools.goodLabels : state.pools.wrongLabels;
  state.current = {
    kind,
    label: kind === 'danger' ? ARCADE_DANGERS[Math.floor(rng() * ARCADE_DANGERS.length)] : (pool.length ? pool[Math.floor(rng() * pool.length)] : 'Martello'),
    cell: Math.floor(rng() * 9),
    leftMs: POP_SHOW_MS
  };
}
function popTick(state, dtMs) {
  if (!state || state.finished) return state;
  const dt = Math.max(0, Number(dtMs) || 0);
  state.elapsedMs += dt;
  if (state.current) {
    state.current.leftMs -= dt;
    if (state.current.leftMs <= 0) { state.current = null; state.gapMs = 220; }
  } else {
    state.gapMs -= dt;
    if (state.gapMs <= 0) popSpawn(state);
  }
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}
function popTap(state, cellIndex) {
  if (!state || state.finished || !state.current) return { correct: false, ignored: true };
  if (Number(cellIndex) !== state.current.cell) return { correct: false, ignored: true };
  const kind = state.current.kind;
  state.current = null;
  state.gapMs = 220;
  if (kind === 'good') { state.score += 1; state.caught += 1; return { correct: true }; }
  if (kind === 'danger') {
    state.lives -= 1;
    if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; }
    return { correct: false, danger: true };
  }
  state.elapsedMs += 2000;
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return { correct: false };
}
function popSecondsLeft(state) {
  return Math.max(0, Math.ceil(((state?.durationMs || 0) - (state?.elapsedMs || 0)) / 1000));
}

// 20. MEMORIA FLASH — 4 attrezzi si mostrano per 3 secondi, poi si
// nascondono: ritrovali nella griglia da 9. 5 manche: 1 punto per
// attrezzo ritrovato, tocco sbagliato −1 (minimo 0). Tetto 20.
const FLASH_ROUNDS = 5;
const FLASH_SHOW_MS = 3000;
const FLASH_MAX_POINTS = 20;
function createFlashGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const state = {
    shownSet: [], grid: [], picked: [], phase: 'show', showElapsedMs: 0,
    index: 0, rounds: FLASH_ROUNDS, score: 0, total: FLASH_MAX_POINTS, finished: false,
    pools: { goodLabels: [...new Set((goods || []).map(String).filter(Boolean))], wrongLabels: [...new Set((wrongs || []).map(String).filter(Boolean))] },
    rng: typeof rng === 'function' ? rng : Math.random
  };
  flashDeal(state);
  return state;
}
function flashDeal(state) {
  const rng = state.rng;
  const goods = state.pools.goodLabels.length ? state.pools.goodLabels : ['Martello'];
  const shownPool = [...goods];
  const shown = [];
  while (shown.length < 4 && shownPool.length) shown.push(shownPool.splice(Math.floor(rng() * shownPool.length), 1)[0]);
  while (shown.length < 4) shown.push(goods[0]);
  state.shownSet = shown;
  const others = [...goods.filter(g => !shown.includes(g)), ...state.pools.wrongLabels];
  const grid = [...shown];
  while (grid.length < 9 && others.length) {
    const pick = others.splice(Math.floor(rng() * others.length), 1)[0];
    if (!grid.includes(pick)) grid.push(pick);
  }
  while (grid.length < 9) grid.push(goods[0]);
  for (let i = grid.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [grid[i], grid[j]] = [grid[j], grid[i]]; }
  state.grid = grid;
  state.picked = [];
  state.phase = 'show';
  state.showElapsedMs = 0;
}
function flashTick(state, dtMs) {
  if (!state || state.finished || state.phase !== 'show') return state;
  state.showElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.showElapsedMs >= FLASH_SHOW_MS) state.phase = 'pick';
  return state;
}
function flashTap(state, label) {
  if (!state || state.finished || state.phase !== 'pick') return { correct: false, ignored: true };
  const name = String(label);
  if (state.picked.includes(name)) return { correct: false, ignored: true };
  if (state.shownSet.includes(name)) {
    state.picked.push(name);
    state.score += 1;
    if (state.picked.length >= state.shownSet.length) {
      state.index += 1;
      if (state.index >= state.rounds) state.finished = true; else flashDeal(state);
      return { correct: true, roundComplete: true };
    }
    return { correct: true };
  }
  state.score = Math.max(0, state.score - 1);
  return { correct: false };
}

// 21. COPPIE ATTREZZO–USO — sul tavolo, scoperte, le carte degli
// attrezzi e quelle dei loro usi, mescolate: tocca un attrezzo e
// poi il suo uso giusto. 6 coppie, 2 punti a coppia, 60 secondi.
// Tetto 12.
const PAIRS_COUNT = 6;
const PAIRS_DURATION_MS = 60000;
const PAIRS_MAX_POINTS = 12;
function createPairsGame({ pairs = [], rng = Math.random } = {}) {
  const rngFn = typeof rng === 'function' ? rng : Math.random;
  const clean = (pairs || []).filter(p => p && p.tool && p.use).slice(0, PAIRS_COUNT);
  const cards = [];
  for (const p of clean) {
    cards.push({ id: `t-${p.tool}`, kind: 'tool', key: p.tool, label: p.tool, matched: false });
    cards.push({ id: `u-${p.tool}`, kind: 'use', key: p.tool, label: p.use, matched: false });
  }
  for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(rngFn() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
  return {
    cards, selected: null, found: 0, pairsTotal: clean.length, total: PAIRS_MAX_POINTS,
    score: 0, errors: 0, elapsedMs: 0, durationMs: PAIRS_DURATION_MS,
    finished: clean.length === 0, over: null,
    rng: rngFn
  };
}
function pairsTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.elapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.elapsedMs >= state.durationMs) { state.finished = true; state.over = 'tempo'; }
  return state;
}
function pairsSelect(state, cardId) {
  if (!state || state.finished) return { ignored: true };
  const card = state.cards.find(c => c.id === cardId);
  if (!card || card.matched) return { ignored: true };
  if (!state.selected) { state.selected = cardId; return { selected: true }; }
  if (state.selected === cardId) { state.selected = null; return { deselected: true }; }
  const first = state.cards.find(c => c.id === state.selected);
  state.selected = null;
  if (first && first.kind !== card.kind && first.key === card.key) {
    first.matched = true; card.matched = true;
    state.found += 1; state.score += 2;
    if (state.found >= state.pairsTotal) { state.finished = true; state.over = 'completata'; }
    return { match: true };
  }
  state.errors += 1;
  return { match: false };
}

// 22. È DEL MESTIERE? (vai/non vai) — gli attrezzi scorrono uno
// alla volta: tocca il pulsante SOLO quando l'attrezzo è del
// mestiere scelto. Tocco su attrezzo estraneo: una vita in meno.
// Mazzo fisso: 12 giusti e 8 estranei; punti = giusti presi.
// Tetto 12.
const GNG_GOOD = 12;
const GNG_WRONG = 8;
const GNG_ITEM_MS = 1400;
const GNG_MAX_POINTS = 12;
function createGoNoGoGame({ goods = [], wrongs = [], rng = Math.random } = {}) {
  const rngFn = typeof rng === 'function' ? rng : Math.random;
  const goodLabels = [...new Set((goods || []).map(String).filter(Boolean))];
  const wrongLabels = [...new Set((wrongs || []).map(String).filter(Boolean))].filter(l => !goodLabels.includes(l));
  const deck = [];
  for (let i = 0; i < GNG_GOOD; i++) deck.push({ label: goodLabels.length ? goodLabels[Math.floor(rngFn() * goodLabels.length)] : 'Martello', isGood: true });
  for (let i = 0; i < GNG_WRONG; i++) deck.push({ label: wrongLabels.length ? wrongLabels[Math.floor(rngFn() * wrongLabels.length)] : 'Stetoscopio', isGood: false });
  for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(rngFn() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
  return {
    deck, index: 0, itemElapsedMs: 0, tapped: false,
    score: 0, total: GNG_MAX_POINTS, lives: ARCADE_START_LIVES,
    finished: false, over: null, taken: 0,
    rng: rngFn
  };
}
function gngCurrent(state) { return state && !state.finished ? state.deck[state.index] || null : null; }
function gngAdvance(state) {
  state.index += 1;
  state.itemElapsedMs = 0;
  state.tapped = false;
  if (state.index >= state.deck.length) { state.finished = true; state.over = 'mazzo'; }
}
function gngTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.itemElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.itemElapsedMs >= GNG_ITEM_MS) gngAdvance(state);
  return state;
}
function gngTap(state) {
  if (!state || state.finished || state.tapped) return { correct: false, ignored: true };
  const item = gngCurrent(state);
  if (!item) return { correct: false, ignored: true };
  state.tapped = true;
  if (item.isGood) {
    state.score += 1; state.taken += 1;
    gngAdvance(state);
    return { correct: true };
  }
  state.lives -= 1;
  if (state.lives <= 0) { state.lives = 0; state.finished = true; state.over = 'vite'; return { correct: false }; }
  gngAdvance(state);
  return { correct: false };
}

// 23. LA FASE MANCANTE — un lavoro del mestiere con una fase
// sostituita da «_____»: scegli la fase giusta tra 3, contro il
// tempo. 6 manche (8 s): fase giusta 2 punti. Tetto 12.
const MISSING_MAX_POINTS = 12;
function createMissingPhaseGame({ items = [], rng = Math.random } = {}) {
  return Object.assign(createRoundCore({ items, roundMs: 8000, rng }), { maxPoints: MISSING_MAX_POINTS });
}
function missingPhaseTick(state, dtMs) { return state?.tick(dtMs); }
function missingPhaseAnswer(state, optionIndex) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const item = state.current();
  if (!item) return { correct: false, ignored: true };
  const correct = Number(optionIndex) === item.answerIndex;
  if (correct) { state.score += 2; state.hits += 1; } else state.misses += 1;
  state.advance();
  return { correct };
}

// 24. SICUREZZA LAMPO — frasi di sicurezza del mestiere, una alla
// volta con 4 secondi per rispondere Vero o Falso: giusta 1 punto,
// ogni 3 giuste di fila 1 punto bonus. 12 frasi. Tetto 16.
const SAFETY_DASH_COUNT = 12;
const SAFETY_DASH_MS = 4000;
const SAFETY_DASH_MAX_POINTS = 16;
function createSafetyDashGame({ bank = [], rng = Math.random } = {}) {
  const rngFn = typeof rng === 'function' ? rng : Math.random;
  const items = [...(bank || [])];
  for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(rngFn() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
  return {
    items: items.slice(0, SAFETY_DASH_COUNT), index: 0, total: SAFETY_DASH_MAX_POINTS,
    count: Math.min(SAFETY_DASH_COUNT, items.length), score: 0, streak: 0,
    roundElapsedMs: 0, finished: items.length === 0,
    rng: rngFn,
    current() { return this.items[this.index] || null; }
  };
}
function safetyDashTick(state, dtMs) {
  if (!state || state.finished) return state;
  state.roundElapsedMs += Math.max(0, Number(dtMs) || 0);
  if (state.roundElapsedMs >= SAFETY_DASH_MS) {
    state.streak = 0;
    safetyDashAdvance(state);
  }
  return state;
}
function safetyDashAdvance(state) {
  state.index += 1;
  state.roundElapsedMs = 0;
  if (state.index >= state.count) state.finished = true;
}
function safetyDashAnswer(state, value) {
  if (!state || state.finished) return { correct: false, ignored: true };
  const item = state.current();
  if (!item) return { correct: false, ignored: true };
  const correct = Boolean(value) === Boolean(item.truth);
  if (correct) {
    state.score += 1;
    state.streak += 1;
    if (state.streak % 3 === 0) state.score += 1;
  } else state.streak = 0;
  safetyDashAdvance(state);
  return { correct };
}

;
// SEZIONE «NOVITÀ» — i 30 servizi approvati da Ivan il 2026-12-26
// (piano di sviluppo, Parti 1-bis → 1-sexies), costruiti sull'archivio
// dati unico (src/store.js): con l'adapter locale funzionano sul
// dispositivo, con Firestore sono sincronizzati nel cloud per tutti
// gli iscritti. Questo modulo contiene:
//   - NOVITA_FEATURES: la mappa delle 30 funzioni (gruppi, titoli,
//     descrizioni e schede per le schermate);
//   - createNovitaService: le operazioni sui dati (pubblica, rispondi,
//     partecipa, vota...) valide per entrambi gli adapter, perché le
//     schermate attendono tutto con await;
//   - funzioni pure di calcolo (classifiche, medaglie, allerte meteo)
//     e gli aiuti per traduzione (MyMemory, gratuito senza chiave) e
//     meteo (Open-Meteo, gratuito senza chiave), con fetch iniettabile
//     per i test.


const NOVITA_GROUPS = [
  { id: 1, title: 'Mestieri intorno a te' },
  { id: 2, title: 'Community e fiducia' },
  { id: 3, title: 'Aiuto e crescita' },
  { id: 4, title: 'Vita di cantiere' },
  { id: 5, title: 'Prezzi, ricordi e viaggi' }
];

// type: 'crud' = elenco + modulo di pubblicazione sull'archivio;
// gli altri type hanno la loro schermata dedicata in src/app.js.
const NOVITA_FEATURES = [
  // Gruppo 1 — Mestieri intorno a te
  { key: 'mappa', group: 1, name: 'Trova un mestiere vicino a te', short: 'Mappa dei Mestieri', type: 'mappa', desc: 'Cerca un lavoratore per mestiere, città o Paese: porta dentro anche i clienti.' },
  { key: 'prima-dopo', group: 1, name: 'Prima e Dopo', short: 'Prima e Dopo', type: 'crud', collection: 'beforeAfter', desc: 'Racconta un lavoro com’era prima e com’è dopo: il formato più condiviso nei mestieri.',
    fields: [
      { name: 'title', label: 'Titolo del lavoro', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'beforeText', label: 'PRIMA: com’era', required: true, max: 400, area: true },
      { name: 'afterText', label: 'DOPO: com’è venuto', required: true, max: 400, area: true }
    ],
    itemLines: [
      { label: 'Prima', field: 'beforeText' },
      { label: 'Dopo', field: 'afterText' }
    ] },
  { key: 'mercatino', group: 1, name: 'Mercatino degli attrezzi', short: 'Mercatino attrezzi', type: 'crud', collection: 'marketItems', desc: 'Compra e vendi utensili usati tra lavoratori.',
    fields: [
      { name: 'title', label: 'Attrezzo', required: true, max: 90 },
      { name: 'description', label: 'Descrizione e condizioni', max: 600, area: true },
      { name: 'priceEuro', label: 'Prezzo (€)', type: 'number', min: 0 },
      { name: 'city', label: 'Città o zona', max: 80 }
    ],
    itemLines: [
      { label: '', field: 'description' },
      { label: 'Prezzo', field: 'priceText' },
      { label: 'Zona', field: 'city' },
      { label: 'Stato', field: 'status' }
    ],
    actions: [{ id: 'venduto', label: 'Segna come venduto', kind: 'state', field: 'status', value: 'venduto', ownOnly: true, hideWhen: { field: 'status', value: 'venduto' } }] },
  { key: 'bacheca', group: 1, name: 'Bacheca lavoro', short: 'Bacheca lavoro', type: 'crud', collection: 'jobPosts', fixed: { travel: false }, filterField: 'travel', filterValue: false, desc: 'Cerco e offro lavoro, con la zona: la bacheca dei mestieri.',
    fields: [
      { name: 'kind', label: 'Tipo', type: 'select', options: ['cerco', 'offro'], required: true },
      { name: 'title', label: 'Titolo annuncio', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'country', label: 'Paese', required: true, max: 80, list: 'country-list' },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'description', label: 'Dettagli', max: 600, area: true }
    ],
    itemLines: [
      { label: '', field: 'description' },
      { label: 'Zona', field: 'city' }
    ],
    itemBadge: { field: 'kind' } },
  { key: 'lavoratore-mese', group: 1, name: 'Lavoratore del mese', short: 'Lavoratore del mese', type: 'mese', desc: 'Classifica per mestiere: punti per le risposte utili, le recensioni e gli aiuti agli altri.' },
  { key: 'trucco', group: 1, name: 'Il trucco del mestiere', short: 'Trucco del mestiere', type: 'crud', collection: 'tricks', desc: 'Segreti del mestiere in poche righe: un trucco alla volta.',
    fields: [
      { name: 'title', label: 'Titolo del trucco', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'text', label: 'Il trucco', required: true, max: 300, area: true }
    ],
    itemLines: [{ label: '', field: 'text' }] },

  // Gruppo 2 — Community e fiducia
  { key: 'chiedi', group: 2, name: 'Chiedi a un mestiere', short: 'Chiedi a un mestiere', type: 'crud', collection: 'questions', desc: 'Domande a chi fa quel lavoro, con le risposte dei lavoratori veri.',
    fields: [
      { name: 'occupation', label: 'Mestiere a cui chiedere', required: true, max: 80, list: 'occupation-list' },
      { name: 'text', label: 'La tua domanda', required: true, max: 500, area: true }
    ],
    itemTitle: { field: 'text' },
    itemLines: [{ label: 'Mestiere', field: 'occupation' }],
    subList: { field: 'answers', title: 'Risposte', lines: [{ label: '', field: 'text' }] },
    actions: [{ id: 'rispondi', label: 'Rispondi', kind: 'respond', field: 'answers', placeholder: 'Scrivi la tua risposta da lavoratore' }] },
  { key: 'badge', group: 2, name: 'Badge «Mestiere verificato»', short: 'Mestiere verificato', type: 'badge', desc: 'Dichiara il tuo mestiere e i tuoi anni di esperienza: il badge di fiducia compare sul tuo profilo.' },
  { key: 'gruppi', group: 2, name: 'Gruppi per mestiere e città', short: 'Gruppi', type: 'crud', collection: 'groups', desc: 'La community che fa restare le persone: «Saldatori Italia», «Cuochi Sicilia»...',
    fields: [
      { name: 'name', label: 'Nome del gruppo', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'city', label: 'Città o zona', required: true, max: 80 }
    ],
    itemLines: [
      { label: 'Mestiere', field: 'occupation' },
      { label: 'Zona', field: 'city' },
      { label: 'Membri', field: 'memberCount' }
    ],
    actions: [{ id: 'membri', label: 'Entra nel gruppo', labelOn: '✓ Sei nel gruppo · Esci', kind: 'toggle-array', field: 'memberIds' }] },
  { key: 'traduzione', group: 2, name: 'Traduzione automatica dei post', short: 'Traduzione post', type: 'traduci', desc: 'Post leggibili in tutte le lingue del mondo (115 lingue, nei due sensi): la chiave per arrivare ai lavoratori all’estero.' },
  { key: 'recensioni', group: 2, name: 'Recensioni dei lavoratori', short: 'Recensioni', type: 'recensioni', desc: 'I clienti trovati dalla Mappa lasciano le recensioni: fiducia e più lavoro.' },
  { key: 'scambio-turni', group: 2, name: 'Scambio Turni', short: 'Scambio Turni', type: 'crud', collection: 'shiftSwaps', desc: 'I colleghi si scambiano i turni di lavoro tra loro.',
    fields: [
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'offerText', label: 'Turno che offri', required: true, max: 300 },
      { name: 'wantText', label: 'Turno che cerchi in cambio', max: 300 }
    ],
    itemLines: [
      { label: 'Offro', field: 'offerText' },
      { label: 'Cerco', field: 'wantText' },
      { label: 'Zona', field: 'city' }
    ],
    actions: [
      { id: 'interesse', label: 'Mi interessa', labelOn: '✓ Ti interessa · Annulla', kind: 'toggle-array', field: 'interestedIds' },
      { id: 'scambiato', label: 'Segna scambiato', kind: 'state', field: 'state', value: 'scambiato', ownOnly: true, hideWhen: { field: 'state', value: 'scambiato' } }
    ] },

  // Gruppo 3 — Aiuto e crescita
  { key: 'sos', group: 3, name: 'SOS Mestiere', short: 'SOS Mestiere', type: 'crud', collection: 'sosRequests', desc: 'Emergenza (es. tubo rotto)? Lancia un SOS ai lavoratori liberi nella tua zona.',
    fields: [
      { name: 'city', label: 'Città o zona', required: true, max: 80 },
      { name: 'country', label: 'Paese', max: 80, list: 'country-list' },
      { name: 'text', label: 'Cosa è successo', required: true, max: 300, area: true }
    ],
    itemLines: [
      { label: '', field: 'text' },
      { label: 'Zona', field: 'city' },
      { label: 'Stato', field: 'state' }
    ],
    actions: [
      { id: 'aiuto', label: 'Posso aiutare', labelOn: '✓ Hai dato disponibilità · Annulla', kind: 'toggle-array', field: 'responderIds' },
      { id: 'risolta', label: 'Segna risolta', kind: 'state', field: 'state', value: 'risolta', ownOnly: true, hideWhen: { field: 'state', value: 'risolta' } }
    ] },
  { key: 'cv', group: 3, name: 'Il CV del Lavoratore', short: 'CV del Lavoratore', type: 'cv', desc: 'Il tuo profilo diventa curriculum: lavori fatti, Prima e Dopo, recensioni e medaglie lo riempiono da soli.' },
  { key: 'sfida-nazioni', group: 3, name: 'Sfida tra Nazioni', short: 'Sfida tra Nazioni', type: 'crud', collection: 'challenges', desc: 'Le Sfide diventano mondiali: Italia contro Spagna, Germania contro Francia.',
    fields: [
      { name: 'title', label: 'Titolo della sfida', required: true, max: 90 },
      { name: 'country', label: 'La tua nazione', required: true, max: 80, list: 'country-list' },
      { name: 'text', label: 'In cosa consiste', max: 300, area: true }
    ],
    itemLines: [
      { label: '', field: 'text' },
      { label: 'Nazione', field: 'country' },
      { label: 'Partecipanti', field: 'participantCount' }
    ],
    actions: [{ id: 'partecipa', label: 'Partecipa', labelOn: '✓ Partecipi · Ritirati', kind: 'toggle-array', field: 'participantIds' }],
    extraPanel: 'classifica-nazioni' },
  { key: 'radio', group: 3, name: 'Radio Turno', short: 'Radio Turno', type: 'crud', collection: 'radioPosts', desc: 'Storie dei lavoratori da ASCOLTARE con le mani occupate: l’app le legge a voce.',
    fields: [
      { name: 'title', label: 'Titolo della storia', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', max: 80, list: 'occupation-list' },
      { name: 'text', label: 'La storia (verrà letta a voce)', required: true, max: 1000, area: true }
    ],
    itemLines: [{ label: '', field: 'text' }],
    actions: [{ id: 'ascolta', label: '▶ Ascolta', kind: 'listen' }] },
  { key: 'passaparola', group: 3, name: 'Passaparola', short: 'Passaparola', type: 'passaparola', desc: 'Segnala un bravo lavoratore a un amico con un tocco: fiducia e crescita.' },
  { key: 'impara', group: 3, name: 'Impara un Mestiere', short: 'Impara un Mestiere', type: 'crud', collection: 'lessons', desc: 'I lavoratori spiegano i mestieri a scuole e giovani.',
    fields: [
      { name: 'title', label: 'Titolo della lezione', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere spiegato', required: true, max: 80, list: 'occupation-list' },
      { name: 'text', label: 'La spiegazione', required: true, max: 1000, area: true }
    ],
    itemLines: [{ label: '', field: 'text' }] },

  // Gruppo 4 — Vita di cantiere
  { key: 'turno-notte', group: 4, name: 'Turno di Notte', short: 'Turno di Notte', type: 'crud', collection: 'nightPosts', desc: 'La sezione di chi lavora di notte: chi è sveglio adesso, nel mondo.',
    fields: [
      { name: 'occupation', label: 'Mestiere', max: 80, list: 'occupation-list' },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'country', label: 'Paese', max: 80, list: 'country-list' },
      { name: 'text', label: 'Messaggio della notte', required: true, max: 200 }
    ],
    itemLines: [
      { label: '', field: 'text' },
      { label: 'Zona', field: 'city' }
    ] },
  { key: 'maestro', group: 4, name: 'Maestro e Apprendista', short: 'Maestro e Apprendista', type: 'crud', collection: 'mentorOffers', desc: 'Un lavoratore esperto adotta e segue un giovane: il mestiere si passa di persona.',
    fields: [
      { name: 'role', label: 'Sei un', type: 'select', options: ['maestro', 'apprendista'], required: true },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'text', label: 'Chi sei e cosa cerchi', required: true, max: 400, area: true }
    ],
    itemLines: [
      { label: '', field: 'text' },
      { label: 'Zona', field: 'city' },
      { label: 'Candidati', field: 'candidateCount' }
    ],
    itemBadge: { field: 'role' },
    actions: [{ id: 'candidati', label: 'Mi candido', labelOn: '✓ Candidato · Annulla', kind: 'toggle-array', field: 'candidateIds' }] },
  { key: 'traduttore-cantiere', group: 4, name: 'Traduttore di Cantiere', short: 'Traduttore di Cantiere', type: 'cantiere', desc: 'Scrivi (o detti, dove il telefono lo permette) in una lingua qualsiasi delle 115: l’app traduce nell’altra e la dice a voce ai colleghi stranieri, nei due sensi.' },
  { key: 'padre-figlio', group: 4, name: 'Di Padre in Figlio', short: 'Di Padre in Figlio', type: 'crud', collection: 'familyStories', desc: 'Storie dei mestieri passati di generazione in generazione.',
    fields: [
      { name: 'title', label: 'Titolo della storia', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere di famiglia', max: 80, list: 'occupation-list' },
      { name: 'text', label: 'La storia', required: true, max: 600, area: true }
    ],
    itemLines: [{ label: '', field: 'text' }] },
  { key: 'fiera', group: 4, name: 'Fiera dei Mestieri', short: 'Fiera dei Mestieri', type: 'crud', collection: 'fairEvents', desc: 'Evento mensile: i lavoratori presentano il loro mestiere a scuole e aziende.',
    fields: [
      { name: 'title', label: 'Titolo dell’evento', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere presentato', required: true, max: 80, list: 'occupation-list' },
      { name: 'date', label: 'Data (es. 2027-01-20 ore 18:00)', required: true, max: 40 },
      { name: 'text', label: 'Di cosa si parla', max: 400, area: true }
    ],
    itemLines: [
      { label: 'Quando', field: 'date' },
      { label: '', field: 'text' },
      { label: 'Partecipanti', field: 'attendeeCount' }
    ],
    actions: [{ id: 'partecipo', label: 'Partecipa', labelOn: '✓ Partecipi · Annulla', kind: 'toggle-array', field: 'attendeeIds' }] },
  { key: 'pausa', group: 4, name: 'La Pausa', short: 'La Pausa', type: 'pausa', desc: 'Angolo leggero: barzellette dei mestieri e due minuti di respiro a turno.' },

  // Gruppo 5 — Prezzi, ricordi e viaggi
  { key: 'listino', group: 5, name: 'Il Listino Onesto', short: 'Listino Onesto', type: 'crud', collection: 'priceItems', desc: 'Quanto costa davvero un lavoro: prezzi veri, detti dai lavoratori. Fiducia per i clienti.',
    fields: [
      { name: 'jobTitle', label: 'Lavoro (es. sostituzione caldaia)', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'priceText', label: 'Prezzo vero (es. 250 €)', required: true, max: 120 },
      { name: 'city', label: 'Città o zona', max: 80 }
    ],
    itemTitle: { field: 'jobTitle' },
    itemLines: [
      { label: 'Prezzo', field: 'priceText' },
      { label: 'Mestiere', field: 'occupation' },
      { label: 'Zona', field: 'city' }
    ] },
  { key: 'foto-turno', group: 5, name: 'La Foto del Turno', short: 'Foto del Turno', type: 'foto', desc: 'Ogni giorno la foto di lavoro più votata vince la copertina: vota le storie foto di oggi.' },
  { key: 'trova-collega', group: 5, name: 'Trova il Collega', short: 'Trova il Collega', type: 'crud', collection: 'colleagueSearches', desc: 'Ritrova i compagni dei cantieri e delle aziende di anni fa.',
    fields: [
      { name: 'lookingFor', label: 'Nome del collega che cerchi', required: true, max: 90 },
      { name: 'company', label: 'Azienda o cantiere di allora', max: 90 },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'years', label: 'Anni (es. 1998-2005)', max: 40 },
      { name: 'text', label: 'Un ricordo per riconoscerti', max: 300, area: true }
    ],
    itemTitle: { field: 'lookingFor', prefix: 'Cerco: ' },
    itemLines: [
      { label: 'Azienda/cantiere', field: 'company' },
      { label: 'Zona', field: 'city' },
      { label: 'Anni', field: 'years' },
      { label: '', field: 'text' }
    ],
    subList: { field: 'responses', title: 'Risposte', lines: [{ label: '', field: 'text' }] },
    actions: [{ id: 'rispondi-collega', label: 'Sono io / lo conosco', kind: 'respond', field: 'responses', placeholder: 'Scrivi come ritrovarvi' }] },
  { key: 'muro-anni', group: 5, name: 'Il Muro degli Anni', short: 'Muro degli Anni', type: 'muro', desc: 'Medaglie per gli anni di mestiere: 10, 20, 30, 40 anni di lavoro meritano di vedersi.' },
  { key: 'meteo', group: 5, name: 'Allerta Meteo Lavoratori', short: 'Allerta Meteo', type: 'meteo', desc: 'Avvisi meteo per chi lavora fuori: pioggia, vento forte, caldo o gelo. Sicurezza prima di tutto.' },
  { key: 'viaggia', group: 5, name: 'Viaggia e Lavora', short: 'Viaggia e Lavora', type: 'crud', collection: 'jobPosts', fixed: { travel: true }, filterField: 'travel', filterValue: true, desc: 'Offerte di lavoro stagionale e all’estero, tra lavoratori.',
    fields: [
      { name: 'kind', label: 'Tipo', type: 'select', options: ['cerco', 'offro'], required: true },
      { name: 'title', label: 'Titolo annuncio', required: true, max: 90 },
      { name: 'occupation', label: 'Mestiere', required: true, max: 80, list: 'occupation-list' },
      { name: 'country', label: 'Paese di destinazione', required: true, max: 80, list: 'country-list' },
      { name: 'city', label: 'Città o zona', max: 80 },
      { name: 'period', label: 'Periodo (es. giugno-settembre)', max: 60 },
      { name: 'description', label: 'Dettagli (vitto, alloggio, paga)', max: 600, area: true }
    ],
    itemLines: [
      { label: '', field: 'description' },
      { label: 'Destinazione', field: 'city' },
      { label: 'Periodo', field: 'period' }
    ],
    itemBadge: { field: 'kind' } }
];

function novitaFeature(key) {
  return NOVITA_FEATURES.find(feature => feature.key === key) || null;
}

// --- Funzioni pure di calcolo -------------------------------------------

// Medaglie del Muro degli Anni: soglie di anzianità di mestiere.
function medalTier(years) {
  const value = Number(years);
  if (!Number.isFinite(value) || value < 10) return null;
  if (value >= 40) return { years: 40, label: '🏆 40 anni di mestiere' };
  if (value >= 30) return { years: 30, label: '🥇 30 anni di mestiere' };
  if (value >= 20) return { years: 20, label: '🥈 20 anni di mestiere' };
  return { years: 10, label: '🥉 10 anni di mestiere' };
}

// ------------------------------------------------------------------
// MINI-GIOCHI DEI MESTIERI (completamento 2026-12-28, decisione di
// Ivan: «I giochi devono essere tanti, non solo due»). Sei giochi
// veri e giocabili, ospitati nel pannello «Sfida tra Nazioni» della
// sezione Novità: ogni partita finita registra i punti nella
// collezione gameResults e alimenta la classifica «Lavoratore del
// mese» come le altre attività (risposte, recensioni, SOS...).
// Motori di gioco puri e collaudabili: niente DOM qui dentro, le
// schermate in app.js li guidano. Il punteggio di ogni gioco ha un
// tetto (GAME_DEFS.maxPoints) e il validatore dell'archivio
// (GAME_RESULT_LIMITS in src/store.js) fa da seconda rete.
// ------------------------------------------------------------------
const GAME_DEFS = [
  { id: 'indovina-mestiere', name: 'Indovina il mestiere', desc: 'Leggi la giornata di un lavoratore e indovina che mestiere fa: 5 manche, 1 punto per risposta giusta.', maxPoints: 5 },
  { id: 'quiz-lampo', name: 'Quiz lampo', desc: '8 domande sui mestieri, 10 secondi per rispondere a ciascuna: allo scadere si passa avanti da sola.', maxPoints: 8 },
  { id: 'memoria-attrezzi', name: 'Memoria degli attrezzi', desc: 'Gira le carte e abbina ogni attrezzo al mestiere che lo usa: 6 coppie da trovare.', maxPoints: 6 },
  { id: 'vero-o-falso', name: 'Vero o falso — Sicurezza', desc: '6 frasi sulla sicurezza sul lavoro: sono vere o false? La sicurezza non è un gioco, ma impararla sì.', maxPoints: 6 },
  { id: 'ordine-fasi', name: 'Metti in ordine le fasi', desc: 'Un lavoro vero scomposto in 5 fasi mescolate: rimettile nell’ordine giusto, un tocco alla volta.', maxPoints: 5 },
  { id: 'attrezzo-giusto', name: 'Trova l’attrezzo giusto', desc: 'Per ogni lavoro da fare, scegli l’attrezzo giusto tra 4: 5 manche, 1 punto per scelta giusta.', maxPoints: 5 },
  // Giochi PER MESTIERE (espansione 2026-12-28): contenuti della
  // famiglia del mestiere scelto (src/giochi-mestieri.js), stessi
  // motori e stessi tetti dei giochi generali. La schermata li
  // mostra nella sezione «Giochi per mestiere», non tra le schede
  // generali (perTrade).
  { id: 'mestiere-attrezzo', name: 'L’attrezzo del mestiere', desc: 'Gli attrezzi del mestiere scelto: per ogni lavoro, scegli l’attrezzo giusto tra 4. 5 manche, 1 punto per scelta giusta.', maxPoints: 5, perTrade: true },
  { id: 'mestiere-quiz', name: 'Quiz del mestiere', desc: '5 domande vere sul mestiere scelto: attrezzi, regole e trucchi del lavoro. 1 punto per risposta giusta.', maxPoints: 5, perTrade: true },
  { id: 'mestiere-sicurezza', name: 'Vero o falso — Sicurezza del mestiere', desc: '6 frasi sulla sicurezza nel mestiere scelto: sono vere o false? 1 punto per risposta giusta.', maxPoints: 6, perTrade: true },
  { id: 'mestiere-fasi', name: 'Le fasi del lavoro', desc: 'Un lavoro vero del mestiere scelto, scomposto in 5 fasi mescolate: rimettile in ordine, un tocco alla volta.', maxPoints: 5, perTrade: true },
  // Giochi ARCADE (release 1.2.6, richiesta di Ivan: «manca un
  // minigioco vero, giocabile, tipo videogioco», poi allargata a 6
  // meccaniche diverse): motori puri in src/arcade.js, contenuti
  // della famiglia del mestiere scelto (arcade: true — la schermata
  // li mostra nel gruppo «Arcade» e li avvia col mestiere scelto).
  // Il catalogo è fatto per crescere: nuovi giochi entrano in
  // GAME_DEFS con il loro gruppo, senza rifare la pagina.
  { id: 'acchiappa-attrezzi', name: 'Acchiappa gli attrezzi', desc: 'Gli attrezzi cadono dall’alto: muovi la cassetta col dito e prendi solo quelli del mestiere scelto. Oggetti sbagliati o pericolosi: una vita in meno. 60 secondi, 3 vite, 1 punto per attrezzo giusto.', maxPoints: 30, arcade: true },
  { id: 'riflessi-cantiere', name: 'Riflessi da cantiere', desc: 'Griglia di attrezzi: tocca in fretta quello giusto del mestiere scelto, tra i distrattori. 10 manche: giusto veloce 2 punti, giusto lento 1; tocco sbagliato, −3 secondi.', maxPoints: 20, arcade: true },
  { id: 'smista-velocita', name: 'Smista in velocità', desc: 'Gli attrezzi compaiono uno alla volta: smistali nella cassa giusta, «Del mestiere» o «Non è del mestiere». 60 secondi, massimo 3 errori, 1 punto per smistamento corretto.', maxPoints: 30, arcade: true },
  { id: 'schiva-pericoli', name: 'Schiva i pericoli', desc: 'Muovi il lavoratore col dito: schiva i pericoli che cadono (⚠️, mattoni, bulloni) e raccogli al volo gli attrezzi giusti. 3 vite, 60 secondi: punti per attrezzi presi e secondi sopravvissuti.', maxPoints: 30, arcade: true },
  { id: 'sequenza-attrezzi', name: 'Sequenza degli attrezzi', desc: 'Guarda la sequenza di attrezzi che si illumina e ripetila nello stesso ordine: ogni round cresce di uno. Un errore chiude la partita; il punteggio è la lunghezza raggiunta.', maxPoints: 20, arcade: true },
  { id: 'fasi-velocita', name: 'Fasi in velocità', desc: 'Le fasi di un lavoro del mestiere compaiono sparse: toccale nell’ordine giusto contro il tempo. Tocco fuori ordine: −3 secondi. 60 secondi, punti per fasi giuste e lavori completati.', maxPoints: 30, arcade: true },
  // Catalogo arcade completo (decisione di Ivan, 2026-12-28 ore
  // 17:30: 24 minigiochi veri già in questa versione, nella
  // forchetta 20–30 chiesta; motori in src/arcade.js).
  { id: 'pesca-attrezzi', name: 'Pesca l’attrezzo giusto', desc: 'Gli attrezzi scorrono sul nastro: tocca solo quelli del mestiere scelto, prima che escano. Sbagliati o pericolosi: una vita in meno. 60 secondi, 3 vite.', maxPoints: 30, arcade: true },
  { id: 'centra-bersaglio', name: 'Centra il bersaglio', desc: 'L’indicatore corre sulla barra: fermalo nella zona verde dell’attrezzo nominato. 8 manche: centro perfetto 3 punti, zona verde 2, vicino 1.', maxPoints: 24, arcade: true },
  { id: 'trova-intruso', name: 'Trova l’intruso', desc: 'Nella griglia degli attrezzi del mestiere ce n’è uno di un altro mestiere: trovalo in fretta. 8 manche da 8 secondi: intruso 2 punti, tocco sbagliato −1.', maxPoints: 16, arcade: true },
  { id: 'conta-attrezzi', name: 'Conta gli attrezzi', desc: 'Un gruppo di attrezzi si mostra per 3 secondi e poi sparisce: quanti erano quelli nominati? 6 manche, risposta giusta 2 punti.', maxPoints: 12, arcade: true },
  { id: 'memoria-tempo', name: 'Memoria a tempo', desc: 'Le coppie di attrezzi uguali da scoprire contro il tempo: 6 coppie in 60 secondi, 2 punti a coppia.', maxPoints: 12, arcade: true },
  { id: 'percorso-sicuro', name: 'Percorso sicuro', desc: 'Sali riga per riga toccando solo le caselle sicure: ogni riga nasconde dei pericoli. 60 secondi, 3 vite: riga superata 1 punto, percorso completo 3 di bonus.', maxPoints: 30, arcade: true },
  { id: 'ruota-attrezzi', name: 'Ruota degli attrezzi', desc: 'La luce gira sulla ruota degli attrezzi sempre più in fretta: fermala sull’attrezzo nominato. 6 manche, fermata giusta 3 punti.', maxPoints: 18, arcade: true },
  { id: 'bilancia-carico', name: 'Bilancia il carico', desc: 'L’indicatore del carico scivola fuori centro: riportalo nella zona verde coi pulsanti e tienilo lì. 45 secondi: 1 punto ogni 2 secondi in zona verde.', maxPoints: 20, arcade: true },
  { id: 'abbina-mestiere', name: 'Abbina attrezzo e mestiere', desc: 'Un attrezzo al centro: di quale mestiere è? 10 manche da 6 secondi con attrezzi di tutti i mestieri, 1 punto per abbinamento giusto.', maxPoints: 10, arcade: true },
  { id: 'completa-parola', name: 'Completa la parola', desc: 'Il nome di un attrezzo del mestiere con un pezzo mancante: scegli il pezzo giusto tra 3, in fretta. 8 manche: veloce 2 punti, lento 1.', maxPoints: 16, arcade: true },
  { id: 'caccia-attrezzi', name: 'Caccia agli attrezzi', desc: 'Attrezzi sparsi sullo schermo: trova e tocca i 3 del mestiere richiesti tra i distrattori. Tocco sbagliato −2 secondi. 45 secondi, ondate a raffica.', maxPoints: 30, arcade: true },
  { id: 'impila-colli', name: 'Impila i colli', desc: 'Il collo scorre sopra la pila: tocca per lasciarlo cadere nel punto giusto. Allineamento perfetto 3 punti, buono 2, sufficiente 1; fuori pila, una vita in meno.', maxPoints: 30, arcade: true },
  { id: 'spunta-attrezzo', name: 'Spunta l’attrezzo', desc: 'Gli attrezzi spuntano a sorpresa nella griglia: tocca in fretta quelli del mestiere, evita i pericoli. 45 secondi, 3 vite, 1 punto per attrezzo giusto.', maxPoints: 30, arcade: true },
  { id: 'memoria-flash', name: 'Memoria flash', desc: '4 attrezzi si mostrano per 3 secondi e poi si nascondono: ritrovali nella griglia da 9. 5 manche, 1 punto per attrezzo ritrovato.', maxPoints: 20, arcade: true },
  { id: 'coppie-attrezzo-uso', name: 'Coppie attrezzo–uso', desc: 'Sul tavolo, scoperte, le carte degli attrezzi e dei loro usi: tocca un attrezzo e poi il suo uso giusto. 6 coppie in 60 secondi, 2 punti a coppia.', maxPoints: 12, arcade: true },
  { id: 'e-del-mestiere', name: 'È del mestiere?', desc: 'Gli attrezzi scorrono uno alla volta: tocca il pulsante solo quando l’attrezzo è del mestiere scelto. Tocco su un estraneo: una vita in meno. 12 attrezzi giusti da prendere.', maxPoints: 12, arcade: true },
  { id: 'fase-mancante', name: 'La fase mancante', desc: 'Un lavoro del mestiere con una fase sostituita da «_____»: scegli la fase giusta tra 3, contro il tempo. 6 manche da 8 secondi, fase giusta 2 punti.', maxPoints: 12, arcade: true },
  { id: 'sicurezza-lampo', name: 'Sicurezza lampo', desc: 'Frasi di sicurezza del mestiere, 4 secondi per rispondere Vero o Falso: giusta 1 punto, ogni 3 giuste di fila 1 punto bonus. 12 frasi.', maxPoints: 16, arcade: true }
];

function gameDef(gameId) {
  return GAME_DEFS.find(g => g.id === gameId) || null;
}

// ------------------------------------------------------------------
// SFIDE TRA PERSONE ai giochi (release 1.2.6, richiesta di Ivan:
// «devo sfidare altre persone, chi voglio sfidare»). Sfide
// ASINCRONE: lo sfidante crea la sfida con il suo punteggio, lo
// sfidato gioca la stessa partita (stesso gioco e stesso mestiere)
// quando vuole e il suo punteggio chiude la sfida. Niente sfide in
// tempo reale simultanee in questa versione.
// Collezione «gameChallenges» — nome distinto da «challenges», che
// è già la collezione della funzione Novità «Sfida tra Nazioni»
// (post tra nazioni con partecipanti): riusarla avrebbe mescolato
// due forme di documento e rotto la classifica tra nazioni.
// ------------------------------------------------------------------

// Esito di una sfida completata per uno dei due partecipanti:
// 'vinta' | 'persa' | 'pari'; null se la sfida non è completata o
// se l'utente non è uno dei due partecipanti.
function gameChallengeOutcome(challenge, userId) {
  if (!challenge || challenge.status !== 'completata') return null;
  const me = String(userId || '');
  const isChallenger = String(challenge.challengerId || '') === me;
  const isOpponent = String(challenge.opponentId || '') === me;
  if (!isChallenger && !isOpponent) return null;
  const mine = Number(isChallenger ? challenge.challengerScore : challenge.opponentScore) || 0;
  const theirs = Number(isChallenger ? challenge.opponentScore : challenge.challengerScore) || 0;
  if (mine > theirs) return 'vinta';
  if (mine < theirs) return 'persa';
  return 'pari';
}

// Punti da registrare per una partita: il punteggio grezzo, mai
// sopra il tetto del gioco e mai sotto zero.
function gameResultPoints(gameId, score) {
  const def = gameDef(gameId);
  const value = Math.floor(Number(score) || 0);
  if (!def) return 0;
  return Math.max(0, Math.min(def.maxPoints, value));
}

function shuffleWith(rng, arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// --- Banca «Indovina il mestiere»: descrizione di una giornata, 4
// mestieri possibili, quello giusto è answer (presente nelle opzioni).
const QUIZ_MESTIERI_BANK = [
  { clue: 'Sveglia alle 4, forno già caldo: impasta, inforna e sforna pagnotte croccanti prima che il paese si svegli.', answer: 'Panettiere', options: ['Panettiere', 'Cuoco', 'Pasticciere', 'Mugnaio'] },
  { clue: 'Casco in testa, imbracatura e una facciata da sistemare a venti metri da terra, mattoni e malta tutto il giorno.', answer: 'Muratore', options: ['Muratore', 'Carpentiere', 'Imbianchino', 'Geometra'] },
  { clue: 'Ascolta il motore con lo stetoscopio, smonta, cambia i pezzi usurati e rimette in moto le auto dei clienti.', answer: 'Meccanico', options: ['Meccanico', 'Elettricista', 'Fabbro', 'Gommista'] },
  { clue: 'Salpa prima dell’alba, getta le reti e torna in porto con le cassette piene da vendere all’asta.', answer: 'Pescatore', options: ['Pescatore', 'Marinaio', 'Pescivendolo', 'Capitano di nave'] },
  { clue: 'Misura, taglia e cuce: dal cartamodello al vestito finito, ago e macchina da cucire non si fermano mai.', answer: 'Sarto', options: ['Sarto', 'Tappezziere', 'Calzolaio', 'Stilista'] },
  { clue: 'Guida per ore di notte con il camion carico, consegna la merce al magazzino e riparte prima dell’alba.', answer: 'Camionista', options: ['Camionista', 'Corriere', 'Magazziniere', 'Autista'] },
  { clue: 'Prende le misure della stanza, taglia le assi e monta armadi su misura che devono entrare al millimetro.', answer: 'Falegname', options: ['Falegname', 'Carpentiere', 'Fabbro', 'Vetraio'] },
  { clue: 'Turno di notte in corsia: misura la pressione, prepara le terapie e assiste i pazienti fino al mattino.', answer: 'Infermiere', options: ['Infermiere', 'Dottore', 'Farmacista', 'Operatore sociosanitario'] },
  { clue: 'Scintille e maschera sul viso: unisce tubi e lamiere con saldature che devono tenere per anni.', answer: 'Saldatore', options: ['Saldatore', 'Metalmeccanico', 'Tornitore', 'Fresatore'] },
  { clue: 'Potatura in inverno, trattamenti in primavera e vendemmia a settembre: le sue mani conoscono ogni filare.', answer: 'Viticoltore', options: ['Viticoltore', 'Contadino', 'Giardiniere', 'Agronomo'] }
];

// --- Banca «Quiz lampo»: domande brevi e dirette sui mestieri.
const QUIZ_LAMPO_BANK = [
  { question: 'Chi lavora al tornio per sagomare pezzi di metallo?', options: ['Tornitore', 'Tappezziere', 'Casaro', 'Barman'], answerIndex: 0 },
  { question: 'Quale attrezzo usa il muratore per stendere la malta?', options: ['Cazzuola', 'Livella laser', 'Sega circolare', 'Pinza'] , answerIndex: 0 },
  { question: 'Chi consegna la posta e i pacchi porta a porta?', options: ['Corriere', 'Edicolante', 'Libraio', 'Cassiere'], answerIndex: 0 },
  { question: 'Il sommelier è esperto di…', options: ['Vini', 'Formaggi', 'Dolci', 'Caffè'], answerIndex: 0 },
  { question: 'Chi si occupa delle api e del miele?', options: ['Apicoltore', 'Allevatore', 'Pastore', 'Forestale'], answerIndex: 0 },
  { question: 'Quale mestiere ripara scarpe e borse di cuoio?', options: ['Calzolaio', 'Sarto', 'Orafo', 'Vetraio'], answerIndex: 0 },
  { question: 'Chi guida il trattore nei campi?', options: ['Trattorista', 'Gruista', 'Macchinista ferroviario', 'Carrellista'], answerIndex: 0 },
  { question: 'Il casaro produce…', options: ['Formaggi', 'Vino', 'Pane', 'Olio'], answerIndex: 0 },
  { question: 'Chi spegne gli incendi e soccorre le persone?', options: ['Vigile del fuoco', 'Guardia giurata', 'Doganiere', 'Soccorritore stradale'], answerIndex: 0 },
  { question: 'Quale strumento misura se un muro è dritto?', options: ['Livella', 'Metro a nastro', 'Trapano', 'Martello'], answerIndex: 0 }
];

// --- Banca «Vero o falso — Sicurezza sul lavoro».
const SICUREZZA_BANK = [
  { statement: 'Sul cantiere il casco va portato anche solo per attraversare l’area di lavoro.', truth: true },
  { statement: 'Se un cavo elettrico è danneggiato si può continuare a usarlo finché funziona.', truth: false },
  { statement: 'Prima di saldare bisogna allontanare i materiali infiammabili dalla zona.', truth: true },
  { statement: 'I guanti non servono quando si usa il trapano per pochi secondi.', truth: false },
  { statement: 'Chi lavora in quota deve usare l’imbracatura agganciata a un punto sicuro.', truth: true },
  { statement: 'Fotografare documenti e schermi dei clienti e condividerli è sempre permesso.', truth: false },
  { statement: 'La pausa e il riposo fanno parte della sicurezza, non sono tempo perso.', truth: true },
  { statement: 'Se una macchina fa un rumore strano, la cosa giusta è segnalarlo e fermarla.', truth: true },
  { statement: 'Con le mani bagnate si possono toccare prese e interruttori senza problemi.', truth: false },
  { statement: 'I cartelli di pericolo in cantiere si possono ignorare se si conosce bene il posto.', truth: false }
];

// --- Banca attrezzi e mestieri (Memoria) e compiti (Attrezzo giusto).
const ATTREZZI_BANK = [
  { tool: 'Cazzuola', trade: 'Muratore' },
  { tool: 'Chiave inglese', trade: 'Meccanico' },
  { tool: 'Forbici e pettine', trade: 'Parrucchiere' },
  { tool: 'Stetoscopio', trade: 'Dottore' },
  { tool: 'Matterello', trade: 'Panettiere' },
  { tool: 'Saldatrice', trade: 'Saldatore' },
  { tool: 'Pennello e rullo', trade: 'Imbianchino' },
  { tool: 'Forbici da potatura', trade: 'Giardiniere' },
  { tool: 'Bilancia da banco', trade: 'Commerciante' },
  { tool: 'Cacciavite', trade: 'Elettricista' }
];

const ATTREZZO_QUIZ_BANK = [
  { task: 'Devi stringere un bullone esagonale ben saldo.', answer: 'Chiave inglese', options: ['Chiave inglese', 'Pinza per carta', 'Cacciavite a taglio', 'Spatola'] },
  { task: 'Devi stendere la malta tra due mattoni.', answer: 'Cazzuola', options: ['Cazzuola', 'Livella', 'Filo a piombo', 'Secchio'] },
  { task: 'Devi tagliare un tubo di rame a misura.', answer: 'Tagliatubi', options: ['Tagliatubi', 'Martello', 'Lima', 'Tenaglia'] },
  { task: 'Devi controllare se una presa ha corrente.', answer: 'Tester', options: ['Tester', 'Nastro isolante', 'Fascette', 'Guanti'] },
  { task: 'Devi livellare il terreno di un’aiuola.', answer: 'Rastrello', options: ['Rastrello', 'Zappa', 'Forcone', 'Annaffiatoio'] },
  { task: 'Devi gonfiare la ruota di una bicicletta.', answer: 'Pompa', options: ['Pompa', 'Chiave a brugola', 'Leva gomme', 'Olio lubrificante'] },
  { task: 'Devi impastare farina e acqua per il pane.', answer: 'Impastatrice', options: ['Impastatrice', 'Frusta', 'Setaccio', 'Teglia'] },
  { task: 'Devi appendere un quadro dritto al muro.', answer: 'Livella', options: ['Livella', 'Metro pieghevole', 'Matita', 'Chiodo'] }
];

// --- Banca «Metti in ordine le fasi»: lavori veri, 5 fasi in ordine.
const FASI_BANK = [
  { job: 'Cambiare una ruota bucata', phases: ['Ferma l’auto in piano e tira il freno a mano', 'Allenta i bulloni della ruota', 'Solleva l’auto con il cric', 'Togli la ruota bucata e monta quella di scorta', 'Stringi i bulloni e abbassa l’auto'] },
  { job: 'Fare il pane in forno', phases: ['Impasta farina, acqua, lievito e sale', 'Lascia lievitare l’impasto coperto', 'Dai la forma alle pagnotte', 'Inforna nel forno già caldo', 'Sforna e lascia raffreddare sulla griglia'] },
  { job: 'Dipingere una stanza', phases: ['Sposta i mobili e copri i pavimenti', 'Sistema crepe e carteggia le pareti', 'Passa la mano di fondo', 'Dai due mani di pittura', 'Togli nastri e protezioni e pulisci'] },
  { job: 'Una consegna del magazziniere', phases: ['Riceve l’ordine di consegna', 'Preleva la merce dagli scaffali', 'Controlla quantità e documenti', 'Carica il mezzo in modo sicuro', 'Consegna e fa firmare la bolla'] },
  { job: 'Taglio di capelli dal parrucchiere', phases: ['Accoglie il cliente e ascolta cosa desidera', 'Lava i capelli', 'Taglia secondo la forma scelta', 'Asciuga e mette in piega', 'Mostra il risultato allo specchio'] }
];

// Motore generico a domande con opzioni (Indovina il mestiere,
// Attrezzo giusto): estrae `rounds` domande dalla banca, mescola
// ordine delle domande e delle opzioni. answer(i) risponde alla
// domanda corrente e avanza; a fine partita finished=true.
function createChoiceGame(bank, { rounds = 5, rng = Math.random } = {}) {
  const picked = shuffleWith(rng, bank).slice(0, Math.min(rounds, bank.length));
  const items = picked.map(entry => {
    const answerText = entry.answer !== undefined ? entry.answer : entry.options[entry.answerIndex];
    const options = shuffleWith(rng, entry.options);
    return { prompt: entry.clue || entry.task || entry.question, options, answerIndex: options.indexOf(answerText) };
  });
  let index = 0;
  let score = 0;
  return {
    total: items.length,
    get index() { return index; },
    get score() { return score; },
    get finished() { return index >= items.length; },
    current() { return index < items.length ? items[index] : null; },
    answer(optionIndex) {
      const item = this.current();
      if (!item) return { correct: false, finished: true, score };
      const correct = optionIndex === item.answerIndex;
      if (correct) score += 1;
      index += 1;
      return { correct, finished: this.finished, score };
    }
  };
}

// Quiz lampo: come il motore a opzioni, ma ogni domanda ha un tempo
// massimo (perQuestionSeconds, solo informativo per la schermata) e
// timeout() segna la domanda corrente come sbagliata e avanza.
const QUIZ_LAMPO_SECONDS = 10;
function createTimedQuiz(bank, { rounds = 8, rng = Math.random } = {}) {
  const game = createChoiceGame(bank, { rounds, rng });
  return {
    perQuestionSeconds: QUIZ_LAMPO_SECONDS,
    get total() { return game.total; },
    get index() { return game.index; },
    get score() { return game.score; },
    get finished() { return game.finished; },
    current() { return game.current(); },
    answer(optionIndex) { return game.answer(optionIndex); },
    timeout() {
      if (game.finished) return { correct: false, finished: true, score: game.score };
      return game.answer(-1);
    }
  };
}

// Vero o falso: estrae `rounds` frasi e chiede vero/falso.
function createTrueFalseGame(bank, { rounds = 6, rng = Math.random } = {}) {
  const items = shuffleWith(rng, bank).slice(0, Math.min(rounds, bank.length));
  let index = 0;
  let score = 0;
  return {
    total: items.length,
    get index() { return index; },
    get score() { return score; },
    get finished() { return index >= items.length; },
    current() { return index < items.length ? items[index] : null; },
    answer(saysTrue) {
      const item = this.current();
      if (!item) return { correct: false, finished: true, score };
      const correct = Boolean(saysTrue) === item.truth;
      if (correct) score += 1;
      index += 1;
      return { correct, finished: this.finished, score };
    }
  };
}

// Memoria degli attrezzi: `pairs` coppie attrezzo↔mestiere diventano
// carte coperte (due per coppia). flip(i) gira una carta: con due
// carte scoperte della stessa coppia restano scoperte (trovata),
// altrimenti si ricoprono alla mossa successiva. Il punteggio è il
// numero di coppie trovate.
function createMemoryGame(bank, { pairs = 6, rng = Math.random } = {}) {
  const chosen = shuffleWith(rng, bank).slice(0, Math.min(pairs, bank.length));
  const deck = shuffleWith(rng, chosen.flatMap((pair, pairId) => [
    { pairId, kind: 'tool', label: pair.tool },
    { pairId, kind: 'trade', label: pair.trade }
  ]));
  const matched = new Set();
  let open = [];
  let found = 0;
  let moves = 0;
  return {
    total: chosen.length,
    deck,
    get found() { return found; },
    get moves() { return moves; },
    get finished() { return found >= chosen.length; },
    get score() { return found; },
    isOpen(i) { return open.includes(i) || matched.has(i); },
    isMatched(i) { return matched.has(i); },
    flip(i) {
      if (i < 0 || i >= deck.length || matched.has(i) || open.includes(i)) return { flipped: false, found, finished: this.finished };
      if (open.length === 2) open = [];
      open.push(i);
      if (open.length === 2) {
        moves += 1;
        const [a, b] = open;
        if (deck[a].pairId === deck[b].pairId) {
          matched.add(a); matched.add(b);
          found += 1;
          open = [];
        }
      }
      return { flipped: true, found, finished: this.finished };
    }
  };
}

// Metti in ordine le fasi: un lavoro a fasi in ordine giusto; la
// partita mostra le fasi mescolate e il giocatore le sceglie una a
// una nell’ordine che crede giusto. Punteggio: fasi finite nella
// posizione esatta.
function createOrderGame(entry, { rng = Math.random } = {}) {
  const correctOrder = [...entry.phases];
  const shuffled = shuffleWith(rng, correctOrder);
  const picked = [];
  return {
    job: entry.job,
    total: correctOrder.length,
    shuffled,
    get picked() { return [...picked]; },
    get finished() { return picked.length >= correctOrder.length; },
    get score() { return picked.reduce((sum, phase, i) => sum + (phase === correctOrder[i] ? 1 : 0), 0); },
    pick(phase) {
      if (this.finished || !shuffled.includes(phase) || picked.includes(phase)) return { picked: false, finished: this.finished, score: this.score };
      picked.push(phase);
      return { picked: true, finished: this.finished, score: this.score };
    }
  };
}

// Classifica «Lavoratore del mese»: punti per l'aiuto dato agli altri.
// Risposta utile a una domanda: 5 punti. Recensione ricevuta: i punti
// sono le stelle (media qualità). Aiuto a un SOS: 6 punti. Prima e
// Dopo pubblicato: 3 punti. Partecipazione a una sfida: 2 punti.
// Mini-giochi dei Mestieri: i punti registrati a fine partita
// (gameResults), già limitati dal tetto di ciascun gioco.
function computeWorkerLeaderboard(data = {}) {
  const points = new Map();
  const add = (id, name, occupation, value) => {
    if (!id) return;
    const row = points.get(id) || { id, name: name || '', occupation: occupation || '', points: 0, answers: 0, reviews: 0, sosHelps: 0, beforeAfter: 0, challenges: 0, games: 0 };
    row.points += value;
    if (!row.name && name) row.name = name;
    if (!row.occupation && occupation) row.occupation = occupation;
    points.set(id, row);
  };
  for (const question of data.questions || []) {
    for (const answer of question.answers || []) {
      add(answer.authorId, answer.authorName, question.occupation, 5);
      const row = points.get(answer.authorId);
      if (row) row.answers += 1;
    }
  }
  for (const review of data.reviews || []) {
    add(review.targetProfileId, review.targetName, review.targetOccupation, Number(review.rating) || 0);
    const row = points.get(review.targetProfileId);
    if (row) row.reviews += 1;
  }
  for (const sos of data.sosRequests || []) {
    for (const responderId of sos.responderIds || []) {
      add(responderId, '', '', 6);
      const row = points.get(responderId);
      if (row) row.sosHelps += 1;
    }
  }
  for (const item of data.beforeAfter || []) {
    add(item.authorId, item.authorName, item.occupation, 3);
    const row = points.get(item.authorId);
    if (row) row.beforeAfter += 1;
  }
  for (const challenge of data.challenges || []) {
    for (const participantId of challenge.participantIds || []) {
      add(participantId, '', '', 2);
      const row = points.get(participantId);
      if (row) row.challenges += 1;
    }
  }
  for (const result of data.gameResults || []) {
    add(result.userId, result.userName, result.occupation, gameResultPoints(result.game, result.points));
    const row = points.get(result.userId);
    if (row) row.games += 1;
  }
  return [...points.values()].sort((a, b) => b.points - a.points);
}

// Classifica Sfida tra Nazioni: sfide lanciate e partecipanti per Paese.
function computeNationLeaderboard(challenges = []) {
  const byCountry = new Map();
  for (const challenge of challenges) {
    const country = String(challenge.country || '').trim();
    if (!country) continue;
    const row = byCountry.get(country) || { country, challenges: 0, participants: 0, points: 0 };
    row.challenges += 1;
    row.participants += Array.isArray(challenge.participantIds) ? challenge.participantIds.length : 0;
    row.points = row.challenges * 10 + row.participants * 2;
    byCountry.set(country, row);
  }
  return [...byCountry.values()].sort((a, b) => b.points - a.points);
}

// Allerte meteo per chi lavora fuori, dai dati giornalieri Open-Meteo.
function weatherAlerts(day) {
  const alerts = [];
  if (!day || typeof day !== 'object') return alerts;
  const rain = Number(day.precipitation_sum);
  const wind = Number(day.wind_speed_10m_max);
  const gust = Number(day.wind_gusts_10m_max);
  const tMax = Number(day.temperature_2m_max);
  const tMin = Number(day.temperature_2m_min);
  if (Number.isFinite(rain) && rain >= 10) alerts.push(`🌧 Pioggia forte (${rain} mm): attrezzi e superfici scivolose, metti in sicurezza il cantiere.`);
  else if (Number.isFinite(rain) && rain >= 2) alerts.push(`🌦 Pioggia (${rain} mm): porta impermeabile e proteggi materiali e attrezzi.`);
  if (Number.isFinite(wind) && wind >= 50) alerts.push(`💨 Vento forte (${wind} km/h): niente lavori in quota né carichi sospesi.`);
  if (Number.isFinite(gust) && gust >= 70) alerts.push(`🌪 Raffiche fino a ${gust} km/h: fissa ponteggi, lamiere e materiali leggeri.`);
  if (Number.isFinite(tMax) && tMax >= 35) alerts.push(`🥵 Caldo estremo (${tMax}°C): acqua sempre a portata, pause all’ombra, attenti ai colpi di calore.`);
  if (Number.isFinite(tMin) && tMin <= 0) alerts.push(`🥶 Gelo (${tMin}°C): superfici ghiacciate al mattino, attenzione a tubi e acqua.`);
  return alerts;
}

// --- Servizi esterni gratuiti (fetch iniettabile per i test) -----------

// Traduzione dall'italiano a un'altra lingua: firma storica usata
// dalle prime schermate e dai test. La traduzione vera la fa il
// servizio unico in src/translate.js (115 lingue, MyMemory +
// LibreTranslate di riserva, errori onesti): qui resta solo
// l'adattatore con la lingua di partenza fissa in italiano.
async function translateText(text, targetLang, fetchImpl) {
  return translateBetweenLanguages(text, { from: 'it', to: String(targetLang || 'en').toLowerCase() }, fetchImpl);
}

// Meteo gratuito via Open-Meteo (nessuna chiave): geocodifica della
// città e previsioni giornaliere, con le allerte per chi lavora fuori.
async function fetchWeather(city, fetchImpl) {
  const doFetch = fetchImpl || globalThis.fetch;
  if (typeof doFetch !== 'function') throw new Error('Meteo non disponibile su questo dispositivo.');
  const query = String(city || '').trim();
  if (!query) throw new Error('Scrivi la città o la zona di lavoro.');
  const geoResponse = await doFetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=1&language=it&format=json`);
  if (!geoResponse || !geoResponse.ok) throw new Error('Servizio meteo non raggiungibile: riprova tra poco.');
  const geo = await geoResponse.json();
  const place = geo?.results?.[0];
  if (!place) throw new Error('Città non trovata: prova con un nome più preciso.');
  const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max,wind_gusts_10m_max&forecast_days=3&timezone=auto`;
  const forecastResponse = await doFetch(forecastUrl);
  if (!forecastResponse || !forecastResponse.ok) throw new Error('Previsioni non disponibili: riprova tra poco.');
  const forecast = await forecastResponse.json();
  const daily = forecast?.daily || {};
  const days = (daily.time || []).map((date, index) => {
    const day = {
      date,
      temperature_2m_max: daily.temperature_2m_max?.[index],
      temperature_2m_min: daily.temperature_2m_min?.[index],
      precipitation_sum: daily.precipitation_sum?.[index],
      wind_speed_10m_max: daily.wind_speed_10m_max?.[index],
      wind_gusts_10m_max: daily.wind_gusts_10m_max?.[index]
    };
    return { ...day, alerts: weatherAlerts(day) };
  });
  return { place: { name: place.name, country: place.country || '', admin1: place.admin1 || '' }, days };
}

// --- Servizio Novità sull'archivio dati ---------------------------------

function createNovitaService(store, options = {}) {
  if (!store) throw new Error('createNovitaService richiede l’archivio dati unico.');
  const asArray = value => (Array.isArray(value) ? value : []);
  // Push best-effort (release 1.3.2): se l'app passa un pushSender,
  // la notifica «sfida ricevuta» viene anche spedita come push FCM
  // tramite il token server. Senza, solo notifica in app.
  const pushSender = typeof options.pushSender === 'function' ? options.pushSender : null;

  return {
    async list(collection) {
      return store.list(collection);
    },

    async add(collection, record) {
      return store.insert(collection, record);
    },

    async update(collection, id, patch) {
      return store.update(collection, id, patch);
    },

    async remove(collection, id) {
      return store.remove(collection, id);
    },

    // Aggiunge o toglie il mio identificativo da un elenco di un
    // documento (membri di un gruppo, partecipanti, interessati...).
    async toggleArrayEntry(collection, id, field, userId) {
      const item = await store.getById(collection, id);
      if (!item) return { ok: false, errors: ['Elemento non trovato.'] };
      const current = asArray(item[field]).map(String);
      const mine = String(userId);
      const next = current.includes(mine) ? current.filter(entry => entry !== mine) : [...current, mine];
      const result = await store.update(collection, id, { [field]: next });
      return { ...result, active: next.includes(mine) };
    },

    // Appende una risposta testuale a un documento (risposte alle
    // domande, risposte di Trova il Collega).
    async appendEntry(collection, id, field, entry) {
      const item = await store.getById(collection, id);
      if (!item) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = [...asArray(item[field]), entry];
      return store.update(collection, id, { [field]: next });
    },

    // Voto alla Foto del Turno: un voto per utente e per storia.
    async votePhoto(storyId, userId) {
      const existing = await store.query('photoVotes', vote => vote.storyId === storyId && vote.userId === userId);
      if (existing.length) return { ok: true, errors: [], alreadyVoted: true };
      const result = await store.insert('photoVotes', { storyId, userId });
      return { ...result, alreadyVoted: false };
    },

    async photoVoteCounts() {
      const votes = await store.list('photoVotes');
      const counts = new Map();
      for (const vote of votes) counts.set(vote.storyId, (counts.get(vote.storyId) || 0) + 1);
      return counts;
    },

    async workerLeaderboard() {
      const [questions, reviews, sosRequests, beforeAfter, challenges, gameResults] = await Promise.all([
        store.list('questions'), store.list('reviews'), store.list('sosRequests'), store.list('beforeAfter'), store.list('challenges'), store.list('gameResults')
      ]);
      return computeWorkerLeaderboard({ questions, reviews, sosRequests, beforeAfter, challenges, gameResults });
    },

    // Registra il risultato di una partita ai mini-giochi: i punti
    // li calcola qui il servizio dal punteggio grezzo (tetto del
    // gioco), così la schermata non può gonfiarli.
    async recordGameResult(input) {
      const def = gameDef(input?.game);
      if (!def) return { ok: false, errors: ['Gioco non riconosciuto.'] };
      const score = Math.max(0, Math.floor(Number(input?.score) || 0));
      const points = gameResultPoints(def.id, score);
      return store.insert('gameResults', {
        userId: String(input?.userId || ''),
        userName: String(input?.userName || ''),
        occupation: String(input?.occupation || ''),
        game: def.id,
        score,
        points
      });
    },

    async gameResultsFor(userId) {
      const all = await store.list('gameResults');
      return userId ? all.filter(r => String(r.userId) === String(userId)) : all;
    },

    // Crea una sfida tra persone: chi crea è lo sfidante e il suo
    // punteggio (già giocato) viene chiuso nel tetto del gioco.
    // Auto-sfida rifiutata qui e nel validatore dell'archivio.
    // Correzione del 2026-12-28 sera (inviti che «non arrivavano»):
    // il documento porta anche «participantIds» — così la scoperta
    // lato destinatario usa la query vincolata per partecipante,
    // la sola che le regole sanno verificare — e alla creazione
    // parte una NOTIFICA per la persona sfidata: prima la sfida
    // esisteva ma nessun segnale la annunciava, si trovava solo
    // aprendo a mano l'elenco delle sfide.
    async createGameChallenge(input) {
      const def = gameDef(input?.game);
      if (!def) return { ok: false, errors: ['Gioco non riconosciuto.'] };
      const challengerId = String(input?.challengerId || '');
      const opponentId = String(input?.opponentId || '');
      if (!challengerId || !opponentId) return { ok: false, errors: ['Mancano sfidante o sfidato.'] };
      if (challengerId === opponentId) return { ok: false, errors: ['Non puoi sfidare te stesso.'] };
      const inserted = await store.insert('gameChallenges', {
        challengerId,
        challengerName: String(input?.challengerName || ''),
        opponentId,
        opponentName: String(input?.opponentName || ''),
        participantIds: [challengerId, opponentId],
        game: def.id,
        trade: String(input?.trade || ''),
        challengerScore: gameResultPoints(def.id, input?.challengerScore),
        opponentScore: null,
        status: 'in-attesa'
      });
      if (!inserted.ok) return inserted;
      // Segnale per la persona sfidata (best-effort: se la
      // notifica non parte, la sfida resta valida e si trova
      // comunque in «Le tue sfide»).
      try {
        await store.insert('notifications', {
          userId: opponentId,
          type: 'sfida-ricevuta',
          challengeId: inserted.item.id,
          game: def.id,
          hostId: challengerId,
          hostName: String(input?.challengerName || ''),
          text: `${String(input?.challengerName || 'Un collega')} ti ha sfidato a «${def.name}»: apri Novità, sezione Sfida tra Nazioni, e gioca la tua partita da «Le tue sfide».`,
          read: false
        });
        if (pushSender) {
          await pushSender({
            userId: opponentId,
            title: 'Mani nel Mondo — nuova sfida',
            body: `${String(input?.challengerName || 'Un collega')} ti ha sfidato a «${def.name}».`,
            data: { type: 'sfida-ricevuta', challengeId: inserted.item.id }
          });
        }
      } catch { /* notifica mancata: la sfida resta valida */ }
      return inserted;
    },

    // Le sfide di un utente: inviate e ricevute, in un solo elenco.
    // In cloud la scoperta passa dalla query vincolata
    // «participantIds contiene il mio uid» (le regole pubblicate
    // leggono solo i partecipanti: la lista libera viene negata);
    // in locale si elenca e si filtra in memoria.
    async gameChallengesFor(userId) {
      const me = String(userId || '');
      const all = typeof store.listWhereArrayContains === 'function'
        ? await store.listWhereArrayContains('gameChallenges', 'participantIds', me)
        : await store.list('gameChallenges');
      return all.filter(c => String(c.challengerId) === me || String(c.opponentId) === me
        || (Array.isArray(c.participantIds) && c.participantIds.map(String).includes(me)));
    },

    // Chiude una sfida: può farlo solo lo sfidato, solo se la sfida
    // è ancora in attesa; il suo punteggio viene chiuso nel tetto
    // del gioco. L'esito lo calcola gameChallengeOutcome.
    async completeGameChallenge(challengeId, input) {
      const challenge = await store.getById('gameChallenges', challengeId);
      if (!challenge) return { ok: false, errors: ['Sfida non trovata.'] };
      if (challenge.status !== 'in-attesa') return { ok: false, errors: ['Questa sfida è già stata completata.'] };
      if (String(challenge.opponentId) !== String(input?.opponentId || '')) {
        return { ok: false, errors: ['Solo la persona sfidata può chiudere questa sfida.'] };
      }
      const opponentScore = gameResultPoints(challenge.game, input?.opponentScore);
      return store.update('gameChallenges', challengeId, { opponentScore, status: 'completata' });
    },

    async nationLeaderboard() {
      return computeNationLeaderboard(await store.list('challenges'));
    }
  };
}

;
// ------------------------------------------------------------------
// SEZIONE «INTELLIGENZA ARTIFICIALE» — video generati con AI
// (release 1.3.0, specifica di Ivan del 2026-12-28 e proposta in
// ~/workspace/proactivity/video-ai-app/proposta-video-ai.md).
//
// Come funziona, in breve:
// - l'utente sceglie tipo (testo→video o foto→video), qualità e
//   scrive la descrizione; il costo in monete si vede PRIMA di
//   confermare;
// - i video si pagano SOLO con monete COMPRATE (pacchetti Google
//   Play): il bonus di benvenuto e le monete ricevute in regalo non
//   si possono spendere qui, perché la generazione costa soldi veri
//   al proprietario dell'app (regola della proposta, punto 3);
// - la generazione la fa il NOSTRO server (lo stesso dei token
//   Agora, esteso): la chiave fal.ai sta solo lì, mai nell'app.
//   Senza chiave sul server la sezione è in stato «in arrivo» e
//   NON addebita nulla (gate obbligatorio);
// - stati visibili: in coda, in generazione, pronto, fallito;
//   fallito = rimborso automatico delle monete;
// - a video pronto: anteprima, Scarica e Condividi (share sheet di
//   sistema) e l'etichetta «Creato con AI».
//
// Questo modulo è logica pura + servizio su archivio: collaudabile
// senza rete né chiave vera (fetch iniettabile).
// ------------------------------------------------------------------

// Livelli e durate (decisione di Ivan, 2026-12-28 ore 17:40: i
// video da 5–10 secondi sono troppo corti). Si vende da 10 o 20
// secondi; i modelli generano clip singole corte (Veo: 8 s fissi),
// quindi il video lungo nasce da 2 generazioni consecutive unite
// dal servizio (clips: 2). Il premium è a clip (750 monete a clip):
// l'offerta è 2 clip ≈ 16 secondi a 1.500 monete. L'utente sceglie
// PRIMA livello e durata, vede il costo totale e poi conferma.
const AI_VIDEO_LEVELS = [
  { id: 'base', name: 'Video base', detail: 'Da una frase o da una foto, modello economico', durations: [{ seconds: 10, cost: 50, clips: 1 }, { seconds: 20, cost: 100, clips: 2 }] },
  { id: 'lite', name: 'Veo Lite', detail: 'Qualità migliore, con audio (Veo di Google)', durations: [{ seconds: 10, cost: 100, clips: 1 }, { seconds: 20, cost: 200, clips: 2 }] },
  { id: 'premium', name: 'Video premium', detail: 'Massima qualità (Veo): due clip unite, circa 16 secondi', durations: [{ seconds: 16, cost: 1500, clips: 2 }] }
];

function aiLevelById(levelId) {
  return AI_VIDEO_LEVELS.find(t => t.id === String(levelId || '')) || null;
}

// Prezzo pieno di una combinazione livello+durata, o null se la
// combinazione non esiste: è il numero che l'utente vede prima di
// confermare e che viene addebitato, né più né meno.
function aiPrice(levelId, seconds) {
  const level = aiLevelById(levelId);
  if (!level) return null;
  const duration = level.durations.find(d => d.seconds === Number(seconds));
  if (!duration) return null;
  return { level, seconds: duration.seconds, cost: duration.cost, clips: duration.clips };
}

const AI_VIDEO_KINDS = [
  { id: 'testo', name: 'Testo → video', detail: 'Scrivi una frase e l’AI crea il video da zero' },
  { id: 'foto', name: 'Foto → video', detail: 'Parti da una tua foto e l’AI la anima' }
];

function aiKindById(kindId) {
  return AI_VIDEO_KINDS.find(k => k.id === String(kindId || '')) || null;
}

// Saldo monete distinto per origine, dal registro (coinLedger):
// - total: tutte le monete (bonus + comprate + regali − spese);
// - purchasedNet: monete comprate meno quelle già spese per i
//   video AI (al netto dei rimborsi);
// - aiSpendable: quanto si può spendere ORA per i video AI: mai
//   più del netto comprato e mai più del saldo totale (se le
//   monete comprate sono già uscite in regali, non tornano).
function computeCoinBalances(entries) {
  let total = 0;
  let purchasedNet = 0;
  for (const entry of entries || []) {
    const delta = Number(entry?.delta) || 0;
    total += delta;
    if (entry?.reason === 'acquisto') purchasedNet += delta;
    if (entry?.reason === 'ai-video') purchasedNet += delta;
    if (entry?.reason === 'ai-rimborso') purchasedNet += delta;
  }
  return {
    total,
    purchasedNet,
    aiSpendable: Math.max(0, Math.min(purchasedNet, total))
  };
}

// Indirizzo base del server Mani nel Mondo (token Agora + AI):
// stessa origine del generatore di token.
const AI_SERVER_BASE = 'https://mani-token-server.onrender.com';

function createAiVideoService(store, { serverBase = AI_SERVER_BASE, fetchFn } = {}) {
  if (!store) throw new Error('createAiVideoService richiede un archivio dati.');
  const doFetch = fetchFn || (typeof globalThis !== 'undefined' ? globalThis.fetch : null);
  const base = String(serverBase || '').replace(/\/+$/, '');

  async function ledgerOf(userId) {
    const all = await store.list('coinLedger');
    return all.filter(e => String(e.userId) === String(userId));
  }

  return {
    // Stato del servizio AI sul server: { available } è vero solo
    // se il server ha la chiave del fornitore. Qualunque errore di
    // rete o risposta strana = non disponibile (gate chiuso, mai
    // addebiti a scatola chiusa).
    async status() {
      if (!doFetch) return { available: false, reason: 'rete-non-disponibile' };
      try {
        const res = await doFetch(`${base}/ai/status`);
        if (!res || !res.ok) return { available: false, reason: 'server-non-pronto' };
        const data = await res.json();
        return { available: Boolean(data && data.available), reason: data?.available ? '' : 'chiave-mancante' };
      } catch {
        return { available: false, reason: 'server-non-raggiungibile' };
      }
    },

    async balances(userId) {
      return computeCoinBalances(await ledgerOf(userId));
    },

    async myVideos(userId) {
      const all = await store.list('aiVideos');
      return all.filter(v => String(v.userId) === String(userId));
    },

    // Crea la richiesta: controlla il saldo acquistato, addebita le
    // monete, registra la richiesta e la inoltra al server. Se il
    // server non accetta il lavoro, rimborso immediato e stato
    // «fallito»: l'utente non perde mai monete per un video mai
    // partito.
    async requestVideo(input) {
      const price = aiPrice(input?.tier, input?.durationSeconds);
      if (!price) return { ok: false, errors: ['Livello o durata del video non riconosciuti.'] };
      const tier = price.level;
      const kind = aiKindById(input?.kind);
      if (!kind) return { ok: false, errors: ['Scegli se partire da un testo o da una foto.'] };
      const prompt = String(input?.prompt || '').trim();
      if (prompt.length < 3) return { ok: false, errors: ['Scrivi la descrizione del video (almeno 3 caratteri).'] };
      if (prompt.length > 500) return { ok: false, errors: ['Descrizione troppo lunga: massimo 500 caratteri.'] };
      const userId = String(input?.userId || '');
      if (!userId) return { ok: false, errors: ['Devi accedere con il tuo account.'] };
      const imageUrl = String(input?.imageUrl || '').trim();
      if (kind.id === 'foto' && !imageUrl) return { ok: false, errors: ['Per il video da foto serve l’indirizzo della foto di partenza.'] };

      const gate = await this.status();
      if (!gate.available) {
        return { ok: false, errors: ['La creazione video AI è in arrivo: attivazione in corso. Nessuna moneta è stata addebitata.'], gated: true };
      }
      const balances = await this.balances(userId);
      if (balances.aiSpendable < price.cost) {
        return { ok: false, errors: [`Monete acquistate insufficienti: questo video costa ${price.cost} monete e ne hai ${balances.aiSpendable} acquistate disponibili. Il bonus di benvenuto e i regali non valgono per i video AI: servono monete comprate con i pacchetti.`] };
      }
      const inserted = await store.insert('aiVideos', {
        userId,
        userName: String(input?.userName || ''),
        kind: kind.id,
        tier: tier.id,
        durationSeconds: price.seconds,
        clips: price.clips,
        prompt,
        imageUrl,
        cost: price.cost,
        status: 'in-coda',
        videoUrl: '',
        clipUrls: [],
        providerJobId: '',
        refunded: false
      });
      if (!inserted.ok) return inserted;
      const video = inserted.item;
      const debit = await store.insert('coinLedger', { userId, delta: -price.cost, reason: 'ai-video', ref: video.id });
      if (!debit.ok) {
        await store.update('aiVideos', video.id, { status: 'fallito' });
        return { ok: false, errors: ['Addebito monete non riuscito: nessuna generazione avviata.'] };
      }
      try {
        const res = await doFetch(`${base}/ai/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ jobId: video.id, kind: kind.id, tier: tier.id, prompt, imageUrl, clips: price.clips, durationSeconds: price.seconds })
        });
        const data = res && res.ok ? await res.json() : null;
        if (!data || !data.providerJobId) throw new Error('server-rifiutato');
        const updated = await store.update('aiVideos', video.id, { status: 'in-generazione', providerJobId: String(data.providerJobId) });
        return { ok: true, errors: [], video: updated.item || { ...video, status: 'in-generazione', providerJobId: String(data.providerJobId) } };
      } catch {
        // Il lavoro non è partito: rimborso immediato e completo.
        await store.insert('coinLedger', { userId, delta: price.cost, reason: 'ai-rimborso', ref: video.id });
        const updated = await store.update('aiVideos', video.id, { status: 'fallito', refunded: true });
        return { ok: false, errors: ['Il server di generazione non ha accettato il lavoro: le monete ti sono state rimborsate.'], video: updated.item || video, refunded: true };
      }
    },

    // Aggiorna lo stato di un video dal server: pronto (con
    // indirizzo del video) o fallito (con rimborso automatico, una
    // sola volta).
    async refreshVideo(videoId) {
      const video = await store.getById('aiVideos', videoId);
      if (!video) return { ok: false, errors: ['Video non trovato.'] };
      if (video.status === 'pronto' || video.status === 'fallito') return { ok: true, errors: [], video };
      if (!doFetch || !video.providerJobId) return { ok: true, errors: [], video };
      let data = null;
      try {
        const res = await doFetch(`${base}/ai/jobs/${encodeURIComponent(video.providerJobId)}`);
        if (res && res.ok) data = await res.json();
      } catch { data = null; }
      if (!data || !data.status) return { ok: true, errors: [], video };
      if (data.status === 'pronto' && data.videoUrl) {
        const clipUrls = Array.isArray(data.clipUrls) ? data.clipUrls.map(String) : [String(data.videoUrl)];
        const updated = await store.update('aiVideos', video.id, { status: 'pronto', videoUrl: String(data.videoUrl), clipUrls });
        return { ok: true, errors: [], video: updated.item || video };
      }
      if (data.status === 'fallito') {
        if (!video.refunded) {
          await store.insert('coinLedger', { userId: video.userId, delta: Number(video.cost) || 0, reason: 'ai-rimborso', ref: video.id });
        }
        const updated = await store.update('aiVideos', video.id, { status: 'fallito', refunded: true });
        return { ok: true, errors: [], video: updated.item || video, refunded: true };
      }
      if (data.status === 'in-coda' || data.status === 'in-generazione') {
        if (data.status !== video.status) {
          const updated = await store.update('aiVideos', video.id, { status: data.status });
          return { ok: true, errors: [], video: updated.item || video };
        }
      }
      return { ok: true, errors: [], video };
    }
  };
}

;
// ------------------------------------------------------------------
// CHAT PRIVATE UNO-A-UNO (release 1.3.0, funzione aggiunta da Ivan).
// Conversazioni tra due utenti registrati: collezione
// «conversations» (partecipanti, anteprima ultimo messaggio,
// contatori non letti) e messaggi nella sottocollezione
// conversations/{id}/messages. L'id della conversazione è
// deterministico (i due uid ordinati): la stessa coppia non può
// creare due conversazioni diverse. Solo i due partecipanti
// possono leggere e scrivere (regole Firestore dedicate).
// ------------------------------------------------------------------

function chatConversationIdFor(userA, userB) {
  return [String(userA || ''), String(userB || '')].sort().join('__');
}

function chatMessagesCollection(conversationId) {
  return `conversations/${conversationId}/messages`;
}

function chatOtherParticipant(conversation, userId) {
  const participants = Array.isArray(conversation?.participants) ? conversation.participants : [];
  return participants.find(p => String(p) !== String(userId)) || '';
}

function chatUnreadFor(conversation, userId) {
  const counts = conversation?.unreadCounts && typeof conversation.unreadCounts === 'object' ? conversation.unreadCounts : {};
  const value = Number(counts[userId]);
  return Number.isInteger(value) && value > 0 ? value : 0;
}

function chatTotalUnread(conversations, userId) {
  return (conversations || []).reduce((sum, conv) => sum + chatUnreadFor(conv, userId), 0);
}

let chatSeq = 0;
function chatMessageId() {
  chatSeq += 1;
  return `msg-${Date.now().toString(36)}-${chatSeq}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

function createChatService(store) {
  if (!store) throw new Error('createChatService richiede un archivio dati.');

  async function getConversation(id) {
    return store.getById('conversations', id);
  }

  // Invio condiviso (testo e media): inserisce il messaggio e
  // aggiorna anteprima e non-letti della conversazione (il
  // destinatario +1, il mittente a zero). «preview» è il testo
  // breve mostrato nell'elenco conversazioni.
  async function appendMessage(conv, sender, fields, preview) {
    const inserted = await store.insert(chatMessagesCollection(conv.id), {
      id: chatMessageId(),
      senderId: String(sender?.id || ''),
      senderName: String(sender?.name || ''),
      ...fields
    });
    if (!inserted.ok) return inserted;
    const otherId = chatOtherParticipant(conv, String(sender?.id || ''));
    const counts = { ...(conv.unreadCounts || {}) };
    counts[String(sender?.id || '')] = 0;
    if (otherId) counts[otherId] = chatUnreadFor(conv, otherId) + 1;
    await store.update('conversations', conv.id, {
      lastMessageText: String(preview || '').slice(0, 300),
      lastMessageAt: inserted.item.createdAt || new Date().toISOString(),
      unreadCounts: counts
    });
    return { ok: true, errors: [], item: inserted.item };
  }

  function participantError(conv, senderId) {
    if (!conv) return 'Conversazione non trovata.';
    if (!Array.isArray(conv.participants) || !conv.participants.map(String).includes(senderId)) {
      return 'Solo i due partecipanti possono scrivere in questa conversazione.';
    }
    return '';
  }

  return {
    // Apre (o crea) la conversazione tra due persone. Rifiuta
    // l'auto-conversazione e i dati mancanti.
    async openConversation(me, other) {
      const meId = String(me?.id || '');
      const otherId = String(other?.id || '');
      if (!meId || !otherId) return { ok: false, errors: ['Persona non valida per la chat.'] };
      if (meId === otherId) return { ok: false, errors: ['Non puoi scrivere a te stesso.'] };
      const id = chatConversationIdFor(meId, otherId);
      // Lettura difensiva: con le regole Firestore pubblicate, la
      // lettura di una conversazione ANCORA INESISTENTE viene negata
      // (la regola di lettura guarda i partecipanti del documento e
      // su un documento che non c'è il controllo fallisce), quindi
      // getById solleva «Missing or insufficient permissions» invece
      // di restituire null. Un errore di lettura qui vuol dire solo
      // «non risulta una conversazione»: si passa alla creazione,
      // che è la regola a decidere se è lecita (creatore tra i due
      // partecipanti). Prima questo errore risaliva senza rete fino
      // alla schermata e il pulsante «Scrivi a …» moriva in silenzio
      // (difetto segnalato da Ivan il 2026-12-28 sulla 1.3.0).
      let existing = null;
      try { existing = await getConversation(id); } catch { existing = null; }
      if (existing) return { ok: true, errors: [], item: existing, created: false };
      const record = {
        id,
        participants: [meId, otherId],
        names: { [meId]: String(me?.name || ''), [otherId]: String(other?.name || '') },
        lastMessageText: '',
        lastMessageAt: '',
        unreadCounts: { [meId]: 0, [otherId]: 0 }
      };
      let inserted;
      try {
        inserted = await store.insert('conversations', record);
      } catch {
        return { ok: false, errors: ['Non sono riuscito ad aprire la chat: controlla la connessione e riprova.'] };
      }
      if (!inserted.ok) return inserted;
      return { ok: true, errors: [], item: inserted.item, created: true };
    },

    async getConversation(id) { return getConversation(id); },

    async listConversationsFor(userId) {
      // In cloud la lista libera di «conversations» è negata dalle
      // regole (leggono solo i partecipanti): se l'archivio offre la
      // query vincolata per partecipante si usa quella, altrimenti
      // (archivio locale) si elenca e si filtra in memoria.
      const all = typeof store.listWhereArrayContains === 'function'
        ? await store.listWhereArrayContains('conversations', 'participants', String(userId))
        : await store.list('conversations');
      return all
        .filter(conv => Array.isArray(conv.participants) && conv.participants.map(String).includes(String(userId)))
        .sort((a, b) => String(b.lastMessageAt || b.createdAt || '').localeCompare(String(a.lastMessageAt || a.createdAt || '')));
    },

    async listMessages(conversationId) {
      const items = await store.list(chatMessagesCollection(conversationId));
      return items.sort((a, b) => String(a.createdAt || '').localeCompare(String(b.createdAt || '')));
    },

    // Invia un messaggio: solo un partecipante, testo non vuoto e
    // entro il tetto. Aggiorna anteprima e non-letti della
    // conversazione (il destinatario +1, il mittente a zero).
    async sendMessage(conversationId, sender, rawText) {
      const conv = await getConversation(conversationId);
      const notAllowed = participantError(conv, String(sender?.id || ''));
      if (notAllowed) return { ok: false, errors: [notAllowed] };
      const text = String(rawText ?? '').trim();
      if (!text) return { ok: false, errors: ['Il messaggio è vuoto.'] };
      if (text.length > CHAT_MESSAGE_MAX) return { ok: false, errors: [`Messaggio troppo lungo: massimo ${CHAT_MESSAGE_MAX} caratteri.`] };
      return appendMessage(conv, sender, { text }, text);
    },

    // Invia un messaggio con allegato (foto, video o vocale): il
    // file è già stato caricato sullo spazio esterno dall'app e
    // qui arriva il suo indirizzo. Il testo di accompagnamento è
    // facoltativo; nell'elenco conversazioni l'anteprima nomina
    // l'allegato quando manca il testo.
    async sendMediaMessage(conversationId, sender, media) {
      const conv = await getConversation(conversationId);
      const notAllowed = participantError(conv, String(sender?.id || ''));
      if (notAllowed) return { ok: false, errors: [notAllowed] };
      const mediaUrl = String(media?.mediaUrl ?? '').trim();
      const mediaType = String(media?.mediaType ?? '');
      if (!mediaUrl || !/^https:\/\/\S+$/.test(mediaUrl)) {
        return { ok: false, errors: ['Allegato non valido: manca l’indirizzo del file caricato.'] };
      }
      if (!CHAT_MEDIA_TYPES.includes(mediaType)) {
        return { ok: false, errors: ['Allegato non valido: deve essere una foto, un video o un vocale.'] };
      }
      const text = String(media?.text ?? '').trim();
      if (text.length > CHAT_MESSAGE_MAX) return { ok: false, errors: [`Didascalia troppo lunga: massimo ${CHAT_MESSAGE_MAX} caratteri.`] };
      const labels = { foto: '📷 Foto', video: '🎥 Video', audio: '🎤 Messaggio vocale' };
      return appendMessage(conv, sender, { text, mediaUrl, mediaType }, text || labels[mediaType]);
    },

    async markConversationRead(conversationId, userId) {
      const conv = await getConversation(conversationId);
      if (!conv) return { ok: false, errors: ['Conversazione non trovata.'] };
      if (!Array.isArray(conv.participants) || !conv.participants.map(String).includes(String(userId))) {
        return { ok: false, errors: ['Solo i due partecipanti possono aprire questa conversazione.'] };
      }
      if (chatUnreadFor(conv, userId) === 0) return { ok: true, errors: [], item: conv };
      const counts = { ...(conv.unreadCounts || {}), [userId]: 0 };
      return store.update('conversations', conversationId, { unreadCounts: counts });
    }
  };
}

;
// ------------------------------------------------------------------
// VIDEOCHIAMATE PRIVATE UNO-A-UNO (release 1.3.0, funzione
// aggiunta da Ivan). Il flusso vive nella collezione «calls»:
// chi chiama crea la chiamata (stato «chiamata»), chi riceve —
// con l'app aperta — vede la schermata di arrivo e può accettare
// (stato «in-corso»: entrambi entrano nel canale Agora dedicato)
// o rifiutare (stato «chiusa», motivo «rifiutata»). Senza risposta
// entro CALL_RING_TIMEOUT_MS la chiamata si chiude con motivo
// «nessuna-risposta»: mai attese mute. La chiusura normale è
// «terminata», l'annullo di chi chiama mentre suona «annullata».
// LIMITE DICHIARATO: senza notifiche push (decisione aperta) la
// chiamata suona solo se chi riceve ha l'app aperta.
// ------------------------------------------------------------------

const CALL_RING_TIMEOUT_MS = 45000;

function callChannelFor(callId) {
  return `call-${String(callId || '')}`;
}

function callIsParticipant(call, userId) {
  return Boolean(call) && (String(call.callerId) === String(userId) || String(call.calleeId) === String(userId));
}

function callOtherParty(call, userId) {
  if (!call) return null;
  if (String(call.callerId) === String(userId)) return { id: String(call.calleeId), name: String(call.calleeName || '') };
  if (String(call.calleeId) === String(userId)) return { id: String(call.callerId), name: String(call.callerName || '') };
  return null;
}

// Macchina a stati PURA: dato lo stato attuale e un'azione,
// restituisce il nuovo stato o gli errori. Le azioni: 'accetta'
// e 'rifiuta' (solo chi riceve, solo da «chiamata»), 'chiudi'
// (entrambi: da «in-corso» = terminata, da «chiamata» di chi
// chiama = annullata), 'scade' (solo da «chiamata» oltre il tempo
// di squillo = nessuna-risposta).
function callTransition(call, action, actorId, nowMs = Date.now()) {
  if (!call) return { ok: false, errors: ['Chiamata non trovata.'] };
  if (!callIsParticipant(call, actorId)) return { ok: false, errors: ['Solo i due partecipanti possono gestire questa chiamata.'] };
  if (call.status === 'chiusa') return { ok: false, errors: ['La chiamata è già chiusa.'] };
  const isCaller = String(call.callerId) === String(actorId);
  if (action === 'accetta') {
    if (isCaller) return { ok: false, errors: ['Chi chiama non può accettare la propria chiamata.'] };
    if (call.status !== 'chiamata') return { ok: false, errors: ['La chiamata non sta più squillando.'] };
    return { ok: true, errors: [], patch: { status: 'in-corso', answeredAt: new Date(nowMs).toISOString() } };
  }
  if (action === 'rifiuta') {
    if (isCaller) return { ok: false, errors: ['Chi chiama non può rifiutare la propria chiamata: può annullarla.'] };
    if (call.status !== 'chiamata') return { ok: false, errors: ['La chiamata non sta più squillando.'] };
    return { ok: true, errors: [], patch: { status: 'chiusa', endReason: 'rifiutata', endedAt: new Date(nowMs).toISOString() } };
  }
  if (action === 'chiudi') {
    const endReason = call.status === 'in-corso' ? 'terminata' : (isCaller ? 'annullata' : 'rifiutata');
    return { ok: true, errors: [], patch: { status: 'chiusa', endReason, endedAt: new Date(nowMs).toISOString() } };
  }
  if (action === 'scade') {
    if (call.status !== 'chiamata') return { ok: false, errors: ['Solo una chiamata che squilla può scadere.'] };
    const started = Date.parse(call.createdAt || '') || 0;
    if (nowMs - started < CALL_RING_TIMEOUT_MS) return { ok: false, errors: ['La chiamata sta ancora squillando.'] };
    return { ok: true, errors: [], patch: { status: 'chiusa', endReason: 'nessuna-risposta', endedAt: new Date(nowMs).toISOString() } };
  }
  return { ok: false, errors: ['Azione sulla chiamata non riconosciuta.'] };
}

function callEndReasonText(reason) {
  return {
    'rifiutata': 'Chiamata rifiutata.',
    'nessuna-risposta': 'Nessuna risposta.',
    'terminata': 'Chiamata terminata.',
    'annullata': 'Chiamata annullata.'
  }[reason] || 'Chiamata chiusa.';
}

// ------------------------------------------------------------------
// VIDEOCHIAMATE DI GRUPPO (aggiunte su richiesta di Ivan il
// 2026-12-28, sopra la stessa infrastruttura: collezione «calls»,
// canale Agora per chiamata, token server). Un record con
// kind «gruppo» ha: «participantIds» (tutti i membri del
// gruppo/conversazione invitati), «participantNames» (id → nome),
// «joinedIds» (chi è dentro ORA), «declinedIds» (chi ha detto
// «non ora»: non gli si ripropone, ma può entrare dopo).
// La chiamata nasce «in-corso» con dentro chi l'ha creata; ogni
// membro può entrare e uscire da solo — la chiamata resta aperta
// per gli altri e si chiude («chiusa», motivo «terminata») solo
// quando esce anche l'ultima persona presente, oppure quando chi
// l'ha creata la chiude per tutti («chiudi»). Le chiamate
// uno-a-uno NON passano di qui: la loro macchina a stati sopra
// resta quella di sempre.
// ------------------------------------------------------------------
function callIsGroup(call) {
  return Boolean(call) && String(call.kind || '') === 'gruppo';
}

function groupCallMembers(call) {
  return Array.isArray(call?.participantIds) ? call.participantIds.map(String) : [];
}

function groupCallJoined(call) {
  return Array.isArray(call?.joinedIds) ? call.joinedIds.map(String) : [];
}

function groupCallDeclined(call) {
  return Array.isArray(call?.declinedIds) ? call.declinedIds.map(String) : [];
}

function groupCallIsMember(call, userId) {
  return callIsGroup(call) && groupCallMembers(call).includes(String(userId));
}

function groupCallName(call, userId) {
  const names = call?.participantNames && typeof call.participantNames === 'object' ? call.participantNames : {};
  return String(names[userId] || '');
}

// Macchina a stati PURA delle chiamate di gruppo. Azioni:
// 'entra' (un membro entra: finisce in joinedIds e non più tra
// chi ha declinato), 'esci' (chi è dentro esce: se era l'ultimo,
// la chiamata si chiude «terminata»), 'rifiuta' (un membro non
// ancora dentro dice «non ora»: finisce in declinedIds, la
// chiamata NON si chiude), 'chiudi' (solo chi l'ha creata: chiude
// per tutti).
function groupCallTransition(call, action, actorId, nowMs = Date.now()) {
  if (!call) return { ok: false, errors: ['Chiamata non trovata.'] };
  if (!callIsGroup(call)) return { ok: false, errors: ['Questa non è una videochiamata di gruppo.'] };
  if (!groupCallIsMember(call, actorId)) return { ok: false, errors: ['Solo le persone del gruppo possono entrare in questa chiamata.'] };
  if (call.status === 'chiusa') return { ok: false, errors: ['La chiamata di gruppo è già chiusa.'] };
  const me = String(actorId);
  const joined = groupCallJoined(call);
  const declined = groupCallDeclined(call);
  if (action === 'entra') {
    if (joined.includes(me)) return { ok: false, errors: ['Sei già dentro questa chiamata.'] };
    return {
      ok: true, errors: [],
      patch: {
        joinedIds: [...joined, me],
        declinedIds: declined.filter(id => id !== me)
      }
    };
  }
  if (action === 'esci') {
    if (!joined.includes(me)) return { ok: false, errors: ['Non sei dentro questa chiamata.'] };
    const restano = joined.filter(id => id !== me);
    if (!restano.length) {
      return { ok: true, errors: [], patch: { joinedIds: [], status: 'chiusa', endReason: 'terminata', endedAt: new Date(nowMs).toISOString() } };
    }
    return { ok: true, errors: [], patch: { joinedIds: restano } };
  }
  if (action === 'rifiuta') {
    if (joined.includes(me)) return { ok: false, errors: ['Sei già dentro: per uscire usa «Esci».'] };
    if (declined.includes(me)) return { ok: true, errors: [], patch: {} };
    return { ok: true, errors: [], patch: { declinedIds: [...declined, me] } };
  }
  if (action === 'chiudi') {
    if (String(call.callerId) !== me) return { ok: false, errors: ['Solo chi ha avviato la chiamata di gruppo può chiuderla per tutti.'] };
    return { ok: true, errors: [], patch: { status: 'chiusa', endReason: 'terminata', endedAt: new Date(nowMs).toISOString() } };
  }
  return { ok: false, errors: ['Azione sulla chiamata di gruppo non riconosciuta.'] };
}

// Disposizione della griglia video in base a quanti video remoti
// si vedono: poche persone grandi, tante in griglia fitta.
function groupGridLayout(remoteCount) {
  const n = Math.max(1, Math.floor(Number(remoteCount) || 0));
  if (n === 1) return { columns: 1, rows: 1 };
  if (n === 2) return { columns: 1, rows: 2 };
  if (n <= 4) return { columns: 2, rows: 2 };
  if (n <= 6) return { columns: 2, rows: 3 };
  return { columns: 3, rows: Math.ceil(n / 3) };
}

let callSeq = 0;
function newCallId() {
  callSeq += 1;
  return `call-${Date.now().toString(36)}-${callSeq}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

function createCallService(store) {
  if (!store) throw new Error('createCallService richiede un archivio dati.');

  async function applyTransition(id, action, actorId) {
    const call = await store.getById('calls', id);
    if (!call) return { ok: false, errors: ['Chiamata non trovata.'] };
    const transition = callTransition(call, action, actorId);
    if (!transition.ok) return transition;
    return store.update('calls', id, transition.patch);
  }

  async function applyGroupTransition(id, action, actorId) {
    const call = await store.getById('calls', id);
    if (!call) return { ok: false, errors: ['Chiamata non trovata.'] };
    const transition = groupCallTransition(call, action, actorId);
    if (!transition.ok) return transition;
    if (!Object.keys(transition.patch).length) return { ok: true, errors: [], item: call };
    return store.update('calls', id, transition.patch);
  }

  // Elenco delle chiamate (gruppo e uno-a-uno) di un utente: in
  // cloud la lista libera di «calls» è negata dalle regole
  // (leggono solo i partecipanti), quindi se l'archivio offre la
  // query vincolata per partecipante si usa quella — è la forma
  // che le regole Firestore sanno verificare — altrimenti
  // (archivio locale) si elenca e si filtra in memoria.
  async function listCallRecords(userId) {
    return typeof store.listWhereArrayContains === 'function'
      ? store.listWhereArrayContains('calls', 'participantIds', String(userId))
      : store.list('calls');
  }

  async function listGroupCallRecords(userId) {
    const all = await listCallRecords(userId);
    return all.filter(call => groupCallIsMember(call, userId));
  }

  return {
    // Crea la chiamata: canale dedicato derivato dall'id, stato
    // «chiamata». Rifiuta auto-chiamate e destinatari mancanti.
    async startCall(caller, callee) {
      const callerId = String(caller?.id || '');
      const calleeId = String(callee?.id || '');
      if (!callerId || !calleeId) return { ok: false, errors: ['Persona non valida per la videochiamata.'] };
      if (callerId === calleeId) return { ok: false, errors: ['Non puoi videochiamare te stesso.'] };
      const id = newCallId();
      const record = {
        id,
        callerId, callerName: String(caller?.name || ''),
        calleeId, calleeName: String(callee?.name || ''),
        // Partecipanti in forma elenco ANCHE per le uno-a-uno
        // (correzione del 2026-12-28 sera): il rilevamento delle
        // chiamate in arrivo in cloud può usare SOLO la query
        // «participantIds contiene il mio uid» — la lista libera
        // di «calls» è negata dalle regole e lo squillo non
        // arrivava mai. Con questo campo la uno-a-uno usa lo
        // stesso percorso già provato per gruppi e conversazioni,
        // e la conversione in gruppo a chiamata in corso resta
        // coerente (i partecipanti ci sono già).
        participantIds: [callerId, calleeId],
        participantNames: { [callerId]: String(caller?.name || ''), [calleeId]: String(callee?.name || '') },
        channel: callChannelFor(id),
        status: 'chiamata',
        endReason: ''
      };
      const inserted = await store.insert('calls', record);
      if (!inserted.ok) return inserted;
      return { ok: true, errors: [], item: inserted.item };
    },

    async getCall(id) { return store.getById('calls', id); },

    async acceptCall(id, actorId) { return applyTransition(id, 'accetta', actorId); },
    async rejectCall(id, actorId) { return applyTransition(id, 'rifiuta', actorId); },
    async endCall(id, actorId) { return applyTransition(id, 'chiudi', actorId); },
    async expireCall(id, actorId) { return applyTransition(id, 'scade', actorId); },

    async listCallsFor(userId) {
      const all = await listCallRecords(userId);
      return all
        .filter(call => callIsParticipant(call, userId) || groupCallIsMember(call, userId))
        .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    },

    // La chiamata in arrivo più recente per questo utente.
    async incomingCallFor(userId) {
      const calls = await this.listCallsFor(userId);
      return calls.find(call => call.status === 'chiamata' && String(call.calleeId) === String(userId)) || null;
    },

    // --- Videochiamate di gruppo --------------------------------
    // Crea una chiamata di gruppo: chi la avvia è dentro da
    // subito (stato «in-corso»), gli altri membri la vedono come
    // invito finché è aperta. Servono almeno altre due persone
    // (tre in totale, chi avvia incluso): con una sola è la
    // videochiamata uno-a-uno di sempre.
    async startGroupCall(starter, members, anchor = {}) {
      const starterId = String(starter?.id || '');
      if (!starterId) return { ok: false, errors: ['Persona non valida per la videochiamata di gruppo.'] };
      const chosen = [];
      const seen = new Set([starterId]);
      for (const member of Array.isArray(members) ? members : []) {
        const id = String(member?.id || '');
        if (!id || seen.has(id)) continue;
        seen.add(id);
        chosen.push({ id, name: String(member?.name || '') });
      }
      if (chosen.length < 2) {
        return { ok: false, errors: ['Per una videochiamata di gruppo scegli almeno due persone: con una sola è la videochiamata uno-a-uno.'] };
      }
      const id = newCallId();
      const participantNames = { [starterId]: String(starter?.name || '') };
      for (const member of chosen) participantNames[member.id] = member.name;
      const record = {
        id,
        kind: 'gruppo',
        callerId: starterId, callerName: String(starter?.name || ''),
        calleeId: '', calleeName: '',
        conversationId: String(anchor?.conversationId || ''),
        groupName: String(anchor?.groupName || ''),
        participantIds: [starterId, ...chosen.map(m => m.id)],
        participantNames,
        joinedIds: [starterId],
        declinedIds: [],
        channel: callChannelFor(id),
        status: 'in-corso',
        endReason: ''
      };
      const inserted = await store.insert('calls', record);
      if (!inserted.ok) return inserted;
      return { ok: true, errors: [], item: inserted.item };
    },

    async joinGroupCall(id, actorId) { return applyGroupTransition(id, 'entra', actorId); },
    async leaveGroupCall(id, actorId) { return applyGroupTransition(id, 'esci', actorId); },
    async declineGroupCall(id, actorId) { return applyGroupTransition(id, 'rifiuta', actorId); },
    async closeGroupCall(id, actorId) { return applyGroupTransition(id, 'chiudi', actorId); },

    // Aggiunge persone a una chiamata: se è una uno-a-uno in
    // corso la TRASFORMA in chiamata di gruppo (i due restano
    // dentro, i nuovi sono invitati); se è già di gruppo allarga
    // i partecipanti. Solo chi è nella chiamata può aggiungere.
    async addGroupMembers(id, actor, newMembers) {
      const call = await store.getById('calls', id);
      if (!call) return { ok: false, errors: ['Chiamata non trovata.'] };
      const actorId = String(actor?.id || '');
      const isParty = callIsParticipant(call, actorId) || groupCallIsMember(call, actorId);
      if (!isParty) return { ok: false, errors: ['Solo chi è nella chiamata può aggiungere persone.'] };
      if (call.status === 'chiusa') return { ok: false, errors: ['La chiamata è già chiusa.'] };
      const fresh = [];
      const seen = new Set(callIsGroup(call) ? groupCallMembers(call) : [String(call.callerId), String(call.calleeId)]);
      for (const member of Array.isArray(newMembers) ? newMembers : []) {
        const mid = String(member?.id || '');
        if (!mid || seen.has(mid)) continue;
        seen.add(mid);
        fresh.push({ id: mid, name: String(member?.name || '') });
      }
      if (!fresh.length) return { ok: false, errors: ['Nessuna persona nuova da aggiungere: sono già tutte nella chiamata.'] };
      if (!callIsGroup(call)) {
        if (call.status !== 'in-corso') {
          return { ok: false, errors: ['Puoi aggiungere persone solo a chiamata in corso: aspetta che l’altra persona risponda.'] };
        }
        const participantNames = {
          [String(call.callerId)]: String(call.callerName || ''),
          [String(call.calleeId)]: String(call.calleeName || '')
        };
        for (const member of fresh) participantNames[member.id] = member.name;
        return store.update('calls', id, {
          kind: 'gruppo',
          participantIds: [String(call.callerId), String(call.calleeId), ...fresh.map(m => m.id)],
          participantNames,
          joinedIds: [String(call.callerId), String(call.calleeId)],
          declinedIds: []
        });
      }
      const participantNames = { ...(call.participantNames || {}) };
      for (const member of fresh) participantNames[member.id] = member.name;
      return store.update('calls', id, {
        participantIds: [...groupCallMembers(call), ...fresh.map(m => m.id)],
        participantNames,
        declinedIds: groupCallDeclined(call).filter(d => !fresh.some(m => m.id === d))
      });
    },

    async listGroupCallsFor(userId) {
      const calls = await listGroupCallRecords(userId);
      return calls.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    },

    // La chiamata di gruppo aperta più recente in cui questo
    // utente è membro ma non è ancora dentro e non ha detto
    // «non ora»: è l'invito da mostrargli (solo con l'app aperta,
    // come per le uno-a-uno).
    async incomingGroupCallFor(userId) {
      const calls = await this.listGroupCallsFor(userId);
      const me = String(userId);
      return calls.find(call => call.status !== 'chiusa'
        && !groupCallJoined(call).includes(me)
        && !groupCallDeclined(call).includes(me)) || null;
    }
  };
}

;
// Mani nel Mondo Shop (blocco E, release 1.3.0): dirette di
// vendita dei commercianti con partita IVA. Tre parti:
// 1) profilo commerciante (ragione sociale + partita IVA con
//    controllo di formato italiano, piano «lancio_gratuito»);
// 2) prodotti con prezzo e SPEDIZIONE a prezzo fisso (0 = gratuita),
//    vetrina in diretta e contatto in chat col venditore — nessun
//    pagamento dentro l'app: si concorda col venditore in chat;
// 3) ASTE in diretta: base, rilancio minimo, durata 60/120/300 s,
//    tipo fissa o prolungata (rilancio negli ultimi 10 s → il
//    timer riparte da 10 s), prezzo di riserva opzionale e NASCOSTO
//    (mai mostrato agli spettatori): sotto la riserva l'asta si
//    chiude senza vendita. A vendita conclusa, venditore e
//    vincitore vengono collegati in chat privata con un messaggio
//    automatico di riepilogo (prodotto, prezzo, spedizione,
//    totale) — pagamento e consegna si chiudono fuori dall'app.


const SELLER_PLANS = ['lancio_gratuito'];
const AUCTION_ANTI_SNIPE_MS = 10000;

// Partita IVA italiana: 11 cifre, l'ultima è la cifra di controllo
// (algoritmo ufficiale: posizioni dispari sommate, pari raddoppiate
// con sottrazione di 9 se > 9; controllo = (10 - tot % 10) % 10).
function isValidItalianVat(value) {
  const vat = String(value ?? '').replace(/\s+/g, '');
  if (!/^\d{11}$/.test(vat)) return false;
  let total = 0;
  for (let i = 0; i < 10; i++) {
    const digit = Number(vat[i]);
    if (i % 2 === 0) total += digit;
    else {
      const doubled = digit * 2;
      total += doubled > 9 ? doubled - 9 : doubled;
    }
  }
  const check = (10 - (total % 10)) % 10;
  return check === Number(vat[10]);
}

function isSellerProfile(profile) {
  return !!(profile && profile.sellerActive === true && String(profile.sellerVat || '').trim());
}

function shopTotalCents(priceCents, shippingCents) {
  return (Number(priceCents) || 0) + (Number(shippingCents) || 0);
}

function formatEuroCents(cents) {
  const value = (Number(cents) || 0) / 100;
  return `${value.toFixed(2).replace('.', ',')} €`;
}




function auctionBidsCollection(auctionId) {
  return `liveAuctions/${auctionId}/bids`;
}

function auctionCurrentPriceCents(auction) {
  if (!auction) return 0;
  return Number.isInteger(auction.highestBidCents) ? auction.highestBidCents : auction.startPriceCents;
}

function auctionMinNextBidCents(auction) {
  if (!auction) return 0;
  return Number.isInteger(auction.highestBidCents)
    ? auction.highestBidCents + auction.minRaiseCents
    : auction.startPriceCents;
}

function auctionTimeLeftMs(auction, nowMs = Date.now()) {
  if (!auction || auction.status !== 'aperta') return 0;
  const end = Date.parse(auction.endsAt || '');
  return Number.isFinite(end) ? Math.max(0, end - nowMs) : 0;
}

function auctionSummaryText(auction, product) {
  const price = auctionCurrentPriceCents(auction);
  const shipping = Number.isInteger(auction?.shippingCents) ? auction.shippingCents : (product?.shippingCents || 0);
  const total = shopTotalCents(price, shipping);
  return `🛍️ Mani nel Mondo Shop — vendita in diretta conclusa.\nProdotto: ${auction?.productName || product?.name || 'prodotto'}\nPrezzo finale: ${formatEuroCents(price)}\nSpedizione: ${formatEuroCents(shipping)}\nTotale: ${formatEuroCents(total)}\nPagamento e consegna si concordano qui in chat: in app non si paga.`;
}

function createShopService(store, { accountService = null, chatService = null } = {}) {
  if (!store) throw new Error('createShopService richiede un archivio dati.');
  const nowIso = ms => new Date(ms).toISOString();

  return {
    isValidItalianVat,
    isSellerProfile,

    async activateSeller({ businessName, vat } = {}) {
      if (!accountService) return { ok: false, errors: ['Servizio account non disponibile.'] };
      const name = String(businessName ?? '').trim();
      const vatClean = String(vat ?? '').replace(/\s+/g, '');
      const errors = [];
      if (!name) errors.push('Scrivi la ragione sociale.');
      if (name.length > SHOP_LIMITS.businessName) errors.push(`Ragione sociale troppo lunga: massimo ${SHOP_LIMITS.businessName} caratteri.`);
      if (!isValidItalianVat(vatClean)) errors.push('Partita IVA non valida: servono 11 cifre con cifra di controllo corretta (solo controllo di formato).');
      if (errors.length) return { ok: false, errors };
      const updated = await accountService.updateProfile({
        sellerActive: true,
        sellerBusinessName: name,
        sellerVat: vatClean,
        sellerPlan: 'lancio_gratuito'
      });
      return updated;
    },

    async createProduct(owner, data = {}) {
      if (!isSellerProfile(owner)) return { ok: false, errors: ['Solo i commercianti attivi di Mani nel Mondo Shop possono creare prodotti.'] };
      const record = {
        ownerId: owner.id,
        ownerName: owner.name || '',
        name: String(data.name ?? '').trim(),
        priceCents: data.priceCents,
        shippingCents: data.shippingCents,
        photoUrl: String(data.photoUrl ?? ''),
        description: String(data.description ?? '').trim()
      };
      const errors = validateLiveProduct(record);
      if (errors.length) return { ok: false, errors };
      return store.insert('liveProducts', record);
    },

    async listProductsFor(ownerId) {
      const items = await store.list('liveProducts');
      return items.filter(p => String(p.ownerId) === String(ownerId));
    },

    async getProduct(productId) {
      return store.getById('liveProducts', productId);
    },

    async deleteProduct(owner, productId) {
      const product = await store.getById('liveProducts', productId);
      if (!product) return { ok: false, errors: ['Prodotto non trovato.'] };
      if (String(product.ownerId) !== String(owner?.id)) return { ok: false, errors: ['Puoi eliminare solo i tuoi prodotti.'] };
      return store.remove('liveProducts', productId);
    },

    async setShowcase(owner, live, productId) {
      if (!live || String(live.hostId) !== String(owner?.id)) return { ok: false, errors: ['Solo chi tiene la diretta può mettere un prodotto in vetrina.'] };
      if (productId) {
        const product = await store.getById('liveProducts', productId);
        if (!product || String(product.ownerId) !== String(owner.id)) return { ok: false, errors: ['Puoi mettere in vetrina solo i tuoi prodotti.'] };
      }
      return store.update('lives', live.id, { showcaseProductId: productId || '' });
    },

    async startAuction(seller, live, product, options = {}) {
      if (!isSellerProfile(seller)) return { ok: false, errors: ['Solo i commercianti attivi possono aprire un’asta.'] };
      if (!live || String(live.hostId) !== String(seller.id)) return { ok: false, errors: ['Puoi aprire un’asta solo nella tua diretta.'] };
      if (!product || String(product.ownerId) !== String(seller.id)) return { ok: false, errors: ['Puoi mettere all’asta solo i tuoi prodotti.'] };
      const nowMs = Number.isFinite(options.nowMs) ? options.nowMs : Date.now();
      const durationSec = AUCTION_DURATIONS_SEC.includes(options.durationSec) ? options.durationSec : 120;
      const record = {
        sellerId: seller.id,
        sellerName: seller.name || '',
        liveId: live.id,
        productId: product.id,
        productName: product.name,
        photoUrl: product.photoUrl || '',
        startPriceCents: options.startPriceCents,
        minRaiseCents: options.minRaiseCents,
        shippingCents: product.shippingCents,
        durationSec,
        mode: AUCTION_MODES.includes(options.mode) ? options.mode : 'fissa',
        reserveCents: Number.isInteger(options.reserveCents) && options.reserveCents > 0 ? options.reserveCents : null,
        status: 'aperta',
        outcome: null,
        highestBidCents: null,
        highestBidderId: null,
        highestBidderName: '',
        winnerId: null,
        startsAt: nowIso(nowMs),
        endsAt: nowIso(nowMs + durationSec * 1000),
        summarySentAt: null
      };
      const errors = validateLiveAuction(record);
      if (errors.length) return { ok: false, errors };
      return store.insert('liveAuctions', record);
    },

    async listAuctionsForLive(liveId) {
      const items = await store.list('liveAuctions');
      return items.filter(a => String(a.liveId) === String(liveId));
    },

    async openAuctionForLive(liveId) {
      const items = await this.listAuctionsForLive(liveId);
      return items.find(a => a.status === 'aperta') || null;
    },

    async getAuction(auctionId) {
      return store.getById('liveAuctions', auctionId);
    },

    async placeBid(auctionId, bidder, amountCents, nowMs = Date.now()) {
      const auction = await store.getById('liveAuctions', auctionId);
      if (!auction) return { ok: false, errors: ['Asta non trovata.'] };
      if (!bidder || !bidder.id) return { ok: false, errors: ['Devi essere registrato per rilanciare.'] };
      if (String(bidder.id) === String(auction.sellerId)) return { ok: false, errors: ['Il venditore non può rilanciare sulla propria asta.'] };
      if (auction.status !== 'aperta') return { ok: false, errors: ['Asta chiusa: non si può più rilanciare.'] };
      if (auctionTimeLeftMs(auction, nowMs) <= 0) return { ok: false, errors: ['Asta scaduta: non si può più rilanciare.'] };
      const minNext = auctionMinNextBidCents(auction);
      if (!Number.isInteger(amountCents) || amountCents < minNext) {
        return { ok: false, errors: [`Offerta troppo bassa: il minimo ora è ${formatEuroCents(minNext)} (offerta attuale + rilancio minimo).`] };
      }
      const bidErrors = validateAuctionBid({ bidderId: bidder.id, amountCents });
      if (bidErrors.length) return { ok: false, errors: bidErrors };
      const bid = await store.insert(auctionBidsCollection(auctionId), {
        bidderId: bidder.id,
        bidderName: bidder.name || '',
        amountCents
      });
      if (!bid.ok) return bid;
      const patch = {
        highestBidCents: amountCents,
        highestBidderId: bidder.id,
        highestBidderName: bidder.name || ''
      };
      // Asta prolungata: rilancio negli ultimi 10 secondi → il
      // timer riparte da 10 secondi.
      if (auction.mode === 'prolungata' && auctionTimeLeftMs(auction, nowMs) < AUCTION_ANTI_SNIPE_MS) {
        patch.endsAt = nowIso(nowMs + AUCTION_ANTI_SNIPE_MS);
      }
      const updated = await store.update('liveAuctions', auctionId, patch);
      return { ok: true, errors: [], item: updated.item, bid: bid.item };
    },

    async closeAuctionIfExpired(auctionId, nowMs = Date.now()) {
      const auction = await store.getById('liveAuctions', auctionId);
      if (!auction || auction.status !== 'aperta') return { ok: true, errors: [], item: auction, closedNow: false };
      if (auctionTimeLeftMs(auction, nowMs) > 0) return { ok: true, errors: [], item: auction, closedNow: false };
      let outcome = 'nessuna-offerta';
      let winnerId = null;
      if (Number.isInteger(auction.highestBidCents) && auction.highestBidderId) {
        if (Number.isInteger(auction.reserveCents) && auction.highestBidCents < auction.reserveCents) {
          outcome = 'riserva-non-raggiunta';
        } else {
          outcome = 'venduta';
          winnerId = auction.highestBidderId;
        }
      }
      const updated = await store.update('liveAuctions', auctionId, { status: 'chiusa', outcome, winnerId });
      return { ok: true, errors: [], item: updated.item, closedNow: true };
    },

    // Messaggio automatico di riepilogo in chat privata tra
    // venditore e vincitore. Lo invia il client del venditore o
    // del vincitore che vede per primo l'asta chiusa «venduta»;
    // il campo summarySentAt evita i doppioni.
    async sendAuctionSummaryIfNeeded(auctionId, me) {
      if (!chatService || !me) return { ok: false, errors: ['Chat non disponibile.'] };
      const auction = await store.getById('liveAuctions', auctionId);
      if (!auction || auction.status !== 'chiusa' || auction.outcome !== 'venduta' || auction.summarySentAt) {
        return { ok: true, errors: [], sent: false };
      }
      const isSeller = String(me.id) === String(auction.sellerId);
      const isWinner = String(me.id) === String(auction.winnerId);
      if (!isSeller && !isWinner) return { ok: true, errors: [], sent: false };
      const otherId = isSeller ? auction.winnerId : auction.sellerId;
      const otherName = isSeller ? (auction.highestBidderName || '') : (auction.sellerName || '');
      const opened = await chatService.openConversation({ id: me.id, name: me.name || '' }, { id: otherId, name: otherName });
      if (!opened.ok) return opened;
      const sent = await chatService.sendMessage(opened.item.id, { id: me.id, name: me.name || '' }, auctionSummaryText(auction));
      if (!sent.ok) return sent;
      try { await store.update('liveAuctions', auctionId, { summarySentAt: new Date().toISOString() }); } catch { /* riepilogo già inviato: il flag è un di più */ }
      return { ok: true, errors: [], sent: true };
    }
  };
}

;
// Pagamenti veloci in app (blocco F, release 1.3.0): Stripe
// Connect. Commissione Mani nel Mondo fissata da Ivan: 6%
// sull'importo totale pagato (prodotto + spedizione), mostrata in
// chiaro al venditore nel riepilogo. I dati carta non passano mai
// dai nostri server: il pagamento avviene nel foglio sicuro
// Stripe; l'app considera pagato un ordine SOLO dopo che il
// server ha riletto da Stripe lo stato «succeeded» del
// PaymentIntent (mai fidarsi del solo client; il webhook firmato
// lato server è la fonte di riconciliazione).
//
// Gate: finché l'account Stripe di Mani nel Mondo non è attivo
// (chiave sul server), i pulsanti di pagamento mostrano «Pagamenti
// in attivazione» e non si addebita nulla — stesso schema del
// gate fal.ai. Il venditore deve prima collegare il suo account
// Stripe (onboarding Connect) dal profilo Shop: senza onboarding
// può fare vetrina e aste, ma il pagamento in app resta
// disattivato con la spiegazione in una riga.


const PLATFORM_FEE_PERCENT = 6;
const ORDER_PAYMENT_WINDOW_MS = 15 * 60 * 1000;

function stripeFeeCents(totalCents) {
  const total = Number(totalCents);
  if (!Number.isInteger(total) || total <= 0) return 0;
  return Math.round(total * PLATFORM_FEE_PERCENT / 100);
}

function sellerNetCents(totalCents) {
  const total = Number(totalCents) || 0;
  return total - stripeFeeCents(total);
}

function orderTotalCents(order) {
  return (Number(order?.priceCents) || 0) + (Number(order?.shippingCents) || 0);
}

function orderIsExpired(order, nowMs = Date.now()) {
  if (!order || order.status !== 'in-attesa') return false;
  const end = Date.parse(order.expiresAt || '');
  return Number.isFinite(end) && nowMs >= end;
}

function canSellerAcceptPayments(profile) {
  return !!(profile && profile.sellerActive === true && profile.stripeOnboarded === true && String(profile.stripeAccountId || '').trim());
}

function orderSummaryText(order) {
  const total = orderTotalCents(order);
  const fmt = cents => `${((Number(cents) || 0) / 100).toFixed(2).replace('.', ',')} €`;
  return `🧾 Mani nel Mondo Shop — ordine ${order.status === 'pagato' ? 'pagato' : order.status}.\nProdotto: ${order.productName}\nPrezzo: ${fmt(order.priceCents)}\nSpedizione: ${fmt(order.shippingCents)}\nTotale pagato: ${fmt(total)}\nCommissione Mani nel Mondo (6%): ${fmt(order.feeCents)}\nNetto venditore: ${fmt(order.netCents)}\nPagamento e consegna si seguono qui in chat.`;
}

function createPaymentsService(store, { chatService = null } = {}) {
  if (!store) throw new Error('createPaymentsService richiede un archivio dati.');

  async function buildOrder({ buyer, sellerProfile, productName, productId = '', auctionId = '', priceCents, shippingCents, nowMs }) {
    if (!buyer || !buyer.id) return { ok: false, errors: ['Devi essere registrato per comprare.'] };
    if (!sellerProfile || String(sellerProfile.id) === String(buyer.id)) return { ok: false, errors: ['Non puoi comprare da te stesso.'] };
    if (!canSellerAcceptPayments(sellerProfile)) {
      return { ok: false, errors: ['Pagamenti in app non attivi per questo venditore: deve prima collegare il suo account Stripe dal profilo Mani nel Mondo Shop. La vendita si può comunque concordare in chat.'] };
    }
    const total = (Number(priceCents) || 0) + (Number(shippingCents) || 0);
    const record = {
      buyerId: buyer.id,
      buyerName: buyer.name || '',
      sellerId: sellerProfile.id,
      sellerName: sellerProfile.name || '',
      sellerStripeAccountId: sellerProfile.stripeAccountId,
      productId: productId || '',
      auctionId: auctionId || '',
      productName: String(productName || 'Prodotto'),
      priceCents,
      shippingCents,
      feeCents: stripeFeeCents(total),
      netCents: sellerNetCents(total),
      status: 'in-attesa',
      paymentIntentId: null,
      secondChance: false,
      createdAt: new Date(nowMs).toISOString(),
      expiresAt: new Date(nowMs + ORDER_PAYMENT_WINDOW_MS).toISOString(),
      summarySentAt: null
    };
    return record;
  }

  return {
    async createOrderFromAuction(auction, buyer, sellerProfile, nowMs = Date.now()) {
      if (!auction || auction.status !== 'chiusa' || auction.outcome !== 'venduta') return { ok: false, errors: ['L’asta non è conclusa con una vendita.'] };
      if (String(auction.winnerId) !== String(buyer?.id)) return { ok: false, errors: ['Solo il vincitore dell’asta può pagare questo ordine.'] };
      const existing = (await store.list('orders')).find(o => o.auctionId === auction.id && o.status !== 'scaduto');
      if (existing) return { ok: true, errors: [], item: existing, existing: true };
      const record = await buildOrder({
        buyer, sellerProfile,
        productName: auction.productName, productId: auction.productId, auctionId: auction.id,
        priceCents: auction.highestBidCents, shippingCents: auction.shippingCents, nowMs
      });
      if (record.errors) return record;
      return store.insert('orders', record);
    },

    async createOrderFromProduct(product, buyer, sellerProfile, nowMs = Date.now()) {
      if (!product) return { ok: false, errors: ['Prodotto non trovato.'] };
      const record = await buildOrder({
        buyer, sellerProfile,
        productName: product.name, productId: product.id, auctionId: '',
        priceCents: product.priceCents, shippingCents: product.shippingCents, nowMs
      });
      if (record.errors) return record;
      return store.insert('orders', record);
    },

    async getOrder(orderId) { return store.getById('orders', orderId); },

    async listOrdersFor(userId) {
      const items = await store.list('orders');
      return items.filter(o => String(o.buyerId) === String(userId) || String(o.sellerId) === String(userId));
    },

    async attachPaymentIntent(orderId, paymentIntentId) {
      const order = await store.getById('orders', orderId);
      if (!order) return { ok: false, errors: ['Ordine non trovato.'] };
      if (order.status !== 'in-attesa') return { ok: false, errors: ['Ordine non più in attesa di pagamento.'] };
      return store.update('orders', orderId, { paymentIntentId: String(paymentIntentId || '') });
    },

    // Pagato SOLO con conferma riletta dal server (l'app passa
    // l'esito della verifica /payments/intent). Doppio pagamento
    // sullo stesso ordine: rifiutato.
    async markPaid(orderId, paymentIntentId, serverConfirmedStatus) {
      const order = await store.getById('orders', orderId);
      if (!order) return { ok: false, errors: ['Ordine non trovato.'] };
      if (order.status === 'pagato') return { ok: false, errors: ['Ordine già pagato: un secondo pagamento non è possibile.'] };
      if (order.status !== 'in-attesa') return { ok: false, errors: ['Ordine non pagabile in questo stato.'] };
      if (serverConfirmedStatus !== 'succeeded') return { ok: false, errors: ['Pagamento non confermato dal server: non segno l’ordine come pagato.'] };
      if (!paymentIntentId || String(order.paymentIntentId || '') !== String(paymentIntentId)) return { ok: false, errors: ['Pagamento non collegato a questo ordine.'] };
      return store.update('orders', orderId, { status: 'pagato' });
    },

    async expireOrderIfNeeded(orderId, nowMs = Date.now()) {
      const order = await store.getById('orders', orderId);
      if (!order || !orderIsExpired(order, nowMs)) return { ok: true, errors: [], item: order, expiredNow: false };
      const updated = await store.update('orders', orderId, { status: 'scaduto' });
      return { ok: true, errors: [], item: updated.item, expiredNow: true };
    },

    // Second Chance: il vincitore non ha pagato in 15 minuti →
    // il venditore offre l'acquisto al secondo miglior offerente
    // (offerta più alta tra gli altri, offerenti distinti).
    async offerSecondChance(auction, seller, nowMs = Date.now()) {
      if (!auction || String(auction.sellerId) !== String(seller?.id)) return { ok: false, errors: ['Solo il venditore può offrire la Second Chance.'] };
      let bids = [];
      try { bids = await store.list(`liveAuctions/${auction.id}/bids`); } catch { bids = []; }
      const winnerOrder = (await store.list('orders')).find(o => o.auctionId === auction.id && !o.secondChance);
      if (!winnerOrder || winnerOrder.status !== 'scaduto') return { ok: false, errors: ['La Second Chance parte solo quando l’ordine del vincitore è scaduto senza pagamento.'] };
      const already = (await store.list('orders')).find(o => o.auctionId === auction.id && o.secondChance);
      if (already) return { ok: true, errors: [], item: already, existing: true };
      const others = bids
        .filter(b => String(b.bidderId) !== String(auction.winnerId))
        .sort((x, y) => y.amountCents - x.amountCents);
      if (!others.length) return { ok: false, errors: ['Nessun altro offerente per la Second Chance.'] };
      const second = others[0];
      const record = {
        buyerId: second.bidderId,
        buyerName: second.bidderName || '',
        sellerId: auction.sellerId,
        sellerName: auction.sellerName || '',
        sellerStripeAccountId: seller.stripeAccountId || '',
        productId: auction.productId,
        auctionId: auction.id,
        productName: auction.productName,
        priceCents: second.amountCents,
        shippingCents: auction.shippingCents,
        feeCents: stripeFeeCents(second.amountCents + auction.shippingCents),
        netCents: sellerNetCents(second.amountCents + auction.shippingCents),
        status: 'in-attesa',
        paymentIntentId: null,
        secondChance: true,
        createdAt: new Date(nowMs).toISOString(),
        expiresAt: new Date(nowMs + ORDER_PAYMENT_WINDOW_MS).toISOString(),
        summarySentAt: null
      };
      if (!canSellerAcceptPayments({ ...seller, sellerActive: true })) return { ok: false, errors: ['Pagamenti in app non attivi per questo venditore (onboarding Stripe incompleto).'] };
      return store.insert('orders', record);
    },

    async markShipped(orderId, seller) {
      const order = await store.getById('orders', orderId);
      if (!order) return { ok: false, errors: ['Ordine non trovato.'] };
      if (String(order.sellerId) !== String(seller?.id)) return { ok: false, errors: ['Solo il venditore può segnare l’ordine come spedito.'] };
      if (order.status !== 'pagato') return { ok: false, errors: ['Puoi spedire solo un ordine pagato.'] };
      return store.update('orders', orderId, { status: 'spedito' });
    },

    async sendOrderSummaryIfNeeded(orderId, me) {
      if (!chatService || !me) return { ok: false, errors: ['Chat non disponibile.'] };
      const order = await store.getById('orders', orderId);
      if (!order || order.status !== 'pagato' || order.summarySentAt) return { ok: true, errors: [], sent: false };
      const isBuyer = String(me.id) === String(order.buyerId);
      const isSeller = String(me.id) === String(order.sellerId);
      if (!isBuyer && !isSeller) return { ok: true, errors: [], sent: false };
      const other = isBuyer ? { id: order.sellerId, name: order.sellerName } : { id: order.buyerId, name: order.buyerName };
      const opened = await chatService.openConversation({ id: me.id, name: me.name || '' }, other);
      if (!opened.ok) return opened;
      const sent = await chatService.sendMessage(opened.item.id, { id: me.id, name: me.name || '' }, orderSummaryText(order));
      if (!sent.ok) return sent;
      try { await store.update('orders', orderId, { summarySentAt: new Date().toISOString() }); } catch { /* flag di cortesia */ }
      return { ok: true, errors: [], sent: true };
    }
  };
}

;
// LOCALIZZAZIONE DELL'INTERFACCIA — Mani nel Mondo.
//
// Richiesta di Ivan (2026-12-28): chi scarica l'app deve vederla
// NELLA LINGUA DEL SUO TELEFONO (un americano in inglese, un cinese
// in cinese, un giapponese in giapponese).
//
// Come funziona:
//   - la lingua si prende dalle impostazioni del dispositivo
//     (navigator.language), con ripiego sull'ITALIANO se la lingua
//     del telefono non è tra quelle di interfaccia;
//   - l'utente può cambiarla a mano nella sezione «Io» (scelta
//     salvata sul dispositivo, chiave «mani-ui-lang-v1»);
//   - le stringhe stanno in tabelle per lingua qui sotto: la tabella
//     italiana è la fonte; ogni altra lingua deve avere LE STESSE
//     chiavi (lo verifica la suite di test) e, se una chiave manca,
//     translateUi ripiega sull'italiano, mai su un segnaposto.
//
// Lingue di INTERFACCIA incluse in questo passo: 15 (italiano +
// inglese, spagnolo, francese, tedesco, portoghese, giapponese,
// cinese semplificato, arabo, russo, coreano, olandese, polacco,
// turco, ucraino). Sono un sottoinsieme delle 115 lingue del
// servizio di traduzione dei CONTENUTI (src/translate.js): i
// contenuti (post, storie, sottotitoli) si traducono in 115 lingue;
// l'interfaccia in queste 15, le altre lingue di interfaccia
// vedono l'italiano finché non vengono aggiunte le tabelle.
//
// Ambito di questo passo: navigazione, intestazioni, moduli
// (accesso, registrazione, pubblicazione, profilo), pannello
// dirette e sottotitoli, traduttore, nomi delle 30 funzioni Novità
// e titoli dei loro gruppi. Restano in italiano, dichiarati: le
// DESCRIZIONI lunghe delle 30 funzioni e i testi legali (privacy e
// termini sono bozze in italiano). Per l'arabo viene impostata la
// direzione del testo (dir=rtl); la disposizione grafica speculare
// completa non è in questo passo.

const UI_LANGUAGES = [
  { code: 'it', name: 'Italiano', dir: 'ltr' },
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', dir: 'ltr' },
  { code: 'pt', name: 'Português', dir: 'ltr' },
  { code: 'ja', name: '日本語', dir: 'ltr' },
  { code: 'zh-CN', name: '简体中文', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'ru', name: 'Русский', dir: 'ltr' },
  { code: 'ko', name: '한국어', dir: 'ltr' },
  { code: 'nl', name: 'Nederlands', dir: 'ltr' },
  { code: 'pl', name: 'Polski', dir: 'ltr' },
  { code: 'tr', name: 'Türkçe', dir: 'ltr' },
  { code: 'uk', name: 'Українська', dir: 'ltr' }
];

const UI_DEFAULT_LANGUAGE = 'it';
const UI_STORAGE_KEY = 'mani-ui-lang-v1';

// Dalla lingua del dispositivo alla lingua di interfaccia: prima la
// corrispondenza esatta (zh-CN), poi la lingua base (en-US -> en,
// pt-BR -> pt); il cinese in ogni variante va al semplificato.
// Lingua non supportata -> italiano.
function detectUiLanguage(navLanguage) {
  const raw = String(navLanguage || '').trim().toLowerCase();
  if (!raw) return UI_DEFAULT_LANGUAGE;
  const exact = UI_LANGUAGES.find(entry => entry.code.toLowerCase() === raw);
  if (exact) return exact.code;
  if (raw.startsWith('zh')) return 'zh-CN';
  const base = raw.split('-')[0];
  const byBase = UI_LANGUAGES.find(entry => entry.code.toLowerCase().split('-')[0] === base);
  return byBase ? byBase.code : UI_DEFAULT_LANGUAGE;
}

// La scelta salvata dall'utente vince sulla lingua del dispositivo;
// una scelta salvata non valida viene ignorata.
function resolveUiLanguage({ stored, navLanguage } = {}) {
  const saved = String(stored || '').trim().toLowerCase();
  const match = UI_LANGUAGES.find(entry => entry.code.toLowerCase() === saved);
  if (match) return match.code;
  return detectUiLanguage(navLanguage);
}

function uiLanguageDirection(code) {
  const entry = UI_LANGUAGES.find(item => item.code === code);
  return entry ? entry.dir : 'ltr';
}

// Traduce una chiave di interfaccia nella lingua data, con ripiego
// sull'italiano e infine sulla chiave stessa. params sostituisce i
// segnaposto {nome} nel testo.
function translateUi(key, lang, params) {
  const table = UI_STRINGS[lang] || UI_STRINGS[UI_DEFAULT_LANGUAGE];
  let text = table?.[key] ?? UI_STRINGS[UI_DEFAULT_LANGUAGE]?.[key] ?? key;
  if (params && typeof params === 'object') {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}

// Applica le stringhe statiche di una pagina: elementi con
// data-i18n (testo), data-i18n-ph (placeholder), data-i18n-aria
// (etichetta aria). Restituisce quante stringhe ha applicato.
function applyUiStrings(root, lang) {
  if (!root || typeof root.querySelectorAll !== 'function') return 0;
  let applied = 0;
  root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = translateUi(el.dataset.i18n, lang); applied += 1; });
  root.querySelectorAll('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', translateUi(el.dataset.i18nPh, lang)); applied += 1; });
  root.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', translateUi(el.dataset.i18nAria, lang)); applied += 1; });
  return applied;
}

// --- Tabelle delle stringhe (la italiana è la fonte) ----------------

const UI_STRINGS_IT = {
  'app.tagline': 'Tutti i mestieri · Tutti i Paesi',
  'app.connecting': 'Connessione…',
  'app.connectingLong': 'Connessione a Mani nel Mondo in corso…',
  'app.retry': 'Riprova connessione',
  'common.back': '← Indietro',
  'common.send': 'Invia',
  'nav.moments': 'Momenti',
  'nav.live': 'Dirette',
  'nav.people': 'Persone',
  'nav.create': 'Pubblica',
  'nav.novita': 'Novità',
  'nav.profile': 'Io',
  'feed.title': 'Momenti dal lavoro',
  'feed.intro': 'Piccoli video, emozioni e giornate vere. Con il tuo account Mani nel Mondo i tuoi contenuti sono sincronizzati nel cloud: non restano solo su questo telefono.',
  'feed.showcase': 'Vetrina',
  'feed.showcaseSub': 'Il mondo di Mani nel Mondo, con le funzioni in orbita',
  'feed.stories': 'Storie',
  'feed.storiesSub': 'Foto e video brevi: spariscono dopo 24 ore',
  'feed.search': 'Cerca nel feed',
  'feed.searchPh': 'Mestiere, Paese, città o emozione',
  'feed.loading': 'Caricamento di Mani nel Mondo…',
  'people.title': 'Persone e cataloghi',
  'people.intro': 'Cerca tra profili, mestieri e Paesi. Se il tuo lavoro non c’è, potrai scriverlo in «Altro mestiere».',
  'people.search': 'Cerca persone, mestieri o Paesi',
  'people.searchPh': 'Esempio: benzinaio, Italia, marinaio',
  'people.tabPeople': 'Persone',
  'people.tabOccupations': 'Mestieri',
  'people.tabCountries': 'Paesi',
  'live.title': 'Dirette',
  'live.intro': 'Vai in diretta per i tuoi colleghi: chi ti segue riceve la notifica «collega in diretta». La diretta è vera: video con il provider streaming Agora, commenti in tempo reale.',
  'live.formTitle': 'Titolo della diretta',
  'live.formTitlePh': 'Esempio: Corso rapido di saldatura',
  'live.go': '🔴 Vai in diretta',
  'live.none': 'Nessuna diretta in corso.',
  'live.followers': 'I tuoi seguaci su questo dispositivo: {count}. Quando vai in diretta, ricevono la notifica «collega in diretta».',
  'live.comments': 'Commenti della diretta',
  'live.noComments': 'Nessun commento ancora.',
  'live.commentPh': 'Scrivi un commento alla diretta',
  'live.end': 'Termina diretta',
  'live.ended': 'Diretta conclusa.',
  'live.badge': '🔴 IN DIRETTA',
  'live.badgeSim': '🔴 IN DIRETTA (simulata)',
  'live.startedAt': 'iniziata alle {time}',
  'live.captions': 'Sottotitoli tradotti',
  'live.hostLang': 'La lingua in cui parli',
  'live.captionsHelp': 'Il riconoscimento vocale del tuo dispositivo trascrive quello che dici: gli spettatori lo leggono tradotto nella loro lingua. Serve un dispositivo con riconoscimento vocale (es. Chrome); se manca, te lo diciamo.',
  'live.captionOn': '🎙 Accendi i sottotitoli automatici',
  'live.captionOff': '⏹ Spegni i sottotitoli automatici',
  'live.viewerLang': 'Sottotitoli nella tua lingua',
  'live.captionsWaiting': 'Sottotitoli attivi: in attesa che il conduttore parli…',
  'login.title': 'Accedi',
  'login.intro': 'Accedi con il tuo account Mani nel Mondo: profilo, momenti, storie e dirette sono sincronizzati nel cloud, lo stesso account su ogni dispositivo.',
  'form.email': 'Email',
  'form.emailPh': 'nome@esempio.it',
  'form.password': 'Password',
  'login.submit': 'Accedi',
  'login.toRegister': 'Non hai un account? Registrati',
  'register.title': 'Crea il tuo account',
  'register.intro': 'La password è gestita da Firebase Authentication: non viene mai salvata in chiaro e l’account è protetto lato server.',
  'form.name': 'Nome e cognome',
  'register.namePh': 'Esempio: Ivan Salemi',
  'form.occupation': 'Mestiere',
  'register.occupationPh': 'Scegli o scrivi il tuo mestiere',
  'form.country': 'Paese',
  'register.countryPh': 'Scegli il tuo Paese',
  'register.passwordPh': 'Almeno 8 caratteri',
  'form.passwordConfirm': 'Ripeti password',
  'register.submit': 'Crea account',
  'register.toLogin': 'Hai già un account? Accedi',
  'create.title': 'Pubblica un momento',
  'create.storyTitle': 'Crea una storia',
  'create.storyIntro': 'Foto o video breve (massimo 120 secondi): resta visibile 24 ore, poi sparisce. Per ora resta su questo dispositivo.',
  'create.file': 'Foto o video breve',
  'create.caption': 'Testo della storia',
  'create.captionPh': 'Esempio: Si comincia il turno!',
  'create.publishStory': 'Pubblica storia (24 ore)',
  'create.name': 'Il tuo nome o soprannome',
  'create.namePh': 'Esempio: Ivan',
  'create.occupationPh': 'Scegli o scrivi qualsiasi mestiere',
  'create.otherOccupation': 'Altro mestiere, scritto da te',
  'create.otherOccupationPh': 'Se non trovi il tuo lavoro, scrivilo qui',
  'create.countryPh': 'Cerca tra 249 Paesi e territori',
  'create.city': 'Città o zona',
  'create.cityPh': 'Non inserire l’indirizzo di casa',
  'create.scene': 'Scena',
  'create.emotion': 'Emozione',
  'create.momentTitle': 'Titolo',
  'create.momentTitlePh': 'Esempio: Ultimo pallet sistemato',
  'create.story': 'Racconto breve',
  'create.storyPh': 'Cosa è successo oggi al lavoro?',
  'create.video': 'Video dal telefono, solo anteprima locale',
  'create.safety': 'Regole di sicurezza',
  'create.confirmRules': 'Confermo di rispettare queste regole.',
  'create.saveMoment': 'Salva momento locale',
  'scene.office': 'Ufficio',
  'scene.warehouse': 'Magazzino',
  'scene.workshop': 'Officina',
  'scene.factory': 'Fabbrica',
  'scene.kitchen': 'Cucina',
  'scene.ship': 'Nave',
  'scene.street': 'Strada',
  'scene.taxi': 'Taxi',
  'scene.country': 'Campagna',
  'scene.hospital': 'Ospedale',
  'scene.gasstation': 'Distributore',
  'scene.uniform': 'Divisa',
  'scene.lab': 'Laboratorio',
  'scene.shop': 'Negozio',
  'scene.school': 'Scuola',
  'scene.other': 'Altro luogo di lavoro',
  'emotion.pride': 'Orgoglio',
  'emotion.joy': 'Gioia',
  'emotion.calm': 'Calma',
  'emotion.effort': 'Fatica',
  'emotion.team': 'Squadra',
  'emotion.courage': 'Coraggio',
  'emotion.care': 'Cura',
  'emotion.freedom': 'Libertà',
  'emotion.roots': 'Radici',
  'novita.title': 'Novità — le 30 funzioni in più',
  'novita.intro': 'Mani nel Mondo non è solo video e dirette: qui ci sono i servizi dei mestieri. Tocca una funzione per aprirla; i contenuti che pubblichi sono sincronizzati nel cloud per tutti gli iscritti.',
  'novita.loading': 'Caricamento delle Novità…',
  'novita.open': '▼ apri',
  'novita.close': '▲ chiudi',
  'novita.g1': 'Mestieri intorno a te',
  'novita.g2': 'Community e fiducia',
  'novita.g3': 'Aiuto e crescita',
  'novita.g4': 'Vita di cantiere',
  'novita.g5': 'Prezzi, ricordi e viaggi',
  'novita.f.mappa': 'Trova un mestiere vicino a te',
  'novita.f.prima-dopo': 'Prima e Dopo',
  'novita.f.mercatino': 'Mercatino degli attrezzi',
  'novita.f.bacheca': 'Bacheca lavoro',
  'novita.f.lavoratore-mese': 'Lavoratore del mese',
  'novita.f.trucco': 'Il trucco del mestiere',
  'novita.f.chiedi': 'Chiedi a un mestiere',
  'novita.f.badge': 'Badge «Mestiere verificato»',
  'novita.f.gruppi': 'Gruppi per mestiere e città',
  'novita.f.traduzione': 'Traduzione automatica dei post',
  'novita.f.recensioni': 'Recensioni dei lavoratori',
  'novita.f.scambio-turni': 'Scambio Turni',
  'novita.f.sos': 'SOS Mestiere',
  'novita.f.cv': 'Il CV del Lavoratore',
  'novita.f.sfida-nazioni': 'Sfida tra Nazioni',
  'novita.f.radio': 'Radio Turno',
  'novita.f.passaparola': 'Passaparola',
  'novita.f.impara': 'Impara un Mestiere',
  'novita.f.turno-notte': 'Turno di Notte',
  'novita.f.maestro': 'Maestro e Apprendista',
  'novita.f.traduttore-cantiere': 'Traduttore di Cantiere',
  'novita.f.padre-figlio': 'Di Padre in Figlio',
  'novita.f.fiera': 'Fiera dei Mestieri',
  'novita.f.pausa': 'La Pausa',
  'novita.f.listino': 'Il Listino Onesto',
  'novita.f.foto-turno': 'La Foto del Turno',
  'novita.f.trova-collega': 'Trova il Collega',
  'novita.f.muro-anni': 'Il Muro degli Anni',
  'novita.f.meteo': 'Allerta Meteo Lavoratori',
  'novita.f.viaggia': 'Viaggia e Lavora',
  'tr.from': 'Da',
  'tr.to': 'A',
  'tr.swap': '⇄ Inverti le lingue',
  'tr.text': 'Testo',
  'tr.textPh': 'Scrivi qui il testo da tradurre',
  'tr.translate': 'Traduci',
  'tr.dictate': '🎤 Detta il testo',
  'tr.speak': '🔊 Dillo a voce',
  'tr.working': 'Traduzione in corso…',
  'tr.note': 'Traduzione gratuita in {count} lingue, nei due sensi. Se una coppia non è disponibile nei servizi gratuiti, te lo diciamo qui: nessuna traduzione finta.',
  'tr.voiceMissing': 'Questo dispositivo non ha una voce per {lang}: fai leggere il testo tradotto qui sopra.',
  'profile.title': 'Io e sicurezza',
  'profile.account': 'Il tuo account',
  'profile.notifications': 'Notifiche',
  'profile.name': 'Nome visualizzato',
  'profile.namePh': 'Il nome che vuoi mostrare',
  'profile.occupation': 'Mestiere o Altro mestiere',
  'profile.occupationPh': 'Qualsiasi mestiere del mondo',
  'profile.bio': 'Presentazione',
  'profile.bioPh': 'Racconta in breve il tuo lavoro',
  'profile.saveLocal': 'Salva scheda locale',
  'profile.moderation': 'Moderazione e protezione',
  'profile.moderationText': 'Ogni momento avrà segnalazione e blocco utente. In questa demo le segnalazioni restano locali; prima del lancio serviranno backend, revisione umana, tempi di risposta e registro delle decisioni.',
  'profile.reports': 'Segnalazioni locali:',
  'profile.blocked': 'Profili bloccati:',
  'profile.unblock': 'Sblocca tutti i profili demo',
  'profile.danger': 'Dati e account',
  'profile.dangerText': 'Questo pulsante cancella solo i dati salvati su questo dispositivo (momenti e impostazioni locali). L’account cloud Mani nel Mondo si cancella qui sopra, con «Cancella account»: sono due cose separate.',
  'profile.deleteLocal': 'Cancella i miei dati locali',
  'profile.privacy': 'Privacy, bozza',
  'profile.terms': 'Termini e regole community, bozza',
  'profile.language': 'Lingua dell’app',
  'profile.languageNote': 'L’app parte nella lingua del tuo telefono; qui puoi cambiarla. Se una lingua non è ancora tradotta, resta l’italiano.',
  'account.none': 'Non hai ancora un account su questo dispositivo. Crealo per avere il tuo profilo.',
  'account.cloud': 'account cloud Mani nel Mondo',
  'account.local': 'account locale su questo dispositivo',
  'account.saveProfile': 'Salva profilo account',
  'account.logout': 'Esci dall’account',
  'account.delete': 'Cancella account',
  'account.saved': 'Profilo account salvato.',
  'account.loggedOut': 'Sei uscito dall’account.',
  'notif.new': '{count} nuove',
  'notif.markAll': 'Segna tutte come lette',
  'notif.empty': 'Nessuna notifica. Quando un collega che segui va in diretta, la trovi qui.',
  'report.title': 'Segnala contenuto',
  'report.reason': 'Motivo',
  'report.r1': 'Dati personali o aziendali',
  'report.r2': 'Persona ripresa senza consenso',
  'report.r3': 'Contenuto pericoloso',
  'report.r4': 'Offese o discriminazione',
  'report.r5': 'Spam o truffa',
  'report.r6': 'Altro',
  'report.submit': 'Invia segnalazione locale'
};

const UI_STRINGS_EN = {
  'app.tagline': 'All trades · All countries',
  'app.connecting': 'Connecting…',
  'app.connectingLong': 'Connecting to Mani nel Mondo…',
  'app.retry': 'Retry connection',
  'common.back': '← Back',
  'common.send': 'Send',
  'nav.moments': 'Moments',
  'nav.live': 'Live',
  'nav.people': 'People',
  'nav.create': 'Post',
  'nav.novita': 'New',
  'nav.profile': 'Me',
  'feed.title': 'Moments from work',
  'feed.intro': 'Short videos, emotions and real workdays. With your Mani nel Mondo account, your content is synced to the cloud: it does not stay only on this phone.',
  'feed.showcase': 'Showcase',
  'feed.showcaseSub': 'The world of Mani nel Mondo, with its features in orbit',
  'feed.stories': 'Stories',
  'feed.storiesSub': 'Short photos and videos: they disappear after 24 hours',
  'feed.search': 'Search the feed',
  'feed.searchPh': 'Trade, country, city or emotion',
  'feed.loading': 'Loading Mani nel Mondo…',
  'people.title': 'People and catalogues',
  'people.intro': 'Search profiles, trades and countries. If your job is not listed, you can type it under "Another trade".',
  'people.search': 'Search people, trades or countries',
  'people.searchPh': 'Example: gas station attendant, Italy, sailor',
  'people.tabPeople': 'People',
  'people.tabOccupations': 'Trades',
  'people.tabCountries': 'Countries',
  'live.title': 'Live streams',
  'live.intro': 'Go live for your colleagues: people who follow you get the "colleague live" notification. The stream is real: video with the Agora streaming provider, comments in real time.',
  'live.formTitle': 'Live stream title',
  'live.formTitlePh': 'Example: Quick welding course',
  'live.go': '🔴 Go live',
  'live.none': 'No live stream at the moment.',
  'live.followers': 'Your followers on this device: {count}. When you go live, they receive the "colleague live" notification.',
  'live.comments': 'Live comments',
  'live.noComments': 'No comments yet.',
  'live.commentPh': 'Write a comment on the live stream',
  'live.end': 'End stream',
  'live.ended': 'Stream ended.',
  'live.badge': '🔴 LIVE',
  'live.badgeSim': '🔴 LIVE (simulated)',
  'live.startedAt': 'started at {time}',
  'live.captions': 'Translated subtitles',
  'live.hostLang': 'The language you speak',
  'live.captionsHelp': 'Your device’s speech recognition transcribes what you say: viewers read it translated into their language. It needs a device with speech recognition (e.g. Chrome); if it is missing, we will tell you.',
  'live.captionOn': '🎙 Turn on automatic subtitles',
  'live.captionOff': '⏹ Turn off automatic subtitles',
  'live.viewerLang': 'Subtitles in your language',
  'live.captionsWaiting': 'Subtitles on: waiting for the host to speak…',
  'login.title': 'Log in',
  'login.intro': 'Log in with your Mani nel Mondo account: profile, moments, stories and live streams are synced to the cloud, the same account on every device.',
  'form.email': 'Email',
  'form.emailPh': 'name@example.com',
  'form.password': 'Password',
  'login.submit': 'Log in',
  'login.toRegister': 'No account yet? Sign up',
  'register.title': 'Create your account',
  'register.intro': 'Your password is managed by Firebase Authentication: it is never stored in plain text and the account is protected server-side.',
  'form.name': 'Full name',
  'register.namePh': 'Example: John Smith',
  'form.occupation': 'Trade',
  'register.occupationPh': 'Choose or type your trade',
  'form.country': 'Country',
  'register.countryPh': 'Choose your country',
  'register.passwordPh': 'At least 8 characters',
  'form.passwordConfirm': 'Repeat password',
  'register.submit': 'Create account',
  'register.toLogin': 'Already have an account? Log in',
  'create.title': 'Post a moment',
  'create.storyTitle': 'Create a story',
  'create.storyIntro': 'A short photo or video (max 120 seconds): visible for 24 hours, then it disappears.',
  'create.file': 'Short photo or video',
  'create.caption': 'Story text',
  'create.captionPh': 'Example: Starting the shift!',
  'create.publishStory': 'Publish story (24 hours)',
  'create.name': 'Your name or nickname',
  'create.namePh': 'Example: John',
  'create.occupationPh': 'Choose or type any trade',
  'create.otherOccupation': 'Another trade, written by you',
  'create.otherOccupationPh': 'If you cannot find your job, write it here',
  'create.countryPh': 'Search among 249 countries and territories',
  'create.city': 'City or area',
  'create.cityPh': 'Do not enter your home address',
  'create.scene': 'Scene',
  'create.emotion': 'Emotion',
  'create.momentTitle': 'Title',
  'create.momentTitlePh': 'Example: Last pallet sorted',
  'create.story': 'Short story',
  'create.storyPh': 'What happened at work today?',
  'create.video': 'Video from your phone, local preview only',
  'create.safety': 'Safety rules',
  'create.confirmRules': 'I confirm I will follow these rules.',
  'create.saveMoment': 'Save local moment',
  'scene.office': 'Office',
  'scene.warehouse': 'Warehouse',
  'scene.workshop': 'Workshop',
  'scene.factory': 'Factory',
  'scene.kitchen': 'Kitchen',
  'scene.ship': 'Ship',
  'scene.street': 'Street',
  'scene.taxi': 'Taxi',
  'scene.country': 'Countryside',
  'scene.hospital': 'Hospital',
  'scene.gasstation': 'Gas station',
  'scene.uniform': 'Uniform',
  'scene.lab': 'Laboratory',
  'scene.shop': 'Shop',
  'scene.school': 'School',
  'scene.other': 'Other workplace',
  'emotion.pride': 'Pride',
  'emotion.joy': 'Joy',
  'emotion.calm': 'Calm',
  'emotion.effort': 'Hard work',
  'emotion.team': 'Teamwork',
  'emotion.courage': 'Courage',
  'emotion.care': 'Care',
  'emotion.freedom': 'Freedom',
  'emotion.roots': 'Roots',
  'novita.title': 'New — the 30 extra features',
  'novita.intro': 'Mani nel Mondo is not just videos and live streams: here are the trade services. Tap a feature to open it; what you publish is synced to the cloud for all members.',
  'novita.loading': 'Loading the new features…',
  'novita.open': '▼ open',
  'novita.close': '▲ close',
  'novita.g1': 'Trades around you',
  'novita.g2': 'Community and trust',
  'novita.g3': 'Help and growth',
  'novita.g4': 'Life on site',
  'novita.g5': 'Prices, memories and travel',
  'novita.f.mappa': 'Find a trade near you',
  'novita.f.prima-dopo': 'Before and After',
  'novita.f.mercatino': 'Tool marketplace',
  'novita.f.bacheca': 'Job board',
  'novita.f.lavoratore-mese': 'Worker of the month',
  'novita.f.trucco': 'The trade trick',
  'novita.f.chiedi': 'Ask a trade',
  'novita.f.badge': '"Verified Trade" badge',
  'novita.f.gruppi': 'Groups by trade and city',
  'novita.f.traduzione': 'Automatic post translation',
  'novita.f.recensioni': 'Worker reviews',
  'novita.f.scambio-turni': 'Shift Swap',
  'novita.f.sos': 'Trade SOS',
  'novita.f.cv': 'The Worker’s CV',
  'novita.f.sfida-nazioni': 'Nations Challenge',
  'novita.f.radio': 'Shift Radio',
  'novita.f.passaparola': 'Word of mouth',
  'novita.f.impara': 'Learn a Trade',
  'novita.f.turno-notte': 'Night Shift',
  'novita.f.maestro': 'Master and Apprentice',
  'novita.f.traduttore-cantiere': 'Site Translator',
  'novita.f.padre-figlio': 'From Father to Son',
  'novita.f.fiera': 'Trades Fair',
  'novita.f.pausa': 'The Break',
  'novita.f.listino': 'The Honest Price List',
  'novita.f.foto-turno': 'Shift Photo',
  'novita.f.trova-collega': 'Find a Colleague',
  'novita.f.muro-anni': 'The Wall of Years',
  'novita.f.meteo': 'Worker Weather Alert',
  'novita.f.viaggia': 'Travel and Work',
  'tr.from': 'From',
  'tr.to': 'To',
  'tr.swap': '⇄ Swap languages',
  'tr.text': 'Text',
  'tr.textPh': 'Type the text to translate here',
  'tr.translate': 'Translate',
  'tr.dictate': '🎤 Dictate the text',
  'tr.speak': '🔊 Say it aloud',
  'tr.working': 'Translating…',
  'tr.note': 'Free translation in {count} languages, both ways. If a pair is not available in the free services, we tell you here: no fake translations.',
  'tr.voiceMissing': 'This device has no voice for {lang}: have the translated text above read instead.',
  'profile.title': 'Me and safety',
  'profile.account': 'Your account',
  'profile.notifications': 'Notifications',
  'profile.name': 'Display name',
  'profile.namePh': 'The name you want to show',
  'profile.occupation': 'Trade or another trade',
  'profile.occupationPh': 'Any trade in the world',
  'profile.bio': 'About me',
  'profile.bioPh': 'Briefly describe your work',
  'profile.saveLocal': 'Save local card',
  'profile.moderation': 'Moderation and protection',
  'profile.moderationText': 'Every moment will have reporting and user blocking. In this demo reports stay local; before launch we will need a backend, human review, response times and a decision log.',
  'profile.reports': 'Local reports:',
  'profile.blocked': 'Blocked profiles:',
  'profile.unblock': 'Unblock all demo profiles',
  'profile.danger': 'Data and account',
  'profile.dangerText': 'This button deletes only the data saved on this device (local moments and settings). Your Mani nel Mondo cloud account is deleted above, with "Delete account": they are two separate things.',
  'profile.deleteLocal': 'Delete my local data',
  'profile.privacy': 'Privacy, draft',
  'profile.terms': 'Terms and community rules, draft',
  'profile.language': 'App language',
  'profile.languageNote': 'The app starts in your phone’s language; you can change it here. If a language is not translated yet, Italian remains.',
  'account.none': 'You do not have an account on this device yet. Create one to get your profile.',
  'account.cloud': 'Mani nel Mondo cloud account',
  'account.local': 'local account on this device',
  'account.saveProfile': 'Save account profile',
  'account.logout': 'Log out',
  'account.delete': 'Delete account',
  'account.saved': 'Account profile saved.',
  'account.loggedOut': 'You have logged out.',
  'notif.new': '{count} new',
  'notif.markAll': 'Mark all as read',
  'notif.empty': 'No notifications. When a colleague you follow goes live, you will find it here.',
  'report.title': 'Report content',
  'report.reason': 'Reason',
  'report.r1': 'Personal or company data',
  'report.r2': 'Person filmed without consent',
  'report.r3': 'Dangerous content',
  'report.r4': 'Offence or discrimination',
  'report.r5': 'Spam or scam',
  'report.r6': 'Other',
  'report.submit': 'Send local report'
};

const UI_STRINGS_ES = {
  'app.tagline': 'Todos los oficios · Todos los países',
  'app.connecting': 'Conectando…',
  'app.connectingLong': 'Conectando con Mani nel Mondo…',
  'app.retry': 'Reintentar conexión',
  'common.back': '← Atrás',
  'common.send': 'Enviar',
  'nav.moments': 'Momentos',
  'nav.live': 'Directos',
  'nav.people': 'Personas',
  'nav.create': 'Publicar',
  'nav.novita': 'Novedades',
  'nav.profile': 'Yo',
  'feed.title': 'Momentos del trabajo',
  'feed.intro': 'Vídeos cortos, emociones y jornadas reales. Con tu cuenta de Mani nel Mondo, tu contenido se sincroniza en la nube: no se queda solo en este teléfono.',
  'feed.showcase': 'Escaparate',
  'feed.showcaseSub': 'El mundo de Mani nel Mondo, con las funciones en órbita',
  'feed.stories': 'Historias',
  'feed.storiesSub': 'Fotos y vídeos breves: desaparecen a las 24 horas',
  'feed.search': 'Buscar en el feed',
  'feed.searchPh': 'Oficio, país, ciudad o emoción',
  'feed.loading': 'Cargando Mani nel Mondo…',
  'people.title': 'Personas y catálogos',
  'people.intro': 'Busca entre perfiles, oficios y países. Si tu trabajo no está, podrás escribirlo en «Otro oficio».',
  'people.search': 'Buscar personas, oficios o países',
  'people.searchPh': 'Ejemplo: gasolinero, Italia, marinero',
  'people.tabPeople': 'Personas',
  'people.tabOccupations': 'Oficios',
  'people.tabCountries': 'Países',
  'live.title': 'Directos',
  'live.intro': 'Sal en directo para tus compañeros: quienes te siguen reciben la notificación «compañero en directo». El directo es real: vídeo con el proveedor Agora, comentarios en tiempo real.',
  'live.formTitle': 'Título del directo',
  'live.formTitlePh': 'Ejemplo: Curso rápido de soldadura',
  'live.go': '🔴 Salir en directo',
  'live.none': 'No hay ningún directo en curso.',
  'live.followers': 'Tus seguidores en este dispositivo: {count}. Cuando sales en directo, reciben la notificación «compañero en directo».',
  'live.comments': 'Comentarios del directo',
  'live.noComments': 'Aún no hay comentarios.',
  'live.commentPh': 'Escribe un comentario al directo',
  'live.end': 'Terminar directo',
  'live.ended': 'Directo terminado.',
  'live.badge': '🔴 EN DIRECTO',
  'live.badgeSim': '🔴 EN DIRECTO (simulado)',
  'live.startedAt': 'empezó a las {time}',
  'live.captions': 'Subtítulos traducidos',
  'live.hostLang': 'El idioma en que hablas',
  'live.captionsHelp': 'El reconocimiento de voz de tu dispositivo transcribe lo que dices: los espectadores lo leen traducido a su idioma. Necesitas un dispositivo con reconocimiento de voz (p. ej. Chrome); si no lo tiene, te lo decimos.',
  'live.captionOn': '🎙 Activar subtítulos automáticos',
  'live.captionOff': '⏹ Desactivar subtítulos automáticos',
  'live.viewerLang': 'Subtítulos en tu idioma',
  'live.captionsWaiting': 'Subtítulos activos: esperando a que hable el presentador…',
  'login.title': 'Iniciar sesión',
  'login.intro': 'Inicia sesión con tu cuenta de Mani nel Mondo: perfil, momentos, historias y directos se sincronizan en la nube, la misma cuenta en cada dispositivo.',
  'form.email': 'Correo electrónico',
  'form.emailPh': 'nombre@ejemplo.es',
  'form.password': 'Contraseña',
  'login.submit': 'Iniciar sesión',
  'login.toRegister': '¿No tienes cuenta? Regístrate',
  'register.title': 'Crea tu cuenta',
  'register.intro': 'La contraseña la gestiona Firebase Authentication: nunca se guarda en texto claro y la cuenta está protegida en el servidor.',
  'form.name': 'Nombre y apellidos',
  'register.namePh': 'Ejemplo: Juan García',
  'form.occupation': 'Oficio',
  'register.occupationPh': 'Elige o escribe tu oficio',
  'form.country': 'País',
  'register.countryPh': 'Elige tu país',
  'register.passwordPh': 'Al menos 8 caracteres',
  'form.passwordConfirm': 'Repite la contraseña',
  'register.submit': 'Crear cuenta',
  'register.toLogin': '¿Ya tienes cuenta? Inicia sesión',
  'create.title': 'Publica un momento',
  'create.storyTitle': 'Crea una historia',
  'create.storyIntro': 'Foto o vídeo breve (máximo 120 segundos): visible 24 horas, luego desaparece.',
  'create.file': 'Foto o vídeo breve',
  'create.caption': 'Texto de la historia',
  'create.captionPh': 'Ejemplo: ¡Empieza el turno!',
  'create.publishStory': 'Publicar historia (24 horas)',
  'create.name': 'Tu nombre o apodo',
  'create.namePh': 'Ejemplo: Juan',
  'create.occupationPh': 'Elige o escribe cualquier oficio',
  'create.otherOccupation': 'Otro oficio, escrito por ti',
  'create.otherOccupationPh': 'Si no encuentras tu trabajo, escríbelo aquí',
  'create.countryPh': 'Busca entre 249 países y territorios',
  'create.city': 'Ciudad o zona',
  'create.cityPh': 'No pongas la dirección de tu casa',
  'create.scene': 'Escena',
  'create.emotion': 'Emoción',
  'create.momentTitle': 'Título',
  'create.momentTitlePh': 'Ejemplo: Último palé colocado',
  'create.story': 'Relato breve',
  'create.storyPh': '¿Qué pasó hoy en el trabajo?',
  'create.video': 'Vídeo del teléfono, solo vista previa local',
  'create.safety': 'Reglas de seguridad',
  'create.confirmRules': 'Confirmo que respetaré estas reglas.',
  'create.saveMoment': 'Guardar momento local',
  'scene.office': 'Oficina',
  'scene.warehouse': 'Almacén',
  'scene.workshop': 'Taller',
  'scene.factory': 'Fábrica',
  'scene.kitchen': 'Cocina',
  'scene.ship': 'Barco',
  'scene.street': 'Calle',
  'scene.taxi': 'Taxi',
  'scene.country': 'Campo',
  'scene.hospital': 'Hospital',
  'scene.gasstation': 'Gasolinera',
  'scene.uniform': 'Uniforme',
  'scene.lab': 'Laboratorio',
  'scene.shop': 'Tienda',
  'scene.school': 'Escuela',
  'scene.other': 'Otro lugar de trabajo',
  'emotion.pride': 'Orgullo',
  'emotion.joy': 'Alegría',
  'emotion.calm': 'Calma',
  'emotion.effort': 'Esfuerzo',
  'emotion.team': 'Equipo',
  'emotion.courage': 'Valor',
  'emotion.care': 'Cuidado',
  'emotion.freedom': 'Libertad',
  'emotion.roots': 'Raíces',
  'novita.title': 'Novedades — las 30 funciones extra',
  'novita.intro': 'Mani nel Mondo no es solo vídeos y directos: aquí están los servicios de los oficios. Toca una función para abrirla; lo que publicas se sincroniza en la nube para todos los miembros.',
  'novita.loading': 'Cargando las novedades…',
  'novita.open': '▼ abrir',
  'novita.close': '▲ cerrar',
  'novita.g1': 'Oficios cerca de ti',
  'novita.g2': 'Comunidad y confianza',
  'novita.g3': 'Ayuda y crecimiento',
  'novita.g4': 'Vida en la obra',
  'novita.g5': 'Precios, recuerdos y viajes',
  'novita.f.mappa': 'Encuentra un oficio cerca de ti',
  'novita.f.prima-dopo': 'Antes y Después',
  'novita.f.mercatino': 'Mercadillo de herramientas',
  'novita.f.bacheca': 'Tablón de trabajo',
  'novita.f.lavoratore-mese': 'Trabajador del mes',
  'novita.f.trucco': 'El truco del oficio',
  'novita.f.chiedi': 'Pregunta a un oficio',
  'novita.f.badge': 'Insignia «Oficio verificado»',
  'novita.f.gruppi': 'Grupos por oficio y ciudad',
  'novita.f.traduzione': 'Traducción automática de publicaciones',
  'novita.f.recensioni': 'Reseñas de trabajadores',
  'novita.f.scambio-turni': 'Cambio de Turnos',
  'novita.f.sos': 'SOS Oficio',
  'novita.f.cv': 'El CV del Trabajador',
  'novita.f.sfida-nazioni': 'Desafío entre Naciones',
  'novita.f.radio': 'Radio Turno',
  'novita.f.passaparola': 'Boca a boca',
  'novita.f.impara': 'Aprende un Oficio',
  'novita.f.turno-notte': 'Turno de Noche',
  'novita.f.maestro': 'Maestro y Aprendiz',
  'novita.f.traduttore-cantiere': 'Traductor de Obra',
  'novita.f.padre-figlio': 'De Padre a Hijo',
  'novita.f.fiera': 'Feria de los Oficios',
  'novita.f.pausa': 'La Pausa',
  'novita.f.listino': 'La Lista de Precios Honesta',
  'novita.f.foto-turno': 'La Foto del Turno',
  'novita.f.trova-collega': 'Encuentra a un Compañero',
  'novita.f.muro-anni': 'El Muro de los Años',
  'novita.f.meteo': 'Alerta Meteorológica para Trabajadores',
  'novita.f.viaggia': 'Viaja y Trabaja',
  'tr.from': 'De',
  'tr.to': 'A',
  'tr.swap': '⇄ Intercambiar idiomas',
  'tr.text': 'Texto',
  'tr.textPh': 'Escribe aquí el texto a traducir',
  'tr.translate': 'Traducir',
  'tr.dictate': '🎤 Dicta el texto',
  'tr.speak': '🔊 Dilo en voz alta',
  'tr.working': 'Traduciendo…',
  'tr.note': 'Traducción gratuita en {count} idiomas, en ambos sentidos. Si una pareja no está disponible en los servicios gratuitos, te lo decimos aquí: ninguna traducción falsa.',
  'tr.voiceMissing': 'Este dispositivo no tiene una voz para {lang}: haz que lean el texto traducido de arriba.',
  'profile.title': 'Yo y seguridad',
  'profile.account': 'Tu cuenta',
  'profile.notifications': 'Notificaciones',
  'profile.name': 'Nombre visible',
  'profile.namePh': 'El nombre que quieres mostrar',
  'profile.occupation': 'Oficio u otro oficio',
  'profile.occupationPh': 'Cualquier oficio del mundo',
  'profile.bio': 'Presentación',
  'profile.bioPh': 'Cuenta brevemente tu trabajo',
  'profile.saveLocal': 'Guardar ficha local',
  'profile.moderation': 'Moderación y protección',
  'profile.moderationText': 'Cada momento tendrá denuncia y bloqueo de usuarios. En esta demo las denuncias se quedan en local; antes del lanzamiento harán falta backend, revisión humana, tiempos de respuesta y registro de decisiones.',
  'profile.reports': 'Denuncias locales:',
  'profile.blocked': 'Perfiles bloqueados:',
  'profile.unblock': 'Desbloquear todos los perfiles demo',
  'profile.danger': 'Datos y cuenta',
  'profile.dangerText': 'Este botón borra solo los datos guardados en este dispositivo (momentos y ajustes locales). La cuenta en la nube de Mani nel Mondo se borra arriba, con «Borrar cuenta»: son dos cosas distintas.',
  'profile.deleteLocal': 'Borrar mis datos locales',
  'profile.privacy': 'Privacidad, borrador',
  'profile.terms': 'Términos y reglas de la comunidad, borrador',
  'profile.language': 'Idioma de la app',
  'profile.languageNote': 'La app arranca en el idioma de tu teléfono; aquí puedes cambiarlo. Si un idioma aún no está traducido, se queda el italiano.',
  'account.none': 'Aún no tienes una cuenta en este dispositivo. Créala para tener tu perfil.',
  'account.cloud': 'cuenta en la nube de Mani nel Mondo',
  'account.local': 'cuenta local en este dispositivo',
  'account.saveProfile': 'Guardar perfil de la cuenta',
  'account.logout': 'Cerrar sesión',
  'account.delete': 'Borrar cuenta',
  'account.saved': 'Perfil de la cuenta guardado.',
  'account.loggedOut': 'Has cerrado sesión.',
  'notif.new': '{count} nuevas',
  'notif.markAll': 'Marcar todas como leídas',
  'notif.empty': 'Ninguna notificación. Cuando un compañero al que sigues salga en directo, lo encontrarás aquí.',
  'report.title': 'Denunciar contenido',
  'report.reason': 'Motivo',
  'report.r1': 'Datos personales o de empresa',
  'report.r2': 'Persona grabada sin consentimiento',
  'report.r3': 'Contenido peligroso',
  'report.r4': 'Ofensas o discriminación',
  'report.r5': 'Spam o estafa',
  'report.r6': 'Otro',
  'report.submit': 'Enviar denuncia local'
};

const UI_STRINGS_FR = {
  'app.tagline': 'Tous les métiers · Tous les pays',
  'app.connecting': 'Connexion…',
  'app.connectingLong': 'Connexion à Mani nel Mondo…',
  'app.retry': 'Réessayer la connexion',
  'common.back': '← Retour',
  'common.send': 'Envoyer',
  'nav.moments': 'Moments',
  'nav.live': 'Directs',
  'nav.people': 'Personnes',
  'nav.create': 'Publier',
  'nav.novita': 'Nouveautés',
  'nav.profile': 'Moi',
  'feed.title': 'Moments de travail',
  'feed.intro': 'Petites vidéos, émotions et journées vraies. Avec votre compte Mani nel Mondo, vos contenus sont synchronisés dans le cloud : ils ne restent pas que sur ce téléphone.',
  'feed.showcase': 'Vitrine',
  'feed.showcaseSub': 'Le monde de Mani nel Mondo, avec ses fonctions en orbite',
  'feed.stories': 'Stories',
  'feed.storiesSub': 'Photos et vidéos courtes : elles disparaissent après 24 heures',
  'feed.search': 'Rechercher dans le fil',
  'feed.searchPh': 'Métier, pays, ville ou émotion',
  'feed.loading': 'Chargement de Mani nel Mondo…',
  'people.title': 'Personnes et catalogues',
  'people.intro': 'Cherchez parmi les profils, les métiers et les pays. Si votre travail n’y est pas, vous pourrez l’écrire dans « Autre métier ».',
  'people.search': 'Rechercher des personnes, métiers ou pays',
  'people.searchPh': 'Exemple : pompiste, Italie, marin',
  'people.tabPeople': 'Personnes',
  'people.tabOccupations': 'Métiers',
  'people.tabCountries': 'Pays',
  'live.title': 'Directs',
  'live.intro': 'Passez en direct pour vos collègues : ceux qui vous suivent reçoivent la notification « collègue en direct ». Le direct est réel : vidéo avec le fournisseur Agora, commentaires en temps réel.',
  'live.formTitle': 'Titre du direct',
  'live.formTitlePh': 'Exemple : Cours rapide de soudure',
  'live.go': '🔴 Passer en direct',
  'live.none': 'Aucun direct en cours.',
  'live.followers': 'Vos abonnés sur cet appareil : {count}. Quand vous passez en direct, ils reçoivent la notification « collègue en direct ».',
  'live.comments': 'Commentaires du direct',
  'live.noComments': 'Pas encore de commentaires.',
  'live.commentPh': 'Écrivez un commentaire au direct',
  'live.end': 'Terminer le direct',
  'live.ended': 'Direct terminé.',
  'live.badge': '🔴 EN DIRECT',
  'live.badgeSim': '🔴 EN DIRECT (simulé)',
  'live.startedAt': 'commencé à {time}',
  'live.captions': 'Sous-titres traduits',
  'live.hostLang': 'La langue que vous parlez',
  'live.captionsHelp': 'La reconnaissance vocale de votre appareil transcrit ce que vous dites : les spectateurs le lisent traduit dans leur langue. Il faut un appareil avec reconnaissance vocale (p. ex. Chrome) ; si elle manque, nous vous le dirons.',
  'live.captionOn': '🎙 Activer les sous-titres automatiques',
  'live.captionOff': '⏹ Désactiver les sous-titres automatiques',
  'live.viewerLang': 'Sous-titres dans votre langue',
  'live.captionsWaiting': 'Sous-titres actifs : en attente que l’animateur parle…',
  'login.title': 'Se connecter',
  'login.intro': 'Connectez-vous avec votre compte Mani nel Mondo : profil, moments, stories et directs sont synchronisés dans le cloud, le même compte sur chaque appareil.',
  'form.email': 'E-mail',
  'form.emailPh': 'nom@exemple.fr',
  'form.password': 'Mot de passe',
  'login.submit': 'Se connecter',
  'login.toRegister': 'Pas encore de compte ? Inscrivez-vous',
  'register.title': 'Créez votre compte',
  'register.intro': 'Le mot de passe est géré par Firebase Authentication : il n’est jamais stocké en clair et le compte est protégé côté serveur.',
  'form.name': 'Nom et prénom',
  'register.namePh': 'Exemple : Jean Dupont',
  'form.occupation': 'Métier',
  'register.occupationPh': 'Choisissez ou écrivez votre métier',
  'form.country': 'Pays',
  'register.countryPh': 'Choisissez votre pays',
  'register.passwordPh': 'Au moins 8 caractères',
  'form.passwordConfirm': 'Répétez le mot de passe',
  'register.submit': 'Créer le compte',
  'register.toLogin': 'Vous avez déjà un compte ? Connectez-vous',
  'create.title': 'Publier un moment',
  'create.storyTitle': 'Créer une story',
  'create.storyIntro': 'Photo ou vidéo courte (120 secondes max) : visible 24 heures, puis elle disparaît.',
  'create.file': 'Photo ou vidéo courte',
  'create.caption': 'Texte de la story',
  'create.captionPh': 'Exemple : On commence le service !',
  'create.publishStory': 'Publier la story (24 heures)',
  'create.name': 'Votre nom ou surnom',
  'create.namePh': 'Exemple : Jean',
  'create.occupationPh': 'Choisissez ou écrivez n’importe quel métier',
  'create.otherOccupation': 'Autre métier, écrit par vous',
  'create.otherOccupationPh': 'Si vous ne trouvez pas votre travail, écrivez-le ici',
  'create.countryPh': 'Cherchez parmi 249 pays et territoires',
  'create.city': 'Ville ou zone',
  'create.cityPh': 'N’indiquez pas l’adresse de votre domicile',
  'create.scene': 'Scène',
  'create.emotion': 'Émotion',
  'create.momentTitle': 'Titre',
  'create.momentTitlePh': 'Exemple : Dernière palette rangée',
  'create.story': 'Récit bref',
  'create.storyPh': 'Que s’est-il passé au travail aujourd’hui ?',
  'create.video': 'Vidéo du téléphone, aperçu local seulement',
  'create.safety': 'Règles de sécurité',
  'create.confirmRules': 'Je confirme que je respecterai ces règles.',
  'create.saveMoment': 'Enregistrer le moment local',
  'scene.office': 'Bureau',
  'scene.warehouse': 'Entrepôt',
  'scene.workshop': 'Atelier',
  'scene.factory': 'Usine',
  'scene.kitchen': 'Cuisine',
  'scene.ship': 'Navire',
  'scene.street': 'Rue',
  'scene.taxi': 'Taxi',
  'scene.country': 'Campagne',
  'scene.hospital': 'Hôpital',
  'scene.gasstation': 'Station-service',
  'scene.uniform': 'Uniforme',
  'scene.lab': 'Laboratoire',
  'scene.shop': 'Magasin',
  'scene.school': 'École',
  'scene.other': 'Autre lieu de travail',
  'emotion.pride': 'Fierté',
  'emotion.joy': 'Joie',
  'emotion.calm': 'Calme',
  'emotion.effort': 'Effort',
  'emotion.team': 'Équipe',
  'emotion.courage': 'Courage',
  'emotion.care': 'Soin',
  'emotion.freedom': 'Liberté',
  'emotion.roots': 'Racines',
  'novita.title': 'Nouveautés — les 30 fonctions en plus',
  'novita.intro': 'Mani nel Mondo, ce n’est pas que des vidéos et des directs : voici les services des métiers. Touchez une fonction pour l’ouvrir ; ce que vous publiez est synchronisé dans le cloud pour tous les membres.',
  'novita.loading': 'Chargement des nouveautés…',
  'novita.open': '▼ ouvrir',
  'novita.close': '▲ fermer',
  'novita.g1': 'Métiers autour de vous',
  'novita.g2': 'Communauté et confiance',
  'novita.g3': 'Aide et progression',
  'novita.g4': 'Vie de chantier',
  'novita.g5': 'Prix, souvenirs et voyages',
  'novita.f.mappa': 'Trouver un métier près de chez vous',
  'novita.f.prima-dopo': 'Avant et Après',
  'novita.f.mercatino': 'Petit marché des outils',
  'novita.f.bacheca': 'Tableau des offres de travail',
  'novita.f.lavoratore-mese': 'Travailleur du mois',
  'novita.f.trucco': 'L’astuce du métier',
  'novita.f.chiedi': 'Demander à un métier',
  'novita.f.badge': 'Badge « Métier vérifié »',
  'novita.f.gruppi': 'Groupes par métier et ville',
  'novita.f.traduzione': 'Traduction automatique des publications',
  'novita.f.recensioni': 'Avis des travailleurs',
  'novita.f.scambio-turni': 'Échange de Services',
  'novita.f.sos': 'SOS Métier',
  'novita.f.cv': 'Le CV du Travailleur',
  'novita.f.sfida-nazioni': 'Défi entre Nations',
  'novita.f.radio': 'Radio Service',
  'novita.f.passaparola': 'Bouche à oreille',
  'novita.f.impara': 'Apprendre un Métier',
  'novita.f.turno-notte': 'Service de Nuit',
  'novita.f.maestro': 'Maître et Apprenti',
  'novita.f.traduttore-cantiere': 'Traducteur de Chantier',
  'novita.f.padre-figlio': 'De Père en Fils',
  'novita.f.fiera': 'Foire des Métiers',
  'novita.f.pausa': 'La Pause',
  'novita.f.listino': 'La Liste de Prix Honnête',
  'novita.f.foto-turno': 'La Photo du Service',
  'novita.f.trova-collega': 'Retrouver un Collègue',
  'novita.f.muro-anni': 'Le Mur des Années',
  'novita.f.meteo': 'Alerte Météo Travailleurs',
  'novita.f.viaggia': 'Voyager et Travailler',
  'tr.from': 'De',
  'tr.to': 'Vers',
  'tr.swap': '⇄ Inverser les langues',
  'tr.text': 'Texte',
  'tr.textPh': 'Écrivez ici le texte à traduire',
  'tr.translate': 'Traduire',
  'tr.dictate': '🎤 Dicter le texte',
  'tr.speak': '🔊 Le dire à voix haute',
  'tr.working': 'Traduction en cours…',
  'tr.note': 'Traduction gratuite en {count} langues, dans les deux sens. Si une paire n’est pas disponible dans les services gratuits, nous vous le disons ici : aucune traduction inventée.',
  'tr.voiceMissing': 'Cet appareil n’a pas de voix pour {lang} : faites lire le texte traduit ci-dessus.',
  'profile.title': 'Moi et sécurité',
  'profile.account': 'Votre compte',
  'profile.notifications': 'Notifications',
  'profile.name': 'Nom affiché',
  'profile.namePh': 'Le nom que vous voulez montrer',
  'profile.occupation': 'Métier ou autre métier',
  'profile.occupationPh': 'N’importe quel métier du monde',
  'profile.bio': 'Présentation',
  'profile.bioPh': 'Racontez brièvement votre travail',
  'profile.saveLocal': 'Enregistrer la fiche locale',
  'profile.moderation': 'Modération et protection',
  'profile.moderationText': 'Chaque moment aura signalement et blocage d’utilisateurs. Dans cette démo, les signalements restent locaux ; avant le lancement, il faudra un backend, une révision humaine, des délais de réponse et un registre des décisions.',
  'profile.reports': 'Signalements locaux :',
  'profile.blocked': 'Profils bloqués :',
  'profile.unblock': 'Débloquer tous les profils démo',
  'profile.danger': 'Données et compte',
  'profile.dangerText': 'Ce bouton efface seulement les données enregistrées sur cet appareil (moments et réglages locaux). Le compte cloud Mani nel Mondo se supprime ci-dessus, avec « Supprimer le compte » : ce sont deux choses différentes.',
  'profile.deleteLocal': 'Effacer mes données locales',
  'profile.privacy': 'Confidentialité, brouillon',
  'profile.terms': 'Conditions et règles de la communauté, brouillon',
  'profile.language': 'Langue de l’application',
  'profile.languageNote': 'L’application démarre dans la langue de votre téléphone ; vous pouvez la changer ici. Si une langue n’est pas encore traduite, l’italien reste.',
  'account.none': 'Vous n’avez pas encore de compte sur cet appareil. Créez-en un pour avoir votre profil.',
  'account.cloud': 'compte cloud Mani nel Mondo',
  'account.local': 'compte local sur cet appareil',
  'account.saveProfile': 'Enregistrer le profil du compte',
  'account.logout': 'Se déconnecter',
  'account.delete': 'Supprimer le compte',
  'account.saved': 'Profil du compte enregistré.',
  'account.loggedOut': 'Vous vous êtes déconnecté.',
  'notif.new': '{count} nouvelles',
  'notif.markAll': 'Tout marquer comme lu',
  'notif.empty': 'Aucune notification. Quand un collègue que vous suivez passera en direct, vous le trouverez ici.',
  'report.title': 'Signaler un contenu',
  'report.reason': 'Motif',
  'report.r1': 'Données personnelles ou d’entreprise',
  'report.r2': 'Personne filmée sans consentement',
  'report.r3': 'Contenu dangereux',
  'report.r4': 'Offenses ou discrimination',
  'report.r5': 'Spam ou arnaque',
  'report.r6': 'Autre',
  'report.submit': 'Envoyer le signalement local'
};

const UI_STRINGS_DE = {
  'app.tagline': 'Alle Berufe · Alle Länder',
  'app.connecting': 'Verbinden…',
  'app.connectingLong': 'Verbindung zu Mani nel Mondo wird aufgebaut…',
  'app.retry': 'Verbindung erneut versuchen',
  'common.back': '← Zurück',
  'common.send': 'Senden',
  'nav.moments': 'Momente',
  'nav.live': 'Live',
  'nav.people': 'Personen',
  'nav.create': 'Posten',
  'nav.novita': 'Neuheiten',
  'nav.profile': 'Ich',
  'feed.title': 'Momente aus der Arbeit',
  'feed.intro': 'Kurze Videos, Emotionen und echte Arbeitstage. Mit deinem Mani-nel-Mondo-Konto werden deine Inhalte in der Cloud synchronisiert: Sie bleiben nicht nur auf diesem Telefon.',
  'feed.showcase': 'Vitrine',
  'feed.showcaseSub': 'Die Welt von Mani nel Mondo, mit den Funktionen im Orbit',
  'feed.stories': 'Stories',
  'feed.storiesSub': 'Kurze Fotos und Videos: Sie verschwinden nach 24 Stunden',
  'feed.search': 'Im Feed suchen',
  'feed.searchPh': 'Beruf, Land, Stadt oder Emotion',
  'feed.loading': 'Mani nel Mondo wird geladen…',
  'people.title': 'Personen und Kataloge',
  'people.intro': 'Suche zwischen Profilen, Berufen und Ländern. Wenn deine Arbeit nicht dabei ist, kannst du sie unter „Anderer Beruf“ eintragen.',
  'people.search': 'Personen, Berufe oder Länder suchen',
  'people.searchPh': 'Beispiel: Tankwart, Italien, Seemann',
  'people.tabPeople': 'Personen',
  'people.tabOccupations': 'Berufe',
  'people.tabCountries': 'Länder',
  'live.title': 'Livestreams',
  'live.intro': 'Geh für deine Kollegen live: Wer dir folgt, bekommt die Benachrichtigung „Kollege live“. Der Stream ist echt: Video mit dem Streaming-Anbieter Agora, Kommentare in Echtzeit.',
  'live.formTitle': 'Titel des Livestreams',
  'live.formTitlePh': 'Beispiel: Schnellkurs Schweißen',
  'live.go': '🔴 Live gehen',
  'live.none': 'Gerade kein Livestream.',
  'live.followers': 'Deine Follower auf diesem Gerät: {count}. Wenn du live gehst, bekommen sie die Benachrichtigung „Kollege live“.',
  'live.comments': 'Kommentare zum Livestream',
  'live.noComments': 'Noch keine Kommentare.',
  'live.commentPh': 'Schreibe einen Kommentar zum Livestream',
  'live.end': 'Stream beenden',
  'live.ended': 'Stream beendet.',
  'live.badge': '🔴 LIVE',
  'live.badgeSim': '🔴 LIVE (simuliert)',
  'live.startedAt': 'gestartet um {time}',
  'live.captions': 'Übersetzte Untertitel',
  'live.hostLang': 'Die Sprache, in der du sprichst',
  'live.captionsHelp': 'Die Spracherkennung deines Geräts schreibt mit, was du sagst: Die Zuschauer lesen es in ihre Sprache übersetzt. Dazu braucht es ein Gerät mit Spracherkennung (z. B. Chrome); fehlt sie, sagen wir es dir.',
  'live.captionOn': '🎙 Automatische Untertitel einschalten',
  'live.captionOff': '⏹ Automatische Untertitel ausschalten',
  'live.viewerLang': 'Untertitel in deiner Sprache',
  'live.captionsWaiting': 'Untertitel an: warte, bis der Moderator spricht…',
  'login.title': 'Anmelden',
  'login.intro': 'Melde dich mit deinem Mani-nel-Mondo-Konto an: Profil, Momente, Stories und Livestreams werden in der Cloud synchronisiert, dasselbe Konto auf jedem Gerät.',
  'form.email': 'E-Mail',
  'form.emailPh': 'name@beispiel.de',
  'form.password': 'Passwort',
  'login.submit': 'Anmelden',
  'login.toRegister': 'Noch kein Konto? Registrieren',
  'register.title': 'Erstelle dein Konto',
  'register.intro': 'Das Passwort wird von Firebase Authentication verwaltet: Es wird nie im Klartext gespeichert, und das Konto ist serverseitig geschützt.',
  'form.name': 'Vor- und Nachname',
  'register.namePh': 'Beispiel: Max Mustermann',
  'form.occupation': 'Beruf',
  'register.occupationPh': 'Wähle oder schreibe deinen Beruf',
  'form.country': 'Land',
  'register.countryPh': 'Wähle dein Land',
  'register.passwordPh': 'Mindestens 8 Zeichen',
  'form.passwordConfirm': 'Passwort wiederholen',
  'register.submit': 'Konto erstellen',
  'register.toLogin': 'Hast du schon ein Konto? Anmelden',
  'create.title': 'Einen Moment posten',
  'create.storyTitle': 'Eine Story erstellen',
  'create.storyIntro': 'Kurzes Foto oder Video (max. 120 Sekunden): 24 Stunden sichtbar, dann verschwindet es.',
  'create.file': 'Kurzes Foto oder Video',
  'create.caption': 'Text der Story',
  'create.captionPh': 'Beispiel: Die Schicht beginnt!',
  'create.publishStory': 'Story veröffentlichen (24 Stunden)',
  'create.name': 'Dein Name oder Spitzname',
  'create.namePh': 'Beispiel: Max',
  'create.occupationPh': 'Wähle oder schreibe einen beliebigen Beruf',
  'create.otherOccupation': 'Anderer Beruf, von dir geschrieben',
  'create.otherOccupationPh': 'Wenn du deine Arbeit nicht findest, schreibe sie hier',
  'create.countryPh': 'Suche unter 249 Ländern und Gebieten',
  'create.city': 'Stadt oder Gegend',
  'create.cityPh': 'Nicht die Privatadresse eintragen',
  'create.scene': 'Szene',
  'create.emotion': 'Emotion',
  'create.momentTitle': 'Titel',
  'create.momentTitlePh': 'Beispiel: Letzte Palette einsortiert',
  'create.story': 'Kurze Erzählung',
  'create.storyPh': 'Was ist heute bei der Arbeit passiert?',
  'create.video': 'Video vom Telefon, nur lokale Vorschau',
  'create.safety': 'Sicherheitsregeln',
  'create.confirmRules': 'Ich bestätige, dass ich diese Regeln einhalte.',
  'create.saveMoment': 'Lokalen Moment speichern',
  'scene.office': 'Büro',
  'scene.warehouse': 'Lager',
  'scene.workshop': 'Werkstatt',
  'scene.factory': 'Fabrik',
  'scene.kitchen': 'Küche',
  'scene.ship': 'Schiff',
  'scene.street': 'Straße',
  'scene.taxi': 'Taxi',
  'scene.country': 'Land / Feld',
  'scene.hospital': 'Krankenhaus',
  'scene.gasstation': 'Tankstelle',
  'scene.uniform': 'Uniform',
  'scene.lab': 'Labor',
  'scene.shop': 'Geschäft',
  'scene.school': 'Schule',
  'scene.other': 'Anderer Arbeitsplatz',
  'emotion.pride': 'Stolz',
  'emotion.joy': 'Freude',
  'emotion.calm': 'Ruhe',
  'emotion.effort': 'Anstrengung',
  'emotion.team': 'Team',
  'emotion.courage': 'Mut',
  'emotion.care': 'Fürsorge',
  'emotion.freedom': 'Freiheit',
  'emotion.roots': 'Wurzeln',
  'novita.title': 'Neuheiten — die 30 Zusatzfunktionen',
  'novita.intro': 'Mani nel Mondo ist nicht nur Video und Live: Hier sind die Dienste der Berufe. Tippe auf eine Funktion, um sie zu öffnen; was du postest, wird für alle Mitglieder in der Cloud synchronisiert.',
  'novita.loading': 'Neuheiten werden geladen…',
  'novita.open': '▼ öffnen',
  'novita.close': '▲ schließen',
  'novita.g1': 'Berufe in deiner Nähe',
  'novita.g2': 'Community und Vertrauen',
  'novita.g3': 'Hilfe und Wachstum',
  'novita.g4': 'Leben auf der Baustelle',
  'novita.g5': 'Preise, Erinnerungen und Reisen',
  'novita.f.mappa': 'Finde einen Beruf in deiner Nähe',
  'novita.f.prima-dopo': 'Vorher und Nachher',
  'novita.f.mercatino': 'Werkzeug-Marktplatz',
  'novita.f.bacheca': 'Jobbörse',
  'novita.f.lavoratore-mese': 'Arbeiter des Monats',
  'novita.f.trucco': 'Der Berufstrick',
  'novita.f.chiedi': 'Frag einen Beruf',
  'novita.f.badge': 'Abzeichen „Geprüfter Beruf“',
  'novita.f.gruppi': 'Gruppen nach Beruf und Stadt',
  'novita.f.traduzione': 'Automatische Übersetzung der Beiträge',
  'novita.f.recensioni': 'Bewertungen der Arbeiter',
  'novita.f.scambio-turni': 'Schichttausch',
  'novita.f.sos': 'Berufs-SOS',
  'novita.f.cv': 'Der Lebenslauf des Arbeiters',
  'novita.f.sfida-nazioni': 'Nationen-Challenge',
  'novita.f.radio': 'Schicht-Radio',
  'novita.f.passaparola': 'Mundpropaganda',
  'novita.f.impara': 'Lerne einen Beruf',
  'novita.f.turno-notte': 'Nachtschicht',
  'novita.f.maestro': 'Meister und Lehrling',
  'novita.f.traduttore-cantiere': 'Baustellen-Übersetzer',
  'novita.f.padre-figlio': 'Vom Vater zum Sohn',
  'novita.f.fiera': 'Berufsmesse',
  'novita.f.pausa': 'Die Pause',
  'novita.f.listino': 'Die ehrliche Preisliste',
  'novita.f.foto-turno': 'Das Schichtfoto',
  'novita.f.trova-collega': 'Finde einen Kollegen',
  'novita.f.muro-anni': 'Die Wand der Jahre',
  'novita.f.meteo': 'Wetteralarm für Arbeiter',
  'novita.f.viaggia': 'Reisen und Arbeiten',
  'tr.from': 'Von',
  'tr.to': 'Nach',
  'tr.swap': '⇄ Sprachen tauschen',
  'tr.text': 'Text',
  'tr.textPh': 'Schreibe hier den zu übersetzenden Text',
  'tr.translate': 'Übersetzen',
  'tr.dictate': '🎤 Text diktieren',
  'tr.speak': '🔊 Laut vorlesen',
  'tr.working': 'Übersetze…',
  'tr.note': 'Kostenlose Übersetzung in {count} Sprachen, in beide Richtungen. Ist ein Paar bei den kostenlosen Diensten nicht verfügbar, sagen wir es hier: keine erfundenen Übersetzungen.',
  'tr.voiceMissing': 'Dieses Gerät hat keine Stimme für {lang}: Lass den übersetzten Text oben vorlesen.',
  'profile.title': 'Ich und Sicherheit',
  'profile.account': 'Dein Konto',
  'profile.notifications': 'Benachrichtigungen',
  'profile.name': 'Anzeigename',
  'profile.namePh': 'Der Name, den du zeigen willst',
  'profile.occupation': 'Beruf oder anderer Beruf',
  'profile.occupationPh': 'Jeder Beruf der Welt',
  'profile.bio': 'Vorstellung',
  'profile.bioPh': 'Beschreibe kurz deine Arbeit',
  'profile.saveLocal': 'Lokale Karte speichern',
  'profile.moderation': 'Moderation und Schutz',
  'profile.moderationText': 'Jeder Moment bekommt Meldung und Nutzerblockierung. In dieser Demo bleiben Meldungen lokal; vor dem Start braucht es Backend, menschliche Prüfung, Antwortzeiten und ein Entscheidungsprotokoll.',
  'profile.reports': 'Lokale Meldungen:',
  'profile.blocked': 'Blockierte Profile:',
  'profile.unblock': 'Alle Demo-Profile entsperren',
  'profile.danger': 'Daten und Konto',
  'profile.dangerText': 'Dieser Knopf löscht nur die auf diesem Gerät gespeicherten Daten (lokale Momente und Einstellungen). Das Mani-nel-Mondo-Cloud-Konto wird oben mit „Konto löschen“ gelöscht: Das sind zwei getrennte Dinge.',
  'profile.deleteLocal': 'Meine lokalen Daten löschen',
  'profile.privacy': 'Datenschutz, Entwurf',
  'profile.terms': 'Nutzungsbedingungen und Community-Regeln, Entwurf',
  'profile.language': 'App-Sprache',
  'profile.languageNote': 'Die App startet in der Sprache deines Telefons; hier kannst du sie ändern. Ist eine Sprache noch nicht übersetzt, bleibt Italienisch.',
  'account.none': 'Du hast auf diesem Gerät noch kein Konto. Erstelle eins für dein Profil.',
  'account.cloud': 'Mani-nel-Mondo-Cloud-Konto',
  'account.local': 'lokales Konto auf diesem Gerät',
  'account.saveProfile': 'Kontoprofil speichern',
  'account.logout': 'Abmelden',
  'account.delete': 'Konto löschen',
  'account.saved': 'Kontoprofil gespeichert.',
  'account.loggedOut': 'Du hast dich abgemeldet.',
  'notif.new': '{count} neu',
  'notif.markAll': 'Alle als gelesen markieren',
  'notif.empty': 'Keine Benachrichtigungen. Wenn ein Kollege, dem du folgst, live geht, findest du es hier.',
  'report.title': 'Inhalt melden',
  'report.reason': 'Grund',
  'report.r1': 'Persönliche oder Firmendaten',
  'report.r2': 'Person ohne Zustimmung gefilmt',
  'report.r3': 'Gefährlicher Inhalt',
  'report.r4': 'Beleidigung oder Diskriminierung',
  'report.r5': 'Spam oder Betrug',
  'report.r6': 'Sonstiges',
  'report.submit': 'Lokale Meldung senden'
};

const UI_STRINGS_PT = {
  'app.tagline': 'Todos os ofícios · Todos os países',
  'app.connecting': 'A ligar…',
  'app.connectingLong': 'A ligar ao Mani nel Mondo…',
  'app.retry': 'Tentar ligar de novo',
  'common.back': '← Voltar',
  'common.send': 'Enviar',
  'nav.moments': 'Momentos',
  'nav.live': 'Diretos',
  'nav.people': 'Pessoas',
  'nav.create': 'Publicar',
  'nav.novita': 'Novidades',
  'nav.profile': 'Eu',
  'feed.title': 'Momentos do trabalho',
  'feed.intro': 'Vídeos curtos, emoções e dias verdadeiros. Com a tua conta Mani nel Mondo, o teu conteúdo é sincronizado na nuvem: não fica só neste telemóvel.',
  'feed.showcase': 'Montra',
  'feed.showcaseSub': 'O mundo do Mani nel Mondo, com as funções em órbita',
  'feed.stories': 'Histórias',
  'feed.storiesSub': 'Fotos e vídeos breves: desaparecem após 24 horas',
  'feed.search': 'Pesquisar no feed',
  'feed.searchPh': 'Ofício, país, cidade ou emoção',
  'feed.loading': 'A carregar o Mani nel Mondo…',
  'people.title': 'Pessoas e catálogos',
  'people.intro': 'Pesquisa entre perfis, ofícios e países. Se o teu trabalho não estiver, podes escrevê-lo em «Outro ofício».',
  'people.search': 'Pesquisar pessoas, ofícios ou países',
  'people.searchPh': 'Exemplo: frentista, Itália, marinheiro',
  'people.tabPeople': 'Pessoas',
  'people.tabOccupations': 'Ofícios',
  'people.tabCountries': 'Países',
  'live.title': 'Diretos',
  'live.intro': 'Entra em direto para os teus colegas: quem te segue recebe a notificação «colega em direto». O direto é real: vídeo com o fornecedor Agora, comentários em tempo real.',
  'live.formTitle': 'Título do direto',
  'live.formTitlePh': 'Exemplo: Curso rápido de soldadura',
  'live.go': '🔴 Entrar em direto',
  'live.none': 'Nenhum direto em curso.',
  'live.followers': 'Os teus seguidores neste dispositivo: {count}. Quando entras em direto, recebem a notificação «colega em direto».',
  'live.comments': 'Comentários do direto',
  'live.noComments': 'Ainda sem comentários.',
  'live.commentPh': 'Escreve um comentário ao direto',
  'live.end': 'Terminar direto',
  'live.ended': 'Direto terminado.',
  'live.badge': '🔴 EM DIRETO',
  'live.badgeSim': '🔴 EM DIRETO (simulado)',
  'live.startedAt': 'começou às {time}',
  'live.captions': 'Legendas traduzidas',
  'live.hostLang': 'A língua em que falas',
  'live.captionsHelp': 'O reconhecimento de voz do teu dispositivo transcreve o que dizes: os espectadores leem traduzido na língua deles. É preciso um dispositivo com reconhecimento de voz (p. ex. Chrome); se faltar, dizemos-te.',
  'live.captionOn': '🎙 Ligar legendas automáticas',
  'live.captionOff': '⏹ Desligar legendas automáticas',
  'live.viewerLang': 'Legendas na tua língua',
  'live.captionsWaiting': 'Legendas ativas: à espera que o apresentador fale…',
  'login.title': 'Entrar',
  'login.intro': 'Entra com a tua conta Mani nel Mondo: perfil, momentos, histórias e diretos são sincronizados na nuvem, a mesma conta em cada dispositivo.',
  'form.email': 'Email',
  'form.emailPh': 'nome@exemplo.pt',
  'form.password': 'Palavra-passe',
  'login.submit': 'Entrar',
  'login.toRegister': 'Não tens conta? Regista-te',
  'register.title': 'Cria a tua conta',
  'register.intro': 'A palavra-passe é gerida pelo Firebase Authentication: nunca é guardada em texto simples e a conta está protegida no servidor.',
  'form.name': 'Nome e apelido',
  'register.namePh': 'Exemplo: João Silva',
  'form.occupation': 'Ofício',
  'register.occupationPh': 'Escolhe ou escreve o teu ofício',
  'form.country': 'País',
  'register.countryPh': 'Escolhe o teu país',
  'register.passwordPh': 'Pelo menos 8 caracteres',
  'form.passwordConfirm': 'Repete a palavra-passe',
  'register.submit': 'Criar conta',
  'register.toLogin': 'Já tens conta? Entra',
  'create.title': 'Publica um momento',
  'create.storyTitle': 'Cria uma história',
  'create.storyIntro': 'Foto ou vídeo breve (máximo 120 segundos): visível por 24 horas, depois desaparece.',
  'create.file': 'Foto ou vídeo breve',
  'create.caption': 'Texto da história',
  'create.captionPh': 'Exemplo: Começa o turno!',
  'create.publishStory': 'Publicar história (24 horas)',
  'create.name': 'O teu nome ou alcunha',
  'create.namePh': 'Exemplo: João',
  'create.occupationPh': 'Escolhe ou escreve qualquer ofício',
  'create.otherOccupation': 'Outro ofício, escrito por ti',
  'create.otherOccupationPh': 'Se não encontrares o teu trabalho, escreve-o aqui',
  'create.countryPh': 'Pesquisa entre 249 países e territórios',
  'create.city': 'Cidade ou zona',
  'create.cityPh': 'Não coloques o endereço de casa',
  'create.scene': 'Cena',
  'create.emotion': 'Emoção',
  'create.momentTitle': 'Título',
  'create.momentTitlePh': 'Exemplo: Última palete arrumada',
  'create.story': 'Relato breve',
  'create.storyPh': 'O que aconteceu hoje no trabalho?',
  'create.video': 'Vídeo do telemóvel, só pré-visualização local',
  'create.safety': 'Regras de segurança',
  'create.confirmRules': 'Confirmo que vou respeitar estas regras.',
  'create.saveMoment': 'Guardar momento local',
  'scene.office': 'Escritório',
  'scene.warehouse': 'Armazém',
  'scene.workshop': 'Oficina',
  'scene.factory': 'Fábrica',
  'scene.kitchen': 'Cozinha',
  'scene.ship': 'Navio',
  'scene.street': 'Rua',
  'scene.taxi': 'Táxi',
  'scene.country': 'Campo',
  'scene.hospital': 'Hospital',
  'scene.gasstation': 'Posto de combustível',
  'scene.uniform': 'Uniforme',
  'scene.lab': 'Laboratório',
  'scene.shop': 'Loja',
  'scene.school': 'Escola',
  'scene.other': 'Outro local de trabalho',
  'emotion.pride': 'Orgulho',
  'emotion.joy': 'Alegria',
  'emotion.calm': 'Calma',
  'emotion.effort': 'Esforço',
  'emotion.team': 'Equipa',
  'emotion.courage': 'Coragem',
  'emotion.care': 'Cuidado',
  'emotion.freedom': 'Liberdade',
  'emotion.roots': 'Raízes',
  'novita.title': 'Novidades — as 30 funções extra',
  'novita.intro': 'O Mani nel Mondo não é só vídeos e diretos: aqui estão os serviços dos ofícios. Toca numa função para a abrir; o que publicas é sincronizado na nuvem para todos os membros.',
  'novita.loading': 'A carregar as novidades…',
  'novita.open': '▼ abrir',
  'novita.close': '▲ fechar',
  'novita.g1': 'Ofícios à tua volta',
  'novita.g2': 'Comunidade e confiança',
  'novita.g3': 'Ajuda e crescimento',
  'novita.g4': 'Vida no estaleiro',
  'novita.g5': 'Preços, memórias e viagens',
  'novita.f.mappa': 'Encontra um ofício perto de ti',
  'novita.f.prima-dopo': 'Antes e Depois',
  'novita.f.mercatino': 'Mercadinho das ferramentas',
  'novita.f.bacheca': 'Quadro de trabalho',
  'novita.f.lavoratore-mese': 'Trabalhador do mês',
  'novita.f.trucco': 'O truque do ofício',
  'novita.f.chiedi': 'Pergunta a um ofício',
  'novita.f.badge': 'Distintivo «Ofício verificado»',
  'novita.f.gruppi': 'Grupos por ofício e cidade',
  'novita.f.traduzione': 'Tradução automática das publicações',
  'novita.f.recensioni': 'Avaliações dos trabalhadores',
  'novita.f.scambio-turni': 'Troca de Turnos',
  'novita.f.sos': 'SOS Ofício',
  'novita.f.cv': 'O CV do Trabalhador',
  'novita.f.sfida-nazioni': 'Desafio entre Nações',
  'novita.f.radio': 'Rádio Turno',
  'novita.f.passaparola': 'Passa-palavra',
  'novita.f.impara': 'Aprende um Ofício',
  'novita.f.turno-notte': 'Turno da Noite',
  'novita.f.maestro': 'Mestre e Aprendiz',
  'novita.f.traduttore-cantiere': 'Tradutor de Estaleiro',
  'novita.f.padre-figlio': 'De Pai para Filho',
  'novita.f.fiera': 'Feira dos Ofícios',
  'novita.f.pausa': 'A Pausa',
  'novita.f.listino': 'A Lista de Preços Honesta',
  'novita.f.foto-turno': 'A Foto do Turno',
  'novita.f.trova-collega': 'Encontra um Colega',
  'novita.f.muro-anni': 'O Muro dos Anos',
  'novita.f.meteo': 'Alerta Meteorológico para Trabalhadores',
  'novita.f.viaggia': 'Viaja e Trabalha',
  'tr.from': 'De',
  'tr.to': 'Para',
  'tr.swap': '⇄ Trocar os idiomas',
  'tr.text': 'Texto',
  'tr.textPh': 'Escreve aqui o texto a traduzir',
  'tr.translate': 'Traduzir',
  'tr.dictate': '🎤 Dita o texto',
  'tr.speak': '🔊 Diz em voz alta',
  'tr.working': 'A traduzir…',
  'tr.note': 'Tradução gratuita em {count} idiomas, nos dois sentidos. Se um par não estiver disponível nos serviços gratuitos, dizemos-te aqui: nenhuma tradução inventada.',
  'tr.voiceMissing': 'Este dispositivo não tem voz para {lang}: manda ler o texto traduzido acima.',
  'profile.title': 'Eu e segurança',
  'profile.account': 'A tua conta',
  'profile.notifications': 'Notificações',
  'profile.name': 'Nome visível',
  'profile.namePh': 'O nome que queres mostrar',
  'profile.occupation': 'Ofício ou outro ofício',
  'profile.occupationPh': 'Qualquer ofício do mundo',
  'profile.bio': 'Apresentação',
  'profile.bioPh': 'Conta brevemente o teu trabalho',
  'profile.saveLocal': 'Guardar ficha local',
  'profile.moderation': 'Moderação e proteção',
  'profile.moderationText': 'Cada momento terá denúncia e bloqueio de utilizadores. Nesta demo as denúncias ficam locais; antes do lançamento serão precisos backend, revisão humana, tempos de resposta e registo de decisões.',
  'profile.reports': 'Denúncias locais:',
  'profile.blocked': 'Perfis bloqueados:',
  'profile.unblock': 'Desbloquear todos os perfis demo',
  'profile.danger': 'Dados e conta',
  'profile.dangerText': 'Este botão apaga só os dados guardados neste dispositivo (momentos e definições locais). A conta na nuvem Mani nel Mondo apaga-se acima, com «Apagar conta»: são duas coisas separadas.',
  'profile.deleteLocal': 'Apagar os meus dados locais',
  'profile.privacy': 'Privacidade, rascunho',
  'profile.terms': 'Termos e regras da comunidade, rascunho',
  'profile.language': 'Idioma da app',
  'profile.languageNote': 'A app arranca no idioma do teu telemóvel; aqui podes mudá-lo. Se um idioma ainda não estiver traduzido, fica o italiano.',
  'account.none': 'Ainda não tens conta neste dispositivo. Cria uma para teres o teu perfil.',
  'account.cloud': 'conta na nuvem Mani nel Mondo',
  'account.local': 'conta local neste dispositivo',
  'account.saveProfile': 'Guardar perfil da conta',
  'account.logout': 'Sair da conta',
  'account.delete': 'Apagar conta',
  'account.saved': 'Perfil da conta guardado.',
  'account.loggedOut': 'Saíste da conta.',
  'notif.new': '{count} novas',
  'notif.markAll': 'Marcar todas como lidas',
  'notif.empty': 'Nenhuma notificação. Quando um colega que segues entrar em direto, encontras aqui.',
  'report.title': 'Denunciar conteúdo',
  'report.reason': 'Motivo',
  'report.r1': 'Dados pessoais ou da empresa',
  'report.r2': 'Pessoa filmada sem consentimento',
  'report.r3': 'Conteúdo perigoso',
  'report.r4': 'Ofensas ou discriminação',
  'report.r5': 'Spam ou burla',
  'report.r6': 'Outro',
  'report.submit': 'Enviar denúncia local'
};

const UI_STRINGS_JA = {
  'app.tagline': 'すべての職業 · すべての国',
  'app.connecting': '接続中…',
  'app.connectingLong': 'Mani nel Mondo に接続中…',
  'app.retry': '再接続する',
  'common.back': '← 戻る',
  'common.send': '送信',
  'nav.moments': 'モーメント',
  'nav.live': 'ライブ',
  'nav.people': '人々',
  'nav.create': '投稿',
  'nav.novita': '新機能',
  'nav.profile': '自分',
  'feed.title': '仕事のモーメント',
  'feed.intro': '短い動画、感情、本当の仕事の日々。Mani nel Mondo のアカウントで、コンテンツはクラウドに同期されます。この端末だけに残りません。',
  'feed.showcase': 'ショーケース',
  'feed.showcaseSub': 'Mani nel Mondo の世界、機能が軌道を回ります',
  'feed.stories': 'ストーリー',
  'feed.storiesSub': '短い写真と動画：24時間で消えます',
  'feed.search': 'フィードを検索',
  'feed.searchPh': '職業、国、都市、感情',
  'feed.loading': 'Mani nel Mondo を読み込み中…',
  'people.title': '人々とカタログ',
  'people.intro': 'プロフィール、職業、国を検索できます。あなたの仕事がなければ「その他の職業」に書けます。',
  'people.search': '人々、職業、国を検索',
  'people.searchPh': '例：ガソリンスタンド店員、イタリア、船員',
  'people.tabPeople': '人々',
  'people.tabOccupations': '職業',
  'people.tabCountries': '国',
  'live.title': 'ライブ配信',
  'live.intro': '同僚のためにライブ配信しましょう。フォロワーには「同僚がライブ中」の通知が届きます。配信は本物です：Agora の動画配信、リアルタイムのコメント。',
  'live.formTitle': 'ライブのタイトル',
  'live.formTitlePh': '例：溶接の速習コース',
  'live.go': '🔴 ライブを開始',
  'live.none': '現在ライブ配信はありません。',
  'live.followers': 'この端末でのあなたのフォロワー：{count}人。ライブを開始すると「同僚がライブ中」の通知が届きます。',
  'live.comments': 'ライブのコメント',
  'live.noComments': 'まだコメントはありません。',
  'live.commentPh': 'ライブにコメントを書く',
  'live.end': '配信を終了',
  'live.ended': '配信が終了しました。',
  'live.badge': '🔴 ライブ中',
  'live.badgeSim': '🔴 ライブ中（模擬）',
  'live.startedAt': '{time} 開始',
  'live.captions': '翻訳字幕',
  'live.hostLang': 'あなたが話す言語',
  'live.captionsHelp': '端末の音声認識があなたの話を書き起こし、視聴者は自分の言語に翻訳して読みます。音声認識のある端末（例：Chrome）が必要です。なければお知らせします。',
  'live.captionOn': '🎙 自動字幕をオンにする',
  'live.captionOff': '⏹ 自動字幕をオフにする',
  'live.viewerLang': 'あなたの言語の字幕',
  'live.captionsWaiting': '字幕オン：配信者が話すのを待っています…',
  'login.title': 'ログイン',
  'login.intro': 'Mani nel Mondo のアカウントでログイン：プロフィール、モーメント、ストーリー、ライブはクラウドに同期され、どの端末でも同じアカウントです。',
  'form.email': 'メール',
  'form.emailPh': 'name@example.jp',
  'form.password': 'パスワード',
  'login.submit': 'ログイン',
  'login.toRegister': 'アカウントがありませんか？登録する',
  'register.title': 'アカウントを作成',
  'register.intro': 'パスワードは Firebase Authentication が管理します。平文で保存されることはなく、アカウントはサーバー側で保護されます。',
  'form.name': '氏名',
  'register.namePh': '例：山田太郎',
  'form.occupation': '職業',
  'register.occupationPh': '職業を選ぶか入力してください',
  'form.country': '国',
  'register.countryPh': '国を選んでください',
  'register.passwordPh': '8文字以上',
  'form.passwordConfirm': 'パスワードを再入力',
  'register.submit': 'アカウントを作成',
  'register.toLogin': 'すでにアカウントがありますか？ログイン',
  'create.title': 'モーメントを投稿',
  'create.storyTitle': 'ストーリーを作成',
  'create.storyIntro': '短い写真か動画（最大120秒）：24時間表示され、その後消えます。',
  'create.file': '短い写真か動画',
  'create.caption': 'ストーリーのテキスト',
  'create.captionPh': '例：シフト開始！',
  'create.publishStory': 'ストーリーを公開（24時間）',
  'create.name': '名前またはニックネーム',
  'create.namePh': '例：太郎',
  'create.occupationPh': '職業を選ぶか入力してください',
  'create.otherOccupation': 'その他の職業（自分で記入）',
  'create.otherOccupationPh': '仕事が見つからなければここに書いてください',
  'create.countryPh': '249の国と地域から検索',
  'create.city': '都市または地域',
  'create.cityPh': '自宅の住所は入れないでください',
  'create.scene': 'シーン',
  'create.emotion': '感情',
  'create.momentTitle': 'タイトル',
  'create.momentTitlePh': '例：最後のパレットを片付けた',
  'create.story': '短いエピソード',
  'create.storyPh': '今日、仕事で何がありましたか？',
  'create.video': '端末の動画、ローカルプレビューのみ',
  'create.safety': '安全ルール',
  'create.confirmRules': 'これらのルールを守ることを確認します。',
  'create.saveMoment': 'ローカルにモーメントを保存',
  'scene.office': 'オフィス',
  'scene.warehouse': '倉庫',
  'scene.workshop': '工房',
  'scene.factory': '工場',
  'scene.kitchen': 'キッチン',
  'scene.ship': '船',
  'scene.street': '道路',
  'scene.taxi': 'タクシー',
  'scene.country': '田舎',
  'scene.hospital': '病院',
  'scene.gasstation': 'ガソリンスタンド',
  'scene.uniform': '制服',
  'scene.lab': '実験室',
  'scene.shop': '店',
  'scene.school': '学校',
  'scene.other': 'その他の職場',
  'emotion.pride': '誇り',
  'emotion.joy': '喜び',
  'emotion.calm': '穏やかさ',
  'emotion.effort': '努力',
  'emotion.team': 'チームワーク',
  'emotion.courage': '勇気',
  'emotion.care': '思いやり',
  'emotion.freedom': '自由',
  'emotion.roots': 'ルーツ',
  'novita.title': '新機能 — 30の追加機能',
  'novita.intro': 'Mani nel Mondo は動画とライブだけではありません。ここに職業のサービスがあります。機能をタップして開いてください。投稿した内容はすべての会員向けにクラウドに同期されます。',
  'novita.loading': '新機能を読み込み中…',
  'novita.open': '▼ 開く',
  'novita.close': '▲ 閉じる',
  'novita.g1': 'あなたの周りの職業',
  'novita.g2': 'コミュニティと信頼',
  'novita.g3': '助け合いと成長',
  'novita.g4': '現場の生活',
  'novita.g5': '価格、思い出、旅',
  'novita.f.mappa': '近くの職業を探す',
  'novita.f.prima-dopo': 'ビフォー・アフター',
  'novita.f.mercatino': '工具マーケット',
  'novita.f.bacheca': '求人掲示板',
  'novita.f.lavoratore-mese': '今月の働き手',
  'novita.f.trucco': '職業のコツ',
  'novita.f.chiedi': '職業に聞く',
  'novita.f.badge': '「認定職業」バッジ',
  'novita.f.gruppi': '職業と都市のグループ',
  'novita.f.traduzione': '投稿の自動翻訳',
  'novita.f.recensioni': '働き手のレビュー',
  'novita.f.scambio-turni': 'シフト交換',
  'novita.f.sos': '職業SOS',
  'novita.f.cv': '働き手の履歴書',
  'novita.f.sfida-nazioni': '国家対抗チャレンジ',
  'novita.f.radio': 'シフト・ラジオ',
  'novita.f.passaparola': '口コミ',
  'novita.f.impara': '職業を学ぶ',
  'novita.f.turno-notte': '夜勤',
  'novita.f.maestro': '師匠と弟子',
  'novita.f.traduttore-cantiere': '現場翻訳',
  'novita.f.padre-figlio': '父から子へ',
  'novita.f.fiera': '職業フェア',
  'novita.f.pausa': '休憩',
  'novita.f.listino': '正直な価格表',
  'novita.f.foto-turno': 'シフトの写真',
  'novita.f.trova-collega': '同僚を探す',
  'novita.f.muro-anni': '年月の壁',
  'novita.f.meteo': '働き手の天気警報',
  'novita.f.viaggia': '旅と仕事',
  'tr.from': '翻訳元',
  'tr.to': '翻訳先',
  'tr.swap': '⇄ 言語を入れ替える',
  'tr.text': 'テキスト',
  'tr.textPh': '翻訳するテキストをここに入力',
  'tr.translate': '翻訳する',
  'tr.dictate': '🎤 テキストを音声入力',
  'tr.speak': '🔊 音声で読み上げる',
  'tr.working': '翻訳中…',
  'tr.note': '{count}言語の無料翻訳、双方向対応。無料サービスで対応できない組み合わせはここでお知らせします。偽の翻訳はしません。',
  'tr.voiceMissing': 'この端末には{lang}の音声がありません。上の翻訳テキストを読み上げてもらってください。',
  'profile.title': '自分と安全',
  'profile.account': 'あなたのアカウント',
  'profile.notifications': '通知',
  'profile.name': '表示名',
  'profile.namePh': '表示したい名前',
  'profile.occupation': '職業またはその他の職業',
  'profile.occupationPh': '世界のどんな職業でも',
  'profile.bio': '自己紹介',
  'profile.bioPh': '仕事を短く紹介してください',
  'profile.saveLocal': 'ローカルカードを保存',
  'profile.moderation': 'モデレーションと保護',
  'profile.moderationText': 'すべてのモーメントに通報とユーザーブロックが付きます。このデモでは通報はローカルに残ります。公開前にバックエンド、人のレビュー、応答時間、判断の記録が必要です。',
  'profile.reports': 'ローカルの通報：',
  'profile.blocked': 'ブロック中のプロフィール：',
  'profile.unblock': 'デモプロフィールのブロックをすべて解除',
  'profile.danger': 'データとアカウント',
  'profile.dangerText': 'このボタンはこの端末に保存されたデータ（ローカルのモーメントと設定）だけを消します。Mani nel Mondo のクラウドアカウントは上の「アカウントを削除」で消します。別のものです。',
  'profile.deleteLocal': 'ローカルデータを削除',
  'profile.privacy': 'プライバシー（草案）',
  'profile.terms': '利用規約とコミュニティ規則（草案）',
  'profile.language': 'アプリの言語',
  'profile.languageNote': 'アプリは端末の言語で始まります。ここで変更できます。まだ翻訳されていない言語はイタリア語のままです。',
  'account.none': 'この端末にはまだアカウントがありません。作成してプロフィールを持ちましょう。',
  'account.cloud': 'Mani nel Mondo クラウドアカウント',
  'account.local': 'この端末のローカルアカウント',
  'account.saveProfile': 'アカウントのプロフィールを保存',
  'account.logout': 'ログアウト',
  'account.delete': 'アカウントを削除',
  'account.saved': 'アカウントのプロフィールを保存しました。',
  'account.loggedOut': 'ログアウトしました。',
  'notif.new': '新着 {count} 件',
  'notif.markAll': 'すべて既読にする',
  'notif.empty': '通知はありません。フォロー中の同僚がライブを始めると、ここに表示されます。',
  'report.title': 'コンテンツを通報',
  'report.reason': '理由',
  'report.r1': '個人情報または企業情報',
  'report.r2': '同意なく撮影された人',
  'report.r3': '危険なコンテンツ',
  'report.r4': '侮辱または差別',
  'report.r5': 'スパムまたは詐欺',
  'report.r6': 'その他',
  'report.submit': 'ローカル通報を送信'
};

const UI_STRINGS_ZH = {
  'app.tagline': '所有职业 · 所有国家',
  'app.connecting': '连接中…',
  'app.connectingLong': '正在连接 Mani nel Mondo…',
  'app.retry': '重新连接',
  'common.back': '← 返回',
  'common.send': '发送',
  'nav.moments': '时刻',
  'nav.live': '直播',
  'nav.people': '人们',
  'nav.create': '发布',
  'nav.novita': '新功能',
  'nav.profile': '我',
  'feed.title': '工作时刻',
  'feed.intro': '短视频、情感和真实的工作日。使用你的 Mani nel Mondo 账户，内容会同步到云端，不会只留在这部手机上。',
  'feed.showcase': '展示窗',
  'feed.showcaseSub': 'Mani nel Mondo 的世界，功能在轨道上运行',
  'feed.stories': '快拍',
  'feed.storiesSub': '短照片和视频：24 小时后消失',
  'feed.search': '搜索动态',
  'feed.searchPh': '职业、国家、城市或情感',
  'feed.loading': '正在加载 Mani nel Mondo…',
  'people.title': '人们与目录',
  'people.intro': '在个人资料、职业和国家中搜索。如果你的工作不在列表中，可以在“其他职业”中填写。',
  'people.search': '搜索人物、职业或国家',
  'people.searchPh': '例如：加油站员工、意大利、水手',
  'people.tabPeople': '人们',
  'people.tabOccupations': '职业',
  'people.tabCountries': '国家',
  'live.title': '直播',
  'live.intro': '为你的同事开直播：关注你的人会收到“同事在直播”的通知。直播是真实的：使用 Agora 视频服务，评论实时更新。',
  'live.formTitle': '直播标题',
  'live.formTitlePh': '例如：焊接速成课',
  'live.go': '🔴 开始直播',
  'live.none': '目前没有直播。',
  'live.followers': '你在这台设备上的关注者：{count}。当你开直播时，他们会收到“同事在直播”的通知。',
  'live.comments': '直播评论',
  'live.noComments': '还没有评论。',
  'live.commentPh': '给直播写评论',
  'live.end': '结束直播',
  'live.ended': '直播已结束。',
  'live.badge': '🔴 直播中',
  'live.badgeSim': '🔴 直播中（模拟）',
  'live.startedAt': '开始于 {time}',
  'live.captions': '翻译字幕',
  'live.hostLang': '你说话的语言',
  'live.captionsHelp': '设备的语音识别会把你说的话转成文字，观众会以自己的语言阅读翻译。需要有语音识别的设备（例如 Chrome）；如果没有，我们会告诉你。',
  'live.captionOn': '🎙 打开自动字幕',
  'live.captionOff': '⏹ 关闭自动字幕',
  'live.viewerLang': '你的语言的字幕',
  'live.captionsWaiting': '字幕已开启：等待主播说话…',
  'login.title': '登录',
  'login.intro': '使用你的 Mani nel Mondo 账户登录：个人资料、时刻、快拍和直播都会同步到云端，每台设备使用同一账户。',
  'form.email': '电子邮箱',
  'form.emailPh': 'name@example.cn',
  'form.password': '密码',
  'login.submit': '登录',
  'login.toRegister': '还没有账户？注册',
  'register.title': '创建你的账户',
  'register.intro': '密码由 Firebase Authentication 管理：绝不以明文保存，账户在服务器端受到保护。',
  'form.name': '姓名',
  'register.namePh': '例如：王小明',
  'form.occupation': '职业',
  'register.occupationPh': '选择或填写你的职业',
  'form.country': '国家',
  'register.countryPh': '选择你的国家',
  'register.passwordPh': '至少 8 个字符',
  'form.passwordConfirm': '再次输入密码',
  'register.submit': '创建账户',
  'register.toLogin': '已有账户？登录',
  'create.title': '发布一个时刻',
  'create.storyTitle': '创建快拍',
  'create.storyIntro': '短照片或视频（最长 120 秒）：显示 24 小时，然后消失。',
  'create.file': '短照片或视频',
  'create.caption': '快拍文字',
  'create.captionPh': '例如：开始上班！',
  'create.publishStory': '发布快拍（24 小时）',
  'create.name': '你的名字或昵称',
  'create.namePh': '例如：小明',
  'create.occupationPh': '选择或填写任何职业',
  'create.otherOccupation': '其他职业（自己填写）',
  'create.otherOccupationPh': '如果找不到你的工作，在这里填写',
  'create.countryPh': '在 249 个国家和地区中搜索',
  'create.city': '城市或地区',
  'create.cityPh': '不要填写家庭住址',
  'create.scene': '场景',
  'create.emotion': '情感',
  'create.momentTitle': '标题',
  'create.momentTitlePh': '例如：最后一托盘整理完毕',
  'create.story': '简短故事',
  'create.storyPh': '今天工作时发生了什么？',
  'create.video': '手机视频，仅本地预览',
  'create.safety': '安全规则',
  'create.confirmRules': '我确认遵守这些规则。',
  'create.saveMoment': '保存本地时刻',
  'scene.office': '办公室',
  'scene.warehouse': '仓库',
  'scene.workshop': '车间',
  'scene.factory': '工厂',
  'scene.kitchen': '厨房',
  'scene.ship': '船',
  'scene.street': '街道',
  'scene.taxi': '出租车',
  'scene.country': '乡村',
  'scene.hospital': '医院',
  'scene.gasstation': '加油站',
  'scene.uniform': '制服',
  'scene.lab': '实验室',
  'scene.shop': '商店',
  'scene.school': '学校',
  'scene.other': '其他工作场所',
  'emotion.pride': '自豪',
  'emotion.joy': '喜悦',
  'emotion.calm': '平静',
  'emotion.effort': '辛劳',
  'emotion.team': '团队',
  'emotion.courage': '勇气',
  'emotion.care': '关怀',
  'emotion.freedom': '自由',
  'emotion.roots': '根',
  'novita.title': '新功能 — 30 项额外功能',
  'novita.intro': 'Mani nel Mondo 不只是视频和直播：这里有职业服务。点按一项功能即可打开；你发布的内容会同步到云端，供所有成员查看。',
  'novita.loading': '正在加载新功能…',
  'novita.open': '▼ 打开',
  'novita.close': '▲ 关闭',
  'novita.g1': '你身边的职业',
  'novita.g2': '社区与信任',
  'novita.g3': '互助与成长',
  'novita.g4': '工地生活',
  'novita.g5': '价格、回忆与旅行',
  'novita.f.mappa': '查找附近的职业',
  'novita.f.prima-dopo': '前后对比',
  'novita.f.mercatino': '工具集市',
  'novita.f.bacheca': '招聘栏',
  'novita.f.lavoratore-mese': '本月劳动者',
  'novita.f.trucco': '职业小窍门',
  'novita.f.chiedi': '向职业提问',
  'novita.f.badge': '“认证职业”徽章',
  'novita.f.gruppi': '按职业和城市分组',
  'novita.f.traduzione': '帖子自动翻译',
  'novita.f.recensioni': '劳动者评价',
  'novita.f.scambio-turni': '换班',
  'novita.f.sos': '职业 SOS',
  'novita.f.cv': '劳动者简历',
  'novita.f.sfida-nazioni': '国家挑战赛',
  'novita.f.radio': '班次电台',
  'novita.f.passaparola': '口口相传',
  'novita.f.impara': '学习一门职业',
  'novita.f.turno-notte': '夜班',
  'novita.f.maestro': '师傅与徒弟',
  'novita.f.traduttore-cantiere': '工地翻译',
  'novita.f.padre-figlio': '父传子',
  'novita.f.fiera': '职业博览会',
  'novita.f.pausa': '休息时间',
  'novita.f.listino': '诚实价目表',
  'novita.f.foto-turno': '班次照片',
  'novita.f.trova-collega': '寻找同事',
  'novita.f.muro-anni': '岁月之墙',
  'novita.f.meteo': '劳动者天气警报',
  'novita.f.viaggia': '旅行与工作',
  'tr.from': '从',
  'tr.to': '到',
  'tr.swap': '⇄ 交换语言',
  'tr.text': '文本',
  'tr.textPh': '在这里输入要翻译的文本',
  'tr.translate': '翻译',
  'tr.dictate': '🎤 口述文本',
  'tr.speak': '🔊 朗读出来',
  'tr.working': '翻译中…',
  'tr.note': '支持 {count} 种语言的免费翻译，双向可用。如果某个组合在免费服务中不可用，我们会在这里告诉你：绝不造假翻译。',
  'tr.voiceMissing': '此设备没有 {lang} 的语音：请让人朗读上面的译文。',
  'profile.title': '我与安全',
  'profile.account': '你的账户',
  'profile.notifications': '通知',
  'profile.name': '显示名称',
  'profile.namePh': '你想显示的名称',
  'profile.occupation': '职业或其他职业',
  'profile.occupationPh': '世界上任何职业',
  'profile.bio': '个人介绍',
  'profile.bioPh': '简要介绍你的工作',
  'profile.saveLocal': '保存本地卡片',
  'profile.moderation': '审核与保护',
  'profile.moderationText': '每个时刻都将有举报和拉黑功能。在此演示中举报保留在本地；上线前需要后端、人工审核、响应时间和决定记录。',
  'profile.reports': '本地举报：',
  'profile.blocked': '已拉黑的资料：',
  'profile.unblock': '解除所有演示资料的拉黑',
  'profile.danger': '数据与账户',
  'profile.dangerText': '此按钮只删除保存在这台设备上的数据（本地时刻和设置）。Mani nel Mondo 云账户在上方用“删除账户”删除：这是两件不同的事。',
  'profile.deleteLocal': '删除我的本地数据',
  'profile.privacy': '隐私（草案）',
  'profile.terms': '条款与社区规则（草案）',
  'profile.language': '应用语言',
  'profile.languageNote': '应用以你手机的语言启动；你可以在这里更改。如果某种语言尚未翻译，将保留意大利语。',
  'account.none': '你在这台设备上还没有账户。创建一个，拥有你的个人资料。',
  'account.cloud': 'Mani nel Mondo 云账户',
  'account.local': '这台设备上的本地账户',
  'account.saveProfile': '保存账户资料',
  'account.logout': '退出账户',
  'account.delete': '删除账户',
  'account.saved': '账户资料已保存。',
  'account.loggedOut': '你已退出账户。',
  'notif.new': '{count} 条新通知',
  'notif.markAll': '全部标为已读',
  'notif.empty': '没有通知。当你关注的同事开直播时，你会在这里看到。',
  'report.title': '举报内容',
  'report.reason': '原因',
  'report.r1': '个人或公司数据',
  'report.r2': '未经同意拍摄的人',
  'report.r3': '危险内容',
  'report.r4': '侮辱或歧视',
  'report.r5': '垃圾信息或诈骗',
  'report.r6': '其他',
  'report.submit': '发送本地举报'
};

const UI_STRINGS_AR = {
  'app.tagline': 'كل المهن · كل البلدان',
  'app.connecting': 'جارٍ الاتصال…',
  'app.connectingLong': 'جارٍ الاتصال بـ Mani nel Mondo…',
  'app.retry': 'إعادة محاولة الاتصال',
  'common.back': '← رجوع',
  'common.send': 'إرسال',
  'nav.moments': 'لحظات',
  'nav.live': 'البث المباشر',
  'nav.people': 'الأشخاص',
  'nav.create': 'نشر',
  'nav.novita': 'الجديد',
  'nav.profile': 'أنا',
  'feed.title': 'لحظات من العمل',
  'feed.intro': 'مقاطع قصيرة ومشاعر وأيام عمل حقيقية. مع حسابك في Mani nel Mondo تتم مزامنة محتواك في السحابة: لا يبقى في هذا الهاتف فقط.',
  'feed.showcase': 'الواجهة',
  'feed.showcaseSub': 'عالم Mani nel Mondo، والوظائف تدور حوله',
  'feed.stories': 'القصص',
  'feed.storiesSub': 'صور ومقاطع قصيرة: تختفي بعد 24 ساعة',
  'feed.search': 'ابحث في الخلاصة',
  'feed.searchPh': 'مهنة أو بلد أو مدينة أو شعور',
  'feed.loading': 'جارٍ تحميل Mani nel Mondo…',
  'people.title': 'الأشخاص والفهارس',
  'people.intro': 'ابحث بين الملفات والمهن والبلدان. إذا لم تجد عملك، يمكنك كتابته في «مهنة أخرى».',
  'people.search': 'ابحث عن أشخاص أو مهن أو بلدان',
  'people.searchPh': 'مثال: عامل محطة وقود، إيطاليا، بحار',
  'people.tabPeople': 'الأشخاص',
  'people.tabOccupations': 'المهن',
  'people.tabCountries': 'البلدان',
  'live.title': 'البث المباشر',
  'live.intro': 'ابدأ بثًا مباشرًا لزملائك: من يتابعك يصله إشعار «زميل في بث مباشر». البث حقيقي: فيديو عبر مزود Agora وتعليقات في الوقت الفعلي.',
  'live.formTitle': 'عنوان البث',
  'live.formTitlePh': 'مثال: دورة سريعة في اللحام',
  'live.go': '🔴 ابدأ البث المباشر',
  'live.none': 'لا يوجد بث مباشر الآن.',
  'live.followers': 'متابعوك على هذا الجهاز: {count}. عندما تبدأ البث يصلهم إشعار «زميل في بث مباشر».',
  'live.comments': 'تعليقات البث',
  'live.noComments': 'لا تعليقات بعد.',
  'live.commentPh': 'اكتب تعليقًا على البث',
  'live.end': 'إنهاء البث',
  'live.ended': 'انتهى البث.',
  'live.badge': '🔴 بث مباشر',
  'live.badgeSim': '🔴 بث مباشر (محاكاة)',
  'live.startedAt': 'بدأ في {time}',
  'live.captions': 'الترجمة المرئية المترجمة',
  'live.hostLang': 'اللغة التي تتحدث بها',
  'live.captionsHelp': 'تعرّف الصوت في جهازك يحوّل كلامك إلى نص: المشاهدون يقرؤونه مترجمًا إلى لغتهم. يلزم جهاز فيه تعرّف صوت (مثل Chrome)؛ وإذا لم يوجد سنخبرك.',
  'live.captionOn': '🎙 تشغيل الترجمة التلقائية',
  'live.captionOff': '⏹ إيقاف الترجمة التلقائية',
  'live.viewerLang': 'الترجمة بلغتك',
  'live.captionsWaiting': 'الترجمة مفعّلة: في انتظار أن يتحدث المقدم…',
  'login.title': 'تسجيل الدخول',
  'login.intro': 'سجّل الدخول بحسابك في Mani nel Mondo: تتم مزامنة الملف واللحظات والقصص والبث في السحابة، وهو الحساب نفسه على كل جهاز.',
  'form.email': 'البريد الإلكتروني',
  'form.emailPh': 'name@example.com',
  'form.password': 'كلمة المرور',
  'login.submit': 'تسجيل الدخول',
  'login.toRegister': 'ليس لديك حساب؟ سجّل',
  'register.title': 'أنشئ حسابك',
  'register.intro': 'كلمة المرور يديرها Firebase Authentication: لا تُحفظ أبدًا بنص واضح والحساب محمي من جهة الخادم.',
  'form.name': 'الاسم الكامل',
  'register.namePh': 'مثال: محمد علي',
  'form.occupation': 'المهنة',
  'register.occupationPh': 'اختر مهنتك أو اكتبها',
  'form.country': 'البلد',
  'register.countryPh': 'اختر بلدك',
  'register.passwordPh': '8 أحرف على الأقل',
  'form.passwordConfirm': 'كرّر كلمة المرور',
  'register.submit': 'إنشاء الحساب',
  'register.toLogin': 'لديك حساب بالفعل؟ سجّل الدخول',
  'create.title': 'انشر لحظة',
  'create.storyTitle': 'أنشئ قصة',
  'create.storyIntro': 'صورة أو مقطع قصير (120 ثانية كحد أقصى): يظهر 24 ساعة ثم يختفي.',
  'create.file': 'صورة أو مقطع قصير',
  'create.caption': 'نص القصة',
  'create.captionPh': 'مثال: تبدأ الوردية!',
  'create.publishStory': 'نشر القصة (24 ساعة)',
  'create.name': 'اسمك أو لقبك',
  'create.namePh': 'مثال: محمد',
  'create.occupationPh': 'اختر أي مهنة أو اكتبها',
  'create.otherOccupation': 'مهنة أخرى، تكتبها أنت',
  'create.otherOccupationPh': 'إذا لم تجد عملك، اكتبه هنا',
  'create.countryPh': 'ابحث بين 249 بلدًا وإقليمًا',
  'create.city': 'المدينة أو المنطقة',
  'create.cityPh': 'لا تكتب عنوان منزلك',
  'create.scene': 'المشهد',
  'create.emotion': 'الشعور',
  'create.momentTitle': 'العنوان',
  'create.momentTitlePh': 'مثال: آخر منصة تم ترتيبها',
  'create.story': 'قصة قصيرة',
  'create.storyPh': 'ماذا حدث اليوم في العمل؟',
  'create.video': 'فيديو من الهاتف، معاينة محلية فقط',
  'create.safety': 'قواعد السلامة',
  'create.confirmRules': 'أؤكد أنني سأحترم هذه القواعد.',
  'create.saveMoment': 'حفظ اللحظة محليًا',
  'scene.office': 'مكتب',
  'scene.warehouse': 'مستودع',
  'scene.workshop': 'ورشة',
  'scene.factory': 'مصنع',
  'scene.kitchen': 'مطبخ',
  'scene.ship': 'سفينة',
  'scene.street': 'شارع',
  'scene.taxi': 'سيارة أجرة',
  'scene.country': 'ريف',
  'scene.hospital': 'مستشفى',
  'scene.gasstation': 'محطة وقود',
  'scene.uniform': 'زي رسمي',
  'scene.lab': 'مختبر',
  'scene.shop': 'متجر',
  'scene.school': 'مدرسة',
  'scene.other': 'مكان عمل آخر',
  'emotion.pride': 'فخر',
  'emotion.joy': 'فرح',
  'emotion.calm': 'هدوء',
  'emotion.effort': 'جهد',
  'emotion.team': 'فريق',
  'emotion.courage': 'شجاعة',
  'emotion.care': 'عناية',
  'emotion.freedom': 'حرية',
  'emotion.roots': 'جذور',
  'novita.title': 'الجديد — الوظائف الثلاثون الإضافية',
  'novita.intro': 'Mani nel Mondo ليس فيديوهات وبثًا فقط: هنا خدمات المهن. المس وظيفة لفتحها؛ ما تنشره تتم مزامنته في السحابة لكل الأعضاء.',
  'novita.loading': 'جارٍ تحميل الجديد…',
  'novita.open': '▼ فتح',
  'novita.close': '▲ إغلاق',
  'novita.g1': 'مهن من حولك',
  'novita.g2': 'المجتمع والثقة',
  'novita.g3': 'المساعدة والنمو',
  'novita.g4': 'حياة موقع العمل',
  'novita.g5': 'الأسعار والذكريات والسفر',
  'novita.f.mappa': 'اعثر على مهنة قريبة منك',
  'novita.f.prima-dopo': 'قبل وبعد',
  'novita.f.mercatino': 'سوق الأدوات',
  'novita.f.bacheca': 'لوحة الوظائف',
  'novita.f.lavoratore-mese': 'عامل الشهر',
  'novita.f.trucco': 'حيلة المهنة',
  'novita.f.chiedi': 'اسأل مهنة',
  'novita.f.badge': 'شارة «مهنة موثقة»',
  'novita.f.gruppi': 'مجموعات حسب المهنة والمدينة',
  'novita.f.traduzione': 'الترجمة التلقائية للمنشورات',
  'novita.f.recensioni': 'تقييمات العمال',
  'novita.f.scambio-turni': 'تبادل الورديات',
  'novita.f.sos': 'نداء مهنة',
  'novita.f.cv': 'السيرة الذاتية للعامل',
  'novita.f.sfida-nazioni': 'تحدي الأمم',
  'novita.f.radio': 'راديو الوردية',
  'novita.f.passaparola': 'الكلمة المنقولة',
  'novita.f.impara': 'تعلّم مهنة',
  'novita.f.turno-notte': 'الوردية الليلية',
  'novita.f.maestro': 'المعلم والمتدرب',
  'novita.f.traduttore-cantiere': 'مترجم موقع العمل',
  'novita.f.padre-figlio': 'من الأب إلى الابن',
  'novita.f.fiera': 'معرض المهن',
  'novita.f.pausa': 'الاستراحة',
  'novita.f.listino': 'قائمة الأسعار الصادقة',
  'novita.f.foto-turno': 'صورة الوردية',
  'novita.f.trova-collega': 'اعثر على زميل',
  'novita.f.muro-anni': 'جدار السنوات',
  'novita.f.meteo': 'تنبيه الطقس للعمال',
  'novita.f.viaggia': 'سافر واعمل',
  'tr.from': 'من',
  'tr.to': 'إلى',
  'tr.swap': '⇄ تبديل اللغتين',
  'tr.text': 'النص',
  'tr.textPh': 'اكتب هنا النص المراد ترجمته',
  'tr.translate': 'ترجم',
  'tr.dictate': '🎤 أملِ النص',
  'tr.speak': '🔊 قله بصوت عالٍ',
  'tr.working': 'جارٍ الترجمة…',
  'tr.note': 'ترجمة مجانية في {count} لغة، في الاتجاهين. إذا لم يتوفر زوج لغات في الخدمات المجانية، سنخبرك هنا: لا ترجمات مزيفة.',
  'tr.voiceMissing': 'هذا الجهاز ليس فيه صوت لـ{lang}: اطلب قراءة النص المترجم أعلاه.',
  'profile.title': 'أنا والأمان',
  'profile.account': 'حسابك',
  'profile.notifications': 'الإشعارات',
  'profile.name': 'الاسم المعروض',
  'profile.namePh': 'الاسم الذي تريد إظهاره',
  'profile.occupation': 'المهنة أو مهنة أخرى',
  'profile.occupationPh': 'أي مهنة في العالم',
  'profile.bio': 'نبذة',
  'profile.bioPh': 'صِف عملك باختصار',
  'profile.saveLocal': 'حفظ البطاقة المحلية',
  'profile.moderation': 'الإشراف والحماية',
  'profile.moderationText': 'كل لحظة سيكون فيها إبلاغ وحظر للمستخدمين. في هذا العرض تبقى البلاغات محلية؛ قبل الإطلاق يلزم خادم ومراجعة بشرية وأوقات رد وسجل قرارات.',
  'profile.reports': 'البلاغات المحلية:',
  'profile.blocked': 'الملفات المحظورة:',
  'profile.unblock': 'إلغاء حظر كل ملفات العرض',
  'profile.danger': 'البيانات والحساب',
  'profile.dangerText': 'هذا الزر يحذف فقط البيانات المحفوظة على هذا الجهاز (اللحظات والإعدادات المحلية). حساب Mani nel Mondo السحابي يُحذف أعلاه بـ«حذف الحساب»: أمران منفصلان.',
  'profile.deleteLocal': 'حذف بياناتي المحلية',
  'profile.privacy': 'الخصوصية، مسودة',
  'profile.terms': 'الشروط وقواعد المجتمع، مسودة',
  'profile.language': 'لغة التطبيق',
  'profile.languageNote': 'يبدأ التطبيق بلغة هاتفك؛ يمكنك تغييرها هنا. إذا لم تُترجم لغة بعد، تبقى الإيطالية.',
  'account.none': 'ليس لديك حساب على هذا الجهاز بعد. أنشئ واحدًا لتحصل على ملفك.',
  'account.cloud': 'حساب Mani nel Mondo السحابي',
  'account.local': 'حساب محلي على هذا الجهاز',
  'account.saveProfile': 'حفظ ملف الحساب',
  'account.logout': 'تسجيل الخروج',
  'account.delete': 'حذف الحساب',
  'account.saved': 'تم حفظ ملف الحساب.',
  'account.loggedOut': 'لقد سجّلت الخروج.',
  'notif.new': '{count} جديدة',
  'notif.markAll': 'تحديد الكل كمقروء',
  'notif.empty': 'لا إشعارات. عندما يبدأ زميل تتابعه بثًا مباشرًا، ستجده هنا.',
  'report.title': 'الإبلاغ عن محتوى',
  'report.reason': 'السبب',
  'report.r1': 'بيانات شخصية أو بيانات شركة',
  'report.r2': 'شخص صُوّر دون موافقة',
  'report.r3': 'محتوى خطير',
  'report.r4': 'إهانات أو تمييز',
  'report.r5': 'بريد مزعج أو احتيال',
  'report.r6': 'أخرى',
  'report.submit': 'إرسال بلاغ محلي'
};

const UI_STRINGS_RU = {
  'app.tagline': 'Все профессии · Все страны',
  'app.connecting': 'Подключение…',
  'app.connectingLong': 'Подключение к Mani nel Mondo…',
  'app.retry': 'Повторить подключение',
  'common.back': '← Назад',
  'common.send': 'Отправить',
  'nav.moments': 'Моменты',
  'nav.live': 'Эфиры',
  'nav.people': 'Люди',
  'nav.create': 'Публикация',
  'nav.novita': 'Новое',
  'nav.profile': 'Я',
  'feed.title': 'Моменты с работы',
  'feed.intro': 'Короткие видео, эмоции и настоящие рабочие дни. С вашим аккаунтом Mani nel Mondo контент синхронизируется в облаке: он не остаётся только на этом телефоне.',
  'feed.showcase': 'Витрина',
  'feed.showcaseSub': 'Мир Mani nel Mondo, а функции вращаются по орбите',
  'feed.stories': 'Истории',
  'feed.storiesSub': 'Короткие фото и видео: исчезают через 24 часа',
  'feed.search': 'Поиск в ленте',
  'feed.searchPh': 'Профессия, страна, город или эмоция',
  'feed.loading': 'Загрузка Mani nel Mondo…',
  'people.title': 'Люди и каталоги',
  'people.intro': 'Ищите среди профилей, профессий и стран. Если вашей работы нет, вы сможете написать её в «Другая профессия».',
  'people.search': 'Поиск людей, профессий или стран',
  'people.searchPh': 'Пример: заправщик, Италия, моряк',
  'people.tabPeople': 'Люди',
  'people.tabOccupations': 'Профессии',
  'people.tabCountries': 'Страны',
  'live.title': 'Прямые эфиры',
  'live.intro': 'Выходите в эфир для коллег: ваши подписчики получат уведомление «коллега в эфире». Эфир настоящий: видео через провайдера Agora, комментарии в реальном времени.',
  'live.formTitle': 'Название эфира',
  'live.formTitlePh': 'Пример: Быстрый курс сварки',
  'live.go': '🔴 Выйти в эфир',
  'live.none': 'Сейчас эфиров нет.',
  'live.followers': 'Ваши подписчики на этом устройстве: {count}. Когда вы выходите в эфир, они получают уведомление «коллега в эфире».',
  'live.comments': 'Комментарии эфира',
  'live.noComments': 'Комментариев пока нет.',
  'live.commentPh': 'Напишите комментарий к эфиру',
  'live.end': 'Завершить эфир',
  'live.ended': 'Эфир завершён.',
  'live.badge': '🔴 В ЭФИРЕ',
  'live.badgeSim': '🔴 В ЭФИРЕ (симуляция)',
  'live.startedAt': 'начало в {time}',
  'live.captions': 'Переведённые субтитры',
  'live.hostLang': 'Язык, на котором вы говорите',
  'live.captionsHelp': 'Распознавание речи вашего устройства записывает то, что вы говорите: зрители читают это в переводе на свой язык. Нужно устройство с распознаванием речи (например, Chrome); если его нет, мы вам скажем.',
  'live.captionOn': '🎙 Включить автоматические субтитры',
  'live.captionOff': '⏹ Выключить автоматические субтитры',
  'live.viewerLang': 'Субтитры на вашем языке',
  'live.captionsWaiting': 'Субтитры включены: ждём, когда ведущий заговорит…',
  'login.title': 'Войти',
  'login.intro': 'Войдите с аккаунтом Mani nel Mondo: профиль, моменты, истории и эфиры синхронизируются в облаке, один аккаунт на каждом устройстве.',
  'form.email': 'Эл. почта',
  'form.emailPh': 'name@example.ru',
  'form.password': 'Пароль',
  'login.submit': 'Войти',
  'login.toRegister': 'Нет аккаунта? Зарегистрируйтесь',
  'register.title': 'Создайте аккаунт',
  'register.intro': 'Паролем управляет Firebase Authentication: он никогда не хранится в открытом виде, а аккаунт защищён на сервере.',
  'form.name': 'Имя и фамилия',
  'register.namePh': 'Пример: Иван Иванов',
  'form.occupation': 'Профессия',
  'register.occupationPh': 'Выберите или напишите вашу профессию',
  'form.country': 'Страна',
  'register.countryPh': 'Выберите вашу страну',
  'register.passwordPh': 'Минимум 8 символов',
  'form.passwordConfirm': 'Повторите пароль',
  'register.submit': 'Создать аккаунт',
  'register.toLogin': 'Уже есть аккаунт? Войти',
  'create.title': 'Опубликовать момент',
  'create.storyTitle': 'Создать историю',
  'create.storyIntro': 'Короткое фото или видео (максимум 120 секунд): видно 24 часа, потом исчезает.',
  'create.file': 'Короткое фото или видео',
  'create.caption': 'Текст истории',
  'create.captionPh': 'Пример: Смена начинается!',
  'create.publishStory': 'Опубликовать историю (24 часа)',
  'create.name': 'Ваше имя или прозвище',
  'create.namePh': 'Пример: Иван',
  'create.occupationPh': 'Выберите или напишите любую профессию',
  'create.otherOccupation': 'Другая профессия, написанная вами',
  'create.otherOccupationPh': 'Если не нашли свою работу, напишите её здесь',
  'create.countryPh': 'Поиск среди 249 стран и территорий',
  'create.city': 'Город или район',
  'create.cityPh': 'Не указывайте домашний адрес',
  'create.scene': 'Сцена',
  'create.emotion': 'Эмоция',
  'create.momentTitle': 'Заголовок',
  'create.momentTitlePh': 'Пример: Последний поддон убран',
  'create.story': 'Короткий рассказ',
  'create.storyPh': 'Что случилось сегодня на работе?',
  'create.video': 'Видео с телефона, только локальный предпросмотр',
  'create.safety': 'Правила безопасности',
  'create.confirmRules': 'Подтверждаю, что буду соблюдать эти правила.',
  'create.saveMoment': 'Сохранить локальный момент',
  'scene.office': 'Офис',
  'scene.warehouse': 'Склад',
  'scene.workshop': 'Мастерская',
  'scene.factory': 'Завод',
  'scene.kitchen': 'Кухня',
  'scene.ship': 'Судно',
  'scene.street': 'Улица',
  'scene.taxi': 'Такси',
  'scene.country': 'Сельская местность',
  'scene.hospital': 'Больница',
  'scene.gasstation': 'Заправка',
  'scene.uniform': 'Форма',
  'scene.lab': 'Лаборатория',
  'scene.shop': 'Магазин',
  'scene.school': 'Школа',
  'scene.other': 'Другое рабочее место',
  'emotion.pride': 'Гордость',
  'emotion.joy': 'Радость',
  'emotion.calm': 'Спокойствие',
  'emotion.effort': 'Усилие',
  'emotion.team': 'Команда',
  'emotion.courage': 'Смелость',
  'emotion.care': 'Забота',
  'emotion.freedom': 'Свобода',
  'emotion.roots': 'Корни',
  'novita.title': 'Новое — 30 дополнительных функций',
  'novita.intro': 'Mani nel Mondo — это не только видео и эфиры: здесь сервисы профессий. Нажмите на функцию, чтобы открыть её; то, что вы публикуете, синхронизируется в облаке для всех участников.',
  'novita.loading': 'Загрузка новых функций…',
  'novita.open': '▼ открыть',
  'novita.close': '▲ закрыть',
  'novita.g1': 'Профессии вокруг вас',
  'novita.g2': 'Сообщество и доверие',
  'novita.g3': 'Помощь и рост',
  'novita.g4': 'Жизнь на объекте',
  'novita.g5': 'Цены, воспоминания и путешествия',
  'novita.f.mappa': 'Найти профессию рядом с вами',
  'novita.f.prima-dopo': 'До и После',
  'novita.f.mercatino': 'Рынок инструментов',
  'novita.f.bacheca': 'Доска вакансий',
  'novita.f.lavoratore-mese': 'Работник месяца',
  'novita.f.trucco': 'Приём профессии',
  'novita.f.chiedi': 'Спроси профессию',
  'novita.f.badge': 'Значок «Проверенная профессия»',
  'novita.f.gruppi': 'Группы по профессиям и городам',
  'novita.f.traduzione': 'Автоперевод публикаций',
  'novita.f.recensioni': 'Отзывы работников',
  'novita.f.scambio-turni': 'Обмен сменами',
  'novita.f.sos': 'SOS профессии',
  'novita.f.cv': 'Резюме работника',
  'novita.f.sfida-nazioni': 'Вызов наций',
  'novita.f.radio': 'Радио смены',
  'novita.f.passaparola': 'Сарафанное радио',
  'novita.f.impara': 'Выучи профессию',
  'novita.f.turno-notte': 'Ночная смена',
  'novita.f.maestro': 'Мастер и ученик',
  'novita.f.traduttore-cantiere': 'Переводчик на объекте',
  'novita.f.padre-figlio': 'От отца к сыну',
  'novita.f.fiera': 'Ярмарка профессий',
  'novita.f.pausa': 'Перерыв',
  'novita.f.listino': 'Честный прайс-лист',
  'novita.f.foto-turno': 'Фото смены',
  'novita.f.trova-collega': 'Найти коллегу',
  'novita.f.muro-anni': 'Стена лет',
  'novita.f.meteo': 'Погодное предупреждение для работников',
  'novita.f.viaggia': 'Путешествуй и работай',
  'tr.from': 'С',
  'tr.to': 'На',
  'tr.swap': '⇄ Поменять языки',
  'tr.text': 'Текст',
  'tr.textPh': 'Напишите здесь текст для перевода',
  'tr.translate': 'Перевести',
  'tr.dictate': '🎤 Продиктовать текст',
  'tr.speak': '🔊 Произнести вслух',
  'tr.working': 'Перевожу…',
  'tr.note': 'Бесплатный перевод на {count} языков, в обе стороны. Если пара недоступна в бесплатных сервисах, мы скажем здесь: никаких выдуманных переводов.',
  'tr.voiceMissing': 'На этом устройстве нет голоса для {lang}: попросите прочитать переведённый текст выше.',
  'profile.title': 'Я и безопасность',
  'profile.account': 'Ваш аккаунт',
  'profile.notifications': 'Уведомления',
  'profile.name': 'Отображаемое имя',
  'profile.namePh': 'Имя, которое вы хотите показывать',
  'profile.occupation': 'Профессия или другая профессия',
  'profile.occupationPh': 'Любая профессия мира',
  'profile.bio': 'О себе',
  'profile.bioPh': 'Кратко расскажите о вашей работе',
  'profile.saveLocal': 'Сохранить локальную карточку',
  'profile.moderation': 'Модерация и защита',
  'profile.moderationText': 'У каждого момента будут жалобы и блокировка пользователей. В этой демо-версии жалобы остаются локально; перед запуском понадобятся бэкенд, человеческая проверка, сроки ответа и журнал решений.',
  'profile.reports': 'Локальные жалобы:',
  'profile.blocked': 'Заблокированные профили:',
  'profile.unblock': 'Разблокировать все демо-профили',
  'profile.danger': 'Данные и аккаунт',
  'profile.dangerText': 'Эта кнопка удаляет только данные, сохранённые на этом устройстве (локальные моменты и настройки). Облачный аккаунт Mani nel Mondo удаляется выше кнопкой «Удалить аккаунт»: это две разные вещи.',
  'profile.deleteLocal': 'Удалить мои локальные данные',
  'profile.privacy': 'Конфиденциальность, черновик',
  'profile.terms': 'Условия и правила сообщества, черновик',
  'profile.language': 'Язык приложения',
  'profile.languageNote': 'Приложение запускается на языке вашего телефона; здесь его можно изменить. Если язык ещё не переведён, останется итальянский.',
  'account.none': 'У вас ещё нет аккаунта на этом устройстве. Создайте его, чтобы получить профиль.',
  'account.cloud': 'облачный аккаунт Mani nel Mondo',
  'account.local': 'локальный аккаунт на этом устройстве',
  'account.saveProfile': 'Сохранить профиль аккаунта',
  'account.logout': 'Выйти из аккаунта',
  'account.delete': 'Удалить аккаунт',
  'account.saved': 'Профиль аккаунта сохранён.',
  'account.loggedOut': 'Вы вышли из аккаунта.',
  'notif.new': '{count} новых',
  'notif.markAll': 'Отметить все как прочитанные',
  'notif.empty': 'Уведомлений нет. Когда коллега, на которого вы подписаны, выйдет в эфир, вы найдёте это здесь.',
  'report.title': 'Пожаловаться на контент',
  'report.reason': 'Причина',
  'report.r1': 'Личные или корпоративные данные',
  'report.r2': 'Человек снят без согласия',
  'report.r3': 'Опасный контент',
  'report.r4': 'Оскорбления или дискриминация',
  'report.r5': 'Спам или мошенничество',
  'report.r6': 'Другое',
  'report.submit': 'Отправить локальную жалобу'
};

const UI_STRINGS_KO = {
  'app.tagline': '모든 직업 · 모든 나라',
  'app.connecting': '연결 중…',
  'app.connectingLong': 'Mani nel Mondo에 연결 중…',
  'app.retry': '연결 다시 시도',
  'common.back': '← 뒤로',
  'common.send': '보내기',
  'nav.moments': '모멘트',
  'nav.live': '라이브',
  'nav.people': '사람들',
  'nav.create': '게시',
  'nav.novita': '새 기능',
  'nav.profile': '나',
  'feed.title': '일의 모멘트',
  'feed.intro': '짧은 영상, 감정, 진짜 일하는 날들. Mani nel Mondo 계정이 있으면 콘텐츠가 클라우드에 동기화됩니다. 이 휴대폰에만 남지 않습니다.',
  'feed.showcase': '쇼케이스',
  'feed.showcaseSub': 'Mani nel Mondo의 세계, 기능들이 궤도를 돕니다',
  'feed.stories': '스토리',
  'feed.storiesSub': '짧은 사진과 영상: 24시간 후 사라집니다',
  'feed.search': '피드 검색',
  'feed.searchPh': '직업, 나라, 도시 또는 감정',
  'feed.loading': 'Mani nel Mondo 로딩 중…',
  'people.title': '사람들과 카탈로그',
  'people.intro': '프로필, 직업, 나라를 검색하세요. 일이 목록에 없으면 "기타 직업"에 쓸 수 있습니다.',
  'people.search': '사람, 직업, 나라 검색',
  'people.searchPh': '예: 주유소 직원, 이탈리아, 선원',
  'people.tabPeople': '사람들',
  'people.tabOccupations': '직업',
  'people.tabCountries': '나라',
  'live.title': '라이브 방송',
  'live.intro': '동료들을 위해 라이브를 시작하세요. 팔로워에게 "동료 라이브 중" 알림이 갑니다. 방송은 실제입니다: Agora 영상 서비스, 실시간 댓글.',
  'live.formTitle': '라이브 제목',
  'live.formTitlePh': '예: 용접 속성 강좌',
  'live.go': '🔴 라이브 시작',
  'live.none': '지금 진행 중인 라이브가 없습니다.',
  'live.followers': '이 기기에서의 팔로워: {count}명. 라이브를 시작하면 "동료 라이브 중" 알림을 받습니다.',
  'live.comments': '라이브 댓글',
  'live.noComments': '아직 댓글이 없습니다.',
  'live.commentPh': '라이브에 댓글을 쓰세요',
  'live.end': '방송 종료',
  'live.ended': '방송이 종료되었습니다.',
  'live.badge': '🔴 라이브 중',
  'live.badgeSim': '🔴 라이브 중(모의)',
  'live.startedAt': '{time} 시작',
  'live.captions': '번역 자막',
  'live.hostLang': '말하는 언어',
  'live.captionsHelp': '기기의 음성 인식이 당신의 말을 받아쓰면, 시청자는 자기 언어로 번역해 읽습니다. 음성 인식이 있는 기기(예: Chrome)가 필요합니다. 없으면 알려드립니다.',
  'live.captionOn': '🎙 자동 자막 켜기',
  'live.captionOff': '⏹ 자동 자막 끄기',
  'live.viewerLang': '내 언어 자막',
  'live.captionsWaiting': '자막 켜짐: 진행자가 말하기를 기다리는 중…',
  'login.title': '로그인',
  'login.intro': 'Mani nel Mondo 계정으로 로그인하세요. 프로필, 모멘트, 스토리, 라이브가 클라우드에 동기화되고, 모든 기기에서 같은 계정을 씁니다.',
  'form.email': '이메일',
  'form.emailPh': 'name@example.kr',
  'form.password': '비밀번호',
  'login.submit': '로그인',
  'login.toRegister': '계정이 없나요? 가입하기',
  'register.title': '계정 만들기',
  'register.intro': '비밀번호는 Firebase Authentication이 관리합니다. 평문으로 저장되지 않으며 계정은 서버에서 보호됩니다.',
  'form.name': '이름',
  'register.namePh': '예: 김민수',
  'form.occupation': '직업',
  'register.occupationPh': '직업을 선택하거나 입력하세요',
  'form.country': '나라',
  'register.countryPh': '나라를 선택하세요',
  'register.passwordPh': '8자 이상',
  'form.passwordConfirm': '비밀번호 다시 입력',
  'register.submit': '계정 만들기',
  'register.toLogin': '이미 계정이 있나요? 로그인',
  'create.title': '모멘트 게시',
  'create.storyTitle': '스토리 만들기',
  'create.storyIntro': '짧은 사진이나 영상(최대 120초): 24시간 보인 뒤 사라집니다.',
  'create.file': '짧은 사진이나 영상',
  'create.caption': '스토리 글',
  'create.captionPh': '예: 교대 시작!',
  'create.publishStory': '스토리 게시(24시간)',
  'create.name': '이름 또는 별명',
  'create.namePh': '예: 민수',
  'create.occupationPh': '직업을 선택하거나 입력하세요',
  'create.otherOccupation': '기타 직업(직접 입력)',
  'create.otherOccupationPh': '일을 찾을 수 없으면 여기에 쓰세요',
  'create.countryPh': '249개 나라와 지역에서 검색',
  'create.city': '도시 또는 지역',
  'create.cityPh': '집 주소는 입력하지 마세요',
  'create.scene': '장면',
  'create.emotion': '감정',
  'create.momentTitle': '제목',
  'create.momentTitlePh': '예: 마지막 팔레트 정리 완료',
  'create.story': '짧은 이야기',
  'create.storyPh': '오늘 일하면서 무슨 일이 있었나요?',
  'create.video': '휴대폰 영상, 로컬 미리보기만',
  'create.safety': '안전 규칙',
  'create.confirmRules': '이 규칙을 지키겠습니다.',
  'create.saveMoment': '로컬 모멘트 저장',
  'scene.office': '사무실',
  'scene.warehouse': '창고',
  'scene.workshop': '작업장',
  'scene.factory': '공장',
  'scene.kitchen': '주방',
  'scene.ship': '배',
  'scene.street': '거리',
  'scene.taxi': '택시',
  'scene.country': '시골',
  'scene.hospital': '병원',
  'scene.gasstation': '주유소',
  'scene.uniform': '유니폼',
  'scene.lab': '실험실',
  'scene.shop': '가게',
  'scene.school': '학교',
  'scene.other': '기타 직장',
  'emotion.pride': '자부심',
  'emotion.joy': '기쁨',
  'emotion.calm': '평온',
  'emotion.effort': '수고',
  'emotion.team': '팀워크',
  'emotion.courage': '용기',
  'emotion.care': '돌봄',
  'emotion.freedom': '자유',
  'emotion.roots': '뿌리',
  'novita.title': '새 기능 — 30가지 추가 기능',
  'novita.intro': 'Mani nel Mondo는 영상과 라이브만이 아닙니다. 여기에 직업 서비스가 있습니다. 기능을 눌러 여세요. 게시한 내용은 모든 회원을 위해 클라우드에 동기화됩니다.',
  'novita.loading': '새 기능 로딩 중…',
  'novita.open': '▼ 열기',
  'novita.close': '▲ 닫기',
  'novita.g1': '내 주변의 직업',
  'novita.g2': '커뮤니티와 신뢰',
  'novita.g3': '도움과 성장',
  'novita.g4': '현장 생활',
  'novita.g5': '가격, 추억, 여행',
  'novita.f.mappa': '가까운 직업 찾기',
  'novita.f.prima-dopo': '전과 후',
  'novita.f.mercatino': '공구 마켓',
  'novita.f.bacheca': '구인 게시판',
  'novita.f.lavoratore-mese': '이달의 근로자',
  'novita.f.trucco': '직업의 비법',
  'novita.f.chiedi': '직업에게 묻기',
  'novita.f.badge': '"인증 직업" 배지',
  'novita.f.gruppi': '직업과 도시별 그룹',
  'novita.f.traduzione': '게시물 자동 번역',
  'novita.f.recensioni': '근로자 리뷰',
  'novita.f.scambio-turni': '교대 교환',
  'novita.f.sos': '직업 SOS',
  'novita.f.cv': '근로자 이력서',
  'novita.f.sfida-nazioni': '국가 대항 챌린지',
  'novita.f.radio': '교대 라디오',
  'novita.f.passaparola': '입소문',
  'novita.f.impara': '직업 배우기',
  'novita.f.turno-notte': '야간 교대',
  'novita.f.maestro': '스승과 제자',
  'novita.f.traduttore-cantiere': '현장 번역기',
  'novita.f.padre-figlio': '아버지에서 아들에게',
  'novita.f.fiera': '직업 박람회',
  'novita.f.pausa': '휴식',
  'novita.f.listino': '정직한 가격표',
  'novita.f.foto-turno': '교대 사진',
  'novita.f.trova-collega': '동료 찾기',
  'novita.f.muro-anni': '세월의 벽',
  'novita.f.meteo': '근로자 날씨 경보',
  'novita.f.viaggia': '여행과 일',
  'tr.from': '출발 언어',
  'tr.to': '도착 언어',
  'tr.swap': '⇄ 언어 바꾸기',
  'tr.text': '텍스트',
  'tr.textPh': '번역할 텍스트를 여기에 입력하세요',
  'tr.translate': '번역',
  'tr.dictate': '🎤 텍스트 받아쓰기',
  'tr.speak': '🔊 소리 내어 말하기',
  'tr.working': '번역 중…',
  'tr.note': '{count}개 언어 무료 번역, 양방향 지원. 무료 서비스에서 지원되지 않는 조합은 여기서 알려드립니다. 가짜 번역은 없습니다.',
  'tr.voiceMissing': '이 기기에는 {lang} 음성이 없습니다. 위의 번역 텍스트를 읽어 달라고 하세요.',
  'profile.title': '나와 안전',
  'profile.account': '내 계정',
  'profile.notifications': '알림',
  'profile.name': '표시 이름',
  'profile.namePh': '보여주고 싶은 이름',
  'profile.occupation': '직업 또는 기타 직업',
  'profile.occupationPh': '세상의 모든 직업',
  'profile.bio': '자기소개',
  'profile.bioPh': '일을 짧게 소개하세요',
  'profile.saveLocal': '로컬 카드 저장',
  'profile.moderation': '관리와 보호',
  'profile.moderationText': '모든 모멘트에는 신고와 사용자 차단이 붙습니다. 이 데모에서는 신고가 로컬에 남습니다. 출시 전에는 백엔드, 사람 검토, 응답 시간, 결정 기록이 필요합니다.',
  'profile.reports': '로컬 신고:',
  'profile.blocked': '차단된 프로필:',
  'profile.unblock': '데모 프로필 차단 모두 해제',
  'profile.danger': '데이터와 계정',
  'profile.dangerText': '이 버튼은 이 기기에 저장된 데이터(로컬 모멘트와 설정)만 지웁니다. Mani nel Mondo 클라우드 계정은 위의 "계정 삭제"로 지웁니다. 서로 다른 것입니다.',
  'profile.deleteLocal': '내 로컬 데이터 삭제',
  'profile.privacy': '개인정보(초안)',
  'profile.terms': '약관과 커뮤니티 규칙(초안)',
  'profile.language': '앱 언어',
  'profile.languageNote': '앱은 휴대폰 언어로 시작합니다. 여기서 바꿀 수 있습니다. 아직 번역되지 않은 언어는 이탈리아어로 남습니다.',
  'account.none': '이 기기에 아직 계정이 없습니다. 만들어서 프로필을 가지세요.',
  'account.cloud': 'Mani nel Mondo 클라우드 계정',
  'account.local': '이 기기의 로컬 계정',
  'account.saveProfile': '계정 프로필 저장',
  'account.logout': '로그아웃',
  'account.delete': '계정 삭제',
  'account.saved': '계정 프로필이 저장되었습니다.',
  'account.loggedOut': '로그아웃했습니다.',
  'notif.new': '새 알림 {count}개',
  'notif.markAll': '모두 읽음으로 표시',
  'notif.empty': '알림이 없습니다. 팔로우하는 동료가 라이브를 시작하면 여기에 표시됩니다.',
  'report.title': '콘텐츠 신고',
  'report.reason': '사유',
  'report.r1': '개인 또는 회사 데이터',
  'report.r2': '동의 없이 촬영된 사람',
  'report.r3': '위험한 콘텐츠',
  'report.r4': '모욕 또는 차별',
  'report.r5': '스팸 또는 사기',
  'report.r6': '기타',
  'report.submit': '로컬 신고 보내기'
};

const UI_STRINGS_NL = {
  'app.tagline': 'Alle beroepen · Alle landen',
  'app.connecting': 'Verbinden…',
  'app.connectingLong': 'Verbinding maken met Mani nel Mondo…',
  'app.retry': 'Verbinding opnieuw proberen',
  'common.back': '← Terug',
  'common.send': 'Versturen',
  'nav.moments': 'Momenten',
  'nav.live': 'Live',
  'nav.people': 'Mensen',
  'nav.create': 'Plaatsen',
  'nav.novita': 'Nieuw',
  'nav.profile': 'Ik',
  'feed.title': 'Momenten van het werk',
  'feed.intro': 'Korte video’s, emoties en echte werkdagen. Met je Mani nel Mondo-account wordt je inhoud in de cloud gesynchroniseerd: die blijft niet alleen op deze telefoon.',
  'feed.showcase': 'Etalage',
  'feed.showcaseSub': 'De wereld van Mani nel Mondo, met de functies in een baan eromheen',
  'feed.stories': 'Verhalen',
  'feed.storiesSub': 'Korte foto’s en video’s: ze verdwijnen na 24 uur',
  'feed.search': 'Zoek in de feed',
  'feed.searchPh': 'Beroep, land, stad of emotie',
  'feed.loading': 'Mani nel Mondo laden…',
  'people.title': 'Mensen en catalogi',
  'people.intro': 'Zoek tussen profielen, beroepen en landen. Staat je werk er niet bij, dan kun je het bij "Ander beroep" schrijven.',
  'people.search': 'Zoek mensen, beroepen of landen',
  'people.searchPh': 'Voorbeeld: pompbediende, Italië, zeeman',
  'people.tabPeople': 'Mensen',
  'people.tabOccupations': 'Beroepen',
  'people.tabCountries': 'Landen',
  'live.title': 'Livestreams',
  'live.intro': 'Ga live voor je collega’s: wie je volgt krijgt de melding "collega live". De stream is echt: video met streamingprovider Agora, reacties in realtime.',
  'live.formTitle': 'Titel van de livestream',
  'live.formTitlePh': 'Voorbeeld: Snelle lascursus',
  'live.go': '🔴 Ga live',
  'live.none': 'Er is nu geen livestream.',
  'live.followers': 'Je volgers op dit apparaat: {count}. Als je live gaat, krijgen ze de melding "collega live".',
  'live.comments': 'Reacties op de stream',
  'live.noComments': 'Nog geen reacties.',
  'live.commentPh': 'Schrijf een reactie op de stream',
  'live.end': 'Stream beëindigen',
  'live.ended': 'Stream beëindigd.',
  'live.badge': '🔴 LIVE',
  'live.badgeSim': '🔴 LIVE (gesimuleerd)',
  'live.startedAt': 'begonnen om {time}',
  'live.captions': 'Vertaalde ondertiteling',
  'live.hostLang': 'De taal die je spreekt',
  'live.captionsHelp': 'De spraakherkenning van je apparaat schrijft mee wat je zegt: kijkers lezen het vertaald in hun taal. Daarvoor is een apparaat met spraakherkenning nodig (bijv. Chrome); ontbreekt die, dan zeggen we het.',
  'live.captionOn': '🎙 Automatische ondertiteling aanzetten',
  'live.captionOff': '⏹ Automatische ondertiteling uitzetten',
  'live.viewerLang': 'Ondertiteling in jouw taal',
  'live.captionsWaiting': 'Ondertiteling aan: wachten tot de presentator spreekt…',
  'login.title': 'Inloggen',
  'login.intro': 'Log in met je Mani nel Mondo-account: profiel, momenten, verhalen en streams worden in de cloud gesynchroniseerd, hetzelfde account op elk apparaat.',
  'form.email': 'E-mail',
  'form.emailPh': 'naam@voorbeeld.nl',
  'form.password': 'Wachtwoord',
  'login.submit': 'Inloggen',
  'login.toRegister': 'Nog geen account? Registreer je',
  'register.title': 'Maak je account',
  'register.intro': 'Het wachtwoord wordt beheerd door Firebase Authentication: het wordt nooit in klare tekst opgeslagen en het account is aan de serverkant beveiligd.',
  'form.name': 'Voor- en achternaam',
  'register.namePh': 'Voorbeeld: Jan Jansen',
  'form.occupation': 'Beroep',
  'register.occupationPh': 'Kies of schrijf je beroep',
  'form.country': 'Land',
  'register.countryPh': 'Kies je land',
  'register.passwordPh': 'Minstens 8 tekens',
  'form.passwordConfirm': 'Herhaal wachtwoord',
  'register.submit': 'Account aanmaken',
  'register.toLogin': 'Heb je al een account? Inloggen',
  'create.title': 'Een moment plaatsen',
  'create.storyTitle': 'Maak een verhaal',
  'create.storyIntro': 'Korte foto of video (max. 120 seconden): 24 uur zichtbaar, daarna verdwijnt het.',
  'create.file': 'Korte foto of video',
  'create.caption': 'Tekst van het verhaal',
  'create.captionPh': 'Voorbeeld: De dienst begint!',
  'create.publishStory': 'Verhaal publiceren (24 uur)',
  'create.name': 'Je naam of bijnaam',
  'create.namePh': 'Voorbeeld: Jan',
  'create.occupationPh': 'Kies of schrijf een willekeurig beroep',
  'create.otherOccupation': 'Ander beroep, door jou geschreven',
  'create.otherOccupationPh': 'Vind je je werk niet, schrijf het dan hier',
  'create.countryPh': 'Zoek tussen 249 landen en gebieden',
  'create.city': 'Stad of omgeving',
  'create.cityPh': 'Vul geen thuisadres in',
  'create.scene': 'Scène',
  'create.emotion': 'Emotie',
  'create.momentTitle': 'Titel',
  'create.momentTitlePh': 'Voorbeeld: Laatste pallet opgeruimd',
  'create.story': 'Kort verhaal',
  'create.storyPh': 'Wat gebeurde er vandaag op het werk?',
  'create.video': 'Video van de telefoon, alleen lokale preview',
  'create.safety': 'Veiligheidsregels',
  'create.confirmRules': 'Ik bevestig dat ik deze regels naleef.',
  'create.saveMoment': 'Lokaal moment opslaan',
  'scene.office': 'Kantoor',
  'scene.warehouse': 'Magazijn',
  'scene.workshop': 'Werkplaats',
  'scene.factory': 'Fabriek',
  'scene.kitchen': 'Keuken',
  'scene.ship': 'Schip',
  'scene.street': 'Straat',
  'scene.taxi': 'Taxi',
  'scene.country': 'Platteland',
  'scene.hospital': 'Ziekenhuis',
  'scene.gasstation': 'Tankstation',
  'scene.uniform': 'Uniform',
  'scene.lab': 'Laboratorium',
  'scene.shop': 'Winkel',
  'scene.school': 'School',
  'scene.other': 'Andere werkplek',
  'emotion.pride': 'Trots',
  'emotion.joy': 'Vreugde',
  'emotion.calm': 'Rust',
  'emotion.effort': 'Inspanning',
  'emotion.team': 'Teamwerk',
  'emotion.courage': 'Moed',
  'emotion.care': 'Zorg',
  'emotion.freedom': 'Vrijheid',
  'emotion.roots': 'Wortels',
  'novita.title': 'Nieuw — de 30 extra functies',
  'novita.intro': 'Mani nel Mondo is niet alleen video en live: hier zijn de diensten van de beroepen. Tik op een functie om haar te openen; wat je plaatst wordt voor alle leden in de cloud gesynchroniseerd.',
  'novita.loading': 'Nieuwe functies laden…',
  'novita.open': '▼ openen',
  'novita.close': '▲ sluiten',
  'novita.g1': 'Beroepen om je heen',
  'novita.g2': 'Community en vertrouwen',
  'novita.g3': 'Hulp en groei',
  'novita.g4': 'Leven op de bouwplaats',
  'novita.g5': 'Prijzen, herinneringen en reizen',
  'novita.f.mappa': 'Vind een beroep bij jou in de buurt',
  'novita.f.prima-dopo': 'Voor en Na',
  'novita.f.mercatino': 'Gereedschapsmarkt',
  'novita.f.bacheca': 'Vacaturebord',
  'novita.f.lavoratore-mese': 'Werker van de maand',
  'novita.f.trucco': 'De truc van het beroep',
  'novita.f.chiedi': 'Vraag een beroep',
  'novita.f.badge': 'Badge "Geverifieerd beroep"',
  'novita.f.gruppi': 'Groepen per beroep en stad',
  'novita.f.traduzione': 'Automatische vertaling van berichten',
  'novita.f.recensioni': 'Beoordelingen van werkers',
  'novita.f.scambio-turni': 'Dienstenruil',
  'novita.f.sos': 'Beroepen-SOS',
  'novita.f.cv': 'Het cv van de werker',
  'novita.f.sfida-nazioni': 'Landenchallenge',
  'novita.f.radio': 'Dienstradio',
  'novita.f.passaparola': 'Mond-tot-mond',
  'novita.f.impara': 'Leer een beroep',
  'novita.f.turno-notte': 'Nachtdienst',
  'novita.f.maestro': 'Meester en leerling',
  'novita.f.traduttore-cantiere': 'Bouwplaatsvertaler',
  'novita.f.padre-figlio': 'Van vader op zoon',
  'novita.f.fiera': 'Beroepenbeurs',
  'novita.f.pausa': 'De pauze',
  'novita.f.listino': 'De eerlijke prijslijst',
  'novita.f.foto-turno': 'De dienstfoto',
  'novita.f.trova-collega': 'Vind een collega',
  'novita.f.muro-anni': 'De muur van jaren',
  'novita.f.meteo': 'Weeralarm voor werkers',
  'novita.f.viaggia': 'Reis en werk',
  'tr.from': 'Van',
  'tr.to': 'Naar',
  'tr.swap': '⇄ Talen wisselen',
  'tr.text': 'Tekst',
  'tr.textPh': 'Schrijf hier de te vertalen tekst',
  'tr.translate': 'Vertalen',
  'tr.dictate': '🎤 Tekst dicteren',
  'tr.speak': '🔊 Hardop zeggen',
  'tr.working': 'Vertalen…',
  'tr.note': 'Gratis vertaling in {count} talen, in beide richtingen. Is een paar niet beschikbaar in de gratis diensten, dan zeggen we het hier: geen verzonnen vertalingen.',
  'tr.voiceMissing': 'Dit apparaat heeft geen stem voor {lang}: laat de vertaalde tekst hierboven voorlezen.',
  'profile.title': 'Ik en veiligheid',
  'profile.account': 'Je account',
  'profile.notifications': 'Meldingen',
  'profile.name': 'Weergavenaam',
  'profile.namePh': 'De naam die je wilt tonen',
  'profile.occupation': 'Beroep of ander beroep',
  'profile.occupationPh': 'Elk beroep ter wereld',
  'profile.bio': 'Presentatie',
  'profile.bioPh': 'Vertel kort over je werk',
  'profile.saveLocal': 'Lokale kaart opslaan',
  'profile.moderation': 'Moderatie en bescherming',
  'profile.moderationText': 'Elk moment krijgt melding en gebruikersblokkering. In deze demo blijven meldingen lokaal; voor de lancering zijn backend, menselijke controle, reactietijden en een beslissingslogboek nodig.',
  'profile.reports': 'Lokale meldingen:',
  'profile.blocked': 'Geblokkeerde profielen:',
  'profile.unblock': 'Alle demoprofielen deblokkeren',
  'profile.danger': 'Gegevens en account',
  'profile.dangerText': 'Deze knop wist alleen de gegevens op dit apparaat (lokale momenten en instellingen). Het Mani nel Mondo-cloudaccount wis je hierboven met "Account verwijderen": dat zijn twee aparte dingen.',
  'profile.deleteLocal': 'Mijn lokale gegevens wissen',
  'profile.privacy': 'Privacy, concept',
  'profile.terms': 'Voorwaarden en communityregels, concept',
  'profile.language': 'Taal van de app',
  'profile.languageNote': 'De app start in de taal van je telefoon; hier kun je die wijzigen. Is een taal nog niet vertaald, dan blijft het Italiaans.',
  'account.none': 'Je hebt nog geen account op dit apparaat. Maak er een voor je profiel.',
  'account.cloud': 'Mani nel Mondo-cloudaccount',
  'account.local': 'lokaal account op dit apparaat',
  'account.saveProfile': 'Accountprofiel opslaan',
  'account.logout': 'Uitloggen',
  'account.delete': 'Account verwijderen',
  'account.saved': 'Accountprofiel opgeslagen.',
  'account.loggedOut': 'Je bent uitgelogd.',
  'notif.new': '{count} nieuw',
  'notif.markAll': 'Alles als gelezen markeren',
  'notif.empty': 'Geen meldingen. Als een collega die je volgt live gaat, vind je het hier.',
  'report.title': 'Inhoud melden',
  'report.reason': 'Reden',
  'report.r1': 'Persoonlijke of bedrijfsgegevens',
  'report.r2': 'Persoon gefilmd zonder toestemming',
  'report.r3': 'Gevaarlijke inhoud',
  'report.r4': 'Beledigingen of discriminatie',
  'report.r5': 'Spam of oplichting',
  'report.r6': 'Anders',
  'report.submit': 'Lokale melding versturen'
};

const UI_STRINGS_PL = {
  'app.tagline': 'Wszystkie zawody · Wszystkie kraje',
  'app.connecting': 'Łączenie…',
  'app.connectingLong': 'Łączenie z Mani nel Mondo…',
  'app.retry': 'Ponów połączenie',
  'common.back': '← Wstecz',
  'common.send': 'Wyślij',
  'nav.moments': 'Momenty',
  'nav.live': 'Na żywo',
  'nav.people': 'Ludzie',
  'nav.create': 'Opublikuj',
  'nav.novita': 'Nowości',
  'nav.profile': 'Ja',
  'feed.title': 'Momenty z pracy',
  'feed.intro': 'Krótkie filmy, emocje i prawdziwe dni pracy. Z kontem Mani nel Mondo Twoje treści synchronizują się w chmurze: nie zostają tylko na tym telefonie.',
  'feed.showcase': 'Witryna',
  'feed.showcaseSub': 'Świat Mani nel Mondo, a funkcje krążą po orbicie',
  'feed.stories': 'Relacje',
  'feed.storiesSub': 'Krótkie zdjęcia i filmy: znikają po 24 godzinach',
  'feed.search': 'Szukaj w kanale',
  'feed.searchPh': 'Zawód, kraj, miasto lub emocja',
  'feed.loading': 'Ładowanie Mani nel Mondo…',
  'people.title': 'Ludzie i katalogi',
  'people.intro': 'Szukaj wśród profili, zawodów i krajów. Jeśli Twojej pracy nie ma, będziesz mógł wpisać ją w „Inny zawód”.',
  'people.search': 'Szukaj ludzi, zawodów lub krajów',
  'people.searchPh': 'Przykład: pracownik stacji, Włochy, marynarz',
  'people.tabPeople': 'Ludzie',
  'people.tabOccupations': 'Zawody',
  'people.tabCountries': 'Kraje',
  'live.title': 'Transmisje na żywo',
  'live.intro': 'Nadawaj na żywo dla kolegów: osoby, które Cię obserwują, dostaną powiadomienie „kolega na żywo”. Transmisja jest prawdziwa: wideo od dostawcy Agora, komentarze w czasie rzeczywistym.',
  'live.formTitle': 'Tytuł transmisji',
  'live.formTitlePh': 'Przykład: Szybki kurs spawania',
  'live.go': '🔴 Nadawaj na żywo',
  'live.none': 'Brak transmisji w tej chwili.',
  'live.followers': 'Twoi obserwujący na tym urządzeniu: {count}. Gdy nadasz na żywo, dostaną powiadomienie „kolega na żywo”.',
  'live.comments': 'Komentarze do transmisji',
  'live.noComments': 'Brak komentarzy.',
  'live.commentPh': 'Napisz komentarz do transmisji',
  'live.end': 'Zakończ transmisję',
  'live.ended': 'Transmisja zakończona.',
  'live.badge': '🔴 NA ŻYWO',
  'live.badgeSim': '🔴 NA ŻYWO (symulacja)',
  'live.startedAt': 'początek o {time}',
  'live.captions': 'Przetłumaczone napisy',
  'live.hostLang': 'Język, w którym mówisz',
  'live.captionsHelp': 'Rozpoznawanie mowy Twojego urządzenia zapisuje to, co mówisz: widzowie czytają to przetłumaczone na swój język. Potrzebne jest urządzenie z rozpoznawaniem mowy (np. Chrome); jeśli go nie ma, powiemy Ci.',
  'live.captionOn': '🎙 Włącz automatyczne napisy',
  'live.captionOff': '⏹ Wyłącz automatyczne napisy',
  'live.viewerLang': 'Napisy w Twoim języku',
  'live.captionsWaiting': 'Napisy włączone: czekam, aż prowadzący zacznie mówić…',
  'login.title': 'Zaloguj się',
  'login.intro': 'Zaloguj się kontem Mani nel Mondo: profil, momenty, relacje i transmisje synchronizują się w chmurze, to samo konto na każdym urządzeniu.',
  'form.email': 'E-mail',
  'form.emailPh': 'nazwa@przyklad.pl',
  'form.password': 'Hasło',
  'login.submit': 'Zaloguj się',
  'login.toRegister': 'Nie masz konta? Zarejestruj się',
  'register.title': 'Utwórz konto',
  'register.intro': 'Hasłem zarządza Firebase Authentication: nigdy nie jest zapisywane jawnie, a konto jest chronione po stronie serwera.',
  'form.name': 'Imię i nazwisko',
  'register.namePh': 'Przykład: Jan Kowalski',
  'form.occupation': 'Zawód',
  'register.occupationPh': 'Wybierz lub wpisz swój zawód',
  'form.country': 'Kraj',
  'register.countryPh': 'Wybierz swój kraj',
  'register.passwordPh': 'Co najmniej 8 znaków',
  'form.passwordConfirm': 'Powtórz hasło',
  'register.submit': 'Utwórz konto',
  'register.toLogin': 'Masz już konto? Zaloguj się',
  'create.title': 'Opublikuj moment',
  'create.storyTitle': 'Utwórz relację',
  'create.storyIntro': 'Krótkie zdjęcie lub film (maks. 120 sekund): widoczne 24 godziny, potem znika.',
  'create.file': 'Krótkie zdjęcie lub film',
  'create.caption': 'Tekst relacji',
  'create.captionPh': 'Przykład: Zaczyna się zmiana!',
  'create.publishStory': 'Opublikuj relację (24 godziny)',
  'create.name': 'Twoje imię lub pseudonim',
  'create.namePh': 'Przykład: Jan',
  'create.occupationPh': 'Wybierz lub wpisz dowolny zawód',
  'create.otherOccupation': 'Inny zawód, wpisany przez Ciebie',
  'create.otherOccupationPh': 'Jeśli nie znajdziesz swojej pracy, wpisz ją tutaj',
  'create.countryPh': 'Szukaj wśród 249 krajów i terytoriów',
  'create.city': 'Miasto lub okolica',
  'create.cityPh': 'Nie wpisuj adresu domowego',
  'create.scene': 'Scena',
  'create.emotion': 'Emocja',
  'create.momentTitle': 'Tytuł',
  'create.momentTitlePh': 'Przykład: Ostatnia paleta ułożona',
  'create.story': 'Krótka opowieść',
  'create.storyPh': 'Co wydarzyło się dziś w pracy?',
  'create.video': 'Film z telefonu, tylko lokalny podgląd',
  'create.safety': 'Zasady bezpieczeństwa',
  'create.confirmRules': 'Potwierdzam, że będę przestrzegać tych zasad.',
  'create.saveMoment': 'Zapisz lokalny moment',
  'scene.office': 'Biuro',
  'scene.warehouse': 'Magazyn',
  'scene.workshop': 'Warsztat',
  'scene.factory': 'Fabryka',
  'scene.kitchen': 'Kuchnia',
  'scene.ship': 'Statek',
  'scene.street': 'Ulica',
  'scene.taxi': 'Taksówka',
  'scene.country': 'Wieś',
  'scene.hospital': 'Szpital',
  'scene.gasstation': 'Stacja paliw',
  'scene.uniform': 'Mundur',
  'scene.lab': 'Laboratorium',
  'scene.shop': 'Sklep',
  'scene.school': 'Szkoła',
  'scene.other': 'Inne miejsce pracy',
  'emotion.pride': 'Duma',
  'emotion.joy': 'Radość',
  'emotion.calm': 'Spokój',
  'emotion.effort': 'Wysiłek',
  'emotion.team': 'Zespół',
  'emotion.courage': 'Odwaga',
  'emotion.care': 'Troska',
  'emotion.freedom': 'Wolność',
  'emotion.roots': 'Korzenie',
  'novita.title': 'Nowości — 30 dodatkowych funkcji',
  'novita.intro': 'Mani nel Mondo to nie tylko filmy i transmisje: tutaj są usługi zawodów. Dotknij funkcji, aby ją otworzyć; to, co publikujesz, synchronizuje się w chmurze dla wszystkich członków.',
  'novita.loading': 'Ładowanie nowości…',
  'novita.open': '▼ otwórz',
  'novita.close': '▲ zamknij',
  'novita.g1': 'Zawody wokół Ciebie',
  'novita.g2': 'Społeczność i zaufanie',
  'novita.g3': 'Pomoc i rozwój',
  'novita.g4': 'Życie na budowie',
  'novita.g5': 'Ceny, wspomnienia i podróże',
  'novita.f.mappa': 'Znajdź zawód w Twojej okolicy',
  'novita.f.prima-dopo': 'Przed i Po',
  'novita.f.mercatino': 'Targ narzędzi',
  'novita.f.bacheca': 'Tablica ofert pracy',
  'novita.f.lavoratore-mese': 'Pracownik miesiąca',
  'novita.f.trucco': 'Sztuczka zawodu',
  'novita.f.chiedi': 'Zapytaj zawód',
  'novita.f.badge': 'Odznaka „Zweryfikowany zawód”',
  'novita.f.gruppi': 'Grupy według zawodu i miasta',
  'novita.f.traduzione': 'Automatyczne tłumaczenie postów',
  'novita.f.recensioni': 'Opinie pracowników',
  'novita.f.scambio-turni': 'Zamiana zmian',
  'novita.f.sos': 'SOS zawodu',
  'novita.f.cv': 'CV pracownika',
  'novita.f.sfida-nazioni': 'Wyzwanie narodów',
  'novita.f.radio': 'Radio zmiany',
  'novita.f.passaparola': 'Poczta pantoflowa',
  'novita.f.impara': 'Naucz się zawodu',
  'novita.f.turno-notte': 'Nocna zmiana',
  'novita.f.maestro': 'Mistrz i uczeń',
  'novita.f.traduttore-cantiere': 'Tłumacz budowy',
  'novita.f.padre-figlio': 'Z ojca na syna',
  'novita.f.fiera': 'Targi zawodów',
  'novita.f.pausa': 'Przerwa',
  'novita.f.listino': 'Uczciwy cennik',
  'novita.f.foto-turno': 'Zdjęcie zmiany',
  'novita.f.trova-collega': 'Znajdź kolegę',
  'novita.f.muro-anni': 'Ściana lat',
  'novita.f.meteo': 'Alert pogodowy dla pracowników',
  'novita.f.viaggia': 'Podróżuj i pracuj',
  'tr.from': 'Z',
  'tr.to': 'Na',
  'tr.swap': '⇄ Zamień języki',
  'tr.text': 'Tekst',
  'tr.textPh': 'Wpisz tutaj tekst do przetłumaczenia',
  'tr.translate': 'Przetłumacz',
  'tr.dictate': '🎤 Podyktuj tekst',
  'tr.speak': '🔊 Powiedz na głos',
  'tr.working': 'Tłumaczenie…',
  'tr.note': 'Bezpłatne tłumaczenie w {count} językach, w obie strony. Jeśli para nie jest dostępna w bezpłatnych usługach, powiemy Ci tutaj: żadnych wymyślonych tłumaczeń.',
  'tr.voiceMissing': 'To urządzenie nie ma głosu dla {lang}: poproś o przeczytanie przetłumaczonego tekstu powyżej.',
  'profile.title': 'Ja i bezpieczeństwo',
  'profile.account': 'Twoje konto',
  'profile.notifications': 'Powiadomienia',
  'profile.name': 'Wyświetlana nazwa',
  'profile.namePh': 'Nazwa, którą chcesz pokazywać',
  'profile.occupation': 'Zawód lub inny zawód',
  'profile.occupationPh': 'Dowolny zawód świata',
  'profile.bio': 'Prezentacja',
  'profile.bioPh': 'Krótko opowiedz o swojej pracy',
  'profile.saveLocal': 'Zapisz lokalną kartę',
  'profile.moderation': 'Moderacja i ochrona',
  'profile.moderationText': 'Każdy moment będzie miał zgłaszanie i blokowanie użytkowników. W tej wersji demo zgłoszenia zostają lokalnie; przed startem potrzebne będą backend, ludzka weryfikacja, czasy odpowiedzi i rejestr decyzji.',
  'profile.reports': 'Lokalne zgłoszenia:',
  'profile.blocked': 'Zablokowane profile:',
  'profile.unblock': 'Odblokuj wszystkie profile demo',
  'profile.danger': 'Dane i konto',
  'profile.dangerText': 'Ten przycisk usuwa tylko dane zapisane na tym urządzeniu (lokalne momenty i ustawienia). Konto chmurowe Mani nel Mondo usuwa się powyżej przyciskiem „Usuń konto”: to dwie osobne rzeczy.',
  'profile.deleteLocal': 'Usuń moje dane lokalne',
  'profile.privacy': 'Prywatność, szkic',
  'profile.terms': 'Regulamin i zasady społeczności, szkic',
  'profile.language': 'Język aplikacji',
  'profile.languageNote': 'Aplikacja startuje w języku Twojego telefonu; tutaj możesz go zmienić. Jeśli język nie jest jeszcze przetłumaczony, zostaje włoski.',
  'account.none': 'Nie masz jeszcze konta na tym urządzeniu. Utwórz je, aby mieć swój profil.',
  'account.cloud': 'konto chmurowe Mani nel Mondo',
  'account.local': 'konto lokalne na tym urządzeniu',
  'account.saveProfile': 'Zapisz profil konta',
  'account.logout': 'Wyloguj się',
  'account.delete': 'Usuń konto',
  'account.saved': 'Profil konta zapisany.',
  'account.loggedOut': 'Wylogowałeś się.',
  'notif.new': '{count} nowe',
  'notif.markAll': 'Oznacz wszystkie jako przeczytane',
  'notif.empty': 'Brak powiadomień. Gdy kolega, którego obserwujesz, nada na żywo, znajdziesz to tutaj.',
  'report.title': 'Zgłoś treść',
  'report.reason': 'Powód',
  'report.r1': 'Dane osobowe lub firmowe',
  'report.r2': 'Osoba sfilmowana bez zgody',
  'report.r3': 'Niebezpieczna treść',
  'report.r4': 'Obraza lub dyskryminacja',
  'report.r5': 'Spam lub oszustwo',
  'report.r6': 'Inne',
  'report.submit': 'Wyślij lokalne zgłoszenie'
};

const UI_STRINGS_TR = {
  'app.tagline': 'Tüm meslekler · Tüm ülkeler',
  'app.connecting': 'Bağlanıyor…',
  'app.connectingLong': 'Mani nel Mondo’ya bağlanılıyor…',
  'app.retry': 'Bağlantıyı yeniden dene',
  'common.back': '← Geri',
  'common.send': 'Gönder',
  'nav.moments': 'Anlar',
  'nav.live': 'Canlı',
  'nav.people': 'Kişiler',
  'nav.create': 'Paylaş',
  'nav.novita': 'Yenilikler',
  'nav.profile': 'Ben',
  'feed.title': 'İşten anlar',
  'feed.intro': 'Kısa videolar, duygular ve gerçek iş günleri. Mani nel Mondo hesabınla içeriğin bulutta eşitlenir: sadece bu telefonda kalmaz.',
  'feed.showcase': 'Vitrin',
  'feed.showcaseSub': 'Mani nel Mondo’nun dünyası, işlevler yörüngede',
  'feed.stories': 'Hikayeler',
  'feed.storiesSub': 'Kısa fotoğraf ve videolar: 24 saat sonra kaybolur',
  'feed.search': 'Akışta ara',
  'feed.searchPh': 'Meslek, ülke, şehir veya duygu',
  'feed.loading': 'Mani nel Mondo yükleniyor…',
  'people.title': 'Kişiler ve kataloglar',
  'people.intro': 'Profiller, meslekler ve ülkeler arasında ara. İşin listede yoksa "Başka meslek" kısmına yazabilirsin.',
  'people.search': 'Kişi, meslek veya ülke ara',
  'people.searchPh': 'Örnek: benzin istasyonu görevlisi, İtalya, denizci',
  'people.tabPeople': 'Kişiler',
  'people.tabOccupations': 'Meslekler',
  'people.tabCountries': 'Ülkeler',
  'live.title': 'Canlı yayınlar',
  'live.intro': 'Meslektaşların için canlı yayına geç: seni takip edenler "meslektaş canlıda" bildirimini alır. Yayın gerçektir: Agora yayın sağlayıcısıyla video, gerçek zamanlı yorumlar.',
  'live.formTitle': 'Yayın başlığı',
  'live.formTitlePh': 'Örnek: Hızlı kaynak kursu',
  'live.go': '🔴 Canlı yayına geç',
  'live.none': 'Şu anda canlı yayın yok.',
  'live.followers': 'Bu cihazdaki takipçilerin: {count}. Canlı yayına geçtiğinde "meslektaş canlıda" bildirimini alırlar.',
  'live.comments': 'Yayın yorumları',
  'live.noComments': 'Henüz yorum yok.',
  'live.commentPh': 'Yayına bir yorum yaz',
  'live.end': 'Yayını bitir',
  'live.ended': 'Yayın sona erdi.',
  'live.badge': '🔴 CANLI',
  'live.badgeSim': '🔴 CANLI (simülasyon)',
  'live.startedAt': '{time} başladı',
  'live.captions': 'Çevrilmiş altyazılar',
  'live.hostLang': 'Konuştuğun dil',
  'live.captionsHelp': 'Cihazının ses tanıması söylediklerini yazıya döker: izleyiciler bunu kendi dillerine çevrilmiş olarak okur. Ses tanıması olan bir cihaz gerekir (ör. Chrome); yoksa sana söyleriz.',
  'live.captionOn': '🎙 Otomatik altyazıyı aç',
  'live.captionOff': '⏹ Otomatik altyazıyı kapat',
  'live.viewerLang': 'Senin dilinde altyazı',
  'live.captionsWaiting': 'Altyazı açık: sunucunun konuşması bekleniyor…',
  'login.title': 'Giriş yap',
  'login.intro': 'Mani nel Mondo hesabınla giriş yap: profil, anlar, hikayeler ve yayınlar bulutta eşitlenir, her cihazda aynı hesap.',
  'form.email': 'E-posta',
  'form.emailPh': 'ad@ornek.com',
  'form.password': 'Şifre',
  'login.submit': 'Giriş yap',
  'login.toRegister': 'Hesabın yok mu? Kaydol',
  'register.title': 'Hesabını oluştur',
  'register.intro': 'Şifreyi Firebase Authentication yönetir: asla düz metin olarak saklanmaz ve hesap sunucu tarafında korunur.',
  'form.name': 'Ad ve soyad',
  'register.namePh': 'Örnek: Ahmet Yılmaz',
  'form.occupation': 'Meslek',
  'register.occupationPh': 'Mesleğini seç veya yaz',
  'form.country': 'Ülke',
  'register.countryPh': 'Ülkeni seç',
  'register.passwordPh': 'En az 8 karakter',
  'form.passwordConfirm': 'Şifreyi tekrarla',
  'register.submit': 'Hesap oluştur',
  'register.toLogin': 'Zaten hesabın var mı? Giriş yap',
  'create.title': 'Bir an paylaş',
  'create.storyTitle': 'Bir hikaye oluştur',
  'create.storyIntro': 'Kısa fotoğraf veya video (en fazla 120 saniye): 24 saat görünür, sonra kaybolur.',
  'create.file': 'Kısa fotoğraf veya video',
  'create.caption': 'Hikaye metni',
  'create.captionPh': 'Örnek: Vardiya başlıyor!',
  'create.publishStory': 'Hikayeyi yayınla (24 saat)',
  'create.name': 'Adın veya takma adın',
  'create.namePh': 'Örnek: Ahmet',
  'create.occupationPh': 'Bir meslek seç veya yaz',
  'create.otherOccupation': 'Başka meslek, senin yazdığın',
  'create.otherOccupationPh': 'İşini bulamazsan buraya yaz',
  'create.countryPh': '249 ülke ve bölge arasında ara',
  'create.city': 'Şehir veya bölge',
  'create.cityPh': 'Ev adresini yazma',
  'create.scene': 'Sahne',
  'create.emotion': 'Duygu',
  'create.momentTitle': 'Başlık',
  'create.momentTitlePh': 'Örnek: Son palet yerleştirildi',
  'create.story': 'Kısa hikaye',
  'create.storyPh': 'Bugün işte ne oldu?',
  'create.video': 'Telefondan video, yalnızca yerel önizleme',
  'create.safety': 'Güvenlik kuralları',
  'create.confirmRules': 'Bu kurallara uyacağımı onaylıyorum.',
  'create.saveMoment': 'Yerel anı kaydet',
  'scene.office': 'Ofis',
  'scene.warehouse': 'Depo',
  'scene.workshop': 'Atölye',
  'scene.factory': 'Fabrika',
  'scene.kitchen': 'Mutfak',
  'scene.ship': 'Gemi',
  'scene.street': 'Sokak',
  'scene.taxi': 'Taksi',
  'scene.country': 'Kırsal',
  'scene.hospital': 'Hastane',
  'scene.gasstation': 'Benzin istasyonu',
  'scene.uniform': 'Üniforma',
  'scene.lab': 'Laboratuvar',
  'scene.shop': 'Mağaza',
  'scene.school': 'Okul',
  'scene.other': 'Başka iş yeri',
  'emotion.pride': 'Gurur',
  'emotion.joy': 'Sevinç',
  'emotion.calm': 'Sakinlik',
  'emotion.effort': 'Emek',
  'emotion.team': 'Ekip',
  'emotion.courage': 'Cesaret',
  'emotion.care': 'Özen',
  'emotion.freedom': 'Özgürlük',
  'emotion.roots': 'Kökler',
  'novita.title': 'Yenilikler — 30 ek işlev',
  'novita.intro': 'Mani nel Mondo sadece video ve canlı yayın değil: burada mesleklerin hizmetleri var. Açmak için bir işleve dokun; paylaştıkların tüm üyeler için bulutta eşitlenir.',
  'novita.loading': 'Yenilikler yükleniyor…',
  'novita.open': '▼ aç',
  'novita.close': '▲ kapat',
  'novita.g1': 'Etrafındaki meslekler',
  'novita.g2': 'Topluluk ve güven',
  'novita.g3': 'Yardım ve gelişim',
  'novita.g4': 'Şantiye hayatı',
  'novita.g5': 'Fiyatlar, anılar ve seyahatler',
  'novita.f.mappa': 'Yakınında bir meslek bul',
  'novita.f.prima-dopo': 'Önce ve Sonra',
  'novita.f.mercatino': 'Alet pazarı',
  'novita.f.bacheca': 'İş panosu',
  'novita.f.lavoratore-mese': 'Ayın işçisi',
  'novita.f.trucco': 'Mesleğin püf noktası',
  'novita.f.chiedi': 'Bir mesleğe sor',
  'novita.f.badge': '"Doğrulanmış Meslek" rozeti',
  'novita.f.gruppi': 'Meslek ve şehre göre gruplar',
  'novita.f.traduzione': 'Gönderilerin otomatik çevirisi',
  'novita.f.recensioni': 'İşçi yorumları',
  'novita.f.scambio-turni': 'Vardiya değişimi',
  'novita.f.sos': 'Meslek SOS',
  'novita.f.cv': 'İşçinin CV’si',
  'novita.f.sfida-nazioni': 'Uluslar meydan okuması',
  'novita.f.radio': 'Vardiya Radyosu',
  'novita.f.passaparola': 'Kulaktan kulağa',
  'novita.f.impara': 'Bir Meslek Öğren',
  'novita.f.turno-notte': 'Gece Vardiyası',
  'novita.f.maestro': 'Usta ve Çırak',
  'novita.f.traduttore-cantiere': 'Şantiye Çevirmeni',
  'novita.f.padre-figlio': 'Babadan Oğula',
  'novita.f.fiera': 'Meslekler Fuarı',
  'novita.f.pausa': 'Mola',
  'novita.f.listino': 'Dürüst Fiyat Listesi',
  'novita.f.foto-turno': 'Vardiya Fotoğrafı',
  'novita.f.trova-collega': 'Bir Meslektaş Bul',
  'novita.f.muro-anni': 'Yıllar Duvarı',
  'novita.f.meteo': 'İşçiler için Hava Uyarısı',
  'novita.f.viaggia': 'Seyahat Et ve Çalış',
  'tr.from': 'Kimden',
  'tr.to': 'Kime',
  'tr.swap': '⇄ Dilleri değiştir',
  'tr.text': 'Metin',
  'tr.textPh': 'Çevrilecek metni buraya yaz',
  'tr.translate': 'Çevir',
  'tr.dictate': '🎤 Metni söyle',
  'tr.speak': '🔊 Sesli söyle',
  'tr.working': 'Çevriliyor…',
  'tr.note': '{count} dilde ücretsiz çeviri, iki yönde de. Bir çift ücretsiz hizmetlerde yoksa burada söyleriz: uydurma çeviri yok.',
  'tr.voiceMissing': 'Bu cihazda {lang} için ses yok: yukarıdaki çevrilmiş metni okut.',
  'profile.title': 'Ben ve güvenlik',
  'profile.account': 'Hesabın',
  'profile.notifications': 'Bildirimler',
  'profile.name': 'Görünen ad',
  'profile.namePh': 'Göstermek istediğin ad',
  'profile.occupation': 'Meslek veya başka meslek',
  'profile.occupationPh': 'Dünyanın her mesleği',
  'profile.bio': 'Tanıtım',
  'profile.bioPh': 'İşini kısaca anlat',
  'profile.saveLocal': 'Yerel kartı kaydet',
  'profile.moderation': 'Moderasyon ve koruma',
  'profile.moderationText': 'Her anda şikayet ve kullanıcı engelleme olacak. Bu demoda şikayetler yerelde kalır; lansmandan önce arka uç, insan incelemesi, yanıt süreleri ve karar kaydı gerekir.',
  'profile.reports': 'Yerel şikayetler:',
  'profile.blocked': 'Engellenen profiller:',
  'profile.unblock': 'Tüm demo profillerin engelini kaldır',
  'profile.danger': 'Veriler ve hesap',
  'profile.dangerText': 'Bu düğme yalnızca bu cihazda kayıtlı verileri (yerel anlar ve ayarlar) siler. Mani nel Mondo bulut hesabı yukarıda "Hesabı sil" ile silinir: ikisi ayrı şeylerdir.',
  'profile.deleteLocal': 'Yerel verilerimi sil',
  'profile.privacy': 'Gizlilik, taslak',
  'profile.terms': 'Şartlar ve topluluk kuralları, taslak',
  'profile.language': 'Uygulama dili',
  'profile.languageNote': 'Uygulama telefonunun diliyle başlar; buradan değiştirebilirsin. Bir dil henüz çevrilmemişse İtalyanca kalır.',
  'account.none': 'Bu cihazda henüz hesabın yok. Profilin için bir tane oluştur.',
  'account.cloud': 'Mani nel Mondo bulut hesabı',
  'account.local': 'bu cihazdaki yerel hesap',
  'account.saveProfile': 'Hesap profilini kaydet',
  'account.logout': 'Çıkış yap',
  'account.delete': 'Hesabı sil',
  'account.saved': 'Hesap profili kaydedildi.',
  'account.loggedOut': 'Çıkış yaptın.',
  'notif.new': '{count} yeni',
  'notif.markAll': 'Tümünü okundu işaretle',
  'notif.empty': 'Bildirim yok. Takip ettiğin bir meslektaş canlı yayına geçtiğinde burada bulursun.',
  'report.title': 'İçeriği şikayet et',
  'report.reason': 'Neden',
  'report.r1': 'Kişisel veya şirket verileri',
  'report.r2': 'İzni olmadan çekilmiş kişi',
  'report.r3': 'Tehlikeli içerik',
  'report.r4': 'Hakaret veya ayrımcılık',
  'report.r5': 'Spam veya dolandırıcılık',
  'report.r6': 'Diğer',
  'report.submit': 'Yerel şikayeti gönder'
};

const UI_STRINGS_UK = {
  'app.tagline': 'Усі професії · Усі країни',
  'app.connecting': 'Підключення…',
  'app.connectingLong': 'Підключення до Mani nel Mondo…',
  'app.retry': 'Повторити підключення',
  'common.back': '← Назад',
  'common.send': 'Надіслати',
  'nav.moments': 'Моменти',
  'nav.live': 'Ефіри',
  'nav.people': 'Люди',
  'nav.create': 'Опублікувати',
  'nav.novita': 'Нове',
  'nav.profile': 'Я',
  'feed.title': 'Моменти з роботи',
  'feed.intro': 'Короткі відео, емоції та справжні робочі дні. З вашим обліковим записом Mani nel Mondo контент синхронізується у хмарі: він не залишається лише на цьому телефоні.',
  'feed.showcase': 'Вітрина',
  'feed.showcaseSub': 'Світ Mani nel Mondo, а функції обертаються по орбіті',
  'feed.stories': 'Історії',
  'feed.storiesSub': 'Короткі фото й відео: зникають через 24 години',
  'feed.search': 'Пошук у стрічці',
  'feed.searchPh': 'Професія, країна, місто або емоція',
  'feed.loading': 'Завантаження Mani nel Mondo…',
  'people.title': 'Люди та каталоги',
  'people.intro': 'Шукайте серед профілів, професій і країн. Якщо вашої роботи немає, ви зможете вписати її в «Інша професія».',
  'people.search': 'Пошук людей, професій або країн',
  'people.searchPh': 'Приклад: заправник, Італія, моряк',
  'people.tabPeople': 'Люди',
  'people.tabOccupations': 'Професії',
  'people.tabCountries': 'Країни',
  'live.title': 'Прямі ефіри',
  'live.intro': 'Виходьте в ефір для колег: ваші підписники отримають сповіщення «колега в ефірі». Ефір справжній: відео через провайдера Agora, коментарі в реальному часі.',
  'live.formTitle': 'Назва ефіру',
  'live.formTitlePh': 'Приклад: Швидкий курс зварювання',
  'live.go': '🔴 Вийти в ефір',
  'live.none': 'Зараз ефірів немає.',
  'live.followers': 'Ваші підписники на цьому пристрої: {count}. Коли ви виходите в ефір, вони отримують сповіщення «колега в ефірі».',
  'live.comments': 'Коментарі до ефіру',
  'live.noComments': 'Коментарів ще немає.',
  'live.commentPh': 'Напишіть коментар до ефіру',
  'live.end': 'Завершити ефір',
  'live.ended': 'Ефір завершено.',
  'live.badge': '🔴 В ЕФІРІ',
  'live.badgeSim': '🔴 В ЕФІРІ (симуляція)',
  'live.startedAt': 'початок о {time}',
  'live.captions': 'Перекладені субтитри',
  'live.hostLang': 'Мова, якою ви говорите',
  'live.captionsHelp': 'Розпізнавання мовлення вашого пристрою записує те, що ви кажете: глядачі читають це в перекладі своєю мовою. Потрібен пристрій із розпізнаванням мовлення (напр. Chrome); якщо його немає, ми вам скажемо.',
  'live.captionOn': '🎙 Увімкнути автоматичні субтитри',
  'live.captionOff': '⏹ Вимкнути автоматичні субтитри',
  'live.viewerLang': 'Субтитри вашою мовою',
  'live.captionsWaiting': 'Субтитри ввімкнено: чекаємо, поки ведучий заговорить…',
  'login.title': 'Увійти',
  'login.intro': 'Увійдіть з обліковим записом Mani nel Mondo: профіль, моменти, історії та ефіри синхронізуються у хмарі, один запис на кожному пристрої.',
  'form.email': 'Ел. пошта',
  'form.emailPh': 'name@example.ua',
  'form.password': 'Пароль',
  'login.submit': 'Увійти',
  'login.toRegister': 'Немає запису? Зареєструйтеся',
  'register.title': 'Створіть обліковий запис',
  'register.intro': 'Паролем керує Firebase Authentication: він ніколи не зберігається у відкритому вигляді, а запис захищено на сервері.',
  'form.name': 'Ім’я та прізвище',
  'register.namePh': 'Приклад: Іван Іваненко',
  'form.occupation': 'Професія',
  'register.occupationPh': 'Виберіть або напишіть вашу професію',
  'form.country': 'Країна',
  'register.countryPh': 'Виберіть вашу країну',
  'register.passwordPh': 'Щонайменше 8 символів',
  'form.passwordConfirm': 'Повторіть пароль',
  'register.submit': 'Створити запис',
  'register.toLogin': 'Уже маєте запис? Увійти',
  'create.title': 'Опублікувати момент',
  'create.storyTitle': 'Створити історію',
  'create.storyIntro': 'Коротке фото або відео (максимум 120 секунд): видно 24 години, потім зникає.',
  'create.file': 'Коротке фото або відео',
  'create.caption': 'Текст історії',
  'create.captionPh': 'Приклад: Зміна починається!',
  'create.publishStory': 'Опублікувати історію (24 години)',
  'create.name': 'Ваше ім’я або прізвисько',
  'create.namePh': 'Приклад: Іван',
  'create.occupationPh': 'Виберіть або напишіть будь-яку професію',
  'create.otherOccupation': 'Інша професія, написана вами',
  'create.otherOccupationPh': 'Якщо не знайшли свою роботу, напишіть її тут',
  'create.countryPh': 'Пошук серед 249 країн і територій',
  'create.city': 'Місто або район',
  'create.cityPh': 'Не вказуйте домашню адресу',
  'create.scene': 'Сцена',
  'create.emotion': 'Емоція',
  'create.momentTitle': 'Заголовок',
  'create.momentTitlePh': 'Приклад: Останній піддон прибрано',
  'create.story': 'Коротка розповідь',
  'create.storyPh': 'Що сталося сьогодні на роботі?',
  'create.video': 'Відео з телефону, лише локальний перегляд',
  'create.safety': 'Правила безпеки',
  'create.confirmRules': 'Підтверджую, що дотримуватимуся цих правил.',
  'create.saveMoment': 'Зберегти локальний момент',
  'scene.office': 'Офіс',
  'scene.warehouse': 'Склад',
  'scene.workshop': 'Майстерня',
  'scene.factory': 'Завод',
  'scene.kitchen': 'Кухня',
  'scene.ship': 'Судно',
  'scene.street': 'Вулиця',
  'scene.taxi': 'Таксі',
  'scene.country': 'Сільська місцевість',
  'scene.hospital': 'Лікарня',
  'scene.gasstation': 'Заправка',
  'scene.uniform': 'Форма',
  'scene.lab': 'Лабораторія',
  'scene.shop': 'Магазин',
  'scene.school': 'Школа',
  'scene.other': 'Інше робоче місце',
  'emotion.pride': 'Гордість',
  'emotion.joy': 'Радість',
  'emotion.calm': 'Спокій',
  'emotion.effort': 'Зусилля',
  'emotion.team': 'Команда',
  'emotion.courage': 'Сміливість',
  'emotion.care': 'Турбота',
  'emotion.freedom': 'Свобода',
  'emotion.roots': 'Коріння',
  'novita.title': 'Нове — 30 додаткових функцій',
  'novita.intro': 'Mani nel Mondo — це не лише відео та ефіри: тут послуги професій. Натисніть функцію, щоб відкрити її; те, що ви публікуєте, синхронізується у хмарі для всіх учасників.',
  'novita.loading': 'Завантаження нових функцій…',
  'novita.open': '▼ відкрити',
  'novita.close': '▲ закрити',
  'novita.g1': 'Професії навколо вас',
  'novita.g2': 'Спільнота і довіра',
  'novita.g3': 'Допомога і зростання',
  'novita.g4': 'Життя на об’єкті',
  'novita.g5': 'Ціни, спогади та подорожі',
  'novita.f.mappa': 'Знайти професію поруч із вами',
  'novita.f.prima-dopo': 'До і Після',
  'novita.f.mercatino': 'Ринок інструментів',
  'novita.f.bacheca': 'Дошка вакансій',
  'novita.f.lavoratore-mese': 'Працівник місяця',
  'novita.f.trucco': 'Прийом професії',
  'novita.f.chiedi': 'Запитай професію',
  'novita.f.badge': 'Значок «Перевірена професія»',
  'novita.f.gruppi': 'Групи за професіями та містами',
  'novita.f.traduzione': 'Автопереклад публікацій',
  'novita.f.recensioni': 'Відгуки працівників',
  'novita.f.scambio-turni': 'Обмін змінами',
  'novita.f.sos': 'SOS професії',
  'novita.f.cv': 'Резюме працівника',
  'novita.f.sfida-nazioni': 'Виклик націй',
  'novita.f.radio': 'Радіо зміни',
  'novita.f.passaparola': 'Сарафанне радіо',
  'novita.f.impara': 'Вивчи професію',
  'novita.f.turno-notte': 'Нічна зміна',
  'novita.f.maestro': 'Майстер і учень',
  'novita.f.traduttore-cantiere': 'Перекладач на об’єкті',
  'novita.f.padre-figlio': 'Від батька до сина',
  'novita.f.fiera': 'Ярмарок професій',
  'novita.f.pausa': 'Перерва',
  'novita.f.listino': 'Чесний прайс-лист',
  'novita.f.foto-turno': 'Фото зміни',
  'novita.f.trova-collega': 'Знайти колегу',
  'novita.f.muro-anni': 'Стіна років',
  'novita.f.meteo': 'Погодне попередження для працівників',
  'novita.f.viaggia': 'Подорожуй і працюй',
  'tr.from': 'З',
  'tr.to': 'На',
  'tr.swap': '⇄ Поміняти мови',
  'tr.text': 'Текст',
  'tr.textPh': 'Напишіть тут текст для перекладу',
  'tr.translate': 'Перекласти',
  'tr.dictate': '🎤 Продиктувати текст',
  'tr.speak': '🔊 Вимовити вголос',
  'tr.working': 'Перекладаю…',
  'tr.note': 'Безкоштовний переклад {count} мовами, в обидва боки. Якщо пара недоступна у безкоштовних сервісах, ми скажемо тут: жодних вигаданих перекладів.',
  'tr.voiceMissing': 'На цьому пристрої немає голосу для {lang}: попросіть прочитати перекладений текст вище.',
  'profile.title': 'Я і безпека',
  'profile.account': 'Ваш обліковий запис',
  'profile.notifications': 'Сповіщення',
  'profile.name': 'Відображуване ім’я',
  'profile.namePh': 'Ім’я, яке ви хочете показувати',
  'profile.occupation': 'Професія або інша професія',
  'profile.occupationPh': 'Будь-яка професія світу',
  'profile.bio': 'Про себе',
  'profile.bioPh': 'Коротко розкажіть про вашу роботу',
  'profile.saveLocal': 'Зберегти локальну картку',
  'profile.moderation': 'Модерація та захист',
  'profile.moderationText': 'У кожного моменту будуть скарги та блокування користувачів. У цій демо-версії скарги залишаються локально; перед запуском потрібні бекенд, людська перевірка, строки відповіді та журнал рішень.',
  'profile.reports': 'Локальні скарги:',
  'profile.blocked': 'Заблоковані профілі:',
  'profile.unblock': 'Розблокувати всі демо-профілі',
  'profile.danger': 'Дані та запис',
  'profile.dangerText': 'Ця кнопка видаляє лише дані, збережені на цьому пристрої (локальні моменти та налаштування). Хмарний запис Mani nel Mondo видаляється вище кнопкою «Видалити запис»: це дві різні речі.',
  'profile.deleteLocal': 'Видалити мої локальні дані',
  'profile.privacy': 'Конфіденційність, чернетка',
  'profile.terms': 'Умови та правила спільноти, чернетка',
  'profile.language': 'Мова застосунку',
  'profile.languageNote': 'Застосунок запускається мовою вашого телефону; тут її можна змінити. Якщо мову ще не перекладено, залишиться італійська.',
  'account.none': 'У вас ще немає запису на цьому пристрої. Створіть його, щоб мати профіль.',
  'account.cloud': 'хмарний запис Mani nel Mondo',
  'account.local': 'локальний запис на цьому пристрої',
  'account.saveProfile': 'Зберегти профіль запису',
  'account.logout': 'Вийти із запису',
  'account.delete': 'Видалити запис',
  'account.saved': 'Профіль запису збережено.',
  'account.loggedOut': 'Ви вийшли із запису.',
  'notif.new': '{count} нових',
  'notif.markAll': 'Позначити всі як прочитані',
  'notif.empty': 'Сповіщень немає. Коли колега, на якого ви підписані, вийде в ефір, ви знайдете це тут.',
  'report.title': 'Поскаржитися на контент',
  'report.reason': 'Причина',
  'report.r1': 'Особисті або корпоративні дані',
  'report.r2': 'Людина знята без згоди',
  'report.r3': 'Небезпечний контент',
  'report.r4': 'Образи або дискримінація',
  'report.r5': 'Спам або шахрайство',
  'report.r6': 'Інше',
  'report.submit': 'Надіслати локальну скаргу'
};

// Assemblaggio delle tabelle per codice lingua di interfaccia.
const UI_STRINGS = {
  it: UI_STRINGS_IT,
  en: UI_STRINGS_EN,
  es: UI_STRINGS_ES,
  fr: UI_STRINGS_FR,
  de: UI_STRINGS_DE,
  pt: UI_STRINGS_PT,
  ja: UI_STRINGS_JA,
  'zh-CN': UI_STRINGS_ZH,
  ar: UI_STRINGS_AR,
  ru: UI_STRINGS_RU,
  ko: UI_STRINGS_KO,
  nl: UI_STRINGS_NL,
  pl: UI_STRINGS_PL,
  tr: UI_STRINGS_TR,
  uk: UI_STRINGS_UK
};

;




















const STORAGE_KEY = 'mani-nel-mondo-v1';
const defaultState = { moments: [], reactedIds: [], comments: {}, reports: [], blockedIds: [], profile: {} };
let state = loadState();

// Lingua dell'INTERFACCIA (src/i18n.js): parte dalla lingua del
// telefono (navigator.language), ripiego in italiano; la scelta a
// mano nella sezione «Io» viene salvata e vince sul dispositivo.
let uiLang = resolveUiLanguage({
  stored: (() => { try { return localStorage.getItem(UI_STORAGE_KEY); } catch { return null; } })(),
  navLanguage: typeof navigator !== 'undefined' ? navigator.language : ''
});
function t(key, params) { return translateUi(key, uiLang, params); }
function featureUiName(feature) {
  const key = `novita.f.${feature.key}`;
  const localized = translateUi(key, uiLang);
  return localized === key ? feature.name : localized;
}
function applyUiLanguage() {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = uiLang;
  document.documentElement.dir = uiLanguageDirection(uiLang);
  applyUiStrings(document, uiLang);
  const select = $('#ui-lang-select');
  if (select) {
    select.innerHTML = UI_LANGUAGES.map(entry => `<option value="${entry.code}">${escapeHtml(entry.name)}</option>`).join('');
    select.value = uiLang;
  }
}
let catalogMode = 'people';
let reportTarget = null;
let videoObjectUrl = null;
let currentView = 'feed';
let navigationStack = createNavigation('feed');
let applyingHistory = false;

const $ = selector => document.querySelector(selector);
const escapeHtml = value => String(value ?? '').replace(/[&<>'"]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[char]));

// Servizi della versione definitiva: account, archivio dati unico,
// video, storie e dirette. Si parte con gli adapter locali (sincroni);
// se il backend cloud si attiva, i riferimenti qui sotto vengono
// sostituiti con i servizi cloud (asincroni) appena sono pronti. Le
// schermate attendono sempre i servizi con await: con gli adapter
// locali il risultato non cambia, con Firestore le risposte arrivano
// dalla rete e vanno aspettate.
const localDataStore = createDataStore();
// Spazio foto/video esterno (Cloudinary, config in media.js): se è
// configurato, video e storie vengono caricati davvero fuori dal
// dispositivo; altrimenti i servizi dichiarano l'errore e i file
// restano locali.
const mediaStorageAdapter = (() => {
  try { return isExternalMediaConfigured() ? createCloudinaryMediaStorage() : null; }
  catch { return null; }
})();
let accountService = createAccountService();
let mediaService = createMediaService(localDataStore, { storageAdapter: mediaStorageAdapter });
let storyService = createStoryService(localDataStore, { storageAdapter: mediaStorageAdapter });
let liveService = createLiveService(localDataStore, createAgoraStreamingProvider(), { pushSender: maniPushSender });
let novitaService = createNovitaService(localDataStore, { pushSender: maniPushSender });
let giftService = createGiftService(localDataStore);
let aiVideoService = createAiVideoService(localDataStore);
let chatService = createChatService(localDataStore);
let callService = createCallService(localDataStore);
let shopService = null;
let paymentsService = null;
function rebuildLocalShopService() {
  shopService = createShopService(localDataStore, { accountService, chatService });
  paymentsService = createPaymentsService(localDataStore, { chatService });
}
rebuildLocalShopService();

// Innesto cloud (Firebase): progetto «mani-nel-mondo» con Auth e
// Firestore attivi e configurazione vera in firebase-config.js.
// L'SDK è incluso nell'app (file in vendor/, caricati da index.html
// prima del bundle), quindi l'innesto NON dipende più dal
// caricamento da rete nella WebView Android. createBackendServices
// ritenta l'avvio alcune volte; se il cloud non risponde, l'app lo
// DICHIARA con un avviso e un pulsante «Riprova connessione» invece
// di ripiegare in silenzio nella demo locale. I contenuti di
// esempio (profili/momenti demo) si vedono SOLO in modalità locale
// dichiarata (configurazione cloud assente), mai con account cloud.
// Stati: 'connecting' (avvio), 'firebase' (cloud attivo),
// 'error' (cloud non raggiunto: avviso visibile), 'locale' (demo).
let cloudBackend = null;
let backendMode = isFirebaseConfigured(FIREBASE_CONFIG) ? 'connecting' : 'locale';
// Codice vero dell'ultimo fallimento di avvio cloud (dalla prova di
// rete in createBackendServices): mostrato nel banner come dettaglio
// tecnico, così un blocco si capisce subito invece di restare un
// generico «Senza connessione» (lezione del blocco del 2026-12-28).
let backendErrorDetail = '';
function isCloudActive() { return backendMode === 'firebase'; }
function demoContentVisible() { return backendMode === 'locale'; }

function updateBackendUi() {
  const badge = document.querySelector('#mode-badge');
  if (badge) {
    badge.textContent = backendMode === 'firebase' ? 'Cloud attivo'
      : backendMode === 'connecting' ? 'Connessione…'
      : backendMode === 'error' ? 'Senza connessione' : 'Demo locale';
  }
  const banner = document.querySelector('#backend-banner');
  const bannerText = document.querySelector('#backend-banner-text');
  const retry = document.querySelector('#backend-retry');
  if (banner && bannerText && retry) {
    if (backendMode === 'connecting') {
      banner.hidden = false;
      bannerText.textContent = 'Connessione a Mani nel Mondo in corso…';
      retry.hidden = true;
    } else if (backendMode === 'error') {
      banner.hidden = false;
      bannerText.textContent = 'Connessione al cloud non riuscita. Controlla la connessione Internet del telefono e riprova: senza cloud non vedi i contenuti degli altri iscritti.'
        + (backendErrorDetail ? ` Dettaglio tecnico: ${backendErrorDetail}` : '');
      retry.hidden = false;
    } else {
      banner.hidden = true;
    }
  }
}

// ---------------------------------------------------------------
// NOTIFICHE PUSH (release 1.3.2): il mittente best-effort passato
// ai servizi dirette/novità. Cerca il token del destinatario tra i
// profili (campo pushToken, salvato alla registrazione del suo
// dispositivo) e chiede al token server di spedire la push FCM.
// Senza token o senza credenziale FCM sul server non succede nulla:
// la notifica in app esiste già.
// ---------------------------------------------------------------
async function maniPushSender({ userId, title, body, data }) {
  let profiles = [];
  try {
    profiles = typeof accountService.listProfiles === 'function' ? await accountService.listProfiles() : [];
  } catch { profiles = []; }
  const tokens = pushTokensOf((profiles || []).filter(p => p.id === userId));
  if (!tokens.length) return { sent: 0 };
  return sendPushViaServer({ tokens, title, body, data });
}

let pushRegistrationStarted = false;
async function initPushRegistration() {
  if (pushRegistrationStarted) return;
  let user = null;
  try { user = accountService.currentUser(); } catch { user = null; }
  if (!user) return;
  pushRegistrationStarted = true;
  const result = await registerPushToken({
    saveToken: token => accountService.updateProfile({ pushToken: token })
  }).catch(() => ({ ok: false }));
  if (!result || !result.ok) pushRegistrationStarted = false;
}

async function bootBackend() {
  if (!isFirebaseConfigured(FIREBASE_CONFIG)) {
    backendMode = 'locale';
    updateBackendUi();
    return;
  }
  backendMode = 'connecting';
  backendErrorDetail = '';
  updateBackendUi();
  let backend = null;
  // probe: true = «Cloud attivo» SOLO dopo che una chiamata vera a
  // Firestore è riuscita, non basta l'inizializzazione dell'SDK
  // (regola fissata dopo il blocco registrazioni del 2026-12-28).
  try { backend = await createBackendServices({ config: FIREBASE_CONFIG, probe: true, pushSender: maniPushSender }); }
  catch { backend = null; }
  cloudBackend = backend;
  if (backend && backend.mode === 'firebase') {
    backendMode = 'firebase';
    accountService = backend.accountService;
    mediaService = backend.mediaService;
    storyService = backend.storyService;
    liveService = backend.liveService;
    novitaService = createNovitaService(backend.dataStore, { pushSender: maniPushSender });
    giftService = createGiftService(backend.dataStore);
    aiVideoService = createAiVideoService(backend.dataStore);
    chatService = createChatService(backend.dataStore);
    callService = createCallService(backend.dataStore);
    shopService = createShopService(backend.dataStore, { accountService, chatService });
    paymentsService = createPaymentsService(backend.dataStore, { chatService });
    // Ripristino sessione: quando Firebase segnala il login (anche
    // quello recuperato al riavvio dell'app), la schermata si
    // aggiorna da sola invece di restare ferma sull'accesso.
    if (typeof accountService.onSessionChange === 'function') {
      accountService.onSessionChange(() => { renderAll(); initPushRegistration(); });
    }
    // Prima del disegno finale si attende la PRIMA risoluzione
    // dell'autenticazione (sessione ripristinata o assente): così
    // la prima schermata stabile riflette già la sessione vera e
    // non mostra l'accesso a chi è già dentro. Un null transitorio
    // non forza mai un'uscita: qui si attende soltanto, e la
    // decisione resta quella dell'evento di sessione. Tetto di
    // attesa per non restare appesi se l'SDK non risponde: oltre
    // il tetto si disegna com'è, e l'evento di sessione — quando
    // arriva — aggiorna da solo (vedi renderAll).
    if (typeof accountService.whenSessionReady === 'function') {
      let timer = null;
      try {
        await Promise.race([
          accountService.whenSessionReady(),
          new Promise(resolve => {
            timer = setTimeout(resolve, 12000);
            if (timer && typeof timer.unref === 'function') timer.unref();
          })
        ]);
      } catch { /* attesa interrotta: si disegna com'è */ }
      finally { if (timer) clearTimeout(timer); }
    }
    initPushRegistration();
  } else {
    backendMode = 'error';
    backendErrorDetail = (backend && (backend.probeError || backend.fallback)) || '';
  }
  updateBackendUi();
  renderAll();
}
bootBackend();

// ------------------------------------------------------------------
// PONTE GOOGLE PLAY BILLING (release 1.3.0, solo app Android).
// Il plugin nativo Capacitor «ManiPlayBilling» (Java, libreria
// ufficiale Play Billing) viene adattato alla forma che il
// servizio monete si aspetta (src/live.js):
// globalThis.ManiPlayBilling.purchase(productId) deve risolvere
// { ok, purchaseToken }. Sul web il plugin non esiste: gli
// acquisti restano non disponibili, con il messaggio chiaro già
// previsto — Google Play vende solo dentro l'app Android.
// ------------------------------------------------------------------
function setupBillingBridge() {
  try {
    const native = globalThis.Capacitor?.Plugins?.ManiPlayBilling;
    if (!native || typeof native.purchase !== 'function') return false;
    globalThis.ManiPlayBilling = {
      purchase: productId => native.purchase({ productId }),
      finalize: purchaseToken => (typeof native.finalize === 'function'
        ? native.finalize({ purchaseToken })
        : Promise.resolve({ ok: false }))
    };
    return true;
  } catch { return false; }
}
setupBillingBridge();
let selectedVideoFile = null;
let selectedStoryFile = null;
let selectedStoryDuration = null;
let activeStoryId = null;
const storyObjectUrls = new Map();

function currentAccountId() { return accountService.currentUser()?.id || 'locale'; }
function currentDisplayName() {
  const user = accountService.currentUser();
  return user?.name || state.profile?.name || 'Io';
}
function currentOccupation() {
  const user = accountService.currentUser();
  return user?.occupation || state.profile?.occupation || '';
}
function currentCountry() {
  const user = accountService.currentUser();
  return user?.country || state.profile?.country || '';
}

// Regola di prodotto (decisione di Ivan del 2026-12-26): ACCESSO SOLO
// CON ISCRIZIONE. Chi non è autenticato vede solo le schermate di
// accesso e registrazione; le pagine legali pubbliche (privacy.html e
// termini.html) sono file separati, fuori da questa navigazione. Feed,
// profili, video, storie e dirette si vedono solo dopo l'accesso, con
// l'adapter locale come con Firebase Auth: il controllo è unico e usa
// currentUser() del servizio account attivo.
const PUBLIC_VIEWS = new Set(['login', 'register']);
function isAuthenticated() { return Boolean(accountService.currentUser()); }
function gatedView(view) {
  return isAuthenticated() || PUBLIC_VIEWS.has(view) ? view : 'login';
}

function loadState() {
  try { return sanitizeState(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')); }
  catch { return sanitizeState(defaultState); }
}
function saveState() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function toast(message) {
  const el = $('#toast'); el.textContent = message; el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2600);
}
function allMoments() {
  // I momenti dei profili di esempio esistono SOLO nella demo
  // locale dichiarata: con il cloud attivo (o in attesa di
  // connessione) il feed mostra solo contenuti veri.
  const examples = demoContentVisible()
    ? visibleProfiles(EXAMPLE_PROFILES, state).map(p => ({...p, title:p.story, localOnly:false}))
    : [];
  return [...state.moments, ...examples]
    .sort((a,b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
}


function currentNavigationEntry() {
  return navigationStack[navigationStack.length - 1] || { view: 'feed', catalogMode: 'people', modal: null };
}

function updateBackButton() {
  const button = $('#back-button');
  if (!button) return;
  const canGoBack = navigationStack.length > 1 || $('#report-dialog')?.open;
  button.disabled = !canGoBack;
  button.setAttribute('aria-disabled', String(!canGoBack));
}

function applyNavigationEntry(entry) {
  // Cancello della regola «accesso solo con iscrizione»: da sloggati
  // ogni schermata di contenuti richiesta viene mostrata come
  // schermata di accesso, e la barra di navigazione resta nascosta
  // (classe auth-locked sul body, regola in styles.css).
  currentView = gatedView(entry.view || 'feed');
  document.body.classList.toggle('auth-locked', !isAuthenticated());
  catalogMode = entry.catalogMode || 'people';
  document.querySelectorAll('.bottom-nav button').forEach(btn => btn.classList.toggle('selected', btn.dataset.view === currentView));
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === `view-${currentView}`));
  document.querySelectorAll('[data-catalog]').forEach(btn => btn.classList.toggle('selected', btn.dataset.catalog === catalogMode));
  const dialog = $('#report-dialog');
  if (entry.modal === 'report' && !dialog.open) dialog.showModal();
  if (!entry.modal && dialog.open) dialog.close();
  if (currentView === 'people') renderCatalog();
  if (currentView === 'messages') renderMessages();
  if (currentView !== 'messages') stopMessagesPolling();
  startPresenceLoops();
  updateBackButton();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateTo(entry, { replace = false } = {}) {
  const nextEntry = {
    view: entry.view || currentView,
    catalogMode: entry.catalogMode || catalogMode,
    modal: entry.modal || null
  };
  if (replace) {
    navigationStack = [...navigationStack.slice(0, -1), nextEntry];
    history.replaceState({ maniNavigation: true, depth: navigationStack.length - 1, entry: nextEntry }, '', `#${nextEntry.view}`);
  } else {
    const before = navigationStack.length;
    navigationStack = pushNavigation(navigationStack, nextEntry);
    if (navigationStack.length > before) {
      history.pushState({ maniNavigation: true, depth: navigationStack.length - 1, entry: nextEntry }, '', `#${nextEntry.view}`);
    }
  }
  applyNavigationEntry(nextEntry);
}

function goBackInternal() {
  const dialog = $('#report-dialog');
  if (dialog.open && currentNavigationEntry().modal !== 'report') {
    dialog.close();
    updateBackButton();
    return true;
  }
  if (navigationStack.length <= 1) return false;
  applyingHistory = true;
  history.back();
  return true;
}

window.__maniHandleAndroidBack = () => goBackInternal();

window.addEventListener('popstate', event => {
  const result = popNavigation(navigationStack);
  navigationStack = result.stack;
  const entry = event.state?.maniNavigation && event.state.entry ? event.state.entry : result.entry;
  // Keep the internal stack aligned with the browser/Android history entry.
  if (event.state?.maniNavigation && Number.isInteger(event.state.depth)) {
    navigationStack = navigationStack.slice(0, event.state.depth + 1);
    if (navigationStack.length === event.state.depth) navigationStack.push(entry);
    else navigationStack[event.state.depth] = entry;
  }
  applyingHistory = false;
  applyNavigationEntry(entry);
});

function renderStats() {
  $('#stats').innerHTML = [
    `${OCCUPATIONS.length} mestieri in catalogo`,
    `${COUNTRIES.length} Paesi e territori`,
    'Altro mestiere sempre possibile',
    'Video reali solo dopo backend e moderazione'
  ].map(x => `<span>${escapeHtml(x)}</span>`).join('');
}

// Hashtag cliccabili nei testi del feed (release 1.3.2): il testo
// viene prima messo in sicurezza, poi i #tag diventano pulsanti.
let activeHashtag = '';
function hashtagHtml(text) {
  return escapeHtml(text).replace(/#([\p{L}\p{N}_]{2,40})/gu,
    (whole, tag) => `<button type="button" class="hashtag" data-hashtag="${escapeHtml(normalize(tag))}">#${escapeHtml(tag)}</button>`);
}

async function renderFeed() {
  const query = $('#feed-search').value;
  let moments = searchMoments(allMoments(), query, ['name','occupation','country','city','scene','emotion','title','story']);
  if (activeHashtag) moments = filterByHashtag(moments, activeHashtag);
  const videos = await mediaService.listVideos();
  const hashtagBanner = activeHashtag
    ? `<div class="card hashtag-banner">Stai vedendo i contenuti con <strong>#${escapeHtml(activeHashtag)}</strong> (${moments.length}) <button type="button" class="secondary" data-hashtag-clear>Mostra tutto</button></div>`
    : '';
  $('#feed').innerHTML = hashtagBanner + (moments.length ? moments.map(moment => {
    const reacted = state.reactedIds.includes(moment.id);
    const count = Number(moment.reactions || 0) + (reacted ? 1 : 0);
    const complimenti = complimentiCount(moment, state);
    const complimented = (state.complimentiIds || []).includes(moment.id);
    const comments = state.comments[moment.id] || [];
    const videoRecord = moment.videoId ? videos.find(v => v.id === moment.videoId) || null : null;
    const videoUrl = videoRecord ? mediaService.playbackUrl(videoRecord) : null;
    return `<article class="moment reel">
      <div class="reel-media">
        ${videoUrl
          ? `<video controls playsinline preload="metadata" src="${escapeHtml(videoUrl)}"${videoRecord?.musicTrackId ? ` data-music-track="${escapeHtml(videoRecord.musicTrackId)}" data-music-for="${escapeHtml(moment.id)}"` : ''}></video><span class="simulated">Video locale</span>${videoRecord?.musicTrackId ? `<button type="button" class="music-toggle" data-music-toggle="${escapeHtml(moment.id)}">🎵 ${escapeHtml(videoRecord.musicTitle || 'Musica')} · attiva</button>` : ''}`
          : `<div class="video-sim">
        ${moment.simulated ? '<span class="simulated">Profilo e video simulati</span>' : '<span class="simulated">Momento locale</span>'}
        <button class="play" data-play="${escapeHtml(moment.id)}" aria-label="Anteprima momento">▶</button>
        <div><h3>${escapeHtml(moment.title || moment.story)}</h3><p>${escapeHtml(moment.scene)} · ${escapeHtml(moment.emotion)}</p></div>
      </div>`}
        <div class="reel-caption">
          <strong>${escapeHtml(moment.name)} · ${escapeHtml(moment.occupation)}</strong>
          <p>${hashtagHtml(moment.title || moment.story)}</p>
        </div>
        <div class="reel-rail">
          <button class="rail-complimenti ${complimented ? 'given' : ''}" data-complimenti="${escapeHtml(moment.id)}" aria-label="Fai i complimenti">👏<span>Complimenti</span><strong>${complimenti}</strong></button>
          <button data-react="${escapeHtml(moment.id)}">${reacted ? '❤️' : '🤍'}<span>Mi emoziona</span><strong>${count}</strong></button>
          <button data-share="${escapeHtml(moment.id)}">↗️<span>Condividi</span></button>
        </div>
      </div>
      <h3>${escapeHtml(moment.name)} · ${escapeHtml(moment.occupation)}</h3>
      <p>${hashtagHtml(moment.story)}</p>
      ${hashtagsOf(moment).length ? `<p class="hashtag-row">${hashtagsOf(moment).map(tag => `<button type="button" class="hashtag" data-hashtag="${escapeHtml(tag)}">#${escapeHtml(tag)}</button>`).join(' ')}</p>` : ''}
      <div class="meta"><span>${escapeHtml(moment.country)}</span>${moment.city ? `<span>${escapeHtml(moment.city)}</span>` : ''}<span>${escapeHtml(moment.emotion)}</span></div>
      <div class="actions">
        <button data-report="${escapeHtml(moment.id)}">Segnala</button>
        ${moment.simulated ? `<button data-block="${escapeHtml(moment.id)}">Blocca profilo</button>` : `<button data-delete-moment="${escapeHtml(moment.id)}">Elimina momento</button>`}
      </div>
      <div class="comments">
        <strong>Commenti locali</strong>
        ${comments.map(c => `<p class="comment">${escapeHtml(c.text)} <button type="button" data-delete-comment="${escapeHtml(c.id)}" data-moment-id="${escapeHtml(moment.id)}" aria-label="Elimina commento">Elimina</button></p>`).join('') || '<p class="muted">Nessun commento locale.</p>'}
        <form class="comment-form" data-comment-form="${escapeHtml(moment.id)}">
          <input name="comment" maxlength="280" placeholder="Scrivi un commento gentile" aria-label="Commento">
          <button class="secondary" type="submit">Invia</button>
        </form>
      </div>
    </article>`;
  }).join('') : '<div class="card">Nessun momento trovato. Prova un altro mestiere o Paese.</div>');

  document.querySelectorAll('[data-hashtag]').forEach(btn => btn.addEventListener('click', () => {
    activeHashtag = btn.dataset.hashtag || '';
    renderFeed();
    document.querySelector('#feed')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
  document.querySelectorAll('[data-hashtag-clear]').forEach(btn => btn.addEventListener('click', () => { activeHashtag = ''; renderFeed(); }));
  // Musica sotto i video del feed: traccia in loop sincronizzata
  // con play/pausa del video; il pulsante spegne solo la musica.
  document.querySelectorAll('#feed video[data-music-track]').forEach(video => {
    const audio = document.createElement('audio');
    const handle = attachMusicToVideo(video, audio, video.dataset.musicTrack);
    if (!handle) return;
    const btn = document.querySelector(`[data-music-toggle="${CSS.escape(video.dataset.musicFor || '')}"]`);
    btn?.addEventListener('click', () => {
      const muted = handle.toggleMusicMute();
      btn.textContent = `🎵 ${handle.track.title} · ${muted ? 'spenta' : 'attiva'}`;
    });
  });
  document.querySelectorAll('[data-play]').forEach(btn => btn.addEventListener('click', () => toast('Anteprima simulata: i video reali richiedono backend, storage e moderazione.')));
  document.querySelectorAll('[data-react]').forEach(btn => btn.addEventListener('click', () => { state = toggleReaction(state, btn.dataset.react); saveState(); renderFeed(); }));
  document.querySelectorAll('[data-complimenti]').forEach(btn => btn.addEventListener('click', () => {
    const wasGiven = (state.complimentiIds || []).includes(btn.dataset.complimenti);
    state = toggleComplimenti(state, btn.dataset.complimenti); saveState(); renderFeed();
    toast(wasGiven ? 'Complimenti rimossi.' : '👏 Complimenti inviati!');
  }));
  document.querySelectorAll('[data-share]').forEach(btn => btn.addEventListener('click', async () => {
    const moment = allMoments().find(m => m.id === btn.dataset.share);
    const text = moment ? `${moment.name} · ${moment.occupation}: ${moment.title || moment.story} — Mani nel Mondo` : 'Mani nel Mondo';
    if (navigator.share) { try { await navigator.share({ title: 'Mani nel Mondo', text }); } catch { /* condivisione annullata */ } }
    else if (navigator.clipboard) { await navigator.clipboard.writeText(text).catch(() => {}); toast('Testo del momento copiato: incollalo dove vuoi.'); }
    else toast('Condivisione non disponibile su questo dispositivo.');
  }));
  document.querySelectorAll('[data-block]').forEach(btn => btn.addEventListener('click', () => { state = blockProfile(state, btn.dataset.block); saveState(); renderAll(); toast('Profilo demo bloccato su questo dispositivo.'); }));
  document.querySelectorAll('[data-report]').forEach(btn => btn.addEventListener('click', () => { reportTarget = btn.dataset.report; navigateTo({ view: currentView, catalogMode, modal: 'report' }); }));
  document.querySelectorAll('[data-comment-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    const text = String(new FormData(form).get('comment') || '').trim();
    if (!text) { toast('Scrivi prima un commento.'); return; }
    state = addComment(state, form.dataset.commentForm, text);
    saveState(); renderFeed(); toast('Commento salvato localmente.');
  }));
  document.querySelectorAll('[data-delete-moment]').forEach(btn => btn.addEventListener('click', () => {
    if (!confirm('Eliminare questo momento locale?')) return;
    state = deleteMoment(state, btn.dataset.deleteMoment); saveState(); renderAll(); toast('Momento locale eliminato.');
  }));
  document.querySelectorAll('[data-delete-comment]').forEach(btn => btn.addEventListener('click', () => {
    state = deleteComment(state, btn.dataset.momentId, btn.dataset.deleteComment); saveState(); renderFeed(); toast('Commento eliminato.');
  }));
}

async function renderCatalog() {
  const query = $('#people-search').value;
  let html = '';
  if (catalogMode === 'people') {
    // Persone vere: con il cloud attivo sono i profili degli
    // iscritti letti da Firestore; i profili «simulati» di esempio
    // compaiono SOLO nella demo locale dichiarata.
    let people;
    if (demoContentVisible()) {
      people = visibleProfiles(EXAMPLE_PROFILES, state);
    } else if (typeof accountService.listProfiles === 'function') {
      const blocked = new Set(state.blockedIds || []);
      try { people = (await accountService.listProfiles()).filter(p => !blocked.has(p.id)); }
      catch { people = []; }
    } else {
      people = [];
    }
    people = searchItems(people, query, ['name','occupation','country','city','scene','emotion']);
    const simulated = demoContentVisible();
    const me = currentAccountId();
    const followStates = new Map();
    for (const p of people) followStates.set(p.id, await liveService.isFollowing(me, p.id));
    html = people.map(p => `<div class="catalog-item"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${[escapeHtml(p.city || ''), escapeHtml(p.country || '')].filter(Boolean).join(', ')}${simulated ? ' · profilo simulato' : ''}</span><p>${escapeHtml(p.story || p.bio || '')}</p><button data-follow="${escapeHtml(p.id)}">${followStates.get(p.id) ? '✓ Seguito · ricevi le notifiche dirette' : 'Segui · avvisami quando va in diretta'}</button> <button data-block="${escapeHtml(p.id)}">Blocca</button>${p.id !== me ? ` <button data-chat-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">✉️ Scrivi</button> <button data-call-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">📹 Videochiama</button>` : ''}</div>`).join('')
      || '<div class="card">Nessun iscritto trovato: le persone vere compaiono qui appena si registrano su Mani nel Mondo.</div>';
  } else if (catalogMode === 'occupations') {
    const occupations = searchItems(OCCUPATIONS, query, ['name','category']);
    html = occupations.map(o => `<div class="catalog-item"><strong>${escapeHtml(o.name)}</strong><span>${escapeHtml(o.category)}</span></div>`).join('')
      + '<div class="catalog-item"><strong>Altro mestiere</strong><span>Scrivi qualsiasi professione del mondo, anche nuova o locale.</span></div>';
  } else {
    const countries = searchItems(COUNTRIES, query, ['name','code']);
    html = countries.map(c => `<div class="catalog-item"><strong>${escapeHtml(c.name)}</strong><span>Codice ${escapeHtml(c.code)}</span></div>`).join('');
  }
  $('#catalog').innerHTML = html || '<div class="card">Nessun risultato.</div>';
  document.querySelectorAll('#catalog [data-block]').forEach(btn => btn.addEventListener('click', () => { state = blockProfile(state, btn.dataset.block); saveState(); renderAll(); }));
  document.querySelectorAll('#catalog [data-follow]').forEach(btn => btn.addEventListener('click', async () => {
    const me = currentAccountId();
    if (await liveService.isFollowing(me, btn.dataset.follow)) { await liveService.unfollowColleague(me, btn.dataset.follow); toast('Non segui più questo collega.'); }
    else { await liveService.followColleague(me, btn.dataset.follow); toast('Collega seguito: ti avviso quando va in diretta.'); }
    renderCatalog();
  }));
}

function renderProfile() {
  const form = $('#profile-form');
  for (const [key, value] of Object.entries(state.profile || {})) if (form.elements[key]) form.elements[key].value = value;
  $('#report-count').textContent = state.reports.length;
  $('#blocked-count').textContent = state.blockedIds.length;
}

// Registro dei regali ricevuti nel profilo del creator e saldo del
// portafoglio monete (servizio regali in src/live.js).
async function renderProfileGifts() {
  const box = $('#profile-gifts');
  if (!box) return;
  const me = currentAccountId();
  const balanceEl = $('#profile-coin-balance');
  if (balanceEl) balanceEl.textContent = `${await giftService.ensureWallet(me)} monete`;
  const totals = await giftService.giftTotalsReceived(me);
  const received = await giftService.listGiftsReceived(me);
  box.innerHTML = totals.length
    ? `<ul class="gift-registry">${totals.map(row => {
        const def = GIFT_CATALOG.find(g => g.id === row.giftId);
        return `<li>${def ? def.icon : '🎁'} <strong>${escapeHtml(row.name)}</strong> × ${row.count} — ${row.coins} monete ricevute</li>`;
      }).join('')}</ul>
       <p class="muted">Ultimi regali: ${received.slice(0, 5).map(g => `${escapeHtml(g.giftName || 'Regalo')} da ${escapeHtml(g.fromName || 'uno spettatore')}`).join(' · ')}</p>`
    : '<p class="muted">Ancora nessun regalo ricevuto: i regali arrivano durante le tue dirette, dagli spettatori.</p>';
}

// Vetrina della pagina iniziale: in testa l'OLOGRAMMA orbitale —
// il logo completo (mondo grande, mani sotto visibili) sospeso al
// centro, con l'anello a 360° dei video piccolini degli spot che
// gli gira attorno (davanti sotto, dietro sopra). Animazione in
// streaming da 12 s in ciclo continuo, senza audio; il file sta
// sullo spazio video del progetto (Cloudinary), NON nel pacchetto
// app. Sotto, le schede degli spot completi (30–45 s) in streaming
// da YouTube: il lettore si carica SOLO al tocco, così la home
// resta leggera; sotto ogni scheda resta il rimando a YouTube.
let vetrinaActiveId = null;
function renderVetrina() {
  const strip = document.querySelector('#vetrina-strip');
  if (!strip) return;
  strip.innerHTML = `
    <video class="vetrina-video" autoplay muted loop playsinline preload="auto"
      src="${VETRINA_CARRELLATA.url}" poster="https://i.ytimg.com/vi/${VETRINA_VIDEOS[0].youtubeId}/hqdefault.jpg"
      aria-label="Logo di Mani nel Mondo come ologramma, con i video delle funzioni in orbita attorno al mondo"></video>
    <div class="vetrina-row">` + VETRINA_VIDEOS.map(video => {
    const active = vetrinaActiveId === video.youtubeId;
    return `<div class="vetrina-card">
      ${active
        ? `<iframe class="vetrina-frame" src="https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0" title="${escapeHtml(video.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`
        : `<button class="vetrina-thumb" type="button" data-vetrina-play="${video.youtubeId}" aria-label="Guarda: ${escapeHtml(video.title)}">
            <img src="https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg" alt="Copertina del video: ${escapeHtml(video.title)}" loading="lazy">
            <span class="vetrina-play">▶</span>
            <span class="vetrina-duration">${video.seconds} s</span>
          </button>`}
      <p class="vetrina-title">${escapeHtml(video.title)}</p>
      <a class="vetrina-link" href="https://www.youtube.com/watch?v=${video.youtubeId}" target="_blank" rel="noopener">Guardalo su YouTube</a>
    </div>`;
  }).join('') + '</div>';
  const carrellata = strip.querySelector('.vetrina-video');
  if (carrellata) {
    // Se lo streaming della carrellata non parte (rete assente), la
    // si nasconde e restano le schede degli spot completi.
    carrellata.addEventListener('error', () => { carrellata.style.display = 'none'; }, { once: true });
    carrellata.play?.().catch(() => { /* autoplay bloccato: resta il primo fotogramma con i controlli del tocco */ });
  }
  strip.querySelectorAll('[data-vetrina-play]').forEach(btn => btn.addEventListener('click', () => {
    vetrinaActiveId = btn.dataset.vetrinaPlay;
    renderVetrina();
  }));
}

function simulatedStories() {
  // Storie di esempio dai profili simulati: dichiarate, con scadenza
  // sempre nelle prossime ore e visualizzazioni di esempio. SOLO
  // nella demo locale dichiarata: con il cloud attivo le storie
  // sono solo quelle vere degli iscritti.
  if (!demoContentVisible()) return [];
  return visibleProfiles(EXAMPLE_PROFILES, state).slice(0, 8).map((p, index) => ({
    id: `sim-story-${p.id}`,
    ownerId: p.id,
    ownerName: p.name,
    occupation: p.occupation,
    mediaType: 'video',
    caption: p.story,
    simulated: true,
    views: Array.from({ length: (Number(p.reactions || 0) % 40) + index + 3 }, (_, i) => `sim-${i}`)
  }));
}

async function renderStories() {
  const strip = $('#stories-strip');
  if (!strip) return;
  const mine = (await storyService.listActiveStories()).map(s => ({ ...s, simulated: false }));
  const stories = [...mine, ...simulatedStories()];
  const initials = name => String(name || '?').trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
  strip.innerHTML = `
    <button class="story-ring mine" data-story-new="1" aria-label="Crea la tua storia">
      <span class="story-avatar add">＋</span><span class="story-name">La tua storia</span>
    </button>
    ${stories.map(s => `
    <button class="story-ring ${activeStoryId === s.id ? 'active' : ''}" data-story-open="${escapeHtml(s.id)}" aria-label="Storia di ${escapeHtml(s.ownerName)}">
      <span class="story-avatar">${escapeHtml(initials(s.ownerName))}</span>
      <span class="story-name">${escapeHtml(s.ownerName)}${s.simulated ? ' · sim.' : ''}</span>
    </button>`).join('')}
    <div id="story-viewer" class="story-viewer" hidden></div>`;
  strip.querySelector('[data-story-new]').addEventListener('click', () => navigateTo({ view: 'create', catalogMode, modal: null }));
  strip.querySelectorAll('[data-story-open]').forEach(btn => btn.addEventListener('click', () => openStory(btn.dataset.storyOpen, [...mine, ...simulatedStories()])));
}

async function openStory(storyId, stories) {
  const story = stories.find(s => s.id === storyId);
  const viewer = $('#story-viewer');
  if (!story || !viewer) return;
  activeStoryId = storyId;
  let viewCount;
  if (story.simulated) {
    viewCount = story.views.length;
  } else {
    const result = await storyService.viewStory(storyId, currentAccountId());
    viewCount = result.ok ? result.viewCount : storyService.storyViewCount(story);
  }
  const url = story.simulated ? null : storyService.storyUrl(story);
  const expires = story.expiresAt ? new Date(story.expiresAt) : null;
  viewer.hidden = false;
  viewer.innerHTML = `
    ${url
      ? (story.mediaType === 'foto'
        ? `<img src="${escapeHtml(url)}" alt="Foto della storia di ${escapeHtml(story.ownerName)}">`
        : `<video controls autoplay playsinline src="${escapeHtml(url)}"></video>`)
      : `<div class="video-sim story-sim"><span class="simulated">${story.simulated ? 'Storia simulata' : 'Anteprima non disponibile in questa sessione'}</span><div><h3>${escapeHtml(story.caption || '')}</h3></div></div>`}
    <div class="story-meta">
      <strong>${escapeHtml(story.ownerName)} · ${escapeHtml(story.occupation || '')}</strong>
      <span>👁 ${viewCount} visualizzazioni${expires ? ` · sparisce alle ${expires.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })} del ${expires.toLocaleDateString('it-IT')}` : ''}</span>
      ${story.caption ? `<p>${escapeHtml(story.caption)}</p>` : ''}
      <button class="secondary" data-story-close="1">Chiudi storia</button>
      ${story.simulated ? '' : `<button class="secondary" data-story-delete="${escapeHtml(story.id)}">Elimina storia</button>`}
    </div>`;
  viewer.querySelector('[data-story-close]').addEventListener('click', () => { activeStoryId = null; renderStories(); });
  viewer.querySelector('[data-story-delete]')?.addEventListener('click', async () => {
    await storyService.removeStory(storyId); activeStoryId = null; renderStories(); toast('Storia eliminata.');
  });
  renderStoriesSelection(storyId);
}

function renderStoriesSelection(storyId) {
  document.querySelectorAll('#stories-strip [data-story-open]').forEach(btn => btn.classList.toggle('active', btn.dataset.storyOpen === storyId));
}

function renderAccount() {
  const area = $('#account-area');
  if (!area) return;
  if (area.contains(document.activeElement) && document.activeElement.tagName === 'INPUT') return;
  const user = accountService.currentUser();
  if (!user) {
    area.innerHTML = `
      <p class="muted">${t('account.none')}</p>
      <div class="actions">
        <button class="primary" type="button" id="account-go-login">${t('login.submit')}</button>
        <button class="secondary" type="button" id="account-go-register">${t('register.submit')}</button>
      </div>`;
    $('#account-go-login').addEventListener('click', () => navigateTo({ view: 'login', catalogMode, modal: null }));
    $('#account-go-register').addEventListener('click', () => navigateTo({ view: 'register', catalogMode, modal: null }));
    return;
  }
  area.innerHTML = `
    <p><strong>${escapeHtml(user.name)}</strong> · ${escapeHtml(user.email)}<br>
    <span class="muted">${escapeHtml(user.occupation)} · ${escapeHtml(user.country)} · ${cloudBackend && cloudBackend.mode === 'firebase' ? t('account.cloud') : t('account.local')}</span></p>
    <form id="account-profile-form" class="form">
      <label>${t('profile.name')} <input name="name" maxlength="60" value="${escapeHtml(user.name)}"></label>
      <label>${t('form.occupation')} <input name="occupation" list="occupation-list" maxlength="80" value="${escapeHtml(user.occupation)}"></label>
      <label>${t('form.country')} <input name="country" list="country-list" value="${escapeHtml(user.country)}"></label>
      <label>${t('profile.bio')} <textarea name="bio" rows="3" maxlength="280">${escapeHtml(user.bio || '')}</textarea></label>
      <p id="account-error" class="error" role="alert"></p>
      <button class="primary" type="submit">${t('account.saveProfile')}</button>
    </form>
    <div class="actions">
      <button class="secondary" type="button" id="account-logout">${t('account.logout')}</button>
      <button class="danger-button" type="button" id="account-delete">${t('account.delete')}</button>
    </div>`;
  $('#account-profile-form').addEventListener('submit', async event => {
    event.preventDefault();
    const patch = Object.fromEntries(new FormData(event.currentTarget));
    const result = await accountService.updateProfile(patch);
    $('#account-error').textContent = result.errors.join(' ');
    if (!result.ok) return;
    state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
    saveState(); renderAll(); toast(t('account.saved'));
  });
  $('#account-logout').addEventListener('click', async () => { await accountService.logout(); renderAll(); toast(t('account.loggedOut')); });
  $('#account-delete').addEventListener('click', async () => {
    const cloud = cloudBackend && cloudBackend.mode === 'firebase';
    if (!confirm(cloud ? 'Cancellare il tuo account cloud Mani nel Mondo? Non si può annullare.' : 'Cancellare il tuo account locale da questo dispositivo?')) return;
    await accountService.deleteAccount(); renderAll(); toast(cloud ? 'Account cloud cancellato.' : 'Account locale cancellato.');
  });
}

async function renderNotifications() {
  const list = $('#notifications-list');
  if (!list) return;
  const me = currentAccountId();
  const notifications = await liveService.listNotifications(me);
  const unread = await liveService.unreadNotificationCount(me);
  const badge = $('#notification-badge');
  if (badge) { badge.hidden = unread === 0; badge.textContent = t('notif.new', { count: unread }); }
  list.innerHTML = notifications.length ? `
    ${notifications.map(n => `<p class="comment ${n.read ? '' : 'unread'}">${n.type === 'collega-in-diretta' ? '🔴 ' : ''}${escapeHtml(n.text)} <span class="muted">${new Date(n.createdAt).toLocaleString(uiLang === 'it' ? 'it-IT' : uiLang)}</span></p>`).join('')}
    ${unread ? `<button class="secondary" type="button" id="notifications-read-all">${t('notif.markAll')}</button>` : ''}`
    : `<p class="muted">${t('notif.empty')}</p>`;
  list.querySelector('#notifications-read-all')?.addEventListener('click', async () => { await liveService.markAllNotificationsRead(me); renderNotifications(); });
}

// ------------------------------------------------------------------
// Sottotitoli tradotti delle dirette (primo passo, 2026-12-28).
// Il conduttore attiva i sottotitoli: il riconoscimento vocale DEL
// SUO dispositivo (dove presente: Chrome/Android; nella WebView può
// mancare, e l'app lo dichiara) trascrive le frasi, che viaggiano
// nell'archivio come messaggi «sottotitolo-diretta». Ogni spettatore
// sceglie la propria lingua e vede l'ultimo sottotitolo tradotto dal
// servizio unico (src/translate.js): lui parla italiano, il collega
// giapponese legge in giapponese, e viceversa. La traduzione VOCALE
// simultanea (voce ridoppiata) NON c'è: è solo analizzata in
// docs/analisi-voce-simultanea-dirette.md (servizi a pagamento).
// ------------------------------------------------------------------
const liveCaptionState = {
  recognition: null,
  active: false,
  hostLang: 'it',
  viewerLang: 'it',
  timer: null,
  liveId: null,
  cache: new Map()
};

// Filtri video e reazioni della diretta (completamento 2026-12-28):
// il filtro scelto (preset in src/live.js) si applica al riquadro
// video su questo schermo; le reazioni sono cuori animati con
// conteggio di sessione, solo animazione e conteggio locale.
const liveFilterState = { id: 'nessuno' };
const liveReactionsState = { liveId: null, count: 0 };

function applyLiveVideoFilter(panel, mine) {
  const preset = liveVideoFilter(liveFilterState.id);
  const stage = panel.querySelector('#live-video-stage');
  if (stage) stage.style.filter = preset.css || '';
  liveService.setVideoFilter(preset.css || '');
  const overlay = panel.querySelector('#live-stage-overlay');
  if (overlay) {
    const symbols = preset.overlay === 'cuori' ? '❤️' : preset.overlay === 'festa' ? '🎉' : '';
    overlay.innerHTML = symbols
      ? Array.from({ length: 12 }, (_, i) => `<span class="live-overlay-symbol" style="left:${(i * 83) % 96}%;animation-delay:${(i % 6) * 0.7}s">${symbols}</span>`).join('')
      : '';
  }
  panel.querySelectorAll('[data-live-filter]').forEach(chip => {
    chip.classList.toggle('selected', chip.dataset.liveFilter === liveFilterState.id);
  });
}

function spawnLiveHearts(panel, count) {
  const layer = panel.querySelector('#live-hearts-layer');
  if (!layer) return;
  for (const heart of heartBurst(count)) {
    const el = document.createElement('span');
    el.className = 'live-heart';
    el.textContent = '❤️';
    el.style.left = `${heart.left}%`;
    el.style.fontSize = `${heart.size}px`;
    el.style.animationDelay = `${heart.delay}ms`;
    el.style.animationDuration = `${heart.duration}ms`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), heart.delay + heart.duration + 100);
  }
}

function stopLiveCaptionPolling() {
  if (liveCaptionState.timer) { clearInterval(liveCaptionState.timer); liveCaptionState.timer = null; }
}

function stopHostCaptions() {
  liveCaptionState.active = false;
  const recognition = liveCaptionState.recognition;
  liveCaptionState.recognition = null;
  if (recognition) { try { recognition.onend = null; recognition.stop(); } catch { /* già fermo */ } }
}

function startHostCaptions(live) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Recognition) {
    toast('Sottotitoli automatici non disponibili: questo dispositivo non ha il riconoscimento vocale. La diretta continua senza sottotitoli.');
    return false;
  }
  stopHostCaptions();
  const recognition = new Recognition();
  recognition.lang = speechTagFor(liveCaptionState.hostLang);
  recognition.continuous = true;
  recognition.interimResults = false;
  recognition.onresult = async event => {
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const result = event.results[i];
      if (!result.isFinal) continue;
      const text = String(result[0]?.transcript || '').trim();
      if (!text) continue;
      try {
        await liveService.addLiveCaption(live.id, { fromId: currentAccountId(), authorName: currentDisplayName(), text, lang: liveCaptionState.hostLang });
      } catch { /* sottotitolo perso: la diretta continua */ }
    }
  };
  recognition.onerror = event => {
    if (event?.error === 'not-allowed' || event?.error === 'service-not-allowed') {
      liveCaptionState.active = false;
      toast('Microfono non autorizzato: sottotitoli automatici spenti.');
      renderLive();
    }
  };
  recognition.onend = () => {
    // Chrome ferma il riconoscimento dopo pause lunghe: se i
    // sottotitoli sono ancora accesi, riparte da solo.
    if (liveCaptionState.active && liveCaptionState.recognition === recognition) {
      try { recognition.start(); } catch { /* già in ascolto */ }
    }
  };
  liveCaptionState.recognition = recognition;
  liveCaptionState.active = true;
  try { recognition.start(); } catch { liveCaptionState.active = false; return false; }
  return true;
}

async function refreshLiveCaptions(live) {
  const box = document.querySelector('#live-captions-box');
  if (!box || liveCaptionState.liveId !== live.id) return;
  const captions = await liveService.listLiveCaptions(live.id);
  const latest = captions.slice(-2);
  if (!latest.length) {
    box.innerHTML = `<p class="muted">${t('live.captionsWaiting')}</p>`;
    return;
  }
  const viewerLang = liveCaptionState.viewerLang;
  const rows = [];
  for (const caption of latest) {
    const fromLang = caption.lang || 'it';
    let translated = caption.text;
    let note = '';
    if (translationLanguage(fromLang)?.code !== translationLanguage(viewerLang)?.code) {
      const cacheKey = `${caption.id}|${viewerLang}`;
      if (liveCaptionState.cache.has(cacheKey)) {
        translated = liveCaptionState.cache.get(cacheKey);
      } else {
        try {
          translated = await translateBetweenLanguages(caption.text, { from: fromLang, to: viewerLang });
          liveCaptionState.cache.set(cacheKey, translated);
        } catch (error) {
          note = ` (${error.message})`;
          translated = caption.text;
        }
      }
    }
    rows.push(`<p class="comment"><strong>${escapeHtml(translated)}</strong>${note ? `<span class="muted">${escapeHtml(note)}</span>` : ''}<br><span class="muted">${escapeHtml(caption.text)}</span></p>`);
  }
  box.innerHTML = rows.join('');
}

// Perché il video della diretta non è partito (motivi di ripiego
// dichiarati dal provider in src/live.js): ogni motivo diventa un
// avviso visibile e specifico per l'utente — mai un fallimento
// muto (riscontro di Ivan sulla web da telefono, 1.2.6).
function liveFallbackMessage(reason) {
  switch (reason) {
    case 'permessi-camera-microfono-negati':
      return 'Il video non è partito: telecamera o microfono non autorizzati. Autorizza telecamera e microfono per questo sito nelle impostazioni del browser, poi riprova. La diretta è stata creata, ma senza video.';
    case 'camera-microfono-non-disponibili':
      return 'Il video non è partito: questo browser non dà accesso a telecamera e microfono (la pagina va aperta dal browser del telefono, in HTTPS). La diretta è stata creata, ma senza video.';
    case 'token-mancante':
      return 'Il video non è partito: il generatore di accesso al servizio video non ha risposto. La diretta è stata creata, ma senza video: riprova tra qualche minuto.';
    case 'sdk-non-raggiungibile':
      return 'Il video non è partito: il servizio video non è raggiungibile, controlla la connessione. La diretta è stata creata, ma senza video.';
    case 'agora-non-configurato':
      return 'Il video non è partito: il servizio video non è configurato. La diretta è stata creata, ma senza video.';
    default:
      return 'Il video non è partito: la connessione al servizio video non è riuscita. La diretta è stata creata, ma senza video: riprova.';
  }
}

async function renderLive() {
  const panel = $('#live-panel');
  if (!panel) return;
  // Mani nel Mondo Shop: l'opzione «Diretta di vendita» si vede
  // solo ai commercianti attivi; agli altri, la riga che spiega
  // come diventarlo.
  {
    const meProfile = isAuthenticated() && accountService.currentUser();
    const seller = !!meProfile && isSellerProfile(meProfile);
    const opt = $('#sale-live-option');
    const hint = $('#sale-live-hint');
    if (opt) opt.hidden = !seller;
    if (hint) hint.hidden = seller || !isAuthenticated();
  }
  const me = currentAccountId();
  const followers = (await liveService.listFollowers(me)).length;
  const active = await liveService.listLives('in-diretta');
  const mine = active.find(l => l.hostId === me) || active[0];
  if (!mine) {
    stopLiveShopPolling();
    stopLiveCaptionPolling();
    if (liveCaptionState.active) stopHostCaptions();
    liveCaptionState.liveId = null;
    panel.innerHTML = `<div class="card"><p class="muted">${t('live.none')} ${t('live.followers', { count: followers })}</p></div>`;
    return;
  }
  if (liveCaptionState.liveId !== mine.id) {
    stopLiveCaptionPolling();
    if (liveCaptionState.active) stopHostCaptions();
    liveCaptionState.liveId = mine.id;
    liveCaptionState.cache = new Map();
  }
  const isHost = mine.hostId === me;
  const comments = await liveService.listLiveComments(mine.id);
  panel.innerHTML = `
    <div class="card">
      <p><span class="live-badge">${mine.streamMode === 'agora' ? t('live.badge') : t('live.badgeSim')}</span></p>
      <h3>${escapeHtml(mine.title)}</h3>
      <p class="muted">${escapeHtml(mine.hostName)} · ${escapeHtml(mine.occupation)} · ${escapeHtml(mine.country)} · ${t('live.startedAt', { time: new Date(mine.startedAt).toLocaleTimeString(uiLang === 'it' ? 'it-IT' : uiLang) })}</p>
      <div class="live-stage-wrap">
        <div id="live-video-stage" class="live-video-stage"></div>
        <div id="live-stage-overlay" class="live-stage-overlay" aria-hidden="true"></div>
        <div id="live-hearts-layer" class="live-hearts-layer" aria-hidden="true"></div>
      </div>
      <div class="live-filters" role="group" aria-label="Filtri video della diretta">
        <strong>Filtri video:</strong>
        ${LIVE_VIDEO_FILTERS.map(f => `<button type="button" class="chip" data-live-filter="${f.id}">${escapeHtml(f.name)}</button>`).join('')}
        <p class="muted">Il filtro si applica subito al video su questo schermo (anteprima di chi trasmette e riproduzione di chi guarda da questo dispositivo).</p>
      </div>
      <div class="live-reactions">
        <button class="secondary" type="button" id="live-like">❤️ Mi piace</button>
        <span id="live-like-count">${liveReactionsState.liveId === mine.id ? liveReactionsState.count : 0} ❤️</span>
        <span class="muted">Tocca più volte: ogni tocco è una raffica di cuori.</span>
      </div>
      <div class="live-gifts">
        <strong>🎁 Regali ${isHost ? 'ricevuti' : `per ${escapeHtml(mine.hostName)}`}</strong>
        <p class="muted">Le tue monete: <span id="live-coin-balance">…</span></p>
        ${isHost
          ? '<p class="muted">I regali degli spettatori arrivano qui durante la diretta e restano nel registro dei regali del tuo profilo, con le monete accreditate sul tuo portafoglio.</p>'
          : `<div class="gift-grid">${GIFT_CATALOG.map(g => `<button class="gift-btn" type="button" data-gift-send="${g.id}"><span class="gift-icon">${g.icon}</span><span>${escapeHtml(g.name)}</span><small>${g.coins} monete</small></button>`).join('')}</div>`}
        <div id="live-gift-feed"></div>
        <details class="coin-packs">
          <summary>Compra monete con Google Play</summary>
          <div class="actions">${COIN_PACKS.map(p => `<button class="secondary" type="button" data-coin-pack="${p.productId}">${p.coins} monete · ${p.priceLabel}</button>`).join('')}</div>
          <p class="muted">Gli acquisti di monete non sono ancora attivi: saranno disponibili nell’app Android. Intanto i regali si mandano con le monete che hai già, bonus di benvenuto incluso.</p>
          <p class="coin-pack-note" id="coin-pack-note" role="alert"></p>
        </details>
      </div>
      <div class="comments">
        <strong>${t('live.comments')}</strong>
        ${comments.map(c => `<p class="comment"><strong>${escapeHtml(c.authorName || 'Collega')}:</strong> ${escapeHtml(c.text)}</p>`).join('') || `<p class="muted">${t('live.noComments')}</p>`}
        <form class="comment-form" id="live-comment-form">
          <input name="comment" maxlength="1000" placeholder="${t('live.commentPh')}" aria-label="Commento alla diretta">
          <button class="secondary" type="submit">${t('common.send')}</button>
        </form>
      </div>
      <div class="comments">
        <strong>${t('live.captions')}</strong>
        ${isHost ? `<label>${t('live.hostLang')} <select id="live-caption-host-lang">${novitaLangOptions(liveCaptionState.hostLang)}</select></label>
        <div class="actions"><button class="secondary" type="button" id="live-caption-toggle">${liveCaptionState.active ? t('live.captionOff') : t('live.captionOn')}</button></div>
        <p class="muted">${t('live.captionsHelp')}</p>` : ''}
        <label>${t('live.viewerLang')} <select id="live-caption-viewer-lang">${novitaLangOptions(liveCaptionState.viewerLang)}</select></label>
        <div id="live-captions-box"><p class="muted">${t('live.captionsWaiting')}</p></div>
      </div>
      <div class="actions"><button class="danger-button" type="button" id="live-end">${t('live.end')}</button></div>
    </div>`;
  panel.querySelector('#live-comment-form').addEventListener('submit', async event => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get('comment') || '').trim();
    if (!text) return;
    const result = await liveService.addLiveComment(mine.id, { fromId: me, authorName: currentDisplayName(), text });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    renderLive();
  });
  // Riquadro video: anteprima della telecamera del conduttore (il
  // provider Agora la aggancia qui) e filtro corrente applicato.
  const stageEl = panel.querySelector('#live-video-stage');
  if (stageEl && isHost) liveService.playLocalPreview(stageEl);
  applyLiveVideoFilter(panel, mine);
  // Mani nel Mondo Shop: vetrina, pannello venditore e aste.
  setupLiveShop(panel, mine, isHost);
  panel.querySelectorAll('[data-live-filter]').forEach(chip => chip.addEventListener('click', () => {
    liveFilterState.id = chip.dataset.liveFilter;
    applyLiveVideoFilter(panel, mine);
  }));
  // Reazioni: ogni tocco alza il conteggio e lancia una raffica.
  if (liveReactionsState.liveId !== mine.id) { liveReactionsState.liveId = mine.id; liveReactionsState.count = 0; const c = panel.querySelector('#live-like-count'); if (c) c.textContent = '0 ❤️'; }
  panel.querySelector('#live-like').addEventListener('click', () => {
    liveReactionsState.count += 1;
    const countEl = panel.querySelector('#live-like-count');
    if (countEl) countEl.textContent = `${liveReactionsState.count} ❤️`;
    spawnLiveHearts(panel, 6);
  });
  // Regali e monete: saldo, invio regali, registro della diretta.
  const refreshGiftUi = async () => {
    const balanceEl = panel.querySelector('#live-coin-balance');
    if (balanceEl) balanceEl.textContent = `${await giftService.ensureWallet(me)} monete`;
    const feedEl = panel.querySelector('#live-gift-feed');
    if (feedEl) {
      const gifts = (await giftService.listGiftsForLive(mine.id)).slice(0, 6);
      feedEl.innerHTML = gifts.length
        ? gifts.map(g => `<p class="comment">🎁 <strong>${escapeHtml(g.fromName || 'Uno spettatore')}</strong> ha regalato ${escapeHtml(g.giftName || 'un regalo')} (${g.coins} monete)</p>`).join('')
        : '<p class="muted">Ancora nessun regalo in questa diretta.</p>';
    }
  };
  refreshGiftUi().catch(() => {});
  panel.querySelectorAll('[data-gift-send]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await giftService.sendGift({ liveId: mine.id, fromId: me, fromName: currentDisplayName(), toId: mine.hostId, toName: mine.hostName, giftId: btn.dataset.giftSend });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(`Regalo inviato: ${result.item.giftName} (${result.item.coins} monete).`);
    spawnLiveHearts(panel, 10);
    refreshGiftUi().catch(() => {});
  }));
  panel.querySelectorAll('[data-coin-pack]').forEach(btn => btn.addEventListener('click', async () => {
    // Esito SEMPRE visibile nel riquadro dei pacchetti (non solo un
    // toast che sparisce): oggi gli acquisti non sono attivi e il
    // pulsante deve dirlo chiaro, senza accreditare nulla e senza
    // errori silenziosi — riscontro di Ivan, 1.2.6.
    const noteEl = panel.querySelector('#coin-pack-note');
    const showPackNote = message => { if (noteEl) noteEl.textContent = message; toast(message); };
    try {
      const purchase = await giftService.purchaseCoins(btn.dataset.coinPack);
      if (!purchase.ok) { showPackNote(purchase.errors.join(' ')); return; }
      const credited = await giftService.creditPurchasedPack(me, purchase.pack.productId, purchase.purchaseToken);
      showPackNote(credited.ok ? `Monete accreditate: saldo ${credited.balance}.` : credited.errors.join(' '));
      if (credited.ok) {
        // Acquisto consumabile: si consuma il token SOLO dopo
        // l'accredito riuscito, così il pacchetto si può ricomprare
        // e un accredito fallito non brucia l'acquisto.
        try { await globalThis.ManiPlayBilling?.finalize?.(purchase.purchaseToken); } catch { /* consumo rimandato al prossimo avvio */ }
        refreshGiftUi().catch(() => {});
      }
    } catch (error) {
      showPackNote(`Acquisto non riuscito: riprova. Dettaglio tecnico: ${error?.message || error}`);
    }
  }));
  panel.querySelector('#live-end').addEventListener('click', async () => {
    stopHostCaptions();
    stopLiveCaptionPolling();
    await liveService.endLive(mine.id);
    renderLive(); toast(t('live.ended'));
  });
  panel.querySelector('#live-caption-host-lang')?.addEventListener('change', event => {
    liveCaptionState.hostLang = event.target.value;
    if (liveCaptionState.active) { startHostCaptions(mine); }
  });
  panel.querySelector('#live-caption-toggle')?.addEventListener('click', () => {
    if (liveCaptionState.active) {
      stopHostCaptions();
      renderLive();
    } else if (startHostCaptions(mine)) {
      toast('Sottotitoli automatici accesi: parla, gli spettatori leggono nella loro lingua.');
      renderLive();
    } else {
      renderLive();
    }
  });
  panel.querySelector('#live-caption-viewer-lang')?.addEventListener('change', event => {
    liveCaptionState.viewerLang = event.target.value;
    refreshLiveCaptions(mine);
  });
  refreshLiveCaptions(mine);
  if (!liveCaptionState.timer) {
    liveCaptionState.timer = setInterval(() => { refreshLiveCaptions(mine).catch(() => {}); }, 4000);
  }
}

async function renderAll() {
  // Ogni schermata si aggiorna per conto suo: se una chiamata al
  // backend cloud fallisce (rete assente), le altre si aggiornano lo
  // stesso e l'app non si blocca.
  // Da sloggati non si rende NESSUN contenuto (regola «accesso solo
  // con iscrizione»): si aggiorna solo l'area account, che invita ad
  // accedere o a registrarsi.
  const steps = isAuthenticated()
    ? [renderStats, renderStories, renderVetrina, renderFeed, renderCatalog, renderProfile, renderProfileGifts, renderAccount, renderNotifications, renderLive, renderNovita, updateMessagesBadge, renderShopSection, renderOrders]
    : [renderAccount];
  for (const step of steps) {
    try { await step(); } catch (error) { console.warn('Aggiornamento schermata non riuscito:', error); }
  }
  // Se la sessione è caduta (logout, cancellazione account o dati
  // locali) mentre la schermata visibile è una di contenuti, il
  // cancello la riporta da sola ad accesso/registrazione.
  if (!isAuthenticated() && !PUBLIC_VIEWS.has(currentView)) applyNavigationEntry(currentNavigationEntry());
  // E al contrario (correzione del 2026-12-28 sera, caso di
  // Laura): se la sessione si RIPRISTINA mentre la schermata
  // visibile è ancora quella di accesso/registrazione — succede
  // a ogni avvio a freddo, perché il primo disegno avviene col
  // servizio locale prima che Firebase abbia ripristinato la
  // sessione — il cancello va riaperto riapplicando la voce di
  // navigazione corrente. Senza questo passaggio l'utente era
  // dentro ma restava fermo sulla schermata di accesso, e solo
  // un nuovo accesso a mano (che naviga per conto suo) lo
  // sbloccava: l'app «non memorizzava la password» anche con la
  // persistenza locale corretta.
  else if (isAuthenticated() && PUBLIC_VIEWS.has(currentView)) applyNavigationEntry(currentNavigationEntry());
  maybeShowWelcome();
}

// ------------------------------------------------------------------
// MESSAGGI PRIVATI E VIDEOCHIAMATE (release 1.3.0, funzioni
// aggiunte da Ivan): chat uno-a-uno in tempo reale via Firestore
// (la conversazione aperta si ricarica da sola ogni pochi secondi)
// e videochiamate sullo stesso motore Agora delle dirette, con
// flusso di chiamata nella collezione «calls». La schermata di
// chiamata è A TUTTO SCHERMO (video remoto bordo a bordo, propria
// anteprima piccola in un angolo, pulsanti sopra il video) e
// esistono anche le VIDEOCHIAMATE DI GRUPPO: si avviano da
// Messaggi o da una conversazione, si allargano da una chiamata
// in corso («Aggiungi persone») e mostrano i partecipanti in
// griglia; ognuno entra/esce da solo e la chiamata finisce
// quando escono tutti. Guide e pulsanti dicono sempre l'azione
// per esteso; gli stati vuoti spiegano il primo passo. LIMITE
// DICHIARATO IN APP: senza notifiche push la chiamata suona solo
// se chi riceve ha l'app aperta.
// ------------------------------------------------------------------
const messagesUi = { openId: null, timer: null };
const callUi = { callId: null, provider: null, muted: false, cameraOff: false, timer: null, joined: false, incomingId: null, mode: 'singolo', groupIncomingId: null, gridUids: new Set(), providerUnsubs: [], currentNames: {} };
let presenceTimer = null;

function stopMessagesPolling() {
  if (messagesUi.timer) { clearInterval(messagesUi.timer); messagesUi.timer = null; }
}

async function updateMessagesBadge() {
  const badge = $('#messages-badge');
  if (!badge) return;
  if (!isAuthenticated()) { badge.hidden = true; return; }
  try {
    const me = novitaMe();
    const conversations = await chatService.listConversationsFor(me.id);
    const total = chatTotalUnread(conversations, me.id);
    badge.textContent = total > 0 ? String(total) : '';
    badge.hidden = total <= 0;
  } catch { badge.hidden = true; }
}

async function renderMessages() {
  const root = $('#messages-root');
  if (!root || !isAuthenticated()) return;
  const me = novitaMe();
  if (messagesUi.openId) return renderConversationThread(root, me);
  stopMessagesPolling();
  let conversations = [];
  try { conversations = await chatService.listConversationsFor(me.id); } catch { conversations = []; }
  const groupCard = `<div class="card"><strong>👥 Videochiamata di gruppo</strong><p class="muted">Parla in video con più persone insieme, in una griglia: scegli almeno due persone dalle tue conversazioni. Ognuno può entrare e uscire quando vuole; la chiamata finisce quando escono tutti. Senza notifiche push, gli altri la vedono solo se hanno l'app aperta.</p><div class="actions"><button class="primary" type="button" data-group-call-start>📹 Avvia una videochiamata di gruppo</button></div></div>`;
  if (!conversations.length) {
    root.innerHTML = groupCard + '<div class="card"><strong>Nessuna conversazione ancora.</strong><p class="muted">Primo passo: vai su «Persone» o sulla mappa dei mestieri e tocca «✉️ Scrivi» vicino al nome di una persona.</p></div>';
    bindGroupCallStart(root, []);
    return;
  }
  root.innerHTML = groupCard + `<div class="catalog-list">${conversations.map(conv => {
    const otherId = chatOtherParticipant(conv, me.id);
    const otherName = (conv.names && conv.names[otherId]) || 'Persona';
    const unread = chatUnreadFor(conv, me.id);
    return `<div class="catalog-item"><strong>${escapeHtml(otherName)}</strong><span>${escapeHtml(conv.lastMessageText || 'Nessun messaggio ancora')}</span>${unread ? `<span class="nav-badge">${unread} non lett${unread === 1 ? 'o' : 'i'}</span>` : ''}<div class="actions"><button class="primary" type="button" data-conv-open="${escapeHtml(conv.id)}">Apri la conversazione con ${escapeHtml(otherName)}</button></div></div>`;
  }).join('')}</div>`;
  root.querySelectorAll('[data-conv-open]').forEach(btn => btn.addEventListener('click', () => {
    messagesUi.openId = btn.dataset.convOpen;
    renderMessages();
  }));
  bindGroupCallStart(root, conversations);
}

// Persone distinte con cui ho una conversazione: sono le persone
// che posso invitare in una videochiamata di gruppo.
function peopleFromConversations(conversations, meId) {
  const people = new Map();
  for (const conv of conversations || []) {
    for (const pid of Array.isArray(conv.participants) ? conv.participants : []) {
      const id = String(pid);
      if (id === String(meId) || people.has(id)) continue;
      people.set(id, { id, name: (conv.names && conv.names[id]) || 'Persona' });
    }
  }
  return [...people.values()];
}

function bindGroupCallStart(root, conversations) {
  const btn = root.querySelector('[data-group-call-start]');
  if (!btn) return;
  btn.addEventListener('click', async () => {
    const me = novitaMe();
    const people = peopleFromConversations(conversations, me.id);
    const chosen = await pickPeople({
      title: 'Videochiamata di gruppo: chi inviti?',
      note: 'Scegli almeno due persone. Entreranno dalla loro app, se ce l’hanno aperta.',
      people, preselectedIds: [], minSelected: 2
    });
    if (!chosen) return;
    if (callUi.callId) { toast('Hai già una chiamata aperta: chiudila prima di iniziarne un’altra.'); return; }
    const result = await callService.startGroupCall(me, chosen, {}).catch(() => ({ ok: false, errors: ['Non sono riuscito ad avviare la videochiamata di gruppo: controlla la connessione e riprova.'] }));
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    openCallScreen(result.item, 'caller');
  });
}

// Selettore persone condiviso (avvio gruppo e «aggiungi persone»
// a chiamata in corso): mostra le caselle, risolve con le persone
// scelte oppure null se si annulla. Mai un pannello muto: con
// l'elenco vuoto spiega il primo passo.
let peoplePickerResolve = null;
function pickPeople({ title, note, people, preselectedIds = [], minSelected = 1 }) {
  const overlay = $('#people-picker-overlay');
  if (!overlay) return Promise.resolve(null);
  if (peoplePickerResolve) peoplePickerResolve(null);
  const titleEl = $('#people-picker-title');
  if (titleEl) titleEl.textContent = title;
  const noteEl = $('#people-picker-note');
  if (noteEl) noteEl.textContent = note || '';
  const list = $('#people-picker-list');
  if (list) {
    list.innerHTML = people.length
      ? people.map(p => `<label><input type="checkbox" value="${escapeHtml(p.id)}" ${preselectedIds.map(String).includes(String(p.id)) ? 'checked' : ''}><span>${escapeHtml(p.name)}</span></label>`).join('')
      : '<p class="muted">Non hai ancora conversazioni con nessuno: prima vai su «Persone» e tocca «✉️ Scrivi» vicino a un nome, poi potrai invitare quella persona qui.</p>';
  }
  const confirmBtn = $('#people-picker-confirm');
  if (confirmBtn) {
    confirmBtn.textContent = minSelected > 1 ? `Conferma (almeno ${minSelected} persone)` : 'Conferma le persone scelte';
    confirmBtn.dataset.min = String(minSelected);
  }
  overlay.hidden = false;
  return new Promise(resolve => { peoplePickerResolve = resolve; });
}
function closePeoplePicker(value) {
  const overlay = $('#people-picker-overlay');
  if (overlay) overlay.hidden = true;
  const resolve = peoplePickerResolve;
  peoplePickerResolve = null;
  if (resolve) resolve(value);
}
function confirmPeoplePicker() {
  const list = $('#people-picker-list');
  if (!list) { closePeoplePicker(null); return; }
  const checked = [...list.querySelectorAll('input[type="checkbox"]:checked')];
  const min = Number($('#people-picker-confirm')?.dataset.min || 0);
  if (checked.length < min) { toast(`Scegli almeno ${min} persone per continuare.`); return; }
  const byId = new Map();
  list.querySelectorAll('label').forEach(label => {
    const input = label.querySelector('input[type="checkbox"]');
    const name = label.querySelector('span')?.textContent || 'Persona';
    if (input) byId.set(String(input.value), name);
  });
  closePeoplePicker(checked.map(input => ({ id: String(input.value), name: byId.get(String(input.value)) || 'Persona' })));
}

// Allegati della chat (foto, video, vocali — aggiunti il
// 2026-12-28 sera su richiesta di Ivan): il file viene caricato
// sullo stesso spazio esterno delle storie e dei video
// (Cloudinary, preset non firmato) e il messaggio porta solo
// l'indirizzo del file. La registrazione vocale usa il
// microfono del dispositivo (MediaRecorder): nessun file resta
// sul telefono, parte solo l'audio registrato quando si invia.
let chatAudio = { recorder: null, stream: null, chunks: [], timer: null, startedAt: 0 };
function stopChatAudioTracks() {
  if (chatAudio.timer) { clearInterval(chatAudio.timer); chatAudio.timer = null; }
  if (chatAudio.recorder && chatAudio.recorder.state !== 'inactive') {
    try { chatAudio.recorder.stop(); } catch { /* già fermo */ }
  }
  if (chatAudio.stream) {
    for (const track of chatAudio.stream.getTracks()) { try { track.stop(); } catch { /* traccia già chiusa */ } }
  }
  chatAudio = { recorder: null, stream: null, chunks: [], timer: null, startedAt: 0 };
}

function chatMediaHtml(m) {
  if (!m || !m.mediaUrl) return '';
  const url = escapeHtml(m.mediaUrl);
  if (m.mediaType === 'foto') return `<img class="chat-media" src="${url}" alt="Foto inviata in questa conversazione" loading="lazy">`;
  if (m.mediaType === 'video') return `<video class="chat-media" src="${url}" controls preload="metadata" playsinline></video>`;
  if (m.mediaType === 'audio') return `<audio class="chat-audio" src="${url}" controls preload="metadata"></audio>`;
  return '';
}

async function renderConversationThread(root, me) {
  stopChatAudioTracks();
  const conv = await chatService.getConversation(messagesUi.openId).catch(() => null);
  if (!conv) { messagesUi.openId = null; return renderMessages(); }
  const otherId = chatOtherParticipant(conv, me.id);
  const otherName = (conv.names && conv.names[otherId]) || 'Persona';
  await chatService.markConversationRead(conv.id, me.id).catch(() => {});
  updateMessagesBadge();
  const messages = await chatService.listMessages(conv.id).catch(() => []);
  root.innerHTML = `
    <div class="card chat-thread">
      <div class="actions">
        <button class="secondary" type="button" data-conv-back>⬅ Torna a tutte le conversazioni</button>
        <button class="primary" type="button" data-call-start>📹 Videochiama ${escapeHtml(otherName)}</button>
        <button class="secondary" type="button" data-group-call-thread>👥 Videochiamata di gruppo con ${escapeHtml(otherName)} e altri</button>
      </div>
      <h3>Conversazione con ${escapeHtml(otherName)}</h3>
      <div class="chat-messages" data-chat-messages>
        ${messages.length ? messages.map(m => `<div class="chat-bubble${String(m.senderId) === String(me.id) ? ' mine' : ''}">${chatMediaHtml(m)}${m.text ? `<p>${escapeHtml(m.text)}</p>` : ''}<span>${escapeHtml(m.senderName || '')}</span></div>`).join('') : '<p class="muted">Nessun messaggio ancora: scrivi tu il primo messaggio qui sotto.</p>'}
      </div>
      <form id="chat-form" class="form">
        <label><span>Scrivi un messaggio a ${escapeHtml(otherName)}</span>
          <input name="text" type="text" maxlength="1000" autocomplete="off" placeholder="Scrivi qui il messaggio…">
        </label>
        <div class="actions">
          <button class="secondary" type="button" data-chat-attach>📷 Allega foto o video</button>
          <button class="secondary" type="button" data-chat-record>🎤 Registra un vocale</button>
        </div>
        <input type="file" accept="image/*,video/*" data-chat-file hidden>
        <div class="chat-recording" data-chat-recording hidden>
          <p class="muted">🔴 Sto registrando… <span data-chat-rec-time>0:00</span></p>
          <div class="actions">
            <button class="primary" type="button" data-chat-rec-send>⏹ Ferma e invia il vocale</button>
            <button class="secondary" type="button" data-chat-rec-cancel>✖ Annulla la registrazione</button>
          </div>
        </div>
        <p class="muted" data-chat-status hidden></p>
        <p class="error" data-chat-error role="alert" hidden></p>
        <button class="primary arcade-big-btn" type="submit">Invia il messaggio</button>
      </form>
    </div>`;
  root.querySelector('[data-conv-back]').addEventListener('click', () => { messagesUi.openId = null; stopMessagesPolling(); renderMessages(); });
  root.querySelector('[data-call-start]').addEventListener('click', () => startVideoCall({ id: otherId, name: otherName }));
  root.querySelector('[data-group-call-thread]')?.addEventListener('click', async () => {
    if (callUi.callId) { toast('Hai già una chiamata aperta: chiudila prima di iniziarne un’altra.'); return; }
    const conversations = await chatService.listConversationsFor(me.id).catch(() => []);
    const people = peopleFromConversations(conversations, me.id);
    const chosen = await pickPeople({
      title: 'Videochiamata di gruppo: chi inviti?',
      note: `${otherName} è già selezionato: scegli almeno un’altra persona. Gli invitati entrano dalla loro app, se ce l’hanno aperta.`,
      people, preselectedIds: [otherId], minSelected: 2
    });
    if (!chosen) return;
    const result = await callService.startGroupCall(me, chosen, { conversationId: conv.id }).catch(() => ({ ok: false, errors: ['Non sono riuscito ad avviare la videochiamata di gruppo: controlla la connessione e riprova.'] }));
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    openCallScreen(result.item, 'caller');
  });
  const form = root.querySelector('#chat-form');
  const errorEl = form.querySelector('[data-chat-error]');
  const statusEl = form.querySelector('[data-chat-status]');
  const showChatError = message => { errorEl.textContent = message; errorEl.hidden = !message; };
  const showChatStatus = message => { statusEl.textContent = message; statusEl.hidden = !message; };
  // Carica un file sullo spazio esterno e invia il messaggio con
  // l'allegato. Ogni fallimento diventa un messaggio visibile:
  // mai un tocco muto (regola fissata dopo i blocchi del 2026-12-28).
  const sendChatMedia = async (file, mediaType) => {
    if (!mediaStorageAdapter || typeof mediaStorageAdapter.upload !== 'function') {
      showChatError('Lo spazio per foto e video non è configurato: l’allegato non può partire da qui.');
      return;
    }
    showChatError('');
    showChatStatus(mediaType === 'audio' ? 'Invio del vocale in corso…' : 'Invio dell’allegato in corso…');
    const uploaded = await mediaStorageAdapter.upload(file, { folder: 'mani-nel-mondo/chat' }).catch(() => null);
    if (!uploaded || !uploaded.ok) {
      showChatStatus('');
      showChatError((uploaded && uploaded.errors && uploaded.errors.join(' ')) || 'Caricamento non riuscito: controlla la connessione e riprova.');
      return;
    }
    const caption = form.querySelector('[name="text"]').value;
    const result = await chatService.sendMediaMessage(conv.id, me, { mediaUrl: uploaded.remoteUrl, mediaType, text: caption }).catch(() => ({ ok: false, errors: ['Invio non riuscito: controlla la connessione e riprova.'] }));
    showChatStatus('');
    if (!result.ok) { showChatError(result.errors.join(' ')); return; }
    form.querySelector('[name="text"]').value = '';
    renderConversationThread(root, me);
  };
  const fileInput = form.querySelector('[data-chat-file]');
  form.querySelector('[data-chat-attach]').addEventListener('click', () => { showChatError(''); fileInput.click(); });
  fileInput.addEventListener('change', () => {
    const file = fileInput.files && fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    const mediaType = file.type.startsWith('video/') ? 'video' : (file.type.startsWith('image/') ? 'foto' : '');
    if (!mediaType) { showChatError('Questo file non è una foto né un video: scegli un’immagine o un video dalla galleria.'); return; }
    sendChatMedia(file, mediaType);
  });
  // Registrazione vocale: un tocco avvia, poi «Ferma e invia»
  // oppure «Annulla». Tetto di 5 minuti, fermata automatica.
  const recBox = form.querySelector('[data-chat-recording]');
  const recTime = form.querySelector('[data-chat-rec-time]');
  const recordBtn = form.querySelector('[data-chat-record]');
  const fmtRecTime = ms => `${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
  recordBtn.addEventListener('click', async () => {
    showChatError('');
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      showChatError('Questo dispositivo non può registrare vocali dall’app: usa la scrittura oppure allega un file.');
      return;
    }
    let stream = null;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch { showChatError('Microfono non disponibile: controlla il permesso del microfono per l’app e riprova.'); return; }
    const mime = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus'].find(t => { try { return MediaRecorder.isTypeSupported(t); } catch { return false; } }) || '';
    let recorder = null;
    try { recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream); }
    catch { for (const track of stream.getTracks()) track.stop(); showChatError('Registrazione non riuscita su questo dispositivo: riprova.'); return; }
    chatAudio = { recorder, stream, chunks: [], timer: null, startedAt: Date.now() };
    recorder.addEventListener('dataavailable', event => { if (event.data && event.data.size) chatAudio.chunks.push(event.data); });
    recorder.start();
    recBox.hidden = false;
    recordBtn.disabled = true;
    recTime.textContent = '0:00';
    chatAudio.timer = setInterval(() => {
      const elapsed = Date.now() - chatAudio.startedAt;
      recTime.textContent = fmtRecTime(elapsed);
      if (elapsed >= 5 * 60 * 1000) form.querySelector('[data-chat-rec-send]')?.click();
    }, 500);
  });
  form.querySelector('[data-chat-rec-cancel]').addEventListener('click', () => {
    stopChatAudioTracks();
    recBox.hidden = true;
    recordBtn.disabled = false;
  });
  form.querySelector('[data-chat-rec-send]').addEventListener('click', () => {
    const { recorder, chunks } = chatAudio;
    if (!recorder) return;
    if (chatAudio.timer) { clearInterval(chatAudio.timer); chatAudio.timer = null; }
    const type = recorder.mimeType || 'audio/webm';
    recorder.addEventListener('stop', () => {
      const ext = type.includes('mp4') ? 'm4a' : (type.includes('ogg') ? 'ogg' : 'webm');
      const file = new File([new Blob(chunks, { type })], `vocale-${Date.now()}.${ext}`, { type });
      stopChatAudioTracks();
      if (form.isConnected) sendChatMedia(file, 'audio');
    }, { once: true });
    try { recorder.stop(); } catch { stopChatAudioTracks(); }
    recBox.hidden = true;
    recordBtn.disabled = false;
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const input = form.querySelector('[name="text"]');
    const result = await chatService.sendMessage(conv.id, me, input.value);
    if (!result.ok) {
      showChatError(result.errors.join(' '));
      return;
    }
    input.value = '';
    renderConversationThread(root, me);
  });
  const scroller = root.querySelector('[data-chat-messages]');
  if (scroller) scroller.scrollTop = scroller.scrollHeight;
  stopMessagesPolling();
  messagesUi.timer = setInterval(async () => {
    if (currentView !== 'messages' || !messagesUi.openId) { stopMessagesPolling(); return; }
    if (chatAudio.recorder) return; // registrazione in corso: non ridisegnare
    const input = root.querySelector('#chat-form [name="text"]');
    if (input && document.activeElement === input && input.value) return; // non disturbare chi sta scrivendo
    const fresh = await chatService.listMessages(conv.id).catch(() => null);
    if (fresh && fresh.length !== messages.length) renderConversationThread(root, me);
  }, 3000);
}

async function openChatWithPerson(person) {
  // Mai un pulsante muto: qualsiasi errore imprevisto del servizio
  // diventa un avviso visibile (difetto 2026-12-28: «Scrivi a …»
  // dalla mappa e da Persone non faceva niente, senza messaggi).
  try {
    const me = novitaMe();
    const result = await chatService.openConversation(me, person);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    messagesUi.openId = result.item.id;
    navigateTo({ view: 'messages' });
    renderMessages();
  } catch {
    toast('Non sono riuscito ad aprire la chat: controlla la connessione e riprova.');
  }
}

document.addEventListener('click', event => {
  const chatBtn = event.target.closest('[data-chat-open]');
  if (chatBtn) { openChatWithPerson({ id: chatBtn.dataset.chatOpen, name: chatBtn.dataset.chatName || 'Persona' }); return; }
  const callBtn = event.target.closest('[data-call-open]');
  if (callBtn) { startVideoCall({ id: callBtn.dataset.callOpen, name: callBtn.dataset.chatName || 'Persona' }); }
});

// --- Videochiamate -------------------------------------------------

function setCallStatus(text) { const el = $('#call-status'); if (el) el.textContent = text; }
function setCallNote(text) { const el = $('#call-note'); if (el) el.textContent = text || ''; }

async function startVideoCall(other) {
  try {
    const me = novitaMe();
    if (callUi.callId) { toast('Hai già una chiamata aperta: chiudila prima di iniziarne un’altra.'); return; }
    const result = await callService.startCall(me, other);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    openCallScreen(result.item, 'caller');
  } catch {
    toast('Non sono riuscito ad avviare la videochiamata: controlla la connessione e riprova.');
  }
}

function openCallScreen(call, role) {
  callUi.callId = call.id;
  callUi.joined = false;
  callUi.muted = false;
  callUi.cameraOff = false;
  const screen = $('#call-screen');
  if (screen) screen.hidden = false;
  const muteBtn = $('#call-mute');
  if (muteBtn) muteBtn.textContent = '🔇 Spegni il microfono';
  const camBtn = $('#call-camera');
  if (camBtn) camBtn.textContent = '📷 Spegni la camera';
  applyCallScreenMode(call);
  if (callIsGroup(call)) {
    setCallNote('Videochiamata di gruppo: puoi uscire quando vuoi, la chiamata resta aperta per gli altri e finisce quando escono tutti. Senza notifiche push, gli invitati la vedono solo con l’app aperta.');
  } else {
    const other = callOtherParty(call, novitaMe().id);
    setCallStatus(role === 'caller'
      ? `Chiamata a ${other?.name || 'la persona'}… in attesa di risposta.`
      : `In collegamento con ${other?.name || 'la persona'}…`);
    setCallNote('Senza notifiche push, la chiamata suona solo se l’altra persona ha l’app aperta in questo momento.');
  }
  startCallPolling();
}

// Imposta la schermata in base al tipo di chiamata: uno-a-uno =
// video remoto a tutto schermo; gruppo = griglia dei partecipanti
// e pulsante «Esci» (uscire non chiude la chiamata agli altri).
// Si richiama anche quando una uno-a-uno diventa di gruppo.
function applyCallScreenMode(call) {
  const me = novitaMe();
  callUi.mode = callIsGroup(call) ? 'gruppo' : 'singolo';
  if (callIsGroup(call)) callUi.currentNames = call.participantNames || {};
  const isGroup = callUi.mode === 'gruppo';
  const remote = $('#call-remote');
  if (remote) remote.hidden = isGroup;
  const grid = $('#call-grid');
  if (grid) grid.hidden = !isGroup;
  const addBtn = $('#call-add');
  if (addBtn) addBtn.hidden = false;
  const endBtn = $('#call-end');
  if (endBtn) endBtn.textContent = isGroup ? '🚪 Esci dalla videochiamata di gruppo' : '📞 Chiudi la chiamata';
  const title = $('#call-title');
  if (title) {
    if (isGroup) {
      const total = groupCallMembers(call).length;
      title.textContent = `Videochiamata di gruppo · ${total} persone invitate`;
    } else {
      const other = callOtherParty(call, me.id);
      title.textContent = `Videochiamata con ${other?.name || 'la persona'}`;
    }
  }
  if (isGroup) refreshGroupStatus(call);
}

// Testo di stato del gruppo: chi è dentro in questo momento.
function refreshGroupStatus(call) {
  const me = novitaMe();
  const joined = groupCallJoined(call);
  const names = joined.map(id => groupCallName(call, id) || 'Persona');
  setCallStatus(joined.length <= 1
    ? 'Sei dentro: in attesa che gli altri entrino nella videochiamata di gruppo…'
    : `In videochiamata di gruppo: ${names.length} persone dentro (${names.join(', ')}).`);
}

function startCallPolling() {
  stopCallPolling();
  callUi.timer = setInterval(pollCallState, 2000);
  pollCallState();
}
function stopCallPolling() {
  if (callUi.timer) { clearInterval(callUi.timer); callUi.timer = null; }
}

async function pollCallState() {
  if (!callUi.callId) { stopCallPolling(); return; }
  const me = novitaMe();
  const call = await callService.getCall(callUi.callId).catch(() => null);
  if (!call) return;
  if (callIsGroup(call) && callUi.mode !== 'gruppo') {
    // Una uno-a-uno è stata allargata a gruppo mentre ero dentro:
    // la schermata passa alla griglia e i video si spostano lì.
    applyCallScreenMode(call);
    if (callUi.joined) syncGridFromSession(call);
  }
  if (call.status === 'in-corso' && !callUi.joined) {
    callUi.joined = true;
    if (!callIsGroup(call)) setCallStatus('Risposta ricevuta: collegamento video in corso…');
    joinCallMedia(call);
  }
  if (callIsGroup(call) && call.status !== 'chiusa') refreshGroupStatus(call);
  if (call.status === 'chiamata' && String(call.callerId) === String(me.id)) {
    const started = Date.parse(call.createdAt || '') || Date.now();
    if (Date.now() - started >= CALL_RING_TIMEOUT_MS) {
      const expired = await callService.expireCall(call.id, me.id).catch(() => ({ ok: false }));
      if (expired.ok) {
        stopCallPolling();
        setCallStatus(callEndReasonText('nessuna-risposta'));
        setCallNote('La persona non ha risposto entro 45 secondi e la chiamata è chiusa. Puoi riprovare oppure scriverle un messaggio.');
      }
    }
  }
  if (call.status === 'chiusa') {
    stopCallPolling();
    await leaveCallMedia();
    setCallStatus(callEndReasonText(call.endReason));
    setCallNote('La chiamata è finita: tocca il pulsante qui sotto per tornare all’app.');
  }
}

async function joinCallMedia(call) {
  const me = novitaMe();
  try {
    if (!callUi.provider) {
      callUi.provider = createAgoraStreamingProvider();
      attachCallGridHandlers(callUi.provider);
    }
    const isGroup = callIsGroup(call);
    // Nel gruppo NON si passa l'elemento remoto singolo: ogni
    // persona va nella sua cella della griglia (gestori sotto).
    const result = await callUi.provider.start({ id: call.channel }, isGroup
      ? { uid: me.id, localElement: $('#call-local') }
      : { uid: me.id, localElement: $('#call-local'), remoteElement: $('#call-remote') });
    if (result && result.mode === 'agora') {
      if (isGroup) { refreshGroupStatus(call); syncGridFromSession(call); } else { setCallStatus('Siete in videochiamata: video e audio sono collegati.'); }
      setCallNote('');
    } else {
      setCallStatus('Chiamata aperta, ma il video non è partito in questo ambiente.');
      setCallNote(`Motivo tecnico: ${result?.fallback || 'video-non-disponibile'}. La chiamata risulta aperta: potete chiuderla con il pulsante qui sotto.`);
    }
  } catch {
    setCallStatus('Chiamata aperta, ma il video non è partito in questo ambiente.');
    setCallNote('Motivo tecnico: errore di collegamento video. La chiamata risulta aperta.');
  }
}

// --- Griglia della videochiamata di gruppo -----------------------
// Ogni persona remota ha la sua cella con il nome; la disposizione
// (colonne × righe) la decide groupGridLayout in calls.js.
function attachCallGridHandlers(provider) {
  callUi.providerUnsubs.push(provider.on('user-published', ({ user, mediaType }) => {
    if (callUi.mode !== 'gruppo' || mediaType !== 'video' || !user) return;
    const cell = ensureGridCell(user.uid);
    if (cell && user.videoTrack) { try { user.videoTrack.play(cell); } catch { /* cella non pronta */ } }
  }));
  callUi.providerUnsubs.push(provider.on('user-left', ({ user }) => {
    if (callUi.mode !== 'gruppo' || !user) return;
    removeGridCell(user.uid);
  }));
}

function gridNameFor(uid) {
  return groupCallName({ participantNames: callUi.currentNames || {} }, uid) || 'Persona';
}

function ensureGridCell(uid) {
  const grid = $('#call-grid');
  if (!grid || uid === undefined || uid === null) return null;
  const key = String(uid);
  let cell = grid.querySelector(`[data-grid-uid="${CSS.escape(key)}"]`);
  if (!cell) {
    cell = document.createElement('div');
    cell.className = 'call-grid-cell';
    cell.dataset.gridUid = key;
    const label = document.createElement('span');
    label.className = 'call-grid-name';
    label.textContent = gridNameFor(key);
    cell.appendChild(label);
    grid.appendChild(cell);
    callUi.gridUids.add(key);
    layoutGrid();
  }
  return cell;
}

function removeGridCell(uid) {
  const grid = $('#call-grid');
  if (!grid) return;
  const key = String(uid);
  grid.querySelector(`[data-grid-uid="${CSS.escape(key)}"]`)?.remove();
  callUi.gridUids.delete(key);
  layoutGrid();
}

function layoutGrid() {
  const grid = $('#call-grid');
  if (!grid) return;
  const { columns, rows } = groupGridLayout(Math.max(1, callUi.gridUids.size));
  grid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
}

function clearGrid() {
  const grid = $('#call-grid');
  if (grid) grid.innerHTML = '';
  callUi.gridUids = new Set();
}

// Dopo l'ingresso (o dopo che una uno-a-uno è diventata gruppo)
// allinea la griglia alle persone già nel canale Agora.
function syncGridFromSession(call) {
  if (call) callUi.currentNames = call.participantNames || {};
  const session = callUi.provider?.getSession?.();
  if (!session) return;
  for (const user of session.remoteUsers || []) {
    if (!user) continue;
    const cell = ensureGridCell(user.uid);
    if (cell && user.videoTrack) { try { user.videoTrack.play(cell); } catch { /* già in riproduzione */ } }
  }
}

async function leaveCallMedia() {
  for (const unsub of callUi.providerUnsubs) { try { unsub(); } catch { /* già tolto */ } }
  callUi.providerUnsubs = [];
  if (callUi.provider) {
    try { await callUi.provider.stop(); } catch { /* già uscito */ }
    callUi.provider = null;
  }
  clearGrid();
  callUi.joined = false;
}

async function closeCallScreen() {
  stopCallPolling();
  await leaveCallMedia();
  callUi.callId = null;
  callUi.mode = 'singolo';
  callUi.currentNames = {};
  const screen = $('#call-screen');
  if (screen) screen.hidden = true;
}

async function endCallFromScreen() {
  const me = novitaMe();
  if (callUi.callId) {
    const call = await callService.getCall(callUi.callId).catch(() => null);
    if (call && call.status !== 'chiusa') {
      if (callIsGroup(call)) {
        // Nel gruppo il pulsante è «Esci»: esco io soltanto, la
        // chiamata resta aperta per le altre persone.
        await callService.leaveGroupCall(callUi.callId, me.id).catch(() => {});
        await closeCallScreen();
        toast('Sei uscito dalla videochiamata di gruppo: per gli altri resta aperta.');
        return;
      }
      await callService.endCall(callUi.callId, me.id).catch(() => {});
    }
  }
  await closeCallScreen();
  toast('Chiamata chiusa.');
}

// «➕ Aggiungi persone» a chiamata in corso: su una uno-a-uno la
// trasforma in videochiamata di gruppo, su un gruppo lo allarga.
// Gli aggiunti vedono l'invito con l'app aperta.
async function addPeopleToCall() {
  const me = novitaMe();
  if (!callUi.callId) return;
  const call = await callService.getCall(callUi.callId).catch(() => null);
  if (!call || call.status === 'chiusa') { toast('La chiamata è già chiusa.'); return; }
  const alreadyIn = callIsGroup(call)
    ? groupCallMembers(call)
    : [String(call.callerId), String(call.calleeId)];
  const conversations = await chatService.listConversationsFor(me.id).catch(() => []);
  const people = peopleFromConversations(conversations, me.id).filter(p => !alreadyIn.includes(String(p.id)));
  const chosen = await pickPeople({
    title: 'Aggiungi persone alla chiamata',
    note: 'Le persone scelte vedranno l’invito a entrare, se hanno l’app aperta.',
    people, preselectedIds: [], minSelected: 1
  });
  if (!chosen) return;
  const result = await callService.addGroupMembers(call.id, me, chosen).catch(() => ({ ok: false, errors: ['Non sono riuscito ad aggiungere le persone: controlla la connessione e riprova.'] }));
  if (!result.ok) { toast(result.errors.join(' ')); return; }
  applyCallScreenMode(result.item);
  if (callUi.joined) syncGridFromSession(result.item);
  toast(`Ho invitato ${chosen.map(p => p.name).join(', ')}: la chiamata ora è di gruppo.`);
}

async function toggleCallMute() {
  callUi.muted = !callUi.muted;
  if (callUi.provider) await callUi.provider.setLocalAudioEnabled(!callUi.muted);
  const btn = $('#call-mute');
  if (btn) btn.textContent = callUi.muted ? '🔊 Riattiva il microfono' : '🔇 Spegni il microfono';
}

async function toggleCallCamera() {
  callUi.cameraOff = !callUi.cameraOff;
  if (callUi.provider) await callUi.provider.setLocalVideoEnabled(!callUi.cameraOff);
  const btn = $('#call-camera');
  if (btn) btn.textContent = callUi.cameraOff ? '📷 Accendi la camera' : '📷 Spegni la camera';
}

// Presenza: ogni pochi secondi si controlla se qualcuno sta
// chiamando (la schermata di arrivo compare solo con l'app
// aperta: è il limite dichiarato delle notifiche push assenti).
function startPresenceLoops() {
  if (presenceTimer || !isAuthenticated()) return;
  presenceTimer = setInterval(checkIncomingCalls, 4000);
  checkIncomingCalls();
}

async function checkIncomingCalls() {
  if (!isAuthenticated()) return;
  const me = novitaMe();
  if (callUi.incomingId) {
    const current = await callService.getCall(callUi.incomingId).catch(() => null);
    if (!current || current.status !== 'chiamata') hideIncomingCall();
    return;
  }
  if (callUi.groupIncomingId) {
    const current = await callService.getCall(callUi.groupIncomingId).catch(() => null);
    if (!current || current.status === 'chiusa'
      || groupCallJoined(current).includes(String(me.id))
      || !current.participantIds?.map(String).includes(String(me.id))) hideGroupCallInvite();
    return;
  }
  if (callUi.callId) return;
  const incoming = await callService.incomingCallFor(me.id).catch(() => null);
  if (incoming) {
    const started = Date.parse(incoming.createdAt || '') || Date.now();
    if (Date.now() - started >= CALL_RING_TIMEOUT_MS) {
      await callService.expireCall(incoming.id, me.id).catch(() => {});
      return;
    }
    callUi.incomingId = incoming.id;
    const text = $('#incoming-call-text');
    if (text) text.textContent = `${incoming.callerName || 'Una persona'} ti sta videochiamando. Tocca «Accetta la videochiamata» per rispondere con video e audio, oppure «Rifiuta la videochiamata».`;
    const overlay = $('#incoming-call-overlay');
    if (overlay) overlay.hidden = false;
    return;
  }
  // Invito a una videochiamata di gruppo già in corso: compare
  // solo con l'app aperta, come per le uno-a-uno.
  const groupIncoming = await callService.incomingGroupCallFor(me.id).catch(() => null);
  if (!groupIncoming) return;
  callUi.groupIncomingId = groupIncoming.id;
  const total = groupCallMembers(groupIncoming).length;
  const inside = groupCallJoined(groupIncoming).length;
  const text = $('#group-call-text');
  if (text) text.textContent = `${groupIncoming.callerName || 'Una persona'} ha avviato una videochiamata di gruppo con ${total} persone (${inside} già dentro). Tocca «Entra nella videochiamata di gruppo» per partecipare con video e audio, oppure «Non ora».`;
  const overlay = $('#group-call-overlay');
  if (overlay) overlay.hidden = false;
}

function hideGroupCallInvite() {
  callUi.groupIncomingId = null;
  const overlay = $('#group-call-overlay');
  if (overlay) overlay.hidden = true;
}

async function joinIncomingGroupCall() {
  const me = novitaMe();
  const id = callUi.groupIncomingId;
  hideGroupCallInvite();
  if (!id) return;
  const result = await callService.joinGroupCall(id, me.id);
  if (!result.ok) { toast(result.errors.join(' ')); return; }
  openCallScreen(result.item, 'member');
}

async function declineIncomingGroupCall() {
  const me = novitaMe();
  const id = callUi.groupIncomingId;
  hideGroupCallInvite();
  if (!id) return;
  const result = await callService.declineGroupCall(id, me.id);
  toast(result.ok ? 'Va bene: non ti ripropongo questa videochiamata di gruppo.' : result.errors.join(' '));
}

function hideIncomingCall() {
  callUi.incomingId = null;
  const overlay = $('#incoming-call-overlay');
  if (overlay) overlay.hidden = true;
}

async function acceptIncomingCall() {
  const me = novitaMe();
  const id = callUi.incomingId;
  hideIncomingCall();
  if (!id) return;
  const result = await callService.acceptCall(id, me.id);
  if (!result.ok) { toast(result.errors.join(' ')); return; }
  openCallScreen(result.item, 'callee');
}

async function rejectIncomingCall() {
  const me = novitaMe();
  const id = callUi.incomingId;
  hideIncomingCall();
  if (!id) return;
  const result = await callService.rejectCall(id, me.id);
  toast(result.ok ? 'Videochiamata rifiutata.' : result.errors.join(' '));
}

$('#incoming-call-accept')?.addEventListener('click', acceptIncomingCall);
$('#incoming-call-reject')?.addEventListener('click', rejectIncomingCall);
$('#group-call-join')?.addEventListener('click', joinIncomingGroupCall);
$('#group-call-decline')?.addEventListener('click', declineIncomingGroupCall);
$('#call-end')?.addEventListener('click', endCallFromScreen);
$('#call-mute')?.addEventListener('click', toggleCallMute);
$('#call-camera')?.addEventListener('click', toggleCallCamera);
$('#call-add')?.addEventListener('click', addPeopleToCall);
$('#people-picker-confirm')?.addEventListener('click', confirmPeoplePicker);
$('#people-picker-cancel')?.addEventListener('click', () => closePeoplePicker(null));

// ------------------------------------------------------------------
// BENVENUTO GUIDATO (release 1.2.6, principio di Ivan: «l'app deve
// aiutare da sola a capire cosa fare»). Alla prima apertura dopo
// la registrazione compare un riquadro con le 3 cose principali da
// provare; i pulsanti portano diritti alla sezione giusta. Si
// mostra una volta sola: chiuderlo o usarlo lo spegne per sempre
// su questo dispositivo.
// ------------------------------------------------------------------
const WELCOME_KEY = 'mani-welcome-pending';
function maybeShowWelcome() {
  const box = $('#welcome-box');
  if (!box) return;
  let pending = false;
  try { pending = localStorage.getItem(WELCOME_KEY) === '1'; } catch { pending = false; }
  box.hidden = !(pending && isAuthenticated());
}
function dismissWelcome() {
  try { localStorage.removeItem(WELCOME_KEY); } catch { /* archivio non disponibile */ }
  const box = $('#welcome-box');
  if (box) box.hidden = true;
}
$('#welcome-close')?.addEventListener('click', dismissWelcome);
document.querySelectorAll('[data-welcome-go]').forEach(btn => btn.addEventListener('click', () => {
  const target = btn.dataset.welcomeGo;
  dismissWelcome();
  if (target === 'live') {
    document.querySelector('button[data-view="live"]')?.click();
    return;
  }
  document.querySelector('button[data-view="novita"]')?.click();
  const featureKey = target === 'map' ? 'mappa' : 'sfida-nazioni';
  let tries = 0;
  const timer = setInterval(() => {
    tries += 1;
    const toggle = document.querySelector(`[data-novita-toggle="${featureKey}"]`);
    if (toggle) { toggle.click(); clearInterval(timer); }
    else if (tries > 24) clearInterval(timer);
  }, 250);
}));

// ------------------------------------------------------------------
// Sezione «Novità» — le 30 funzioni approvate da Ivan (descrittori in
// novita.js). Ogni funzione è un pannello che si apre dalla lista:
// i contenuti passano dal novitaService, che usa lo stesso archivio
// degli altri servizi (Firestore in cloud, locale in demo).
// ------------------------------------------------------------------
let novitaOpenKey = null;
let pausaJokeIndex = 0;
let pausaTimer = null;

function novitaMe() {
  return {
    id: currentAccountId(),
    name: currentDisplayName(),
    occupation: currentOccupation(),
    country: currentCountry()
  };
}

async function novitaPeople() {
  // Persone per Mappa, Recensioni e Passaparola: in cloud i profili
  // veri degli iscritti (Firestore); in demo locale gli esempi.
  if (demoContentVisible()) {
    return EXAMPLE_PROFILES.map(p => ({ id: p.id, name: p.name, occupation: p.occupation, country: p.country, city: p.city || '', bio: p.story || '' }));
  }
  if (typeof accountService.listProfiles === 'function') {
    try { return await accountService.listProfiles(); } catch { return []; }
  }
  return [];
}

// Legge un testo a voce nella lingua indicata (codice dell'elenco
// unico o etichetta BCP-47). Se il dispositivo NON ha una voce per
// quella lingua, non legge con la voce sbagliata: restituisce false
// e chi chiama lo dichiara, mostrando almeno il testo tradotto.
function speakText(text, lang) {
  try {
    const synth = window.speechSynthesis;
    if (!synth) { toast('Lettura a voce non disponibile su questo dispositivo.'); return false; }
    const entry = translationLanguage(lang);
    const tag = entry ? entry.speech : (lang || 'it-IT');
    const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
    const voice = entry ? findVoiceForLang(voices, entry.code) : null;
    if (entry && voices.length && !voice) return false;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = tag;
    if (voice) utterance.voice = voice;
    synth.speak(utterance);
    return true;
  } catch { toast('Lettura a voce non riuscita.'); return false; }
}

let aiPanelOpen = false;

async function renderNovita() {
  const root = document.querySelector('#novita-root');
  if (!root) return;
  const active = document.activeElement;
  if (active && root.contains(active) && ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName)) return;
  let html = `
    <div class="card novita-card">
      <button class="novita-head" type="button" data-ai-toggle>
        <strong>🤖 Intelligenza Artificiale — Crea i tuoi video</strong><span>${aiPanelOpen ? 'Chiudi' : 'Apri'}</span>
      </button>
      <p class="muted">Crea video con l’AI da una frase o da una foto e pagali con le monete comprate: scegli tipo, livello e durata, vedi il costo prima e confermi tu.</p>
      ${aiPanelOpen ? '<div class="novita-panel" data-ai-panel><p class="muted">Caricamento…</p></div>' : ''}
    </div>`;
  for (const group of NOVITA_GROUPS) {
    html += `<h3 class="novita-group">${escapeHtml(t('novita.g' + group.id))}</h3>`;
    for (const feature of NOVITA_FEATURES.filter(f => f.group === group.id)) {
      const open = novitaOpenKey === feature.key;
      html += `<div class="card novita-card">
        <button class="novita-head" type="button" data-novita-toggle="${feature.key}">
          <strong>${escapeHtml(featureUiName(feature))}</strong><span>${open ? t('novita.close') : t('novita.open')}</span>
        </button>
        <p class="muted">${escapeHtml(feature.desc)}</p>
        ${open ? `<div class="novita-panel" id="novita-panel-${feature.key}"><p class="muted">Caricamento…</p></div>` : ''}
      </div>`;
    }
  }
  root.innerHTML = html;
  root.querySelector('[data-ai-toggle]')?.addEventListener('click', () => {
    aiPanelOpen = !aiPanelOpen;
    renderNovita();
  });
  if (aiPanelOpen) {
    const aiPanel = root.querySelector('[data-ai-panel]');
    if (aiPanel) {
      try { await renderAiPanel(aiPanel); } catch (error) { console.warn('Sezione AI non caricata:', error); }
    }
  }
  root.querySelectorAll('[data-novita-toggle]').forEach(btn => btn.addEventListener('click', () => {
    novitaOpenKey = novitaOpenKey === btn.dataset.novitaToggle ? null : btn.dataset.novitaToggle;
    renderNovita();
  }));
  if (novitaOpenKey) {
    const feature = novitaFeature(novitaOpenKey);
    if (feature) {
      try { await renderNovitaPanel(feature); }
      catch (error) { console.warn('Novità non caricata:', error); }
    }
  }
}



// ------------------------------------------------------------------
// PAGAMENTI VELOCI STRIPE CONNECT (blocco F, release 1.3.0) —
// schermate. Gate: senza l'account Stripe di Mani nel Mondo attivo
// sul server, i pulsanti mostrano «Pagamenti in attivazione» e non
// si addebita nulla. Con il servizio attivo: il vincitore paga in
// pochi secondi nel foglio sicuro Stripe (i dati carta non
// toccano mai i nostri server), l'ordine diventa «pagato» SOLO
// dopo la rilettura dello stato dal server, e parte il riepilogo
// automatico in chat. Commissione 6% mostrata in chiaro.
// ------------------------------------------------------------------
let paymentsServerCache = { at: 0, status: null };

async function paymentsServerStatus() {
  if (paymentsServerCache.status && Date.now() - paymentsServerCache.at < 30000) return paymentsServerCache.status;
  let status = { available: false, mode: 'gate', publishableKey: '' };
  try {
    const response = await fetch(`${AI_SERVER_BASE}/payments/status`);
    if (response.ok) status = await response.json();
  } catch { /* server non raggiungibile: resta il gate */ }
  paymentsServerCache = { at: Date.now(), status };
  return status;
}

async function sellerProfileById(userId) {
  if (typeof accountService.listProfiles === 'function') {
    try {
      const people = await accountService.listProfiles();
      const found = people.find(p => String(p.id) === String(userId));
      if (found) return found;
    } catch { /* si ripiega sul profilo minimo */ }
  }
  const me = accountService.currentUser();
  if (me && String(me.id) === String(userId)) return me;
  return { id: userId, name: '', sellerActive: false, stripeOnboarded: false, stripeAccountId: '' };
}

async function payOrderFlow(order, noteEl, cardSlot) {
  const say = text => { if (noteEl) noteEl.textContent = text; };
  const status = await paymentsServerStatus();
  if (!status.available) {
    say('Pagamenti in attivazione: il pagamento in app si accende quando l’account Stripe di Mani nel Mondo è attivo. Per ora concorda pagamento e consegna in chat col venditore: nessun addebito è stato fatto.');
    return;
  }
  if (!status.publishableKey || typeof window.Stripe !== 'function') {
    say('Foglio di pagamento sicuro non disponibile su questo dispositivo: riprova dall’app o concorda il pagamento in chat.');
    return;
  }
  say('Preparo il pagamento sicuro…');
  let checkout;
  try {
    const response = await fetch(`${AI_SERVER_BASE}/payments/checkout`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderId: order.id, productName: order.productName, totalCents: orderTotalCents(order), sellerAccountId: order.sellerStripeAccountId })
    });
    checkout = await response.json();
    if (!response.ok) throw new Error(checkout.error || 'Pagamento non avviato.');
  } catch (error) { say(`Pagamento non avviato: ${error.message}`); return; }
  const attached = await paymentsService.attachPaymentIntent(order.id, checkout.paymentIntentId);
  if (!attached.ok) { say(attached.errors.join(' ')); return; }
  const stripe = window.Stripe(status.publishableKey);
  const elements = stripe.elements();
  cardSlot.innerHTML = `
    <form data-pay-form class="form">
      <label>Carta di pagamento (foglio sicuro Stripe)<div data-pay-card class="stripe-card-slot"></div></label>
      <p class="error" data-pay-error role="alert"></p>
      <button class="primary" type="submit">Paga ora ${formatEuroCents(orderTotalCents(order))}</button>
    </form>`;
  const cardEl = elements.create('card');
  cardEl.mount(cardSlot.querySelector('[data-pay-card]'));
  cardSlot.querySelector('[data-pay-form]').addEventListener('submit', async event => {
    event.preventDefault();
    const errEl = cardSlot.querySelector('[data-pay-error]');
    say('Pagamento in corso…');
    const confirmed = await stripe.confirmCardPayment(checkout.clientSecret, { payment_method: { card: cardEl } });
    if (confirmed.error) { if (errEl) errEl.textContent = `Pagamento non riuscito: ${confirmed.error.message}`; say(''); return; }
    // Mai fidarsi del solo client: lo stato si rilegge dal server.
    let intentStatus = null;
    try {
      const response = await fetch(`${AI_SERVER_BASE}/payments/intent/${encodeURIComponent(checkout.paymentIntentId)}`);
      if (response.ok) intentStatus = await response.json();
    } catch { /* resta non confermato */ }
    const marked = await paymentsService.markPaid(order.id, checkout.paymentIntentId, intentStatus?.status || '');
    if (!marked.ok) { say(marked.errors.join(' ')); return; }
    await paymentsService.sendOrderSummaryIfNeeded(order.id, accountService.currentUser()).catch(() => {});
    toast('Pagamento riuscito: ordine pagato, riepilogo inviato in chat.');
    cardSlot.innerHTML = '';
    say('✅ Pagato. Il venditore prepara la spedizione: gli stati dell’ordine sono qui sotto e in chat.');
    renderAll();
  });
}

async function renderOrders() {
  const root = $('#orders-root');
  if (!root || !isAuthenticated()) return;
  const me = accountService.currentUser();
  if (!me) return;
  let html = '';
  // Collegamento Stripe del venditore (solo commercianti).
  if (isSellerProfile(me)) {
    const status = await paymentsServerStatus().catch(() => ({ available: false, mode: 'gate' }));
    if (!status.available) {
      html += `<div class="shop-stripe-card"><h4>💳 Pagamenti in app — Stripe</h4>
        <p><strong>Pagamenti in attivazione.</strong> Quando l’account Stripe di Mani nel Mondo sarà attivo, qui colleghi il tuo account Stripe (con il tuo IBAN) e i clienti potranno pagarti in app in pochi secondi. Intanto puoi fare vetrina e aste: pagamento e consegna si concordano in chat.</p></div>`;
    } else if (!canSellerAcceptPayments(me)) {
      html += `<div class="shop-stripe-card"><h4>💳 Pagamenti in app — Stripe</h4>
        <p>Collega il tuo account Stripe per ricevere i pagamenti in app: la registrazione guidata ti chiede anche l’IBAN. Commissione Mani nel Mondo: <strong>6%</strong> sul totale pagato (prodotto + spedizione), mostrata in chiaro in ogni riepilogo.</p>
        <div class="actions"><button class="primary" type="button" id="stripe-connect-btn">Collega il tuo account Stripe</button>
        <button class="secondary" type="button" id="stripe-verify-btn">Ho finito la registrazione: verifica lo stato</button></div>
        <p class="error" id="stripe-connect-error" role="alert"></p></div>`;
    } else {
      html += `<div class="shop-stripe-card"><h4>💳 Pagamenti in app — Stripe</h4>
        <p><strong>Pagamenti attivi</strong> sul tuo account Stripe collegato: i clienti pagano in app e ricevi il netto (totale − commissione 6%) sul tuo conto.</p></div>`;
    }
  }
  const orders = await paymentsService.listOrdersFor(me.id).catch(() => []);
  const fmtStatus = o => o.status === 'in-attesa' ? `⏳ In attesa di pagamento (scade ${new Date(o.expiresAt).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })})` : o.status === 'pagato' ? '✅ Pagato' : o.status === 'spedito' ? '📦 Spedito' : '⌛ Scaduto senza pagamento';
  html += `<h4>I tuoi ordini (${orders.length})</h4>` + (orders.length ? orders.map(o => {
    const mine = String(o.sellerId) === String(me.id);
    return `<div class="catalog-item"><strong>${escapeHtml(o.productName)}</strong>
      <span>${mine ? `Vendita a ${escapeHtml(o.buyerName || 'un compratore')}` : `Acquisto da ${escapeHtml(o.sellerName || 'un venditore')}`} · ${fmtStatus(o)}${o.secondChance ? ' · Second Chance' : ''}</span>
      <span>Prezzo ${formatEuroCents(o.priceCents)} + spedizione ${formatEuroCents(o.shippingCents)} = totale <strong>${formatEuroCents(orderTotalCents(o))}</strong>${mine ? ` · commissione 6%: ${formatEuroCents(o.feeCents)} · tuo netto: <strong>${formatEuroCents(o.netCents)}</strong>` : ''}</span>
      <div class="actions">
        ${!mine && o.status === 'in-attesa' ? `<button class="primary" type="button" data-order-pay="${escapeHtml(o.id)}">Paga ora ${formatEuroCents(orderTotalCents(o))}</button>` : ''}
        ${mine && o.status === 'pagato' ? `<button class="secondary" type="button" data-order-ship="${escapeHtml(o.id)}">Segna come spedito</button>` : ''}
        ${mine && o.status === 'scaduto' && o.auctionId ? `<button class="secondary" type="button" data-order-second="${escapeHtml(o.id)}">Offri al secondo offerente (Second Chance)</button>` : ''}
      </div>
      <p class="muted" data-order-note="${escapeHtml(o.id)}"></p><div data-order-card="${escapeHtml(o.id)}"></div>
    </div>`;
  }).join('') : '<p class="muted">Ancora nessun ordine: gli ordini nascono dalle aste vinte e dai «Compra ora» in vetrina durante le dirette di vendita.</p>');
  if (root.innerHTML !== html) root.innerHTML = html;

  const connectBtn = root.querySelector('#stripe-connect-btn');
  if (connectBtn) connectBtn.addEventListener('click', async () => {
    const errEl = root.querySelector('#stripe-connect-error');
    try {
      const response = await fetch(`${AI_SERVER_BASE}/payments/connect-link`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ accountId: me.stripeAccountId || '', email: me.email || '' })
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Collegamento non riuscito.');
      await accountService.updateProfile({ stripeAccountId: payload.accountId });
      window.open(payload.url, '_blank');
      if (errEl) errEl.textContent = 'Registrazione Stripe aperta in una nuova pagina: completala e poi torna qui e tocca «Verifica lo stato».';
    } catch (error) { if (errEl) errEl.textContent = error.message; }
  });
  const verifyBtn = root.querySelector('#stripe-verify-btn');
  if (verifyBtn) verifyBtn.addEventListener('click', async () => {
    const errEl = root.querySelector('#stripe-connect-error');
    try {
      const fresh = accountService.currentUser();
      const response = await fetch(`${AI_SERVER_BASE}/payments/account/${encodeURIComponent(fresh.stripeAccountId || '')}`);
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || 'Stato non disponibile.');
      if (payload.onboarded) {
        await accountService.updateProfile({ stripeOnboarded: true });
        toast('Pagamenti attivi: il tuo account Stripe è collegato.');
        renderAll();
      } else if (errEl) errEl.textContent = 'Registrazione Stripe non ancora completa: finisci tutti i passaggi (anche l’IBAN) e riprova.';
    } catch (error) { if (errEl) errEl.textContent = error.message; }
  });
  root.querySelectorAll('[data-order-pay]').forEach(btn => btn.addEventListener('click', async () => {
    const order = await paymentsService.getOrder(btn.dataset.orderPay);
    const noteEl = root.querySelector(`[data-order-note="${CSS.escape(btn.dataset.orderPay)}"]`);
    const cardSlot = root.querySelector(`[data-order-card="${CSS.escape(btn.dataset.orderPay)}"]`);
    if (orderIsExpired(order)) {
      await paymentsService.expireOrderIfNeeded(order.id);
      if (noteEl) noteEl.textContent = 'Ordine scaduto: i 15 minuti per pagare sono passati. Il venditore può offrirlo al secondo offerente.';
      renderAll();
      return;
    }
    payOrderFlow(order, noteEl, cardSlot);
  }));
  root.querySelectorAll('[data-order-ship]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await paymentsService.markShipped(btn.dataset.orderShip, accountService.currentUser());
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Ordine segnato come spedito.');
    renderAll();
  }));
  root.querySelectorAll('[data-order-second]').forEach(btn => btn.addEventListener('click', async () => {
    const order = await paymentsService.getOrder(btn.dataset.orderSecond);
    const auction = order ? await shopService.getAuction(order.auctionId) : null;
    if (!auction) { toast('Asta non trovata per la Second Chance.'); return; }
    const result = await paymentsService.offerSecondChance(auction, accountService.currentUser());
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(`Second Chance offerta a ${result.item.buyerName || 'il secondo offerente'}: ha 15 minuti per pagare.`);
    renderAll();
  }));
}

// ------------------------------------------------------------------
// MANI NEL MONDO SHOP (blocco E, release 1.3.0) — schermate.
// Profilo commerciante (ragione sociale + partita IVA, piano di
// lancio gratuito), prodotti con spedizione a prezzo fisso,
// vetrina nelle dirette di vendita, aste in diretta (fisse o
// prolungate, con prezzo di riserva nascosto) e riepilogo
// automatico in chat a vendita conclusa. Nessun pagamento dentro
// l'app: pagamento e consegna si concordano in chat col venditore.
// ------------------------------------------------------------------
const shopUi = { timer: null, liveId: null };

function shopEuroToCents(value) {
  const n = Number(String(value ?? '').replace(',', '.'));
  if (!Number.isFinite(n) || n < 0) return null;
  return Math.round(n * 100);
}

async function renderShopSection() {
  const root = $('#shop-root');
  if (!root || !isAuthenticated()) return;
  const me = accountService.currentUser();
  if (!me) return;
  if (!isSellerProfile(me)) {
    root.innerHTML = `
      <p class="view-guide">👉 Qui vendi in diretta con Mani nel Mondo Shop: mostri i tuoi prodotti agli spettatori e puoi aprire aste in diretta. Primo passo: attiva il profilo commerciante qui sotto.</p>
      <p>Possono vendere solo i <strong>commercianti con partita IVA</strong>. Dichiarala qui: è solo un controllo di formato (11 cifre con cifra di controllo), nessuna verifica legale. L'offerta di lancio: <strong>prime 100 aziende gratis per 3 mesi</strong> (piano «lancio gratuito»); dopo il lancio l'uso delle dirette di vendita sarà a pagamento.</p>
      <form id="seller-activate-form" class="form">
        <label>Ragione sociale <input name="businessName" maxlength="120" required placeholder="Esempio: Ferramenta Rossi S.r.l."></label>
        <label>Partita IVA (11 cifre) <input name="vat" inputmode="numeric" maxlength="11" required placeholder="Esempio: 12345678903"></label>
        <p class="error" id="seller-error" role="alert"></p>
        <button class="primary" type="submit">Attiva Mani nel Mondo Shop</button>
      </form>`;
    root.querySelector('#seller-activate-form').addEventListener('submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = Object.fromEntries(new FormData(form));
      const result = await shopService.activateSeller({ businessName: data.businessName, vat: data.vat });
      const errEl = root.querySelector('#seller-error');
      if (!result.ok) { if (errEl) errEl.textContent = result.errors.join(' '); return; }
      toast('Mani nel Mondo Shop attivo: ora puoi creare prodotti e fare dirette di vendita.');
      renderAll();
    });
    return;
  }
  const products = await shopService.listProductsFor(me.id).catch(() => []);
  root.innerHTML = `
    <p class="view-guide">👉 Sei un commerciante Mani nel Mondo Shop: crea le schede prodotto qui, poi avvia una «Diretta di vendita» dalla sezione Dirette e mettile in vetrina o all'asta.</p>
    <p><strong>${escapeHtml(me.sellerBusinessName)}</strong> · P.IVA ${escapeHtml(me.sellerVat)} · Piano: <strong>lancio gratuito</strong> (prime 100 aziende, 3 mesi gratis).</p>
    <h4>Crea un prodotto</h4>
    <form id="shop-product-form" class="form">
      <label>Nome del prodotto <input name="name" maxlength="80" required placeholder="Esempio: Trapano avvitatore 18V"></label>
      <div class="grid2">
        <label>Prezzo (€) <input name="price" inputmode="decimal" required placeholder="Esempio: 49,90"></label>
        <label>Spedizione (€) <input name="shipping" inputmode="decimal" value="0,00" required placeholder="0,00 = gratuita"></label>
      </div>
      <label>Foto del prodotto (facoltativa) <input name="photo" type="file" accept="image/*"></label>
      <label>Breve descrizione <textarea name="description" rows="2" maxlength="300" placeholder="Condizioni, misure, cosa include"></textarea></label>
      <p class="error" id="shop-product-error" role="alert"></p>
      <button class="primary" type="submit">Salva il prodotto</button>
    </form>
    <p class="muted">Prezzo e spedizione si vedono sempre insieme, in vetrina e nelle aste. Il pagamento si concorda col venditore in chat: in app non si paga.</p>
    <h4>I tuoi prodotti (${products.length})</h4>
    ${products.length ? products.map(p => `
      <div class="catalog-item">
        ${p.photoUrl ? `<img class="catalog-photo" src="${escapeHtml(p.photoUrl)}" alt="">` : ''}
        <strong>${escapeHtml(p.name)}</strong>
        <span>${formatEuroCents(p.priceCents)} + spedizione ${formatEuroCents(p.shippingCents)} = ${formatEuroCents(shopTotalCents(p.priceCents, p.shippingCents))}</span>
        ${p.description ? `<span>${escapeHtml(p.description)}</span>` : ''}
        <div class="actions"><button class="secondary" type="button" data-shop-product-delete="${escapeHtml(p.id)}">Elimina il prodotto</button></div>
      </div>`).join('') : '<p class="muted">Ancora nessun prodotto: creane uno col modulo qui sopra, poi avvia una diretta di vendita.</p>'}`;
  root.querySelector('#shop-product-form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const errEl = root.querySelector('#shop-product-error');
    const priceCents = shopEuroToCents(data.price);
    const shippingCents = shopEuroToCents(data.shipping);
    if (priceCents === null || priceCents <= 0) { if (errEl) errEl.textContent = 'Prezzo non valido: scrivi un importo maggiore di zero (es. 49,90).'; return; }
    if (shippingCents === null) { if (errEl) errEl.textContent = 'Spedizione non valida: scrivi 0,00 per la spedizione gratuita o un importo (massimo 999,99 €).'; return; }
    let photoUrl = '';
    const file = form.querySelector('[name="photo"]')?.files?.[0];
    if (file && mediaStorageAdapter) {
      const uploaded = await mediaStorageAdapter.upload(file, { folder: 'mani-nel-mondo/shop' }).catch(() => null);
      if (uploaded?.ok && uploaded.remoteUrl) photoUrl = uploaded.remoteUrl;
      else if (errEl) errEl.textContent = 'Foto non caricata (connessione o servizio foto): il prodotto viene salvato senza foto.';
    }
    const result = await shopService.createProduct(accountService.currentUser(), { name: data.name, priceCents, shippingCents, photoUrl, description: data.description });
    if (!result.ok) { if (errEl) errEl.textContent = result.errors.join(' '); return; }
    toast('Prodotto salvato: lo trovi nelle tue dirette di vendita.');
    renderAll();
  });
  root.querySelectorAll('[data-shop-product-delete]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await shopService.deleteProduct(accountService.currentUser(), btn.dataset.shopProductDelete);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Prodotto eliminato.');
    renderAll();
  }));
}

function stopLiveShopPolling() {
  if (shopUi.timer) { clearInterval(shopUi.timer); shopUi.timer = null; }
  shopUi.liveId = null;
}

function setupLiveShop(panel, live, isHost) {
  const giftsDiv = panel.querySelector('.live-gifts');
  if (!giftsDiv) return;
  if (!panel.querySelector('#live-shop-root')) {
    const wrap = document.createElement('div');
    wrap.id = 'live-shop-root';
    giftsDiv.insertAdjacentElement('afterend', wrap);
  }
  if (shopUi.liveId !== live.id) {
    stopLiveShopPolling();
    shopUi.liveId = live.id;
    shopUi.timer = setInterval(() => { refreshLiveShop(live.id).catch(() => {}); }, 3000);
  }
  refreshLiveShop(live.id).catch(() => {});
}

async function refreshLiveShop(liveId) {
  const panel = $('#live-panel');
  const wrap = panel ? panel.querySelector('#live-shop-root') : null;
  if (!wrap || !isAuthenticated()) return;
  const me = accountService.currentUser();
  if (!me) return;
  const lives = await liveService.listLives('in-diretta').catch(() => []);
  const live = lives.find(l => l.id === liveId);
  if (!live) { wrap.innerHTML = ''; return; }
  const isHost = String(live.hostId) === String(me.id);
  const hostSeller = isHost && isSellerProfile(me);
  let html = '';

  // Pannello del venditore: vetrina e aste sui propri prodotti.
  if (hostSeller && live.isSaleLive) {
    const products = await shopService.listProductsFor(me.id).catch(() => []);
    html += `<div class="card shop-host-panel"><strong>🛍️ Mani nel Mondo Shop — i tuoi prodotti in questa diretta</strong>
      ${products.length ? products.map(p => `
        <div class="catalog-item"><strong>${escapeHtml(p.name)}</strong><span>${formatEuroCents(p.priceCents)} + spedizione ${formatEuroCents(p.shippingCents)}</span>
          <div class="actions">
            <button class="secondary" type="button" data-shop-showcase="${escapeHtml(p.id)}">${live.showcaseProductId === p.id ? '✔ In vetrina ora' : 'Metti in vetrina'}</button>
            <button class="secondary" type="button" data-shop-auction-open="${escapeHtml(p.id)}">Metti all’asta</button>
          </div>
          <div data-shop-auction-form="${escapeHtml(p.id)}"></div>
        </div>`).join('') : '<p class="muted">Non hai ancora prodotti: creali dal tuo profilo, sezione «Mani nel Mondo Shop».</p>'}
      ${live.showcaseProductId ? '<div class="actions"><button class="secondary" type="button" data-shop-showcase="">Togli la vetrina</button></div>' : ''}
    </div>`;
  }

  // Vetrina: un prodotto in sovrimpressione per tutti.
  if (live.showcaseProductId) {
    const product = await shopService.getProduct(live.showcaseProductId).catch(() => null);
    if (product) {
      html += `<div class="card shop-showcase"><strong>🛍️ In vetrina — Mani nel Mondo Shop</strong>
        ${product.photoUrl ? `<img class="catalog-photo" src="${escapeHtml(product.photoUrl)}" alt="">` : ''}
        <p><strong>${escapeHtml(product.name)}</strong></p>
        <p>Prezzo: <strong>${formatEuroCents(product.priceCents)}</strong> · Spedizione: <strong>${formatEuroCents(product.shippingCents)}</strong> · Totale: <strong>${formatEuroCents(shopTotalCents(product.priceCents, product.shippingCents))}</strong></p>
        ${product.description ? `<p>${escapeHtml(product.description)}</p>` : ''}
        <p class="muted">Il pagamento si concorda col venditore in chat: in app non si paga.</p>
        ${!isHost ? `<div class="actions"><button class="primary" type="button" data-shop-buy="${escapeHtml(product.id)}">Compra ora — ${formatEuroCents(shopTotalCents(product.priceCents, product.shippingCents))}</button><button class="secondary" type="button" data-shop-contact="${escapeHtml(live.hostId)}">✉️ Contatta il venditore</button></div>
        <p class="muted" data-shop-buy-note></p><div data-shop-buy-card></div>` : ''}
      </div>`;
    }
  }

  // Asta in corso o appena chiusa su questa diretta.
  const auctions = await shopService.listAuctionsForLive(live.id).catch(() => []);
  const open = auctions.find(x => x.status === 'aperta');
  const lastClosed = auctions.filter(x => x.status === 'chiusa').sort((x, y) => String(y.endsAt).localeCompare(String(x.endsAt)))[0];
  const auction = open || lastClosed;
  if (auction) {
    if (auction.status === 'aperta' && auctionTimeLeftMs(auction) <= 0) {
      await shopService.closeAuctionIfExpired(auction.id).catch(() => {});
      return refreshLiveShop(liveId);
    }
    const current = auctionCurrentPriceCents(auction);
    const minNext = auctionMinNextBidCents(auction);
    const leftSec = Math.ceil(auctionTimeLeftMs(auction) / 1000);
    const isSeller = String(auction.sellerId) === String(me.id);
    if (auction.status === 'aperta') {
      html += `<div class="card shop-auction"><strong>🔨 Asta in diretta — Mani nel Mondo Shop</strong>
        ${auction.photoUrl ? `<img class="catalog-photo" src="${escapeHtml(auction.photoUrl)}" alt="">` : ''}
        <p><strong>${escapeHtml(auction.productName)}</strong></p>
        <p>Offerta attuale: <strong>${formatEuroCents(current)}</strong>${auction.highestBidderName ? ` di ${escapeHtml(auction.highestBidderName)}` : ' (prezzo di partenza)'} · Spedizione: <strong>${formatEuroCents(auction.shippingCents)}</strong> · Tempo rimasto: <strong>${leftSec} s</strong>${auction.mode === 'prolungata' ? ' · Asta prolungata: un rilancio negli ultimi 10 secondi fa ripartire il timer da 10 secondi' : ''}</p>
        ${isSeller ? '<p class="muted">Sei il venditore: non puoi rilanciare sulla tua asta. L’esito comparirà qui allo scadere.</p>' : `
        <p>Offerta + spedizione ${formatEuroCents(auction.shippingCents)}: rilancia almeno <strong>${formatEuroCents(minNext)}</strong>.</p>
        <div class="actions">
          <button class="secondary" type="button" data-shop-bid-quick="100">+1 €</button>
          <button class="secondary" type="button" data-shop-bid-quick="500">+5 €</button>
          <button class="secondary" type="button" data-shop-bid-quick="1000">+10 €</button>
        </div>
        <form class="form" data-shop-bid-form>
          <label>La tua offerta (€) <input name="amount" inputmode="decimal" required placeholder="Almeno ${formatEuroCents(minNext)}"></label>
          <p class="error" data-shop-bid-error role="alert"></p>
          <button class="primary" type="submit">Rilancia ora</button>
        </form>`}
      </div>`;
    } else {
      const outcomeHtml = auction.outcome === 'venduta'
        ? `<p><strong>🏆 Venduto a ${escapeHtml(auction.highestBidderName || 'uno spettatore')} per ${formatEuroCents(auction.highestBidCents)}</strong> + spedizione ${formatEuroCents(auction.shippingCents)} = totale <strong>${formatEuroCents(shopTotalCents(auction.highestBidCents, auction.shippingCents))}</strong>. Venditore e vincitore sono collegati in chat privata col riepilogo: pagamento e consegna si concordano lì, fuori dall’app.</p>`
        : auction.outcome === 'riserva-non-raggiunta'
          ? '<p><strong>Riserva non raggiunta:</strong> l’offerta più alta era sotto il prezzo minimo del venditore, quindi niente vendita.</p>'
          : '<p><strong>Nessuna offerta:</strong> l’asta si è chiusa senza rilanci.</p>';
      html += `<div class="card shop-auction"><strong>🔨 Asta conclusa — Mani nel Mondo Shop</strong><p><strong>${escapeHtml(auction.productName)}</strong></p>${outcomeHtml}${auction.outcome === 'venduta' ? '<div data-shop-order-area></div>' : ''}</div>`;
      if (auction.outcome === 'venduta') {
        shopService.sendAuctionSummaryIfNeeded(auction.id, me).catch(() => {});
      }
    }
  }

  if (wrap.innerHTML !== html) wrap.innerHTML = html;

  // Compra ora dalla vetrina: crea l'ordine e avvia il pagamento.
  const buyBtn = wrap.querySelector('[data-shop-buy]');
  if (buyBtn) buyBtn.addEventListener('click', async () => {
    const noteEl = wrap.querySelector('[data-shop-buy-note]');
    const cardSlot = wrap.querySelector('[data-shop-buy-card]');
    const product = await shopService.getProduct(buyBtn.dataset.shopBuy).catch(() => null);
    if (!product) { if (noteEl) noteEl.textContent = 'Prodotto non più disponibile.'; return; }
    const sellerProfile = await sellerProfileById(product.ownerId);
    const created = await paymentsService.createOrderFromProduct(product, me, sellerProfile);
    if (!created.ok) { if (noteEl) noteEl.textContent = created.errors.join(' '); return; }
    payOrderFlow(created.item, noteEl, cardSlot);
  });

  // Ordine dell'asta venduta: il vincitore vede «Paga ora» col
  // totale; il venditore segue lo stato e, se l'ordine scade,
  // può offrire la Second Chance.
  const orderArea = wrap.querySelector('[data-shop-order-area]');
  if (orderArea && auction && auction.outcome === 'venduta') {
    (async () => {
      const isWinner = String(auction.winnerId) === String(me.id);
      const isSeller = String(auction.sellerId) === String(me.id);
      if (!isWinner && !isSeller) { orderArea.innerHTML = ''; return; }
      let order = null;
      if (isWinner) {
        const sellerProfile = await sellerProfileById(auction.sellerId);
        const created = await paymentsService.createOrderFromAuction(auction, me, sellerProfile).catch(() => null);
        if (created && !created.ok) {
          orderArea.innerHTML = `<p class="muted">${escapeHtml(created.errors.join(' '))}</p>`;
          return;
        }
        order = created ? created.item : null;
      } else {
        const mine = await paymentsService.listOrdersFor(me.id).catch(() => []);
        order = mine.find(o => o.auctionId === auction.id && !o.secondChance) || null;
      }
      if (!order) { orderArea.innerHTML = '<p class="muted">Ordine in preparazione…</p>'; return; }
      if (orderIsExpired(order)) await paymentsService.expireOrderIfNeeded(order.id);
      const fresh = await paymentsService.getOrder(order.id).catch(() => order);
      const statusText = fresh.status === 'in-attesa' ? `⏳ Da pagare entro 15 minuti dalla fine dell’asta (totale ${formatEuroCents(orderTotalCents(fresh))})` : fresh.status === 'pagato' ? '✅ Ordine pagato: riepilogo in chat.' : fresh.status === 'spedito' ? '📦 Ordine spedito.' : '⌛ Ordine scaduto senza pagamento.';
      orderArea.innerHTML = `
        <p><strong>Ordine:</strong> ${statusText}</p>
        ${isWinner && fresh.status === 'in-attesa' ? `<div class="actions"><button class="primary" type="button" data-shop-order-pay>Paga ora ${formatEuroCents(orderTotalCents(fresh))}</button></div>` : ''}
        ${isSeller && fresh.status === 'scaduto' ? `<div class="actions"><button class="secondary" type="button" data-shop-order-second>Offri al secondo offerente (Second Chance)</button></div>` : ''}
        <p class="muted" data-shop-order-note></p><div data-shop-order-card></div>`;
      const payBtn = orderArea.querySelector('[data-shop-order-pay]');
      if (payBtn) payBtn.addEventListener('click', () => {
        payOrderFlow(fresh, orderArea.querySelector('[data-shop-order-note]'), orderArea.querySelector('[data-shop-order-card]'));
      });
      const secondBtn = orderArea.querySelector('[data-shop-order-second]');
      if (secondBtn) secondBtn.addEventListener('click', async () => {
        const result = await paymentsService.offerSecondChance(auction, accountService.currentUser());
        if (!result.ok) { toast(result.errors.join(' ')); return; }
        toast(`Second Chance offerta a ${result.item.buyerName || 'il secondo offerente'}: ha 15 minuti per pagare.`);
        refreshLiveShop(live.id).catch(() => {});
      });
    })().catch(() => {});
  }

  // Collegamenti del pannello venditore.
  wrap.querySelectorAll('[data-shop-showcase]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await shopService.setShowcase(me, live, btn.dataset.shopShowcase || '');
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(btn.dataset.shopShowcase ? 'Prodotto in vetrina: gli spettatori lo vedono ora.' : 'Vetrina tolta.');
    refreshLiveShop(live.id).catch(() => {});
  }));
  wrap.querySelectorAll('[data-shop-auction-open]').forEach(btn => btn.addEventListener('click', () => {
    const slot = wrap.querySelector(`[data-shop-auction-form="${CSS.escape(btn.dataset.shopAuctionOpen)}"]`);
    if (!slot) return;
    slot.innerHTML = `
      <form class="form" data-shop-auction-form-el>
        <div class="grid2">
          <label>Prezzo di partenza (€) <input name="startPrice" inputmode="decimal" required placeholder="Esempio: 10,00"></label>
          <label>Rilancio minimo (€) <input name="minRaise" inputmode="decimal" value="1,00" required></label>
        </div>
        <div class="grid2">
          <label>Durata <select name="duration">${AUCTION_DURATIONS_SEC.map(d => `<option value="${d}">${d} secondi</option>`).join('')}</select></label>
          <label>Tipo <select name="mode"><option value="fissa">Asta fissa (scade secca)</option><option value="prolungata">Asta prolungata (rilancio negli ultimi 10 s → +10 s)</option></select></label>
        </div>
        <label>Prezzo di riserva (€, facoltativo e nascosto) <input name="reserve" inputmode="decimal" placeholder="Vuoto = nessuna riserva"></label>
        <p class="error" data-shop-auction-error role="alert"></p>
        <button class="primary" type="submit">Apri l’asta ora</button>
      </form>`;
    slot.querySelector('[data-shop-auction-form-el]').addEventListener('submit', async event => {
      event.preventDefault();
      const form = event.currentTarget;
      const data = Object.fromEntries(new FormData(form));
      const errEl = form.querySelector('[data-shop-auction-error]');
      const product = await shopService.getProduct(btn.dataset.shopAuctionOpen).catch(() => null);
      const result = await shopService.startAuction(me, live, product, {
        startPriceCents: shopEuroToCents(data.startPrice),
        minRaiseCents: shopEuroToCents(data.minRaise),
        durationSec: Number(data.duration),
        mode: data.mode,
        reserveCents: data.reserve ? shopEuroToCents(data.reserve) : null
      });
      if (!result.ok) { if (errEl) errEl.textContent = result.errors.join(' '); return; }
      toast('Asta aperta: gli spettatori possono rilanciare.');
      refreshLiveShop(live.id).catch(() => {});
    });
  }));
  const contactBtn = wrap.querySelector('[data-shop-contact]');
  if (contactBtn) contactBtn.addEventListener('click', () => { openChatWithPerson(contactBtn.dataset.shopContact); });
  wrap.querySelectorAll('[data-shop-bid-quick]').forEach(btn => btn.addEventListener('click', async () => {
    if (!auction || auction.status !== 'aperta') return;
    const amount = auctionCurrentPriceCents(auction) + Number(btn.dataset.shopBidQuick || 0);
    const result = await shopService.placeBid(auction.id, me, amount);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast(`Offerta registrata: ${formatEuroCents(amount)}.`);
    refreshLiveShop(live.id).catch(() => {});
  }));
  const bidForm = wrap.querySelector('[data-shop-bid-form]');
  if (bidForm && auction) bidForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const errEl = bidForm.querySelector('[data-shop-bid-error]');
    const amount = shopEuroToCents(data.amount);
    if (amount === null) { if (errEl) errEl.textContent = 'Scrivi un importo valido in euro (es. 25,00).'; return; }
    const result = await shopService.placeBid(auction.id, me, amount);
    if (!result.ok) { if (errEl) errEl.textContent = result.errors.join(' '); return; }
    toast(`Offerta registrata: ${formatEuroCents(amount)}.`);
    refreshLiveShop(live.id).catch(() => {});
  });
}

// ------------------------------------------------------------------
// SEZIONE «INTELLIGENZA ARTIFICIALE» — schermata (servizio in
// src/ai-video.js). Gate obbligatorio: senza la chiave del
// fornitore sul server, la sezione dice «In arrivo: attivazione in
// corso» e non mostra il modulo di spesa (nessun addebito
// possibile). Con il servizio attivo: scelta di tipo, livello e
// durata, costo totale visibile PRIMA della conferma, elenco dei
// miei video con stato; da pronto: anteprima, Scarica, Condividi
// ed etichetta «Creato con AI».
// ------------------------------------------------------------------
const AI_STATUS_LABELS = { 'in-coda': '⏳ In coda', 'in-generazione': '🎬 In generazione…', 'pronto': '✅ Pronto', 'fallito': '❌ Non riuscito (monete rimborsate)' };

async function renderAiPanel(panel) {
  const me = novitaMe();
  const [gate, balances, videos] = await Promise.all([
    aiVideoService.status().catch(() => ({ available: false })),
    aiVideoService.balances(me.id).catch(() => ({ total: 0, purchasedNet: 0, aiSpendable: 0 })),
    aiVideoService.myVideos(me.id).catch(() => [])
  ]);
  const videoRow = v => {
    const level = aiLevelById(v.tier);
    const clips = Array.isArray(v.clipUrls) && v.clipUrls.length ? v.clipUrls : (v.videoUrl ? [v.videoUrl] : []);
    return `<div class="catalog-item">
      <strong>🎬 ${escapeHtml(level?.name || v.tier)} · ${Number(v.durationSeconds) || ''} secondi · ${Number(v.cost) || 0} monete</strong>
      <span>${escapeHtml(v.prompt || '')}</span>
      <span>Stato: <strong>${AI_STATUS_LABELS[v.status] || escapeHtml(v.status)}</strong> · Etichetta: «Creato con AI»</span>
      ${v.status === 'pronto' && clips.length ? `
        ${clips.map((url, i) => `<video controls playsinline src="${escapeHtml(url)}" style="width:100%;border-radius:12px;margin-top:6px"></video>${clips.length > 1 ? `<span class="muted">Parte ${i + 1} di ${clips.length}: le parti si guardano in fila, è un unico video.</span>` : ''}`).join('')}
        <div class="actions">
          <a class="secondary" href="${escapeHtml(clips[0])}" download target="_blank" rel="noopener">⬇️ Scarica il video</a>
          <button class="secondary" type="button" data-ai-share="${escapeHtml(clips[0])}">📤 Condividi (WhatsApp, Instagram, Facebook…)</button>
        </div>` : ''}
      ${v.status === 'in-coda' || v.status === 'in-generazione' ? '<div class="actions"><button class="secondary" type="button" data-ai-refresh="' + escapeHtml(v.id) + '">🔄 Controlla se è pronto</button></div>' : ''}
    </div>`;
  };
  if (!gate.available) {
    panel.innerHTML = `
      <div class="card">
        <h4>🤖 Video con l’intelligenza artificiale</h4>
        <p><strong>In arrivo: attivazione in corso.</strong></p>
        <p class="muted">La creazione dei video AI si paga con le monete comprate e parte appena il servizio di generazione è attivo sul server di Mani nel Mondo. Finché vedi questo avviso non puoi spendere monete qui e non ti viene addebitato nulla.</p>
        <p class="muted">Quando sarà attivo potrai: scegliere testo→video o foto→video, il livello (base, Veo Lite, premium) e la durata (10 o 20 secondi), vedere il costo totale in monete e confermare tu. Se un video non riesce, le monete tornano indietro da sole.</p>
      </div>
      <h4>I miei video AI</h4>
      ${videos.length ? videos.map(videoRow).join('') : '<p class="muted">Nessun video AI ancora: compariranno qui appena il servizio è attivo e ne crei uno.</p>'}`;
  } else {
    const firstLevel = AI_VIDEO_LEVELS[0];
    panel.innerHTML = `
      <form class="form" data-ai-form>
        <p>Saldo monete: <strong>${balances.total}</strong> in tutto · <strong data-ai-spendable>${balances.aiSpendable}</strong> acquistate disponibili per i video AI (bonus e regali non valgono qui: la generazione costa soldi veri).</p>
        <label>Tipo di video
          <select data-ai-kind>
            ${AI_VIDEO_KINDS.map(k => `<option value="${k.id}">${escapeHtml(k.name)} — ${escapeHtml(k.detail)}</option>`).join('')}
          </select>
        </label>
        <label>Livello
          <select data-ai-level>
            ${AI_VIDEO_LEVELS.map(l => `<option value="${l.id}">${escapeHtml(l.name)} — ${escapeHtml(l.detail)}</option>`).join('')}
          </select>
        </label>
        <label>Durata
          <select data-ai-duration>
            ${firstLevel.durations.map(d => `<option value="${d.seconds}">${d.seconds} secondi — ${d.cost} monete</option>`).join('')}
          </select>
        </label>
        <label>Descrizione del video
          <textarea data-ai-prompt rows="3" maxlength="500" placeholder="Esempio: un saldatore che lavora su una nave al tramonto, vista dal drone"></textarea>
        </label>
        <label data-ai-image-row hidden>Indirizzo della foto di partenza (solo per Foto → video)
          <input data-ai-image type="url" placeholder="https://…">
        </label>
        <p>Costo totale: <strong data-ai-cost style="font-size:1.3rem">${firstLevel.durations[0].cost} monete</strong> — si paga solo quando tocchi «Crea il video». Se la generazione non riesce, le monete tornano indietro da sole.</p>
        <p class="error" data-ai-note role="alert"></p>
        <button class="primary arcade-big-btn" type="submit">🎬 Crea il video</button>
      </form>
      <h4>I miei video AI</h4>
      <div data-ai-list>
      ${videos.length ? videos.map(videoRow).join('') : '<p class="muted">Nessun video AI ancora: il primo lo crei col modulo qui sopra.</p>'}
      </div>`;
  }
  panel.querySelectorAll('[data-ai-share]').forEach(btn => btn.addEventListener('click', async () => {
    const url = btn.dataset.aiShare;
    try {
      if (navigator.share) { await navigator.share({ title: 'Il mio video AI — Mani nel Mondo', text: 'Creato con AI su Mani nel Mondo', url }); }
      else if (navigator.clipboard) { await navigator.clipboard.writeText(url); toast('Indirizzo del video copiato: incollalo dove vuoi condividerlo.'); }
      else toast('Condivisione non disponibile su questo dispositivo: usa «Scarica il video» e poi condividi il file.');
    } catch { /* condivisione annullata dall'utente */ }
  }));
  panel.querySelectorAll('[data-ai-refresh]').forEach(btn => btn.addEventListener('click', async () => {
    await aiVideoService.refreshVideo(btn.dataset.aiRefresh).catch(() => {});
    renderAiPanel(panel);
  }));
  const form = panel.querySelector('[data-ai-form]');
  if (!form) return;
  const kindSel = form.querySelector('[data-ai-kind]');
  const levelSel = form.querySelector('[data-ai-level]');
  const durationSel = form.querySelector('[data-ai-duration]');
  const costEl = form.querySelector('[data-ai-cost]');
  const imageRow = form.querySelector('[data-ai-image-row]');
  const syncForm = () => {
    const level = aiLevelById(levelSel.value) || AI_VIDEO_LEVELS[0];
    const current = durationSel.value;
    durationSel.innerHTML = level.durations.map(d => `<option value="${d.seconds}"${String(d.seconds) === String(current) ? ' selected' : ''}>${d.seconds} secondi — ${d.cost} monete</option>`).join('');
    const price = aiPrice(levelSel.value, durationSel.value);
    if (costEl && price) costEl.textContent = `${price.cost} monete`;
    if (imageRow) imageRow.hidden = kindSel.value !== 'foto';
  };
  kindSel.addEventListener('change', syncForm);
  levelSel.addEventListener('change', syncForm);
  durationSel.addEventListener('change', syncForm);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const note = form.querySelector('[data-ai-note]');
    if (note) note.textContent = '';
    const result = await aiVideoService.requestVideo({
      userId: me.id,
      userName: me.name,
      kind: kindSel.value,
      tier: levelSel.value,
      durationSeconds: Number(durationSel.value),
      prompt: form.querySelector('[data-ai-prompt]').value,
      imageUrl: form.querySelector('[data-ai-image]')?.value || ''
    }).catch(error => ({ ok: false, errors: [`Richiesta non riuscita: ${error?.message || error}`] }));
    if (!result.ok) {
      if (note) note.textContent = result.errors.join(' ');
      return;
    }
    toast('Video AI in lavorazione: lo trovi in «I miei video AI», qui sotto.');
    renderAiPanel(panel);
  });
}

async function renderNovitaPanel(feature) {
  const panel = document.querySelector(`#novita-panel-${feature.key}`);
  if (!panel) return;
  if (feature.type === 'crud') return renderNovitaCrud(feature, panel);
  if (feature.type === 'mappa') return renderNovitaMappa(feature, panel);
  if (feature.type === 'mese') return renderNovitaMese(feature, panel);
  if (feature.type === 'badge') return renderNovitaBadge(feature, panel);
  if (feature.type === 'recensioni') return renderNovitaRecensioni(feature, panel);
  if (feature.type === 'cv') return renderNovitaCv(feature, panel);
  if (feature.type === 'traduci') return renderNovitaTraduttore(feature, panel, false);
  if (feature.type === 'cantiere') return renderNovitaTraduttore(feature, panel, true);
  if (feature.type === 'foto') return renderNovitaFoto(feature, panel);
  if (feature.type === 'muro') return renderNovitaMuro(feature, panel);
  if (feature.type === 'passaparola') return renderNovitaPassaparola(feature, panel);
  if (feature.type === 'pausa') return renderNovitaPausa(feature, panel);
  if (feature.type === 'meteo') return renderNovitaMeteo(feature, panel);
}

function novitaFieldHtml(field) {
  const required = field.required ? ' required' : '';
  const max = field.max ? ` maxlength="${field.max}"` : '';
  const list = field.list ? ` list="${field.list}"` : '';
  if (field.type === 'select') {
    return `<label>${field.label} <select name="${field.name}"${required}>${field.options.map(o => `<option value="${o}">${o}</option>`).join('')}</select></label>`;
  }
  if (field.type === 'number') {
    return `<label>${field.label} <input name="${field.name}" type="number" min="0" step="0.01"></label>`;
  }
  if (field.area) {
    return `<label>${field.label} <textarea name="${field.name}" rows="3"${max}${required}></textarea></label>`;
  }
  return `<label>${field.label} <input name="${field.name}"${max}${required}${list}></label>`;
}

function novitaWithCounts(item) {
  return {
    ...item,
    memberCount: (item.memberIds || []).length,
    participantCount: (item.participantIds || []).length,
    candidateCount: (item.candidateIds || []).length,
    attendeeCount: (item.attendeeIds || []).length
  };
}

function novitaActionHtml(feature, action, item, me) {
  if (action.kind === 'toggle-array') {
    const active = (item[action.field] || []).includes(me.id);
    const label = active ? (action.labelOn || action.label) : action.label;
    return `<button class="secondary" type="button" data-novita-action data-kind="toggle-array" data-id="${escapeHtml(item.id)}" data-field="${action.field}">${label}</button>`;
  }
  if (action.kind === 'state') {
    const hidden = (action.hideWhen && item[action.hideWhen.field] === action.hideWhen.value)
      || (action.ownOnly && item.authorId !== me.id && item.ownerId !== me.id);
    if (hidden) return '';
    return `<button class="secondary" type="button" data-novita-action data-kind="state" data-id="${escapeHtml(item.id)}" data-field="${action.field}" data-value="${action.value}">${action.label}</button>`;
  }
  if (action.kind === 'respond') {
    return `<form class="comment-form" data-novita-respond="${escapeHtml(item.id)}"><input name="text" maxlength="${action.max || 300}" placeholder="${action.placeholder || 'Scrivi…'}" aria-label="${action.placeholder || 'Scrivi'}"><button type="submit">${action.label}</button></form>`;
  }
  if (action.kind === 'listen') {
    return `<button class="secondary" type="button" data-novita-action data-kind="listen" data-id="${escapeHtml(item.id)}">🔊 ${action.label}</button>`;
  }
  return '';
}

function novitaItemHtml(feature, item, me) {
  const display = novitaWithCounts(item);
  const titleText = feature.itemTitle ? escapeHtml(display[feature.itemTitle.field] || '') : escapeHtml(display.title || '');
  const badge = feature.itemBadge ? `<span class="badge">${escapeHtml(display[feature.itemBadge.field] || '')}</span>` : '';
  const author = display.authorName
    ? `<p class="muted">${escapeHtml(display.authorName)}${display.occupation && feature.key !== 'domande' ? ` · ${escapeHtml(display.occupation)}` : ''}</p>`
    : '';
  const lines = (feature.itemLines || [])
    .filter(line => display[line.field] !== undefined && display[line.field] !== '' && display[line.field] !== null)
    .map(line => `<p>${line.label ? `<strong>${line.label}:</strong> ` : ''}${escapeHtml(display[line.field])}</p>`)
    .join('');
  const subs = feature.subList
    ? `<div class="comments"><strong>${feature.subList.title}</strong>${((display[feature.subList.field] || []).map(entry => `<p class="comment"><strong>${escapeHtml(entry.authorName || 'Collega')}:</strong> ${escapeHtml(entry.text || '')}</p>`).join('')) || '<p class="muted">Ancora nessuna.</p>'}</div>`
    : '';
  const actions = (feature.actions || []).map(action => novitaActionHtml(feature, action, display, me)).join('');
  const mine = display.authorId === me.id || display.ownerId === me.id;
  const del = mine ? `<button class="secondary" type="button" data-novita-delete="${escapeHtml(display.id)}">Elimina</button>` : '';
  return `<article class="moment novita-item"><h4>${titleText} ${badge}</h4>${author}${lines}${subs}<div class="actions">${actions}${del}</div></article>`;
}

async function renderNovitaCrud(feature, panel) {
  const me = novitaMe();
  let items = await novitaService.list(feature.collection);
  if (feature.filterField) {
    items = items.filter(item => (item[feature.filterField] === true) === (feature.filterValue === true));
  }
  panel.innerHTML = `
    ${feature.key === 'sfida-nazioni' ? '<div data-novita-games><p class="muted">Mini-giochi in caricamento…</p></div>' : ''}
    <form class="form novita-form" data-novita-form="${feature.key}">
      ${feature.fields.map(novitaFieldHtml).join('')}
      <p class="error" data-novita-error role="alert"></p>
      <button class="primary" type="submit">Pubblica</button>
    </form>
    <div class="novita-list">
      ${items.map(item => novitaItemHtml(feature, item, me)).join('') || '<p class="muted">Ancora niente qui: sii il primo a pubblicare.</p>'}
    </div>
    ${feature.extraPanel === 'classifica-nazioni' ? '<div data-novita-nations><p class="muted">Classifica delle Nazioni in caricamento…</p></div>' : ''}`;

  if (feature.key === 'sfida-nazioni') {
    const gamesSlot = panel.querySelector('[data-novita-games]');
    if (gamesSlot) renderNovitaGames(gamesSlot);
  }

  if (feature.extraPanel === 'classifica-nazioni') {
    const nations = await novitaService.nationLeaderboard();
    const slot = panel.querySelector('[data-novita-nations]');
    if (slot) {
      slot.innerHTML = `<h4>Classifica delle Nazioni</h4>${nations.length
        ? `<ol class="novita-rank">${nations.map((n, i) => `<li><strong>${i + 1}. ${escapeHtml(n.country)}</strong> — ${n.points} punti (${n.challenges} sfide, ${n.participants} partecipanti)</li>`).join('')}</ol>`
        : '<p class="muted">Nessuna sfida ancora: la classifica nasce dalle sfide lanciate.</p>'}`;
    }
  }

  const form = panel.querySelector('[data-novita-form]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const errorEl = form.querySelector('[data-novita-error]');
    errorEl.textContent = '';
    const raw = Object.fromEntries(new FormData(event.currentTarget));
    const record = { authorId: me.id, authorName: me.name, ownerId: me.id };
    for (const field of feature.fields) {
      if (field.name === 'priceEuro') continue;
      let value = raw[field.name];
      if (typeof value === 'string') value = value.trim();
      if (value !== '' && value !== undefined && value !== null) record[field.name] = value;
    }
    if (feature.collection === 'marketItems') {
      if (raw.priceEuro) {
        const euros = Number(String(raw.priceEuro).replace(',', '.'));
        if (Number.isFinite(euros) && euros >= 0) {
          record.priceCents = Math.round(euros * 100);
          record.priceText = `${euros.toFixed(2).replace('.', ',')} €`;
        }
      }
      record.status = 'disponibile';
    }
    if (feature.collection === 'sosRequests' && !record.state) record.state = 'aperta';
    if (feature.collection === 'groups') record.memberIds = [me.id];
    if (feature.collection === 'challenges') record.participantIds = [me.id];
    if (feature.collection === 'fairEvents') record.attendeeIds = [me.id];
    Object.assign(record, feature.fixed || {});
    const result = await novitaService.add(feature.collection, record);
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    toast(`Pubblicato in «${feature.short}».`);
    renderNovita();
  });

  panel.querySelectorAll('[data-novita-action]').forEach(btn => btn.addEventListener('click', async () => {
    const id = btn.dataset.id;
    if (btn.dataset.kind === 'toggle-array') {
      const result = await novitaService.toggleArrayEntry(feature.collection, id, btn.dataset.field, me.id);
      if (!result.ok) toast(result.errors.join(' '));
      renderNovita();
    } else if (btn.dataset.kind === 'state') {
      const result = await novitaService.update(feature.collection, id, { [btn.dataset.field]: btn.dataset.value });
      if (!result.ok) toast(result.errors.join(' '));
      renderNovita();
    } else if (btn.dataset.kind === 'listen') {
      const item = items.find(entry => entry.id === id);
      if (item) speakText(`${item.title || ''}. ${item.text || ''}`, 'it-IT');
    }
  }));

  panel.querySelectorAll('[data-novita-respond]').forEach(respondForm => respondForm.addEventListener('submit', async event => {
    event.preventDefault();
    const text = String(new FormData(event.currentTarget).get('text') || '').trim();
    if (!text) return;
    const result = await novitaService.appendEntry(feature.collection, respondForm.dataset.novitaRespond, feature.subList.field, {
      authorId: me.id, authorName: me.name, text
    });
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Risposta pubblicata.');
    renderNovita();
  }));

  panel.querySelectorAll('[data-novita-delete]').forEach(btn => btn.addEventListener('click', async () => {
    if (!confirm('Eliminare questo contenuto?')) return;
    const result = await novitaService.remove(feature.collection, btn.dataset.novitaDelete);
    if (!result.ok) { toast(result.errors.join(' ')); return; }
    toast('Contenuto eliminato.');
    renderNovita();
  }));
}

async function renderNovitaMappa(feature, panel) {
  const people = await novitaPeople();
  panel.innerHTML = `
    <label class="search">Cerca per mestiere, città o Paese
      <input id="novita-mappa-search" type="search" placeholder="Esempio: saldatore, Siracusa, Francia">
    </label>
    <div class="novita-world" id="novita-mappa-map">
      <svg class="novita-world-svg" viewBox="${WORLD_MAP_VIEWBOX}" role="img" aria-label="Mappa del mondo con i segnaposto dei lavoratori">
        ${WORLD_MAP_LAND.map(land => `<path class="novita-world-land" data-land="${land.name}" d="${land.d}"></path>`).join('')}
        <g id="novita-mappa-markers"></g>
      </svg>
      <p class="muted novita-world-note" id="novita-mappa-map-note"></p>
    </div>
    <div id="novita-mappa-detail"></div>
    <div id="novita-mappa-list"></div>`;
  const listEl = panel.querySelector('#novita-mappa-list');
  const detailEl = panel.querySelector('#novita-mappa-detail');
  const searchEl = panel.querySelector('#novita-mappa-search');
  const markersEl = panel.querySelector('#novita-mappa-markers');
  const mapNoteEl = panel.querySelector('#novita-mappa-map-note');
  // Zona selezionata col tocco su un segnaposto (1.2.6): finché è
  // aperta, sotto la mappa si vede il riquadro con le persone di
  // quella zona. focusKey rimette il fuoco sul segnaposto dopo il
  // ridisegno, per chi naviga da tastiera.
  let selectedKey = null;
  let focusKey = null;
  const personCard = p => `<div class="catalog-item"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}</span>${p.bio ? `<p>${escapeHtml(p.bio)}</p>` : ''}${p.id && p.id !== currentAccountId() ? `<div class="actions"><button class="secondary" type="button" data-chat-open="${escapeHtml(p.id)}" data-chat-name="${escapeHtml(p.name)}">✉️ Scrivi a ${escapeHtml(p.name)}</button></div>` : ''}</div>`;
  const draw = () => {
    const q = (searchEl.value || '').toLowerCase();
    const found = people.filter(p => !q || [p.name, p.occupation, p.country, p.city].join(' ').toLowerCase().includes(q));
    // Segnaposto sulla mappa vera: seguono la stessa ricerca
    // dell'elenco (gruppi per città/Paese, con conteggio e nomi).
    const markers = worldMapMarkers(found);
    // Se la ricerca ha filtrato via la zona selezionata, il
    // dettaglio si chiude da solo.
    if (selectedKey && !markers.some(m => m.key === selectedKey)) selectedKey = null;
    markersEl.innerHTML = markers.map(m => `
      <g class="novita-map-marker${m.key === selectedKey ? ' novita-map-marker-selected' : ''}" data-marker-key="${m.key}" tabindex="0" role="button" aria-pressed="${m.key === selectedKey ? 'true' : 'false'}" aria-label="${escapeHtml(m.label)}: ${escapeHtml(m.names.join(', '))}. Tocca per vedere chi c’è.">
        <circle class="novita-map-marker-hit" cx="${m.x}" cy="${m.y}" r="22"></circle>
        <circle class="novita-map-marker-dot" cx="${m.x}" cy="${m.y}" r="${m.count > 1 ? 13 : 10}"></circle>
        <text x="${m.x}" y="${m.y + 4}" text-anchor="middle">${m.count}</text>
        <title>${escapeHtml(m.label)}: ${escapeHtml(m.names.join(', '))}</title>
      </g>`).join('');
    // Tocco/click e tastiera (Invio/Spazio) sui segnaposto: aprono e
    // chiudono il dettaglio della zona (prima c'era solo il tooltip
    // da mouse desktop e sul telefono il tocco non faceva niente).
    markersEl.querySelectorAll('.novita-map-marker').forEach(markerEl => {
      const toggle = () => {
        selectedKey = toggleWorldMapSelection(selectedKey, markerEl.dataset.markerKey);
        focusKey = markerEl.dataset.markerKey;
        draw();
      };
      markerEl.addEventListener('click', toggle);
      markerEl.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
          event.preventDefault();
          toggle();
        }
      });
    });
    mapNoteEl.textContent = markers.length
      ? `${found.length} lavoratori in ${markers.length} zone del mondo: tocca un segnaposto per vedere chi c’è.`
      : 'Nessun lavoratore da mostrare sulla mappa per questa ricerca.';
    const zonePeople = worldMapZonePeople(markers, selectedKey);
    if (selectedKey && zonePeople.length) {
      const zone = markers.find(m => m.key === selectedKey);
      detailEl.innerHTML = `
        <div class="novita-map-detail">
          <div class="novita-map-detail-head">
            <strong>${escapeHtml(zone.place || zone.label)}</strong>
            <button class="secondary" type="button" data-mappa-detail-close aria-label="Chiudi il dettaglio della zona">✕ Chiudi</button>
          </div>
          ${zonePeople.map(personCard).join('')}
        </div>`;
      detailEl.querySelector('[data-mappa-detail-close]').addEventListener('click', () => {
        selectedKey = null;
        draw();
      });
    } else {
      detailEl.innerHTML = '';
    }
    listEl.innerHTML = found.length
      ? found.map(personCard).join('')
      : '<p class="muted">Nessun lavoratore trovato: prova con un altro mestiere o un’altra zona.</p>';
    if (focusKey) {
      const toFocus = markersEl.querySelector(`[data-marker-key="${focusKey}"]`);
      focusKey = null;
      if (toFocus) toFocus.focus();
    }
  };
  searchEl.addEventListener('input', draw);
  draw();
}

// ------------------------------------------------------------------
// MINI-GIOCHI DEI MESTIERI — schermate (motori in src/novita.js).
// Ospitati in cima al pannello «Sfida tra Nazioni»: sei giochi veri,
// ognuno con la sua area di gioco; a fine partita i punti vengono
// registrati una sola volta (recordGameResult) e finiscono nella
// classifica «Lavoratore del mese» come le altre attività.
// Lo stato della partita vive fuori dal DOM: se il pannello si
// ridisegna, l'area di gioco si ricostruisce dal motore.
// ------------------------------------------------------------------
const novitaGameState = { gameId: null, engine: null, saved: false, timer: null, secondsLeft: 0, trade: null, profile: null, challengeId: null, challengeGame: null, arcadeUi: null };

// Icone dei 6 giochi generali e dei 4 giochi per mestiere (schede
// colorate della sezione giochi, requisito di qualità di Ivan:
// niente schermate di solo testo).
const GAME_ICONS = {
  'indovina-mestiere': '🕵️', 'quiz-lampo': '⚡', 'memoria-attrezzi': '🃏',
  'vero-o-falso': '🛡️', 'ordine-fasi': '🧩', 'attrezzo-giusto': '🧰',
  'mestiere-attrezzo': '🧰', 'mestiere-quiz': '❓', 'mestiere-sicurezza': '🛡️', 'mestiere-fasi': '🧩',
  'acchiappa-attrezzi': '🧺', 'riflessi-cantiere': '🎯', 'smista-velocita': '📦',
  'schiva-pericoli': '⛑️', 'sequenza-attrezzi': '🔢', 'fasi-velocita': '⏩',
  'pesca-attrezzi': '🎣', 'centra-bersaglio': '🏹', 'trova-intruso': '🔍',
  'conta-attrezzi': '🔢', 'memoria-tempo': '⏱️', 'percorso-sicuro': '🚧',
  'ruota-attrezzi': '🎡', 'bilancia-carico': '⚖️', 'abbina-mestiere': '🧑\u200d🔧',
  'completa-parola': '🔤', 'caccia-attrezzi': '🗺️', 'impila-colli': '🏗️',
  'spunta-attrezzo': '🐹', 'memoria-flash': '💡', 'coppie-attrezzo-uso': '🃏',
  'e-del-mestiere': '👆', 'fase-mancante': '🧩', 'sicurezza-lampo': '⚡'
};

// Icone per le carte attrezzo della Memoria: riconosciute dal nome
// dell'attrezzo, con ripiego generico.
const TOOL_ICONS = [
  ['saldatr', '🔥'], ['stetoscopio', '🩺'], ['matterello', '🍞'], ['chiave', '🔧'],
  ['forbic', '✂️'], ['pennell', '🖌️'], ['bilancia', '⚖️'], ['cacciavite', '🪛'],
  ['cazzuola', '🧱'], ['rastrello', '🌿'], ['martello', '🔨'], ['sega', '🪚']
];
function toolIcon(label) {
  const lower = String(label || '').toLowerCase();
  const hit = TOOL_ICONS.find(([key]) => lower.includes(key));
  return hit ? hit[1] : '🧰';
}

// Medaglia della schermata finale in base alla quota di punteggio.
function gameMedal(engine) {
  if (!engine || !engine.total) return '🎮';
  const ratio = engine.score / engine.total;
  if (ratio >= 0.99) return '🥇';
  if (ratio >= 0.7) return '🥈';
  if (ratio >= 0.4) return '🥉';
  return '🎮';
}

// Schermata finale condivisa: medaglia, punteggio in evidenza,
// barra completa e spazio per la nota di registrazione punti.
function gameResultHtml(def, engine) {
  return `
    <div class="game-result">
      <div class="game-result-medal">${gameMedal(engine)}</div>
      <p class="game-result-score">${engine.score} / ${engine.total}</p>
      <p class="game-result-label">punti a <strong>${escapeHtml(def.name)}</strong></p>
      <div class="game-progress"><span style="width:${engine.total ? Math.round((engine.score / engine.total) * 100) : 0}%"></span></div>
      <p data-game-result></p>
      <div class="actions"><button class="primary" type="button" data-game-restart>Rigioca</button></div>
    </div>`;
}

function stopGameTimer() {
  if (novitaGameState.timer) { clearInterval(novitaGameState.timer); novitaGameState.timer = null; }
}

async function finishNovitaGame(area, def) {
  if (novitaGameState.saved) return;
  novitaGameState.saved = true;
  stopGameTimer();
  const me = novitaMe();
  const engine = novitaGameState.engine;
  const result = await novitaService.recordGameResult({ userId: me.id, userName: me.name, occupation: me.occupation, game: def.id, score: engine.score });
  const note = area.querySelector('[data-game-result]');
  if (note) {
    note.innerHTML = result.ok
      ? `<strong>Partita finita: ${engine.score} punti registrati</strong> nella classifica «Lavoratore del mese».`
      : `<strong>Partita finita: ${engine.score} punti.</strong> Registrazione non riuscita: ${escapeHtml(result.errors.join(' '))}`;
  }
  // Sfida tra persone: se questa partita era una sfida accettata,
  // il punteggio la chiude e l'esito si vede subito qui e in lista.
  if (novitaGameState.challengeId && novitaGameState.challengeGame === def.id) {
    const challengeId = novitaGameState.challengeId;
    novitaGameState.challengeId = null;
    novitaGameState.challengeGame = null;
    try {
      const closed = await novitaService.completeGameChallenge(challengeId, { opponentId: me.id, opponentScore: engine.score });
      if (closed.ok && note) {
        const outcome = gameChallengeOutcome(closed.item, me.id);
        const text = outcome === 'vinta' ? '🏆 Sfida chiusa: hai vinto tu!' : outcome === 'persa' ? 'Sfida chiusa: ha vinto l’altra persona.' : 'Sfida chiusa: pareggio.';
        note.innerHTML += `<br><strong>${text}</strong> L'esito resta in «Le tue sfide».`;
      } else if (!closed.ok && note) {
        note.innerHTML += `<br>Sfida non chiusa: ${escapeHtml(closed.errors.join(' '))}`;
      }
      const slot = area.closest('[data-novita-games]');
      if (slot) renderGameChallenges(slot);
    } catch { /* la partita resta registrata anche se la sfida non si chiude */ }
  }
}

function gameCardHtml(def, extra = '') {
  return `
      <div class="card game-card">
        <p class="game-card-head"><span class="game-card-icon" aria-hidden="true">${GAME_ICONS[def.id] || '🎮'}</span> <strong>${escapeHtml(def.name)}</strong></p>
        <p class="muted" data-game-guide>👉 ${escapeHtml(def.desc)}</p>
        <p class="muted">In palio fino a ${def.maxPoints} punti.</p>
        <div class="actions"><button class="primary" type="button" data-game-start="${def.id}">Gioca a ${escapeHtml(def.name)}</button>
        <button class="secondary" type="button" data-game-challenge="${def.id}">⚔️ Sfida un amico</button></div>
        <div class="game-challenge-box" id="game-challenge-${def.id}"></div>
        <div class="game-area" id="game-area-${def.id}"></div>
        ${extra}
      </div>`;
}

function renderNovitaGames(slot) {
  const me = novitaMe();
  if (!novitaGameState.trade) {
    novitaGameState.trade = OCCUPATIONS.some(o => o.name === me.occupation) ? me.occupation : OCCUPATIONS[0].name;
  }
  const family = tradeGameFamily(novitaGameState.trade);
  // Catalogo raggruppato per tipo, con conteggi: la struttura è
  // fatta per crescere (obiettivo di Ivan: 20–30 minigiochi veri)
  // aggiungendo schede in GAME_DEFS, senza rifare la pagina.
  const quizDefs = GAME_DEFS.filter(def => !def.perTrade && !def.arcade);
  const tradeDefs = GAME_DEFS.filter(def => def.perTrade);
  const arcadeDefs = GAME_DEFS.filter(def => def.arcade);
  slot.innerHTML = `
    <h4>🎮 Mini-giochi dei Mestieri</h4>
    <p class="muted" data-games-guide>👉 Qui giochi e fai punti per la classifica «Lavoratore del mese». Primo passo: scegli un gioco e tocca «Gioca». Con «⚔️ Sfida un amico» sfidi una persona vera: giochi tu, poi gioca lei, e si vede chi vince.</p>
    <div data-challenges-box><p class="muted">Le tue sfide in caricamento…</p></div>
    <h4>🧠 Quiz e giochi veloci (${quizDefs.length})</h4>
    ${quizDefs.map(def => gameCardHtml(def)).join('')}
    <h4>🏆 Giochi per mestiere (${tradeDefs.length})</h4>
    <p class="muted">Scegli un mestiere: giochi con i suoi attrezzi, le sue domande, la sua sicurezza e le sue fasi di lavoro. Ci sono giochi per tutti i ${OCCUPATIONS.length} mestieri dell’elenco.</p>
    <label class="game-trade-picker"><span>Mestiere</span>
      <select data-trade-select>
        ${OCCUPATIONS.map(o => `<option value="${escapeHtml(o.name)}"${o.name === novitaGameState.trade ? ' selected' : ''}>${escapeHtml(o.name)}</option>`).join('')}
      </select>
    </label>
    <div class="card game-card game-trade-card" style="--trade-color:${family.color}">
      <p class="game-card-head"><span class="game-card-icon" aria-hidden="true">${family.icon}</span> <strong>${escapeHtml(family.label)}</strong></p>
      <p class="muted">Stai giocando con i contenuti del mestiere: <strong>${escapeHtml(novitaGameState.trade)}</strong>.</p>
    </div>
    ${tradeDefs.map(def => gameCardHtml(def)).join('')}
    <h4>🕹️ Giochi arcade (${arcadeDefs.length})</h4>
    <p class="muted">Minigiochi veri da giocare col dito: usano gli attrezzi, le fasi e la sicurezza del mestiere scelto qui sopra. Ogni scheda spiega la regola in una riga.</p>
    ${arcadeDefs.map(def => gameCardHtml(def)).join('')}`;
  slot.querySelectorAll('[data-game-start]').forEach(btn => btn.addEventListener('click', () => startNovitaGame(btn.dataset.gameStart, slot)));
  slot.querySelectorAll('[data-game-challenge]').forEach(btn => btn.addEventListener('click', () => openGameChallengePicker(btn.dataset.gameChallenge, slot)));
  const select = slot.querySelector('[data-trade-select]');
  if (select) select.addEventListener('change', () => {
    novitaGameState.trade = select.value;
    const current = novitaGameState.gameId ? gameDef(novitaGameState.gameId) : null;
    if (current && (current.perTrade || current.arcade)) {
      stopGameTimer();
      novitaGameState.gameId = null;
      novitaGameState.engine = null;
      novitaGameState.profile = null;
      novitaGameState.saved = false;
      novitaGameState.arcadeUi = null;
    }
    renderNovitaGames(slot);
  });
  renderGameChallenges(slot);
  if (novitaGameState.gameId) {
    const area = slot.querySelector(`#game-area-${novitaGameState.gameId}`);
    if (area) paintNovitaGame(area);
  }
}

// ------------------------------------------------------------------
// SFIDE TRA PERSONE — schermate. La sfida nasce dalla scheda di un
// gioco: scelgo una persona tra i profili registrati e la sfida
// porta il mio miglior punteggio recente a quel gioco. Chi è
// sfidato la trova in «Le tue sfide», gioca la stessa partita
// (stesso gioco e stesso mestiere) e il suo punteggio la chiude:
// l'esito (vinta/persa/pari) si vede in entrambe le liste.
// ------------------------------------------------------------------
async function renderGameChallenges(slot) {
  const box = slot.querySelector('[data-challenges-box]');
  if (!box) return;
  const me = novitaMe();
  let challenges = [];
  try { challenges = await novitaService.gameChallengesFor(me.id); } catch { challenges = []; }
  const defName = id => gameDef(id)?.name || id;
  const rowHtml = c => {
    const mine = String(c.challengerId) === String(me.id);
    const outcome = gameChallengeOutcome(c, me.id);
    const outcomeText = outcome === 'vinta' ? '🏆 Hai vinto tu' : outcome === 'persa' ? 'Hai perso' : outcome === 'pari' ? 'Pareggio' : '';
    const stateText = c.status === 'completata'
      ? `Completata — tu ${mine ? c.challengerScore : c.opponentScore} · ${mine ? c.opponentName : c.challengerName} ${mine ? c.opponentScore : c.challengerScore} — <strong>${outcomeText}</strong>`
      : mine ? `In attesa: ${escapeHtml(c.opponentName)} deve ancora giocare.` : 'In attesa: tocca a te giocare!';
    return `<div class="catalog-item"><strong>${mine ? '⚔️ Hai sfidato' : '⚔️ Ti ha sfidato'} ${escapeHtml(mine ? c.opponentName : c.challengerName)}</strong><span>${escapeHtml(defName(c.game))}${c.trade ? ` · mestiere ${escapeHtml(c.trade)}` : ''} — ${stateText}</span>${!mine && c.status === 'in-attesa' ? `<div class="actions"><button class="primary" type="button" data-challenge-play="${escapeHtml(c.id)}">▶ Gioca questa sfida</button></div>` : ''}</div>`;
  };
  box.innerHTML = `
    <h4>⚔️ Le tue sfide (${challenges.length})</h4>
    ${challenges.length
      ? challenges.map(rowHtml).join('')
      : '<p class="muted">Nessuna sfida ancora. Perché: nessuno ti ha sfidato e tu non hai sfidato nessuno. Primo passo: gioca una partita a un gioco qui sotto, poi tocca «⚔️ Sfida un amico» sulla sua scheda e scegli una persona.</p>'}`;
  box.querySelectorAll('[data-challenge-play]').forEach(btn => btn.addEventListener('click', () => {
    const challenge = challenges.find(c => c.id === btn.dataset.challengePlay);
    if (!challenge) return;
    if (challenge.trade) novitaGameState.trade = challenge.trade;
    novitaGameState.challengeId = challenge.id;
    novitaGameState.challengeGame = challenge.game;
    toast(`Sfida accettata: gioca a «${defName(challenge.game)}» — il tuo punteggio chiuderà la sfida.`);
    startNovitaGame(challenge.game, slot);
  }));
}

async function openGameChallengePicker(gameId, slot) {
  const box = slot.querySelector(`[id="game-challenge-${gameId}"]`);
  if (!box) return;
  const def = gameDef(gameId);
  const me = novitaMe();
  box.innerHTML = '<p class="muted">Cerco le persone e il tuo punteggio…</p>';
  const [people, results] = await Promise.all([
    novitaPeople().catch(() => []),
    novitaService.gameResultsFor(me.id).catch(() => [])
  ]);
  const others = people.filter(p => String(p.id) !== String(me.id));
  const myResults = results.filter(r => r.game === gameId);
  const myScore = myResults.length ? Number(myResults[myResults.length - 1].score) || 0 : null;
  if (myScore === null) {
    box.innerHTML = `<p class="muted">Per sfidare qualcuno a «${escapeHtml(def?.name || gameId)}» ti serve prima un tuo punteggio: tocca «Gioca» su questa scheda, finisci una partita e poi torna qui.</p>`;
    return;
  }
  if (!others.length) {
    box.innerHTML = '<p class="muted">Non c’è ancora nessun altro iscritto da sfidare: le persone compaiono qui appena si registrano su Mani nel Mondo.</p>';
    return;
  }
  box.innerHTML = `
    <p><strong>⚔️ Sfida a «${escapeHtml(def?.name || gameId)}»</strong> — il tuo punteggio: <strong>${myScore}</strong>${def?.perTrade || def?.arcade ? ` · mestiere: ${escapeHtml(novitaGameState.trade || me.occupation || '')}` : ''}</p>
    <label>Chi vuoi sfidare?
      <select data-challenge-person>
        ${others.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name || 'Lavoratore')}${p.occupation ? ` · ${escapeHtml(p.occupation)}` : ''}</option>`).join('')}
      </select>
    </label>
    <div class="actions"><button class="primary" type="button" data-challenge-send>Invia la sfida</button>
    <button class="secondary" type="button" data-challenge-cancel>Annulla</button></div>
    <p class="muted" data-challenge-note></p>`;
  box.querySelector('[data-challenge-cancel]').addEventListener('click', () => { box.innerHTML = ''; });
  box.querySelector('[data-challenge-send]').addEventListener('click', async () => {
    const select = box.querySelector('[data-challenge-person]');
    const person = others.find(p => String(p.id) === String(select?.value));
    if (!person) return;
    const result = await novitaService.createGameChallenge({
      challengerId: me.id, challengerName: me.name,
      opponentId: person.id, opponentName: person.name || 'Lavoratore',
      game: gameId,
      trade: (def?.perTrade || def?.arcade) ? (novitaGameState.trade || me.occupation || '') : '',
      challengerScore: myScore
    });
    const note = box.querySelector('[data-challenge-note]');
    if (result.ok) {
      box.innerHTML = `<p>✅ Sfida inviata a <strong>${escapeHtml(person.name || 'Lavoratore')}</strong>: la trova in «Le tue sfide» e può giocare quando vuole. L'esito comparirà qui appena avrà giocato.</p>`;
      renderGameChallenges(slot);
    } else if (note) {
      note.textContent = `Sfida non inviata: ${result.errors.join(' ')}`;
    }
  });
}

// Contenuti arcade dalla famiglia del mestiere scelto: attrezzi
// giusti (della famiglia), attrezzi sbagliati (delle altre
// famiglie), lavori a fasi, coppie attrezzo–uso.
function arcadeContents() {
  const trade = novitaGameState.trade || novitaMe().occupation;
  const family = tradeGameFamily(trade);
  const goods = family.tools.map(t => t[0]);
  const wrongs = TRADE_GAME_FAMILIES.filter(f => f.id !== family.id).flatMap(f => f.tools.map(t => t[0])).filter(name => !goods.includes(name));
  return { trade, family, goods, wrongs };
}

function shuffledCopy(rng, arr) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

// Costruisce il motore arcade giusto per il gioco, coi contenuti
// del mestiere scelto. I motori sono puri (src/arcade.js).
function createArcadeEngine(gameId, rng) {
  const { family, goods, wrongs } = arcadeContents();
  switch (gameId) {
    case 'acchiappa-attrezzi': return createArcadeGame({ goods, wrongs, rng });
    case 'riflessi-cantiere': return createReflexGame({ goods, wrongs, rng });
    case 'smista-velocita': return createSortGame({ goods, wrongs, rng });
    case 'schiva-pericoli': return createDodgeGame({ goods, rng });
    case 'sequenza-attrezzi': return createSequenceGame({ goods, rng });
    case 'fasi-velocita': return createPhasesGame({ jobs: family.jobs.map(([job, phases]) => ({ job, phases: [...phases] })), rng });
    case 'pesca-attrezzi': return createConveyorGame({ goods, wrongs, rng });
    case 'centra-bersaglio': return createAimGame({ goods, rng });
    case 'trova-intruso': return createIntruderGame({ goods, wrongs, rng });
    case 'conta-attrezzi': return createCountGame({ goods, wrongs, rng });
    case 'memoria-tempo': return createTimedMemoryGame({ goods, rng });
    case 'percorso-sicuro': return createPathGame({ rng });
    case 'ruota-attrezzi': return createWheelGame({ goods, wrongs, rng });
    case 'bilancia-carico': return createBalanceGame({ rng });
    case 'abbina-mestiere': {
      const items = [];
      const families = shuffledCopy(rng, TRADE_GAME_FAMILIES);
      for (const fam of families) {
        if (items.length >= 10) break;
        const tool = fam.tools[Math.floor(rng() * fam.tools.length)][0];
        const others = shuffledCopy(rng, TRADE_GAME_FAMILIES.filter(f => f.id !== fam.id)).slice(0, 2).map(f => f.label);
        const options = shuffledCopy(rng, [fam.label, ...others]);
        items.push({ prompt: tool, options, answerIndex: options.indexOf(fam.label) });
      }
      return createMatchGame({ items, rng });
    }
    case 'completa-parola': {
      const items = [];
      for (const tool of shuffledCopy(rng, goods.filter(name => name.length >= 6))) {
        if (items.length >= 8) break;
        const start = Math.max(1, Math.floor(tool.length / 2) - 1);
        const chunk = tool.slice(start, start + 2);
        const distractors = shuffledCopy(rng, goods.filter(name => name !== tool && name.length > start + 1).map(name => name.slice(start, start + 2)).filter(c => c && c !== chunk)).slice(0, 2);
        if (distractors.length < 2) continue;
        const options = shuffledCopy(rng, [chunk, ...distractors]);
        items.push({ prompt: `${tool.slice(0, start)}__${tool.slice(start + 2)}`, options, answerIndex: options.indexOf(chunk), full: tool });
      }
      return createWordGame({ items, rng });
    }
    case 'caccia-attrezzi': return createHuntGame({ goods, wrongs, rng });
    case 'impila-colli': return createStackGame({ rng });
    case 'spunta-attrezzo': return createPopGame({ goods, wrongs, rng });
    case 'memoria-flash': return createFlashGame({ goods, wrongs, rng });
    case 'coppie-attrezzo-uso': return createPairsGame({ pairs: family.tools.map(([tool, use]) => ({ tool, use })), rng });
    case 'e-del-mestiere': return createGoNoGoGame({ goods, wrongs, rng });
    case 'fase-mancante': {
      const items = [];
      const jobs = family.jobs.map(([job, phases]) => ({ job, phases: [...phases] }));
      let guard = 0;
      while (items.length < 6 && guard < 40) {
        guard += 1;
        const entry = jobs[Math.floor(rng() * jobs.length)];
        const missingIndex = 1 + Math.floor(rng() * (entry.phases.length - 1));
        const missing = entry.phases[missingIndex];
        const otherPhases = jobs.filter(j => j.job !== entry.job).flatMap(j => j.phases).filter(p => !entry.phases.includes(p));
        const distractors = shuffledCopy(rng, otherPhases).slice(0, 2);
        if (distractors.length < 2) continue;
        const options = shuffledCopy(rng, [missing, ...distractors]);
        const shown = entry.phases.map((p, i) => (i === missingIndex ? '_____' : p)).join(' → ');
        items.push({ prompt: `${entry.job}: ${shown}`, options, answerIndex: options.indexOf(missing) });
      }
      return createMissingPhaseGame({ items, rng });
    }
    case 'sicurezza-lampo': return createSafetyDashGame({ bank: family.safety.map(([statement, truth]) => ({ statement, truth })), rng });
    default: return null;
  }
}

function startNovitaGame(gameId, slot) {
  stopGameTimer();
  // Se la partita che parte non è quella della sfida accettata, la
  // sfida resta in attesa (non si chiude con un punteggio di un
  // altro gioco).
  if (novitaGameState.challengeId && novitaGameState.challengeGame !== gameId) {
    novitaGameState.challengeId = null;
    novitaGameState.challengeGame = null;
  }
  novitaGameState.arcadeUi = null;
  const rng = Math.random;
  let engine = null;
  if (gameId === 'indovina-mestiere') engine = createChoiceGame(QUIZ_MESTIERI_BANK, { rounds: 5, rng });
  else if (gameId === 'quiz-lampo') engine = createTimedQuiz(QUIZ_LAMPO_BANK, { rounds: 8, rng });
  else if (gameId === 'memoria-attrezzi') engine = createMemoryGame(ATTREZZI_BANK, { pairs: 6, rng });
  else if (gameId === 'vero-o-falso') engine = createTrueFalseGame(SICUREZZA_BANK, { rounds: 6, rng });
  else if (gameId === 'ordine-fasi') engine = createOrderGame(FASI_BANK[Math.floor(rng() * FASI_BANK.length)], { rng });
  else if (gameId === 'attrezzo-giusto') engine = createChoiceGame(ATTREZZO_QUIZ_BANK, { rounds: 5, rng });
  else if (gameDef(gameId)?.perTrade) {
    // Giochi per mestiere: banche costruite dalla famiglia del
    // mestiere scelto nella tendina (o del proprio mestiere).
    const profile = tradeGameProfile(novitaGameState.trade || novitaMe().occupation, rng);
    novitaGameState.profile = profile;
    if (gameId === 'mestiere-attrezzo') engine = createChoiceGame(profile.attrezzoBank, { rounds: 5, rng });
    else if (gameId === 'mestiere-quiz') engine = createChoiceGame(profile.quizBank, { rounds: 5, rng });
    else if (gameId === 'mestiere-sicurezza') engine = createTrueFalseGame(profile.sicurezzaBank, { rounds: 6, rng });
    else if (gameId === 'mestiere-fasi') engine = createOrderGame(profile.fasiEntry, { rng });
  }
  else if (gameDef(gameId)?.arcade) {
    engine = createArcadeEngine(gameId, rng);
  }
  if (!engine) return;
  novitaGameState.gameId = gameId;
  novitaGameState.engine = engine;
  novitaGameState.saved = false;
  slot.querySelectorAll('.game-area').forEach(el => { if (el.id !== `game-area-${gameId}`) el.innerHTML = ''; });
  const area = slot.querySelector(`#game-area-${gameId}`);
  if (area) paintNovitaGame(area);
}

function paintNovitaGame(area) {
  const def = gameDef(novitaGameState.gameId);
  const engine = novitaGameState.engine;
  if (!def || !engine || !area) return;
  if (def.arcade) return paintArcadeGame(area, def, engine);
  if (novitaGameState.gameId === 'memoria-attrezzi') return paintMemoryGame(area, def, engine);
  if (novitaGameState.gameId === 'ordine-fasi' || novitaGameState.gameId === 'mestiere-fasi') return paintOrderGame(area, def, engine);
  if (novitaGameState.gameId === 'vero-o-falso' || novitaGameState.gameId === 'mestiere-sicurezza') return paintTrueFalseGame(area, def, engine);
  return paintChoiceGame(area, def, engine);
}

function gameHeadHtml(def, engine, extra = '') {
  const tradeNote = def.perTrade && novitaGameState.trade ? ` · ${escapeHtml(novitaGameState.trade)}` : '';
  const done = Math.min(engine.index, engine.total);
  return `
    <p class="game-status"><strong>${escapeHtml(def.name)}</strong>${tradeNote} · Domanda ${Math.min(engine.index + 1, engine.total)} di ${engine.total} · <span class="game-score-chip">Punti: ${engine.score}</span>${extra}</p>
    <div class="game-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${engine.total}" aria-valuenow="${done}"><span style="width:${engine.total ? Math.round((done / engine.total) * 100) : 0}%"></span></div>`;
}

function paintChoiceGame(area, def, engine) {
  const isLampo = novitaGameState.gameId === 'quiz-lampo';
  if (engine.finished) {
    area.innerHTML = gameResultHtml(def, engine);
    area.querySelector('[data-game-restart]').addEventListener('click', () => startNovitaGame(def.id, area.closest('[data-novita-games]')));
    finishNovitaGame(area, def);
    return;
  }
  const item = engine.current();
  area.innerHTML = `
    ${gameHeadHtml(def, engine, isLampo ? ` · ⏱ <span data-game-seconds>${novitaGameState.secondsLeft || engine.perQuestionSeconds}</span> secondi` : '')}
    <p class="game-prompt">${escapeHtml(item.prompt || item.question || '')}</p>
    <div class="game-options">
      ${item.options.map((option, i) => `<button class="secondary" type="button" data-game-option="${i}">${escapeHtml(option)}</button>`).join('')}
    </div>
    <p class="muted" data-game-feedback></p>`;
  area.querySelectorAll('[data-game-option]').forEach(btn => btn.addEventListener('click', () => {
    const res = engine.answer(Number(btn.dataset.gameOption));
    btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
    if (!res.correct) {
      const right = area.querySelector(`[data-game-option="${item.answerIndex}"]`);
      if (right) right.classList.add('game-answer-right');
    }
    area.querySelectorAll('[data-game-option]').forEach(b => { b.disabled = true; });
    const feedback = area.querySelector('[data-game-feedback]');
    if (feedback) {
      feedback.textContent = res.correct ? 'Giusto! ✅' : `Sbagliato: la risposta giusta era «${item.options[item.answerIndex]}».`;
      feedback.classList.add(res.correct ? 'game-feedback-right' : 'game-feedback-wrong');
    }
    stopGameTimer();
    setTimeout(() => paintNovitaGame(area), 900);
  }));
  if (isLampo) {
    stopGameTimer();
    novitaGameState.secondsLeft = engine.perQuestionSeconds;
    const secondsEl = area.querySelector('[data-game-seconds]');
    novitaGameState.timer = setInterval(() => {
      novitaGameState.secondsLeft -= 1;
      if (secondsEl) secondsEl.textContent = Math.max(0, novitaGameState.secondsLeft);
      if (novitaGameState.secondsLeft <= 0) {
        stopGameTimer();
        engine.timeout();
        paintNovitaGame(area);
      }
    }, 1000);
  }
}

function paintTrueFalseGame(area, def, engine) {
  if (engine.finished) {
    area.innerHTML = gameResultHtml(def, engine);
    area.querySelector('[data-game-restart]').addEventListener('click', () => startNovitaGame(def.id, area.closest('[data-novita-games]')));
    finishNovitaGame(area, def);
    return;
  }
  const item = engine.current();
  area.innerHTML = `
    ${gameHeadHtml(def, engine)}
    <p class="game-prompt">«${escapeHtml(item.statement)}»</p>
    <div class="game-options">
      <button class="secondary" type="button" data-game-tf="1">✅ Vero</button>
      <button class="secondary" type="button" data-game-tf="0">❌ Falso</button>
    </div>
    <p class="muted" data-game-feedback></p>`;
  area.querySelectorAll('[data-game-tf]').forEach(btn => btn.addEventListener('click', () => {
    const res = engine.answer(btn.dataset.gameTf === '1');
    btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
    area.querySelectorAll('[data-game-tf]').forEach(b => { b.disabled = true; });
    const feedback = area.querySelector('[data-game-feedback]');
    if (feedback) {
      feedback.textContent = res.correct ? 'Giusto! ✅' : `Sbagliato: era ${item.truth ? 'VERO' : 'FALSO'}.`;
      feedback.classList.add(res.correct ? 'game-feedback-right' : 'game-feedback-wrong');
    }
    setTimeout(() => paintNovitaGame(area), 900);
  }));
}

function paintMemoryGame(area, def, engine) {
  if (engine.finished) {
    area.innerHTML = `<p class="game-memory-done">🎉 Tutte le coppie trovate in ${engine.moves} mosse!</p>` + gameResultHtml(def, engine);
    area.querySelector('[data-game-restart]').addEventListener('click', () => startNovitaGame(def.id, area.closest('[data-novita-games]')));
    finishNovitaGame(area, def);
    return;
  }
  area.innerHTML = `
    <p class="game-status"><strong>${escapeHtml(def.name)}</strong> · Coppie trovate: ${engine.found} di ${engine.total} · Mosse: ${engine.moves}</p>
    <div class="game-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${engine.total}" aria-valuenow="${engine.found}"><span style="width:${engine.total ? Math.round((engine.found / engine.total) * 100) : 0}%"></span></div>
    <div class="game-memory">
      ${engine.deck.map((card, i) => {
        const openCard = engine.isOpen(i);
        const matched = engine.isMatched(i);
        const label = card.kind === 'tool' ? `${toolIcon(card.label)} ${card.label}` : `👷 ${card.label}`;
        return `<button class="game-card-cell${matched ? ' matched' : ''}${openCard ? ' open' : ''}" type="button" data-game-flip="${i}" ${matched ? 'disabled' : ''}>${openCard || matched ? escapeHtml(label) : '🂠'}</button>`;
      }).join('')}
    </div>
    <p class="muted">Tocca due carte: se attrezzo e mestiere si abbinano, restano scoperte.</p>`;
  area.querySelectorAll('[data-game-flip]').forEach(btn => btn.addEventListener('click', () => {
    engine.flip(Number(btn.dataset.gameFlip));
    paintNovitaGame(area);
  }));
}

function paintOrderGame(area, def, engine) {
  if (engine.finished) {
    area.innerHTML = `<p class="game-order-done">Ordine completato: <strong>${engine.score} fasi su ${engine.total}</strong> nella posizione esatta.</p>` + gameResultHtml(def, engine);
    area.querySelector('[data-game-restart]').addEventListener('click', () => startNovitaGame(def.id, area.closest('[data-novita-games]')));
    finishNovitaGame(area, def);
    return;
  }
  const picked = engine.picked;
  const tradeNote = def.perTrade && novitaGameState.trade ? ` · ${escapeHtml(novitaGameState.trade)}` : '';
  area.innerHTML = `
    <p class="game-status"><strong>${escapeHtml(def.name)}</strong>${tradeNote} · Lavoro: ${escapeHtml(engine.job)}</p>
    <div class="game-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${engine.total}" aria-valuenow="${picked.length}"><span style="width:${Math.round((picked.length / engine.total) * 100)}%"></span></div>
    <p class="muted">Tocca le fasi nell’ordine giusto:</p>
    <ol class="game-order-picked">
      ${picked.map(phase => `<li>${escapeHtml(phase)}</li>`).join('') || '<li class="muted">Nessuna fase scelta ancora.</li>'}
    </ol>
    <div class="game-options">
      ${engine.shuffled.filter(phase => !picked.includes(phase)).map(phase => `<button class="secondary" type="button" data-game-phase="${escapeHtml(phase)}">${escapeHtml(phase)}</button>`).join('')}
    </div>`;
  area.querySelectorAll('[data-game-phase]').forEach(btn => btn.addEventListener('click', () => {
    engine.pick(btn.dataset.gamePhase);
    paintNovitaGame(area);
  }));
}

// ------------------------------------------------------------------
// GIOCHI ARCADE — schermate (motori puri in src/arcade.js).
// Struttura comune: riga di stato con chip punti (ed eventuali
// vite/tempo), area di gioco grande da toccare col dito, riscontri
// animati giusto/sbagliato e schermata finale condivisa
// (gameResultHtml + finishNovitaGame, punti una sola volta).
// L'orologio di gioco è un unico intervallo in novitaGameState:
// cambiare gioco o sezione lo ferma sempre (stopGameTimer).
// ------------------------------------------------------------------
function arcadeHearts(lives) {
  const n = Math.max(0, Math.min(3, lives));
  return '❤️'.repeat(n) + '🖤'.repeat(3 - n);
}

function arcadeTimeBarHtml(engine) {
  const total = engine.durationMs || 60000;
  const left = Math.max(0, total - (engine.elapsedMs || 0));
  return `<div class="game-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${left}"><span data-arcade-timebar style="width:${Math.round((left / total) * 100)}%"></span></div>`;
}

function arcadeHudHtml(def, engine, extra = '') {
  return `<p class="game-status"><strong>${escapeHtml(def.name)}</strong> · <span class="game-score-chip">Punti: ${engine.score}</span>${extra}</p>`;
}

function finishArcadePaint(area, def, engine) {
  stopGameTimer();
  area.innerHTML = gameResultHtml(def, engine);
  area.querySelector('[data-game-restart]').addEventListener('click', () => startNovitaGame(def.id, area.closest('[data-novita-games]')));
  finishNovitaGame(area, def);
}

// Intervallo guida delle schermate arcade: avanza il motore e
// ridisegna; si ferma da solo se la partita non è più quella
// corrente o se l'area è sparita dalla pagina.
function arcadeTicker(area, engine, step) {
  stopGameTimer();
  let last = performance.now();
  novitaGameState.timer = setInterval(() => {
    if (novitaGameState.engine !== engine || !area.isConnected) { stopGameTimer(); return; }
    const now = performance.now();
    const dt = Math.min(100, now - last);
    last = now;
    step(dt);
  }, 50);
}

function arcadeItemEmoji(item) {
  return item.kind === 'danger' ? item.label : toolIcon(item.label);
}

function paintArcadeGame(area, def, engine) {
  switch (def.id) {
    case 'acchiappa-attrezzi': return paintFallingGame(area, def, engine, { basket: '🧰', stepFn: arcadeStep, moveFn: arcadeMoveBasket, secondsFn: arcadeSecondsLeft });
    case 'schiva-pericoli': return paintFallingGame(area, def, engine, { basket: '👷', stepFn: dodgeStep, moveFn: arcadeMoveBasket, secondsFn: arcadeSecondsLeft });
    case 'pesca-attrezzi': return paintConveyorGame(area, def, engine);
    case 'riflessi-cantiere': return paintReflexGame(area, def, engine);
    case 'smista-velocita': return paintSortGame(area, def, engine);
    case 'sequenza-attrezzi': return paintSequenceGame(area, def, engine);
    case 'fasi-velocita': return paintPhasesSpeedGame(area, def, engine);
    case 'centra-bersaglio': return paintAimGame(area, def, engine);
    case 'trova-intruso': return paintIntruderGame(area, def, engine);
    case 'conta-attrezzi': return paintCountGame(area, def, engine);
    case 'memoria-tempo': return paintTimedMemoryGame(area, def, engine);
    case 'percorso-sicuro': return paintPathGame(area, def, engine);
    case 'ruota-attrezzi': return paintWheelGame(area, def, engine);
    case 'bilancia-carico': return paintBalanceGame(area, def, engine);
    case 'abbina-mestiere': return paintRoundChoiceGame(area, def, engine, { tickFn: matchTick, answerFn: matchAnswer, roundMs: 6000 });
    case 'completa-parola': return paintRoundChoiceGame(area, def, engine, { tickFn: wordTick, answerFn: wordAnswer, roundMs: 6000, promptPrefix: 'Completa: ' });
    case 'fase-mancante': return paintRoundChoiceGame(area, def, engine, { tickFn: missingPhaseTick, answerFn: missingPhaseAnswer, roundMs: 8000 });
    case 'caccia-attrezzi': return paintHuntGame(area, def, engine);
    case 'impila-colli': return paintStackGame(area, def, engine);
    case 'spunta-attrezzo': return paintPopGame(area, def, engine);
    case 'memoria-flash': return paintFlashGame(area, def, engine);
    case 'coppie-attrezzo-uso': return paintPairsGame(area, def, engine);
    case 'e-del-mestiere': return paintGoNoGoGame(area, def, engine);
    case 'sicurezza-lampo': return paintSafetyDashGame(area, def, engine);
    default: return undefined;
  }
}

// Schermata di partenza dei giochi continui: regole in una riga e
// pulsante grande; la partita parte solo col tocco su «Parti».
function arcadeStartHtml(def, ruleLine) {
  return `
    <p class="game-prompt">👉 ${escapeHtml(ruleLine)}</p>
    <div class="actions"><button class="primary arcade-big-btn" type="button" data-arcade-start>▶ Parti!</button></div>`;
}

// Giochi con caduta (Acchiappa gli attrezzi, Schiva i pericoli):
// area touch, oggetti che cadono, contenitore/lavoratore in basso
// mosso col dito o con le frecce.
function paintFallingGame(area, def, engine, { basket, stepFn, moveFn, secondsFn }) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  if (!novitaGameState.arcadeUi?.started) {
    area.innerHTML = arcadeHudHtml(def, engine) + arcadeStartHtml(def, def.desc);
    area.querySelector('[data-arcade-start]').addEventListener('click', () => {
      novitaGameState.arcadeUi = { started: true };
      paintArcadeGame(area, def, engine);
    });
    return;
  }
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · ⏱ <span data-arcade-seconds>${secondsFn(engine)}</span> s`)}
    ${arcadeTimeBarHtml(engine)}
    <div class="arcade-stage" data-arcade-stage tabindex="0" role="application" aria-label="Area di gioco: muovi il contenitore col dito o con le frecce">
      <div class="arcade-items" data-arcade-items></div>
      <div class="arcade-basket" data-arcade-basket style="left:${engine.basketX}%">${basket}</div>
    </div>
    <p class="muted">Trascina il dito sull’area di gioco (o usa le frecce ◀ ▶) per muovere ${basket === '🧰' ? 'la cassetta' : 'il lavoratore'}.</p>`;
  const stage = area.querySelector('[data-arcade-stage]');
  const itemsLayer = area.querySelector('[data-arcade-items]');
  const basketEl = area.querySelector('[data-arcade-basket]');
  const moveFromEvent = event => {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    const clientX = event.touches?.[0]?.clientX ?? event.clientX;
    if (typeof clientX !== 'number') return;
    moveFn(engine, ((clientX - rect.left) / rect.width) * 100);
    basketEl.style.left = `${engine.basketX}%`;
  };
  stage.addEventListener('pointermove', moveFromEvent);
  stage.addEventListener('pointerdown', moveFromEvent);
  stage.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      moveFn(engine, engine.basketX + (event.key === 'ArrowLeft' ? -7 : 7));
      basketEl.style.left = `${engine.basketX}%`;
    }
  });
  arcadeTicker(area, engine, dt => {
    const events = stepFn(engine, dt);
    itemsLayer.innerHTML = engine.items.map(item => `<span class="arcade-item" style="left:${item.x}%;top:${item.y}%">${arcadeItemEmoji(item)}</span>`).join('');
    basketEl.style.left = `${engine.basketX}%`;
    const livesEl = area.querySelector('[data-arcade-lives]');
    if (livesEl) livesEl.textContent = arcadeHearts(engine.lives);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = secondsFn(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    const chip = area.querySelector('.game-score-chip');
    if (chip) chip.textContent = `Punti: ${engine.score}`;
    for (const ev of events) {
      stage.classList.remove('flash-good', 'flash-bad');
      void stage.offsetWidth;
      stage.classList.add(ev.type === 'good' ? 'flash-good' : 'flash-bad');
      if (ev.type === 'bad' && navigator.vibrate) navigator.vibrate(120);
    }
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Pesca l'attrezzo giusto: nastro scorrevole su 3 corsie, gli
// attrezzi si toccano al volo.
function paintConveyorGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  if (!novitaGameState.arcadeUi?.started) {
    area.innerHTML = arcadeHudHtml(def, engine) + arcadeStartHtml(def, def.desc);
    area.querySelector('[data-arcade-start]').addEventListener('click', () => {
      novitaGameState.arcadeUi = { started: true };
      paintArcadeGame(area, def, engine);
    });
    return;
  }
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · ⏱ <span data-arcade-seconds>${arcadeSecondsLeft(engine)}</span> s`)}
    ${arcadeTimeBarHtml(engine)}
    <div class="arcade-stage arcade-conveyor" data-arcade-stage>
      <div class="arcade-items" data-arcade-items></div>
    </div>
    <p class="muted">Tocca gli attrezzi del mestiere mentre scorrono sul nastro.</p>`;
  const stage = area.querySelector('[data-arcade-stage]');
  const itemsLayer = area.querySelector('[data-arcade-items]');
  itemsLayer.addEventListener('click', event => {
    const el = event.target.closest('[data-conveyor-item]');
    if (!el) return;
    const res = conveyorTap(engine, Number(el.dataset.conveyorItem));
    stage.classList.remove('flash-good', 'flash-bad');
    void stage.offsetWidth;
    stage.classList.add(res.correct ? 'flash-good' : 'flash-bad');
    if (!res.correct && navigator.vibrate) navigator.vibrate(120);
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
  arcadeTicker(area, engine, dt => {
    conveyorTick(engine, dt);
    itemsLayer.innerHTML = engine.items.map(item => `<button class="arcade-item arcade-item-btn" type="button" data-conveyor-item="${item.id}" style="left:${item.x}%;top:${6 + item.lane * 30}%" aria-label="${escapeHtml(item.label)}">${arcadeItemEmoji(item)}<span class="arcade-item-label">${escapeHtml(item.label)}</span></button>`).join('');
    const livesEl = area.querySelector('[data-arcade-lives]');
    if (livesEl) livesEl.textContent = arcadeHearts(engine.lives);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = arcadeSecondsLeft(engine);
    const chip = area.querySelector('.game-score-chip');
    if (chip) chip.textContent = `Punti: ${engine.score}`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Sequenza degli attrezzi (stile Simon): la sequenza si illumina
// un attrezzo alla volta, poi il giocatore la ripete toccando i
// tasti grandi degli attrezzi.
function paintSequenceGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const ui = novitaGameState.arcadeUi = { phase: 'show', showIdx: 0, accMs: 0 };
  const render = () => {
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Round ${engine.round} · Sequenza da ${engine.sequence.length}`)}
      <p class="game-prompt" data-seq-note>${ui.phase === 'show' ? '👀 Guarda la sequenza…' : '👆 Tocca gli attrezzi nello stesso ordine!'}</p>
      <div class="arcade-grid">
        ${engine.pads.map(label => `<button class="arcade-cell" type="button" data-seq-pad="${escapeHtml(label)}" ${ui.phase !== 'input' ? 'disabled' : ''}><span class="arcade-cell-icon">${toolIcon(label)}</span><span class="arcade-cell-label">${escapeHtml(label)}</span></button>`).join('')}
      </div>`;
    area.querySelectorAll('[data-seq-pad]').forEach(btn => btn.addEventListener('click', () => {
      if (ui.phase !== 'input') return;
      const res = sequenceTap(engine, btn.dataset.seqPad);
      btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
      if (!res.correct) { if (navigator.vibrate) navigator.vibrate(150); setTimeout(() => finishArcadePaint(area, def, engine), 500); return; }
      if (res.roundComplete) {
        if (engine.finished) { setTimeout(() => finishArcadePaint(area, def, engine), 500); return; }
        ui.phase = 'show'; ui.showIdx = 0; ui.accMs = 0;
        setTimeout(render, 600);
      }
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    if (ui.phase !== 'show' || engine.finished) return;
    ui.accMs += dt;
    const seq = sequenceToShow(engine);
    const stepMs = 550;
    if (ui.accMs >= stepMs) {
      ui.accMs = 0;
      const pads = area.querySelectorAll('[data-seq-pad]');
      pads.forEach(p => p.classList.remove('arcade-cell-lit'));
      if (ui.showIdx < seq.length) {
        const label = seq[ui.showIdx];
        const pad = [...pads].find(p => p.dataset.seqPad === label);
        if (pad) pad.classList.add('arcade-cell-lit');
        ui.showIdx += 1;
      } else {
        ui.phase = 'input';
        render();
      }
    }
  });
}

// Fasi in velocità: le fasi del lavoro sparse come grandi
// pulsanti; si toccano nell'ordine giusto, contro il tempo.
function paintPhasesSpeedGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · ⏱ <span data-arcade-seconds>${phasesSecondsLeft(engine)}</span> s · Lavori completati: ${engine.jobsDone}`)}
      ${arcadeTimeBarHtml(engine)}
      <p class="game-prompt">Lavoro: <strong>${escapeHtml(engine.job)}</strong> — tocca le fasi in ordine (${engine.picked.length}/${engine.order.length})</p>
      <ol class="game-order-picked">${engine.picked.map(p => `<li>${escapeHtml(p)}</li>`).join('') || '<li class="muted">Nessuna fase ancora: tocca la prima fase del lavoro.</li>'}</ol>
      <div class="game-options">
        ${engine.shuffled.filter(p => !engine.picked.includes(p)).map(p => `<button class="secondary" type="button" data-phases-tap="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-phases-tap]').forEach(btn => btn.addEventListener('click', () => {
      const res = phasesTap(engine, btn.dataset.phasesTap);
      const fb = area.querySelector('[data-game-feedback]');
      if (!res.correct) {
        btn.classList.add('game-answer-wrong');
        if (fb) { fb.textContent = `Fuori ordine: la prossima fase giusta è «${res.expected}». Penalità −3 secondi.`; fb.classList.add('game-feedback-wrong'); }
        if (navigator.vibrate) navigator.vibrate(100);
        return;
      }
      render();
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    phasesTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = phasesSecondsLeft(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Centra il bersaglio: indicatore che corre sulla barra, zona
// verde da centrare col pulsante FERMA.
function paintAimGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total}`)}
    <p class="game-prompt">Ferma l’indicatore nella zona verde: <strong>${escapeHtml(engine.target)}</strong> ${toolIcon(engine.target)}</p>
    <div class="arcade-aim">
      <div class="arcade-aim-zone" style="left:${engine.zoneCenter - engine.zoneHalf}%;width:${engine.zoneHalf * 2}%"></div>
      <div class="arcade-aim-marker" data-aim-marker style="left:${engine.pos}%"></div>
    </div>
    <div class="actions"><button class="primary arcade-big-btn" type="button" data-aim-stop>🎯 FERMA!</button></div>
    <p class="muted" data-game-feedback></p>`;
  const marker = area.querySelector('[data-aim-marker]');
  area.querySelector('[data-aim-stop]').addEventListener('click', () => {
    const res = aimStop(engine);
    const fb = area.querySelector('[data-game-feedback]');
    if (fb) {
      fb.textContent = res.points >= 3 ? 'Centro perfetto! 🎯 +3 punti' : res.points === 2 ? 'Zona verde! ✅ +2 punti' : res.points === 1 ? 'Vicino: +1 punto' : 'Troppo lontano: 0 punti.';
      fb.classList.add(res.points >= 2 ? 'game-feedback-right' : 'game-feedback-wrong');
    }
    stopGameTimer();
    setTimeout(() => { if (novitaGameState.engine === engine) paintArcadeGame(area, def, engine); }, 800);
  });
  arcadeTicker(area, engine, dt => {
    aimTick(engine, dt);
    if (marker) marker.style.left = `${engine.pos}%`;
  });
}

// Trova l'intruso: griglia di attrezzi con un intruso nascosto.
function paintIntruderGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((8000 - engine.roundElapsedMs) / 1000))}</span> s`)}
      <p class="game-prompt">Uno di questi attrezzi <strong>non</strong> è del mestiere scelto: trovalo e toccalo!</p>
      <div class="arcade-grid">
        ${engine.cells.map((label, i) => `<button class="arcade-cell" type="button" data-intruder-cell="${i}"><span class="arcade-cell-icon">${toolIcon(label)}</span><span class="arcade-cell-label">${escapeHtml(label)}</span></button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-intruder-cell]').forEach(btn => btn.addEventListener('click', () => {
      const res = intruderTap(engine, Number(btn.dataset.intruderCell));
      if (res.correct) { btn.classList.add('game-answer-right'); setTimeout(render, 300); }
      else {
        btn.classList.add('game-answer-wrong');
        btn.disabled = true;
        const chip = area.querySelector('.game-score-chip');
        if (chip) chip.textContent = `Punti: ${engine.score}`;
        if (navigator.vibrate) navigator.vibrate(80);
      }
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    const before = engine.index;
    intruderTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((8000 - engine.roundElapsedMs) / 1000));
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (engine.index !== before) render();
  });
}

// Conta gli attrezzi: si mostrano 3 secondi, poi si risponde.
function paintCountGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    if (engine.phase === 'show') {
      area.innerHTML = `
        ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total}`)}
        <p class="game-prompt">Guarda bene e conta i <strong>${escapeHtml(engine.target)}</strong> ${toolIcon(engine.target)}…</p>
        <div class="arcade-count-board">
          ${engine.shown.map(label => `<span class="arcade-count-item">${toolIcon(label)}</span>`).join('')}
        </div>`;
    } else {
      area.innerHTML = `
        ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total}`)}
        <p class="game-prompt">Quanti <strong>${escapeHtml(engine.target)}</strong> ${toolIcon(engine.target)} hai visto?</p>
        <div class="game-options">
          ${engine.options.map(n => `<button class="secondary arcade-big-btn" type="button" data-count-answer="${n}">${n}</button>`).join('')}
        </div>
        <p class="muted" data-game-feedback></p>`;
      area.querySelectorAll('[data-count-answer]').forEach(btn => btn.addEventListener('click', () => {
        const res = countAnswer(engine, Number(btn.dataset.countAnswer));
        btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
        setTimeout(render, 500);
      }));
    }
  };
  render();
  arcadeTicker(area, engine, dt => {
    const wasShow = engine.phase === 'show';
    countTick(engine, dt);
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (wasShow && engine.phase === 'ask') render();
  });
}

// Memoria a tempo: coppie uguali da scoprire entro 60 secondi.
function paintTimedMemoryGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Coppie: ${engine.found} di ${engine.pairs} · Mosse: ${engine.moves} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000))}</span> s`)}
      ${arcadeTimeBarHtml(engine)}
      <div class="game-memory">
        ${engine.deck.map((card, i) => {
          const open = card.matched || engine.open.includes(i);
          return `<button class="game-card-cell${card.matched ? ' matched' : ''}${open ? ' open' : ''}" type="button" data-tmemory-flip="${i}" ${card.matched ? 'disabled' : ''}>${open ? `${toolIcon(card.label)} ${escapeHtml(card.label)}` : '🂠'}</button>`;
        }).join('')}
      </div>
      <p class="muted">Tocca due carte: se sono lo stesso attrezzo, restano scoperte.</p>`;
    area.querySelectorAll('[data-tmemory-flip]').forEach(btn => btn.addEventListener('click', () => {
      const res = timedMemoryFlip(engine, Number(btn.dataset.tmemoryFlip));
      if (res.pendingClose) {
        render();
        setTimeout(() => { timedMemoryClose(engine); if (novitaGameState.engine === engine) render(); }, 900);
      } else render();
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    timedMemoryTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000));
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Percorso sicuro: griglia 4×5, si sale riga per riga.
function paintPathGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000))}</span> s · Percorsi completati: ${engine.pathsDone}`)}
      ${arcadeTimeBarHtml(engine)}
      <p class="game-prompt">Sali fino in cima toccando solo caselle sicure: la riga attiva è quella evidenziata. 🏁 = arrivo</p>
      <div class="arcade-path">
        ${engine.dangers.map((rowDangers, r) => `
          <div class="arcade-path-row${r === engine.row ? ' active' : ''}">
            ${[0, 1, 2, 3].map(c => {
              const revealed = engine.revealed[r].has(c);
              const passed = r > engine.row;
              const label = revealed ? '⚠️' : passed ? '✅' : r === 0 && c === 3 ? '🏁' : '▫️';
              return `<button class="arcade-path-cell${revealed ? ' danger' : ''}${passed ? ' passed' : ''}" type="button" data-path-cell="${r}:${c}" ${r !== engine.row || revealed ? 'disabled' : ''}>${label}</button>`;
            }).join('')}
          </div>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-path-cell]').forEach(btn => btn.addEventListener('click', () => {
      const [r, c] = btn.dataset.pathCell.split(':').map(Number);
      const res = pathTap(engine, r, c);
      if (!res.correct && res.danger && navigator.vibrate) navigator.vibrate(130);
      render();
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    pathTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000));
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Riflessi da cantiere: griglia 3×3, tocca l'attrezzo nominato.
function paintReflexGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((5000 - engine.roundElapsedMs) / 1000))}</span> s`)}
      <p class="game-prompt">Tocca in fretta: <strong>${escapeHtml(engine.target)}</strong> ${toolIcon(engine.target)}</p>
      <div class="arcade-grid">
        ${engine.cells.map((label, i) => `<button class="arcade-cell" type="button" data-reflex-cell="${i}"><span class="arcade-cell-icon">${toolIcon(label)}</span><span class="arcade-cell-label">${escapeHtml(label)}</span></button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-reflex-cell]').forEach(btn => btn.addEventListener('click', () => {
      const res = reflexTap(engine, Number(btn.dataset.reflexCell));
      btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
      setTimeout(render, res.correct ? 250 : 450);
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    const before = engine.index;
    reflexTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((5000 - engine.roundElapsedMs) / 1000));
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (engine.index !== before) render();
  });
}

// Ruota degli attrezzi: la luce gira sulle caselle, FERMA la
// ferma sull'attrezzo nominato.
function paintWheelGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total}`)}
    <p class="game-prompt">Ferma la ruota su: <strong>${escapeHtml(engine.target)}</strong> ${toolIcon(engine.target)}</p>
    <div class="arcade-grid arcade-wheel">
      ${engine.ring.map((label, i) => `<span class="arcade-cell${i === engine.highlight ? ' arcade-cell-lit' : ''}" data-wheel-cell="${i}"><span class="arcade-cell-icon">${toolIcon(label)}</span><span class="arcade-cell-label">${escapeHtml(label)}</span></span>`).join('')}
    </div>
    <div class="actions"><button class="primary arcade-big-btn" type="button" data-wheel-stop>🛑 FERMA LA RUOTA!</button></div>
    <p class="muted" data-game-feedback></p>`;
  area.querySelector('[data-wheel-stop]').addEventListener('click', () => {
    const res = wheelStop(engine);
    const fb = area.querySelector('[data-game-feedback]');
    if (fb) {
      fb.textContent = res.correct ? 'Fermata perfetta! 🎯 +3 punti' : `Era su «${engine.ring[engine.highlight]}»: niente punti.`;
      fb.classList.add(res.correct ? 'game-feedback-right' : 'game-feedback-wrong');
    }
    stopGameTimer();
    setTimeout(() => { if (novitaGameState.engine === engine) paintArcadeGame(area, def, engine); }, 800);
  });
  arcadeTicker(area, engine, dt => {
    wheelTick(engine, dt);
    area.querySelectorAll('[data-wheel-cell]').forEach((el, i) => el.classList.toggle('arcade-cell-lit', i === engine.highlight));
  });
}

// Bilancia il carico: indicatore da tenere nella zona verde.
function paintBalanceGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · ⏱ <span data-arcade-seconds>${balanceSecondsLeft(engine)}</span> s`)}
    ${arcadeTimeBarHtml(engine)}
    <p class="game-prompt">Tieni l’indicatore nella <strong>zona verde</strong>: usa i pulsanti quando scivola fuori.</p>
    <div class="arcade-balance">
      <div class="arcade-balance-zone"></div>
      <div class="arcade-balance-needle" data-balance-needle style="left:50%"></div>
    </div>
    <div class="arcade-sort-btns">
      <button class="secondary arcade-big-btn" type="button" data-balance-left>◀ Sposta a sinistra</button>
      <button class="secondary arcade-big-btn" type="button" data-balance-right>Sposta a destra ▶</button>
    </div>`;
  const needle = area.querySelector('[data-balance-needle]');
  area.querySelector('[data-balance-left]').addEventListener('click', () => balancePush(engine, -1));
  area.querySelector('[data-balance-right]').addEventListener('click', () => balancePush(engine, 1));
  arcadeTicker(area, engine, dt => {
    balanceTick(engine, dt);
    if (needle) {
      needle.style.left = `${((engine.value + 60) / 120) * 100}%`;
      needle.classList.toggle('in-zone', Math.abs(engine.value) <= 15);
    }
    const chip = area.querySelector('.game-score-chip');
    if (chip) chip.textContent = `Punti: ${engine.score}`;
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = balanceSecondsLeft(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Manche a scelta con tempo (Abbina attrezzo e mestiere, Completa
// la parola, La fase mancante): prompt, opzioni grandi, orologio
// per manche che allo scadere passa avanti da solo.
function paintRoundChoiceGame(area, def, engine, { tickFn, answerFn, roundMs, promptPrefix = '' }) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    const item = engine.current();
    if (!item) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.total)} di ${engine.total} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((roundMs - engine.roundElapsedMs) / 1000))}</span> s`)}
      <p class="game-prompt">${promptPrefix}${escapeHtml(item.prompt)}</p>
      <div class="game-options">
        ${item.options.map((option, i) => `<button class="secondary" type="button" data-round-option="${i}">${escapeHtml(option)}</button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-round-option]').forEach(btn => btn.addEventListener('click', () => {
      const res = answerFn(engine, Number(btn.dataset.roundOption));
      btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
      if (!res.correct) {
        const right = area.querySelector(`[data-round-option="${item.answerIndex}"]`);
        if (right) right.classList.add('game-answer-right');
      }
      area.querySelectorAll('[data-round-option]').forEach(b => { b.disabled = true; });
      setTimeout(render, 650);
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    const before = engine.index;
    tickFn(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((roundMs - engine.roundElapsedMs) / 1000));
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (engine.index !== before) render();
  });
}

// Caccia agli attrezzi: oggetti sparsi nell'area, si toccano i
// richiesti.
function paintHuntGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · ⏱ <span data-arcade-seconds>${huntSecondsLeft(engine)}</span> s · Ondata ${engine.waves + 1}`)}
      ${arcadeTimeBarHtml(engine)}
      <p class="game-prompt">Trova e tocca: ${engine.targets.map(t => `<strong>${toolIcon(t)} ${escapeHtml(t)}</strong>`).join(' · ')}</p>
      <div class="arcade-stage arcade-hunt" data-arcade-stage>
        ${engine.items.map(item => `<button class="arcade-item arcade-item-btn${item.found ? ' found' : ''}" type="button" data-hunt-item="${item.id}" style="left:${item.x}%;top:${item.y}%" ${item.found ? 'disabled' : ''} aria-label="${escapeHtml(item.label)}">${toolIcon(item.label)}<span class="arcade-item-label">${escapeHtml(item.label)}</span></button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-hunt-item]').forEach(btn => btn.addEventListener('click', () => {
      const res = huntTap(engine, Number(btn.dataset.huntItem));
      if (!res.correct && navigator.vibrate) navigator.vibrate(80);
      render();
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    huntTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = huntSecondsLeft(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Impila i colli: il collo scorre sopra la pila, si lascia cadere
// col pulsante grande.
function paintStackGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · Lanci: ${engine.drops} di ${engine.maxDrops}`)}
    <p class="game-prompt">Quando il collo è sopra la pila, tocca «Lascia cadere»: più è allineato, più punti fai.</p>
    <div class="arcade-stack" data-arcade-stage>
      <div class="arcade-stack-moving" data-stack-moving style="left:${engine.x}%">📦</div>
      <div class="arcade-stack-base">
        ${engine.stack.map(x => `<span class="arcade-stack-block" style="left:${x}%">📦</span>`).join('')}
        ${engine.stack.length ? '' : `<span class="arcade-stack-block base" style="left:${engine.baseX}%">🟦</span>`}
      </div>
    </div>
    <div class="actions"><button class="primary arcade-big-btn" type="button" data-stack-drop>⬇️ Lascia cadere il collo</button></div>
    <p class="muted" data-game-feedback></p>`;
  const moving = area.querySelector('[data-stack-moving]');
  area.querySelector('[data-stack-drop]').addEventListener('click', () => {
    const res = stackDrop(engine);
    const fb = area.querySelector('[data-game-feedback]');
    if (fb) {
      fb.textContent = res.points >= 3 ? 'Allineamento perfetto! 🎯 +3 punti' : res.points === 2 ? 'Buono! ✅ +2 punti' : res.points === 1 ? 'Sufficiente: +1 punto' : 'Fuori pila! ❌ Una vita in meno.';
      fb.classList.add(res.points > 0 ? 'game-feedback-right' : 'game-feedback-wrong');
    }
    if (res.points === 0 && navigator.vibrate) navigator.vibrate(130);
    stopGameTimer();
    setTimeout(() => { if (novitaGameState.engine === engine) paintArcadeGame(area, def, engine); }, 700);
  });
  arcadeTicker(area, engine, dt => {
    stackTick(engine, dt);
    if (moving) moving.style.left = `${engine.x}%`;
  });
}

// Spunta l'attrezzo: caselle 3×3 dove gli attrezzi spuntano a
// sorpresa per meno di un secondo.
function paintPopGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  area.innerHTML = `
    ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · ⏱ <span data-arcade-seconds>${popSecondsLeft(engine)}</span> s`)}
    ${arcadeTimeBarHtml(engine)}
    <p class="game-prompt">Tocca in fretta gli attrezzi <strong>del mestiere scelto</strong> quando spuntano. Attento ai ⚠️!</p>
    <div class="arcade-grid" data-pop-grid>
      ${Array.from({ length: 9 }, (_, i) => `<button class="arcade-cell" type="button" data-pop-cell="${i}"><span class="arcade-cell-icon" data-pop-icon></span><span class="arcade-cell-label" data-pop-label></span></button>`).join('')}
    </div>`;
  const cells = [...area.querySelectorAll('[data-pop-cell]')];
  cells.forEach(btn => btn.addEventListener('click', () => {
    const res = popTap(engine, Number(btn.dataset.popCell));
    if (res.correct) btn.classList.add('game-answer-right');
    else if (!res.ignored) { btn.classList.add('game-answer-wrong'); if (navigator.vibrate) navigator.vibrate(100); }
  }));
  let lastSignature = '';
  arcadeTicker(area, engine, dt => {
    popTick(engine, dt);
    const signature = engine.current ? `${engine.current.cell}:${engine.current.label}` : 'none';
    if (signature !== lastSignature) {
      lastSignature = signature;
      cells.forEach((btn, i) => {
        const icon = btn.querySelector('[data-pop-icon]');
        const label = btn.querySelector('[data-pop-label]');
        const active = engine.current && engine.current.cell === i;
        if (icon) icon.textContent = active ? arcadeItemEmoji(engine.current) : '';
        if (label) label.textContent = active ? engine.current.label : '';
        btn.classList.toggle('arcade-cell-lit', Boolean(active));
      });
    }
    const chip = area.querySelector('.game-score-chip');
    if (chip) chip.textContent = `Punti: ${engine.score}`;
    const livesEl = area.querySelector('[data-arcade-lives]');
    if (livesEl) livesEl.textContent = arcadeHearts(engine.lives);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = popSecondsLeft(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// Memoria flash: 4 attrezzi mostrati 3 secondi, poi da ritrovare.
function paintFlashGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    if (engine.phase === 'show') {
      area.innerHTML = `
        ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.rounds)} di ${engine.rounds}`)}
        <p class="game-prompt">Memorizza questi 4 attrezzi…</p>
        <div class="arcade-count-board">
          ${engine.shownSet.map(label => `<span class="arcade-count-item">${toolIcon(label)}</span>`).join('')}
        </div>`;
    } else {
      area.innerHTML = `
        ${arcadeHudHtml(def, engine, ` · Manche ${Math.min(engine.index + 1, engine.rounds)} di ${engine.rounds} · Ritrovati: ${engine.picked.length}/4`)}
        <p class="game-prompt">Quali erano i 4 attrezzi? Toccali tutti!</p>
        <div class="arcade-grid">
          ${engine.grid.map(label => `<button class="arcade-cell${engine.picked.includes(label) ? ' matched' : ''}" type="button" data-flash-cell="${escapeHtml(label)}" ${engine.picked.includes(label) ? 'disabled' : ''}><span class="arcade-cell-icon">${toolIcon(label)}</span><span class="arcade-cell-label">${escapeHtml(label)}</span></button>`).join('')}
        </div>
        <p class="muted" data-game-feedback></p>`;
      area.querySelectorAll('[data-flash-cell]').forEach(btn => btn.addEventListener('click', () => {
        const res = flashTap(engine, btn.dataset.flashCell);
        if (!res.correct && navigator.vibrate) navigator.vibrate(80);
        render();
      }));
    }
  };
  render();
  arcadeTicker(area, engine, dt => {
    const wasShow = engine.phase === 'show';
    flashTick(engine, dt);
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (wasShow && engine.phase === 'pick') render();
  });
}

// Coppie attrezzo–uso: carte scoperte da abbinare a coppie.
function paintPairsGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Coppie: ${engine.found} di ${engine.pairsTotal} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000))}</span> s`)}
      ${arcadeTimeBarHtml(engine)}
      <p class="game-prompt">Tocca un attrezzo e poi la carta col suo uso giusto.</p>
      <div class="arcade-pairs">
        ${engine.cards.map(card => `<button class="arcade-pair-card${card.matched ? ' matched' : ''}${engine.selected === card.id ? ' selected' : ''}" type="button" data-pair-card="${escapeHtml(card.id)}" ${card.matched ? 'disabled' : ''}>${card.kind === 'tool' ? `<span class="arcade-cell-icon">${toolIcon(card.label)}</span><span class="arcade-cell-label">${escapeHtml(card.label)}</span>` : `<span class="arcade-pair-use">${escapeHtml(card.label)}</span>`}</button>`).join('')}
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-pair-card]').forEach(btn => btn.addEventListener('click', () => {
      const res = pairsSelect(engine, btn.dataset.pairCard);
      if (res.match === false && navigator.vibrate) navigator.vibrate(80);
      render();
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    pairsTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((engine.durationMs - engine.elapsedMs) / 1000));
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

// È del mestiere? (vai/non vai): un attrezzo alla volta e un solo
// pulsante grande da toccare solo quando è quello giusto.
function paintGoNoGoGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    const item = gngCurrent(engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · <span data-arcade-lives>${arcadeHearts(engine.lives)}</span> · Presi: ${engine.taken}/${engine.total}`)}
      <div class="arcade-sort-item"><span class="arcade-sort-icon">${item ? toolIcon(item.label) : ''}</span><strong>${item ? escapeHtml(item.label) : ''}</strong></div>
      <p class="game-prompt">È un attrezzo del mestiere scelto (${escapeHtml(novitaGameState.trade || '')})? Tocca il pulsante <strong>solo se è lui</strong>: se è un estraneo, lascialo passare!</p>
      <div class="actions"><button class="primary arcade-big-btn" type="button" data-gng-tap>👆 È del mestiere!</button></div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelector('[data-gng-tap]').addEventListener('click', () => {
      const res = gngTap(engine);
      if (!res.correct && navigator.vibrate) navigator.vibrate(110);
      render();
    });
  };
  render();
  arcadeTicker(area, engine, dt => {
    const before = engine.index;
    gngTick(engine, dt);
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (engine.index !== before) render();
  });
}

// Sicurezza lampo: frasi vero/falso con 4 secondi ciascuna.
function paintSafetyDashGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    const item = engine.current();
    if (!item) return finishArcadePaint(area, def, engine);
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Frase ${Math.min(engine.index + 1, engine.count)} di ${engine.count} · Serie: ${engine.streak} · ⏱ <span data-arcade-seconds>${Math.max(0, Math.ceil((4000 - engine.roundElapsedMs) / 1000))}</span> s`)}
      <p class="game-prompt">«${escapeHtml(item.statement)}»</p>
      <div class="game-options">
        <button class="secondary arcade-big-btn" type="button" data-safety-tf="1">✅ Vero</button>
        <button class="secondary arcade-big-btn" type="button" data-safety-tf="0">❌ Falso</button>
      </div>
      <p class="muted" data-game-feedback></p>`;
    area.querySelectorAll('[data-safety-tf]').forEach(btn => btn.addEventListener('click', () => {
      const res = safetyDashAnswer(engine, btn.dataset.safetyTf === '1');
      btn.classList.add(res.correct ? 'game-answer-right' : 'game-answer-wrong');
      setTimeout(render, 450);
    }));
  };
  render();
  arcadeTicker(area, engine, dt => {
    const before = engine.index;
    safetyDashTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = Math.max(0, Math.ceil((4000 - engine.roundElapsedMs) / 1000));
    if (engine.finished) finishArcadePaint(area, def, engine);
    else if (engine.index !== before) render();
  });
}

// Smista in velocità: un attrezzo alla volta, due casse grandi.
function paintSortGame(area, def, engine) {
  if (engine.finished) return finishArcadePaint(area, def, engine);
  const render = () => {
    if (engine.finished) return finishArcadePaint(area, def, engine);
    const current = engine.current;
    area.innerHTML = `
      ${arcadeHudHtml(def, engine, ` · Errori: ${engine.errors}/3 · ⏱ <span data-arcade-seconds>${sortSecondsLeft(engine)}</span> s`)}
      ${arcadeTimeBarHtml(engine)}
      <div class="arcade-sort-item"><span class="arcade-sort-icon">${current ? toolIcon(current.label) : ''}</span><strong>${current ? escapeHtml(current.label) : ''}</strong></div>
      <p class="game-prompt">Questo attrezzo è del mestiere scelto (${escapeHtml(novitaGameState.trade || '')})?</p>
      <div class="arcade-sort-btns">
        <button class="primary arcade-big-btn" type="button" data-sort-yes>✅ Del mestiere</button>
        <button class="secondary arcade-big-btn" type="button" data-sort-no>❌ Non è del mestiere</button>
      </div>
      <p class="muted" data-game-feedback></p>`;
    const answer = claim => {
      const res = sortChoose(engine, claim);
      const fb = area.querySelector('[data-game-feedback]');
      if (fb) {
        fb.textContent = res.correct ? 'Giusto! ✅' : 'Sbagliato! ❌';
        fb.classList.add(res.correct ? 'game-feedback-right' : 'game-feedback-wrong');
      }
      if (!res.correct && navigator.vibrate) navigator.vibrate(100);
      setTimeout(render, 350);
    };
    area.querySelector('[data-sort-yes]').addEventListener('click', () => answer(true));
    area.querySelector('[data-sort-no]').addEventListener('click', () => answer(false));
  };
  render();
  arcadeTicker(area, engine, dt => {
    sortTick(engine, dt);
    const secEl = area.querySelector('[data-arcade-seconds]');
    if (secEl) secEl.textContent = sortSecondsLeft(engine);
    const barEl = area.querySelector('[data-arcade-timebar]');
    if (barEl) barEl.style.width = `${Math.max(0, Math.round(((engine.durationMs - engine.elapsedMs) / engine.durationMs) * 100))}%`;
    if (engine.finished) finishArcadePaint(area, def, engine);
  });
}

async function renderNovitaMese(feature, panel) {
  const rows = await novitaService.workerLeaderboard();
  const people = await novitaPeople();
  const byId = new Map(people.map(p => [p.id, p]));
  panel.innerHTML = rows.length
    ? `<ol class="novita-rank">${rows.map((row, i) => {
        const person = byId.get(row.id);
        const name = row.name || person?.name || 'Lavoratore';
        const occupation = row.occupation || person?.occupation || '';
        return `<li><strong>${i + 1}. ${escapeHtml(name)}</strong>${occupation ? ` · ${escapeHtml(occupation)}` : ''} — <strong>${row.points} punti</strong><br><span class="muted">${row.answers} risposte utili · ${row.reviews} recensioni · ${row.sosHelps} aiuti SOS · ${row.beforeAfter} Prima e Dopo · ${row.challenges} sfide · ${row.games || 0} partite ai giochi</span></li>`;
      }).join('')}</ol>`
    : '<p class="muted">Ancora nessun punto: la classifica nasce dalle risposte utili, dalle recensioni, dagli aiuti SOS e dai lavori pubblicati.</p>';
}

async function renderNovitaBadge(feature, panel) {
  const me = novitaMe();
  const badges = await novitaService.list('badges');
  const mine = badges.find(b => b.userId === me.id);
  const myMedal = mine ? medalTier(mine.years) : null;
  panel.innerHTML = `
    ${mine
      ? `<p>Il tuo badge: <strong>✓ Mestiere verificato (dichiarato)</strong> — ${escapeHtml(mine.occupation)} · ${Number(mine.years) || 0} anni${myMedal ? ` · ${myMedal.label}` : ''}</p>`
      : `<form id="novita-badge-form" class="form">
          <label>Mestiere <input name="occupation" list="occupation-list" maxlength="80" required value="${escapeHtml(me.occupation)}"></label>
          <label>Anni di mestiere <input name="years" type="number" min="0" max="80" required></label>
          <label class="check"><input type="checkbox" name="declared" required> Dichiaro che questo è il mio mestiere vero e che lo faccio da questi anni.</label>
          <p class="error" id="novita-badge-error" role="alert"></p>
          <button class="primary" type="submit">Richiedi il badge</button>
        </form>`}
    <h4>Lavoratori verificati</h4>
    ${badges.length
      ? badges.map(b => `<div class="catalog-item"><strong>✓ ${escapeHtml(b.userName || '')} · ${escapeHtml(b.occupation)}</strong><span>${Number(b.years) || 0} anni${medalTier(b.years) ? ` · ${medalTier(b.years).label}` : ''}</span></div>`).join('')
      : '<p class="muted">Ancora nessun badge: sii il primo.</p>'}`;
  panel.querySelector('#novita-badge-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    const errorEl = panel.querySelector('#novita-badge-error');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const result = await novitaService.add('badges', {
      userId: me.id,
      userName: me.name,
      occupation: String(data.occupation || '').trim(),
      years: Number(data.years)
    });
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    toast('Badge registrato: mestiere verificato (dichiarato).');
    renderNovita();
  });
}

async function renderNovitaRecensioni(feature, panel) {
  const me = novitaMe();
  const people = await novitaPeople();
  const reviews = await novitaService.list('reviews');
  const byTarget = new Map();
  for (const review of reviews) {
    const list = byTarget.get(review.targetProfileId) || [];
    list.push(review);
    byTarget.set(review.targetProfileId, list);
  }
  const summary = [...byTarget.entries()].map(([id, list]) => {
    const person = people.find(p => p.id === id);
    const average = list.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / list.length;
    return {
      id,
      name: list[0].targetName || person?.name || 'Lavoratore',
      occupation: list[0].targetOccupation || person?.occupation || '',
      average,
      count: list.length,
      list
    };
  }).sort((a, b) => b.average - a.average);
  const candidates = people.filter(p => p.id !== me.id);
  panel.innerHTML = `
    <form id="novita-review-form" class="form">
      <label>Lavoratore <select name="target" required>${candidates.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</option>`).join('')}</select></label>
      <label>Stelle <select name="rating"><option value="5">★★★★★ (5)</option><option value="4">★★★★ (4)</option><option value="3">★★★ (3)</option><option value="2">★★ (2)</option><option value="1">★ (1)</option></select></label>
      <label>Recensione <textarea name="text" rows="3" maxlength="400"></textarea></label>
      <p class="error" id="novita-review-error" role="alert"></p>
      <button class="primary" type="submit">Pubblica recensione</button>
    </form>
    ${summary.length
      ? summary.map(s => `<div class="catalog-item"><strong>${escapeHtml(s.name)}</strong><span>${'★'.repeat(Math.round(s.average))} ${s.average.toFixed(1)} · ${s.count} recensioni</span>${s.list.map(r => `<p>«${escapeHtml(r.text || '')}» — ${escapeHtml(r.authorName || 'Cliente')}</p>`).join('')}</div>`).join('')
      : '<p class="muted">Ancora nessuna recensione.</p>'}`;
  panel.querySelector('#novita-review-form')?.addEventListener('submit', async event => {
    event.preventDefault();
    const errorEl = panel.querySelector('#novita-review-error');
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const target = people.find(p => p.id === data.target);
    if (!target) { errorEl.textContent = 'Scegli un lavoratore da recensire.'; return; }
    const result = await novitaService.add('reviews', {
      authorId: me.id,
      authorName: me.name,
      targetProfileId: target.id,
      targetName: target.name,
      targetOccupation: target.occupation || '',
      rating: Number(data.rating),
      text: String(data.text || '').trim()
    });
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    toast('Recensione pubblicata.');
    renderNovita();
  });
}

async function renderNovitaCv(feature, panel) {
  const me = novitaMe();
  const user = accountService.currentUser();
  const [badges, beforeAfter, reviews, questions] = await Promise.all([
    novitaService.list('badges'),
    novitaService.list('beforeAfter'),
    novitaService.list('reviews'),
    novitaService.list('questions')
  ]);
  const myBadge = badges.find(b => b.userId === me.id);
  const myWorks = beforeAfter.filter(item => item.authorId === me.id);
  const myReviews = reviews.filter(r => r.targetProfileId === me.id);
  const myAnswers = questions.reduce((n, q) => n + (q.answers || []).filter(a => a.authorId === me.id).length, 0);
  const average = myReviews.length ? (myReviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / myReviews.length).toFixed(1) : null;
  const medal = myBadge ? medalTier(myBadge.years) : null;
  panel.innerHTML = `<div class="card">
    <h4>${escapeHtml(user?.name || me.name)}</h4>
    <p>${escapeHtml(user?.occupation || '')} · ${escapeHtml(user?.country || '')}</p>
    ${user?.bio ? `<p>${escapeHtml(user.bio)}</p>` : ''}
    <p>${myBadge ? `✓ Mestiere verificato (dichiarato): ${escapeHtml(myBadge.occupation)} · ${Number(myBadge.years) || 0} anni` : 'Badge mestiere: non ancora richiesto (apri «Mestiere verificato»).'}</p>
    ${medal ? `<p>${medal.label}</p>` : ''}
    <p>Lavori Prima e Dopo pubblicati: <strong>${myWorks.length}</strong> · Risposte utili date: <strong>${myAnswers}</strong> · Recensioni ricevute: <strong>${myReviews.length}</strong>${average ? ` (media ${average} ★)` : ''}</p>
    <p class="muted">Le aziende iscritte che cercano il tuo mestiere possono vedere questo CV dalla sezione «Persone» e dai tuoi contenuti.</p>
    <div class="actions"><button class="secondary" type="button" id="novita-cv-share">Condividi il mio CV</button></div>
  </div>`;
  panel.querySelector('#novita-cv-share')?.addEventListener('click', async () => {
    const text = `CV Mani nel Mondo — ${user?.name || me.name}, ${user?.occupation || ''} (${user?.country || ''}). Badge: ${myBadge ? `verificato, ${Number(myBadge.years) || 0} anni` : 'non richiesto'}. Lavori pubblicati: ${myWorks.length}. Recensioni: ${myReviews.length}${average ? `, media ${average} su 5` : ''}.`;
    if (navigator.share) {
      try { await navigator.share({ title: 'CV Mani nel Mondo', text }); } catch { /* condivisione annullata */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text).catch(() => {});
      toast('CV copiato: incollalo dove vuoi.');
    } else {
      toast('Condivisione non disponibile su questo dispositivo.');
    }
  });
}

// Traduttore unico per «Traduzione automatica dei post» (solo testo)
// e «Traduttore di Cantiere» (withVoice: dettatura + lettura a voce).
// Coppia di lingue LIBERA tra le 115 del servizio unico
// (src/translate.js), nei due sensi: pulsante di scambio per
// invertire al volo (la risposta del collega si traduce tornando
// indietro). La dettatura segue la lingua di partenza scelta; la
// lettura a voce usa la voce del dispositivo per la lingua di
// arrivo e, se il dispositivo non ce l'ha, lo dice e resta il testo.
function novitaLangOptions(selected) {
  return TRANSLATION_LANGUAGES.map(entry => `<option value="${entry.code}"${entry.code === selected ? ' selected' : ''}>${escapeHtml(entry.name)}</option>`).join('');
}

function renderNovitaTraduttore(feature, panel, withVoice) {
  let fromLang = 'it';
  let toLang = 'en';
  panel.innerHTML = `
    <form id="novita-translate-form" class="form">
      <label>${t('tr.from')} <select name="from">${novitaLangOptions(fromLang)}</select></label>
      <button class="secondary" type="button" id="novita-swap">${t('tr.swap')}</button>
      <label>${t('tr.to')} <select name="to">${novitaLangOptions(toLang)}</select></label>
      <label>${t('tr.text')} <textarea name="text" rows="3" maxlength="2000" required placeholder="${t('tr.textPh')}"></textarea></label>
      ${withVoice ? `<button class="secondary" type="button" id="novita-mic">${t('tr.dictate')}</button>` : ''}
      <p class="error" id="novita-translate-error" role="alert"></p>
      <button class="primary" type="submit">${t('tr.translate')}</button>
    </form>
    <p class="muted">${t('tr.note', { count: TRANSLATION_LANGUAGES.length })}</p>
    <div id="novita-translate-out"></div>`;
  const form = panel.querySelector('#novita-translate-form');
  const out = panel.querySelector('#novita-translate-out');
  const errorEl = panel.querySelector('#novita-translate-error');
  let lastTranslated = '';
  panel.querySelector('#novita-swap')?.addEventListener('click', () => {
    const swap = fromLang; fromLang = toLang; toLang = swap;
    form.elements.from.value = fromLang;
    form.elements.to.value = toLang;
    if (lastTranslated) form.elements.text.value = lastTranslated;
    out.innerHTML = '';
    errorEl.textContent = '';
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    fromLang = form.elements.from.value;
    toLang = form.elements.to.value;
    const text = String(form.elements.text.value || '');
    errorEl.textContent = '';
    out.innerHTML = `<p class="muted">${t('tr.working')}</p>`;
    try {
      const translated = await translateBetweenLanguages(text, { from: fromLang, to: toLang });
      lastTranslated = translated;
      const fromEntry = translationLanguage(fromLang);
      const toEntry = translationLanguage(toLang);
      out.innerHTML = `<div class="card"><p class="muted">${escapeHtml(fromEntry?.name || fromLang)} → ${escapeHtml(toEntry?.name || toLang)}</p><p>${escapeHtml(translated)}</p>${withVoice ? `<button class="secondary" type="button" id="novita-speak">${t('tr.speak')}</button><p class="muted" id="novita-voice-note"></p>` : ''}</div>`;
      if (withVoice) {
        out.querySelector('#novita-speak')?.addEventListener('click', () => {
          const spoken = speakText(translated, toLang);
          const note = out.querySelector('#novita-voice-note');
          if (!spoken && note) note.textContent = t('tr.voiceMissing', { lang: toEntry?.name || toLang });
        });
      }
    } catch (error) {
      out.innerHTML = '';
      errorEl.textContent = error.message;
    }
  });
  if (withVoice) {
    panel.querySelector('#novita-mic')?.addEventListener('click', () => {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Recognition) { toast('Dettatura non supportata su questo dispositivo: scrivi il testo.'); return; }
      const recognition = new Recognition();
      recognition.lang = speechTagFor(form.elements.from.value);
      recognition.onresult = event => { form.elements.text.value = event.results[0][0].transcript; };
      recognition.onerror = () => toast('Dettatura non riuscita: scrivi il testo.');
      try { recognition.start(); } catch { toast('Dettatura non riuscita: scrivi il testo.'); }
    });
  }
}

async function renderNovitaFoto(feature, panel) {
  const me = novitaMe();
  const stories = (await storyService.listActiveStories()).filter(s => s.mediaType === 'foto');
  const counts = await novitaService.photoVoteCounts();
  const sorted = [...stories].sort((a, b) => (counts.get(b.id) || 0) - (counts.get(a.id) || 0));
  const winner = sorted.length && (counts.get(sorted[0].id) || 0) > 0 ? sorted[0] : null;
  panel.innerHTML = `
    ${winner ? `<p>🏆 In testa oggi: <strong>${escapeHtml(winner.ownerName)}</strong> con ${counts.get(winner.id)} voti.</p>` : ''}
    ${sorted.length
      ? sorted.map(s => {
          const url = storyService.storyUrl(s);
          return `<div class="catalog-item"><strong>${escapeHtml(s.ownerName)}</strong><span>${escapeHtml(s.caption || '')} · ${counts.get(s.id) || 0} voti</span>${url ? `<img class="foto-turno-img" src="${escapeHtml(url)}" alt="Foto del turno di ${escapeHtml(s.ownerName)}">` : ''}<div class="actions"><button class="secondary" type="button" data-foto-vote="${escapeHtml(s.id)}">Vota questa foto</button></div></div>`;
        }).join('')
      : '<p class="muted">Oggi nessuna foto del turno: pubblica una storia foto dalla sezione «Pubblica» e falla votare qui.</p>'}`;
  panel.querySelectorAll('[data-foto-vote]').forEach(btn => btn.addEventListener('click', async () => {
    const result = await novitaService.votePhoto(btn.dataset.fotoVote, me.id);
    toast(result.alreadyVoted ? 'Hai già votato questa foto.' : 'Voto registrato!');
    renderNovita();
  }));
}

async function renderNovitaMuro(feature, panel) {
  const badges = await novitaService.list('badges');
  const rows = badges
    .map(b => ({ ...b, medal: medalTier(b.years) }))
    .filter(b => b.medal)
    .sort((a, b) => (Number(b.years) || 0) - (Number(a.years) || 0));
  panel.innerHTML = rows.length
    ? rows.map(b => `<div class="catalog-item"><strong>${b.medal.label}</strong><span>${escapeHtml(b.userName || '')} · ${escapeHtml(b.occupation)} · ${Number(b.years) || 0} anni di mestiere</span></div>`).join('')
    : '<p class="muted">Il muro è vuoto: le medaglie arrivano con i badge «Mestiere verificato» dai 10 anni di mestiere in su.</p>';
}

async function renderNovitaPassaparola(feature, panel) {
  const me = novitaMe();
  const people = await novitaPeople();
  const others = people.filter(p => p.id !== me.id);
  panel.innerHTML = others.length
    ? others.map(p => `<div class="catalog-item"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}</span><div class="actions"><button class="secondary" type="button" data-passaparola="${escapeHtml(p.id)}">Segnala a un amico</button></div></div>`).join('')
    : '<p class="muted">Ancora nessun lavoratore da segnalare.</p>';
  panel.querySelectorAll('[data-passaparola]').forEach(btn => btn.addEventListener('click', async () => {
    const person = people.find(p => p.id === btn.dataset.passaparola);
    if (!person) return;
    await novitaService.add('referrals', {
      fromId: me.id,
      fromName: me.name,
      workerId: person.id,
      workerName: person.name,
      workerOccupation: person.occupation || ''
    });
    const text = `Ti segnalo ${person.name}, ${person.occupation}${person.city ? ` a ${person.city}` : ''}: lo trovi su Mani nel Mondo, il social completo per tutti, con i mestieri in più.`;
    if (navigator.share) {
      try { await navigator.share({ title: 'Mani nel Mondo', text }); } catch { /* condivisione annullata */ }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(text).catch(() => {});
      toast('Testo copiato: incollalo all’amico.');
    } else {
      toast('Condivisione non disponibile su questo dispositivo.');
    }
  }));
}

function renderNovitaPausa(feature, panel) {
  panel.innerHTML = `
    <div class="card">
      <p id="novita-joke">${escapeHtml(TRADE_JOKES[pausaJokeIndex % TRADE_JOKES.length])}</p>
      <div class="actions"><button class="secondary" type="button" id="novita-joke-next">Un’altra battuta</button></div>
    </div>
    <div class="card">
      <h4>Due minuti di respiro</h4>
      <p class="muted">Inspira per 4 secondi, trattieni per 4, espira per 4. Ripeti finché il timer finisce.</p>
      <p id="novita-breath" class="novita-breath">2:00</p>
      <div class="actions">
        <button class="primary" type="button" id="novita-breath-start">Inizia la pausa</button>
        <button class="secondary" type="button" id="novita-breath-stop">Ferma</button>
      </div>
    </div>`;
  panel.querySelector('#novita-joke-next').addEventListener('click', () => {
    pausaJokeIndex += 1;
    renderNovita();
  });
  const breathEl = panel.querySelector('#novita-breath');
  panel.querySelector('#novita-breath-start').addEventListener('click', () => {
    if (pausaTimer) clearInterval(pausaTimer);
    let seconds = 120;
    breathEl.textContent = '2:00';
    pausaTimer = setInterval(() => {
      seconds -= 1;
      if (seconds < 0) seconds = 0;
      breathEl.textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
      if (seconds <= 0) {
        clearInterval(pausaTimer);
        pausaTimer = null;
        toast('Pausa finita: buon lavoro!');
      }
    }, 1000);
  });
  panel.querySelector('#novita-breath-stop').addEventListener('click', () => {
    if (pausaTimer) { clearInterval(pausaTimer); pausaTimer = null; }
    breathEl.textContent = '2:00';
  });
}

function renderNovitaMeteo(feature, panel) {
  panel.innerHTML = `
    <form id="novita-meteo-form" class="form">
      <label>Città o zona di lavoro <input name="city" required placeholder="Esempio: Siracusa"></label>
      <p class="error" id="novita-meteo-error" role="alert"></p>
      <button class="primary" type="submit">Controlla il meteo</button>
    </form>
    <div id="novita-meteo-out"></div>`;
  panel.querySelector('#novita-meteo-form').addEventListener('submit', async event => {
    event.preventDefault();
    const city = String(new FormData(event.currentTarget).get('city') || '');
    const out = panel.querySelector('#novita-meteo-out');
    const errorEl = panel.querySelector('#novita-meteo-error');
    errorEl.textContent = '';
    out.innerHTML = '<p class="muted">Controllo il meteo…</p>';
    try {
      const result = await fetchWeather(city);
      out.innerHTML = `<h4>${escapeHtml(result.place.name)}${result.place.country ? `, ${escapeHtml(result.place.country)}` : ''}</h4>` + result.days.map(day => `
        <div class="catalog-item"><strong>${escapeHtml(day.date)}</strong><span>Min ${day.temperature_2m_min} °C · Max ${day.temperature_2m_max} °C · Pioggia ${day.precipitation_sum} mm · Vento max ${day.wind_speed_10m_max} km/h</span>
        ${day.alerts.length ? day.alerts.map(a => `<p>⚠️ ${escapeHtml(a)}</p>`).join('') : '<p>Nessuna allerta: giornata tranquilla per lavorare fuori.</p>'}</div>`).join('');
    } catch (error) {
      out.innerHTML = '';
      errorEl.textContent = error.message;
    }
  });
}

function fillDatalists() {
  $('#occupation-list').innerHTML = OCCUPATIONS.map(o => `<option value="${escapeHtml(o.name)}">${escapeHtml(o.category)}</option>`).join('');
  $('#country-list').innerHTML = COUNTRIES.map(c => `<option value="${escapeHtml(c.name)}">${escapeHtml(c.code)}</option>`).join('');
  $('#safety-rules').innerHTML = SAFETY_RULES.map(rule => `<li>${escapeHtml(rule)}</li>`).join('');
}

document.querySelector('#backend-retry')?.addEventListener('click', () => { bootBackend(); });

document.querySelectorAll('.bottom-nav button').forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.view === currentView && !$('#report-dialog').open) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  navigateTo({ view: btn.dataset.view, catalogMode, modal: null });
}));
document.querySelectorAll('[data-catalog]').forEach(btn => btn.addEventListener('click', () => {
  if (btn.dataset.catalog === catalogMode) return;
  navigateTo({ view: 'people', catalogMode: btn.dataset.catalog, modal: null });
}));
$('#back-button').addEventListener('click', () => { goBackInternal(); });
$('#report-cancel').addEventListener('click', () => { goBackInternal(); });
$('#report-dialog').addEventListener('cancel', event => {
  event.preventDefault();
  goBackInternal();
});
$('#report-dialog').addEventListener('click', event => {
  if (event.target === event.currentTarget) goBackInternal();
});
$('#feed-search').addEventListener('input', renderFeed);
$('#people-search').addEventListener('input', renderCatalog);

$('#video-input').addEventListener('change', event => {
  const file = event.target.files?.[0];
  selectedVideoFile = file || null;
  const preview = $('#video-preview');
  if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl);
  videoObjectUrl = null;
  preview.removeAttribute('src'); preview.load();
  if (!file) { preview.hidden = true; return; }
  if (!file.type.startsWith('video/')) {
    event.target.value = ''; preview.hidden = true;
    toast('Scegli un file video valido.'); return;
  }
  if (file.size > 200 * 1024 * 1024) {
    event.target.value = ''; preview.hidden = true;
    toast('Video troppo grande per l’anteprima locale: massimo 200 MB.'); return;
  }
  videoObjectUrl = URL.createObjectURL(file);
  preview.src = videoObjectUrl;
  preview.hidden = false;
  syncPreviewMusic();
  toast('Video in anteprima locale: non è stato caricato online.');
});

// ---------------------------------------------------------------
// MUSICA NEL MONTAGGIO/CREAZIONE (release 1.3.2): il selettore
// «Aggiungi musica» sta nel modulo del momento, accanto alla
// scelta del video. L'anteprima fa sentire il video CON la musica
// scelta; alla pubblicazione la scheda video salva musicTrackId e
// musicTitle e il player del feed riproduce video + musica.
// ---------------------------------------------------------------
let previewMusicHandle = null;
function syncPreviewMusic() {
  const select = $('#music-select');
  const preview = $('#video-preview');
  const audio = $('#music-preview');
  if (!select || !preview || !audio) return;
  if (previewMusicHandle) { previewMusicHandle.detach(); previewMusicHandle = null; }
  const trackId = select.value || '';
  if (trackId && !preview.hidden) previewMusicHandle = attachMusicToVideo(preview, audio, trackId);
}
{
  const select = $('#music-select');
  if (select) {
    for (const track of MUSIC_TRACKS) {
      const option = document.createElement('option');
      option.value = track.id;
      option.textContent = `🎵 ${track.title} — ${track.mood}`;
      select.appendChild(option);
    }
    select.addEventListener('change', syncPreviewMusic);
  }
  const credits = $('#music-credits');
  if (credits) credits.textContent = `Brani liberi da diritti (CC BY 4.0): ${musicCredits().join(' ')}`;
}

$('#moment-form').addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const occupation = String(data.otherOccupation || data.occupation || '').trim();
  const country = COUNTRIES.find(c => normalize(c.name) === normalize(data.country));
  const input = {...data, occupation, country: country?.name || data.country, countryCode: country?.code || '', rulesAccepted: data.rulesAccepted === 'on'};
  const errors = validateMoment(input);
  $('#form-error').textContent = errors.join(' ');
  if (errors.length) return;
  const moment = createMoment(input);
  if (selectedVideoFile && videoObjectUrl) {
    const registered = await mediaService.registerVideo(
      { title: input.title, ownerId: currentAccountId(), ownerName: input.name, occupation, country: input.country, hashtags: moment.hashtags, musicTrackId: String(data.musicTrackId || '') },
      { type: selectedVideoFile.type, size: selectedVideoFile.size }
    );
    if (registered.ok) {
      await mediaService.attachLocalBlob(registered.item.id, videoObjectUrl);
      moment.videoId = registered.item.id;
      videoObjectUrl = null; // l'URL passa al player del feed: non revocarlo
    }
  }
  selectedVideoFile = null;
  if (previewMusicHandle) { previewMusicHandle.detach(); previewMusicHandle = null; }
  state.moments = [moment, ...state.moments];
  saveState(); event.currentTarget.reset(); $('#video-preview').hidden = true; if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl); videoObjectUrl = null; renderAll();
  navigateTo({ view: 'feed', catalogMode, modal: null });
  toast('Momento salvato localmente. Non è ancora pubblicato online.');
});

$('#profile-form').addEventListener('submit', event => {
  event.preventDefault();
  state.profile = Object.fromEntries(new FormData(event.currentTarget));
  saveState(); toast('Scheda salvata localmente.');
});
$('#unblock-all').addEventListener('click', () => { state.blockedIds = []; saveState(); renderAll(); toast('Profili demo sbloccati.'); });
$('#delete-local').addEventListener('click', async () => {
  if (!confirm('Cancellare tutti i dati locali di Mani nel Mondo su questo dispositivo?')) return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(ACCOUNT_STORAGE_KEY);
  // Cancella solo l'archivio LOCALE di questo dispositivo: i dati del
  // backend cloud non si toccano da questo pulsante.
  await localDataStore.clearAll();
  state = sanitizeState(defaultState);
  $('#moment-form').reset(); $('#profile-form').reset(); $('#feed-search').value = ''; $('#people-search').value = '';
  const preview = $('#video-preview'); preview.hidden = true; preview.removeAttribute('src'); preview.load();
  if (videoObjectUrl) URL.revokeObjectURL(videoObjectUrl); videoObjectUrl = null;
  renderAll(); toast('Dati locali cancellati.');
});
$('#report-submit').addEventListener('click', event => {
  event.preventDefault();
  state = reportContent(state, reportTarget, $('#report-reason').value);
  saveState(); renderProfile(); goBackInternal();
  toast('Segnalazione salvata localmente. Nel lancio reale dovrà arrivare alla moderazione.');
});

// Occhio mostra/nascondi password (accesso e registrazione): il pulsante
// è type="button", quindi non invia mai il modulo; tocca solo il type
// del campo password nel suo contenitore .pw-field.
document.querySelectorAll('[data-pw-toggle]').forEach(button => {
  button.addEventListener('click', () => {
    const input = button.closest('.pw-field')?.querySelector('input');
    togglePasswordVisibility(input, button);
    input?.focus();
  });
});

$('#go-register')?.addEventListener('click', () => navigateTo({ view: 'register', catalogMode, modal: null }));
$('#go-login')?.addEventListener('click', () => navigateTo({ view: 'login', catalogMode, modal: null }));

$('#login-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const label = button ? button.textContent : '';
  // Stato di attesa visibile e pulsante bloccato durante l'accesso:
  // mai più un tocco che «non dice niente» (blocco del 2026-12-28).
  if (button) { button.disabled = true; button.textContent = 'Accesso in corso…'; }
  $('#login-error').textContent = '';
  try {
    const data = Object.fromEntries(new FormData(form));
    const result = await accountService.login(data);
    $('#login-error').textContent = result.errors.join(' ');
    if (!result.ok) return;
    form.reset();
    state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
    saveState(); renderAll();
    navigateTo({ view: 'profile', catalogMode, modal: null });
    toast(`Bentornato, ${result.user.name}!`);
  } catch (error) {
    // Qualsiasi guasto imprevisto diventa un esito visibile, con il
    // dettaglio tecnico: la schermata non resta mai muta.
    $('#login-error').textContent = `Accesso non riuscito: riprova. Dettaglio tecnico: ${error?.message || error}`;
  } finally {
    if (button) { button.disabled = false; button.textContent = label; }
  }
});

$('#register-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button[type="submit"]');
  const label = button ? button.textContent : '';
  if (button) { button.disabled = true; button.textContent = 'Registrazione in corso…'; }
  $('#register-error').textContent = '';
  try {
    const data = Object.fromEntries(new FormData(form));
    const country = COUNTRIES.find(c => normalize(c.name) === normalize(data.country));
    const result = await accountService.register({ ...data, country: country?.name || data.country });
    $('#register-error').textContent = result.errors.join(' ');
    if (!result.ok) return;
    form.reset();
    state.profile = { ...state.profile, name: result.user.name, occupation: result.user.occupation, country: result.user.country };
    // Prima apertura dopo la registrazione: benvenuto guidato con
    // le 3 cose principali da provare (renderAll lo mostra).
    try { localStorage.setItem(WELCOME_KEY, '1'); } catch { /* archivio non disponibile */ }
    saveState(); renderAll();
    navigateTo({ view: 'profile', catalogMode, modal: null });
    toast(`Account creato: benvenuto, ${result.user.name}!`);
  } catch (error) {
    $('#register-error').textContent = `Registrazione non riuscita: riprova. Dettaglio tecnico: ${error?.message || error}`;
  } finally {
    if (button) { button.disabled = false; button.textContent = label; }
  }
});

$('#live-form').addEventListener('submit', async event => {
  event.preventDefault();
  // Il modulo si cattura SUBITO: dopo un await, event.currentTarget
  // può essere nullo (succede su alcuni browser del telefono) e il
  // reset() lanciava un'eccezione a diretta già creata — la
  // schermata restava ferma e muta, senza renderLive né messaggi.
  // Ora ogni esito è visibile: errore nel riquadro del modulo,
  // avviso specifico se il video non parte, conferma se è in onda.
  const form = event.currentTarget;
  const errorEl = $('#live-error');
  errorEl.textContent = '';
  try {
    const data = Object.fromEntries(new FormData(form));
    const result = await liveService.startLive({
      title: data.title,
      hostId: currentAccountId(),
      hostName: currentDisplayName(),
      occupation: currentOccupation(),
      country: currentCountry(),
      // Diretta di vendita Mani nel Mondo Shop: solo se il
      // commerciante attivo ha spuntato l'opzione nel modulo.
      isSaleLive: data.saleLive === 'on' && isSellerProfile(accountService.currentUser() || {})
    });
    if (!result.ok) { errorEl.textContent = result.errors.join(' '); return; }
    form.reset();
    renderLive();
    if (result.streamMode === 'agora') {
      toast('Diretta avviata: sei in onda.');
    } else if (result.streamFallback) {
      errorEl.textContent = liveFallbackMessage(result.streamFallback);
      toast('Diretta creata, ma il video non è partito: leggi l’avviso nel modulo.');
    } else {
      toast(result.notificationsSent
        ? `Diretta avviata: notifica inviata a ${result.notificationsSent} seguaci.`
        : 'Diretta avviata.');
    }
  } catch (error) {
    errorEl.textContent = `La diretta non è partita: riprova. Dettaglio tecnico: ${error?.message || error}`;
  }
});

$('#story-file').addEventListener('change', event => {
  const file = event.target.files?.[0] || null;
  selectedStoryFile = file;
  selectedStoryDuration = null;
  const img = $('#story-preview-img');
  const vid = $('#story-preview-video');
  img.hidden = true; vid.hidden = true;
  if (storyObjectUrls.has('pending')) URL.revokeObjectURL(storyObjectUrls.get('pending'));
  storyObjectUrls.delete('pending');
  if (!file) return;
  const url = URL.createObjectURL(file);
  storyObjectUrls.set('pending', url);
  if (file.type.startsWith('image/')) { img.src = url; img.hidden = false; }
  else if (file.type.startsWith('video/')) {
    vid.src = url; vid.hidden = false;
    vid.onloadedmetadata = () => { selectedStoryDuration = vid.duration; };
  }
});

$('#story-form').addEventListener('submit', async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.currentTarget));
  if (!selectedStoryFile) { $('#story-error').textContent = 'Scegli prima una foto o un video breve.'; return; }
  const mediaType = selectedStoryFile.type.startsWith('image/') ? 'foto' : 'video';
  const result = await storyService.createStory(
    { ownerId: currentAccountId(), ownerName: currentDisplayName(), occupation: currentOccupation(), country: currentCountry(), mediaType, caption: data.caption },
    { type: selectedStoryFile.type, size: selectedStoryFile.size, durationSec: selectedStoryDuration ?? undefined }
  );
  $('#story-error').textContent = result.errors.join(' ');
  if (!result.ok) return;
  const url = storyObjectUrls.get('pending');
  if (url) { await storyService.attachLocalBlob(result.item.id, url); storyObjectUrls.delete('pending'); }
  selectedStoryFile = null; selectedStoryDuration = null;
  event.currentTarget.reset();
  $('#story-preview-img').hidden = true; $('#story-preview-video').hidden = true;
  renderAll();
  navigateTo({ view: 'feed', catalogMode, modal: null });
  toast('Storia pubblicata: sparirà tra 24 ore.');
});

$('#ui-lang-select')?.addEventListener('change', event => {
  uiLang = event.currentTarget.value;
  try { localStorage.setItem(UI_STORAGE_KEY, uiLang); } catch { /* scelta non salvata: vale per questa sessione */ }
  applyUiLanguage();
  renderAll();
});
applyUiLanguage();
fillDatalists();
history.replaceState({ maniNavigation: true, depth: 0, entry: currentNavigationEntry() }, '', '#feed');
renderAll();
applyNavigationEntry(currentNavigationEntry());
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  // Aggiornamenti dell'app: senza controlli attivi, una pagina già
  // aperta (o un telefono che riapre l'app dalla stessa scheda)
  // restava sulla versione vecchia a tempo indeterminato — Ivan il
  // 2026-12-28 vedeva ancora la 1.2.5 con la 1.3.0 già pubblicata.
  // Ora: controllo aggiornamenti all'avvio, ogni 30 minuti e ogni
  // volta che l'app torna in primo piano; quando una versione
  // nuova prende il controllo, la pagina si ricarica UNA volta
  // sola (segno in sessione, niente giri a vuoto) e mostra la
  // versione nuova senza che l'utente debba fare niente.
  const swHadController = !!navigator.serviceWorker.controller;
  let swReloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!swHadController || swReloading) return;
    try {
      if (sessionStorage.getItem('mani-sw-reloaded') === '1') return;
      sessionStorage.setItem('mani-sw-reloaded', '1');
    } catch { /* archiviazione non disponibile: si ricarica comunque una volta */ }
    swReloading = true;
    location.reload();
  });
  navigator.serviceWorker.register('sw.js').then(registration => {
    const checkUpdate = () => { registration.update().catch(() => {}); };
    checkUpdate();
    setInterval(checkUpdate, 30 * 60 * 1000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') checkUpdate();
    });
  }).catch(() => {});
}

})();
