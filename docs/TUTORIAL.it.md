# SmollSpenda – Tutorial e guida

Generato automaticamente dalla sezione Aiuto dell’app (`FAQ`). Si aggiorna a ogni versione: ogni nuova funzione compare qui e nell’Aiuto.

## Attività

**Come registro una spesa?**
In Attività, tocca Spesa e compila giorno, descrizione, importo e categoria. Il resto (divisione, come ho pagato, credito…) è in pulsanti facoltativi qui sotto.

**A cosa servono i pulsanti facoltativi?**
Ognuno apre una sezione solo quando serve: dividi tra categorie, metodo di pagamento, articoli della dispensa, tag, credito, acquisto congiunto, imposta sul reddito, garanzia, veicolo e scontrino.

**Come trovo in fretta una categoria?**
Quando registri una spesa, inizia a scrivere nel campo di ricerca accanto alla categoria: l’elenco salta alla prima corrispondenza, senza badare ad accenti e maiuscole.

## Categorie

**Perché non vedo tutte le categorie?**
Le categorie si attivano da sole quando ricevono valori e si disattivano quando tornano a zero. Quelle disattivate sono in fondo al selettore, sotto “Altre Categorie”. In Impostazioni puoi forzarne una attiva o disattiva e modificarne la descrizione.

**Posso creare categorie mie?**
Sì, in Impostazioni → Categorie → Crea Categoria Personalizzata. Dai un gruppo, un nome e una descrizione.

## Scontrini

**Come leggo uno scontrino?**
Usa Leggi Scontrino con una foto o un PDF, oppure incolla il testo. Conferma categorie e articoli prima di salvare: non si salva nulla finché un articolo non ha categoria, e l’app ti porta lì. Nel Laboratorio Scontrini vedi il negozio, il giorno, come hai pagato e il totale, e un solo Salva crea il movimento e insegna all’app. Per pagamenti divisi, quantità della dispensa o etichette, tocca Altri dettagli: la lettura passa al modulo del movimento e si salva lì.

**Perché uno scontrino non è stato letto?**
Prova un PDF invece di una foto, o incolla il testo. Se la somma delle righe non corrisponde al totale, correggila nel Laboratorio e tocca Salva.

**Il Lettore di Scontrini e l’app possono usare codici QR?**
Sì, in entrambi i versi. In Importa: Mostra il QR per il Lettore mette la chiave monouso e le tue categorie in un solo codice; nel Lettore, «Ler QR da App» apre uno screenshot o una foto del codice (niente da scrivere). Al ritorno, con il Lettore su un computer: «Mostrar QR Para a App» mostra gli scontrini cifrati in codici che cambiano da soli; nell’app, Leggi il QR del Lettore con la fotocamera. I file e il copia-incolla funzionano ancora; gli avvisi sui movimenti già presenti richiedono il file di contesto.

**Come suggerisce l’app la categoria di ogni articolo?**
Prima da ciò che sa già dalla dispensa e da ciò che hai corretto. Se non conosce l’articolo, usa parole comuni (riso, maiale, banana, detersivo…). Ciò che resta dubbio va nella divisione come suggerimento: conferma e correggi, e l’app impara.

**Come funziona la lettura dello scontrino a ogni livello IA?**
PDF con testo: letto senza IA, sul telefono stesso, con le regole di ogni negozio. Foto: serve un’IA che legga immagini. OldSchool: solo PDF con testo o testo incollato. IA Lite: il tuo account gratuito (es. Gemini) o, dentro claude.ai, il tuo account Claude. IA+: qualsiasi account, a pagamento o gratuito. La casa può limitare il livello in “Cosa Permette la Casa”.

## Credito e Carte

**Cos’è un tag di credito?**
Un credito non è una categoria: è un tag su una spesa. La rata resta nella categoria dell’articolo e gli interessi in Interessi e Spese.

**Dove inserisco il tasso nominale, il TAEG o l’interesse 0 %?**
Sul credito (Pianificazione → Prestiti) e su carte e piattaforme di credito (Conti → Credito e Carte Temporanee).

**Cos’è il saldo di una carta del negozio?**
È ciò che accumuli con gli acquisti. Può essere perpetuo o avere una scadenza; l’app ti avvisa prima che scada.

**Come Funzionano gli Acquisti con Saldo della Carta**
 _(nell’app c’è uno schema)_

## Dispensa

**Come funzionano i minimi?**
Ogni prodotto ha una scorta minima. Quando scende sotto, compare negli avvisi e viene suggerito per la lista della spesa.

**Di quali scadenze mi avvisa l’app?**
Solo di quelle che scrivi a mano, da 3 giorni prima. Un prodotto senza scadenza scritta resta senza data e senza avviso. Se vuoi che l’app calcoli le altre, apri le Impostazioni, cerca «Scadenze della Dispensa» e attiva «Stima le Altre»; appaiono con ≈. Gli avvisi per queste sono una seconda opzione nello stesso punto.

**Posso usare once, libbre e fl oz invece di grammi e millilitri?**
Sì. Scegli il sistema nell’assistente o in Impostazioni › Lingua: Metrico (gr, kg, ml, cl, L), Imperiale USA (oz, lb, fl oz, cup, gal), Imperiale Regno Unito (oz, lb, fl oz, pt, gal; fl oz e gallone britannici sono diversi da quelli americani) o Misto (mostra in metrico e lascia scrivere in entrambi). Ogni telefono sceglie: l’app salva sempre in gr, ml o unità e converte quando mostra e quando scrivi, quindi due persone della stessa casa possono vedere sistemi diversi senza cambiare i dati. I prodotti a unità restano a unità; puoi indicare quanto pesa o contiene ognuna (Ogni unità ≈) per le ricette.

**Come funziona Conta con Foto?**
Nella Dispensa tocca Conta con Foto (BETA). Scegli Verifica Stock (corregge solo ciò che appare) o Aggiungi allo Stock. Scatta una foto per scaffale, di fronte, etichette verso di te, fino a circa 15 articoli. L’IA riceve l’elenco dei tuoi prodotti, prima indica ogni oggetto e poi conta; tu verifichi tutto (dubbi in giallo, sconosciuti in blu) e lo stock cambia solo toccando Applica, con Annulla. Senza IA nell’app, usa il Lettore di Scontrini su claude.ai. Strumento in prova: controlla sempre i conteggi.

**L’app impara? Come lo passo a un’altra IA?**
L’IA non viene addestrata: l’app conserva le tue correzioni. Quando scrivi un movimento, propone la voce più usata per quel nome (calcolata dallo storico); una riga di scontrino o un’etichetta di foto collegata a un prodotto va nel Quaderno di Lettura ed è riconosciuta da sola; le parole degli scontrini che correggi hanno la precedenza su quelle di base. Alla lettura successiva l’app applica tutto ciò prima dell’IA e le manda solo gli esempi utili. In Impostazioni › Quaderno di Lettura vedi e cancelli ciò che ha imparato, ed Esporta Skill crea uno SKILL.md (Agent Skills) per Claude o altre IA.

**Ho creato prodotti in più o registrato un’entrata per errore. Come correggo senza «consumare»?**
Nella Dispensa, apri il prodotto (⋯). In Attività, la ✕ di ogni riga elimina quell’entrata, acquisto o consumo come se non fosse mai esistito. In Prodotto e Formati d’Acquisto, «Unisci a» passa tutto a un altro prodotto ed «Elimina Prodotto» lo toglie con le sue righe. Se lo stesso nome compare più volte, la scheda Prodotti Ripetuti li unisce in una volta. In cima alla Dispensa c’è sempre Annulla.

## Liste

**Come condivido una lista?**
In Impostazioni → Altre Case e Condivisione → Condividi con un’Altra Casa. Puoi dare accesso in sola lettura o permettere anche di spuntare e aggiungere, con un codice e una scadenza.

**Cosa succede quando spunto un articolo?**
Barrare segna l’articolo come comprato e lo sposta in fondo al suo reparto. Le scorte entrano in Dispensa quando registri lo scontrino (i suoi articoli si barrano da soli nella lista); senza scontrino usa “→ Dispensa” su quelli con “Va in Dispensa”. “Togli i Comprati” toglie dalla lista tutto ciò che è barrato, con Annulla per qualche secondo.

**Come modifico, creo o ordino i reparti della lista?**
Ogni reparto ha un’icona e un numero con ciò che resta da comprare; toccando il titolo si chiude o si apre. Il ✎ cambia nome e icona (“Ripristina Originale” torna a quelli di partenza). “＋ Nuovo Reparto”, in fondo alla lista o scegliendo il reparto di un articolo, ne crea uno. “↕ Ordina i Reparti” li mette nell’ordine delle corsie del tuo negozio. Le modifiche valgono per tutta la casa, nelle liste e in Dispensa; possono farle gli adulti della casa. Mentre scrivi un articolo, l’app suggerisce il reparto dal nome (dalla Dispensa o da acquisti precedenti); tocca il pulsante del reparto per sceglierne un altro.

**Ho sbagliato un articolo o l’ho cancellato per errore. E ora?**
Tocca il nome dell’articolo: si apre un pannello per cambiare nome, quantità, reparto e se va in Dispensa. La ✕ cancella, ma in cima alla lista compare “Annulla” per qualche secondo; lo stesso dopo “Togli i Comprati”.

**Cos’è la stella ★ sugli articoli delle liste?**
Segna un articolo come indispensabile. Finché non viene comprato, compare negli avvisi, in rosso, per chi ha accesso alle liste.

**Quali articoli sono indispensabili per impostazione predefinita?**
I prodotti essenziali di ogni giorno (acqua, latte, pane, uova, riso, pasta, olio d’oliva, carta igienica, pannolini, detersivi, igiene, medicinali, caffè, burro…) hanno già ★ senza che tu debba segnarli. Tocca ★ per disattivarlo o attivarlo su un altro articolo. Finché mancano, generano un avviso.

**Come funzionano più liste della spesa?**
La schermata Liste apre sempre l’ultima lista usata su questo telefono. Per cambiare lista, tocca il suo nome in alto (con ▾); “+ Lista” ne crea un’altra e il pulsante ⋯ la rinomina, ne mostra il tipo o la elimina. La freccia indietro chiude prima il pannello aperto e poi porta al menu principale.

**Che tipi di lista esistono?**
Spesa (alimenta avvisi e dispensa), Futuro (idee per dopo), Checklist (attività o cose da portare: non tocca mai dispensa né avvisi) e Donazione (spuntare un articolo in dispensa lo toglie senza spreco; ciò che resta da comprare è solo spuntato).

## Decima

**Come si calcola la decima?**
Sulle entrate segnate come “conta per la decima”. Rimborsi, interessi e correzioni non contano.

