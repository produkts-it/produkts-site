// CHE BOTTO! — cena con delitto di Capodanno: tutti i testi (personaggi, prove, sei finali).
// Attenzione spoiler, ma non troppo: assassino, arma e Talpa li estrae a sorte il server a ogni partita.

export const ARMI = {
  pavone: { nome: "il Pavone d'Oro", breve: "Pavone d'Oro" },
  magnum: { nome: 'la magnum di spumante', breve: 'Magnum di spumante' },
  microfono: { nome: "il microfono d'epoca con la base in ghisa", breve: "Microfono d'epoca" },
};

export const FASI = ['Sala d\'attesa', 'Aperitivo', 'Round 1 · Antipasto', 'Round 2 · Primo', 'Round 3 · Secondo', 'Televoto · Dolce', 'Gran finale'];

export const PROLOGO = [
  "Signore e signori, buonasera e benvenuti a «Che botto!», la notte di San Silvestro di Rete Sfarzo, in diretta dallo Studio 1.",
  "Da ventidue edizioni la conduce lui: Corrado Splendori. Sessantadue anni dichiarati, abbronzatura di legno, un sorriso che si vede dai satelliti. Il pubblico lo adora. Chi ci lavora, un po' meno.",
  "Stasera Corrado ha promesso una sorpresa. Nel corridoio dei camerini ha detto, a voce abbastanza alta: «A mezzanotte dico tutto. Di tutti. Fatevi belli, che vi inquadro.»",
  "In studio con lui ci siete voi sei: il cast fisso. Vi conoscete da anni, vi baciate sulle guance e vi odiate con metodo.",
  "Alle 23:30 parte il filmato «Il meglio dell'anno»: quindici minuti registrati. Le telecamere si spengono. Ognuno se ne va per conto suo.",
  "Quindici minuti. In televisione possono essere un'eternità.",
];

export const DELITTO = [
  "Interrompiamo i festeggiamenti per una notizia dell'ultim'ora.",
  "Alle 23:41 Corrado Splendori è stato trovato senza vita nel Camerino 1, riverso sul tavolo del trucco, con le luci dello specchio ancora accese. Un colpo solo, alla testa, da dietro.",
  "La porta non è forzata. Conosceva chi è entrato. Gli ha pure voltato le spalle, probabilmente per guardarsi allo specchio.",
  "Per contratto la diretta non si può fermare: gli sponsor hanno già pagato. Le porte dello studio restano chiuse fino a fine serata. L'assassino è tra voi, ed è truccato benissimo.",
];

