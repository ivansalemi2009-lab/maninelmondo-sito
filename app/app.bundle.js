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

;
const normalize = value => String(value ?? '')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

function searchItems(items, query, fields) {
  const q = normalize(query);
  if (!q) return [...items];
  return items.filter(item => fields.some(field => normalize(item[field]).includes(q)));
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
  'questions', 'groups', 'shiftSwaps', 'sosRequests', 'priceItems', 'colleagueSearches', 'mentorOffers', 'nightPosts', 'challenges', 'radioPosts', 'lessons', 'familyStories', 'fairEvents', 'beforeAfter', 'tricks', 'badges', 'referrals', 'photoVotes'];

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

const DATA_VALIDATORS = { jobPosts: validateJobPost, marketItems: validateMarketItem, reviews: validateReview, messages: validateMessage, follows: validateFollow, notifications: validateNotification, stories: validateStory,
  questions: validateQuestion, groups: validateGroup, shiftSwaps: validateShiftSwap, sosRequests: validateSosRequest, priceItems: validatePriceItem, colleagueSearches: validateColleagueSearch, mentorOffers: validateMentorOffer, nightPosts: validateNightPost, challenges: validateChallenge, radioPosts: validateRadioPost, lessons: validateLesson, familyStories: validateFamilyStory, fairEvents: validateFairEvent, beforeAfter: validateBeforeAfter, tricks: validateTrick, badges: validateBadge, referrals: validateReferral, photoVotes: validatePhotoVote };