**Cos’è un’Offerta Singola?**
I piccoli regali delle altre domeniche (≈2 €). Non riducono la decima e non sono arrotondamenti.

**Cosa conta per la decima e cosa no?**
 _(nell’app c’è uno schema)_

**Ho ricevuto un regalo in denaro direttamente in un salvadanaio. E la decima?**
Il salvadanaio tiene solo ciò che resta dopo la decima. Se l’entrata conta per la decima (regalo, mancia, vendita), la quota di decima, ad esempio il 10 %, resta nel flusso del conto finché non la consegni, e il salvadanaio riceve il resto. Il modulo mostra la divisione appena scegli il salvadanaio. Le offerte dell’assegno per i figli sono trattenute allo stesso modo. Se l’entrata non conta per la decima, o la decima è nascosta, il salvadanaio tiene tutto. Il totale non cambia mai, solo dove si trova. Nell’entrata scegli da dove esce: «Conto» (il salvadanaio riceve tutto) o «Salvadanaio». Nelle impostazioni della decima fissi l’abitudine.

**Come imposto la decima?**
In Impostazioni, nella scheda «Decima»: scegli la percentuale (10, 11, 15, 20 % o un valore tuo), l’arrotondamento (nessuno, allo 0,10 più vicino, per eccesso a 0,50 o a 1 €) e il giorno abituale della consegna. Puoi consegnare la decima a rate, in giorni diversi: il resto resta dovuto. «Nascondi Decima» toglie ogni riferimento nell’app dopo un avviso; puoi mostrarla di nuovo quando vuoi senza perdere dati. Le modifiche valgono da quel momento: ciò che hai già dato resta com’era, e un’entrata deve la decima solo dal giorno in cui arriva. Per un’entrata ricevuta in un salvadanaio scegli da dove esce la decima. Per i contanti in un barattolo l’app propone il conto, a meno che la decima sia esattamente una banconota.

## Casa e Persone

**Quali ruoli esistono?**
Amministratore (tutto), Gestore (tutto tranne i ruoli, cosa vede ognuno ed eliminare la casa; gli amministratori sono avvisati di ciò che cambia nei loro record e possono annullarlo), Membro (vede e aggiunge), Junior (solo ciò che non è sensibile, con l’opzione di aggiungere articoli) e Sola lettura.

**Cosa succede se due telefoni modificano la stessa spesa?**
L’app unisce le modifiche. Spese diverse vengono intercalate per data e ora; una spesa che sembra duplicata genera un avviso per entrambe le persone, e decide chi ha più privilegi.

**Cosa può fare un gestore? E come so cosa ha cambiato?**
Quasi tutto ciò che fa un amministratore: registra, modifica ed elimina movimenti (anche quelli creati da altri), gestisce dispensa, scorte, liste, piani e pasti, e apre tutte le sezioni delle Impostazioni. Non tocca i privilegi della piramide (ruoli, cosa vede ogni persona, chi vede le finanze, chi usa l’app) e non può eliminare la casa per tutti. Ciò che un gestore cambia in ciò che un amministratore ha creato arriva agli amministratori: un avviso nella Home, una notifica (con gli avvisi attivi) e Impostazioni › Sicurezza › Modifiche del Gestore, dove ogni modifica si annulla o si mantiene.

## Dati

**Come faccio un backup?**
In Impostazioni → Copie e Recupero: Esegui Backup Ora salva un file firmato e, se ci sono destinazioni, lo invia a esse. Prima di ripristinare, l'app verifica che il file sia della stessa casa.

**I miei dati lasciano il telefono?**
Va solo alla destinazione che scegli (il tuo server o il tuo cloud). L’IA viene chiamata solo se la attivi, con i tuoi account.

**Perché i negozi, i prodotti e le ricette di esempio cambiano con la lingua?**
Al primo avvio l’app crea dati di esempio per il paese della tua lingua (Portogallo, USA, Spagna, Francia, Germania, Italia, Ucraina, Russia o Paesi Bassi): negozi, prodotti della dispensa con confezioni locali, una lista della spesa e ricette. Sono solo esempi: modificali o eliminali liberamente. Cambiare lingua in seguito non riscrive i tuoi dati, ma i suggerimenti di ricette passano ai piatti del nuovo paese.

**Cosa succede quando qualcosa va storto?**
L’app non fallisce mai in silenzio: ti avvisa in fondo allo schermo e registra l’errore in Aiuto → Errori Registrati. Se digiti un valore che non è un numero, torna all’ultimo valore accettato. Se una schermata dà errore, torna alla Home; se l’ultima modifica impedisce all’app di aprirsi, viene annullata. Se i dati del dispositivo sono danneggiati, ripristina la copia automatica del giorno (ne vengono conservate 3) e tieni da parte l’originale.

**Come sposto i miei dati su un altro telefono o sull’app installata?**
In Impostazioni → Copie e Recupero, “Esporta Backup (JSON)” salva tutto (con lo storico di Excel). Sull'altro dispositivo, Ripristina una Copia › Da un File di Copia con quel file: nell'app installata si trova in Documenti/SmollSpenda e puoi condividerlo. Poi collega i due in Collegare un Dispositivo perché si sincronizzino.

## Entrate e Uscite

**Perché le voci successive del mese sono ripiegate?**
Nel mese corrente, le voci con data dopo oggi (ad esempio le ricorrenti già registrate) stanno dietro un pulsante sopra l’elenco, così vedi subito oggi e i giorni precedenti senza scorrere. Tocca il pulsante per aprirle o chiuderle. I totali del mese le contano comunque. La barra del mese e il pulsante Nuovo restano sempre in alto. Cercare, filtrare per etichetta o scegliere Da Rivedere mostra tutto.

**Come duplico una voce?**
Apri la voce, tocca «Duplica» (accanto a elimina) e scegli la data. Viene creata una voce uguale in quella data, con stessa categoria, suddivisione, pagamento, etichette e articoli della dispensa; l’originale non cambia. Il contachilometri e la richiesta di revisione non vengono copiati.

## Conti e Carte

**Cosa mostra Conti e Carte?**
Dove sono i tuoi soldi: il saldo bancario, i salvadanai, i contanti in casa e i debiti. Carte che conservano valore: saldi delle carte negozio, carte regalo e carte di credito.

**Cos’è il denaro fuori dalla banca e “Approssimativo”?**
Non fa parte del confronto con la banca, quindi il futuro collegamento bancario non creerà differenze. “Approssimativo” = non serve contare al centesimo; si regola quando la busta viene aperta (pulsante Conta).

**Come funziona il contante in casa?**
Facoltativo. Se vuoi che il saldo reale includa i contanti che tieni, aggiungi un luogo (portafoglio, busta, cassaforte…) e contali. Il primo luogo (★) è quello predefinito: prelievi e pagamenti in contanti vanno lì, a meno che tu non ne scelga un altro. Quei soldi sono già tuoi: non si sommano al conto. Il campo di ogni posto mostra quanto c'è ora; scrivi il tuo conteggio per correggerlo. I dollari contano 1 a 1 finché non indichi il cambio; le altre valute entrano nel totale quando lo indichi. Per cambiare l’ordine premi «↕ Ordina»: il primo nella valuta della casa prende la ★.

**Ho ricevuto contanti (una mancia, un regalo). Come li registro?**
In una nuova registrazione scegli Entrata, scrivi l’importo e in «Ricevuto su» scegli il portafoglio. I soldi contano subito lì e non vengono cercati nell’estratto conto. La prossima volta che scrivi la stessa descrizione, l’app propone già il portafoglio. Se hai contato il portafoglio lo stesso giorno, l’app chiede se quei soldi erano già nel conteggio.

**Come vedo solo ciò che ho pagato o ricevuto in un certo modo?**
In Movimenti, sotto la ricerca, scegli in «Metodo» la banca, un portafoglio, un salvadanaio o una carta. Vedi l’elenco e, sopra, quanto è entrato, quanto è uscito e la differenza di quel mese. Ciò che è stato pagato in contanti ha un’etichetta di un altro colore con il nome del portafoglio; «(predefinito)» vuol dire che quel movimento non diceva quale: aprilo e scegli quello giusto. In Conti e Carte, «Vedi Movimenti» su ogni luogo dei contanti porta allo stesso elenco.

**Come registro un prelievo di contanti?**
Solo se tieni traccia dei contanti. In Nuova voce scegli Trasferimento: il conto bancario in «Da» e il tuo portafoglio (o un altro luogo) in «A». Non è una spesa: il denaro passa solo dalla banca ai contanti, quindi i budget e i totali del mese non cambiano. La stessa lista serve per il resto: versare, passare da un salvadanaio al portafoglio o tra due portafogli. All’importazione dell’estratto conto, le righe di prelievo vengono proposte come prelievi. Dall’ultimo conteggio, l’app stima ogni luogo: conteggio + prelievi − ciò che hai pagato in contanti da lì (in Pagamento scegli Contanti o il luogo). Se non registri ciò che paghi in contanti, registra semplicemente il prelievo come spesa.

**Quali estratti conto posso importare?**
Quelli di qualsiasi banca che esporti i movimenti in CSV, XLS o XLSX (sul sito o nell’app della banca, cerca «esporta movimenti»). In Conti e Carte › Controllo dell’Estratto Conto, l’app trova per nome le colonne data, descrizione e importo (o addebiti e accrediti), in 9 lingue, e capisce se la data inizia dal giorno o dal mese. I movimenti già registrati si collegano da soli; chiede solo ciò che è dubbio o nuovo. Prelievi e versamenti di contanti vengono riconosciuti. È facoltativo: puoi registrare tutto a mano. Legge anche l’estratto in PDF e verifica ogni riga con il saldo.

**Come gestisco i salvadanai (rinominare, archiviare, eliminare)?**
→ Conti e Carte › Banca e Contanti — ogni salvadanaio ha un ⋯: lì lo rinomini, indichi dove sono i soldi (banca, busta a casa, portafoglio, altro) e se l'importo è approssimativo, imposti l'importo contato, archivi o riattivi, crei un piano, dici di chi è e sposti denaro in un altro. Un salvadanaio archiviato non compare più quando registri trasferimenti, ma la cronologia resta. Non c'è «elimina» perché le voci vecchie puntano a lui; archiviare dà lo stesso risultato senza rompere nulla. Gli archiviati restano in fondo; in ⋯ spostali con le frecce, o tocca «Saldo maggiore prima».

**Come viene letto il saldo della carta del negozio su uno scontrino?**
Il saldo usato entra come modo di pagamento: il totale resta quello della spesa. Il saldo guadagnato con quell'acquisto resta sulla carta. Quello che c'era già sulla carta non conta. Nel Laboratorio Scontrini vedi e correggi i due importi prima di creare il movimento. Se lo scontrino ripete il saldo guadagnato, conta solo l’importo più alto, mai la somma; e il saldo è disponibile solo dal giorno indicato.