export const P = {
  dodo: {
    nome: 'Dodò Vanverini', sesso: 'F', ruolo: 'La co-conduttrice eterna',
    chi: "Quattordici edizioni accanto a Corrado e mai una frase finita: lui la interrompe sempre prima del verbo. Ha ventinove anni da quando ne aveva quarantuno.",
    vezzo: "Parla di sé in terza persona e si definisce «giovanissima» appena può.",
    addosso: 'Abito lungo di paillettes argentate.',
    segreto: "Sei la moglie di Corrado. Vi siete sposati a Las Vegas nel 2019, ubriachi ma legalmente. Stasera lui voleva annunciare il fidanzamento con Ludovica, in diretta, davanti a te. In più, da tre anni hai una storia con chef Brando.",
    dichiara: "«Dodò era nel suo camerino a fare i vocalizzi. Da sola, perché Dodò basta a sé stessa.»",
    vero: "Eri in sala costumi a girare un provino per Tele Lustro, la rete rivale. Se si viene a sapere, sei licenziata.",
    vero_in: 'in sala costumi, a girare un provino per la concorrenza',
    sa: ["Alle 23:31 hai visto Asteria infilarsi in corridoio con un faldone sotto il braccio e la faccia di chi ruba in chiesa.", "Ruggero, l'autore, deve soldi a mezza rete. L'altra metà non gli risponde più."],
    r2: "Ammetti il matrimonio di Las Vegas. Puoi piangere, ma senza rovinare il trucco. La storia con Brando negala finché puoi.",
    r3: "Confessa il provino per Tele Lustro: eri in sala costumi.",
    missione: "Fai dire a qualcuno, a tavola, la parola «giovane» riferita a te.",
    destino: "firma con Tele Lustro il 2 gennaio. Il suo primo programma si intitola «Dodò finisce la frase». Dura quattro minuti.",
  },
  ludo: {
    nome: 'Ludovica Frangipane', sesso: 'F', ruolo: "L'influencer con quattro milioni di amici",
    chi: "@ludofrangi. Vende serenità, creme e la candela solidale «Luce che Dona». È la nuova fidanzata di Corrado, lo dicono tutte le copertine che ha pagato.",
    vezzo: "Dice «letteralmente» anche quando non è letterale.",
    addosso: 'Borsetta piena di campioncini della candela «Luce che Dona», gusto vaniglia.',
    segreto: "Dei tuoi 4 milioni di follower, 3,9 sono comprati. Delle candele solidali non è arrivato un euro a nessuno. Corrado lo ha scoperto e ti ha ricattata: il fidanzamento è finto, è un contratto, e la tua percentuale va a lui.",
    dichiara: "«Ero in diretta con la mia community. Letteralmente milioni di testimoni.»",
    vero: "Eri sulla terrazza, dall'altra parte del palazzo, a comprare altri ventimila follower finti per la mezzanotte.",
    vero_in: 'in terrazza, a comprare follower finti',
    sa: ["Hai visto Brando e Dodò uscire dalla stessa dispensa. Lui aveva le paillettes sul grembiule.", "Una volta le lasagne di Brando ti hanno mandata in ospedale. Lui ti ha pagata per scrivere «esperienza indimenticabile»."],
    r2: "Ammetti che il fidanzamento era un contratto. Sostieni che «letteralmente lo fanno tutte».",
    r3: "Confessa i follower finti: eri in terrazza a comprarne altri.",
    missione: "Convinci qualcuno a dirti «sei bellissima» o «sei bravissima».",
    destino: "chiede scusa in un video senza trucco (con trucco). Guadagna un milione di follower. Stavolta veri, purtroppo.",
  },
  asteria: {
    nome: 'Asteria delle Pleiadi', sesso: 'F', ruolo: "L'astrologa della rete",
    chi: "All'anagrafe Assunta Pappalardo. Legge il futuro di dodici segni in quattro minuti, sponsor compreso. Quest'anno aveva previsto «grandi novità per i conduttori».",
    vezzo: "Dà la colpa di qualsiasi cosa a Mercurio retrogrado.",
    addosso: 'Scialle blu e fiammiferi: accende ovunque le candele alla vaniglia che le regala Ludovica.',
    segreto: "Non credi in niente. Gli oroscopi li copi ogni anno dal 2011, cambiando i segni. Corrado aveva un fuorionda in cui lo dici chiaramente e stasera voleva mandarlo in onda.",
    dichiara: "«Meditavo nel foyer. Ero in contatto con Saturno, chiedete pure a lui.»",
    vero: "Eri in redazione, al terzo piano, a fotocopiare gli oroscopi del 2011 per il segmento dopo la mezzanotte.",
    vero_in: 'in redazione, a fotocopiare gli oroscopi del 2011',
    sa: ["Katiuscia non ha mai cantato una nota. La voce vera è di tua figlia Pina, che prende quaranta euro a canzone.", "Ruggero ti ha chiesto i numeri del lotto. Quando li hai sbagliati ha pianto per davvero."],
    r2: "Ammetti il fuorionda: sì, l'hai detto. Era colpa di Mercurio.",
    r3: "Confessa le fotocopie: eri in redazione con gli oroscopi del 2011.",
    missione: "Indovina il segno zodiacale di qualcuno e fagli ammettere che «un po' ci prendi».",
    destino: "pubblica «Le stelle non esistono (ma l'ascendente sì)». È primo in classifica da dodici settimane, come previsto da nessuno.",
  },
  katiuscia: {
    nome: 'Katiuscia Bellosguardo', sesso: 'F', ruolo: 'La cantante di una canzone sola',
    chi: "Nel 2004 ha venduto due milioni di copie di «Cuore a microonde». Da allora canta «Cuore a microonde». È invitata a ogni Capodanno perché costa meno dei fuochi.",
    vezzo: "Chiude le frasi con «ding!», come nel ritornello.",
    addosso: 'Tuta intera di paillettes argentate, originale del 2004.',
    segreto: "Non hai mai cantato: la voce del disco è di Pina, la figlia di Asteria. Corrado aveva ordinato di aprirti il microfono davvero, a mezzanotte, davanti a sei milioni di persone.",
    dichiara: "«Ero alla macchinetta a prendere una tisana per le corde vocali. Ding!»",
    vero: "Eri in sala audio, all'interfono con il fonico, a supplicarlo di lasciare il playback.",
    vero_in: 'in sala audio, a supplicare il fonico di lasciare il playback',
    sa: ["Ruggero è innamorato di te dal 2004. Ti scrive canzoni. Fanno tutte rima con «Katiuscia» e nessuna ci riesce.", "Hai sentito Corrado urlare a Ludovica: «O fai la fidanzata o faccio il conto delle candele»."],
    r2: "Ammetti che stasera volevano farti cantare dal vivo e che la cosa ti terrorizzava.",
    r3: "Confessa il playback: eri in sala audio a implorare il fonico.",
    missione: "Fai canticchiare qualcosa a un altro giocatore. Una canzone qualsiasi.",
    destino: "canta dal vivo a mezzanotte e cinque. È terribile. Diventa la canzone dell'estate.",
  },
  brando: {
    nome: 'Chef Brando Mantecato', sesso: 'M', ruolo: 'Lo chef stellato (stelle sue)',
    chi: "Barba curata, avambracci tatuati con le erbe aromatiche. Firma il cenone di «Che botto!» a 400 euro a coperto. Assaggia tutto a occhi chiusi, soprattutto il conto.",
    vezzo: "Spiega la vita con la cucina: tutto va «mantecato», «sfumato» o «a fuoco lento».",
    addosso: 'Pennarello nero indelebile nel taschino: ci etichetta i contenitori.',
    segreto: "Il cenone è surgelato: 340 porzioni di lasagne del discount. Corrado ha trovato gli scatoloni e voleva mostrarli in diretta. In più, da tre anni hai una storia con Dodò, e Corrado stava per scoprirlo.",
    dichiara: "«Ero in cucina a mantecare. Un risotto non si abbandona mai, è come un figlio.»",
    vero: "Eri all'ingresso merci sul retro, a ritirare di nascosto altre sessanta lasagne surgelate.",
    vero_in: "all'ingresso merci, a ritirare lasagne surgelate",
    sa: ["Asteria ha una figlia, Pina, che ogni Capodanno entra dal retro con un microfono. Ti sei sempre chiesto perché.", "Ludovica ti ha proposto di mettere la sua candela nel dessert. Non come decorazione."],
    r2: "Ammetti che Corrado ti minacciava per una faccenda «di materie prime». La storia con Dodò negala, da gentiluomo.",
    r3: "Confessa i surgelati: eri all'ingresso merci a ritirare le lasagne.",
    missione: "Fatti fare un complimento sul cibo in tavola, come se l'avessi cucinato tu.",
    destino: "apre «Scongelo», ristorante di sola onestà. Lista d'attesa di otto mesi.",
  },
  ruggero: {
    nome: 'Ruggero Sottopancia', sesso: 'M', ruolo: "L'autore che ha scritto tutto",
    chi: "Ogni battuta di Corrado in ventidue anni l'ha scritta lui. Anche «buonasera». Non viene ringraziato nei titoli di coda, che scrive lui.",
    vezzo: "Parla in scaletta: «stacco», «pubblicità», «andiamo a nero».",
    addosso: 'Pennarello nero indelebile dietro l\'orecchio: ci corregge i copioni.',
    segreto: "Hai debiti di gioco e hai venduto il televoto del «Volto dell'Anno» per trentamila euro. Corrado aveva la ricevuta e voleva leggerla a mezzanotte, con la battuta scritta da te.",
    dichiara: "«Ero in regia a sistemare la scaletta della mezzanotte. Stacco.»",
    vero: "Eri in garage, in macchina, al telefono con la ditta del televoto per sistemare gli ultimi voti.",
    vero_in: 'in garage, al telefono con la ditta del televoto',
    sa: ["Dodò gira con una fede in una catenina, sotto il vestito. L'hai vista mentre le sistemavano il microfono.", "Hai visto arrivare in cucina scatoloni con scritto «cuocere senza scongelare»."],
    r2: "Ammetti i debiti di gioco e che Corrado ti teneva in pugno. Sul televoto resta vago.",
    r3: "Confessa il televoto truccato: eri in garage al telefono con la ditta.",
    missione: "Fai ridere tutto il tavolo con una battuta. Vale anche se ridono di te.",
    destino: "scrive la fiction sul delitto. Nei titoli di coda c'è finalmente il suo nome, scritto male.",
  },
};