function sanitizeDataStore(value) {
  const source = value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  const clean = {};
  for (const name of DATA_COLLECTIONS) {
    const items = Array.isArray(source[name]) ? source[name] : [];
    clean[name] = items.filter(item => item && typeof item === 'object' && !Array.isArray(item) && typeof item.id === 'string' && item.id);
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
  const checkCollection = name => { if (!DATA_COLLECTIONS.includes(name)) throw new Error(`Collezione sconosciuta: ${name}`); };

  return {
    collections: [...DATA_COLLECTIONS],

    insert(collection, record) {
      checkCollection(collection);
      const validator = DATA_VALIDATORS[collection];
      const errors = validator ? validator(record) : [];
      if (errors.length) return { ok: false, errors };
      const data = load();
      const now = new Date().toISOString();
      const item = { ...(record || {}), id: (record && typeof record.id === 'string' && record.id) || dataId(collection), createdAt: (record && record.createdAt) || now, updatedAt: now };
      data[collection].unshift(item);
      save(data);
      return { ok: true, errors: [], item };
    },

    getById(collection, id) {
      checkCollection(collection);
      return load()[collection].find(item => item.id === id) || null;
    },

    list(collection) {
      checkCollection(collection);
      return [...load()[collection]];
    },

    query(collection, predicate) {
      checkCollection(collection);
      const items = load()[collection];
      return typeof predicate === 'function' ? items.filter(predicate) : [...items];
    },

    update(collection, id, patch) {
      checkCollection(collection);
      const data = load();
      const index = data[collection].findIndex(item => item.id === id);
      if (index < 0) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = { ...data[collection][index], ...(patch || {}), id, updatedAt: new Date().toISOString() };
      const validator = DATA_VALIDATORS[collection];
      const errors = validator ? validator(next) : [];
      if (errors.length) return { ok: false, errors };
      data[collection][index] = next;
      save(data);
      return { ok: true, errors: [], item: next };
    },

    remove(collection, id) {
      checkCollection(collection);
      const data = load();
      const before = data[collection].length;
      data[collection] = data[collection].filter(item => item.id !== id);
      if (data[collection].length === before) return { ok: false, errors: ['Elemento non trovato.'] };
      save(data);
      return { ok: true, errors: [] };
    },

    count(collection) {
      checkCollection(collection);
      return load()[collection].length;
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

function validateProfileUpdate(input) {
  const data = input && typeof input === 'object' ? input : {};
  const errors = [];
  if (data.name !== undefined && !String(data.name).trim()) errors.push('Il nome non può essere vuoto.');
  if (String(data.name ?? '').length > ACCOUNT_LIMITS.name) errors.push(`Nome troppo lungo: massimo ${ACCOUNT_LIMITS.name} caratteri.`);
  if (String(data.occupation ?? '').length > ACCOUNT_LIMITS.occupation) errors.push(`Mestiere troppo lungo: massimo ${ACCOUNT_LIMITS.occupation} caratteri.`);
  if (String(data.country ?? '').length > ACCOUNT_LIMITS.country) errors.push(`Paese troppo lungo: massimo ${ACCOUNT_LIMITS.country} caratteri.`);
  if (String(data.bio ?? '').length > ACCOUNT_LIMITS.bio) errors.push(`Presentazione troppo lunga: massimo ${ACCOUNT_LIMITS.bio} caratteri.`);
  return errors;
}

function accountCleanUser(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const strings = {};
  for (const key of ['id', 'email', 'name', 'occupation', 'country', 'bio', 'salt', 'passwordHash', 'createdAt', 'updatedAt']) {
    if (typeof raw[key] === 'string') strings[key] = raw[key];
  }
  if (!strings.id || !strings.email || !strings.passwordHash || !strings.salt) return null;
  return { bio: '', occupation: '', country: '', ...strings };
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
      for (const key of ['name', 'occupation', 'country', 'bio']) {
        if (patch[key] !== undefined) user[key] = String(patch[key]).trim();
      }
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
      const errors = [...validateVideoRecord(input), ...validateVideoFile(fileMeta || {})];
      if (errors.length) return { ok: false, errors };
      const record = {
        title: String(input.title).trim(),
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName || ''),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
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
          try { user.videoTrack.play(joinOptions.remoteElement); } catch { /* anteprima non disponibile */ }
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
        joined.localAudioTrack = await sdk.createMicrophoneAudioTrack();
        joined.localVideoTrack = await sdk.createCameraVideoTrack();
        if (joinOptions.localElement && joined.localVideoTrack) {
          try { joined.localVideoTrack.play(joinOptions.localElement); } catch { /* anteprima non disponibile */ }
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

function createLiveService(dataStore, streamingProvider = createLocalStreamingProvider()) {
  if (!dataStore) throw new Error('createLiveService richiede l’archivio dati unico (Blocco 4).');
  const provider = streamingProvider || createLocalStreamingProvider();

  return {
    providerName: provider.name,

    async startLive(input) {
      const errors = validateLive(input);
      if (errors.length) return { ok: false, errors };
      const inserted = dataStore.insert('lives', {
        title: String(input.title).trim(),
        hostId: String(input.hostId || 'locale'),
        hostName: String(input.hostName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        state: 'programmata',
        streamId: null,
        playbackUrl: null,
        streamMode: provider.name,
        startedAt: null,
        endedAt: null
      });
      if (!inserted.ok) return inserted;
      const stream = await provider.start(inserted.item);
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
      }
      return { ok: true, errors: [], item: live, notificationsSent: followers.length };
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
    return { app, auth: sdk.auth(), db: sdk.firestore() };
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
      for (const key of ['name', 'occupation', 'country', 'bio']) {
        if (patch[key] !== undefined) clean[key] = String(patch[key]).trim();
      }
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
  photoVotes: validatePhotoVote
};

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
  const checkCollection = name => { if (!DATA_COLLECTIONS.includes(name)) throw new Error(`Collezione sconosciuta: ${name}`); };
  const coll = name => db.collection(name);
  const docToItem = doc => ({ ...(typeof doc.data === 'function' ? doc.data() : {}), id: doc.id });

  const listInternal = async collection => {
    checkCollection(collection);
    const snap = await coll(collection).get();
    const items = [];
    if (snap && typeof snap.forEach === 'function') snap.forEach(doc => items.push(docToItem(doc)));
    // Stesso ordine dell'adapter locale: dai più recenti ai più vecchi.
    return items.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
  };

  return {
    collections: [...DATA_COLLECTIONS],

    async insert(collection, record) {
      checkCollection(collection);
      const validator = FIRESTORE_VALIDATORS[collection];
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

    async query(collection, predicate) {
      const items = await listInternal(collection);
      return typeof predicate === 'function' ? items.filter(predicate) : items;
    },

    async update(collection, id, patch) {
      checkCollection(collection);
      const snap = await coll(collection).doc(id).get();
      if (!snap || !snap.exists) return { ok: false, errors: ['Elemento non trovato.'] };
      const next = { ...docToItem(snap), ...(patch || {}), id, updatedAt: new Date().toISOString() };
      const validator = FIRESTORE_VALIDATORS[collection];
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
      const errors = [...validateVideoRecord(input), ...validateVideoFile(fileMeta || {})];
      if (errors.length) return { ok: false, errors };
      const record = {
        title: String(input.title).trim(),
        ownerId: String(input.ownerId || 'locale'),
        ownerName: String(input.ownerName || ''),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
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

function createCloudLiveService(store, streamingProvider = createLocalStreamingProvider()) {
  if (!store) throw new Error('createCloudLiveService richiede l’archivio dati cloud (Firestore).');
  const provider = streamingProvider || createLocalStreamingProvider();

  return {
    providerName: provider.name,

    async startLive(input) {
      const errors = validateLive(input);
      if (errors.length) return { ok: false, errors };
      const inserted = await store.insert('lives', {
        title: String(input.title).trim(),
        hostId: String(input.hostId || 'locale'),
        hostName: String(input.hostName).trim(),
        occupation: String(input.occupation || ''),
        country: String(input.country || ''),
        state: 'programmata',
        streamId: null,
        playbackUrl: null,
        streamMode: provider.name,
        startedAt: null,
        endedAt: null
      });
      if (!inserted.ok) return inserted;
      const stream = await provider.start(inserted.item);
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
      }
      return { ok: true, errors: [], item: live, notificationsSent: followers.length };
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
        liveService: createCloudLiveService(cloudStore, createAgoraStreamingProvider())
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

// Classifica «Lavoratore del mese»: punti per l'aiuto dato agli altri.
// Risposta utile a una domanda: 5 punti. Recensione ricevuta: i punti
// sono le stelle (media qualità). Aiuto a un SOS: 6 punti. Prima e
// Dopo pubblicato: 3 punti. Partecipazione a una sfida: 2 punti.
function computeWorkerLeaderboard(data = {}) {
  const points = new Map();
  const add = (id, name, occupation, value) => {
    if (!id) return;
    const row = points.get(id) || { id, name: name || '', occupation: occupation || '', points: 0, answers: 0, reviews: 0, sosHelps: 0, beforeAfter: 0, challenges: 0 };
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

function createNovitaService(store) {
  if (!store) throw new Error('createNovitaService richiede l’archivio dati unico.');
  const asArray = value => (Array.isArray(value) ? value : []);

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
      const [questions, reviews, sosRequests, beforeAfter, challenges] = await Promise.all([
        store.list('questions'), store.list('reviews'), store.list('sosRequests'), store.list('beforeAfter'), store.list('challenges')
      ]);
      return computeWorkerLeaderboard({ questions, reviews, sosRequests, beforeAfter, challenges });
    },

    async nationLeaderboard() {
      return computeNationLeaderboard(await store.list('challenges'));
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
let liveService = createLiveService(localDataStore, createAgoraStreamingProvider());
let novitaService = createNovitaService(localDataStore);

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
  try { backend = await createBackendServices({ config: FIREBASE_CONFIG, probe: true }); }
  catch { backend = null; }
  cloudBackend = backend;
  if (backend && backend.mode === 'firebase') {
    backendMode = 'firebase';
    accountService = backend.accountService;
    mediaService = backend.mediaService;
    storyService = backend.storyService;
    liveService = backend.liveService;
    novitaService = createNovitaService(backend.dataStore);
    // Ripristino sessione: quando Firebase segnala il login (anche
    // quello recuperato al riavvio dell'app), la schermata si
    // aggiorna da sola invece di restare ferma sull'accesso.
    if (typeof accountService.onSessionChange === 'function') {
      accountService.onSessionChange(() => { renderAll(); });
    }
  } else {
    backendMode = 'error';
    backendErrorDetail = (backend && (backend.probeError || backend.fallback)) || '';
  }
  updateBackendUi();
  renderAll();
}
bootBackend();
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

async function renderFeed() {
  const query = $('#feed-search').value;
  const moments = searchItems(allMoments(), query, ['name','occupation','country','city','scene','emotion','title','story']);
  const videos = await mediaService.listVideos();
  $('#feed').innerHTML = moments.length ? moments.map(moment => {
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
          ? `<video controls playsinline preload="metadata" src="${escapeHtml(videoUrl)}"></video><span class="simulated">Video locale</span>`
          : `<div class="video-sim">
        ${moment.simulated ? '<span class="simulated">Profilo e video simulati</span>' : '<span class="simulated">Momento locale</span>'}
        <button class="play" data-play="${escapeHtml(moment.id)}" aria-label="Anteprima momento">▶</button>
        <div><h3>${escapeHtml(moment.title || moment.story)}</h3><p>${escapeHtml(moment.scene)} · ${escapeHtml(moment.emotion)}</p></div>
      </div>`}
        <div class="reel-caption">
          <strong>${escapeHtml(moment.name)} · ${escapeHtml(moment.occupation)}</strong>
          <p>${escapeHtml(moment.title || moment.story)}</p>
        </div>
        <div class="reel-rail">
          <button class="rail-complimenti ${complimented ? 'given' : ''}" data-complimenti="${escapeHtml(moment.id)}" aria-label="Fai i complimenti">👏<span>Complimenti</span><strong>${complimenti}</strong></button>
          <button data-react="${escapeHtml(moment.id)}">${reacted ? '❤️' : '🤍'}<span>Mi emoziona</span><strong>${count}</strong></button>
          <button data-share="${escapeHtml(moment.id)}">↗️<span>Condividi</span></button>
        </div>
      </div>
      <h3>${escapeHtml(moment.name)} · ${escapeHtml(moment.occupation)}</h3>
      <p>${escapeHtml(moment.story)}</p>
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
  }).join('') : '<div class="card">Nessun momento trovato. Prova un altro mestiere o Paese.</div>';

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
    html = people.map(p => `<div class="catalog-item"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${[escapeHtml(p.city || ''), escapeHtml(p.country || '')].filter(Boolean).join(', ')}${simulated ? ' · profilo simulato' : ''}</span><p>${escapeHtml(p.story || p.bio || '')}</p><button data-follow="${escapeHtml(p.id)}">${followStates.get(p.id) ? '✓ Seguito · ricevi le notifiche dirette' : 'Segui · avvisami quando va in diretta'}</button> <button data-block="${escapeHtml(p.id)}">Blocca</button></div>`).join('')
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

async function renderLive() {
  const panel = $('#live-panel');
  if (!panel) return;
  const me = currentAccountId();
  const followers = (await liveService.listFollowers(me)).length;
  const active = await liveService.listLives('in-diretta');
  const mine = active.find(l => l.hostId === me) || active[0];
  if (!mine) {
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
    ? [renderStats, renderStories, renderVetrina, renderFeed, renderCatalog, renderProfile, renderAccount, renderNotifications, renderLive, renderNovita]
    : [renderAccount];
  for (const step of steps) {
    try { await step(); } catch (error) { console.warn('Aggiornamento schermata non riuscito:', error); }
  }
  // Se la sessione è caduta (logout, cancellazione account o dati
  // locali) mentre la schermata visibile è una di contenuti, il
  // cancello la riporta da sola ad accesso/registrazione.
  if (!isAuthenticated() && !PUBLIC_VIEWS.has(currentView)) applyNavigationEntry(currentNavigationEntry());
}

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

async function renderNovita() {
  const root = document.querySelector('#novita-root');
  if (!root) return;
  const active = document.activeElement;
  if (active && root.contains(active) && ['INPUT', 'TEXTAREA', 'SELECT'].includes(active.tagName)) return;
  let html = '';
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
    <form class="form novita-form" data-novita-form="${feature.key}">
      ${feature.fields.map(novitaFieldHtml).join('')}
      <p class="error" data-novita-error role="alert"></p>
      <button class="primary" type="submit">Pubblica</button>
    </form>
    <div class="novita-list">
      ${items.map(item => novitaItemHtml(feature, item, me)).join('') || '<p class="muted">Ancora niente qui: sii il primo a pubblicare.</p>'}
    </div>
    ${feature.extraPanel === 'classifica-nazioni' ? '<div data-novita-nations><p class="muted">Classifica delle Nazioni in caricamento…</p></div>' : ''}`;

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
    <div id="novita-mappa-list"></div>`;
  const listEl = panel.querySelector('#novita-mappa-list');
  const searchEl = panel.querySelector('#novita-mappa-search');
  const draw = () => {
    const q = (searchEl.value || '').toLowerCase();
    const found = people.filter(p => !q || [p.name, p.occupation, p.country, p.city].join(' ').toLowerCase().includes(q));
    listEl.innerHTML = found.length
      ? found.map(p => `<div class="catalog-item"><strong>${escapeHtml(p.name)} · ${escapeHtml(p.occupation)}</strong><span>${escapeHtml([p.city, p.country].filter(Boolean).join(', '))}</span>${p.bio ? `<p>${escapeHtml(p.bio)}</p>` : ''}</div>`).join('')
      : '<p class="muted">Nessun lavoratore trovato: prova con un altro mestiere o un’altra zona.</p>';
  };
  searchEl.addEventListener('input', draw);
  draw();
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
        return `<li><strong>${i + 1}. ${escapeHtml(name)}</strong>${occupation ? ` · ${escapeHtml(occupation)}` : ''} — <strong>${row.points} punti</strong><br><span class="muted">${row.answers} risposte utili · ${row.reviews} recensioni · ${row.sosHelps} aiuti SOS · ${row.beforeAfter} Prima e Dopo · ${row.challenges} sfide</span></li>`;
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
  toast('Video in anteprima locale: non è stato caricato online.');
});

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
      { title: input.title, ownerId: currentAccountId(), ownerName: input.name, occupation, country: input.country },
      { type: selectedVideoFile.type, size: selectedVideoFile.size }
    );
    if (registered.ok) {
      await mediaService.attachLocalBlob(registered.item.id, videoObjectUrl);
      moment.videoId = registered.item.id;
      videoObjectUrl = null; // l'URL passa al player del feed: non revocarlo
    }
  }
  selectedVideoFile = null;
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
  const data = Object.fromEntries(new FormData(event.currentTarget));
  const result = await liveService.startLive({
    title: data.title,
    hostId: currentAccountId(),
    hostName: currentDisplayName(),
    occupation: currentOccupation(),
    country: currentCountry()
  });
  $('#live-error').textContent = result.errors.join(' ');
  if (!result.ok) return;
  event.currentTarget.reset();
  renderLive();
  toast(result.notificationsSent
    ? `Diretta avviata (simulata): notifica inviata a ${result.notificationsSent} seguaci.`
    : 'Diretta avviata (simulata). Nessun seguace da avvisare su questo dispositivo.');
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
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});

})();