**E se aggiungo di nuovo lo stesso scontrino?**
L’app lo riconosce dal codice fiscale dello scontrino (o da data, ora e totale). Non crea un secondo movimento: salvando, aggiunge al primo solo ciò che mancava, come il saldo della carta, le categorie o gli articoli della dispensa. Quello che c’era non viene sostituito. Per un movimento scritto a mano che sembra lo stesso, tocca «Completa il Movimento Esistente».

**Come controllo il mese con l’estratto conto?**
In Conti e Carte apri «Controllo dell’Estratto Conto» e scegli il file della banca. L’app mostra la differenza in quei giorni e una scheda per ogni punto che la spiega: ciò che manca, importi scritti male, doppioni, o ciò che in realtà è stato pagato in contanti. Risolvi ciascuno con un tocco e puoi sempre Annullare. Quando non ne resta nessuno, tocca «Segna come Verificato». Ciò che non è ancora uscito aspetta il prossimo estratto. Il file non viene salvato: se chiudi l’app a metà, sceglilo di nuovo e riprendi da dove eri. Se un movimento che hai già risulta mancante, tocca «Cerca nell’App» e selezionalo, oppure seleziona le parti in cui l’hai diviso: l’app impara il nome per i prossimi estratti. Anche un acquisto registrato fino a 15 giorni prima dell’inizio dell’estratto e addebitato solo ora (comune online e all’estero) viene trovato: con un nome simile viene collegato, se coincide solo l’importo l’app chiede. Se la banca lascia esportare pochi giorni, scegli più file insieme o usa «Aggiungi un Altro File»: un movimento ripetuto conta una sola volta e l’app avvisa se restano giorni senza file.

**Come registro un buono regalo con scadenza?**
In Conti → Buoni Regalo e Scadenza → “Nuovo Buono Regalo”: negozio, importo, scadenza e chi l’ha regalato. Il saldo va nella carta di quel negozio e la scadenza compare nell’Agenda e negli avvisi.

**Una persona può avere due salvadanai, uno sul conto e uno a casa?**
Sì. In Conti e Carte › Banca e Contanti, crea un salvadanaio per ogni posto. Nel ⋯ di ciascuno scegli dove sono i soldi e, in «Di chi è», la stessa persona: compaiono insieme, con il totale. Per portare denaro dall’uno all’altro, tocca «Sposta Denaro» nel ⋯ di quello da cui esce, scrivi l’importo e salva. È una sola voce e non conta come spesa.

## Avvisi e Revisione

**A cosa serve Rivedi Mese per Mese?**
Finché un mese non è rivisto, le categorie usano i totali di Excel. Quando lo segni come rivisto, vengono solo dalle righe: sostituisce, non somma, quindi niente viene duplicato.

**A cosa serve il contatore ⚠ nell’angolo in alto?**
Mostra quanti avvisi hai. Toccalo per aprire Revisione e Avvisi: saldi in scadenza, dispensa sotto il minimo, richieste di revisione e articoli indispensabili non ancora comprati. Ogni avviso può essere nascosto per un po’. Tocca un avviso per aprire ciò che indica (il movimento, la lista, il prodotto…).

**Come chiedo a qualcuno di rivedere una voce?**
Nella voce, apri “Altro” e scegli “Richiedi Revisione”, poi scrivi di cosa non sei sicuro (per esempio “Non so la categoria”). Chi ha accesso alle finanze vede la richiesta negli avvisi e in Revisione, la apre, la corregge e segna “Risolto”.

## Acquisti e Debiti

**A cosa serve Contratti e Scadenze?**
Segue importo, periodo di fedeltà e rinnovo. Ti avvisa quando il prezzo sale o la scadenza si avvicina. Puoi crearle anche quando registri una spesa (Altro → Garanzia). Grandi spese che arrivano ogni tanto (Natale, vacanze, assicurazioni): quanto mettere da parte ogni mese perché il budget non sia colto di sorpresa. Crea un piano di risparmio con un clic.

**Ho comprato qualcosa per qualcun altro. Come viene registrato?**
Nella voce, attiva “Acquisto congiunto o fatto per qualcun altro”, scrivi chi è e premi “Totale del Primo”. L’importo intero esce dal tuo conto, ma solo la tua parte va nelle categorie (zero, se è tutto suo). Il debito compare in “Dovuto a Noi”.

**Mi hanno restituito i soldi. Come lo registro?**
In Nuova voce scegli Rimborso e, in «Chi restituisce», la persona. In «Ricevuto su» indica se è andato in banca, in un portafoglio o in un salvadanaio. Il ✓ in «Dovuto a Noi» apre la stessa schermata già compilata. Se hai registrato il rimborso senza dire di chi era, l’app chiede in «Dovuto a Noi» se era quello il pagamento.

**E se pagano solo una parte, o troppo?**
Parte: il resto resta aperto finché non lo ricevi o premi “Assumi il Resto”, che lo trasforma in un tuo costo nella categoria dell’acquisto. Troppo: compare “in credito” e viene detratto dal prossimo acquisto di quella persona, oppure premi “Rimborsa”.

## Trasporti

**Come tengo traccia del carburante (prezzo, consumo e previsione)?**
Quando registri un rifornimento, apri “Altro → ⛽ Carburante” e inserisci i litri (su uno scontrino scansionato l’app li compila da sola). Se inserisci anche i km del contachilometri, l’app calcola il consumo in L/100 km. In Contratti e Scadenze → Veicoli vedi il prezzo al litro di ogni rifornimento, la media, il consumo, il costo ogni 100 km e, da 3 mesi di dati, la previsione di spesa mensile. Con più veicoli, scegli il veicolo a ogni rifornimento.

## Finanza e Tasse

**Come funzionano gli anni? L’app continua dopo il 2026?**
Sì, senza limite: ogni nuovo mese compare da solo, anche al cambio d’anno, e i selettori dei mesi sono raggruppati per anno. Niente di ciò che hai registrato si sposta.

**Quali medie mostra l’app e come confronto gli anni?**
In Finanze: “Media a 12 Mesi” usa gli ultimi 12 mesi con dati (i mesi vuoti vengono ignorati); “Media 2027” usa solo i mesi dell’anno corrente; gli anni precedenti hanno la propria media. In “Confronta”, “2027 vs 12 Mesi” e “2027 vs 2026” (stessi mesi) mostrano, per categoria, quanto spendi di più ora (barra rossa, a destra) o di meno (verde, a sinistra): utile per vedere l’effetto di tasse, ritenute sul reddito, prezzi e stipendi a inizio anno. L’“Andamento Mensile” mostra le spese mese per mese, con l’anno corrente evidenziato.

**Quale anno mostra la vista dell’imposta sul reddito?**
Le fatture con codice fiscale sono raggruppate per anno fiscale. Fino a giugno l’app mostra prima l’anno precedente (quello della dichiarazione); puoi scegliere un altro anno nel selettore.

## Suggerimenti

**Posso eliminare i miei suggerimenti?**
Sì. In Aiuto e Suggerimenti ogni suggerimento ha Elimina e, da due in su, c’è Elimina Tutti i Suggerimenti; il primo tocco chiede soltanto, il secondo elimina. Vengono eliminati solo da questo telefono (i suggerimenti non si sincronizzano mai). Un’e-mail già inviata resta nella casella in cui è arrivata, ed eliminare non restituisce il limite di 3 all’ora.

## Sincronizzazione

**Che cosa sincronizza l'account di un adolescente o di un bambino?**
Tutto ciò che fa viene salvato sul suo telefono e sincronizzato come per qualsiasi membro. Con il ruolo Liste (il solito per bambini e adolescenti) vede le liste condivise e può aggiungere e spuntare articoli e prodotti; nuove liste, spese e impostazioni della casa vengono rifiutate: compare un avviso e la modifica viene annullata su quel telefono. Con il ruolo Membro crea anche liste e registra le proprie spese, che gli adulti vedono. Solo gli adulti modificano le impostazioni della casa. Aspetto, lingua, paese e valuta restano su ogni telefono.

