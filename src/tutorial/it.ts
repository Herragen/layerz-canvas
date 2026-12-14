export const tutorialItalian = {
  'tutorial.website.custom': ({ url }: { url: string }) =>
    `I flussi di lavoro aggiungono esperienze a un sito web di destinazione. Aprire il controllo del sito web e salvare il target di pratica: ${url}. Il tuo host fornisce questo sito di pratica e il suo ponte di anteprima.`,
  'tutorial.restoreContent':
    'Il contenuto HTML predefinito è cambiato. Usa «Annulla» per ripristinarlo oppure elimina questa finestra popover e aggiungine una nuova dalla libreria.',
  'tutorial.untitled': 'Flusso di lavoro senza titolo',
  'tutorial.entry': 'Avvia il tutorial interattivo',
  'tutorial.progress': ({ current, total }: { current: number; total: number }) =>
    `Passo ${current} di ${total}`,
  'tutorial.back': 'Indietro',
  'tutorial.continue': 'Continua',
  'tutorial.exit': 'Esci',
  'tutorial.keepEditing': 'Continua a modificare',
  'tutorial.ready': 'Pronto per continuare',
  'tutorial.pending': 'Completa l’istruzione per continuare',
  'tutorial.pendingShort': 'Completa questo passaggio',
  'tutorial.intro.title': 'Costruisci la tua prima esperienza digitale.',
  'tutorial.intro.body': 'Seleziona «Continua» per iniziare.',
  'tutorial.name.title': 'Assegna un nome al flusso di lavoro',
  'tutorial.name.body':
    'Dare al vostro flusso di lavoro un nome utilizzando il campo dei nomi del flusso di lavoro, ad esempio, “Il mio primo flusso di lavoro”. Qualsiasi nome non vuoto diverso dai lavori predefiniti.',
  'tutorial.intro.about':
    'La piattaforma Digital Experience (DXP) aiuta i team a creare, gestire e personalizzare le esperienze attraverso i canali digitali. Visual DXP si concentra sulle esperienze del sito: si collegano i trigger e le azioni in un flusso di lavoro visivo per decidere cosa vedono i visitatori e quando.',
  'tutorial.intro.exercise':
    'Si costruirà un flusso di lavoro che mostra un popover accogliente dopo un breve ritardo, testarlo sul sito demo, e scoprire strumenti per aiutarvi a creare di più.',
  'tutorial.website.title': 'Scegli il sito demo',
  'tutorial.website.body':
    "I flussi di lavoro aggiungono esperienze a un sito web di destinazione. Aprire il controllo del sito web, lasciare l'ingresso vuoto per utilizzare il sito web demo o aggiungere il proprio sito web e infine salvare.",
  'tutorial.website.demo': 'Utilizzare il sito web demo',
  'tutorial.trigger.title': 'Aggiungi un grilletto',
  'tutorial.trigger.body':
    'Un trigger stabilisce quando inizia il flusso di lavoro. Fai clic su «Trigger» nella libreria dei nodi oppure trascinalo nell’area di lavoro.',
  'tutorial.event.title': 'Conferma il caricamento della pagina',
  'tutorial.event.body':
    'Seleziona il trigger e apri «Avvia quando». Scegli «La pagina viene caricata» e conferma qui sotto. Il flusso si avvia quando si carica la pagina di destinazione.',
  'tutorial.confirmEvent': 'Conferma il caricamento della pagina',
  'tutorial.showSettings': 'Mostra impostazioni del nodo',
  'tutorial.delay.title': 'Aspetta un secondo.',
  'tutorial.delay.body':
    'Aggiungi un nodo «Attesa» e apri le sue impostazioni. Imposta «Attendi» su 1.000 ms (1 secondo). La finestra popover appare al termine dell’attesa.',
  'tutorial.popover.title': 'Aggiungi un popover',
  'tutorial.popover.body':
    "Aggiungi Popover dalla libreria e apri le sue impostazioni. Un popover visualizza contenuti sul sito web. Scegli Modifica popover per aprire l'editor a schermo intero. Guarda il contenuto HTML e la posizione nella barra laterale, e prova le anteprime Desktop e Mobile. Mantenere il contenuto HTML predefinito e tutte le altre impostazioni invariate per questo esercizio.",
  'tutorial.connect.title': 'Collegare il flusso di lavoro',
  'tutorial.connect.body':
    'Distanzia i nodi nell’area di lavoro. Trascina dal cerchio di uscita a destra di «Trigger» al cerchio di ingresso a sinistra di «Attesa». Poi collega «Attesa» a «Finestra popover».',
  'tutorial.connectionHint': 'Trigger → Attesa → Finestra popover',
  'tutorial.test.title': 'Prova il flusso di lavoro',
  'tutorial.test.body':
    'Apri «Prova il flusso di lavoro» e premi «Esegui il flusso di lavoro» nell’anteprima. Dopo circa un secondo dovrebbe apparire la finestra popover predefinita sul sito dimostrativo.',
  'tutorial.openTest': 'Prova il flusso di lavoro',
  'tutorial.result.title': 'Il tuo popover ha funzionato.',
  'tutorial.result.body':
    "Riavvia il flusso di lavoro di nuovo; Stop termina la corsa e rimuove i suoi effetti. Chiudere l'anteprima per tornare all'editor e scoprire più strumenti.",
  'tutorial.closePreview': "Torna all'editor",
  'tutorial.ai.title': 'Scopri la chat AI',
  'tutorial.ai.body':
    "Aprire chat AI. Chiedere AI per generare un popover per qualsiasi contenuto di cui hai bisogno - una promozione, annuncio, invito alla newsletter, o qualcos'altro. Può utilizzare il branding del sito web di destinazione per mantenere il risultato sul marchio.",
  'tutorial.ai.example':
    '“Crea un popover che annuncia la nostra collezione autunnale, utilizzando il branding di questo sito web.”',
  'tutorial.ai.branding':
    "Branding viene utilizzato quando è stato catturato un profilo del sito corrispondente, incluso per la demo incorporata. Il profilo fornisce colori osservati, tipografia e stili di pulsante per l'AI. Nessun messaggio o generazione è necessario qui.",
  'tutorial.ai.unavailable':
    "Se non è disponibile, configurare o sbloccare un provider in Impostazioni AI, o chiedere all'host di configurare il servizio. È possibile continuare senza credenziali o una richiesta.",
  'tutorial.help.title': 'Scoprire Canvas Aiuto',
  'tutorial.help.body':
    "Aiuta a ispezionare la guida sull'aggiunta, l'organizzazione, la configurazione e la connessione dei nodi, i controlli di tela e le scorciatoie della tastiera.",
  'tutorial.export.title': "Scopri l'esportazione del flusso di lavoro",
  'tutorial.export.body':
    "JavaScript esporta uno script standalone per il tuo sito web di destinazione; Workflow JSON salva una definizione modificabile. Copia e scarica sono disponibili per l'esportazione. Ispezionare le opzioni, quindi chiudere la finestra di dialogo; non è necessario alcun download. La demo è per la pratica: l'implementazione reale richiede la configurazione e la validazione dell'obiettivo del tuo sito web previsto.",
  'tutorial.presets.title': 'Scoprire Presets',
  'tutorial.presets.body':
    'Apri «Modelli». I modelli sono punti di partenza modificabili per le esperienze più comuni. Applicare un modello sostituisce il nome, i nodi e i collegamenti del flusso e conserva il sito di destinazione. Puoi annullare la modifica.',
  'tutorial.finish.title': "Hai costruito un'esperienza digitale",
  'tutorial.finish.body':
    'Hai creato nodi, configurato un trigger di carico pagina e un secondo di ritardo, collegato il flusso di lavoro e testato il popover predefinito. Continua a costruire con gli strumenti che hai appena esplorato.',
  'tutorial.recovery':
    'Un prerequisito cambiato. Torna al passaggio indicato per ripararlo; il vostro lavoro è conservato.',
  'tutorial.repair': 'Recensione passo richiesto',
  'tutorial.runtimeError':
    "Controllare il registro di esecuzione, confermare il sito demo e le impostazioni richieste, quindi ricaricare l'anteprima e eseguire di nuovo.",
  'tutorial.reset.title': 'Avviare un nuovo tutorial?',
  'tutorial.reset.body':
    "Salvare una copia utilizzando l'esportazione del flusso di lavoro prima di resettare. Iniziare a sgomberare la tela in un'unica modifica impossibile. cancella tutto invariato.",
  'tutorial.restart': 'Ripristinare la tela e iniziare',
  'tutorial.backup': 'Salva il flusso di lavoro JSON',
  'tutorial.mismatch.title': 'Verificare il progresso del tutorial salvato',
  'tutorial.mismatch.body':
    'Questo flusso di lavoro differisce dal tutorial salvato. Riprendi e ripara i passi mancanti su questa tela, o ricomincia dopo aver salvato il tuo lavoro attuale.',
  'tutorial.resumeRepair': 'Ripresa e riparazione',
  'tutorial.startOver': 'Cominciate da...',
  'tutorial.workflowName': 'Nome del flusso di lavoro',
  'tutorial.backupNote':
    "Flusso di lavoro JSON conserva questa tela, compresa la sua pratica o l'obiettivo del sito incompiuto. JavaScript la distribuzione richiede un obiettivo di produzione valido.",
};
