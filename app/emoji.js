// EMOJI COMPLETE (release 1.5.5, richiesta di Ivan: «tantissime
// emozioni, come WhatsApp e TikTok»): l'intero set ragionevole
// per un social, organizzato per categorie con nomi in italiano
// per la ricerca. Nessun servizio esterno: i dati stanno in app.
// La sezione «Recenti» è dinamica (per utente, persistente) e
// la costruisce la schermata sopra queste categorie.

export const EMOJI_RECENT_LIMIT = 24;

export const EMOJI_CATEGORIES = [
  {
    id: 'volti', name: 'Volti', icon: '😀',
    emojis: [
      ['😀', 'faccina sorridente'], ['😃', 'faccina con occhi grandi'], ['😄', 'faccina che ride con occhi chiusi'],
      ['😁', 'faccina con sorriso e occhi strizzati'], ['😆', 'risata forte'], ['😅', 'risata con goccia di sudore'],
      ['🤣', 'risata a crepapelle'], ['😂', 'risata con lacrime di gioia'], ['🙂', 'sorriso leggero'],
      ['🙃', 'faccina sottosopra'], ['😉', 'occhiolino'], ['😊', 'sorriso dolce con occhi chiusi'],
      ['😇', 'faccina con aureola angelo'], ['🥰', 'faccina innamorata con cuori'], ['😍', 'occhi a cuore'],
      ['🤩', 'occhi a stella entusiasta'], ['😘', 'bacio con cuore'], ['😗', 'faccina che bacia'],
      ['😙', 'bacio con occhi chiusi'], ['😚', 'bacio timido'], ['😋', 'faccina golosa che si lecca le labbra'],
      ['😛', 'linguaccia'], ['😜', 'linguaccia con occhiolino'], ['🤪', 'faccina matta'],
      ['😝', 'linguaccia con occhi chiusi'], ['🤑', 'faccina con soldi in bocca'], ['🤗', 'abbraccio'],
      ['🤭', 'faccina con mano sulla bocca'], ['🤫', 'faccina che fa silenzio'], ['🤔', 'faccina pensierosa'],
      ['🤐', 'faccina con bocca cucita'], ['🤨', 'sopracciglio alzato scettico'], ['😐', 'faccina neutra'],
      ['😑', 'faccina inespressiva'], ['😶', 'faccina senza bocca'], ['😏', 'sorrisetto furbo'],
      ['😒', 'faccina annoiata'], ['🙄', 'occhi al cielo'], ['😬', 'smorfia di imbarazzo'],
      ['🤥', 'faccina bugiarda col naso lungo'], ['😌', 'faccina sollevata'], ['😔', 'faccina pensierosa triste'],
      ['😪', 'faccina assonnata'], ['🤤', 'faccina che sbava'], ['😴', 'faccina che dorme'],
      ['😷', 'faccina con mascherina'], ['🤒', 'faccina malata con termometro'], ['🤕', 'faccina con benda in testa'],
      ['🤢', 'faccina nauseata'], ['🤮', 'faccina che vomita'], ['🤧', 'faccina che starnutisce'],
      ['🥵', 'faccina accaldata'], ['🥶', 'faccina congelata'], ['🥴', 'faccina stordita'],
      ['😵', 'faccina svenuta'], ['🤯', 'testa che esplode'], ['🤠', 'faccina con cappello da cowboy'],
      ['🥳', 'faccina in festa'], ['😎', 'faccina con occhiali da sole'], ['🤓', 'faccina secchiona con occhiali'],
      ['🧐', 'faccina con monocolo'], ['😕', 'faccina confusa'], ['😟', 'faccina preoccupata'],
      ['🙁', 'faccina un po triste'], ['☹️', 'faccina triste'], ['😮', 'faccina sorpresa a bocca aperta'],
      ['😯', 'faccina stupita'], ['😲', 'faccina sbalordita'], ['😳', 'faccina imbarazzata arrossita'],
      ['🥺', 'faccina supplichevole occhi dolci'], ['😦', 'faccina dispiaciuta'], ['😧', 'faccina angosciata'],
      ['😨', 'faccina spaventata'], ['😰', 'faccina ansiosa con sudore'], ['😥', 'faccina delusa ma sollevata'],
      ['😢', 'faccina che piange'], ['😭', 'pianto a dirotto'], ['😱', 'urlo di paura'],
      ['😖', 'faccina frustrata'], ['😣', 'faccina che sopporta'], ['😞', 'faccina delusa'],
      ['😓', 'faccina abbattuta con sudore'], ['😩', 'faccina esausta'], ['😫', 'faccina stanca'],
      ['🥱', 'faccina che sbadiglia'], ['😤', 'faccina che sbuffa fiera'], ['😡', 'faccina arrabbiata'],
      ['😠', 'faccina arrabbiata'], ['🤬', 'faccina che impreca con simboli'], ['😈', 'diavoletto sorridente'],
      ['👿', 'diavoletto arrabbiato'], ['💀', 'teschio'], ['☠️', 'teschio con ossa'],
      ['💩', 'cacca sorridente'], ['🤡', 'faccia da clown pagliaccio'], ['👹', 'orco giapponese'],
      ['👺', 'goblin giapponese'], ['👻', 'fantasma'], ['👽', 'alieno'],
      ['👾', 'mostro dei videogiochi'], ['🤖', 'faccia da robot'], ['😺', 'gatto sorridente'],
      ['😸', 'gatto che ride'], ['😹', 'gatto con lacrime di gioia'], ['😻', 'gatto con occhi a cuore'],
      ['😼', 'gatto con sorrisetto'], ['😽', 'gatto che bacia'], ['🙀', 'gatto spaventato'],
      ['😿', 'gatto che piange'], ['😾', 'gatto imbronciato']
    ]
  },
  {
    id: 'gesti-persone', name: 'Gesti e persone', icon: '👋',
    emojis: [
      ['👋', 'mano che saluta'], ['🤚', 'palmo alzato'], ['🖐️', 'mano aperta'],
      ['✋', 'mano alzata stop'], ['🖖', 'saluto vulcaniano'], ['👌', 'gesto ok perfetto'],
      ['🤏', 'gesto italiano che vuoi ma che'], ['🤌', 'dita unite gesto italiano'],
      ['✌️', 'vittoria due dita'], ['🤞', 'dita incrociate fortuna'], ['🤟', 'gesto ti amo'],
      ['🤘', 'corna rock'], ['🤙', 'mano chiamami'], ['👈', 'indice che indica a sinistra'],
      ['👉', 'indice che indica a destra'], ['👆', 'indice che indica in alto'], ['👇', 'indice che indica in basso'],
      ['☝️', 'indice alzato'], ['👍', 'pollice in su mi piace'], ['👎', 'pollice in giu non mi piace'],
      ['✊', 'pugno alzato'], ['👊', 'pugno'], ['🤛', 'pugno a sinistra'],
      ['🤜', 'pugno a destra'], ['👏', 'mani che applaudono applauso'], ['🙌', 'mani alzate in festa'],
      ['👐', 'mani aperte abbraccio'], ['🤲', 'palmi uniti in preghiera offerta'], ['🤝', 'stretta di mano accordo'],
      ['🙏', 'mani giunte preghiera grazie'], ['✍️', 'mano che scrive'], ['💅', 'smalto unghie'],
      ['🤳', 'selfie'], ['💪', 'bicipite muscolo forza'], ['🦾', 'braccio meccanico'],
      ['🦿', 'gamba meccanica'], ['🦵', 'gamba'], ['🦶', 'piede'],
      ['👂', 'orecchio'], ['🦻', 'orecchio con apparecchio acustico'], ['👃', 'naso'],
      ['🧠', 'cervello'], ['🦷', 'dente'], ['🦴', 'osso'],
      ['👀', 'occhi che guardano'], ['👁️', 'occhio'], ['👅', 'lingua'],
      ['👄', 'bocca labbra'], ['👶', 'neonato bambino'], ['🧒', 'bambino'],
      ['👦', 'ragazzo'], ['👧', 'ragazza'], ['🧑', 'persona'],
      ['👱', 'persona bionda'], ['👨', 'uomo'], ['🧔', 'uomo con barba'],
      ['👩', 'donna'], ['🧓', 'persona anziana'], ['👴', 'uomo anziano nonno'],
      ['👵', 'donna anziana nonna'], ['🙍', 'persona imbronciata'], ['🙎', 'persona con broncio'],
      ['🙅', 'gesto di rifiuto no'], ['🙆', 'gesto ok va bene'], ['💁', 'persona alla reception informazioni'],
      ['🙋', 'persona che alza la mano'], ['🧏', 'persona sorda'], ['🙇', 'persona che si inchina scuse'],
      ['🤦', 'persona che si copre la faccia'], ['🤷', 'persona che alza le spalle boh'], ['👮', 'poliziotto'],
      ['🕵️', 'detective investigatore'], ['💂', 'guardia'], ['🥷', 'ninja'],
      ['👷', 'operaio edile muratore con casco'], ['🧑‍🏭', 'operaio di fabbrica'], ['🧑‍🔧', 'meccanico'],
      ['🧑‍🌾', 'contadino agricoltore'], ['🧑‍🍳', 'cuoco chef'], ['🧑‍⚕️', 'medico dottore'],
      ['🧑‍🏫', 'insegnante professore'], ['🧑‍🎓', 'studente laureando'], ['🧑‍💻', 'programmatore al computer'],
      ['🧑‍🚒', 'pompiere vigile del fuoco'], ['🧑‍✈️', 'pilota'], ['🧑‍🚀', 'astronauta'],
      ['🧑‍🎨', 'artista pittore'], ['🧑‍🎤', 'cantante'], ['👰', 'sposa'],
      ['🤵', 'sposo in smoking'], ['🦸', 'supereroe'], ['🦹', 'supercattivo'],
      ['🧙', 'mago'], ['🧚', 'fata'], ['🧛', 'vampiro'],
      ['🧜', 'sirena'], ['🧝', 'elfo'], ['🧞', 'genio della lampada'],
      ['🧟', 'zombie'], ['💆', 'massaggio'], ['💇', 'taglio di capelli parrucchiere'],
      ['🚶', 'persona che cammina'], ['🧍', 'persona in piedi'], ['🧎', 'persona inginocchiata'],
      ['🏃', 'persona che corre corsa'], ['💃', 'donna che balla danza'], ['🕺', 'uomo che balla'],
      ['👯', 'persone in festa con orecchie da coniglio'], ['🧖', 'sauna relax'], ['🧗', 'arrampicata scalata'],
      ['🏋️', 'sollevamento pesi palestra'], ['🚴', 'ciclista bicicletta'], ['🚵', 'mountain bike'],
      ['🤸', 'ruota ginnastica'], ['🤼', 'lotta wrestling'], ['🤽', 'pallanuoto'],
      ['🤾', 'pallamano'], ['🤹', 'giocoliere'], ['🧘', 'yoga meditazione'],
      ['🛀', 'bagno nella vasca'], ['🛌', 'persona a letto che dorme']
    ]
  },
  {
    id: 'cuori-simboli', name: 'Cuori e simboli', icon: '❤️',
    emojis: [
      ['❤️', 'cuore rosso amore'], ['🧡', 'cuore arancione'], ['💛', 'cuore giallo'],
      ['💚', 'cuore verde'], ['💙', 'cuore blu'], ['💜', 'cuore viola'],
      ['🖤', 'cuore nero'], ['🤍', 'cuore bianco'], ['🤎', 'cuore marrone'],
      ['💔', 'cuore spezzato'], ['❣️', 'cuore esclamativo'], ['💕', 'due cuori'],
      ['💞', 'cuori che girano'], ['💓', 'cuore che batte'], ['💗', 'cuore che cresce'],
      ['💖', 'cuore scintillante'], ['💘', 'cuore con freccia cupido'], ['💝', 'cuore con fiocco regalo'],
      ['💟', 'decorazione a cuore'], ['☮️', 'simbolo della pace'], ['✝️', 'croce cristiana'],
      ['☪️', 'mezzaluna e stella islam'], ['🕉️', 'simbolo om'], ['☸️', 'ruota del dharma'],
      ['✡️', 'stella di davide'], ['🔯', 'stella a sei punte'], ['🕎', 'menorah candelabro'],
      ['☯️', 'yin e yang'], ['☦️', 'croce ortodossa'], ['🛐', 'luogo di culto preghiera'],
      ['⛎', 'ofiuco'], ['♈', 'ariete segno zodiacale'], ['♉', 'toro segno zodiacale'],
      ['♊', 'gemelli segno zodiacale'], ['♋', 'cancro segno zodiacale'], ['♌', 'leone segno zodiacale'],
      ['♍', 'vergine segno zodiacale'], ['♎', 'bilancia segno zodiacale'], ['♏', 'scorpione segno zodiacale'],
      ['♐', 'sagittario segno zodiacale'], ['♑', 'capricorno segno zodiacale'], ['♒', 'acquario segno zodiacale'],
      ['♓', 'pesci segno zodiacale'], ['🆔', 'pulsante id'], ['⚛️', 'simbolo dell atomo'],
      ['🉑', 'ideogramma accettabile'], ['☢️', 'simbolo radioattivo'], ['☣️', 'simbolo rischio biologico'],
      ['📴', 'telefono spento'], ['📳', 'vibrazione'], ['🈶', 'ideogramma a pagamento'],
      ['🈚', 'ideogramma gratuito'], ['🈸', 'ideogramma domanda'], ['🈺', 'ideogramma aperto'],
      ['🈷️', 'ideogramma mensile'], ['✴️', 'asterisco a otto punte'], ['🆚', 'pulsante vs contro'],
      ['💮', 'fiore bianco'], ['🉐', 'ideogramma affare'], ['㊙️', 'ideogramma segreto'],
      ['㊗️', 'ideogramma congratulazioni'], ['🈴', 'ideogramma sufficienza'], ['🈵', 'ideogramma pieno'],
      ['🈹', 'ideogramma sconto'], ['🈲', 'ideogramma vietato'], ['🅰️', 'gruppo sanguigno a'],
      ['🅱️', 'gruppo sanguigno b'], ['🆎', 'gruppo sanguigno ab'], ['🆑', 'pulsante cl cancella'],
      ['🅾️', 'gruppo sanguigno zero'], ['🆘', 'pulsante sos aiuto'], ['❌', 'ics rossa divieto errore'],
      ['⭕', 'cerchio rosso'], ['🛑', 'segnale di stop'], ['⛔', 'divieto di accesso'],
      ['📛', 'targhetta con nome'], ['🚫', 'vietato proibito'], ['💯', 'cento punti perfetto'],
      ['💢', 'simbolo di rabbia'], ['♨️', 'sorgente termale'], ['🚷', 'vietato ai pedoni'],
      ['🚯', 'vietato gettare rifiuti'], ['🚳', 'vietato alle biciclette'], ['🚱', 'acqua non potabile'],
      ['🔞', 'vietato ai minori di 18 anni'], ['📵', 'vietato usare il telefono'], ['🚭', 'vietato fumare'],
      ['❗', 'punto esclamativo rosso'], ['❕', 'punto esclamativo bianco'], ['❓', 'punto interrogativo rosso domanda'],
      ['❔', 'punto interrogativo bianco'], ['‼️', 'doppio punto esclamativo'], ['⁉️', 'punto esclamativo e interrogativo'],
      ['🔅', 'luminosita bassa'], ['🔆', 'luminosita alta'], ['〽️', 'simbolo di inizio parte'],
      ['⚠️', 'avviso attenzione pericolo'], ['🔱', 'tridente'], ['⚜️', 'giglio araldico'],
      ['♻️', 'simbolo del riciclo'], ['✅', 'spunta verde conferma fatto'], ['🟢', 'cerchio verde via libera'],
      ['🔵', 'cerchio blu'], ['🟡', 'cerchio giallo'], ['🟠', 'cerchio arancione'],
      ['🔴', 'cerchio rosso'], ['⚪', 'cerchio bianco'], ['⚫', 'cerchio nero'],
      ['🟣', 'cerchio viola'], ['🟤', 'cerchio marrone'], ['🔺', 'triangolo rosso in alto'],
      ['🔻', 'triangolo rosso in basso'], ['💠', 'rombo con punto'], ['🔘', 'pulsante radio'],
      ['🔳', 'quadrato bianco con contorno'], ['🔲', 'quadrato nero con contorno'], ['🏁', 'bandiera a scacchi traguardo'],
      ['🚩', 'bandiera rossa segnalazione'], ['🏴', 'bandiera nera'], ['🏳️', 'bandiera bianca resa pace']
    ]
  },
  {
    id: 'animali-natura', name: 'Animali e natura', icon: '🐶',
    emojis: [
      ['🐶', 'cane cagnolino'], ['🐱', 'gatto'], ['🐭', 'topo'],
      ['🐹', 'criceto'], ['🐰', 'coniglio'], ['🦊', 'volpe'],
      ['🦝', 'procione'], ['🐻', 'orso'], ['🐼', 'panda'],
      ['🦩', 'fenicottero'], ['🐨', 'koala'], ['🐯', 'tigre'],
      ['🦁', 'leone'], ['🐮', 'mucca'], ['🐷', 'maiale maialino'],
      ['🐽', 'muso di maiale'], ['🐸', 'rana'], ['🐵', 'scimmia'],
      ['🙈', 'scimmia che non vede'], ['🙉', 'scimmia che non sente'], ['🙊', 'scimmia che non parla'],
      ['🐒', 'scimmia scimmietta'], ['🐔', 'gallina pollo'], ['🐧', 'pinguino'],
      ['🐦', 'uccello'], ['🐤', 'pulcino'], ['🦆', 'papera anatra'],
      ['🦅', 'aquila'], ['🦉', 'gufo civetta'], ['🦇', 'pipistrello'],
      ['🐺', 'lupo'], ['🐗', 'cinghiale'], ['🐴', 'cavallo'],
      ['🦄', 'unicorno'], ['🐝', 'ape'], ['🐛', 'bruco'],
      ['🦋', 'farfalla'], ['🐌', 'lumaca chiocciola'], ['🐞', 'coccinella'],
      ['🐜', 'formica'], ['🦟', 'zanzara'], ['🦗', 'grillo'],
      ['🕷️', 'ragno'], ['🦂', 'scorpione'], ['🐢', 'tartaruga'],
      ['🐍', 'serpente'], ['🦎', 'lucertola'], ['🦖', 'tirannosauro dinosauro'],
      ['🦕', 'dinosauro dal collo lungo'], ['🐙', 'polpo'], ['🦑', 'calamaro'],
      ['🦐', 'gambero'], ['🦞', 'aragosta'], ['🦀', 'granchio'],
      ['🐡', 'pesce palla'], ['🐠', 'pesce tropicale'], ['🐟', 'pesce'],
      ['🐬', 'delfino'], ['🐳', 'balena'], ['🐋', 'balena grande'],
      ['🦈', 'squalo'], ['🐊', 'coccodrillo'], ['🐅', 'tigre del bengala'],
      ['🐆', 'leopardo'], ['🦓', 'zebra'], ['🦍', 'gorilla'],
      ['🦧', 'orango'], ['🐘', 'elefante'], ['🦛', 'ippopotamo'],
      ['🦏', 'rinoceronte'], ['🐪', 'cammello dromedario'], ['🐫', 'cammello'],
      ['🦒', 'giraffa'], ['🦘', 'canguro'], ['🐃', 'bufalo'],
      ['🐂', 'bue'], ['🐄', 'mucca da latte'], ['🐎', 'cavallo da corsa'],
      ['🐖', 'maiale suino'], ['🐏', 'montone ariete'], ['🐑', 'pecora'],
      ['🦙', 'lama'], ['🐐', 'capra'], ['🦌', 'cervo'],
      ['🐕', 'cane adulto'], ['🐩', 'barboncino'], ['🦮', 'cane guida'],
      ['🐈', 'gatto adulto'], ['🐓', 'gallo'], ['🦃', 'tacchino'],
      ['🦚', 'pavone'], ['🦜', 'pappagallo'], ['🦢', 'cigno'],
      ['🕊️', 'colomba pace'], ['🐇', 'coniglio veloce'], ['🦨', 'puzzola'],
      ['🦡', 'tasso'], ['🦦', 'lontra'], ['🦥', 'bradipo'],
      ['🐁', 'topolino'], ['🐀', 'ratto'], ['🐿️', 'scoiattolo'],
      ['🦔', 'riccio porcospino'], ['🐾', 'impronte di zampe'], ['🐉', 'drago'],
      ['🐲', 'faccia di drago'], ['🌵', 'cactus'], ['🎄', 'albero di natale'],
      ['🌲', 'albero sempreverde pino'], ['🌳', 'albero foglie'], ['🌴', 'palma'],
      ['🌱', 'germoglio piantina'], ['🌿', 'erba aromatica foglie'], ['☘️', 'trifoglio'],
      ['🍀', 'quadrifoglio portafortuna'], ['🎍', 'decorazione di pino'], ['🎋', 'albero dei desideri tanabata'],
      ['🍂', 'foglie cadute autunno'], ['🍁', 'foglia di acero'], ['🍄', 'fungo'],
      ['🌾', 'spiga di riso grano'], ['💐', 'mazzo di fiori bouquet'], ['🌷', 'tulipano'],
      ['🌹', 'rosa fiore'], ['🥀', 'fiore appassito'], ['🌺', 'ibisco'],
      ['🌸', 'fiore di ciliegio'], ['🌼', 'fiore giallo margherita'], ['🌻', 'girasole'],
      ['🌞', 'sole con faccia'], ['🌝', 'luna piena con faccia'], ['🌛', 'primo quarto di luna'],
      ['🌜', 'ultimo quarto di luna'], ['🌚', 'luna nuova con faccia'], ['🌕', 'luna piena'],
      ['🌖', 'luna calante'], ['🌗', 'ultimo quarto'], ['🌘', 'luna crescente calante'],
      ['🌑', 'luna nuova'], ['🌓', 'primo quarto'], ['🌒', 'luna crescente'],
      ['🌔', 'luna gibbosa crescente'], ['🌙', 'mezzaluna'], ['🌎', 'terra americhe globo'],
      ['🌍', 'terra europa africa globo mondo'], ['🌏', 'terra asia oceania globo'], ['⭐', 'stella'],
      ['🌟', 'stella luminosa'], ['💫', 'stordimento stelle'], ['✨', 'scintille brillantini'],
      ['☄️', 'cometa'], ['☀️', 'sole'], ['⛅', 'sole dietro nuvola'],
      ['☁️', 'nuvola'], ['🌧️', 'nuvola con pioggia'], ['⛈️', 'temporale fulmini'],
      ['🌩️', 'nuvola con fulmine'], ['🌨️', 'nuvola con neve'], ['❄️', 'fiocco di neve'],
      ['☃️', 'pupazzo di neve'], ['⛄', 'pupazzo di neve senza neve'], ['🌬️', 'vento che soffia'],
      ['💨', 'aria veloce corsa'], ['🌪️', 'tornado'], ['🌫️', 'nebbia'],
      ['🌊', 'onda del mare'], ['💧', 'goccia di acqua'], ['💦', 'gocce di sudore acqua'],
      ['☔', 'ombrello con pioggia'], ['🔥', 'fuoco fiamma']
    ]
  },
  {
    id: 'cibo', name: 'Cibo', icon: '🍕',
    emojis: [
      ['🍇', 'uva'], ['🍈', 'melone'], ['🍉', 'anguria cocomero'],
      ['🍊', 'mandarino arancia'], ['🍋', 'limone'], ['🍌', 'banana'],
      ['🍍', 'ananas'], ['🥭', 'mango'], ['🍎', 'mela rossa'],
      ['🍏', 'mela verde'], ['🍐', 'pera'], ['🍑', 'pesca'],
      ['🍒', 'ciliegie'], ['🍓', 'fragola'], ['🫐', 'mirtilli'],
      ['🥝', 'kiwi'], ['🍅', 'pomodoro'], ['🫒', 'olive'],
      ['🥥', 'cocco'], ['🥑', 'avocado'], ['🍆', 'melanzana'],
      ['🥔', 'patata'], ['🥕', 'carota'], ['🌽', 'pannocchia mais'],
      ['🌶️', 'peperoncino piccante'], ['🫑', 'peperone'], ['🥒', 'cetriolo'],
      ['🥬', 'verdura a foglia lattuga'], ['🥦', 'broccoli'], ['🧄', 'aglio'],
      ['🧅', 'cipolla'], ['🍄', 'fungo champignon'], ['🥜', 'arachidi noccioline'],
      ['🌰', 'castagna'], ['🍞', 'pane'], ['🥐', 'cornetto croissant'],
      ['🥖', 'baguette pane francese'], ['🫓', 'piadina focaccia'], ['🥨', 'pretzel salatino'],
      ['🥯', 'bagel ciambella di pane'], ['🥞', 'pancake frittelle'], ['🧇', 'waffle cialda'],
      ['🧀', 'formaggio'], ['🍖', 'carne con osso'], ['🍗', 'coscia di pollo'],
      ['🥩', 'bistecca carne'], ['🥓', 'pancetta bacon'], ['🍔', 'hamburger panino'],
      ['🍟', 'patatine fritte'], ['🍕', 'pizza'], ['🌭', 'hot dog'],
      ['🥪', 'sandwich tramezzino'], ['🌮', 'taco messicano'], ['🌯', 'burrito'],
      ['🫔', 'tamale'], ['🥙', 'panino ripieno kebab'], ['🧆', 'falafel polpette'],
      ['🥚', 'uovo'], ['🍳', 'uovo fritto in padella colazione'], ['🥘', 'paella padella di cibo'],
      ['🍲', 'pentola di cibo zuppa'], ['🫕', 'fonduta'], ['🥣', 'ciotola con cucchiaio'],
      ['🥗', 'insalata'], ['🍿', 'popcorn'], ['🧈', 'burro'],
      ['🧂', 'sale saliera'], ['🥫', 'cibo in scatola conserva'], ['🍱', 'bento giapponese'],
      ['🍘', 'galletta di riso'], ['🍙', 'onigiri polpetta di riso'], ['🍚', 'riso cotto'],
      ['🍛', 'riso al curry'], ['🍜', 'ciotola di noodles ramen'], ['🍝', 'spaghetti pasta'],
      ['🍠', 'patata dolce arrostita'], ['🍢', 'oden spiedino giapponese'], ['🍣', 'sushi'],
      ['🍤', 'gambero fritto'], ['🍥', 'rotolo di pesce naruto'], ['🥮', 'dolce della luna'],
      ['🍡', 'dango spiedino dolce'], ['🥟', 'raviolo dumpling'], ['🥠', 'biscotto della fortuna'],
      ['🥡', 'scatola da asporto'], ['🦀', 'granchio cotto'], ['🍦', 'gelato cono soft'],
      ['🍧', 'granita'], ['🍨', 'coppa di gelato'], ['🍩', 'ciambella donut'],
      ['🍪', 'biscotto cookie'], ['🎂', 'torta di compleanno'], ['🍰', 'fetta di torta'],
      ['🧁', 'cupcake dolcetto'], ['🥧', 'torta crostata'], ['🍫', 'cioccolato tavoletta'],
      ['🍬', 'caramella'], ['🍭', 'lecca lecca'], ['🍮', 'budino crema'],
      ['🍯', 'miele vasetto'], ['🍼', 'biberon latte'], ['🥛', 'bicchiere di latte'],
      ['☕', 'caffe tazza calda te'], ['🫖', 'teiera'], ['🍵', 'tazza di te verde'],
      ['🍶', 'sake bottiglia giapponese'], ['🍾', 'bottiglia di spumante brindisi'], ['🍷', 'bicchiere di vino'],
      ['🍸', 'cocktail'], ['🍹', 'cocktail tropicale'], ['🍺', 'birra boccale'],
      ['🍻', 'boccali di birra brindisi'], ['🥂', 'calici brindisi cin cin'], ['🥃', 'bicchiere di whisky'],
      ['🍽️', 'piatto con posate ristorante'], ['🍴', 'forchetta e coltello'], ['🥄', 'cucchiaio'],
      ['🔪', 'coltello da cucina'], ['🏺', 'anfora olio']
    ]
  },
  {
    id: 'attivita-sport', name: 'Attività e sport', icon: '⚽',
    emojis: [
      ['⚽', 'calcio pallone'], ['🏀', 'basket pallacanestro'], ['🏈', 'football americano'],
      ['⚾', 'baseball'], ['🥎', 'softball'], ['🎾', 'tennis'],
      ['🏐', 'pallavolo'], ['🏉', 'rugby'], ['🥏', 'frisbee disco volante'],
      ['🎱', 'biliardo palla otto'], ['🪀', 'yo-yo'], ['🏓', 'ping pong racchetta'],
      ['🏸', 'badminton volano'], ['🏒', 'hockey su ghiaccio'], ['🏑', 'hockey su prato'],
      ['🥍', 'lacrosse'], ['🏏', 'cricket'], ['🥅', 'porta rete gol'],
      ['⛳', 'golf bandierina buca'], ['🪁', 'aquilone'], ['🏹', 'arco e freccia tiro con arco'],
      ['🎣', 'pesca canna da pesca'], ['🤿', 'maschera da sub immersioni'], ['🥊', 'guantone da boxe pugilato'],
      ['🥋', 'divisa arti marziali karate'], ['🎽', 'maglia da corsa atletica'], ['🛹', 'skateboard'],
      ['🛼', 'pattini a rotelle'], ['🛷', 'slitta'], ['⛸️', 'pattini da ghiaccio'],
      ['🥌', 'curling'], ['🎿', 'sci'], ['⛷️', 'sciatore'],
      ['🏂', 'snowboard'], ['🪂', 'paracadute'], ['🏋️', 'pesi palestra'],
      ['🤼', 'lotta'], ['🤸', 'ginnastica ruota'], ['⛹️', 'persona che palleggia basket'],
      ['🤺', 'scherma'], ['🤾', 'pallamano'], ['🏌️', 'golfista'],
      ['🏇', 'ippica cavallo da corsa fantino'], ['🧘', 'yoga meditazione'], ['🏄', 'surf'],
      ['🏊', 'nuoto nuotatore'], ['🤽', 'pallanuoto'], ['🚣', 'canottaggio barca a remi'],
      ['🧗', 'arrampicata'], ['🚵', 'mountain bike'], ['🚴', 'ciclismo bicicletta'],
      ['🏆', 'trofeo coppa vincita'], ['🥇', 'medaglia d oro primo posto'], ['🥈', 'medaglia d argento secondo posto'],
      ['🥉', 'medaglia di bronzo terzo posto'], ['🏅', 'medaglia sportiva'], ['🎖️', 'medaglia militare'],
      ['🏵️', 'rosetta decorazione'], ['🎗️', 'nastro commemorativo'], ['🎫', 'biglietto'],
      ['🎟️', 'biglietti di ingresso'], ['🎪', 'circo tendone'], ['🤹', 'giocoliere'],
      ['🎭', 'maschere teatro'], ['🩰', 'scarpette da danza balletto'], ['🎨', 'tavolozza arte pittura'],
      ['🎬', 'ciak cinema film'], ['🎤', 'microfono canto karaoke'], ['🎧', 'cuffie musica'],
      ['🎼', 'spartito musica'], ['🎹', 'pianoforte tastiera'], ['🥁', 'batteria tamburo'],
      ['🪘', 'tamburo lungo'], ['🎷', 'sassofono'], ['🎺', 'tromba'],
      ['🪗', 'fisarmonica'], ['🎸', 'chitarra'], ['🪕', 'banjo'],
      ['🎻', 'violino'], ['🎲', 'dado gioco'], ['♟️', 'pedone scacchi'],
      ['🎯', 'bersaglio freccette centro'], ['🎳', 'bowling'], ['🎮', 'videogioco controller'],
      ['🕹️', 'joystick arcade'], ['🎰', 'slot machine gioco d azzardo'], ['🧩', 'puzzle pezzo'],
      ['🧸', 'orsacchiotto peluche'], ['🪅', 'pignatta festa'], ['🪩', 'palla da discoteca specchi'],
      ['♠️', 'seme di picche carte'], ['♥️', 'seme di cuori carte'], ['♦️', 'seme di quadri carte'],
      ['♣️', 'seme di fiori carte'], ['🃏', 'jolly carta'], ['🀄', 'tessera mahjong drago rosso'],
      ['🎴', 'carte fiorite hanafuda']
    ]
  },
  {
    id: 'oggetti', name: 'Oggetti', icon: '🔧',
    emojis: [
      ['⌚', 'orologio da polso'], ['📱', 'telefono cellulare smartphone'], ['📲', 'telefono con freccia chiamata'],
      ['💻', 'computer portatile laptop'], ['⌨️', 'tastiera computer'], ['🖥️', 'computer da scrivania monitor'],
      ['🖨️', 'stampante'], ['🖱️', 'mouse computer'], ['🖲️', 'trackball'],
      ['🕹️', 'joystick'], ['💽', 'minidisc disco'], ['💾', 'floppy disk salvataggio'],
      ['💿', 'cd disco ottico'], ['📀', 'dvd'], ['📼', 'videocassetta vhs'],
      ['📷', 'fotocamera macchina fotografica'], ['📸', 'fotocamera con flash'], ['📹', 'videocamera'],
      ['🎥', 'cinepresa cinema'], ['📽️', 'proiettore cinematografico'], ['🎞️', 'pellicola film'],
      ['📞', 'ricevitore telefono'], ['☎️', 'telefono fisso'], ['📟', 'cercapersone'],
      ['📠', 'fax'], ['📺', 'televisione tv'], ['📻', 'radio'],
      ['🎙️', 'microfono da studio'], ['🎚️', 'cursore livelli audio'], ['🎛️', 'manopole di controllo mixer'],
      ['🧭', 'bussola'], ['⏱️', 'cronometro'], ['⏲️', 'timer'],
      ['⏰', 'sveglia orologio'], ['🕰️', 'orologio da mensola'], ['⌛', 'clessidra finita'],
      ['⏳', 'clessidra in corso'], ['📡', 'antenna satellitare parabola'], ['🔋', 'batteria carica'],
      ['🔌', 'spina elettrica'], ['💡', 'lampadina idea'], ['🔦', 'torcia'],
      ['🕯️', 'candela'], ['🪔', 'lampada a olio'], ['🧯', 'estintore'],
      ['🛢️', 'bidone di petrolio'], ['💸', 'soldi con ali'], ['💵', 'banconota dollaro'],
      ['💴', 'banconota yen'], ['💶', 'banconota euro soldi'], ['💷', 'banconota sterlina'],
      ['🪙', 'moneta'], ['💰', 'sacco di soldi ricchezza'], ['💳', 'carta di credito'],
      ['💎', 'gemma diamante'], ['⚖️', 'bilancia giustizia'], ['🦯', 'bastone per ciechi'],
      ['🪜', 'scala a pioli'], ['🧰', 'cassetta degli attrezzi'], ['🔧', 'chiave inglese attrezzo'],
      ['🔨', 'martello'], ['⚒️', 'martello e piccone'], ['🛠️', 'martello e chiave inglese'],
      ['⛏️', 'piccone'], ['🪓', 'ascia accetta'], ['🪚', 'sega da falegname'],
      ['🔩', 'bullone e vite'], ['⚙️', 'ingranaggio'], ['🗜️', 'morsetto'],
      ['🧱', 'mattone muro'], ['⛓️', 'catene'], ['🧲', 'magnete calamita'],
      ['🔫', 'pistola ad acqua'], ['💣', 'bomba'], ['🧨', 'dinamite petardo'],
      ['🔪', 'coltello'], ['🗡️', 'pugnale'], ['⚔️', 'spade incrociate'],
      ['🛡️', 'scudo'], ['🚬', 'sigaretta fumo'], ['⚰️', 'bara'],
      ['🪦', 'lapide'], ['⚱️', 'urna funeraria'], ['🏺', 'anfora vaso'],
      ['🔮', 'sfera di cristallo magia'], ['📿', 'rosario collana di preghiera'], ['🧿', 'occhio di allah amuleto'],
      ['💈', 'insegna barbiere'], ['⚗️', 'alambicco chimica'], ['🔭', 'telescopio'],
      ['🔬', 'microscopio scienza'], ['🕳️', 'buco'], ['🩹', 'cerotto adesivo'],
      ['🩺', 'stetoscopio medico'], ['💊', 'pillola medicina'], ['💉', 'siringa iniezione vaccino'],
      ['🩸', 'goccia di sangue'], ['🧬', 'dna genetica'], ['🦠', 'microbo virus batterio'],
      ['🧫', 'piastra di petri laboratorio'], ['🧪', 'provetta esperimento'], ['🌡️', 'termometro temperatura'],
      ['🧹', 'scopa pulizie'], ['🧺', 'cesto'], ['🧻', 'rotolo di carta'],
      ['🚽', 'water gabinetto'], ['🚰', 'acqua potabile rubinetto'], ['🚿', 'doccia'],
      ['🛁', 'vasca da bagno'], ['🪥', 'spazzolino denti'], ['🪒', 'rasoio'],
      ['🧽', 'spugna'], ['🧴', 'flacone lozione shampoo'], ['🛎️', 'campanello di servizio hotel'],
      ['🔑', 'chiave'], ['🗝️', 'chiave antica'], ['🚪', 'porta'],
      ['🪑', 'sedia'], ['🛋️', 'divano lampada soggiorno'], ['🛏️', 'letto'],
      ['🛌', 'persona a letto'], ['🧸', 'orsacchiotto'], ['🖼️', 'quadro cornice'],
      ['🛍️', 'borse della spesa shopping'], ['🛒', 'carrello della spesa'], ['🎁', 'regalo pacchetto'],
      ['🎈', 'palloncino'], ['🎏', 'bandiere a forma di carpa'], ['🎀', 'fiocco nastro'],
      ['🎊', 'palla di coriandoli festa'], ['🎉', 'coriandoli festa party'], ['🎎', 'bambole giapponesi'],
      ['🏮', 'lanterna rossa izakaya'], ['🎐', 'campana a vento'], ['🧧', 'busta rossa fortuna'],
      ['✉️', 'busta lettera'], ['📩', 'busta con freccia email'], ['📨', 'posta in arrivo'],
      ['📧', 'email e-mail'], ['💌', 'lettera d amore'], ['📥', 'posta in arrivo casella'],
      ['📤', 'posta in uscita'], ['📦', 'pacco spedizione'], ['🏷️', 'etichetta prezzo'],
      ['📪', 'cassetta della posta chiusa'], ['📫', 'cassetta della posta con bandierina'], ['📮', 'cassetta postale'],
      ['📜', 'pergamena rotolo'], ['📃', 'pagina con piega documento'], ['📄', 'pagina documento'],
      ['📑', 'segnalibri schede'], ['🧾', 'scontrino ricevuta'], ['📊', 'grafico a barre'],
      ['📈', 'grafico in crescita'], ['📉', 'grafico in calo'], ['🗒️', 'blocco note a spirale'],
      ['🗓️', 'calendario a spirale'], ['📆', 'calendario da strappo'], ['📅', 'calendario data'],
      ['🗑️', 'cestino rifiuti'], ['🗳️', 'urna elettorale voto'], ['✏️', 'matita'],
      ['✒️', 'pennino penna stilografica'], ['🖋️', 'penna stilografica'], ['🖊️', 'penna a sfera'],
      ['🖌️', 'pennello pittura'], ['🖍️', 'pastello a cera'], ['📝', 'nota appunto promemoria'],
      ['✂️', 'forbici taglio'], ['📌', 'puntina'], ['📍', 'segnaposto posizione'],
      ['📎', 'graffetta'], ['🖇️', 'graffette collegate'], ['📏', 'righello'],
      ['📐', 'squadra triangolo'], ['🧷', 'spilla da balia'], ['🧵', 'filo cucito'],
      ['🪡', 'ago da cucito'], ['🧶', 'gomitolo di lana'], ['🔐', 'lucchetto con chiave'],
      ['🔒', 'lucchetto chiuso'], ['🔓', 'lucchetto aperto'], ['🔏', 'lucchetto con penna'],
      ['🔎', 'lente di ingrandimento cerca'], ['🔍', 'lente di ingrandimento'], ['🕯️', 'candela luce'],
      ['📚', 'libri'], ['📖', 'libro aperto lettura'], ['🔖', 'segnalibro'],
      ['🧮', 'abaco calcolo'], ['🎓', 'cappello da laurea'], ['🏫', 'scuola edificio'],
      ['✈️', 'aereo viaggio'], ['🚗', 'automobile macchina'], ['🚕', 'taxi'],
      ['🚌', 'autobus pullman'], ['🚑', 'ambulanza'], ['🚒', 'camion dei pompieri'],
      ['🚓', 'auto della polizia'], ['🚚', 'camion furgone consegne'], ['🚛', 'camion articolato tir'],
      ['🚜', 'trattore'], ['🏎️', 'auto da corsa formula'], ['🚲', 'bicicletta bici'],
      ['🛵', 'motorino scooter vespa'], ['🏍️', 'motocicletta moto'], ['🚂', 'locomotiva treno'],
      ['🚆', 'treno'], ['🚢', 'nave'], ['⛵', 'barca a vela'],
      ['🚀', 'razzo spazio lancio'], ['🛰️', 'satellite'], ['🛸', 'ufo disco volante'],
      ['🚁', 'elicottero'], ['⛽', 'pompa di benzina distributore'], ['🚧', 'barriera lavori in corso cantiere'],
      ['🚦', 'semaforo verticale'], ['🚥', 'semaforo orizzontale'], ['🗺️', 'mappa del mondo'],
      ['🗿', 'statua moai isola di pasqua'], ['🏠', 'casa'], ['🏡', 'casa con giardino'],
      ['🏢', 'edificio uffici palazzo'], ['🏭', 'fabbrica industria'], ['🏰', 'castello'],
      ['🏯', 'castello giapponese'], ['🏟️', 'stadio'], ['🎡', 'ruota panoramica'],
      ['🎢', 'montagne russe'], ['🎠', 'cavallo da giostra carosello'], ['⛲', 'fontana'],
      ['⛱️', 'ombrellone da spiaggia'], ['🏖️', 'spiaggia con ombrellone'], ['🏝️', 'isola deserta'],
      ['🏜️', 'deserto'], ['🌋', 'vulcano'], ['⛰️', 'montagna'],
      ['🏔️', 'montagna innevata'], ['🗻', 'monte fuji'], ['🏕️', 'campeggio tenda'],
      ['🛤️', 'binari ferrovia'], ['🛣️', 'autostrada strada'], ['🌅', 'alba sul mare'],
      ['🌄', 'alba sulle montagne'], ['🌇', 'tramonto in citta'], ['🌆', 'citta al crepuscolo'],
      ['🌉', 'ponte di notte'], ['🎑', 'cerimonia della luna paesaggio'], ['🌌', 'via lattea cielo stellato'],
      ['🎆', 'fuochi d artificio'], ['🎇', 'stelline scintillanti fuochi']
    ]
  }
];