// ---- Prove fisse -------------------------------------------------------------------------------------------------
export const PUBBLICHE = {
  2: [
    { id: 'agenzia', tipo: 'log', titolo: 'La serata, minuto per minuto', sub: 'Registro di messa in onda · Studio 1', righe: [
      ['23:00', 'Pubblicità. Cast libero.'], ['23:15', 'Si torna in onda: gioco del panettone. Tutti in studio.'], ['23:30', 'Parte il filmato «Il meglio dell\'anno». Cast libero.'],
      ['23:31', 'Splendori entra nel Camerino 1.'], ['23:34', 'Splendori manda un vocale al gruppo «Che botto! cast».'], ['23:41', 'Un assistente bussa, apre e urla.'], ['23:45', 'Si torna in onda. Tutti sorridono.']],
      nota: 'Dal Camerino 1 si raggiunge qualsiasi punto del palazzo in due o tre minuti.' },
    { id: 'vocale', tipo: 'vocale', titolo: "L'ultimo vocale", sub: 'Gruppo «Che botto! cast» · 23:34', da: 'Corrado Splendori', durata: '0:19',
      testo: "Amori miei, mancano ventisei minuti. Avete tutti delle facce… Ho la mia scaletta personale in tasca, sei punti, uno a testa. A mezzanotte la leggo. Chi vuole convincermi a non farlo sa dove trovarmi. Portate argomenti. O contanti." },
    { id: 'scaletta', tipo: 'mano', titolo: 'La scaletta segreta di Corrado', sub: 'Biglietto trovato nella tasca della giacca', testo: [
      'MEZZANOTTE: DICO TUTTO', '1. Una di loro è mia moglie.', '2. Quattro milioni di follower, nessun essere umano.', '3. Le stelle? Fotocopiate.', '4. Stasera il microfono è aperto per davvero.', '5. Il cenone ha il codice a barre.', '6. Il televoto l\'abbiamo già vinto: bastava pagare.', '(pausa. sorriso. fuochi.)'] },
    { id: 'oggetti', tipo: 'oggetti', titolo: 'Tre oggetti nel Camerino 1', sub: 'Fotografia della scena · Uno dei tre è l\'arma. È stato ripulito.',
      nota: 'Tutti e tre pesano abbastanza. Il referto medico arriverà più tardi.' },
  ],
  3: [
    { id: 'orologio', tipo: 'orologio', titolo: "L'orologio di Corrado", sub: 'Dati dello smartwatch al polso della vittima',
      righe: [['23:34', '96 bpm'], ['23:35', '92 bpm'], ['23:36', '141 bpm'], ['23:37', 'Nessun battito'], ['23:38', 'Hai completato i tuoi obiettivi!']], nota: "L'ora della morte è certa: le 23:37." },
  ],
  4: [
    { id: 'taccuino', tipo: 'mano', titolo: 'Il promemoria del commissario', sub: 'Appunto lasciato sul bancone del bar', testo: [
      'Hanno mentito tutti e sei sul primo alibi. Adesso ognuno ne ha un secondo, imbarazzante, e una prova che lo sostiene.', 'Cinque prove reggono. Una no.', 'Le macchine lavorano anche da sole. Mi serve la PERSONA, in quel posto, alle 23:37.'] },
  ],
};