**La sincronizzazione consuma molti dati o batteria?**
Molto poco. Ogni sincronizzazione invia solo un piccolo file con ciò che è cambiato dalla precedente (una voce, un movimento, un'impostazione); il registro completo viene riscritto solo ogni tanto, per riordinarlo, preferibilmente in Wi-Fi. Durante il controllo si scarica solo ciò che è nuovo: se non è cambiato niente, non si scarica niente. Tra due sincronizzazioni automatiche passano almeno 2 minuti (10 con dati mobili) e, se tutte le destinazioni sono in attesa dopo un errore, non parte nulla. In Impostazioni › Sincronizzazione › «Con Dati Mobili» scegli Solo Invii Piccoli (predefinito), Tutto, Come in Wi-Fi, o Aspettare il Wi-Fi. I controlli avvengono solo con l'app aperta e online, e si diradano quando non ci sono novità. «Sincronizza Ora» legge sempre tutto.

**Vedo movimenti o prodotti duplicati. Come li rimuovo?**
In Impostazioni › Sincronizzazione tocca «Rimuovi Duplicati». L’app mostra i gruppi di elementi identici; deseleziona ciò che è ripetuto di proposito e conferma. Resta una copia di ciascuno e le altre spariscono su tutti i dispositivi alla prossima sincronizzazione. «Rimetti i Rimossi» annulla.

**Posso salvare in più di un posto e scegliere l’ordine?**
Sì. In Impostazioni → Sincronizzazione e Dispositivi → Sincronizzazione → Destinazioni di Sincronizzazione, ogni posizione (1ª, 2ª…) ha un elenco in cui scegli il tipo; sceglierne uno apre la sua configurazione, con “Salva” e “Prova”. Usa le frecce per cambiare l’ordine. L’app scrive su tutte, una dopo l’altra.

**Cosa succede se una destinazione non funziona?**
L’app non si ferma: scrive sulle altre, registra quella come in sospeso e riprova da sola (di default dopo 2 min, poi 4, 8… fino al massimo che scegli). Quando torna, riceve tutto ciò che ha perso. Se nessuna risponde, vedi un avviso e i dati restano al sicuro sul telefono.

**Quando ricevo gli avvisi di sincronizzazione?**
Se dati aggiornati attendono di essere inviati da più di 1 ora, nella schermata principale compare “Non sincronizzato da…” con data e ora dell’ultima sincronizzazione. Se una destinazione resta irraggiungibile per più di 24 ore, ricevi un avviso dedicato. Toccando “Riprova Ora” forzi un nuovo tentativo.

**Quali tipi di destinazione posso usare e quali sono sicuri?**
Nextcloud/ownCloud, pCloud, Koofr, Hetzner Storage Box, NAS (Synology/QNAP), il tuo VPS o server (WebDAV con HTTPS), compatibili S3 (Backblaze B2, Cloudflare R2, MinIO, AWS…), Google Drive, OneDrive e Dropbox. Tutto ciò che lascia il telefono è cifrato con la chiave della casa, quindi il fornitore non può leggere i tuoi dati. Sono accettati solo indirizzi https:// (http:// solo sulla rete locale). Usa un utente o una chiave dedicati alla casa.

**Come collego pCloud?**
Scegli pCloud in una posizione, la regione (Europa o USA, quella del tuo account), la cartella (creala prima in pCloud), l’email e la password dell’account, tocca Salva e poi Prova. Se hai la verifica in due passaggi, pCloud ti chiede di confermare l’accesso via email.

**Come uso il mio VPS o server come destinazione?**
Scegli VPS / Server Proprio (WebDAV con HTTPS: Caddy, nginx, Apache, rclone serve webdav) o Compatibile S3 (MinIO). Inserisci indirizzo, cartella, utente e password (o chiave), salva e prova. SFTP/SSH non è supportato: le app non possono usarlo senza un server intermedio.

**Ho collegato OneDrive (o Google Drive) su un telefono. Devo collegarlo sugli altri?**
No. Alla sincronizzazione successiva, gli altri telefoni della casa ricevono il collegamento cifrato e usano quella destinazione da soli; un telefono che entra dopo lo riceve nel codice di benvenuto. L’app chiede solo la propria cartella privata in quell’account, con i file cifrati che tutti già condividono. Per non condividere, disattiva «Condividi con gli Altri Telefoni della Casa» sulla destinazione, in Impostazioni › Sincronizzazione. Se qualcuno lascia la casa, revoca l’accesso dell’app nel tuo account e ricollega: gli altri ricevono il nuovo collegamento. Ogni casa sceglie: «Uno per Tutta la Casa» (predefinito) o «Ogni Telefono il Suo» (ognuno accede al proprio account e nulla viaggia); solo un amministratore cambia questa scelta. L’amministratore non vede la casella di condivisione: usa questa scelta.

**Perché dice che gli orologi differiscono se i dispositivi sono in fusi orari diversi?**
Il fuso orario non conta: l'app confronta l'istante reale (lo stesso in tutto il mondo), quindi un telefono in Spagna e uno in Portogallo concordano se ognuno ha il proprio fuso giusto. L'avviso compare solo quando l'istante di un dispositivo è sbagliato, e una differenza di esattamente 1 ora è quasi sempre un fuso orario scelto male o un'ora impostata a mano. Su entrambi i dispositivi, in Impostazioni › Data e ora, attiva data e ora automatiche e fuso orario automatico, poi mostra un codice nuovo.

**Come aggiungo un dispositivo o una persona con un codice QR?**
Con i due dispositivi uno accanto all'altro, su entrambi lo stesso posto: Impostazioni › Collegare un Dispositivo. Il dispositivo nuovo (telefono, tablet o la versione online) mostra il suo codice; quello dell'amministratore o del gestore apre la fotocamera, lo legge, verifica che il numero sia lo stesso sui due schermi e sceglie chi è (Un Altro Mio Dispositivo, Una Persona della Casa o Sostituisce un Telefono); poi il dispositivo nuovo legge il codice di benvenuto (può cambiare da solo, in più parti). Il dispositivo nuovo riceve la chiave della casa, l'elenco dei membri e le destinazioni di sincronizzazione, e la sincronizzazione parte da sola. Servono due codici perché uno solo, con la chiave della casa, permetterebbe a chi lo fotografa di leggere i tuoi dati. Per chi è lontano: Altri Modi › La Persona È Lontana: Invia un Invito. Quando il codice ha più parti, cambia circa ogni secondo: toccalo per fermarlo e usa ‹ e › per mostrare la parte che l’altro dispositivo dice che manca.

**Cosa fa «Un Altro Mio Dispositivo»?**
Aggiunge un tablet, un secondo telefono o la versione online come se fossi tu: ciò che registra conta come tuo, con il tuo ruolo (un amministratore che non è il proprietario gli dà gestore; un gestore gli dà membro). Il tuo accesso a Google Drive, OneDrive o Dropbox non viaggia; l’app ti ricorda di accedere sul nuovo dispositivo se li usi. Il nuovo dispositivo prende anche la tua lingua, il tema, l’icona e la dimensione del testo, salta i Primi Passi e, se usi un blocco, propone di attivarlo lì con un tocco (mai da solo).

**Il telefono dice che non riesce a leggere le chiavi della casa. Cosa faccio?**
Succede quando Android invalida l’archivio chiavi del telefono (per esempio dopo aver cambiato il blocco schermo o ripristinato il telefono). In Impostazioni › Sincronizzazione tocca prima “Riprova”. Se continua, “Ricollega Questo Telefono” cancella solo le chiavi illeggibili; poi un amministratore mostra il codice QR in “Collegare un Dispositivo” e il telefono rientra. I dati sul telefono e nel cloud non si perdono.

**Ho aggiunto una persona della casa e non vede i movimenti. Perché?**
Per due possibili motivi. Subito dopo l’ingresso, il suo telefono riceve le chiavi della casa solo quando il telefono di un adulto sincronizza una volta (la sua Home dice «In attesa delle chiavi della casa» e riprova da solo). Poi, ciò che vede dipende dal ruolo: amministratori e gestori vedono tutte le finanze; i membri vedono le proprie e quelle di chi sta sotto. Dalla v0.89 non serve aspettare il telefono di chi l’ha registrato: qualsiasi telefono con accesso passa le modifiche a chi ne ha diritto. Per cambiare ciò che vede, in Impostazioni › Sincronizzazione, nella lista delle persone, scegli Gestore o Amministratore accanto al suo nome; oppure, in «Chi Vede le Finanze», scegli «Condiviso», e anche i membri vedono tutte le finanze, anche quelle vecchie.

**Posso salvare o ripristinare solo una parte dei dati?**
Sì. In Impostazioni › Copie e Recupero, «Backup per Sezione» esporta le sezioni scelte (liste, dispensa, spese, conti, piani, pasti, agenda, veicoli, persone…) in un solo file, o un file per sezione. Per ripristinare scegli un qualsiasi file di backup o di sezione: l’amministratore può ripristinare Tutto o spuntare solo le sezioni che servono; il gestore ripristina le sezioni della casa; chi ha il ruolo Liste non può ripristinare. Se il file contiene più membri, puoi recuperare solo i movimenti di quelli che spunti (nulla viene eliminato). Ruoli, permessi, link di condivisione e approvazioni non vengono mai ripristinati da un file. Un file di un’altra casa, o un ripristino in una casa sincronizzata, chiede la tua conferma e puoi aprirlo come casa separata. Prima di ogni ripristino viene conservata una copia di sicurezza.

**Come sono protetti i miei dati dalla perdita?**
Ogni modifica viene salvata prima sul telefono, quindi nulla dipende dalla rete. Un file danneggiato viene ripristinato dalle copie giornaliere (3) o dalla copia fatta prima di ogni aggiornamento. La sincronizzazione unisce soltanto, non sovrascrive mai, e «Annulla l’Ultima Unione» annulla l'ultima; con due o più destinazioni, ognuna conserva la casa completa. Inoltre l'app Android salva una volta al giorno un file di backup verificato (7 file a rotazione in Documenti/SmollSpenda/auto, conservati anche se disinstalli l'app), e Impostazioni → Dati mostra cosa è protetto e avvisa quando non lo è. Per essere al sicuro dalla perdita del telefono, tieni attiva la sincronizzazione o copia ogni tanto quei file altrove. Se qualcuno elimina o danneggia i file della casa nella destinazione, i telefoni li ripristinano e l’app ti avvisa.

**La stessa persona compare due volte. Che faccio?**
Un amministratore apre le impostazioni della casa e delle persone. Sopra l’elenco l’app chiede se sono la stessa persona: «È la Stessa: Unisci» lascia una sola scheda, con le restrizioni di entrambe, e i due telefoni registrano come quella persona. Se sono davvero due persone con lo stesso nome, scegli «Sono Persone Diverse» e l’app non lo chiede più.

**Come uso l’app al 100 % offline?**
In Impostazioni → Sincronizzazione e Dispositivi → Sincronizzazione → Modalità Offline, attiva la modalità (finché non la disattivi, oppure per 1 ora, 1 giorno o 1 settimana). Sincronizzazione, account collegati, IA online e lettori scaricati vengono disattivati. Scegli tu se l’app può avvisarti delle nuove versioni, aggiornarsi da sola o restare completamente in silenzio. Backup e scambio tramite file continuano a funzionare.

**Come unisco i dati di più telefoni senza internet?**
In Modalità Offline → Scambio Dati tramite File: ognuno tocca “Crea File di Scambio”, passa il file agli altri (cavo, scheda, messaggio) e tutti toccano “Unisci Ora”. Tutto è cifrato e i permessi continuano a valere.

**Posso usare l’app su un computer con i dati del mio telefono?**
Sì, come il vecchio WhatsApp Web e senza server. Sul computer apri la versione online: Usa con il Telefono. Sul telefono: Impostazioni › Collegare un Dispositivo › Altri Modi › Collega a un Computer › Leggi il Codice del Computer; poi avvicina il codice del telefono alla fotocamera del computer (o incolla il suo testo). L’app completa si apre sul computer con i dati del telefono; ciò che cambi si salva sul telefono e si sincronizza da lì (o resta solo lì, se il telefono è solo offline). I due devono stare sulla stessa rete e l’app aperta sul telefono con lo schermo acceso; durante il collegamento il telefono mostra una schermata di collegamento, così nessuno modifica da entrambe le parti. La sessione termina dopo 20 minuti senza uso, dopo 12 ore o quando una delle parti la chiude; per tornare, un nuovo codice.

## Sicurezza

**Dove altro posso usare i codici QR?**
Autenticatore: in Impostazioni › Sicurezza, Usa Autenticatore › Mostra in QR, e la tua app di autenticazione aggiunge l’account scansionandolo. Lista condivisa con un’altra casa: l’invito e ogni aggiornamento hanno Mostra in QR, e l’altro telefono usa Leggi QR invece di copiare e incollare. Anche un codice di benvenuto di un invito a distanza si può mostrare come QR e leggere con la fotocamera.

**Cosa faccio se dimentico il PIN o la biometria si guasta?**
Con la biometria, Android accetta anche il PIN o la sequenza del telefono, quindi non serve un altro. Quando attivi il blocco, l'app mostra un codice di recupero (una sola volta): conservalo fuori dal telefono. Nella schermata di blocco, «Non Riesco a Sbloccare» accetta quel codice (o quello dell'autenticatore, il PIN di amministrazione o un codice di riserva) e disattiva il blocco senza cancellare nulla. Puoi creare un nuovo codice in Impostazioni › Blocco dell'App. Solo senza nessuno di questi resta da cancellare i dati di questo telefono: l'app ti dice prima se c'è una copia per ripristinarli.

**Chi può aprire le mie copie di sicurezza?**
Con una password delle copie, solo tu. Impostala in Impostazioni › Copie e Recupero. L'app cifra le copie nuove e anche quelle vecchie in Documenti/SmollSpenda. Su questo telefono si aprono senza chiedere nulla; su un altro chiedono la password o la chiave di recupero della cassaforte. Se perdi entrambe, nessuno può aprirle. Ogni telefono ha la sua. Il file CSV per Excel resta sempre leggibile.

**Devo creare ogni volta una nuova Cassaforte di Recupero?**
No. La crei una volta e conservi la chiave. Poi il pulsante per salvare il file te lo dà aggiornato, e si apre con la stessa chiave; «Prova la Mia Chiave» ti dice se quella che hai scritto è giusta. Il contenuto del file sembra sempre diverso perché viene cifrato di nuovo ogni volta. «Cambia la Chiave» serve solo se l’hai persa o se qualcuno l’ha vista: la precedente non vale più per i file nuovi, ma un file vecchio si apre ancora con la chiave che aveva.

**Come sblocco l’app? E se ripristino un backup?**
Biometria o PIN, solo su questo telefono. Quando ripristini un backup o un pacchetto, il blocco viene reimpostato, così nessuno resta chiuso fuori dalla propria app. Il PIN dell’autenticatore (amministratore) è un’altra cosa: conferma le azioni sensibili.

**Ho perso il telefono. Cosa faccio?**
In Impostazioni → “Ho Perso un Telefono”. Se era il tuo (e sei amministratore): ripristina la tua identità sul nuovo telefono con la cassaforte e la chiave di recupero, poi tocca “Invalida il Telefono Perso”. Se era di un altro membro: rimuovilo subito (le chiavi ruotano) e, quando ha il telefono nuovo, invitalo e approvando scegli «Sostituire il Telefono di …»: mantiene la sua cronologia. Se era del proprietario e non c’è una cassaforte, l’erede usa la chiave di successione. Non serve alcun cloud: i passaggi viaggiano nel registro firmato della casa e raggiungono gli altri telefoni alla sincronizzazione successiva o con lo scambio di file.

**Come entra qualcuno nella casa, e perché è sicuro?**
1) Un amministratore (o un gestore, per i ruoli inferiori) genera un invito in Impostazioni → Collegare un Dispositivo → Altri Modi → La Persona È Lontana: Invia un Invito: un codice e una password, da inviare con due canali diversi. Vale 48 ore e per una sola persona, e non contiene la chiave della casa. 2) Sul telefono nuovo incolla entrambi: l'app mostra una richiesta e un codice di sicurezza. 3) L'amministratore incolla la richiesta, chiede alla persona di leggere il codice di sicurezza con una chiamata o di persona, conferma che corrisponde e sceglie il ruolo, oppure «Sostituire il Telefono di …» se sostituisce un telefono perso. 4) L'amministratore rimanda il codice di benvenuto: solo quel telefono può aprirlo. Chi intercetta il codice e la password non ottiene nulla di leggibile e non può entrare senza che l'amministratore confermi il codice di sicurezza. Il codice di benvenuto dà anche accesso alla cartella della casa: l'invito da solo non lo dà mai.