// Mestieri e lavoro: la categoria in più di «Mani nel Mondo» —
// attrezzi, indumenti da lavoro e professioni.
EMOJI_CATEGORIES.push({
  id: 'mestieri-lavoro', name: 'Mestieri e lavoro', icon: '💼',
  emojis: [
    ['💼', 'valigetta lavoro ufficio'], ['🧑‍🔧', 'meccanico'], ['🧑‍🏭', 'operaio fabbrica metalmeccanico'],
    ['👷', 'operaio edile casco cantiere'], ['🧑‍🌾', 'agricoltore contadino'], ['🧑‍🍳', 'cuoco chef cucina'],
    ['🧑‍⚕️', 'medico infermiere sanita'], ['🧑‍🏫', 'insegnante scuola'], ['🧑‍💻', 'programmatore computer ufficio'],
    ['🧑‍🚒', 'pompiere vigile del fuoco'], ['🧑‍✈️', 'pilota aereo'], ['🧑‍🚀', 'astronauta'],
    ['🧑‍🎨', 'artista pittore artigiano'], ['🧑‍🔬', 'scienziato laboratorio'], ['🧑‍⚖️', 'giudice avvocato tribunale'],
    ['🕵️', 'detective investigatore'], ['👮', 'poliziotto sicurezza'], ['🥷', 'ninja'],
    ['🔧', 'chiave inglese manutenzione'], ['🔨', 'martello falegname'], ['🪚', 'sega falegname legno'],
    ['🪛', 'cacciavite'], ['🔩', 'bullone vite ferramenta'], ['⚙️', 'ingranaggio meccanica'],
    ['🧱', 'mattone muratore edilizia'], ['🏗️', 'cantiere gru edilizia'], ['🪜', 'scala lavori'],
    ['⛏️', 'piccone miniera scavo'], ['🪓', 'ascia boscaiolo'], ['🧰', 'cassetta attrezzi officina'],
    ['🗜️', 'morsetto officina'], ['🧲', 'magnete calamita'], ['🔌', 'spina elettricista corrente'],
    ['💡', 'lampadina elettricista idea'], ['🔋', 'batteria elettricita'], ['🪫', 'batteria scarica'],
    ['🧯', 'estintore sicurezza antincendio'], ['🦺', 'giubbotto di sicurezza giacca alta visibilita'],
    ['⛑️', 'casco di sicurezza elmetto'], ['🥽', 'occhiali di protezione'], ['🧤', 'guanti da lavoro'],
    ['🥾', 'scarpone stivale da lavoro'], ['🎒', 'zaino'], ['📏', 'righello misure geometra'],
    ['📐', 'squadra disegno tecnico'], ['🖊️', 'penna ufficio'], ['📎', 'graffetta ufficio'],
    ['🗂️', 'schedario archivio ufficio'], ['🗄️', 'archivio schedario'], ['🖥️', 'computer ufficio scrivania'],
    ['🖨️', 'stampante ufficio'], ['☎️', 'telefono ufficio'], ['📞', 'telefono chiamata lavoro'],
    ['📧', 'email di lavoro'], ['🗓️', 'calendario appuntamenti agenda'], ['⏰', 'sveglia orario di lavoro'],
    ['⌚', 'orologio puntualita'], ['💰', 'soldi stipendio guadagno'], ['💶', 'euro stipendio paga'],
    ['🧾', 'scontrino fattura ricevuta'], ['📊', 'grafico vendite risultati'], ['📈', 'crescita guadagni grafici'],
    ['🤝', 'accordo collaborazione stretta di mano'], ['📦', 'pacco magazzino spedizione'], ['🏭', 'fabbrica industria stabilimento'],
    ['🏬', 'grande magazzino negozio'], ['🏪', 'negozio bottega'], ['🚚', 'camion consegne logistica'],
    ['🚜', 'trattore agricoltura campi'], ['🛠️', 'attrezzi riparazione manutenzione'], ['⚒️', 'martello e piccone lavoro duro'],
    ['🪙', 'moneta pagamento'], ['💳', 'carta pagamenti'], ['🏷️', 'etichetta prezzo vendita'],
    ['🛒', 'carrello spesa commercio'], ['🧑‍💼', 'impiegato ufficio manager'], ['👨‍💼', 'uomo in ufficio dirigente'],
    ['👩‍💼', 'donna in ufficio dirigente'], ['🧑‍🏭', 'operaio fabbrica'], ['👨‍🔧', 'uomo meccanico'],
    ['👩‍🔧', 'donna meccanico'], ['👨‍🏭', 'uomo operaio fabbrica'], ['👩‍🏭', 'donna operaia fabbrica'],
    ['👨‍🌾', 'uomo contadino'], ['👩‍🌾', 'donna contadina'], ['👨‍🍳', 'uomo cuoco'],
    ['👩‍🍳', 'donna cuoca'], ['👨‍⚕️', 'uomo medico'], ['👩‍⚕️', 'donna medico'],
    ['👨‍🏫', 'uomo insegnante'], ['👩‍🏫', 'donna insegnante'], ['👨‍💻', 'uomo programmatore'],
    ['👩‍💻', 'donna programmatrice'], ['👨‍🚒', 'uomo pompiere'], ['👩‍🚒', 'donna pompiere'],
    ['👨‍✈️', 'uomo pilota'], ['👩‍✈️', 'donna pilota'], ['👨‍🎨', 'uomo artista'],
    ['👩‍🎨', 'donna artista'], ['👨‍🔬', 'uomo scienziato'], ['👩‍🔬', 'donna scienziata'],
    ['👨‍⚖️', 'uomo giudice'], ['👩‍⚖️', 'donna giudice'], ['👷‍♂️', 'uomo operaio edile'],
    ['👷‍♀️', 'donna operaia edile']
  ]
});