// Referto: dipende dall'arma
export const REFERTO = {
  pavone: ['Trauma unico alla nuca, da corpo contundente pesante.', "Il margine della ferita è netto e forma un angolo retto: la parte che ha colpito ha uno spigolo.", 'Capelli asciutti. Nessun frammento di vetro.', 'Sul colletto c\'è polvere dorata, ma il paziente ne era ricoperto già prima: usava la terra abbronzante a cucchiai.'],
  magnum: ['Trauma unico alla nuca, da corpo contundente pesante.', 'Il margine della ferita è curvo e liscio, senza spigoli.', "Capelli umidi e leggermente appiccicosi, con odore dolciastro. L'oggetto era freddo e bagnato di condensa.", 'Nessuna traccia di vernice. Sul colletto c\'è polvere dorata: è la terra abbronzante del paziente.'],
  microfono: ['Trauma unico alla nuca, da corpo contundente pesante.', 'Il margine della ferita è curvo, senza spigoli.', 'Capelli asciutti. Nella ferita ci sono piccole scaglie di vernice nera e un\'ombra di ruggine.', 'Sul colletto c\'è polvere dorata: è la terra abbronzante del paziente.'],
};

// Movente: una soffiata per personaggio, affidata a qualcun altro nel Round 1
export const MOVENTE = {
  dodo: { tipo: 'carta', titolo: 'Certificato di matrimonio', sub: 'Little Chapel of Eternal Love, Las Vegas · 14 agosto 2019', testo: ['Si certifica l\'unione tra SPLENDORI Corrado e VANVERINI Donatella detta Dodò. Testimone: un sosia di Elvis.', 'Clausola a penna: «In caso di divorzio la moglie non riceve nulla. In caso di vedovanza, metà dei diritti di Che botto!»'] },
  ludo: { tipo: 'carta', titolo: 'Contratto di fidanzamento', sub: 'Scrittura privata · Splendori / Frangipane', testo: ['La sig.na Frangipane si impegna a risultare innamorata fino al 31 gennaio, baci in pubblico inclusi (massimo 4 secondi).', 'In cambio il sig. Splendori non renderà noto che la candela «Luce che Dona» ha donato, a oggi, euro 0,00.', 'Il 70% degli incassi delle candele va al sig. Splendori.'] },
  asteria: { tipo: 'chat', titolo: 'Fuorionda, trascrizione', sub: 'Studio 1, prove del 28 dicembre · Microfono rimasto aperto', con: 'File AUDIO_0412', msgs: [[1, "Le stelle non esistono, Corra'. Cioè, esistono, ma non gliene importa niente di noi.", 'ASTERIA'], [0, 'E gli oroscopi?', 'CORRADO'], [1, 'Quelli del 2011. Cambio i segni. Se ne accorge solo mia sorella.', 'ASTERIA'], [0, 'Meraviglioso. A Capodanno lo mandiamo in onda.', 'CORRADO'], [1, 'Prova a farlo e a mezzanotte non ci arrivi.', 'ASTERIA']] },
  katiuscia: { tipo: 'chat', titolo: 'Corrado scrive al fonico', sub: 'Messaggi di oggi pomeriggio', con: 'Fonico Studio 1', msgs: [[1, 'A mezzanotte a Katiuscia spegni la base e apri il microfono', '17:12'], [0, 'Ma dottore, quella non canta', '17:13'], [1, 'Appunto. Voglio sentire il gatto', '17:13'], [0, 'Lei lo sa?', '17:14'], [1, 'Gliel\'ho detto adesso. Ha rotto uno specchio', '17:20']] },
  brando: { tipo: 'scontrino', titolo: 'Scontrino nel cestino della cucina', sub: 'TUTTOGELO DISCOUNT', righe: [['LASAGNE SURG. x340', '1.016,60'], ['«TARTUFO» AROMA x12', '23,88'], ['SACCHETTO', '0,10'], ['TOTALE', '1.040,58']], nota: 'Sul retro, calligrafia di Corrado: «Questo lo leggo a mezzanotte. E poi parliamo di dove passi le notti, e con chi.»' },
  ruggero: { tipo: 'chat', titolo: 'Corrado e Ruggero', sub: 'Messaggi di stamattina', con: 'Ruggero autore', msgs: [[1, "Trentamila euro per il Volto dell'Anno. Ho la ricevuta", '10:02'], [0, 'Corrado ti prego. Sono soldi che devo dare a gente senza senso dell\'umorismo', '10:04'], [1, 'Scrivimi una battuta per quando lo annuncio', '10:05'], [0, 'Non farmi arrivare a questo', '10:09'], [1, 'Bella questa. La tengo', '10:10']] },
};