**Posso usare l’app su due telefoni o su un tablet con lo stesso account?**
Sì, con lo stesso ruolo e senza conflitti: ogni tuo dispositivo unisce ciò che hanno scritto gli altri prima di inviare. Il modo più semplice: su entrambi, Impostazioni › Collegare un Dispositivo; il nuovo mostra il codice, quello che usi già lo legge e sceglie Un Altro Mio Dispositivo. Senza l'altro dispositivo vicino: su quello che usi, Invia la Cassaforte alla Mia Email (in Copie e Recupero); sul nuovo, Copie e Recupero › Ripristina una Copia › Recupera con la Cassaforte, con la tua chiave di recupero. Non usare “Sostituisce un Telefono” per questo: spegne il telefono vecchio.

**Come attivo l’IA (scontrini, coach del risparmio, ricette)?**
Impostazioni → Funzioni Intelligenti → Aggiungi Conto. Scegli il servizio (Google Gemini è gratuito e il più facile), tocca Apri la Pagina delle Chiavi, crea lì una chiave, torna e tocca Incolla, poi Prova e Salva. L’app salva l’account solo se il servizio risponde, e dice cosa correggere altrimenti. Nome, modello e indirizzo sono già compilati (Opzioni Avanzate è solo per esperti).

**Ho più account di IA. Quale risponde, e se fallisce?**
In Impostazioni, Funzioni Intelligenti, l’ordine di I Tuoi Account IA è la priorità (▲▼ per cambiarlo). In Chi Fa Ogni Attività puoi mettere un account per primo in uno strumento, ad esempio Gemini per le ricette; gli altri seguono l’ordine globale. Se un account fallisce (limite, rete, chiave, risposta illeggibile) risponde da solo il successivo, e il risultato dice chi ha risposto. Ogni risultato dell’IA ha Chiedi a un Altro Modello: dopo la conferma, il modello successivo sostituisce i suggerimenti attuali; se nessuno risponde, restano quelli attuali.

**Il mio abbonamento Claude (Pro o Max) vale per l'IA dell'app?**
Direttamente no: l'abbonamento copre solo claude.ai, mentre una chiave API per un'altra app si paga a parte, a consumo. Gratis, usa una chiave Google Gemini (Impostazioni → Funzioni Intelligenti → Aggiungi Account). Per usare il tuo abbonamento Claude, leggi gli scontrini nel Lettore di Scontrini (claude.ai) e importali: Movimenti → Nuovo Movimento → Importa.

**L'IA dà un errore o Incolla non funziona. Cosa faccio?**
Sovraccarico (503): l'app riprova già una volta; aspetta un minuto e riprova. Limite gratuito raggiunto: aspetta qualche minuto o aggiungi un altro account. Chiave rifiutata: copiala di nuovo, senza spazi. Modello sconosciuto: in Opzioni Avanzate svuota il campo Modello. Se Incolla è bloccato, tieni premuto il campo della chiave e scegli Incolla; non serve nessun permesso.

**Come leggo gli scontrini con il mio abbonamento Claude?**
Movimenti → Nuovo Movimento → Importa. Tocca Nuova Chiave e Salva File di Contesto. Nel Lettore di Scontrini (un artefatto in claude.ai, sorgente nella cartella tools del progetto) scrivi la chiave, carica il file di contesto, invia gli scontrini, controllali ed esporta. Tornato nell'app, tocca Scegli File e importa: i movimenti appaiono divisi per categoria. La chiave vale una volta e viene dimenticata dopo l'importazione; il lettore dimentica tutto dopo l'esportazione. Se uno scontrino va sistemato, tocca Correggi Scontrino: si apre nel modulo normale, correggi righe, categorie o totale e salvando torni all'elenco. Le differenze di pochi centesimi entrano da sole come riga di Rettifica.

**Come il Lettore di Scontrini riempie la Dispensa?**
Ogni riga di cibo, bevande, igiene o pulizia è segnata come Dispensa, con unità e quantità o peso. Nel lettore puoi spuntare o togliere la casella Dispensa e correggere i numeri. Gli articoli venduti a peso ma che sono pezzi (hamburger, orate, salsicce) contano in unità e conservano il peso approssimativo di ciascuno. All'importazione gli articoli entrano in Dispensa insieme al movimento. Le bollette di acqua, luce, gas o internet mostrano solo il totale, senza Dispensa.

**Come evita i duplicati il Lettore di Scontrini?**
Ci sono due controlli. Nell'app, all'importazione, ogni scontrino è confrontato con i tuoi movimenti (stesso importo, fino a 3 giorni di differenza, nome simile): puoi Completare il Movimento Esistente (il tuo inserimento rapido resta la base e riceve la suddivisione per categoria e gli articoli della Dispensa), Aggiungere Comunque o Ignorare. Nel lettore, se salvi il Contesto con Ultimi Movimenti, lo scontrino è confrontato appena letto. Il contesto normale non contiene movimenti, per più riservatezza. E quando inserisci a mano, l'app avvisa se ne esiste già uno uguale. Il contesto normale contiene solo categorie, tema e lingua. Il contesto con movimenti contiene anche data, importo e nome delle spese degli ultimi 60 giorni (cifrato), così il lettore avvisa se uno scontrino è già nei Movimenti. Scegli il livello di riservatezza che preferisci; l'app controlla sempre all'importazione.

**Come nascondo i numeri nella Home, ad esempio per mostrare l’app a qualcuno?**
Tocca l’occhio in alto nella Home: le schede si chiudono, restano solo i punti (rosso per urgente, giallo per avvisi) e gli importi dei riquadri diventano punti. Per mostrarli di nuovo tocca l’occhio; se l’app ha un blocco (PIN o biometria) lo chiede prima, altrimenti si apre subito. Le schede partono già chiuse: tocca un titolo per aprirlo. In Impostazioni, Sicurezza e Accesso una Modalità Discreta nasconde gli importi anche nel resto dell’app finché l’occhio è chiuso. Resta solo su questo telefono.

**Cosa succede alle chiavi quando qualcuno viene rimosso?**
Quando un membro viene rimosso, l’amministratore ruota le chiavi della casa (una nuova “epoca”): solo i membri attivi ricevono la nuova chiave. La persona rimossa può ancora leggere ciò che aveva già, ma nulla di nuovo. Un telefono rimasto offline per settimane recupera tutte le epoche in una volta al ritorno.

**Posso ruotare le chiavi senza rimuovere nessuno?**
Sì. In Impostazioni → “Ruota le Chiavi della Casa” (solo amministratore). Usalo se sospetti che una chiave sia trapelata. È saggio avere due amministratori e un erede designato, così la casa non dipende da un solo telefono.

**Chi è il proprietario della casa e cosa significa?**
Il proprietario è la persona che ha creato la casa. Solo il proprietario crea, declassa o rimuove amministratori, cede la proprietà o elimina la casa dal cloud. Nessun amministratore promosso dal proprietario può rimuovere, declassare o cambiare la chiave del proprietario, e nessuno può promuovere sé stesso. Un amministratore può farsi da parte solo se un altro si è già sincronizzato.