// Viaggi e luoghi (bandiere principali e mezzi): chiude le
// categorie richieste.
EMOJI_CATEGORIES.push({
  id: 'viaggi-luoghi', name: 'Viaggi e luoghi', icon: '✈️',
  emojis: [
    ['✈️', 'aereo viaggio volo'], ['🛫', 'aereo in partenza decollo'], ['🛬', 'aereo in arrivo atterraggio'],
    ['🪂', 'paracadute'], ['💺', 'sedile aereo posto'], ['🚀', 'razzo spazio'],
    ['🛸', 'ufo'], ['🚁', 'elicottero'], ['🛶', 'canoa'],
    ['⛵', 'barca a vela mare'], ['🚤', 'motoscafo'], ['🛥️', 'yacht barca a motore'],
    ['🚢', 'nave crociera'], ['⚓', 'ancora porto mare'], ['⛽', 'benzina distributore viaggio'],
    ['🚗', 'auto viaggio strada'], ['🚙', 'suv fuoristrada'], ['🚕', 'taxi'],
    ['🚌', 'autobus viaggio'], ['🚎', 'filobus'], ['🚐', 'minibus furgone'],
    ['🚚', 'camion trasporto'], ['🚆', 'treno viaggio'], ['🚄', 'treno ad alta velocita'],
    ['🚇', 'metropolitana metro'], ['🚊', 'tram'], ['🚉', 'stazione ferroviaria'],
    ['🚲', 'bicicletta giro'], ['🛵', 'motorino giro citta'], ['🏍️', 'moto viaggio'],
    ['🛺', 'risciò tuk tuk'], ['🚦', 'semaforo strada'], ['🗺️', 'mappa viaggio itinerario'],
    ['🧭', 'bussola orientamento viaggio'], ['🏖️', 'spiaggia vacanza mare'], ['🏝️', 'isola vacanza'],
    ['🏜️', 'deserto viaggio'], ['🌋', 'vulcano'], ['⛰️', 'montagna escursione'],
    ['🏔️', 'montagne innevate neve'], ['🏕️', 'campeggio tenda natura'], ['🏠', 'casa'],
    ['🏡', 'casa con giardino'], ['🏨', 'hotel albergo soggiorno'], ['🏩', 'hotel amore'],
    ['🏪', 'negozio minimarket'], ['🏫', 'scuola'], ['🏢', 'palazzo uffici citta'],
    ['🏬', 'centro commerciale'], ['🏰', 'castello'], ['🏯', 'castello giapponese'],
    ['🗼', 'torre di tokyo'], ['🗽', 'statua della liberta new york america'], ['⛪', 'chiesa'],
    ['🕌', 'moschea'], ['🛕', 'tempio indu'], ['🕍', 'sinagoga'],
    ['⛩️', 'portale shintoista giappone'], ['🎡', 'ruota panoramica luna park'], ['🎢', 'montagne russe'],
    ['🌅', 'alba'], ['🌄', 'alba in montagna'], ['🌇', 'tramonto citta'],
    ['🌉', 'ponte notte'], ['🌌', 'via lattea stelle notte'], ['🇮🇹', 'bandiera italia italiano'],
    ['🇫🇷', 'bandiera francia francese'], ['🇩🇪', 'bandiera germania tedesco'], ['🇪🇸', 'bandiera spagna spagnolo'],
    ['🇬🇧', 'bandiera regno unito inglese'], ['🇺🇸', 'bandiera stati uniti america'], ['🇵🇹', 'bandiera portogallo'],
    ['🇬🇷', 'bandiera grecia'], ['🇹🇷', 'bandiera turchia'], ['🇪🇬', 'bandiera egitto'],
    ['🇲🇦', 'bandiera marocco'], ['🇧🇷', 'bandiera brasile'], ['🇦🇷', 'bandiera argentina'],
    ['🇲🇽', 'bandiera messico'], ['🇨🇳', 'bandiera cina'], ['🇯🇵', 'bandiera giappone'],
    ['🇰🇷', 'bandiera corea del sud'], ['🇮🇳', 'bandiera india'], ['🇦🇺', 'bandiera australia'],
    ['🇨🇦', 'bandiera canada'], ['🇨🇭', 'bandiera svizzera'], ['🇦🇹', 'bandiera austria'],
    ['🇧🇪', 'bandiera belgio'], ['🇳🇱', 'bandiera paesi bassi olanda'], ['🇵🇱', 'bandiera polonia'],
    ['🇺🇦', 'bandiera ucraina'], ['🇷🇴', 'bandiera romania'], ['🇦🇱', 'bandiera albania'],
    ['🌍', 'mondo europa africa'], ['🌎', 'mondo americhe'], ['🌏', 'mondo asia oceania'],
    ['🧳', 'valigia bagaglio viaggio'], ['🎒', 'zaino viaggio scuola'], ['📸', 'foto ricordo viaggio']
  ]
});