// Alibi: [prova che regge, prova che non regge]. Stesso titolo e stesso aspetto.
export const ALIBI = {
  dodo: [
    { tipo: 'video', titolo: 'Il provino di Dodò', sub: 'File PROVINO_DODO_ok.mp4 · Sala costumi', monitor: '−00:23:00', righe: [['File creato', '31 dicembre, 23:33'], ['Durata', '09:12, ripresa unica'], ['Fermo immagine', 'minuto 04:00']], nota: 'Dodò recita Medea davanti a una tenda di velluto. Alle sue spalle è acceso il monitor di studio, con il conto alla rovescia verso la mezzanotte.' },
    { tipo: 'video', titolo: 'Il provino di Dodò', sub: 'File PROVINO_DODO_ok.mp4 · Sala costumi', monitor: '−00:51:00', righe: [['File creato', '31 dicembre, 23:33'], ['Durata', '09:12, ripresa unica'], ['Fermo immagine', 'minuto 04:00']], nota: 'Dodò recita Medea davanti a una tenda di velluto. Alle sue spalle è acceso il monitor di studio, con il conto alla rovescia verso la mezzanotte.' },
  ],
  ludo: [
    { tipo: 'log', titolo: 'Ordine su FollowerFacili', sub: 'Riepilogo account «ludofrangi» · Accesso dalla rete della terrazza', righe: [['Prodotto', '20.000 follower «Premium quasi umani»'], ['Inserito', '23:35, manuale'], ['Controllo antifrode', '23:37, riconoscimento del volto dal vivo: superato'], ['Consegna', '23:38'], ['Totale', '89,00 €']] },
    { tipo: 'log', titolo: 'Ordine su FollowerFacili', sub: 'Riepilogo account «ludofrangi» · Accesso dalla rete della terrazza', righe: [['Prodotto', '20.000 follower «Premium quasi umani»'], ['Inserito', '22:48, programmato'], ['Controllo antifrode', '22:49, riconoscimento del volto dal vivo: superato'], ['Consegna', '23:37'], ['Totale', '89,00 €']] },
  ],
  asteria: [
    { tipo: 'log', titolo: 'Registro della fotocopiatrice', sub: 'Redazione, terzo piano · Utente PAPPALARDO A.', righe: [['Documento', '«Oroscopo 2011», 6 fogli'], ['Modalità', 'dal vetro, un foglio alla volta'], ['Prima copia', '23:34'], ['Coperchio aperto e chiuso', '23:34, 23:35, 23:36, 23:37, 23:38, 23:39'], ['Ultima copia', '23:39']] },
    { tipo: 'log', titolo: 'Registro della fotocopiatrice', sub: 'Redazione, terzo piano · Utente PAPPALARDO A.', righe: [['Documento', '«Oroscopo 2011», 6 fogli'], ['Modalità', 'caricatore automatico, 40 serie'], ['Prima copia', '23:33'], ['Coperchio aperto e chiuso', '23:33'], ['Ultima copia', '23:40']] },
  ],
  katiuscia: [
    { tipo: 'mixer', titolo: 'Interfono della sala audio', sub: 'Registrazione delle 23:37 · Canale 7', canale: 'CH 07', sorgente: 'MIC SALA AUDIO', righe: [['23:36', 'Voce di Katiuscia: «Ti prego, lasciami la base!»'], ['23:37', 'Voce di Katiuscia: «Ti scongiuro. Ding.»'], ['23:38', 'Voce di Katiuscia: «Pensaci, eh?»']], nota: 'Il fonico era in regia. Dice di averla sentita benissimo, ma di non averla vista.' },
    { tipo: 'mixer', titolo: 'Interfono della sala audio', sub: 'Registrazione delle 23:37 · Canale 7', canale: 'CH 07', sorgente: 'LETTORE USB', righe: [['23:36', 'Voce di Katiuscia: «Ti prego, lasciami la base!»'], ['23:37', 'Voce di Katiuscia: «Ti scongiuro. Ding.»'], ['23:38', 'Voce di Katiuscia: «Pensaci, eh?»']], nota: 'Il fonico era in regia. Dice di averla sentita benissimo, ma di non averla vista.' },
  ],
  brando: [
    { tipo: 'scontrino', titolo: 'Bolla di consegna', sub: 'TUTTOGELO EXPRESS · Ingresso merci', righe: [['LASAGNE SURG.', 'x60'], ['ARRIVO FURGONE', '23:33'], ['CONSEGNATO', '23:37'], ['RITIRATO DA', 'B. MANTECATO'], ['VERIFICA', 'DOCUMENTO VISTO']], nota: 'Nota del corriere: «Il cliente ha chiesto di parlare piano.»' },
    { tipo: 'scontrino', titolo: 'Bolla di consegna', sub: 'TUTTOGELO EXPRESS · Ingresso merci', righe: [['LASAGNE SURG.', 'x60'], ['ARRIVO FURGONE', '23:33'], ['CONSEGNATO', '23:37'], ['ORDINATO DA', 'B. MANTECATO'], ['VERIFICA', 'LASCIATO AL BANCALE']], nota: 'Nota del corriere: «Il cliente ha chiesto per telefono di fare piano.»' },
  ],
  ruggero: [
    { tipo: 'log', titolo: 'Tabulato telefonico', sub: 'Utenza SOTTOPANCIA R. · Cella: garage, piano −2', righe: [['Chiamata verso', 'TeleVoto Service srl'], ['Inizio', '23:35'], ['Fine', '23:41'], ['Risposta', 'operatore'], ['Parlato in uscita', '4 min 52 s'], ['Parlato in entrata', '1 min 03 s']] },
    { tipo: 'log', titolo: 'Tabulato telefonico', sub: 'Utenza SOTTOPANCIA R. · Cella: garage, piano −2', righe: [['Chiamata verso', 'TeleVoto Service srl'], ['Inizio', '23:35'], ['Fine', '23:41'], ['Risposta', 'segreteria'], ['Parlato in uscita', '0 min 04 s'], ['Parlato in entrata', '0 min 11 s']] },
  ],
};