**E se il proprietario perde il telefono o non può più agire?**
1) Con la cassaforte e la chiave di recupero, l’identità viene ripristinata su un nuovo telefono (“Ho Perso un Telefono”). 2) Se il proprietario ha nominato un erede (un amministratore) e conservato la chiave di successione, l’erede digita quella chiave e diventa proprietario, poi rimuove il vecchio e ruota le chiavi. 3) Senza l’una né l’altra, gli amministratori continuano a gestire la casa ma nessuno può aggiungere o rimuovere amministratori: un amministratore lascia la casa conservando i dati, crea una nuova casa e invita tutti.

**Posso cedere la casa a qualcun altro?**
Sì. In Impostazioni → “Proprietà della Casa” → “Cedi la Proprietà”, a un amministratore che si è già sincronizzato. Resti amministratore, ma ordinario.

**Devo usare un blocco o un codice?**
No. Il blocco dell’app (biometria o PIN) e il codice per le azioni di amministrazione sono facoltativi per tutti, amministratore compreso. Senza di essi l’app ti avvisa dei rischi (chiunque prenda il telefono sbloccato vede e modifica tutto) e ti lascia proseguire a tuo rischio. Puoi attivare l’uno o l’altro in qualsiasi momento in Impostazioni.

**Il collegamento tra computer e telefono è sicuro?**
È un collegamento diretto e cifrato da un capo all’altro (WebRTC con DTLS); ogni parte accetta solo il certificato la cui impronta è arrivata nei codici, e i due schermi mostrano lo stesso codice di verifica. Niente passa da un server e niente si scrive sul computer. Il computer non riceve mai la chiave della casa, le password del cloud né l’identità, quindi non può approvare membri né cambiare la sincronizzazione. Limiti: chi siede al computer durante la sessione vede ciò che vede il tuo ruolo, quindi chiudi la sessione quando te ne vai; e la pagina arriva dall’indirizzo della versione online, usa quello ufficiale. Mentre è collegata, il blocco dell’app sul telefono è in pausa (il telefono mostra solo la schermata di collegamento, con «Termina Sessione») e l’app si blocca appena la sessione finisce, da qualunque lato e per qualunque motivo.

**Come mostro le mie finanze a qualcuno senza dargli accesso alla casa?**
Con una Visita in Sola Lettura: Impostazioni › Altre Case e Condivisione. Scegli le aree, se nascondere importi o descrizioni e per quanti giorni si apre. L'app crea un file cifrato e una password: invia il file e comunica la password in un altro modo. L'altra persona lo apre nell'app o nella versione online, senza installare nulla, e non può cambiare niente. Ciò che non condividi non è nemmeno nel file. È una fotografia di quel giorno: non si aggiorna e, una volta inviata, non si può ritirare.

## Notifiche

**Quali avvisi può dare l’app quando è chiusa?**
Scadenze di contratti, garanzie, veicoli e date di scadenza della dispensa; i pasti pianificati del giorno; e, se scegli un Giorno della Spesa, un promemoria con ciò che c’è nelle liste e ciò che va ricomprato. Attivali in Impostazioni › Avvisi con l’App Chiusa, con il pulsante 🔔 di un piano dei pasti o nel ⋯ di una lista della spesa. Ogni telefono sceglie i propri e, per impostazione predefinita, la schermata di blocco non mostra dettagli. Solo sul telefono (Android), non nella versione online.

## Risparmi

**SmollSpenda fornisce consulenza finanziaria?**
No. SmollSpenda non è un consulente finanziario, d’investimento o fiscale, né un commercialista né un avvocato. La Salute del Budget, i Risparmi Possibili, i suggerimenti e i consigli dell’IA sono calcoli automatici e informativi, fatti solo con ciò che registri: possono essere errati o incompleti e non conoscono tutta la tua situazione. Decidi tu cosa fare; per le decisioni importanti (prestiti, investimenti, tasse, contratti), rivolgiti a un professionista qualificato. I Termini di Servizio lo spiegano nel dettaglio.

**Ho già dei risparmi. Come li collego a un piano con un obiettivo?**
In Conti e Carte, sul salvadanaio, premi “Crea Piano”. Il piano si apre già collegato a quel conto: imposti l’obiettivo e la scadenza (l’importo mensile è facoltativo). Quanto c’è già conta subito per l’obiettivo.

**Posso fermare un piano senza perdere ciò che ho risparmiato?**
Sì: “Ferma” blocca il trasferimento mensile, ma il conto e l’importo restano come sono. “Riprendi” continua dall’importo attuale, senza contare i mesi fermi come in ritardo. “Annulla Piano” è ciò che chiude il piano e chiede dove va il denaro.

**Come suggerisce l’app dove risparmiare, senza IA?**
In Risparmi (schermata Home → scheda 💡) l’app usa solo calcoli fatti sul tuo telefono, sugli ultimi 12 mesi completi: categorie aumentate (rispetto allo stesso periodo dell’anno scorso o alla media precedente), tetti per le spese flessibili più grandi, contratti da confrontare (energia, telecomunicazioni, assicurazioni, banca), abbonamenti e duplicati, distributore di carburante più economico, sprechi in dispensa, obiettivo alimentare e sostituzioni di proteine. Ogni misura mostra il risparmio stimato al mese e all’anno.

**Cosa sono le categorie essenziali, flessibili e protette?**
L’app classifica ogni categoria per parole chiave e puoi correggerla in Risparmi → Essenziale, Flessibile o Protetta. Solo quelle flessibili ricevono suggerimenti di taglio; quelle essenziali (affitto, acqua, elettricità, salute, supermercato…) ricevono solo suggerimenti di confronto di prezzo o fornitore; quelle protette (decime, offerte, missioni) non vengono mai toccate. Vengono memorizzate solo le tue correzioni.

**Come funziona la sostituzione delle proteine?**
Usando gli articoli degli scontrini (l’app li legge o incolli il testo) calcola quanto spendi al mese in carne rossa, maiale, pollame, salumi, pesce, pesce in scatola, uova e legumi, e quanto costano 100 g di proteine di ciascuno. Propone di sostituirne una parte (25%, o 35% se scegli “Risparmia di Più”) con una fonte più economica con la stessa proteina e mostra chili ed euro. Può mettere gli articoli nella lista della spesa. Rispetta la tua priorità alimentare e le diete attive. Senza scontrini scansionati usa prezzi di riferimento approssimativi, contrassegnati “rif.”.

**Come imposto gli obiettivi e vedo il risultato delle misure?**
In Risparmi → Obiettivi imposti quanto vuoi risparmiare al mese e/o il budget alimentare, e la priorità alimentare (equilibrio, risparmiare di più o mangiare più sano). Quando tocchi “Lo Applico” (o “Imposta Tetto”) l’app memorizza la media di quel mese e, nei mesi successivi, mostra quanto risparmi davvero in Misure Applicate.

**Come uso l’IA per i consigli di risparmio e cosa le viene inviato?**
È facoltativa e parte disattivata. Un amministratore la attiva in Impostazioni → Intelligenza Artificiale → Cosa Permette la Casa (Coach del Risparmio), la persona ha bisogno dei permessi “Usa IA” e “Attività e finanze”, e il dispositivo ha bisogno di un account IA (livello Lite o IA+). Scegli il rigore (Base, Dettagliato, Massimo solo con IA+) e puoi vedere esattamente cosa verrà inviato prima di chiedere: solo numeri aggregati e nomi di categorie, abbonamenti e articoli, mai nomi di persone, codici fiscali, IBAN o note. L’IA può chiedere più dati: rispondi e la risposta entra nella prossima analisi.

**Quali dati rendono migliori i suggerimenti?**
Più mesi di attività (con 12, confronta con lo stesso periodo dell’anno scorso), scontrini del supermercato con gli articoli letti, litri nei rifornimenti, abbonamenti seguiti in Contratti, un obiettivo impostato e categorie ben classificate. La sezione “Per Suggerimenti Più Completi” dice cosa manca in ogni momento.

## Piani

**I piani di dieta sono consulenza medica o nutrizionale?**
No. I piani dei pasti e di dieta combinano ricette della libreria dell’app secondo le date, le persone e l’obiettivo che scegli; non conoscono la tua salute e non calcolano calorie o nutrienti per persona. Sono suggerimenti generali e automatici, non consulenza medica, nutrizionale o dietetica. In caso di malattia, allergie o intolleranze, gravidanza, bambini e adolescenti o obiettivi di peso, rivolgiti a un medico o a un nutrizionista prima di seguire un piano.

**A cosa serve l’Agenda?**
L’Agenda è il calendario dei pasti della casa: mostra, giorno per giorno e pasto per pasto (colazione, pranzo, merenda, cena), cosa è previsto cucinare, da 7 giorni prima a 21 dopo. È alimentata da piani pasto, piani alimentari e ricette programmate a mano nella Dispensa. Quando programmi, gli ingredienti mancanti vanno nella lista della spesa; “Cucinato” scala dalla dispensa.

**Come funziona l’Agenda Generale?**
Mostra pasti, contratti, garanzie, veicoli, prestiti, saldi delle carte in scadenza, spese fisse e i tuoi promemoria in un unico calendario. Si sfoglia per mese e anno (« ‹ › »), si filtra per tipo e si tocca un giorno per vedere solo ciò che c’è. Si salvano solo pasti e promemoria; il resto viene calcolato al momento dai dati che hai già, quindi non occupa spazio. _(nell’app c’è uno schema)_

**Come esporto l’agenda nel calendario del telefono?**
Nell’Agenda, in “Esporta e Sincronizza con i Calendari”: scegli i tipi e scarica un unico .ics o uno per tipo, poi aprilo con Google, Outlook o Calendario Apple. Con una cartella di casa puoi pubblicare i calendari e farli aggiornare da soli. I file non sono cifrati, quindi escono con titoli generici a meno che tu non attivi i dettagli.

