// ------------------------------------------------------------------
// MUSICA NEI VIDEO — catalogo di sottofondi liberi (release 1.3.2,
// richiesta di Ivan e Laura del 2026-12-29; ampliato a 100 brani
// nella 1.3.3 su ordine di Ivan: «Di più»).
//
// Come funziona, in breve:
// - nel flusso di creazione/montaggio del video l'utente sceglie
//   «Aggiungi musica» e uno dei brani del catalogo (o nessuno);
//   il selettore è raggruppato per atmosfera (campo `group`) e ha
//   una casella di ricerca per titolo/atmosfera;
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

export const MUSIC_GROUPS = [
  'Calma',
  'Concentrazione',
  'Energia',
  'Epica e industriale',
  'Elettronica',
  'Acustica',
  'Festa',
  'Notte',
  'Allegria',
  'Positiva',
  'Romantica',
  'Motivazionale',
  'Bambini e giocosa'
];

export const MUSIC_TRACKS = [
  {
    id: 'turno-calmo',
    title: 'Turno calmo',
    originalTitle: 'Local Forecast - Elevator',
    group: 'Calma',
    mood: 'Calma, da sottofondo di lavoro',
    src: 'assets/music/turno-calmo.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'bossa-rilassata',
    title: 'Bossa rilassata',
    originalTitle: 'BossaBossa',
    group: 'Calma',
    mood: 'Calma e morbida, ritmo brasiliano',
    src: 'assets/music/bossa-rilassata.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'concentrazione',
    title: 'Concentrazione',
    originalTitle: 'Mesmerize',
    group: 'Concentrazione',
    mood: 'Profonda e ipnotica, da concentrazione',
    src: 'assets/music/concentrazione.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'musica-per-pensare',
    title: 'Musica per pensare',
    originalTitle: 'Thinking Music',
    group: 'Concentrazione',
    mood: 'Da ragionamento e attesa',
    src: 'assets/music/musica-per-pensare.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'azione-anni-ottanta',
    title: 'Azione anni ’80',
    originalTitle: 'Eighties Action',
    group: 'Energia',
    mood: 'Carica, stile anni Ottanta',
    src: 'assets/music/azione-anni-ottanta.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'funky-loop',
    title: 'Funky loop',
    originalTitle: 'Funk Game Loop',
    group: 'Energia',
    mood: 'Funky e rimbalzante',
    src: 'assets/music/funky-loop.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'la-discesa',
    title: 'La discesa',
    originalTitle: 'The Descent',
    group: 'Epica e industriale',
    mood: 'Epica e intensa',
    src: 'assets/music/la-discesa.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'cavallo-di-ferro',
    title: 'Cavallo di ferro',
    originalTitle: 'Iron Horse - Distressed',
    group: 'Epica e industriale',
    mood: 'Industriale e potente',
    src: 'assets/music/cavallo-di-ferro.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'ritmo-continuo',
    title: 'Ritmo continuo',
    originalTitle: 'Loopster',
    group: 'Elettronica',
    mood: 'Elettronica, brillante e regolare',
    src: 'assets/music/ritmo-continuo.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'rivoluzione-pixel',
    title: 'Rivoluzione pixel',
    originalTitle: 'Voxel Revolution',
    group: 'Elettronica',
    mood: 'Elettronica stile videogioco',
    src: 'assets/music/rivoluzione-pixel.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'chitarre-rilassate',
    title: 'Chitarre rilassate',
    originalTitle: 'Laid Back Guitars',
    group: 'Acustica',
    mood: 'Acustica e distesa',
    src: 'assets/music/chitarre-rilassate.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'melodia-irlandese',
    title: 'Melodia irlandese',
    originalTitle: 'Galway',
    group: 'Acustica',
    mood: 'Acustica e vivace, irlandese',
    src: 'assets/music/melodia-irlandese.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'passo-furtivo',
    title: 'Passo furtivo',
    originalTitle: 'Sneaky Snitch',
    group: 'Festa',
    mood: 'Giocosa e misteriosa',
    src: 'assets/music/passo-furtivo.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'razzo-in-partenza',
    title: 'Razzo in partenza',
    originalTitle: 'Son of a Rocket',
    group: 'Festa',
    mood: 'Scatenata e festosa',
    src: 'assets/music/razzo-in-partenza.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'notte-sul-molo',
    title: 'Notte sul molo',
    originalTitle: 'Night on the Docks - Sax',
    group: 'Notte',
    mood: 'Notturna, sax morbido',
    src: 'assets/music/notte-sul-molo.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'nebbia-scura',
    title: 'Nebbia scura',
    originalTitle: 'Dark Fog',
    group: 'Notte',
    mood: 'Notturna e misteriosa',
    src: 'assets/music/nebbia-scura.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'energia-giocosa',
    title: 'Energia giocosa',
    originalTitle: 'Itty Bitty 8 Bit',
    group: 'Allegria',
    mood: 'Allegra, stile videogioco',
    src: 'assets/music/energia-giocosa.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'ape-felice',
    title: 'Ape felice',
    originalTitle: 'Happy Bee',
    group: 'Allegria',
    mood: 'Allegra e luminosa',
    src: 'assets/music/ape-felice.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'atmosfera',
    title: 'Atmosfera',
    originalTitle: 'Wallpaper',
    group: 'Positiva',
    mood: 'Leggera e moderna',
    src: 'assets/music/atmosfera.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'positiva',
    title: 'Positiva',
    originalTitle: 'Carefree',
    group: 'Positiva',
    mood: 'Serena e positiva',
    src: 'assets/music/positiva.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'limone-leggero',
    title: 'Limone leggero',
    originalTitle: 'Easy Lemon',
    group: 'Calma',
    mood: 'Fresca, calma e rilassata',
    src: 'assets/music/limone-leggero.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'meditazione',
    title: 'Meditazione',
    originalTitle: 'Meditation Impromptu 01',
    group: 'Calma',
    mood: 'Meditativa e calma',
    src: 'assets/music/meditazione.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'fiume-sereno',
    title: 'Fiume sereno',
    originalTitle: 'River Fire',
    group: 'Calma',
    mood: 'Calma e mistica',
    src: 'assets/music/fiume-sereno.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'giorno-d-autunno',
    title: 'Giorno d’autunno',
    originalTitle: 'Autumn Day',
    group: 'Calma',
    mood: 'Luminosa e calma',
    src: 'assets/music/giorno-d-autunno.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'attesa-serena',
    title: 'Attesa serena',
    originalTitle: 'Lobby Time',
    group: 'Calma',
    mood: 'Calma e morbida',
    src: 'assets/music/attesa-serena.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'arcobaleni',
    title: 'Arcobaleni',
    originalTitle: 'Rainbows',
    group: 'Calma',
    mood: 'Luminosa e calma',
    src: 'assets/music/arcobaleni.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'valle-incantata',
    title: 'Valle incantata',
    originalTitle: 'Enchanted Valley',
    group: 'Calma',
    mood: 'Rilassata e un po’ magica',
    src: 'assets/music/valle-incantata.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'sottofondo-sereno',
    title: 'Sottofondo sereno',
    originalTitle: 'Wish Background',
    group: 'Calma',
    mood: 'Calma e serena, da sottofondo lungo',
    src: 'assets/music/sottofondo-sereno.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'piuma-blu',
    title: 'Piuma blu',
    originalTitle: 'Blue Feather',
    group: 'Concentrazione',
    mood: 'Calma, scura e misteriosa',
    src: 'assets/music/piuma-blu.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'regina-delle-nevi',
    title: 'Regina delle nevi',
    originalTitle: 'The Snow Queen',
    group: 'Concentrazione',
    mood: 'Misteriosa e mistica',
    src: 'assets/music/regina-delle-nevi.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'momento-zen',
    title: 'Momento zen',
    originalTitle: 'That Zen Moment',
    group: 'Concentrazione',
    mood: 'Zen, calma e mistica',
    src: 'assets/music/momento-zen.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'vibrazioni-su-venere',
    title: 'Vibrazioni su Venere',
    originalTitle: 'Vibing Over Venus',
    group: 'Concentrazione',
    mood: 'Calma e avvolgente',
    src: 'assets/music/vibrazioni-su-venere.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'serenita',
    title: 'Serenità',
    originalTitle: 'Airship Serenity',
    group: 'Concentrazione',
    mood: 'Calma e luminosa',
    src: 'assets/music/serenita.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'filone-d-oro',
    title: 'Filone d’oro',
    originalTitle: 'Motherlode',
    group: 'Energia',
    mood: 'Travolgente e continua',
    src: 'assets/music/filone-d-oro.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'prendi-il-comando',
    title: 'Prendi il comando',
    originalTitle: 'Take the Lead',
    group: 'Energia',
    mood: 'Aggressiva e travolgente',
    src: 'assets/music/prendi-il-comando.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'go-kart',
    title: 'Go kart',
    originalTitle: 'Go Cart',
    group: 'Energia',
    mood: 'Veloce e intensa',
    src: 'assets/music/go-kart.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'colpo-elettrico',
    title: 'Colpo elettrico',
    originalTitle: 'Kick Shock',
    group: 'Energia',
    mood: 'Elettrica e aggressiva',
    src: 'assets/music/colpo-elettrico.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'frenesia',
    title: 'Frenesia',
    originalTitle: 'Hustle',
    group: 'Energia',
    mood: 'Ritmo incalzante',
    src: 'assets/music/frenesia.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'presentatore',
    title: 'Presentatore',
    originalTitle: 'Presenterator',
    group: 'Energia',
    mood: 'Brillante e incalzante',
    src: 'assets/music/presentatore.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'si-parte',
    title: 'Si parte',
    originalTitle: 'Rollin at 5',
    group: 'Energia',
    mood: 'Rimbalzante e travolgente',
    src: 'assets/music/si-parte.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'tutta-forza',
    title: 'Tutta forza',
    originalTitle: 'Full On',
    group: 'Epica e industriale',
    mood: 'Potente ed epica',
    src: 'assets/music/tutta-forza.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'eta-eroica',
    title: 'Età eroica',
    originalTitle: 'Heroic Age',
    group: 'Epica e industriale',
    mood: 'Eroica ed epica',
    src: 'assets/music/eta-eroica.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'reazione-esplosiva',
    title: 'Reazione esplosiva',
    originalTitle: 'Volatile Reaction',
    group: 'Epica e industriale',
    mood: 'Intensa e aggressiva',
    src: 'assets/music/reazione-esplosiva.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'implosione',
    title: 'Implosione',
    originalTitle: 'Basic Implosion',
    group: 'Epica e industriale',
    mood: 'Scura e potente',
    src: 'assets/music/implosione.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'rinoceronte',
    title: 'Rinoceronte',
    originalTitle: 'Rhinoceros',
    group: 'Epica e industriale',
    mood: 'Intensa, da azione',
    src: 'assets/music/rinoceronte.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'lunga-strada',
    title: 'Lunga strada',
    originalTitle: 'Long Road Ahead',
    group: 'Epica e industriale',
    mood: 'Epica e solenne',
    src: 'assets/music/lunga-strada.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'jazz-spaziale',
    title: 'Jazz spaziale',
    originalTitle: 'Space Jazz',
    group: 'Elettronica',
    mood: 'Brillante e rilassata',
    src: 'assets/music/jazz-spaziale.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'quasi-movimento',
    title: 'Quasi movimento',
    originalTitle: 'Quasi Motion',
    group: 'Elettronica',
    mood: 'Brillante e regolare',
    src: 'assets/music/quasi-movimento.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'tech-live',
    title: 'Tech live',
    originalTitle: 'Tech Live',
    group: 'Elettronica',
    mood: 'Ritmo tecnologico',
    src: 'assets/music/tech-live.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'futuro-retro',
    title: 'Futuro retrò',
    originalTitle: 'RetroFuture Clean',
    group: 'Elettronica',
    mood: 'Retrò e travolgente',
    src: 'assets/music/futuro-retro.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'codice-segreto',
    title: 'Codice segreto',
    originalTitle: 'Cipher',
    group: 'Elettronica',
    mood: 'Brillante e motivante',
    src: 'assets/music/codice-segreto.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'flusso-di-ghiaccio',
    title: 'Flusso di ghiaccio',
    originalTitle: 'Ice Flow',
    group: 'Elettronica',
    mood: 'Intensa e scorrevole',
    src: 'assets/music/flusso-di-ghiaccio.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'chiaro-di-luna',
    title: 'Chiaro di luna',
    originalTitle: 'Mining by Moonlight',
    group: 'Acustica',
    mood: 'Vivace e rilassata',
    src: 'assets/music/chiaro-di-luna.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'senza-tasti',
    title: 'Senza tasti',
    originalTitle: 'Fretless',
    group: 'Acustica',
    mood: 'Luminosa e rilassata',
    src: 'assets/music/senza-tasti.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'brunch-jazz',
    title: 'Brunch jazz',
    originalTitle: 'Jazz Brunch',
    group: 'Acustica',
    mood: 'Jazz morbido e luminoso',
    src: 'assets/music/brunch-jazz.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'ritmo-morbido',
    title: 'Ritmo morbido',
    originalTitle: 'Suave Standpipe',
    group: 'Acustica',
    mood: 'Morbida e rilassata',
    src: 'assets/music/ritmo-morbido.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'fresco-e-rilassato',
    title: 'Fresco e rilassato',
    originalTitle: 'Too Cool',
    group: 'Acustica',
    mood: 'Fresca e rilassata',
    src: 'assets/music/fresco-e-rilassato.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'zig-zag',
    title: 'Zig zag',
    originalTitle: 'ZigZag',
    group: 'Acustica',
    mood: 'Morbida e rilassata',
    src: 'assets/music/zig-zag.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'tutti-in-pista',
    title: 'Tutti in pista',
    originalTitle: 'Who Likes to Party',
    group: 'Festa',
    mood: 'Da festa, carica e luminosa',
    src: 'assets/music/tutti-in-pista.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'spirito-allegro',
    title: 'Spirito allegro',
    originalTitle: 'Jaunty Gumption',
    group: 'Festa',
    mood: 'Allegra e spensierata',
    src: 'assets/music/spirito-allegro.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'mattina-festosa',
    title: 'Mattina festosa',
    originalTitle: 'Shaving Mirror',
    group: 'Festa',
    mood: 'Vivace e rilassata',
    src: 'assets/music/mattina-festosa.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'luna-park',
    title: 'Luna park',
    originalTitle: 'Gaslamp Funworks',
    group: 'Festa',
    mood: 'Epica, buffa e luminosa',
    src: 'assets/music/luna-park.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'natale-nuovo',
    title: 'Natale nuovo',
    originalTitle: 'Nouvelle Noel',
    group: 'Festa',
    mood: 'Natalizia e rilassata',
    src: 'assets/music/natale-nuovo.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'lo-spettacolo-continua',
    title: 'Lo spettacolo continua',
    originalTitle: 'The Show Must Be Go',
    group: 'Festa',
    mood: 'Buffa e rimbalzante',
    src: 'assets/music/lo-spettacolo-continua.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'affare-segreto',
    title: 'Affare segreto',
    originalTitle: 'Covert Affair',
    group: 'Notte',
    mood: 'Sospesa e misteriosa',
    src: 'assets/music/affare-segreto.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'sardana',
    title: 'Sardana',
    originalTitle: 'Sardana',
    group: 'Notte',
    mood: 'Misteriosa e intensa',
    src: 'assets/music/sardana.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'note-della-notte',
    title: 'Note della notte',
    originalTitle: 'Mandeville',
    group: 'Notte',
    mood: 'Scura e avvolgente',
    src: 'assets/music/note-della-notte.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'gobbo-misterioso',
    title: 'Il gobbo misterioso',
    originalTitle: 'Pippin the Hunchback',
    group: 'Notte',
    mood: 'Misteriosa e rimbalzante',
    src: 'assets/music/gobbo-misterioso.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'piano-segreto',
    title: 'Piano segreto',
    originalTitle: 'Amazing Plan',
    group: 'Notte',
    mood: 'Scura e rimbalzante',
    src: 'assets/music/piano-segreto.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'cane-buffo',
    title: 'Cane buffo',
    originalTitle: 'Quirky Dog',
    group: 'Allegria',
    mood: 'Buffa e luminosa',
    src: 'assets/music/cane-buffo.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'dolce-sintetizzatore',
    title: 'Dolce sintetizzatore',
    originalTitle: 'Mellowtron',
    group: 'Allegria',
    mood: 'Dolce e luminosa',
    src: 'assets/music/dolce-sintetizzatore.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'mondo-pixel',
    title: 'Mondo pixel',
    originalTitle: 'Pixelland',
    group: 'Allegria',
    mood: 'Buffa e rimbalzante',
    src: 'assets/music/mondo-pixel.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'gatti-swing',
    title: 'Gatti swing',
    originalTitle: 'Hep Cats',
    group: 'Allegria',
    mood: 'Swing e regolare',
    src: 'assets/music/gatti-swing.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'semi-funk',
    title: 'Semi funk',
    originalTitle: 'Semi-Funk',
    group: 'Allegria',
    mood: 'Funky morbido',
    src: 'assets/music/semi-funk.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'tempo-allegro',
    title: 'Tempo allegro',
    originalTitle: 'Killing Time',
    group: 'Allegria',
    mood: 'Luminosa e regolare',
    src: 'assets/music/tempo-allegro.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'lunedi-allegro',
    title: 'Lunedì allegro',
    originalTitle: 'Cheery Monday',
    group: 'Positiva',
    mood: 'Allegra e rilassata',
    src: 'assets/music/lunedi-allegro.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'ritmo-cittadino',
    title: 'Ritmo cittadino',
    originalTitle: 'George Street Shuffle',
    group: 'Positiva',
    mood: 'Vivace e rilassata',
    src: 'assets/music/ritmo-cittadino.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'per-strada',
    title: 'Per strada',
    originalTitle: 'On My Way',
    group: 'Positiva',
    mood: 'Luminosa e regolare',
    src: 'assets/music/per-strada.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'cuore-caldo',
    title: 'Cuore caldo',
    originalTitle: 'Heartwarming',
    group: 'Positiva',
    mood: 'Calda e luminosa',
    src: 'assets/music/cuore-caldo.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'l-occasione',
    title: 'L’occasione',
    originalTitle: 'Opportunity Walks',
    group: 'Positiva',
    mood: 'Rilassata e in movimento',
    src: 'assets/music/l-occasione.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'desiderio-luminoso',
    title: 'Desiderio luminoso',
    originalTitle: 'Bright Wish',
    group: 'Positiva',
    mood: 'Breve, luminosa e allegra',
    src: 'assets/music/desiderio-luminoso.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'gymnopedie',
    title: 'Gymnopédie',
    originalTitle: 'Gymnopedie No. 1',
    group: 'Romantica',
    mood: 'Dolce, calma e sognante',
    src: 'assets/music/gymnopedie.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'canzone-d-amore',
    title: 'Canzone d’amore',
    originalTitle: 'Love Song',
    group: 'Romantica',
    mood: 'Dolce e malinconica',
    src: 'assets/music/canzone-d-amore.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'sogno-dolce',
    title: 'Sogno dolce',
    originalTitle: 'Dream Culture',
    group: 'Romantica',
    mood: 'Calma, rilassata e luminosa',
    src: 'assets/music/sogno-dolce.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'risveglio',
    title: 'Risveglio',
    originalTitle: 'Reawakening',
    group: 'Romantica',
    mood: 'Calma e tenera',
    src: 'assets/music/risveglio.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'primo-valzer',
    title: 'Primo valzer',
    originalTitle: 'Starting Out Waltz Vivace',
    group: 'Romantica',
    mood: 'Valzer leggero e romantico',
    src: 'assets/music/primo-valzer.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'valzer-elegante',
    title: 'Valzer elegante',
    originalTitle: 'Devonshire Waltz Allegretto',
    group: 'Romantica',
    mood: 'Valzer elegante e rilassato',
    src: 'assets/music/valzer-elegante.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'ispirazione',
    title: 'Ispirazione',
    originalTitle: 'Inspired',
    group: 'Motivazionale',
    mood: 'Luminosa, calma e motivante',
    src: 'assets/music/ispirazione.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'vita-bella',
    title: 'Vita bella',
    originalTitle: 'Life of Riley',
    group: 'Motivazionale',
    mood: 'Luminosa e spensierata',
    src: 'assets/music/vita-bella.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'aggiungi-il-sole',
    title: 'Aggiungi il sole',
    originalTitle: 'Adding the Sun',
    group: 'Motivazionale',
    mood: 'Calma e luminosa',
    src: 'assets/music/aggiungi-il-sole.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'parte-degli-angeli',
    title: 'Parte degli angeli',
    originalTitle: 'Angel Share',
    group: 'Motivazionale',
    mood: 'Luminosa e rilassata',
    src: 'assets/music/parte-degli-angeli.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'nuovi-orizzonti',
    title: 'Nuovi orizzonti',
    originalTitle: 'Nowhere Land',
    group: 'Motivazionale',
    mood: 'Luminosa e aperta',
    src: 'assets/music/nuovi-orizzonti.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'senza-sosta',
    title: 'Senza sosta',
    originalTitle: 'Nonstop',
    group: 'Motivazionale',
    mood: 'Continua e travolgente',
    src: 'assets/music/senza-sosta.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'odissea',
    title: 'Odissea',
    originalTitle: 'Odyssey',
    group: 'Motivazionale',
    mood: 'Luminosa e mistica',
    src: 'assets/music/odissea.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'scimmie-giranti',
    title: 'Scimmie giranti',
    originalTitle: 'Monkeys Spinning Monkeys',
    group: 'Bambini e giocosa',
    mood: 'Buffa, luminosa e rimbalzante',
    src: 'assets/music/scimmie-giranti.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'papera-soffice',
    title: 'Papera soffice',
    originalTitle: 'Fluffing a Duck',
    group: 'Bambini e giocosa',
    mood: 'Buffa e luminosa',
    src: 'assets/music/papera-soffice.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'corri-e-ridi',
    title: 'Corri e ridi',
    originalTitle: 'Run Amok',
    group: 'Bambini e giocosa',
    mood: 'Scatenata e buffa',
    src: 'assets/music/corri-e-ridi.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'il-costruttore',
    title: 'Il costruttore',
    originalTitle: 'The Builder',
    group: 'Bambini e giocosa',
    mood: 'Buffa e rimbalzante',
    src: 'assets/music/il-costruttore.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'marcia-del-bombo',
    title: 'Marcia del bombo',
    originalTitle: 'Bumbly March',
    group: 'Bambini e giocosa',
    mood: 'Marcia buffa',
    src: 'assets/music/marcia-del-bombo.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  },
  {
    id: 'valzer-dell-orsetto',
    title: 'Valzer dell’orsetto',
    originalTitle: 'Teddy Bear Waltz',
    group: 'Bambini e giocosa',
    mood: 'Valzer dolce e luminoso',
    src: 'assets/music/valzer-dell-orsetto.mp3',
    durationSec: 24,
    license: 'CC BY 4.0',
    attribution: 'Kevin MacLeod (incompetech.com)'
  }
];

// Catalogo raggruppato per atmosfera, nell'ordine di MUSIC_GROUPS:
// il selettore del montaggio mostra un gruppo (optgroup) per
// atmosfera, così resta usabile anche con tanti brani.
export function musicTracksByGroup() {
  return MUSIC_GROUPS
    .map(group => ({ group, tracks: MUSIC_TRACKS.filter(t => t.group === group) }))
    .filter(entry => entry.tracks.length > 0);
}

// Ricerca libera nel catalogo (titolo italiano, titolo originale,
// atmosfera): alimenta la casella di ricerca sopra il selettore.
export function searchMusicTracks(query) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) return MUSIC_TRACKS.slice();
  return MUSIC_TRACKS.filter(t =>
    t.title.toLowerCase().includes(q) ||
    t.originalTitle.toLowerCase().includes(q) ||
    t.group.toLowerCase().includes(q) ||
    t.mood.toLowerCase().includes(q));
}