// Traccia sulla scena (Round 3): compatibile con due persone
export const TRACCIA = {
  paillettes: { tipo: 'reperto', disegno: 'paillettes', titolo: 'Sotto la sedia del trucco', sub: 'Reperto 9 · Camerino 1', testo: 'Due paillettes argentate. Il camerino era stato pulito alle 23:20.' },
  cera: { tipo: 'reperto', disegno: 'cera', titolo: 'Sul tappeto del camerino', sub: 'Reperto 9 · Camerino 1', testo: 'Una goccia di cera ancora morbida, profumo vaniglia. Il camerino era stato pulito alle 23:20 e non c\'erano candele.' },
  pennarello: { tipo: 'reperto', disegno: 'pennarello', titolo: 'Dietro la porta del camerino', sub: 'Reperto 9 · Camerino 1', testo: 'Il tappo di un pennarello nero indelebile. Il camerino era stato pulito alle 23:20.' },
};
export const TRACCIA_DI = { dodo: 'paillettes', katiuscia: 'paillettes', ludo: 'cera', asteria: 'cera', brando: 'pennarello', ruggero: 'pennarello' };

// La Talpa: bozza di un post, con il vezzo di chi l'ha scritta
export const BOZZA = {
  dodo: "Stasera in camerino volavano parole grosse. L'unica che si salva, come sempre, è la co-conduttrice: giovanissima, bravissima. Lei di certo non ha detto niente a nessuno.",
  ludo: 'Stasera in camerino volavano parole grosse. Un clima letteralmente tossico. Domani vi racconto il resto, link in bio.',
  asteria: 'Stasera in camerino volavano parole grosse. Con Mercurio messo così c\'era da aspettarselo. Domani vi racconto il resto.',
  katiuscia: 'Stasera in camerino volavano parole grosse. Qui la temperatura sale: tre minuti a massima potenza e poi… ding. Domani vi racconto il resto.',
  brando: 'Stasera in camerino volavano parole grosse. Per ora lasciamo sobbollire a fuoco lento. Domani vi servo il resto.',
  ruggero: 'Stasera in camerino volavano parole grosse. Il resto domani, dopo lo stacco. Pubblicità.',
};