// Elenco piatto di tutte le emoji con nome e categoria.
export const ALL_EMOJIS = EMOJI_CATEGORIES.flatMap(category =>
  category.emojis.map(([emoji, name]) => ({ emoji, name, category: category.id }))
);

function foldText(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .trim();
}

// Ricerca per nome in italiano (senza accenti, per parole):
// ogni parola cercata deve comparire nel nome dell'emoji.
export function searchEmojis(query, limit = 120) {
  const words = foldText(query).split(/\s+/).filter(Boolean);
  if (!words.length) return ALL_EMOJIS.slice(0, limit);
  const found = [];
  for (const entry of ALL_EMOJIS) {
    const name = foldText(entry.name);
    if (words.every(word => name.includes(word))) {
      found.push(entry);
      if (found.length >= limit) break;
    }
  }
  return found;
}

// «Recenti» persistenti per utente: elenco di emoji usate di
// recente, dalla più recente; si appoggia a uno storage tipo
// localStorage iniettato (in app: window.localStorage).
export function emojiRecentsKey(userId) {
  return `mani-emoji-recents-${String(userId || 'locale')}`;
}

export function loadEmojiRecents(storage, userId) {
  try {
    const raw = storage?.getItem?.(emojiRecentsKey(userId));
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter(e => typeof e === 'string' && e).slice(0, EMOJI_RECENT_LIMIT) : [];
  } catch { return []; }
}

export function pushEmojiRecent(storage, userId, emoji) {
  const value = String(emoji || '');
  if (!value) return loadEmojiRecents(storage, userId);
  const next = [value, ...loadEmojiRecents(storage, userId).filter(e => e !== value)].slice(0, EMOJI_RECENT_LIMIT);
  try { storage?.setItem?.(emojiRecentsKey(userId), JSON.stringify(next)); } catch { /* storage pieno o assente: i recenti restano in memoria della sessione */ }
  return next;
}