**Un promemoria di famiglia può comparire negli avvisi della Home?**
Sì. In Piani → Agenda, tocca Promemoria (una visita medica, un giorno di spesa, un'offerta…), scegli la data, facoltativamente l'ora e la ripetizione, e in «Avviso nella Home» con quanti giorni di anticipo deve comparire (il giorno stesso, 1, 2, 3, 7, 14 o 30 giorni). Da quel momento fino al giorno compare negli avvisi della Home, con ✕ per nasconderlo per un po'; ogni persona può disattivare gli avvisi dei Promemoria nelle proprie impostazioni degli avvisi. I promemoria si sincronizzano con la casa come le altre voci e, con le notifiche attive, il telefono ti avvisa nel giorno scelto.

**Cosa succede alla lista della spesa quando pianifico i pasti?**
Quando approvi un piano pasti o una dieta, l’app aggiunge alla lista solo ciò che manca in dispensa. Se il prodotto c’era già, la tua quantità resta e quella del piano si somma (2 kg + 550 g = 2,55 kg). Se cambi, togli o liberi un pasto, o termini il piano, esce dalla lista solo la parte che serviva per quello. Se in quei giorni ci sono già pasti previsti, l’app chiede se mantenerli o sostituirli.

**Come creo un piano pasti?**
In Piani → Pasti, tocca “Nuovo Piano Pasti”. Scegli l’inizio, la durata, i pasti, chi mangia e da dove vengono gli ingredienti, poi tocca “Vedi la Proposta”. Vedi la proposta prima che venga pianificato qualcosa; “Approva e Pianifica” la pianifica. Se in quei giorni ci sono già pasti, puoi scegliere “Sostituisci Tutti”, “Tieni Tutti” o “Scegli Uno a Uno”.

**Come creo un piano di dieta?**
In Piani → Dieta, tocca “Nuova Dieta”. Scegli l’obiettivo e il tipo di dieta, i giorni e chi la segue; in “Allergie e Restrizioni” indichi allergie e intolleranze. Controlla la proposta e approva. Poi sulla scheda della dieta indichi se l’hai seguita e l’app adatta i pasti successivi.

**Come cambio una ricetta?**
Tocca il pasto nella proposta, nella scheda del piano o nell’Agenda. Si apre la ricetta con gli ingredienti che hai (✓) e quelli mancanti (○). In “Cambia Ricetta” tocca la ricetta che preferisci; ognuna dice quanti ingredienti mancano. La lista della spesa si aggiorna.

**Cosa fa il “Giorno Libero” di una dieta?**
Serve per compleanni, ospiti o cene fuori. Sulla scheda della dieta tocca “Giorno Libero”, scegli il giorno e tutto il giorno o un solo pasto, poi “Lascia Libero”. Quei pasti escono dalla dieta e dalla lista della spesa. Per annullare, tocca la ✕ di quel giorno in “Giorni Liberi”.

## Impostazioni

**Dove si trova ogni impostazione?**
Le Impostazioni sono raggruppate per ciò che vuoi fare, con un riquadro per gruppo: tocca un riquadro per vedere solo le sue opzioni (la freccia ← in alto, o il gesto indietro, torna ai riquadri; la ricerca guarda in tutti); ogni funzione ha un solo posto. Casa e Persone: la casa e gli orari dei pasti, persone, membri, proprietà, veicoli, altre case e condivisione. Aspetto e Avvisi: lingua, tema, dimensione del testo e avvisi. Categorie e Regole: voci, etichette, decima e IRS. Funzioni Intelligenti: IA e scontrini. Sicurezza e Accesso: blocco dell'app, conferma delle azioni da amministratore e chi vede le finanze. Sincronizzazione e Dispositivi: Collegare un Dispositivo (aggiungere un telefono, tablet o computer) e Sincronizzazione (destinazioni, modalità offline e scambio tramite file). Copie e Recupero: se i tuoi dati sono protetti, Esegui Backup Ora, Ripristina una Copia e Ho Perso un Telefono. Aggiornamenti dell’App: versione e aggiornamenti. Avanzate: eliminare dati.

## Spesa

**Come registro una mancia?**
In una spesa di ristorante, parrucchiere o barbiere, benessere, officina o taxi, tocchi Mancia e inserisca l’importo dato (già incluso nel totale pagato). Quell’importo conta in Generosità e il resto resta nella categoria della spesa.

## Elimina e Reimposta

**Posso eliminare solo una parte dei dati?**
Sì. In Impostazioni → Avanzate → Reimposta ed Elimina i Dati scegli dove (Solo su Questo Telefono (Locale) o Dati della Casa (Ogni Sezione a Sé)) e poi la sezione (ad esempio solo la Dispensa o solo le Spese). Prima di eliminare, l'app conserva una copia; ogni sezione mostra cosa smette di esistere e dove possono esserci ancora copie.

**Qual è la differenza tra eliminare in locale ed eliminare la casa?**
Locale tocca solo questo telefono (utile se un aggiornamento va storto). I dati della casa vengono eliminati per tutti i membri, entro ciò che ogni ruolo consente. Solo l’amministratore può eliminare l’intera casa. _(nell’app c’è uno schema)_

**Cos’è l’eliminazione forzata?**
Per le emergenze (telefono perso, qualcuno che ha lasciato la casa). L’amministratore segna la destinazione e, quando ogni telefono si sincronizza, elimina tutto da solo senza chiedere. I telefoni spenti eliminano solo quando tornano online; i backup esportati non vengono eliminati.

**Chi può eliminare cosa?**
Aspetto, blocco e IA: tutti, solo sul proprio telefono. Sezioni della casa: gestore e amministratore. Ruoli, cosa vede ogni persona, chi vede le finanze, chi usa l’app ed eliminare la casa per tutti: solo l’amministratore. L’app nasconde ciò che il tuo ruolo non permette e lo rifiuta comunque.

## Tag

**Come rinomino o elimino un tag?**
In Impostazioni → Tag (gestore e amministratore). Rinominare lo cambia in tutte le voci e per tutti i membri. Eliminare rimuove il tag da tutte le voci; i codici interni non vengono mai riutilizzati.

## Liste Condivise

**Cosa succede se l’altra casa elimina la lista?**
Se la casa che ha creato la lista elimina tutto, l’altra casa viene avvisata alla sincronizzazione successiva: con l’eliminazione normale la lista resta solo da loro; con quella forzata viene rimossa. La cartella condivisa deve essere raggiungibile.

## Diagnostica

**Qualcosa non funziona. Come invio i dettagli perché venga risolto?**
In fondo a questo Aiuto c’è la Diagnostica. Tocca Copia il Report e incollalo in un messaggio, oppure Salva File per inviarlo come allegato. Il report contiene versione, dispositivo, spazio usato, stato di avvio e sincronizzazione e gli ultimi errori. Non contiene password, chiavi, PIN, nomi, importi o indirizzi, quindi si può condividere in sicurezza. Leggilo prima di inviarlo, se vuoi.

## Saldo Reale

**Come si calcola il saldo reale?**
Banca + contanti (le altre valute al cambio che indichi; senza, i dollari contano 1 a 1 e le altre restano fuori) + ciò che deve ancora entrare questo mese. I luoghi dei contanti sono facoltativi e servono solo a contare dove sono i soldi. _(nell’app c’è uno schema)_

## Backup e Ripristino

**Dove sono i backup e il ripristino?**
In Impostazioni → Copie e Recupero, tutto nello stesso posto: lo stato della protezione con Esegui Backup Ora (file e destinazioni insieme), Ripristina una Copia (copie automatiche, un file, la cassaforte o la copia di un altro membro) e Ho Perso un Telefono. Eliminare dati non elimina le copie già fatte.

## SmollSpeak

**Che cos’è SmollSpeak?**
È il linguaggio dell’app: ogni schermata, scheda, pulsante e movimento ha un nome che non cambia con la lingua né con la versione, per esempio accounts/bank. Serve a dire a un’altra persona, o a un’IA, dove si trova esattamente qualcosa. Incolla uno di questi nomi nella ricerca di questo Aiuto e l’app apre il punto; puoi anche scrivere le parole, per esempio «portafoglio». Esporta Skill crea un file che insegna questi nomi a un’IA (Claude o un’altra compatibile con Agent Skills). La skill non contiene dati della casa. Dopo un aggiornamento dell’app, esportala di nuovo perché conosca le novità.

**I conti non tornano: come invio i dati per un controllo?**
Nell’Aiuto, in SmollSpeak, tocca Salva Rapporto e invia il file a chi lo controllerà, per esempio insieme all’estratto conto. Il rapporto indica la versione dell’app e spiega ogni campo, quindi resta comprensibile anche in seguito. Contiene persone, conti, carte, regole e movimenti; restano fuori chiavi, PIN, password, numeri di carta, sincronizzazione, bambini, pasti e salute. Se chi lo riceve non ha bisogno dei nomi, spunta «Sostituisci Nomi con Codici» prima di salvare: importi e date restano. Solo chi gestisce le impostazioni vede questo pulsante.

**Mi hanno mandato un file di correzioni: che cosa fa?**
Porta le correzioni che qualcuno, o un’IA, ha preparato a partire dal tuo rapporto. In Aiuto, sotto SmollSpeak, tocca Apri File di Correzioni. L’app mostra ogni correzione con quello che c’è adesso e come sarà, e quanto cambiano i saldi. Non tocca nulla finché non premi il pulsante per farle, ed è tutto o niente: se una non va più bene, perché il movimento è cambiato dopo il rapporto, non se ne fa nessuna. Lo stesso file non entra due volte. Annulla resta nello stesso posto finché non applichi un altro file, sul telefono dove l’hai applicato. Solo gli amministratori e i gestori che vedono le finanze hanno questo pulsante.

## Aggiornamenti

**Come aggiorno l’app senza collegarmi a internet?**
Scarica il nuovo file (.apk) altrove, copialo sul telefono e sceglilo in Modalità Offline → Aggiorna l’App Manualmente. L’app confronta le versioni, ti dice se puoi installare sopra o se conviene fare backup e ripristino, e apre l’installer di Android. I tuoi dati restano.

**Posso installare un aggiornamento sopra quello attuale, o devo fare backup e ripristino?**
In Impostazioni → Aggiornamenti dell’App → Aggiorna l’App Manualmente, l’app ti dice se il file va bene. Di regola si installa sopra; solo se la tua versione è molto vecchia, o saltando più versioni principali, è meglio salvare e ripristinare. In ogni caso l’app converte da sola i vecchi dati alla nuova architettura e prima crea una copia di sicurezza.

## Per Iniziare

**Esiste una configurazione guidata al primo avvio?**
Sì. Su una nuova installazione l’app apre un breve assistente: lingua e valuta, esempi o partire vuoti, il tuo nome e le altre persone della famiglia, dove restano i dati (solo sul telefono, sincronizzati o 100 % offline), un primo passo e un tutorial di base. Puoi saltarlo e rivederlo quando vuoi in Aiuto → Assistente di configurazione. Se l’app si chiude a metà, l’assistente si riapre finché non lo termini o lo salti.

**Che cos'è la scheda Primi Passi in Home?**
Dopo la procedura guidata, Home mostra tre passi: registrare un movimento, creare la lista della spesa e aggiungere un contratto o una bolletta. Ognuno apre la schermata giusta, si spunta da solo e la scheda scompare quando sono fatti tutti e tre. Nascondi la toglie prima. In Modalità Semplice il passo del contratto viene omesso.

**Che cos'è la Modalità Semplice?**
Una modalità facoltativa che lascia Home e la barra in basso con Movimenti, Liste, Dispensa e Finanze, più avvisi, Impostazioni e Aiuto. Conti e Carte, Decime, Contratti, Piani e le schede extra di Home sono solo messi da parte, non cancellati: i dati continuano a sincronizzarsi, i moduli funzionano e un avviso o un collegamento li apre ancora. Si sceglie nella procedura guidata o in Impostazioni. Mostra Tutto in Home la disattiva.

**Posso usare SmollSpenda nel browser?**
Sì. La versione online è su ismaelmatoso.github.io/smollspenda-app e completa l'app del telefono: serve per provare, per inviare dati dal computer al server della casa o per spiegare l'app a qualcuno. Alla prima visita scegli la lingua (quella del browser è già selezionata) e uno dei tre ingressi: Prima Volta (breve spiegazione), Modalità Demo (famiglia inventata per esercitarsi) o Uso Già SmollSpenda. La lingua si cambia quando vuoi con il pulsante 🌐. I dati restano solo in quel browser, quindi conserva una copia (Impostazioni, Dati). Online non compare ciò che richiede l'app Android: blocco con impronta, avvisi ad app chiusa, aggiornamenti, Modalità Offline e Google Drive, OneDrive e Dropbox; la sincronizzazione funziona con server WebDAV o S3 che consentono il sito (CORS). Apre anche una Visita in Sola Lettura che ti hanno inviato.

**Posso provare l'app senza i miei dati?**
Sì, nella versione online: la Modalità Demo. Apre una casa a parte con una famiglia inventata, mesi di movimenti, contratti, un piano di risparmio e piani di pasti e di dieta. Serve per esercitarsi o per spiegare l'app a qualcuno. Non sincronizza, non usa l'IA e la tua casa resta intatta. Ripristina Demo crea dati nuovi; Esci dalla Modalità Demo torna alla tua casa. Si trova anche in Impostazioni, Versione Online.

## Parole Usate nell'App

**Che cos'è un salvadanaio?**
Una busta dentro un conto per mettere da parte denaro per un obiettivo, come le vacanze o le tasse. Il denaro resta nel conto; il salvadanaio lo segna solo come accantonato, quindi non conta mai come entrata o spesa.

**Cos'è la linea di galleggiamento?**
Il livello da cui parte il tuo denaro: ciò che i conti contenevano prima del primo movimento. La stima di ciò che resta è la linea di galleggiamento più il flusso da allora (entrate meno spese). Salvadanai e linea di galleggiamento restano fuori da entrate e spese.

**Cosa significa Ricorrenti da Registrare?**
Movimenti che si ripetono ogni mese, come l'affitto, gli abbonamenti o il bonifico mensile di un piano. Ogni mese restano lì in attesa che tu regoli giorno e importo e poi li registri come movimenti reali.

## Schermo Occupato e Suggerimenti

**Perché lo schermo si oscura e a cosa serve l'icona in alto?**
Quando un'azione richiede tempo (sincronizzare, ripristinare, leggere uno scontrino o un estratto), lo schermo si oscura con un indicatore per bloccare tocchi accidentali; torna normale da solo alla fine, o dopo 45 s con un avviso. Un secondo tocco sullo stesso pulsante entro mezzo secondo viene ignorato. Tieni premuto un pulsante per vedere il nome della funzione. L'icona in alto compare solo quando c'è qualcosa da sapere: ↻ in corso, ⏸ destinazione in attesa, ! errore; toccala per aprire le impostazioni di sincronizzazione. Quando c’è una nuova versione, l’avviso nella Home ha il pulsante Aggiorna Ora; durante il download lo schermo si scurisce e mostra “Aggiornamento in corso…” finché si apre l’installatore di Android. Tocca l’icona per vedere quale destinazione è fallita e perché; poi apre le destinazioni di sincronizzazione nelle Impostazioni.

## Aspetto

**Come scelgo rapidamente la data di oggi?**
Tocca un campo data: si apre un calendario con il pulsante «Oggi». Toccalo e la data diventa quella di oggi; «Cancella» svuota il campo e «Annulla» (o il tasto Indietro) chiude senza cambiare nulla. Nel modulo dei movimenti «Oggi» passa anche al mese corrente.

**La dimensione del testo segue quella del telefono?**
Sì, finché non ne scegli un’altra. In Impostazioni › Aspetto › Dimensione del Testo, «Sistema» (predefinito) segue la dimensione del testo del telefono; scegliere una dimensione la fissa, qualunque sia quella del telefono. Per tornare a seguire il telefono, tocca «Sistema». Un titolo lungo va su due righe invece di essere tagliato.

**I pulsanti possono mostrare solo icone o solo testo?**
Misto mostra icona e testo. Solo Icone nasconde il testo dove l'icona basta (tieni premuto un pulsante per vederne il nome). Solo Testo toglie anche i emoji davanti alle etichette. Lo stile delle icone segue il tema. Sì. In Impostazioni › Aspetto › Icone scegli Solo Testo, Misto o Solo Icone. In Solo Icone resta solo l'icona; mantengono il testo il pulsante principale di ogni schermata (quello che conclude il compito, il più evidente), le conferme, le schede e i filtri e i pulsanti che mostrano un valore; tieni premuto un pulsante per vedere cosa fa. Ogni tema ha il suo tratto: Cyberpunk sottile e luminoso, Kawaii spesso e arrotondato, Fantasy e Clean equilibrati. Le schede della Home hanno immagini proprie in ogni tema (Clean classico, Cyberpunk tecnologico con neon, Kawaii dolce in una bolla, Fantasy magico); in Solo Testo mantengono l’emoji.

**Come cambio l’icona dell’app? Posso mescolare temi e icone?**
In Impostazioni → Aspetto, in fondo all’elenco dei temi, trovi “Icona dell’App”. Attiva “Cambia l’Icona con il Tema” perché l’icona segua il tema, oppure disattivalo e scegli qualsiasi icona dall’elenco (mescola come vuoi: per esempio il tema Cyberpunk con l’icona Base). Ogni icona ha una versione chiara e una scura: sotto “Versione”, Automatica usa quella chiara in modalità chiara e quella scura nelle modalità scura e OLED (oppure ne forza una). L’anteprima mostra l’app e la schermata Home. Su Android l’icona della schermata Home cambia davvero; su iPhone e nella versione web cambia solo dentro l’app e nella scheda del browser. È un’impostazione di questo telefono. Ogni icona ha una versione chiara e una scura: in Automatica, la modalità chiara usa quella chiara e le modalità scura e OLED usano quella scura. Puoi combinare qualsiasi tema con qualsiasi icona. Su Android cambia anche l’icona della schermata Home (quando esci dall’app, per non chiudere mai la schermata aperta); su iPhone e nella versione web cambia solo dentro l’app e nella scheda del browser. _(nell’app c’è uno schema)_

**Posso leggere scontrini in un’altra lingua?**
Sì. Il lettore integrato riconosce scontrini in portoghese, inglese, spagnolo, francese, tedesco, italiano, olandese, ucraino e russo, qualunque sia la lingua dell’app. Per un’altra lingua (cinese, hindi, arabo, polacco, turco…) l’app la rileva dal testo, ti avvisa e ti lascia confermare la lingua; con l’IA attiva, legge lo scontrino in qualsiasi lingua. Una foto senza IA non viene letta come testo: solo PDF o testo incollato.

**Come insegno parole di un’altra lingua?**
Mentre leggi uno scontrino, scegli la categoria di una riga: l’app conserva la parola più significativa di quella riga per la lingua dello scontrino e la riconosce la volta successiva. In Impostazioni → Funzioni Intelligenti → Scontrini → “Parole degli Scontrini” puoi vedere, aggiungere o rimuovere parole per lingua. Le tue parole hanno la priorità su quelle integrate e sono condivise con la casa.

**In quali lingue è l’app e come la cambio?**
Português (Portugal), English (US), Español (España), Français, Deutsch, Italiano, Українська, Русский e Nederlands. Al primo avvio l’app usa la lingua del telefono; se non è una di queste, usa l’inglese. Per cambiare: Aspetto → Lingua. L’app si ricarica e i dati restano. I nomi che hai già salvato (categorie, liste, articoli) non vengono tradotti: sono tuoi.

**Cosa succede ai miei dati e ai miei piani se cambio lingua?**
Non si perde nulla: cambia solo la lingua dello schermo. Ciò che hai digitato (nomi di liste, prodotti, piani, conti, note) resta esattamente come l’hai scritto. I nomi che l’app fornisce (categorie, ricette, ingredienti, orari dei pasti) e i testi che genera, come “Piano: Vacanza” nei trasferimenti automatici o il nome predefinito di un pasto o di un piano alimentare, compaiono nella nuova lingua. Le voci già registrate sono storia e non vengono riscritte. Importi, date e valuta non cambiano, solo il modo in cui vengono mostrati. In casa, ogni persona può usare la propria lingua sul proprio telefono: nessuno modifica o traduce i dati degli altri.

**Come cambio il paese usato per le ricette e l’IA?**
In Impostazioni → Aspetto → Paese. Per impostazione predefinita segue la lingua (inglese → Stati Uniti, portoghese → Portogallo, ecc.). Scegli il paese in cui vivi: l’app si ricarica e i tuoi dati non vengono toccati. Puoi anche tornare ad «Automatico».

**Come cambio la valuta (€, $, £, ¥, ₴, ₽, R$, Kz, CA$, A$, CHF, MX$, AR$, ₲)?**
In Aspetto → Valuta (o nella procedura guidata). Cambia solo il simbolo e la formattazione; i valori non vengono convertiti. La scelta appartiene a questo telefono.

**L’aspetto è uguale per tutti in casa?**
L’aspetto è per dispositivo: ogni persona della casa sceglie il proprio. Vale per tutta la schermata. Salvato solo su questo dispositivo. I colori con significato restano uguali in ogni tema: verde per le entrate, rosso per le spese, blu e giallo per i salvadanai.

## Stato del Progetto

**🐞 Due Rotazioni di Chiave Contemporanee**
Se due amministratori ruotano la chiave della famiglia esattamente nello stesso momento, l’elenco dei membri può differire tra i telefoni. È raro; ruota una alla volta e controlla poi l’elenco dei membri.

**🐞 Approvare Inviti Solo dal Telefono di Origine**
Se quel telefono è spento o perso, un altro amministratore non può ancora approvare la richiesta. Crea un nuovo invito dal telefono di un altro amministratore.

**🛠 Promemoria della Famiglia per le Liste**
Previsto: chi usa solo le Liste vedrà i promemoria della famiglia nella Home, anche senza l’agenda.

**🛠 Canale di Aggiornamenti Beta (Facoltativo)**
Previsto, dopo la versione 1: ricevere le versioni di prova solo se vuoi.

**🛠 Revisione delle Traduzioni da Madrelingua**
Previsto: dei madrelingua riveranno le 9 lingue prima della versione 1. Se trovi un errore di traduzione, dillo a noi.