// La verità, se l'assassino è lui o lei. {arma} viene sostituita.
export const VERITA = {
  dodo: {
    scheda: ["Alle 23:05, durante la pubblicità, hai girato il provino in sala costumi. Alle 23:33 hai salvato di nuovo il file, così risulta creato a quell'ora.", "Alle 23:35 sei entrata nel Camerino 1. Gli hai chiesto, da moglie, di non umiliarti in diretta. Ha risposto: «Dodò, tu stai bene solo muta». Si è girato verso lo specchio e tu hai preso {arma}."],
    debole: "Il monitor alle tue spalle, nel video, mostra il conto alla rovescia delle 23:09 e non delle 23:37. Se qualcuno fa il calcolo, sei finita. Dì che il monitor era guasto.",
    finale: ["Il provino di Dodò era perfetto. Troppo. Alle sue spalle il monitor segnava cinquantun minuti alla mezzanotte: erano le 23:09, non le 23:37. Il file era stato solo salvato di nuovo.", "Dodò era la moglie di Corrado. È andata a chiedergli un briciolo di rispetto e lui le ha detto che stava bene solo muta. Poi si è voltato per guardarsi allo specchio. È stata l'ultima volta che l'ha interrotta."],
    destino: "in carcere conduce il cineforum. Per la prima volta nessuno la interrompe: sono tutti chiusi in cella.",
  },
  ludo: {
    scheda: ["Alle 22:48 hai programmato l'acquisto dei follower, con consegna alle 23:37. Il volto l'hai verificato allora.", "Alle 23:35 sei entrata nel Camerino 1 per rompere il contratto. Ha riso: «Tesoro, senza di me sei una che vende cera». Si è girato verso lo specchio e tu hai preso {arma}."],
    debole: "L'ordine risulta programmato alle 22:48 e anche il controllo del volto è di allora. Alle 23:37 ha lavorato il sito, non tu. Dì che non sai come funzionano queste cose.",
    finale: ["L'ordine dei follower è arrivato alle 23:37, sì. Ma era programmato dalle 22:48, e anche il volto era stato controllato allora. In terrazza, alle 23:37, non c'era nessuno.", "Ludovica era prigioniera di un fidanzamento a contratto e di un ricatto da candelaio. È andata a chiedere di uscirne. Lui le ha detto che senza di lui era una che vende cera. Una goccia, quella cera, l'ha lasciata sul tappeto."],
    destino: "trasmette dal carcere «Get ready with me: ora d'aria». Quattro milioni di follower, tutti veri, tutti agenti.",
  },
  asteria: {
    scheda: ["Alle 23:33 hai messo gli oroscopi nel caricatore automatico della fotocopiatrice, quaranta serie, e l'hai lasciata lavorare da sola.", "Alle 23:35 sei entrata nel Camerino 1 per farti dare il fuorionda. Ha detto: «Assunta, questa non l'avevi prevista». Si è girato verso lo specchio e tu hai preso {arma}."],
    debole: "La fotocopiatrice era in automatico: il coperchio si è mosso una volta sola, alle 23:33. Alle 23:37 lavorava la macchina, non tu. Dì che stavi lì a guardarla.",
    finale: ["La fotocopiatrice ha lavorato fino alle 23:40, è vero. In automatico. Il coperchio si è alzato una volta sola, alle 23:33. Poi Asteria era libera di andare dove voleva.", "Corrado aveva la prova che le sue stelle erano fotocopie e l'avrebbe mandata in onda. Le ha detto: «Assunta, questa non l'avevi prevista». In effetti no. Nemmeno lui."],
    destino: "in carcere legge le carte alle guardie. Prevede un'evasione ogni venerdì. Prima o poi ci prende.",
  },
  katiuscia: {
    scheda: ["Nel pomeriggio hai registrato le tue suppliche su una chiavetta. Alle 23:35 l'hai fatta partire nell'interfono della sala audio: il fonico, in regia, ha sentito la tua voce.", "Poi sei entrata nel Camerino 1 e l'hai pregato di lasciarti il playback. Ha detto: «Stasera sentiamo il gatto». Si è girato verso lo specchio e tu hai preso {arma}."],
    debole: "Il mixer ha registrato la sorgente: «LETTORE USB» e non il microfono. Anche l'alibi era in playback. Dì che di mixer non capisci niente.",
    finale: ["Il fonico ha sentito la voce di Katiuscia alle 23:37. La voce sì, lei no: il mixer dice «lettore USB». Anche il suo alibi era in playback.", "Corrado voleva aprirle il microfono davanti a sei milioni di persone, per divertirsi. Lei è andata a pregarlo e lui ha risposto: «Stasera sentiamo il gatto». Poi, nel Camerino 1, si è sentito solo un colpo. Ding."],
    destino: "incide in carcere «Cuore a ore d'aria». La canta Pina.",
  },
  brando: {
    scheda: ["Alle 23:10 hai telefonato al corriere: «Lasciate tutto sul bancale e fate piano». Così la consegna risulta alle 23:37 senza che tu ci sia.", "Alle 23:35 sei entrato nel Camerino 1 a proporgli dei soldi. Ha detto: «Le lasagne le perdono, Dodò no». Si è girato verso lo specchio e tu hai preso {arma}."],
    debole: "Sulla bolla sei quello che ha ordinato, non quello che ha ritirato: la merce è stata lasciata al bancale e nessuno ti ha visto. Dì che il corriere è pigro.",
    finale: ["Le lasagne sono arrivate davvero alle 23:37. Ma sulla bolla Brando risulta soltanto «ordinato da»: la merce è stata lasciata sul bancale. Nessuno lo ha visto ritirarla.", "Corrado aveva scoperto due cose: i surgelati e la storia con Dodò. «Le lasagne le perdono, Dodò no», gli ha detto. Brando, che predica il fuoco lento, quella volta ha cotto tutto in un secondo."],
    destino: "gestisce la mensa del carcere. I detenuti hanno chiesto il trasferimento.",
  },
  ruggero: {
    scheda: ["Alle 23:35, in garage, hai chiamato la ditta del televoto sapendo che avrebbe risposto la segreteria. Hai lasciato il telefono in macchina con la chiamata aperta.", "Poi sei salito al Camerino 1 a chiedere altro tempo. Ha detto: «Le battute buone le ho sempre dette io». Si è girato verso lo specchio e tu hai preso {arma}."],
    debole: "Il tabulato dice che ha risposto la segreteria e che hai parlato quattro secondi in sei minuti. In garage c'era il telefono, non tu. Dì che eri in attesa.",
    finale: ["Il telefono di Ruggero è rimasto in garage per sei minuti. Ruggero no: ha risposto la segreteria e lui ha parlato in tutto quattro secondi.", "Ventidue anni di battute scritte per un altro. È andato a chiedere tempo e Corrado gli ha detto: «Le battute buone le ho sempre dette io». Il finale, però, quella sera l'ha scritto Ruggero. Stacco. A nero."],
    destino: "scrive lo spettacolo di Natale del carcere. Dodici atti. I detenuti confessano altri reati pur di uscire.",
  },
};

// Perché gli altri cinque sono innocenti
export const SCAGIONA = {
  dodo: "Il monitor alle spalle di Dodò segnava ventitré minuti alla mezzanotte: erano proprio le 23:37.",
  ludo: "Il sito ha controllato il volto di Ludovica dal vivo, alle 23:37, in terrazza.",
  asteria: "Il coperchio della fotocopiatrice si apriva e chiudeva ogni minuto: qualcuno cambiava i fogli, uno a uno. Era Asteria.",
  katiuscia: "La voce di Katiuscia arrivava dal microfono della sala audio. Per una volta era dal vivo.",
  brando: "Il corriere ha visto il documento di Brando alle 23:37 e gli ha consegnato le lasagne.",
  ruggero: "Ruggero ha parlato quasi cinque minuti con un operatore. Dal garage.",
};