export function musicTrackById(trackId) {
  return MUSIC_TRACKS.find(t => t.id === String(trackId || '')) || null;
}

// Normalizza la scelta musicale di un video: id vuoto/null = nessuna
// musica (scelta valida); id presente ma sconosciuto = errore, così
// un catalogo cambiato non salva mai riferimenti rotti.
export function normalizeMusicSelection(trackId) {
  if (trackId === undefined || trackId === null || String(trackId).trim() === '') {
    return { ok: true, errors: [], musicTrackId: '', musicTitle: '' };
  }
  const track = musicTrackById(trackId);
  if (!track) return { ok: false, errors: ['Brano musicale non presente nel catalogo dell’app.'] };
  return { ok: true, errors: [], musicTrackId: track.id, musicTitle: track.title };
}

// Crediti obbligatori della licenza CC BY, da mostrare dove l'app
// elenca i brani.
export function musicCredits() {
  return MUSIC_TRACKS.map(t => `«${t.originalTitle}» di ${t.attribution} — Licensed under Creative Commons: By Attribution 4.0 License (http://creativecommons.org/licenses/by/4.0/)`);
}

// Collega una traccia musicale a un elemento video: la musica parte
// e si ferma con il video, ricomincia da capo a ogni play e va in
// loop. Ritorna il comando per silenziare/riattivare solo la musica.
// Funziona con elementi veri del DOM e con doppi di test.
export function attachMusicToVideo(videoEl, audioEl, trackId) {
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
