import type { BuilderMessages } from '../../lib/i18n';
import { tutorialItalian } from '../../tutorial/it';

export const italianMessages = {
  ...tutorialItalian,
  'analytics.payload': 'Pagamenti (JSON)',
  'analytics.payloadHint':
    'Opzionale oggetto JSON di parametri di evento. Non includere informazioni personali.',
  'analytics.invalidPayload': "Inserisci un oggetto JSON valido per il carico utile dell'evento.",
  'analytics.invalidPayloadKey':
    'I nomi dei parametri di payload devono iniziare con una lettera, utilizzare fino a 40 lettere, numeri o underscore, e non devono sovrascrivere i campi di analisi riservati.',
  'analytics.setupSuggestion':
    "Impostare un'integrazione di analisi per capire come i visitatori procedono attraverso i flussi di lavoro, confrontare gli esperimenti e tracciare le milestones. Selezionare Google Analytics sopra per configurare l'integrazione e visualizzare la guida di configurazione.",
  'analytics.guide.title': 'Guida',
  'analytics.guide.intro':
    'Collegare Visual DXP a Google Analytics 4 (GA4), quindi trasformare gli eventi del flusso di lavoro in report utili.',
  'analytics.guide.conceptsTitle': '1. Capire che cosa viene misurato',
  'analytics.guide.concepts':
    'Visual DXP gestisce il flusso di lavoro ed emette eventi. Il tag Google del sito o Google Tag Manager (GTM) li consegna a GA4. Un evento registra qualcosa che è accaduto; i parametri lo descrivono. Una dimensione personalizzata rende disponibile un parametro di testo nelle relazioni.',
  'analytics.guide.identifiers':
    'La misura G- ID identifica un GA4 web stream. Flusso di lavoro ID identifica il tuo viaggio; la versione di report distingue le revisioni. Sperimentazione ID identifica un A/B assegnazione ed è separato dalla misura ID. Impostare ID stabili prima di pubblicare. Se non impostato, flusso di lavoro ID utilizza il nome del flusso di lavoro, la versione di report utilizza 1, e Experiment ID utilizza il nodo ID.',
  'analytics.guide.setupTitle': '2. Collegare il sito e scegliere un metodo di consegna',
  'analytics.guide.prerequisites':
    "Utilizzare un GA4 proprietà con un flusso di dati web e un tag Google funzionante sul sito web di destinazione. È necessario accedere al sito web o al suo GTM contenitore, e GA4 Accesso dell'editore per configurare le definizioni personalizzate. Visual DXP non installa un tag o crea un GA4 proprietà.",
  'analytics.guide.configure':
    'Selezionare Google Analytics sopra, impostare Workflow ID e Reporting versione, e scegliere Google tag o Google Tag Manager. Utilizzare un percorso per questi eventi per evitare la raccolta duplicata.',
  'analytics.guide.milestones':
    'Scegli un nome statico come offer_accepted: 1–40 lettere ASCII, numeri, o underscore, a partire da una lettera. I nomi sono sensibili al caso; nomi riservati e prefissi come dxp_ vengono rifiutati.',
  'analytics.guide.deploy':
    "Esportare il flusso di lavoro e caricare il suo script sul sito web di destinazione configurato. Lo script deve corrispondere al suo obiettivo URL. Testare un vero trigger su quella pagina; l'anteprima dell'editor simula solo l'analisi.",
  'analytics.guide.tagSetup':
    "Scegliere Google tag quando la pagina espone window.gtag. Visual DXP chiama l'evento esistente API. Lasciare la misura opzionale ID vuoto per utilizzare le destinazioni esistenti, o inserire il G- stream previsto ID per impostare send_to. Questo campo percorsi eventi; non installa o inizializza Google Analytics. Caricare il tag esistente prima che il flusso di lavoro possa sparare.",
  'analytics.guide.gtmVariables':
    'In GTM, creare variabili di livello dati per i parametri che invieremo, utilizzando i loro nomi esatti qui sotto. Ad esempio, nominare una variabile DLV - workflow_id e impostare il suo nome variabile di livello di dati a workflow_id.',
  'analytics.guide.gtmTrigger':
    'Creare un trigger personalizzato separato per ciascuno dei tre nomi degli eventi dxp_workflow_* e ogni nome di milestone. Utilizzare il nome esatto, inclusa la capitalizzazione. Ad esempio, il trigger start-event corrisponde a dxp_workflow_started.',
  'analytics.guide.gtmTag':
    "Creare un Google Analytics: GA4 Tag evento per ogni evento, selezionare la misura prevista ID, e utilizzare il nome esatto dell'evento. Mappa i parametri dell'evento per le variabili del livello di dati, quindi allega il trigger personalizzato corrispondente dell'evento. dataLayer spingere da solo non invia nulla GA4.",
  'analytics.guide.gtmOptional':
    'Per i campi di prova solo su dxp_workflow_step, utilizzare un tag/trigger separato limitato a step_type = experiment ed escludere questi passaggi dal tag passo generale, evitando così eventi duplicati e valori opzionali stanti conservati nello strato di dati.',
  'analytics.guide.gtmPublish':
    "Utilizzare GTM Preview / Tag Assistant per verificare l'evento e il tag di registrazione, quindi inviare e pubblicare le modifiche del contenitore. Configurare la destinazione GA4 in GTM; Visual DXP di misura opzionale ID è utilizzato solo dalla consegna del tag di Google.",
  'analytics.guide.gtmExample':
    "Esempio esatto nome dell'evento per un trigger personalizzato dell'evento. Creare trigger di corrispondenza per gli altri eventi del ciclo di vita e pietre miliari.",
  'analytics.guide.eventsTitle': '3. Conoscere gli eventi e i loro parametri',
  'analytics.guide.eventsCaption': "Eventi emessi dall'integrazione condivisa",
  'analytics.guide.event': 'Evento',
  'analytics.guide.meaning': 'Quando viene inviato e cosa significa',
  'analytics.guide.started':
    'Una volta per ogni invocazione del grilletto, prima di eseguire il suo percorso.',
  'analytics.guide.step':
    'Include step_id, step_type e step_index. Le condizioni e gli esperimenti aggiungono branch; gli esperimenti aggiungono anche experiment_id e variant_id (a o b).',
  'analytics.guide.completed':
    'Aggiunge step_count. Questo significa che il flusso di lavoro è andato correttamente, non che un visitatore convertito. Le richieste fallite HTTP sopprimono il completamento anche se continua un percorso di errore.',
  'analytics.guide.custom':
    'Incendi ogni volta che il nodo esegue, con step_id e step_type. Definisci i tuoi nomi delle pietre miliari; sono inclusi solo i valori in arrivo esplicitamente mappati in Payload.',
  'analytics.guide.commonParameters':
    "Ogni evento sopra incluso workflow_id, workflow_version, trigger_id e run_id. La corsa ID collega gli eventi da un'invocazione di attivazione, incluse le operazioni di sovrapposizione. I nomi sono identificatori di passo stabili, non le loro etichette di visualizzazione modificabili. DebugView.",
  'analytics.guide.repetition':
    'I corpi e i nodi di pietra miliare segnalano ogni esecuzione; il passaggio di Loop viene segnalato dopo le sue iterazioni corporee. Un nodo evento Track emette sia il suo evento personalizzato che il normale evento di flusso di lavoro.',
  'analytics.guide.verifyTitle': '4. Verificare la raccolta prima dei rapporti di costruzione',
  'analytics.guide.preview':
    "Eseguire l'anteprima dell'editor e controllare i nomi e i parametri degli eventi simulati nel suo registro di esecuzione.",
  'analytics.guide.liveTest':
    'Testare lo script esportato sul sito web di destinazione con la modalità GTM Preview / Tag Assistant o GA4 debug abilitato tramite il tag esistente. Visual DXP non abilita automaticamente debug_mode. Aprire GA4 Admin → DebugView e selezionare il dispositivo di prova.',
  'analytics.guide.inspect':
    "Accendere il trigger, seguire il percorso previsto, e ispezionare l'ordine evento, workflow ID, step ID e la variante assegnata. Verificare le pietre miliari personalizzate separatamente. “Queued” in un registro Visual DXP significa che il browser API ha accettato l'evento, non che GA4 l'ha ricevuto.",
  'analytics.guide.troubleshoot':
    'Se mancano gli eventi, controlla il target URL, il metodo di consegna selezionato, la disponibilità dei tag, la destinazione ID, i trigger GTM pubblicati e le mappature dei parametri. Le impostazioni del consenso, i bloccanti e i guasti della rete possono impedire la raccolta.',
  'analytics.guide.dimensionsTitle': '5. Rendere i parametri disponibili nei rapporti GA4',
  'analytics.guide.dimensionsSetup':
    "In GA4 Admin → Definizioni personalizzate → Creare dimensione personalizzata, dare alla dimensione un nome leggibile, scegliere Campo eventi, e inserire il nome esatto dei parametri dell'evento. Inizia con i campi necessari per il rapporto; la creazione di una dimensione non fa Visual DXP inviare nuovi dati.",
  'analytics.guide.workflowDimensions':
    'Filtra i risultati a un flusso di lavoro e una revisione di reportistica.',
  'analytics.guide.stepDimensions':
    "Identificare l'azione, il suo tipo di nodo, e il grilletto che ha iniziato la corsa.",
  'analytics.guide.experimentDimensions':
    'Confronta le assegnazioni degli esperimenti e i percorsi selezionati. Questi campi sono presenti solo sugli eventi del flusso di lavoro applicabili.',
  'analytics.guide.numericParameters':
    'Ordine numerico e numero di passaggi riusciti. Per i report aggregati, usa metriche personalizzate con ambito Evento.',
  'analytics.guide.runParameter':
    "Evita di registrarlo come una dimensione personalizzata a causa della sua elevata cardinalità; tienilo per l'analisi di eventi grezzi.",
  'analytics.guide.dimensionValues':
    'Registrare i nomi dei parametri, non ogni valore possibile: ID e a/b arrivano automaticamente. Consentire 24–48 ore per le dimensioni personalizzate configurate di nuovo per essere disponibili nel report. DebugView per i controlli di raccolta immediata.',
  'analytics.guide.reportingTitle': '6. Costruire un imbuto e confrontare gli esperimenti',
  'analytics.guide.funnel':
    "In GA4 Esplora → Esplorazione deimbuti, definisce i passi per nome dell'evento. Filtro a workflow_id e workflow_version. Utilizzare nomi di pietre miliari personalizzati, o dxp_workflow_step con una condizione step_id. L'esempio qui sotto richiede di aggiungere entrambi i nodi di pietra miliare ai percorsi appropriati.",
  'analytics.guide.funnelRules':
    "Utilizzare un imbuto chiuso quando gli utenti devono iniziare al primo passo; utilizzare un imbuto aperto quando l'ingresso a gradini successivi è significativo. Preferire indirettamente seguire i passaggi quando altri eventi del flusso di lavoro si verificano tra. Impostare una finestra di tempo adatto. Imbuti GA4 contare gli utenti, non esecuzioni runtime esatte; utilizzare le esportazioni grezze raggruppate da run_id per l'analisi a corsa.",
  'analytics.guide.experiments':
    'Un passo di esperimento invia experiment_id e variant_id Costruire segmenti di confronto dal suo evento di assegnazione, quindi confrontare le pietre miliari a valle per A e B. variant_id; non assumere una semplice ripartizione variante su quegli eventi funzionerà. ID stabile durante un test; cambiandolo inizia nuove assegnazioni del browser.',
  'analytics.guide.scope':
    "Visual DXP esegue l'esperimento e GA4 segnala le osservazioni. Questo non crea un esperimento GA nativo o determina automaticamente il significato statistico. La guida di integrazione di Google copre “In-house e esperimenti personalizzati”. Una pietra miliare dovrebbe confermare un risultato reale; il completamento del flusso di lavoro da solo non è una conversione.",
  'analytics.guide.privacyTitle': '7. Dati e privacy',
  'analytics.guide.privacy':
    'Visual DXP invia metadati incorporati e valori personalizzati mappati esplicitamente in Payload. Non mappare mai informazioni personali o segreti. Riutilizza la configurazione di analisi e consenso del sito. Utilizzare i nomi di report descrittivi e pietre miliari, senza informazioni personali.',
  'analytics.guide.tagLink': 'Guida di Google: inviare eventi GA4',
  'analytics.guide.gtmLink': 'Guida di Google: configurare tag eventi GA4',
  'analytics.guide.dimensionsLink': 'Guida di Google: dimensioni personalizzate per eventi',
  'analytics.guide.debugLink': 'Guida di Google: DebugView',
  'analytics.guide.funnelLink': "Guida di Google: l'esplorazione di imbuto",
  'analytics.guide.experimentLink': 'Guida di Google: integrazioni di esperimenti',
  'analytics.gtmHint':
    'Spinge il flusso di lavoro, la pietra miliare e gli eventi di esperimento per gli eventi dataLayer esistenti. Configurare i trigger di eventi personalizzati GTM, variabili di livello di dati e tag evento GA4 per ogni nome di evento che si desidera raccogliere.',
  'nodes.track-event.label': 'Registra evento',
  'nodes.track-event.description':
    "Invia un evento personalizzato attraverso l'integrazione di analisi del flusso di lavoro. Usalo per segnare una pietra miliare su un percorso scelto.",
  'analytics.chooseEventName': "Scegli un nome dell'evento",
  'analytics.eventName': "Nome dell'evento",
  'analytics.eventNameHint':
    'Utilizzare 1–40 lettere, numeri o underscores, a partire da una lettera. Ad esempio: offer_accepted. I nomi sono sensibili al caso.',
  'analytics.invalidEventName':
    'Utilizzare un nome di evento di 1–40 lettere, numeri, o underscores, a partire da una lettera.',
  'analytics.reservedEventName':
    'Scegli un nome di evento personalizzato che non è riservato da Google Analytics o Visual DXP.',
  'analytics.invalidIdentity':
    'Il flusso di lavoro ID e la versione di reporting devono contenere 1–100 caratteri.',
  'analytics.outputHint': "Continua al passo successivo, anche se l'analisi non è disponibile.",
  'analytics.milestoneHint':
    "Questo nodo richiede un'integrazione di analisi per inviare eventi. Configurare un'integrazione nella scheda Analytics.",
  'analytics.customDisabledHint':
    'Attiva Google Analytics nella scheda Analytics per inviare eventi personalizzati.',
  'analytics.workflowId': 'Flusso di lavoro ID',
  'analytics.workflowIdHint':
    'Rilevamento stabile ID inviato come workflow_id. Se non configurato, viene utilizzato il nome del flusso di lavoro. ID invariato quando si rinomina il flusso di lavoro.',
  'analytics.workflowVersion': 'Versione di segnalazione',
  'analytics.workflowVersionHint':
    'Inviato come workflow_version. Cambialo quando riviste il vostro imbuto in modo che i risultati possano essere confrontati con la versione.',
  'analytics.lifecycleHint':
    "Invia automaticamente dxp_workflow_started quando un grilletto spara, dxp_workflow_step dopo ogni azione o condizione di successo, e dxp_workflow_completed quando l'esecuzione termina senza errori di esecuzione o cancellazione.",
  'analytics.funnelGuide': "Impostare la segnalazione dell'imbuto del flusso di lavoro",
  'analytics.funnelGuideBody':
    'Registrare dimensioni personalizzate per eventi-scoped per workflow_id, workflow_version, step_id, step_type, trigger_id, e ramo come necessario. In GA4 Esplorazioni, costruire un imbuto da dxp_workflow_started attraverso dxp_workflow_step filtrato da step_id, o utilizzare i vostri eventi milestone personalizzati, per dxp_workflow_completed. In GTM, inoltrare tutti e tre gli eventi del ciclo di vita e i nomi degli eventi personalizzati utilizzando i trigger di eventi personalizzati, le variabili dei livelli di dati e GA4 tag eventi. Verificare con DebugView.',
  'analytics.runIdHint':
    "run_id gruppi eventi da un'invocazione di trigger, comprese le piste sovrapposte. Evitare di registrarlo come una dimensione personalizzata perché ogni corsa ha un valore unico. GA4 imbuti contano gli utenti; utilizzare le esportazioni di eventi grezzi per l'analisi esatta per-run.",
  'builder.analytics': 'Analisi',
  'analytics.description':
    'Configura i progressi del flusso di lavoro, le assegnazioni degli esperimenti e gli eventi di pietre miliari personalizzati qui.',
  'analytics.openSettings': 'Impostazioni analitiche aperte',
  'activity.analyticsUpdated': 'Impostazioni di analisi aggiornate',
  'errors.ai.semantic_review_failed':
    'Il flusso di lavoro non corrisponde ancora alla richiesta dopo la revisione. Non sono state applicate modifiche del flusso di lavoro.',
  'errors.ai.invalid_workflow_edit':
    "L'AI ha proposto una modifica del flusso di lavoro non valida. Non sono state applicate modifiche al flusso di lavoro.",
  'errors.ai.repeated_tool_loop':
    "L'AI ha ripetuto una modifica senza fare progressi. Non sono state applicate modifiche al flusso di lavoro. Prova una richiesta più specifica.",
  'nodes.experiment.label': 'Sperimentazione',
  'nodes.experiment.description':
    'Spacca i visitatori tra le varianti A e B. Utilizzalo per testare due esperienze con un traffico configurabile diviso e in assegnazioni costanti del browser.',
  'experiment.sharedAnalyticsHint':
    'Questo esperimento viene monitorato automaticamente dalla piattaforma di analisi configurata nella scheda Analytics.',
  'experiment.analytics': 'Analisi',
  'experiment.none': 'Nessun tracciamento',
  'experiment.premium': 'Premium',
  'experiment.id': 'Sperimentazione ID',
  'experiment.delivery': 'Consegna degli eventi',
  'experiment.gtag': 'Tag Google',
  'experiment.gtm': 'Google Tag Manager',
  'experiment.gtagHint':
    'Chiama la window.gtag. esistente del sito Lascia la misura ID vuota per utilizzare le sue destinazioni esistenti.',
  'experiment.measurementId': 'Misura GA4 ID (opzionale)',
  'experiment.measurementIdHint':
    'Quando il sito ha più destinazioni, immettere un ID per indirizzare un particolare flusso GA4.',
  'experiment.privacyHint':
    "Visual DXP non installa un altro tag o modifica il consenso del sito web. Gli eventi queued non sono confermati la consegna; l'analisi bloccata o mancante non fermerà il flusso di lavoro.",
  'experiment.invalidPlatform': 'Scegli una piattaforma di analisi supportata.',
  'experiment.requiredId': "Inserisci un Experiment ID per l'analisi.",
  'experiment.requiredSelector': "Scegli un elemento CTA per l'analisi.",
  'experiment.invalidInteraction': "Scegli un clic o una modifica per l'interazione CTA.",
  'experiment.invalidDelivery': 'Scegliere Google tag o Google Tag Manager consegna.',
  'experiment.invalidMeasurementId':
    'Inserisci una valida misura GA4 ID, come G-XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX',
  'experiment.trafficA': 'Traffico a A (%)',
  'experiment.splitHint':
    'B riceve il traffico rimanente. Le modifiche si applicano alle nuove assegnazioni; i visitatori esistenti mantengono la loro variante.',
  'experiment.key': 'Sperimentazione ID',
  'experiment.keyHint':
    "Cambiare l'esperimento ID per iniziare un nuovo esperimento. Lasciando questo vuoto utilizza lo ID del nodo",
  'experiment.assignmentHint':
    "Se l'archiviazione non è disponibile, comprese le anteprime sandboxed, durano solo fino al riavvio del flusso di lavoro. Collegare A e B alle esperienze che si desidera confrontare.",
  'experiment.variantA': 'Variante A',
  'experiment.variantB': 'Variante B',
  'experiment.outputA': 'Corri per A.',
  'experiment.outputB': 'Corri per B.',
  'experiment.invalidOutput': 'Collegare gli esperimenti utilizzando le uscite A o B.',
  'experiment.summary': ({ a, b }: { a: number; b: number }) => `A ${a}% · B ${b}%`,
  'nodes.transform.label': 'Trasformazione dei dati',
  'nodes.transform.description':
    'Seleziona un campo dai dati in arrivo e trasforma il suo valore. Il risultato viene passato ai passaggi a valle.',
  'transform.dataPath': 'Percorso dati',
  'transform.pathHint':
    "Lasciare vuoto per selezionare l'intero input. Utilizzare proprietà e indici di array, ad esempio user.items[0].name. Senza trasformazioni, il valore estratto passa invariato.",
  'transform.wholeValue': 'Valore totale',
  'transform.transformations': 'Trasformazioni',
  'transform.orderHint':
    "Esegue dall'alto verso il basso. Le operazioni di testo richiedono il testo. Metti un fallback prima quando un campo può essere mancante o nullo.",
  'transform.capitalize': 'Capitalizzare',
  'transform.lowercase': 'Valigia inferiore',
  'transform.uppercase': 'Valigia superiore',
  'transform.title-case': 'Titolo',
  'transform.trim': 'Rimuovi gli spazi iniziali e finali',
  'transform.prefix': 'Aggiungi il prefisso',
  'transform.suffix': 'Aggiungi suffisso',
  'transform.replace': 'Trovare e sostituire',
  'transform.fallback': 'Fallback per mancante o null',
  'transform.textToAdd': 'Testo da aggiungere',
  'transform.find': 'Trova',
  'transform.replacement': 'Sostituire con',
  'transform.replaceHint':
    'Sostituisce tutte le partite esatte. Il testo è letterale; le espressioni regolari non vengono utilizzate.',
  'transform.fallbackType': 'Tipo di ritorno',
  'transform.fallbackValue': 'Valore di ritorno',
  'transform.text': 'Testo',
  'transform.json': 'Valore JSON',
  'transform.invalidFallback':
    'Immettere JSON valido, come null, false, 0, "text", un oggetto, o un array. Questa modifica viene salvata quando lo JSON è valido.',
  'transform.add': 'Aggiungere la trasformazione',
  'transform.outputHint': 'Passa il valore selezionato e trasformato al prossimo nodo',
  'transform.summary': ({ path, count }: { path: string; count: number }) =>
    `${path} · ${count} ${count === 1 ? 'trasformazione' : 'trasformazioni'}`,
  'transform.operation': ({ number }: { number: number }) => `Trasformazione ${number}`,
  'transform.moveUp': ({ number }: { number: number }) =>
    `Spostare la trasformazione ${number} in su`,
  'transform.moveDown': ({ number }: { number: number }) =>
    `Spostare la trasformazione ${number} giù`,
  'transform.remove': ({ number }: { number: number }) => `Rimuovere la trasformazione ${number}`,
  'common.enterFullscreen': 'Inserisci la schermata completa',
  'common.exitFullscreen': 'Uscita a schermo intero',
  'nodeInspector.requestTemplates':
    'Utilizzare i dati in entrata nella URL, intestazioni o corpo con {{name}} o {{user.name}}. Anche gli indici Array come {{items[0].id}} funzionano.',
  'errors.data.emptyRequestTemplatePath':
    "Inserire un percorso dati all'interno dei brace dei modelli di richiesta.",
  'errors.data.unclosedRequestTemplate':
    'Chiudere le variabili del modello di richiesta con due bretelle di chiusura.',
  'errors.data.unresolvedRequestTemplatePath': ({ path }: { path: string }) =>
    `Richiesta modello percorso dati “${path}” non potrebbe essere risolto.`,
  'errors.data.emptyVariable':
    "Inserire un nome variabile all'interno di {{ }}; utilizzare {{$}} per l'intero valore in arrivo.",
  'errors.data.unclosedVariable':
    'Chiudere ogni variabile con brace corrispondenti, ad esempio {{name}}.',
  'errors.data.missingTargetVariable': ({ name }: { name: string }) =>
    `Variabile “${name}” manca nel selettore dell'elemento o nel nome dell'attributo.`,
  'aiSettings.assistantCredentials': 'credenziali di assistente',
  'aiSettings.aiSettings': "Impostazioni dell'intelligenza",
  'aiSettings.yourAiConnection': 'LA TUA CONNECAZIONE',
  'aiSettings.aiSettings2': "Impostazioni dell'intelligenza",
  'aiSettings.lockedUnlockToUseAi': "Bloccato — sbloccare per l'uso AI",
  'aiSettings.unavailableRestoreOrRemoveBrowserSettings':
    'Non disponibile — ripristinare o rimuovere le impostazioni del browser',
  'aiSettings.noSavedConfiguration': 'Nessuna configurazione salvata',
  'aiSettings.noActiveProvider': 'Nessun fornitore attivo',
  'canvasChat.checkAiConfiguration':
    'Controllare la configurazione del server o salvare un provider in Impostazioni AI.',
  'aiSettings.browserSettingsReady': 'Impostazioni del browser pronte',
  'aiSettings.aiProviders': 'Fornitori di AI',
  'aiSettings.active': 'Attivo',
  'aiSettings.invalidEndpoint': 'Endpoint non valido',
  'aiSettings.settingsUnavailable': 'Impostazioni non disponibili.',
  'aiSettings.browserCredentialsRequireAnHttpsAiServer':
    'Le credenziali del browser richiedono un server AI HTTPS.',
  'aiSettings.labelBrowserSettingsAreLockedUnlockBeforeUsingOrActivatingThem': ({
    label,
  }: {
    label: string;
  }) =>
    `Le impostazioni del browser ${label} sono bloccate. Sblocca prima di utilizzarle o attivarle.`,
  'aiSettings.labelSavedConfigurationIsReadySavedModelModel': ({
    label,
    model,
  }: {
    label: string;
    model: string;
  }) => `La configurazione salvata ${label} è pronta. Modello salvato: ${model}.`,
  'aiSettings.configureLabelBelowThenSaveAndActivateIt': ({ label }: { label: string }) =>
    `Configurare ${label} qui sotto, quindi salvarlo e attivarlo.`,
  'aiSettings.selfHostedSetupInformation': 'Informazioni di configurazione self-Hosted',
  'aiSettings.enterTheApiBaseUrlOfYourSelfHostedOpenaiCompatibleModel':
    'Connettersi a un server modello compatibile con OpenAI utilizzando qualsiasi HTTP(S) API base URL. Le richieste provengono dal backend, quindi il server deve essere raggiungibile da lì; localhost si riferisce alla macchina backend. Il modello deve supportare le chiamate degli strumenti per la modifica del flusso di lavoro.',
  'aiSettings.unlockedUseActivateSavedConfigurationToSelectThisProvider':
    'Sblocco. Utilizzare Attivare la configurazione salvata per selezionare questo provider.',
  'aiSettings.labelSavedAndActivated': ({ label }: { label: string }) =>
    `${label} salvato e attivato.`,
  'aiSettings.selfHostedApiBaseUrl': 'Base API auto-Hosted URL',
  'aiSettings.enterAKeyToReplaceSettingsUseActivateForSavedSettings':
    'Inserire una chiave per sostituire le impostazioni; utilizzare Attiva per le impostazioni salvate',
  'aiSettings.hideApiKey': 'Nascondi la chiave API',
  'aiSettings.showApiKey': 'Mostra la chiave API',
  'aiSettings.enterAnAvailableModelId': 'Inserisci un modello disponibile ID',
  'aiSettings.passphraseToUnlock': 'Passphrase per sbloccare',
  'aiSettings.encryptionPassphraseAtLeast12Characters':
    'Encryption passphrase (almeno 12 caratteri)',
  'aiSettings.unlockBrowserSettings': 'Sblocca le impostazioni del browser',
  'aiSettings.saveAndActivate': 'Salvare e attivare',
  'aiSettings.labelActivatedUsingSavedSettings': ({ label }: { label: string }) =>
    `${label} attivato utilizzando le impostazioni salvate.`,
  'aiSettings.activateSavedConfiguration': 'Attiva la configurazione salvata',
  'aiSettings.lock': 'Bloccaggio',
  'aiSettings.labelConfigurationRemovedConfigureItAgainBelowWhenYouReReady': ({
    label,
  }: {
    label: string;
  }) => `Rimossa la configurazione ${label}. Configuralo di nuovo qui sotto quando sei pronto.`,
  'aiSettings.removeBrowserSettings': 'Rimuovi le impostazioni del browser',
  'aiSettings.yourBrowserNormallyKeepsOtherWebsitesFromAccessingYourSavedApiKey':
    "Il tuo browser normalmente mantiene altri siti web dall'accesso al tuo salvato API Mentre la chiave è sbloccata, codice dannoso in questa applicazione o estensioni del browser con autorizzazioni speciali potrebbe ancora accedervi. Scegliere una forte passphrase che non si utilizza altrove, e tenerlo al sicuro—non possiamo recuperarlo se lo dimentichi.",
  'aiSettings.confirmNewServerOrigin': 'Confermare la nuova origine server',
  'activityPanel.today': 'Oggi',
  'activityPanel.yesterday':
    'Ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera, ieri sera ieri sera, ieri',
  'activityPanel.unknownDate': 'Data sconosciuta',
  'activityPanel.recentActivity': 'Attività recenti',
  'activityPanel.seeWhoChangedThisWorkflowAndWhen':
    'Vedere chi ha cambiato questo flusso di lavoro e quando.',
  'activityPanel.unknownTime': 'Tempo sconosciuto',
  'activityPanel.youReAllCaughtUp': 'Siete tutti in trappola.',
  'activityPanel.noActivityYet': 'Nessuna attività ancora',
  'activityPanel.changesToThisWorkflowWillAppearHere':
    'Le modifiche a questo flusso di lavoro appariranno qui.',
  'canvasChat.addAWelcomePopoverAfterA2SecondDelay':
    'Aggiungi un popover di benvenuto dopo un ritardo di 2 secondi',
  'canvasChat.explainThisWorkflow': 'Spiegare cosa fa questo flusso di lavoro',
  'canvasChat.changeTheSelectedStep': 'Modificare i nodi selezionati per',
  'canvasChat.explanationInterrupted':
    'Spiegazione interrotta. I cambiamenti del flusso di lavoro sono stati applicati.',
  'canvasChat.stoppedNoChangesWereMade': 'Non sono state apportate modifiche.',
  'canvasChat.valueNoChangesWereMade': ({ value }: { value: string }) =>
    `${value} Non sono state apportate modifiche.`,
  'canvasChat.aiChat': 'Chat IA',
  'canvasChat.yourWorkflowAssistant': 'Il tuo assistente al flusso di lavoro',
  'canvasChat.startANewConversation': 'Inizia una nuova conversazione',
  'canvasChat.newConversation': 'Nuova conversazione',
  'canvasChat.closeAiChat': 'Chiudi chat AI',
  'canvasChat.unlockActiveproviderInSettingsBelowToUseAi': ({
    activeProvider,
  }: {
    activeProvider: string;
  }) => `Sbloccare ${activeProvider} in Impostazioni AI per utilizzare AI`,
  'canvasChat.aiConfigurationIsIncorrectForActiveproviderCheckSettingsBelow': ({
    activeProvider,
  }: {
    activeProvider: string;
  }) =>
    `La configurazione dell'intelligenza artificiale non è corretta per ${activeProvider}. Controlla le impostazioni dell'intelligenza artificiale.`,
  'canvasChat.workingWithYourCurrentCanvas': 'Lavorare con la tua tela attuale',
  'canvasChat.aiConversation': 'Conversazione di AI',
  'canvasChat.whatWouldYouLikeToCreate': 'Cosa vorresti creare?',
  'canvasChat.askMeToAddStepsAdjustTheirSettingsOrConnectYourJourney':
    'Chiedimi di aggiungere i passaggi, regolare le impostazioni o collegare il tuo viaggio.',
  'canvasChat.connectYourAiAssistant': 'Collega il tuo assistente AI',
  'canvasChat.aiChatIsReadyForSetupAskYourWorkspaceAdministratorToConnect':
    "La chat AI è pronta per la configurazione. Chiedi all'amministratore dello spazio di lavoro di collegare il servizio di assistente per abilitarlo.",
  'canvasChat.you': 'Tu sei',
  'canvasChat.visualDxpAi': 'IA di Visual DXP',
  'canvasChat.workingOnYourWorkflow': 'Lavorare sul flusso di lavoro...',
  'canvasChat.reasoningSummary': 'Riepilogo ragionamento',
  'canvasChat.messageTheWorkflowAssistant': "Messaggio l'assistente del flusso di lavoro",
  'canvasChat.describeAChangeToYourWorkflow': 'Descrivi un cambiamento al tuo flusso di lavoro...',
  'canvasChat.connectTheAssistantToStartChatting': "Collegare l'assistente per iniziare a chattare",
  'canvasChat.stopGenerating': 'Smettere di generare',
  'canvasChat.sendMessage': 'Invia messaggio',
  'canvasChat.changesAreUndoableTestYourWorkflowBeforePublishing':
    'Le modifiche sono inaffidabili, prova il flusso di lavoro prima di pubblicare.',
  'canvasHelp.addAStep': 'Aggiungi un passaggio',
  'canvasHelp.clickAnIconInTheNodeLibraryOrDragItOntoThe':
    "Fare clic su un'icona nella libreria nodo o trascinarla sulla tela. Passare su un'icona per vedere il suo nome. Inizia il tuo viaggio con un Trigger.",
  'canvasHelp.arrangeAndConfigure': 'Organizzare e configurare',
  'canvasHelp.dragNodesToMoveThemClickANodeToOpenItsSettings':
    'Fare clic su un nodo per aprire le impostazioni, dove è possibile duplicare o eliminarlo. Tenere premuto Shift e fare clic sui nodi per aggiungerli o rimuoverli dalla selezione. Spostare i nodi selezionati insieme.',
  'canvasHelp.leaveANote': 'Lascia una nota',
  'canvasHelp.addANoteAndTypeDirectlyOnTheCanvasSelectTextThen':
    'Aggiungere una nota e digitare direttamente sulla tela. Selezionare il testo, quindi utilizzare le sue impostazioni per rendere tale selezione audace, italico o colpito attraverso. È inoltre possibile modificare lo sfondo o scegliere la trasparenza.',
  'canvasHelp.groupNodesInAFrame': 'Nodi di gruppo in una cornice',
  'canvasHelp.addAFrameAndGiveItANameInItsSettingsDrop':
    "Aggiungere una cornice e dargli un nome nelle sue impostazioni. Getta i nodi completamente all'interno, o ridimensiona il telaio intorno a loro. Trascinare l'intestazione per spostare l'intero gruppo. Trascinare un nodo all'esterno per rimuoverlo dal gruppo; cancellare una cornice mantiene i suoi nodi.",
  'canvasHelp.connectYourSteps': 'Connetti i tuoi passi',
  'canvasHelp.dragFromTheCircleOnTheRightOfOneNodeToThe':
    'Trascinare dal cerchio a destra di un nodo al cerchio a sinistra di un altro. Fare clic su una connessione per modificare il suo nome. Una condizione utilizza la sua uscita superiore quando la condizione corrisponde e la sua uscita inferiore altrimenti.',
  'canvasHelp.moveAroundTheCanvas': 'Muovetevi intorno alla tela',
  'canvasHelp.useVariables': 'Utilizzare le variabili',
  'canvasHelp.useVariablesDescription':
    "HTTP I nodi di richiesta producono dati che variano da passo a passo lungo le connessioni. In qualsiasi parametro di testo del nodo, le variabili vengono sostituite con i campi di dati a cui puntano quando il flusso di lavoro viene eseguito. {{user.name}} per inserire un nome, {{items[0].name}} per il primo articolo, o {{$}} per l'intero valore in arrivo.",
  'canvasHelp.dragEmptySpaceToPanScrollPinchOrUseTheZoomButtons':
    'Tenere premuto ⌘ / Ctrl e spostare il mouse in padella senza fare clic, o trascinare lo spazio vuoto come al solito. Scorrere, pizzicare, o utilizzare i tasti di zoom per ingrandire.',
  'canvasHelp.canvasHelp': 'Tela aiuto',
  'canvasHelp.howToUseTheCanvas': 'Come usare la tela',
  'canvasHelp.closeCanvasHelp': "Chiudere l'aiuto della tela",
  'canvasHelp.canvasInstructions': 'Istruzioni su tela',
  'common.undo': 'Annulla',
  'canvasHelp.ctrlZ': '⌘ / Ctrl + Z',
  'common.redo': 'Ripristina',
  'canvasHelp.ctrlShiftZ': '⌘ / Ctrl + Shift + Z',
  'canvasHelp.removeSelected': 'Rimuovi selezionato',
  'canvasHelp.deleteBackspace': 'Eliminare / Backspace',
  'edgeInspector.connectionConfiguration': 'Configurazione della connessione',
  'edgeInspector.connectionDetails': 'DETTAGLI DI CONNEZIONE',
  'edgeInspector.closeConnectionDetails': 'Chiudere i dettagli del collegamento',
  'edgeInspector.connection': 'Connessione',
  'edgeInspector.betweenWorkflowSteps': 'Tra i passi del flusso di lavoro',
  'edgeInspector.connectionName': 'Nome della connessione',
  'edgeInspector.eGContinueToWelcome': 'ad es. Continua a dare il benvenuto',
  'edgeInspector.shownOnTheConnectionLeaveEmptyToHideTheName':
    'Lasciare vuoto per nascondere il nome.',
  'edgeInspector.deleteConnection': 'Eliminare la connessione',
  'elementPicker.elementFoundOnThePage': 'Elemento trovato sulla pagina.',
  'elementPicker.noMatchingElementFoundYouCanStillUseThisSelector':
    'Nessun elemento corrispondente trovato. È ancora possibile utilizzare questo selettore.',
  'elementPicker.thisWebsiteCouldnTConnectToThePickerCheckTheSetupBelow':
    'Questo sito web non poteva connettersi al raccoglitore. Controllare la configurazione qui sotto, quindi provare il sito di carico di nuovo.',
  'elementPicker.selectAnElement': 'Seleziona un elemento',
  'elementPicker.pointClickAndConnectYourExperience':
    'Puntare, fare clic e collegare la tua esperienza.',
  'elementPicker.closeElementPicker': 'Sceglitore di elementi vicino',
  'elementPicker.selectionModeIsOn': 'La modalità di selezione è attiva',
  'elementPicker.connectingToWebsite': 'Collegamento al sito web...',
  'elementPicker.connectionRequired': 'Connessione richiesta',
  'elementPicker.hoverToInspectClickToSelect': 'Hover per ispezionare · Fare clic per selezionare',
  'elementPicker.websiteSetup': 'Impostazione del sito web',
  'elementPicker.websiteElementSelectionPreview':
    'Anteprima della selezione degli elementi del sito',
  'elementPicker.enterAWebsiteUrlToGetStarted': 'Inserisci un sito web URL per iniziare.',
  'elementPicker.connectingElementPicker': 'Elemento di collegamento picker',
  'elementPicker.elementSelected': 'Elemento selezionato',
  'elementPicker.cssSelector': 'Selettore CSS',
  'elementPicker.clickAnElementOrEnterACssSelector':
    'Fare clic su un elemento o inserire un selettore CSS',
  'elementPicker.enterAValidCssSelector': 'Inserisci un selettore CSS valido.',
  'elementPicker.yourSelectorWillBeSavedToThisStep':
    'Il selettore verrà salvato a questo passaggio.',
  'common.cancel': 'Annulla',
  'elementPicker.useElement': "Elemento d'uso",
  'frameCard.dragToMoveThisFrameAndItsNodes': 'Trascina per spostare questa cornice e i suoi nodi',
  'frameCard.frame': 'Cornice',
  'frameCard.dropNodesInsideToGroupThem': "Getta nodi all'interno per raggrupparli",
  'isolatedPreview.theDemoCouldNotLoadReloadToTryAgain':
    'La demo non poteva caricare. Ricaricare di riprovare.',
  'isolatedPreview.theIsolatedPreviewCouldNotRunThisWorkflow':
    "L'anteprima isolata non poteva eseguire questo flusso di lavoro.",
  'isolatedPreview.step': 'Passo',
  'isolatedPreview.theWebsiteCouldNotLoad': 'Il sito web non poteva caricare.',
  'nodeInspector.runsWhenTheSelectedEventOccurs': "Esegue quando si verifica l'evento selezionato",
  'nodeInspector.passesResponseDataOrAnErrorObjectToTheNextNode':
    'Passa i dati di risposta o un oggetto di errore al prossimo nodo',
  'nodeInspector.runsAfterTheElementsAreUpdated': 'Esegue dopo che gli elementi sono aggiornati',
  'nodeInspector.runsAfterTheCookieIsSaved': 'Esegue dopo che il cookie viene salvato',
  'nodeInspector.runsAfterThePause': 'Corre dopo la pausa',
  'nodeInspector.runsAfterThePopoverIsDisplayed': 'Esegue dopo che il popover viene visualizzato',
  'nodeInspector.runsAfterTheTourEnds': 'Corre dopo che il visitatore termina o chiude il tour',
  'nodeInspector.tourHint':
    'Ogni passo è un popover con i pulsanti Precedente, Successivo e Fatto, e solo un passo è visibile alla volta. Fatto e il pulsante di chiusura terminare il tour ed eseguire il prossimo nodo.',
  'nodeInspector.passesTheEventDetailToTheNextNode':
    "Esegue quando l'evento personalizzato si verifica e passa il suo dettaglio al prossimo nodo",
  'nodeInspector.passesSubmittedFormDataToTheNextNode':
    'Attendere che il modulo venga presentato, quindi passa i suoi campi al prossimo nodo',
  'nodeInspector.popoverFormDetected':
    'Questo popover contiene un modulo, quindi il flusso di lavoro aspetta qui fino a quando il visitatore non lo invia. Il modulo non viene mai inviato: i suoi campi vengono catturati e passati al prossimo nodo, per esempio {{email}}. I nomi dei campi ripetuti diventano array.',
  'nodeInspector.collectsFormData': 'Raccoglie i dati del modulo',
  'nodeInspector.targetElement': 'Elemento di riferimento',
  'nodeInspector.optionalWithoutAnAnchorChooseAFixedScreenPosition':
    "Opzionale. Senza un'ancora, scegliere una posizione fissa dello schermo.",
  'nodeInspector.useACssSelectorOrPickAnElementFromYourWebsite':
    'Utilizzare un selettore CSS o scegliere un elemento dal tuo sito web.',
  'nodeInspector.eGSignupButton': 'ad esempio #signup-button',
  'nodeInspector.pickAnElementFromYourWebsite': 'Scegli un elemento dal tuo sito web',
  'nodeInspector.selectOnWebsite': 'Seleziona sul sito',
  'nodeInspector.labelConfiguration': ({ label }: { label: string }) => `Configurazione ${label}`,
  'nodeInspector.closeItemnameDetails': ({ itemName }: { itemName: string }) =>
    `Chiudi dettagli ${itemName}`,
  'nodeInspector.canvasGroup': 'Gruppo di tela',
  'nodeInspector.canvasAnnotation': 'Tela annotazione',
  'nodeInspector.workflowStep': 'Passo del flusso di lavoro',
  'nodeInspector.frameName': 'Nome della struttura',
  'nodeInspector.noteName': 'Nome della nota',
  'nodeInspector.stepName': 'Nome del passo',
  'nodeInspector.groupingNodes': 'Nodi di gruppo',
  'nodeInspector.textAppearance': 'Testo e aspetto',
  'nodeInspector.parameters': 'Parametri',
  'nodeInspector.dropNodesFullyInsideThisFrameToGroupThemDragItsHeader':
    "Trascinare l'intestazione per spostare il gruppo, o ridimensionare i bordi per circondare i nodi esistenti. Trascinare un nodo all'esterno per rilasciarlo. Cancellare il telaio mantiene i suoi nodi e le connessioni.",
  'nodeInspector.noteText': 'Osserva il testo',
  'nodeInspector.youCanAlsoEditThisTextDirectlyOnTheCanvas':
    'Puoi anche modificare questo testo direttamente sulla tela.',
  'nodeInspector.startWhen': 'Avvia quando',
  'nodeInspector.chooseASupportedTriggerEvent': 'Scegli un evento di trigger supportato.',
  'nodeInspector.method': 'Metodo',
  'nodeInspector.requestUrl': 'Richiesta URL',
  'nodeInspector.headers': 'Intestazioni',
  'nodeInspector.enterAJsonObjectLeaveEmptyForDefaultHeaders':
    'Inserisci un oggetto JSON con valori di stringa. Lascia vuoto per intestazioni di default.',
  'nodeInspector.requestBody': 'Richiesta corpo',
  'nodeInspector.sentAsTheRawRequestBody': 'Inviato come il corpo di richiesta crudo.',
  'nodeInspector.theApiMustAllowRequestsFromYourWebsiteThroughCors':
    'La API deve consentire richieste dal tuo sito web tramite CORS.',
  'nodeInspector.action': 'Azione',
  'nodeInspector.replaceImage': 'Sostituisci immagine',
  'nodeInspector.imageUrl': 'Immagine URL',
  'nodeInspector.imageAlt': 'Alt text (opzionale)',
  'nodeInspector.imageAltHint':
    'Lasciare vuoto per preservare la descrizione corrente. Supporta {{variables}}.',
  'nodeInspector.keepExistingAlt': 'Tenere il testo alt esistente',
  'nodeInspector.imagePreview': 'Anteprima immagine di sostituzione',
  'nodeInspector.imagePreviewHint':
    "Utilizzare un HTTP (S) URL completo per un'anteprima. URL relativi e variabili si risolvono sulla pagina di destinazione.",
  'nodeInspector.changeText': 'Modifica del testo',
  'nodeInspector.replaceHtml': 'Sostituire HTML',
  'nodeInspector.addCssClass': 'Aggiungi la classe CSS',
  'nodeInspector.removeCssClass': 'Rimuovi la classe CSS',
  'nodeInspector.hideElement': "Nascondi l'elemento",
  'nodeInspector.showElement': 'Mostra elemento',
  'nodeInspector.setAttribute': 'Attributo set',
  'nodeInspector.attributeName': 'Nome di attributo',
  'nodeInspector.eGAriaLabel': 'ad esempio aria-label',
  'nodeInspector.htmlContent': 'Contenuto HTML',
  'nodeInspector.cssClassNames': 'Nomi di classe CSS',
  'nodeInspector.attributeValue': 'Valore di attributi',
  'nodeInspector.newText': 'Nuovo testo',
  'nodeInspector.separateMultipleClassNamesWithSpaces': 'Separare più nomi di classe con spazi.',
  'nodeInspector.enterAValue': 'Inserisci un valore...',
  'nodeInspector.cookieName': 'Nome del cookie',
  'nodeInspector.eGAudience': 'ad esempio il pubblico',
  'nodeInspector.cookieValue': 'Valore dei cookie',
  'nodeInspector.anEmptyValueIsAllowed': 'È consentito un valore vuoto.',
  'nodeInspector.eGReturning': 'ad es. il ritorno',
  'nodeInspector.expiration': 'Scadenza',
  'nodeInspector.browserSession': 'Sessione del browser',
  'nodeInspector.afterANumberOfDays': 'Dopo un certo numero di giorni',
  'nodeInspector.expiresAfter': 'Escursione dopo',
  'nodeInspector.from1To400Days': 'Da 1 a 400 giorni.',
  'nodeInspector.days': 'giorni',
  'nodeInspector.savesTheCookieForAllPagesOnThisWebsiteALaterCondition':
    'Salva il cookie per tutte le pagine di questo sito. Una condizione successiva può controllare il suo nome e il suo valore. Le impostazioni dei cookie del browser possono impedire che venga salvato.',
  'nodeInspector.waitFor': 'Attendi',
  'nodeInspector.1000Milliseconds1SecondMaximum24Hours':
    '1.000 millisecondi = 1 secondo. Massimo 24 ore.',
  'nodeInspector.ms': 'ms',
  'nodeInspector.howItWorks': 'Come funziona',
  'nodeInspector.conditionType': 'Tipo di condizione',
  'nodeInspector.elementExistsHelp':
    'Controlla se esiste un elemento corrispondente al selettore CSS nella pagina in cui viene eseguito questo passaggio. Se trovato, o se non il percorso falso. Inserire un selettore o utilizzare Seleziona sul sito per scegliere un elemento.',
  'nodeInspector.elementExists': 'Elemento esiste',
  'nodeInspector.incomingData': 'Dati in arrivo',
  'nodeInspector.userDevice': 'Dispositivo utente',
  'nodeInspector.userLanguage': 'Lingua utente',
  'nodeInspector.referrerDomain': 'Dominio di provenienza',
  'nodeInspector.withinDateRange': "Entro l'intervallo di date",
  'nodeInspector.weekdays': 'Giorni della settimana',
  'nodeInspector.weekdaysHelp':
    'Abbina qualsiasi giorno selezionato quando questa condizione viene eseguita. Selezionare almeno un giorno.',
  'weekday.monday': 'Lunedì',
  'weekday.tuesday': 'Martedì',
  'weekday.wednesday': 'Mercoledì',
  'weekday.thursday': 'Giovedì',
  'weekday.friday': 'Venerdì',
  'weekday.saturday': 'Sabato',
  'weekday.sunday': 'Domenica',
  'summary.weekdays': ({ days, zone }: { days: string; zone: string }) =>
    `${days} · ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'Visitatori locali'}`,
  'nodeInspector.fixedTimeZone': 'fuso orario specifico (UTC offset)',
  'nodeInspector.utcOffset': 'UTC offset (ore)',
  'nodeInspector.utcOffsetHelp':
    'Da −12 a +14. Nessuna regolazione di risparmio di luce del giorno.',
  'nodeInspector.timeOfDay': 'Tempo di giorno',
  'nodeInspector.urlSearchParameter': 'parametro di ricerca URL',
  'nodeInspector.cookies': 'Cookies',
  'nodeInspector.evaluatesDataReceivedThroughTheIncomingConnectionSuchAsAnHttpResponse':
    "Valuta i dati ricevuti attraverso la connessione in arrivo, come ad esempio una risposta HTTP. Scegli un valore e un operatore per eseguire l'esecuzione attraverso True o False.",
  'nodeInspector.operator': 'Operatore',
  'nodeInspector.comparisonValue': 'Valore di confronto',
  'nodeInspector.trueWhenThisCssSelectorMatchesAnElement':
    'Vero quando questo selettore CSS corrisponde ad un elemento.',
  'nodeInspector.usesTheBrowserSDeviceInformationWithUserAgentDetectionAsA':
    "Utilizza le informazioni del dispositivo del browser, con il rilevamento dell'agente utente come un fallback.",
  'nodeInspector.checksThePrimaryBrowserLanguageUseEnForAnyEnglishVariantOr':
    'Controlla la lingua del browser principale. Utilizzare en per qualsiasi variante inglese, o en-US per un locale esatto.',
  'nodeInspector.matchesTheExactDomainIgnoringProtocolPortAndPathSubdomainsAreDistinct':
    'I subdomini sono distinti: example.com non corrisponde a www.example.com. Un referrer mancante prende il sentiero False.',
  'nodeInspector.checksTheCurrentPageUrlAnyMatchingValueInARepeatedParameter':
    'Controlla la pagina corrente URL. Qualsiasi valore corrispondente in un parametro ripetuto conta.',
  'nodeInspector.checksCookiesLocalstorageAndSessionstorageOnThisWebsiteTrueIfAnySource':
    'Controlla i cookie, localStorage e sessionStorage su questo sito web. È vero se una qualsiasi fonte contiene il nome e il valore. I nomi e i valori dei cookie sono codificati con URL. Se non corrisponde, il percorso False viene eseguito.',
  'nodeInspector.exactCaseSensitiveMatchAnEmptyValueMatchesOnlyAPresentEmpty':
    'Un valore vuoto corrisponde solo a una variabile presente e vuota.',
  'nodeInspector.eGLoggedIn': 'ad esempio.',
  'nodeInspector.deviceIs': 'Il dispositivo è',
  'nodeInspector.chooseADevice': 'Scegli un dispositivo',
  'nodeInspector.desktop': 'Desktop',
  'nodeInspector.mobile': 'Mobile',
  'nodeInspector.languageIs': 'La lingua è',
  'nodeInspector.eGEnEsEnUs': 'ad esempio, en, es, en-US',
  'nodeInspector.referrerDomainEquals': 'Dominio di riferimento uguale',
  'nodeInspector.exampleCom': 'example.com',
  'nodeInspector.dateBasedOn': 'Data basata su',
  'nodeInspector.timeBasedOn': 'Tempo basato su',
  'nodeInspector.visitorLocalDate': 'Data locale dei visitatori',
  'nodeInspector.visitorLocalTime': 'Visitatori ora locale',
  'nodeInspector.utc': 'UTC',
  'nodeInspector.startDate': 'Data di inizio',
  'nodeInspector.endDate': 'Data di fine',
  'nodeInspector.startTime': 'Tempo di inizio',
  'nodeInspector.endTime': 'Tempo di chiusura',
  'nodeInspector.parameterName': 'Nome del parametro',
  'nodeInspector.cookieOrStorageKey': 'Cookie o chiave di archiviazione',
  'nodeInspector.eGUtmSource': 'ad esempio utm_source',
  'nodeInspector.valueEquals': 'Valore uguale',
  'nodeInspector.eGNewsletter': 'ad esempio newsletter',
  'nodeInspector.numberOfRepetitions': 'Numero di ripetizioni',
  'nodeInspector.times': 'volte',
  'nodeInspector.contentType': 'Tipo di contenuto',
  'nodeInspector.customHtml': 'HTML personalizzato',
  'nodeInspector.embeddedWebsite': 'Sito web incorporato',
  'nodeInspector.websiteUrl': 'Sito web URL',
  'nodeInspector.theWebsiteMustAllowEmbeddingInAnIframe':
    "Il sito web deve consentire l'integrazione in una iframe.",
  'nodeInspector.popoverAnimation': 'Animazione',
  'nodeInspector.animationNone': 'Nessuno',
  'nodeInspector.animationFade': 'Dissolvenza',
  'nodeInspector.animationSlide': 'Scivolo',
  'nodeInspector.animationZoom': 'Zoom Zoom',
  'nodeInspector.animationBounce': 'Rimbalzo',
  'nodeInspector.animationHint':
    'Le animazioni giocano in anteprima. La direzione segue la posizione di popover.',
  'nodeInspector.position': 'Posizione',
  'nodeInspector.centerOfScreen': 'Centro di schermo',
  'nodeInspector.topLeft': 'A sinistra',
  'nodeInspector.topRight': 'Top destro',
  'nodeInspector.bottomLeft': 'In basso a sinistra',
  'nodeInspector.bottomRight': 'In basso a destra',
  'nodeInspector.nextToAnElement': 'Accanto ad un elemento',
  'nodeInspector.anchorElement': 'Elemento di ancoraggio',
  'nodeInspector.popoverWidth': 'Larghezza di Popover',
  'nodeInspector.chooseAWidthBetween240And960Pixels':
    'Scegliere una larghezza tra 240 e 960 pixel.',
  'nodeInspector.px': 'p.',
  'nodeInspector.contentPreview': 'PREVISTA CONTENTE',
  'nodeInspector.openFullscreenContentPreview': 'Anteprima dei contenuti a schermo intero aperto',
  'nodeInspector.previewOnTheDemoWebsite': 'Anteprima sul sito demo',
  'nodeInspector.fullscreen': 'Schermo completo',
  'nodeInspector.popoverHtmlPreview': 'Anteprima Popover HTML',
  'nodeInspector.previewYourPopoverInPositionOnTheDemoWebsite':
    'Anteprima il tuo popover in posizione sul sito demo.',
  'nodeInspector.outputs': 'Uscite',
  'nodeInspector.true': 'Vero.',
  'nodeInspector.conditionMatches': 'Condizione delle partite',
  'nodeInspector.conditionMatchesWithData': 'Inoltra i dati quando la condizione corrisponde',
  'nodeInspector.false': 'Falso',
  'nodeInspector.conditionDoesNotMatch': 'Condizione non corrisponde',
  'nodeInspector.conditionDoesNotMatchWithData':
    'Inoltra i dati quando la condizione non corrisponde',
  'nodeInspector.body': 'Corpo',
  'nodeInspector.runsEachRepetition': 'Esegue ogni ripetizione',
  'nodeInspector.done': 'Fatto',
  'nodeInspector.runsAfterTheLastOne': "Corre dopo l'ultimo",
  'nodeInspector.connectTheStepsToRepeatToBodyConnectTheNextStepTo':
    'Collegare i passaggi per ripetere il Corpo. Collegare il passo successivo a Fatto.',
  'nodeInspector.data': 'Dati',
  'nodeInspector.next': 'IL prossimo Articolo',
  'nodeInspector.duplicateItemname': ({ itemName }: { itemName: string }) =>
    `Duplicare ${itemName}`,
  'nodeInspector.actions': 'Azioni di nodo',
  'nodeInspector.edit': 'Modifica',
  'nodeInspector.duplicate': 'Duplicare',
  'nodeInspector.deleteItemname': ({ itemName }: { itemName: string }) => `Eliminare ${itemName}`,
  'nodeInspector.delete': 'Elimina',
  'nodeLibrary.moreNodes': 'Altri nodi',
  'nodeLibrary.nodeLibrary': 'Libreria dei nodi',
  'nodeLibrary.addLabel': ({ label }: { label: string }) => `Aggiungi: ${label}`,
  'noteCard.dragToMoveNote': 'Trascinare per spostare la nota',
  'noteCard.note': 'Nota',
  'noteCard.valueText': ({ value }: { value: string }) => `Testo ${value}`,
  'noteControls.yellow': 'Giallo',
  'noteControls.green': 'Verde',
  'noteControls.blue': 'Blu blu',
  'noteControls.purple': 'Viola',
  'noteControls.pink': 'Rosa',
  'noteControls.white': 'Bianco',
  'noteControls.transparent': 'Trasparente',
  'noteControls.bold': 'Bullone',
  'noteControls.italic': 'Italica',
  'noteControls.strikethrough': 'Protettività',
  'noteControls.textStyle': 'Stile di testo',
  'noteControls.selectTextInTheNoteOrAboveThenChooseAStyle':
    'Selezionare il testo nella nota o sopra, quindi scegliere uno stile.',
  'noteControls.background': 'Contesto',
  'noteControls.labelBackground': ({ label }: { label: string }) => `Sfondo ${label}`,
  'noteControls.customBackgroundColor': 'Colore di sfondo personalizzato',
  'noteControls.customColor': 'Colore personalizzato',
  'noteTextEditor.writeANote': 'Scrivi una nota...',
  'popoverEditor.formDetected':
    'Modulo rilevato: il flusso di lavoro aspetta che venga presentato e passa i suoi campi al prossimo nodo invece di inviarlo.',
  'popoverEditor.pickingHint':
    "Fare clic su un elemento nell'anteprima per usarlo come l'ancora. Premere Esc per annullare.",
  'popoverEditor.pickingUnavailable':
    'La selezione degli elementi non è disponibile su questo sito. Inserire un selettore CSS invece.',
  'popoverEditor.editPopover': 'Modifica finestra popover',
  'popoverEditor.description':
    "Personalizza il contenuto, l'aspetto e la posizione del tuo popover e visualizzalo sul tuo sito web.",
  'popoverEditor.settings': 'Impostazioni popover',
  'popoverEditor.openHint':
    "Modificare il contenuto e l'aspetto durante l'anteprima dei risultati.",
  'popoverEditor.unsavedChanges': 'Cambiamenti di popover non salvati',
  'popoverEditor.previewHint': 'Anteprima modifiche sul desktop o sul mobile prima di salvare.',
  'popoverEditor.cancelTitle': 'Eliminare i cambiamenti di popover non salvati?',
  'popoverPreview.centerOfScreen': 'Centro di schermo',
  'popoverPreview.topLeft': 'A sinistra',
  'popoverPreview.topRight': 'Top destro',
  'popoverPreview.bottomLeft': 'In basso a sinistra',
  'popoverPreview.bottomRight': 'In basso a destra',
  'popoverPreview.nextToAnElement': 'Accanto ad un elemento',
  'popoverPreview.fullscreenPopoverPreview': 'Anteprima popover a schermo intero',
  'popoverPreview.contentPreview': 'PREVISTA CONTENTE',
  'popoverPreview.popover': 'Finestra popover',
  'popoverPreview.restartPreview': 'Anteprima del riavvio',
  'popoverPreview.closePopoverPreview': 'Anteprima del popover',
  'popoverPreview.closePreviewEsc': 'Anteprima (Esc)',
  'popoverPreview.demoWebsite': 'Sito web della demo',
  'popoverPreview.px': 'p.',
  'popoverPreview.loadingWebsite': 'Caricamento sito web...',
  'popoverPreview.popoverPreviewWebsite': 'Sito web di anteprima popover',
  'tourEditor.editTour': 'Modifica del tour',
  'tourEditor.description':
    'Costruisci il tuo tour passo dopo passo e in anteprima ogni passo sul tuo sito web.',
  'tourEditor.settings': 'Impostazioni del tour',
  'tourEditor.steps': 'Passi',
  'tourEditor.step': ({ number }: { number: number }) => `Passo ${number}`,
  'tourEditor.stepSettings': ({ number }: { number: number }) => `Impostazioni passo ${number}`,
  'tourEditor.addStep': 'Aggiungi passo',
  'tourEditor.moveStepUp': ({ number }: { number: number }) => `Spostare il passo ${number} su`,
  'tourEditor.moveStepDown': ({ number }: { number: number }) => `Spostare il passo ${number} giù`,
  'tourEditor.deleteStep': ({ number }: { number: number }) => `Eliminare il passo ${number}`,
  'tourEditor.buttons': 'Etichette di bottoni',
  'tourEditor.buttonsHint':
    "Mostrato ai visitatori. Lascia un'etichetta vuota per utilizzare il default.",
  'tourEditor.previousLabel': 'Pulsante precedente',
  'tourEditor.nextLabel': 'Successivo pulsante',
  'tourEditor.doneLabel': 'Pulsante Fatto',
  'tourEditor.formHint':
    'I passaggi del tour non raccolgono i dati del modulo. Inviando questo modulo si sposta al passo successivo, e il modulo non viene mai inviato.',
  'tourEditor.unsavedChanges': 'Cambiamenti di tour non salvati',
  'tourEditor.previewHint':
    "L'anteprima si apre al passaggio selezionato. Utilizzare i pulsanti per passare attraverso il tour.",
  'tourEditor.cancelTitle': 'Eliminare i cambiamenti di tour non salvati?',
  'tourEditor.previewWebsite': 'Sito web di anteprima del tour',
  'presetsPanel.workflowPresets': 'Preimpostazioni del flusso di lavoro',
  'presetsPanel.applyingAPresetReplacesAllCurrentNodesAndConnectionsYourWorkflowName':
    "L'applicazione di un preset sostituisce tutti i nodi attuali e le connessioni e aggiorna il nome del flusso di lavoro. Il tuo sito web di destinazione e le impostazioni della sottopagina rimangono uguali.",
  'presetsPanel.setupInstructions': 'Istruzioni di configurazione',
  'presetsPanel.applyPresetName': ({ name }: { name: string }) =>
    `Applicare la preimpostazione: ${name}`,
  'presetsPanel.applyPreset': 'Applicare la preimpostazione',
  'preview.previewWorkflow': 'Flusso di lavoro di anteprima',
  'preview.testYourExperience': 'MIGLIORARE LA TUA ESPERIENZA',
  'preview.seeYourJourneyInAction': 'Vedi il tuo viaggio in azione',
  'preview.closePreview': 'Anteprima',
  'preview.searchParams': 'Parametri di ricerca',
  'preview.reloadWebsite': 'Ricarica il sito web',
  'preview.connectingToBridge': 'Connessione al bridge di anteprima…',
  'preview.directBridgePending': 'Il bridge di anteprima diretta non si è ancora connesso.',
  'preview.useHostedPreview': 'Usa l’anteprima ospitata',
  'preview.hostedConnectionTitle': 'Anteprima ospitata sperimentale.',
  'preview.hostedConnectionAdvice':
    'Per risultati migliori, installa lo {bridgeScript} sul tuo sito.',
  'preview.bridgeScript': 'script del bridge di anteprima',
  'isolatedPreview.reloadLoop':
    "Il sito ha continuato a ricaricare, quindi l'anteprima è stata fermata. Ricaricare il sito web per riprovare.",
  'preview.stopWorkflow': 'Ferma il flusso di lavoro',
  'preview.restartWorkflow': 'Riavvia il flusso di lavoro',
  'preview.runWorkflow': 'Esegui il flusso di lavoro',
  'preview.workflowPreviewWebsite': 'Sito web di anteprima del flusso di lavoro',
  'preview.executionLog': 'Esecuzione log',
  'preview.listeningForYourTriggers': 'Ascoltando i tuoi trigger.',
  'preview.yourJourneyStepByStep': 'Il tuo viaggio, passo dopo passo.',
  'preview.interactWithTheWebsiteToTriggerYourWorkflow':
    'Interagisci con il sito per attivare il flusso di lavoro.',
  'preview.runTheWorkflowToSeeEachActionHappenOnThePage':
    'Eseguire il flusso di lavoro per vedere ogni azione accadere sulla pagina.',
  'preview.externalWebsitesNeedThePreviewBridgeConfiguredForThisBuilderOriginPreviews':
    "I siti esterni hanno bisogno del ponte di anteprima configurato per questa origine del costruttore. Le anteprime vengono eseguite in un'origine sandbox separata. I trigger di caricamento di pagina vengono eseguiti quando si avvia. Altri trigger rispondono a questo sito web, proprio come lo script esportato.",
  'builder.theActivityCouldNotBeSavedYourWorkflowEditIsStillApplied':
    "L'attività non può essere salvata. La modifica del flusso di lavoro è ancora applicata.",
  'builder.browserStorageIsUnavailableExportYourWorkflowToKeepACopy':
    "L'archiviazione del browser non è disponibile. Esporta il flusso di lavoro per mantenere una copia.",
  'builder.theChangeWasUndoneButItsActivityEntryCouldNotBeRemoved':
    'Il cambiamento è stato annullato, ma la sua entrata di attività non poteva essere rimossa.',
  'builder.connectThisStepToADifferentStep': 'Collegare questo passaggio a un passo diverso.',
  'builder.notesAreCanvasAnnotationsAndCannotBeConnected':
    'Le note sono annotazioni di tela e non possono essere collegate.',
  'builder.connectTheStepsInsideAFrameToBuildYourWorkflow':
    "Collegare i passaggi all'interno di una cornice per costruire il flusso di lavoro.",
  'builder.triggersBeginAJourneyAndCannotReceiveConnections':
    'I cacciatori iniziano un viaggio e non possono ricevere connessioni.',
  'builder.labelAdded': ({ label }: { label: string }) => `${label} aggiunto`,
  'builder.invalidWorkflowStructure': 'Struttura del flusso di lavoro non valida.',
  'builder.couldNotApplyNameValue': ({ name, value }: { name: string; value: string }) =>
    `Non poteva applicare “${name}”. ${value}`,
  'builder.appliedNameUseUndoToRestoreYourPreviousWorkflow': ({ name }: { name: string }) =>
    `Applicato “${name}”. Usare «Annulla» per ripristinare il flusso di lavoro precedente.`,
  'builder.chooseAValidVisualDxpWorkflowJsonFile':
    'Scegli una valida Visual DXP flusso di lavoro JSON file.',
  'builder.workflowImported': 'Flusso di lavoro importato',
  'builder.couldNotImportThisFile': 'Non potrebbe importare questo file',
  'builder.targetWebsiteUpdated': 'Sito web di destinazione aggiornato',
  'builder.connectTheAssistantServiceToStartChatting':
    'Collegare il servizio di assistente per iniziare a chattare.',
  'builder.theCanvasChangedWhileIWasWorkingSendYourMessageAgainTo':
    "La tela è cambiata mentre stavo lavorando. Invia il tuo messaggio di nuovo per usare l'ultima versione.",
  'builder.aiUpdatedYourWorkflowUseUndoToRevertThisChange':
    'AI ha aggiornato il flusso di lavoro. Usa «Annulla» per ripristinare questo cambiamento.',
  'builder.builderViews': 'Vista sul costruttore',
  'builder.canvas': 'Area di lavoro',
  'builder.presets': 'Modelli',
  'builder.activity': 'Attività',
  'builder.aiSettings': "Impostazioni dell'intelligenza",
  'builder.allChangesSaved': 'Tutte le modifiche salvate',
  'builder.saving': 'Salvare...',
  'builder.readyToBuild': 'Pronti a costruire',
  'builder.changeTargetWebsite': 'Cambia il sito web target',
  'builder.demoWebsite': 'Sito web della demo',
  'builder.undoZ': 'Annulla (⌘Z)',
  'builder.redoZ': 'Ripristina (⌘⇧Z)',
  'builder.importAWorkflowJsonFile': 'Importare un file workflow JSON',
  'builder.import': 'Importazioni',
  'canvas.zoomOut': 'Riduci',
  'canvas.zoomIn': 'Ingrandisci',
  'builder.fitAllNodes': 'Adatta tutti i nodi',
  'builder.toggleMinimap': 'Mostra o nascondi la minimappa',
  'builder.everyExperienceStartsSomewhere': 'Ogni esperienza inizia da qualche parte.',
  'builder.addATriggerFromTheLibraryToBeginYourJourney':
    'Aggiungi un trigger dalla libreria per iniziare il tuo viaggio.',
  'builder.addYourFirstTrigger': 'Aggiungi il primo grilletto',
  'builder.step': 'Passo',
  'builder.createdWithLoveByDanielJLBeltran': "CREATO CON L'AMORE DI DANIEL J.L. BELTRAN",
  'builder.reactFlowAttribution': 'BASED SUL FLOW REACT',
  'builder.zToUndo': 'Z per annullare',
  'builder.dismissNotification': 'Discorso della notifica',
  'builder.targetElementSelected': 'Elemento di destinazione selezionato',
  'builder.targetWebsite': 'Sito web di destinazione',
  'builder.yourDigitalExperience': 'LA TUA ESPERIENZA DIGITALE',
  'builder.chooseYourWebsite': 'Scegli il tuo sito web',
  'builder.closeDialog': 'Chiudi finestra',
  'builder.thisExperienceWillRunOnlyOnThePageAtThisUrl':
    'Questa esperienza verrà eseguita solo sulla pagina di questo URL.',
  'builder.websiteUrl': 'Sito web URL',
  'builder.leaveEmptyToUseTheDemoWebsite': 'Lasciare vuoto per utilizzare il sito web demo',
  'builder.effectiveScope': 'Campo di applicazione efficace:',
  'builder.trailingSlashesQueryParametersAndFragmentsDoNotChangeTheScope':
    'Slash trailing, parametri di query, e frammenti non cambiano la portata.',
  'builder.includeSubpages': 'Includere sottopagine',
  'builder.alsoRunThisExperienceOnPagesBeneathThisUrl':
    'Eseguire anche questa esperienza sulle pagine sotto questo URL.',
  'builder.useTheDemoWebsite': 'Utilizzare il sito demo',
  'website.save': 'Salva sito web',
  'websiteConnectionCheck.readingBranding': 'Leggere il sito web branding...',
  'websiteConnectionCheck.brandingUnavailable':
    'Sito collegato, ma il branding non potrebbe essere letto. Aggiornare bridge.js alla versione più recente e riaprire questa finestra di dialogo per riprovare.',
  'websiteConnectionCheck.brandingStorageUnavailable':
    'Branding è disponibile per questa sessione, ma non può essere salvato in questo browser.',
  'websiteConnectionCheck.websiteConnectionCheck': 'Verifica della connessione del sito web',
  'websiteConnectionCheck.connectingToYourWebsite': 'Collegamento al tuo sito web...',
  'websiteConnectionCheck.websiteConnectedSuccessfully': 'Sito web collegato con successo',
  'websiteConnectionCheck.connectionNeedsAttention': 'La tua connessione ha bisogno di attenzione',
  'websiteConnectionCheck.couldnTConnectToYourWebsiteCompleteTheSetupBelow':
    'Non poteva connettersi al tuo sito web. Completare la configurazione qui sotto.',
  'websiteSetup.connectYourWebsite': 'Collega il tuo sito web',
  'websiteSetup.proxyTitle': 'Anteprima del sito web pubblico',
  'websiteSetup.proxyInstructions':
    'Il proxy di anteprima collega le pagine pubbliche e aggiunge automaticamente il ponte di selezione. Ricaricare di riconnettersi se la sessione è scaduta.',
  'websiteSetup.proxyLimitations':
    'Le anteprime pubbliche non hanno sessione di login. I cookie sono tenuti in memoria e cancellati ogni volta che il flusso di lavoro corre o riavvia.',
  'isolatedPreview.proxyUnavailable':
    "Il sito proxied non si è collegato. Ricaricare per rinnovare la sessione di anteprima. Alcuni script del sito web potrebbero non funzionare in un'anteprima pubblica isolata.",
  'websiteSetup.copied': 'Affrontato',
  'websiteSetup.copyScript': 'Copia script',
  'isolatedPreview.bridgeUnavailable':
    "Installare bridge.js su questo sito web con data-parent-origin impostato sull'origine dell'editor esatto, quindi ricaricare. Controllare la console del browser per gli script bloccati o gli errori di incorporazione.",
  'websiteSetup.couldnTCopyAutomaticallySelectTheScriptAboveAndCopyItManually':
    'Non è possibile copiare automaticamente. Selezionare lo script sopra e copiarlo manualmente.',
  'workflowCard.incomingData': 'Dati in arrivo',
  'workflowCard.usesIncomingData': 'Ricevi i dati',
  'workflowCard.producesData': 'Produce dati',
  'workflowCard.forwardsData': 'Inoltra i dati',
  'workflowCard.running': 'Esecuzione',
  'workflowCard.needsAttention': 'Ha bisogno di attenzione',
  'workflowCard.completed': 'Completo',
  'workflowCard.configured': 'Configurato',
  'workflowCard.missingParameters': 'Parametri mancanti',
  'workflowCard.2Paths': '2 PATTI',
  'workflowCard.dataOut': 'DATI FUORI',
  'workflowCard.truePassesIncomingDataUnchanged': 'Vero — passa i dati in entrata invariati',
  'workflowCard.body': 'Corpo',
  'workflowCard.falsePassesIncomingDataUnchanged': 'Falso — passa i dati in entrata invariati',
  'workflowCard.done': 'Fatto',
  'workflowCard.responseDataOutput': 'Uscita dei dati di risposta',
  'workflowCard.formDataOutput': 'Fornitura di dati di forma inserita',
  'workflowCard.eventDetailOutput': 'Uscita dettaglio evento personalizzato',
  'activity.previewOpened': ({ name }) => `Anteprima di prova di «${name}» aperta`,
  'activity.workflowRenamed': ({ name }) => `Flusso di lavoro rinominato in «${name}»`,
  'activity.settingsUpdated': ({ label }) => `Impostazioni di «${label}» aggiornate`,
  'activity.descriptionUpdated': ({ label }) => `Descrizione di «${label}» aggiornata`,
  'activity.nodeResized': ({ label }) => `«${label}» ridimensionato`,
  'activity.nodeMoved': ({ label }) => `«${label}» spostato nell’area di lavoro`,
  'activity.nodesMoved': ({ count }: { count: number }) => `Passi ${count} spostati sulla tela`,
  'activity.connected': ({ source, target }) => `«${source}» collegato a «${target}»`,
  'activity.disconnected': ({ source, target }) =>
    `Collegamento da «${source}» a «${target}» rimosso`,
  'activity.nodeAdded': ({ label }) => `Aggiunto «${label}»`,
  'activity.nodeDeleted': ({ label }) => `Eliminato «${label}»`,
  'activity.nodeDuplicated': ({ label }) => `Duplicato «${label}»`,
  'activity.presetApplied': ({ name }) => `Modello «${name}» applicato`,
  'activity.workflowImported': ({ name }) => `Flusso di lavoro «${name}» importato`,
  'activity.websiteConfigured': ({
    url,
    includeSubpages,
  }: {
    url: string;
    includeSubpages: boolean;
  }) =>
    `Modificato il sito web di destinazione a “${url}” (${includeSubpages ? 'comprese le sottopagine' : 'solo questa pagina'})`,
  'activity.aiEditsApplied': ({ count }) =>
    `${count} ${count === 1 ? 'modifica applicata' : 'modifiche applicate'} con l’assistente IA`,
  'activity.deleted': ({
    count,
    label,
    connections,
  }: {
    count: number;
    label: string;
    connections: number;
  }) =>
    `${count === 1 ? `Eliminato “${label}”` : `Procedura ${count} eliminata`}${connections ? ` e ${connections} ${connections === 1 ? 'connessione' : 'connessioni'}` : ''}`,
  'activity.connectionsRemoved': ({ count }: { count: number }) => `Collegamenti ${count} rimossi`,
  'activity.nodeRenamed': ({ kind, label }: { kind: string; label: string }) =>
    `Rinominato ${kind === 'frame' ? 'telaio telaio' : 'passo passo'} a “${label}”`,
  'activity.connectionRenamed': ({
    source,
    target,
    label,
  }: {
    source: string;
    target: string;
    label: string;
  }) =>
    label
      ? `Rinominata la connessione da “${source}” a “${target}” a “${label}”`
      : `Rimuoveto il nome della connessione da “${source}” a “${target}”`,
  'canvas.nodeCount': ({ count }) => `${count} ${count === 1 ? 'nodo' : 'nodi'}`,
  'nodeInspector.multipleNodes': 'Nodi selezionati',
  'nodeInspector.closeSelectionDetails': 'Chiudi i dettagli della selezione',
  'nodeInspector.selectedNodeCount': ({ count }) =>
    `${count} ${count === 1 ? 'nodo selezionato' : 'nodi selezionati'}`,
  'nodeInspector.deleteNodes': 'Eliminare i nodi',
  'canvas.connectionCount': ({ count }) =>
    `${count} ${count === 1 ? 'connessione' : 'connessioni'}`,
  'activity.actionCount': ({ count }) => `${count} ${count === 1 ? 'azione' : 'azioni'}`,
  'errors.cookies.enterACookieNameWithoutSpacesOrSeparatorsSuchAs':
    'Inserire un nome di cookie senza spazi o separatori come = e ;.',
  'errors.cookies.missingNameVariable': ({ name }: { name: string }) =>
    `Variabile “${name}” manca nel nome del cookie.`,
  'errors.cookies.cookiesWithAnHttponlyNamePrefixMustBeSetBy':
    'I cookie con un prefisso HttpOnly devono essere impostati da un server.',
  'errors.cookies.enterACookieValueAnEmptyStringIsAllowed':
    'Inserire un valore dei cookie (è consentita una stringa vuota).',
  'errors.cookies.cookieLifetimeMustBeAnIntegerFrom0SessionTo':
    'La vita dei biscotti deve essere un intero da 0 (sessione) a 400 giorni.',
  'errors.cookies.cookieNamesAndValuesMustContainValidUnicodeText':
    'I nomi e i valori dei cookie devono contenere un testo Unicode valido.',
  'errors.cookies.theEncodedCookieAndItsSettingsMustFitWithin4':
    'Il cookie codificato e le sue impostazioni devono essere incluse in 4.096 byte.',
  'errors.dateRange.chooseVisitorLocalTimeOrUtcForTheDateRange':
    "Scegliere l'ora locale del visitatore o UTC, o inserire un offset UTC fisso, per l'intervallo di date.",
  'errors.dateRange.chooseAValidLabelDateYyyyMmDd': ({ label }) =>
    `Inserisci una data valida per «${label}» (YYYY-MM-DD).`,
  'errors.dateRange.endDateMustBeOnOrAfterTheStartDate':
    'La data di fine deve essere attivata o dopo la data di inizio.',
  'errors.timeRange.chooseVisitorLocalTimeOrUtcForTheTimeOf':
    "Scegliere l'ora locale del visitatore o UTC, o inserire un offset UTC fisso, per il momento della giornata.",
  'errors.timeRange.chooseAValidLabelTimeHhMmFrom0000': ({ label }: { label: string }) =>
    `Scegliere un tempo ${label} valido (HH:MM, dalle 00:00 alle 23:59).`,
  'errors.data.dataPathMustBeText': 'Il percorso dei dati deve essere un testo.',
  'errors.data.invalidDataPathPathUsePropertiesAndArrayIndexesE': ({ path }) =>
    `Percorso dati «${path}» non valido. Usa proprietà e indici, ad esempio data.items[0].price.`,
  'errors.data.incomingCssClassesMustBeTextANumberABoolean':
    'Le classi CSS in entrata devono essere testo, un numero, un booleano, o una serie di stringhe.',
  'errors.data.chooseASupportedIncomingDataConditionOperator':
    'Scegliere un operatore di condizione di dati in arrivo supportato.',
  'errors.data.enterAComparisonValueForTheIncomingDataCondition':
    'Inserisci un valore di confronto per la condizione dei dati in arrivo.',
  'errors.data.invalidRegularExpressionEnterAPatternSuchAsPremiumWithout':
    'Inserire un modello come ^premium, senza / delimitatori.',
  'errors.data.numericComparisonsRequireValidFiniteNumbersOnBothSides':
    'I confronti numerici richiedono numeri finiti validi su entrambi i lati.',
  'errors.data.dataPathValue1CouldNotBeResolvedUseExistsOr': ({ value1 }: { value1: string }) =>
    `Il percorso dati “${value1}” non potrebbe essere risolto. Utilizzare Esiste o non esiste per controllare i dati mancanti.`,
  'errors.data.value1IsNotSupportedForTypeData': ({
    value1,
    type,
  }: {
    value1: string;
    type: string;
  }) => `“${value1}” non è supportato per i dati ${type}.`,
  'errors.data.booleanComparisonsRequireTrueOrFalse':
    'I confronti booleani richiedono veri o falsi.',
  'errors.data.arrayAndObjectEqualityRequiresAValidJsonComparisonValue':
    "Array e l'uguaglianza degli oggetti richiede un valore di confronto JSON valido.",
  'errors.data.enterAJsonTypeToCompareWithType2Data': ({
    type,
    type2,
  }: {
    type: string;
    type2: string;
  }) => `Inserisci un JSON ${type} per confrontare con i dati ${type2}.`,
  'errors.targeting.enterAWebsiteUrl': 'Inserisci un sito web URL.',
  'errors.targeting.encodeSpacesInTheWebsiteUrl': 'Encode spazi nel sito web URL.',
  'errors.targeting.enterAValidHttpOrHttpsUrlForARelative':
    "Immettere un HTTP valido o HTTPS URL. Per un percorso relativo, fornire la base dell'editorUrl.",
  'errors.targeting.enterAnHttpOrHttpsWebsiteUrlWithoutEmbeddedCredentials':
    'Inserisci un sito HTTP o HTTPS URL senza credenziali integrate.',
  'errors.targeting.chooseYourOwnWebsiteInsteadOfTheBuiltInDemo':
    'Scegli il tuo sito invece della demo integrata.',
  'errors.targeting.includeSubpagesMustBeABoolean':
    'Includere sottopagine deve essere un booleano.',
  'errors.aiSettings.webCryptoIsUnavailableUseASecureBrowserContext':
    'Web Crypto non è disponibile. Utilizzare un contesto sicuro del browser.',
  'errors.aiSettings.aiConfigurationChangedSendYourMessageAgain':
    "Modificata la configurazione dell'IA. Invia il tuo messaggio di nuovo.",
  'errors.aiSettings.browserSettingsCouldNotBeSavedEnableLocalstorageAndTry':
    'Abilita localStorage e riprovare. Precedente impostazioni attive sono state conservate.',
  'errors.aiSettings.useAnHttpsAiServerBeforeSavingBrowserSettings':
    'Utilizzare un server AI HTTPS prima di salvare le impostazioni del browser.',
  'errors.aiSettings.enterAValidApiKeyAndModelId': 'Inserisci una chiave API valida e modello ID.',
  'errors.aiSettings.keepCredentialsOutOfModelIdsAndUrls':
    'Tenere le credenziali fuori dei modelli ID e URL.',
  'errors.aiSettings.useAPassphraseWithAtLeast12Characters':
    'Utilizzare una passphrase con almeno 12 caratteri.',
  'errors.aiSettings.settingsChangedSaveAgain':
    'Le impostazioni sono cambiate. Risparmia di nuovo.',
  'errors.aiSettings.browserSettingsAreUnavailableRestoreStorageAccessOrRemoveThem':
    "Le impostazioni del browser non sono disponibili. Ripristinare l'accesso all'archiviazione o rimuoverli.",
  'errors.aiSettings.couldNotUnlockSettingsCheckYourPassphraseOrRemoveSettings':
    'Non è possibile sbloccare le impostazioni. Controllare il passphrase, o rimuovere le impostazioni e salvare una nuova chiave.',
  'errors.aiSettings.unlockThisProviderBeforeActivatingIt':
    'Sblocca questo provider prima di attivarlo.',
  'errors.aiSettings.saveAConfigurationBeforeActivatingThisProvider':
    'Salvare una configurazione prima di attivare questo provider.',
  'errors.aiSettings.browserCredentialsRequireAnHttpsAiServer':
    'Le credenziali del browser richiedono un server AI HTTPS.',
  'errors.aiSettings.unlockValue1InAiSettingsBeforeUsingAi': ({ value1 }: { value1: string }) =>
    `Sblocca ${value1} in Impostazioni AI prima di utilizzare AI.`,
  'errors.aiSettings.theAiServerOriginChangedConfirmTheNewDestinationIn':
    "L'origine del server AI è cambiata. Confermare la nuova destinazione nelle impostazioni dell'AI o l'assistente prima dell'invio.",
  'errors.aiCredentials.enterAValidHttpSLocalApiBaseUrlWithout':
    'Inserire una HTTP(S) API base URL senza credenziali, query o frammento.',
  'errors.aiCredentials.configureAValidHttpOrHttpsAiEndpointWithoutEmbedded':
    'Configurare un endpoint valido HTTP o HTTPS AI senza credenziali integrate.',
  'errors.ai.labelMustBeAnObject': ({ label }: { label: string }) =>
    `${label} deve essere un oggetto.`,
  'errors.ai.labelMustBeValue2OfAtMostMaxCharacters': ({
    label,
    value2,
    max,
  }: {
    label: string;
    value2: string;
    max: string;
  }) => `${label} deve essere ${value2} della maggior parte dei caratteri ${max}.`,
  'errors.ai.idsCannotContainSurroundingWhitespaceOrControlCharacters':
    'Gli ID non possono contenere i caratteri dello spazio bianco circostante o del controllo.',
  'errors.ai.stepPositionsMustContainFiniteCoordinatesWithinTheCanvasLimits':
    'Le posizioni passo devono contenere coordinate finite entro i limiti di tela.',
  'errors.ai.stepConfigurationNumbersMustBeFinite':
    'I numeri di configurazione passo devono essere finiti.',
  'errors.ai.noteTextFormattingMustContainBooleanValues':
    'La formattazione del testo deve contenere valori booleani.',
  'errors.ai.noteTextFormattingMustUseSortedNonoverlappingRangesWithinThe':
    "La formattazione del testo deve utilizzare intervalli ordinati, non sovrapponibili all'interno del testo della nota.",
  'errors.ai.noteColorsMustBeASixDigitHexColorOr':
    'I colori delle note devono essere un colore esagonale a sei cifre o trasparente.',
  'errors.ai.chooseASupportedWorkflowStepType':
    'Scegli un tipo di passo di flusso di lavoro supportato.',
  'errors.ai.frameDimensionsMustBePositiveNumbers':
    'Le dimensioni del telaio devono essere numeri positivi.',
  'errors.ai.connectionsMustUseASupportedOutputHandle':
    'Le connessioni devono usare una maniglia di uscita supportata.',
  'errors.ai.connectionsCannotSpecifyTargetHandles':
    'Le connessioni non possono specificare le maniglie di destinazione.',
  'errors.ai.anAiResponseMayContainAtMostOperationsChanges': ({
    operations,
  }: {
    operations: string;
  }) => `Una risposta AI può contenere alla maggior parte dei cambiamenti ${operations}.`,
  'errors.ai.anUpdateCannotChangeAStepTypeRemoveAndAdd':
    'Un aggiornamento non può cambiare un tipo di passo; rimuovere e aggiungere un passo invece.',
  'errors.ai.aStepUpdateMustContainAChange':
    'Un aggiornamento passo deve contenere un cambiamento.',
  'errors.ai.aConnectionUpdateMustContainAChange':
    'Un aggiornamento della connessione deve contenere una modifica.',
  'errors.ai.theAiResponseContainsAnUnsupportedWorkflowChange':
    'La risposta AI contiene un cambiamento del flusso di lavoro non supportato.',
  'errors.ai.includeSubpagesMustBeABoolean': 'Includere sottopagine deve essere un booleano.',
  'errors.ai.thisWorkflowVersionIsNotSupported':
    'Questa versione del flusso di lavoro non è supportata.',
  'errors.ai.aiEditingSupportsUpToNodesStepsAndEdgesConnections': ({
    nodes,
    edges,
  }: {
    nodes: string;
    edges: string;
  }) => `L'editing AI supporta fino a passi ${nodes} e connessioni ${edges}.`,
  'errors.ai.everyStepMustHaveAUniqueId': 'Ogni passo deve avere una ID unica.',
  'errors.ai.nodesMustBelongToAnExistingTopLevelFrame':
    'I nodi devono appartenere a un telaio di alto livello esistente.',
  'errors.ai.everyConnectionMustHaveAUniqueId': 'Ogni connessione deve avere una ID unica.',
  'errors.ai.aConnectionRefersToAMissingStep': 'Una connessione si riferisce a un passo mancante.',
  'errors.ai.notesCannotHaveWorkflowConnections':
    'Le note non possono avere connessioni a flusso di lavoro.',
  'errors.ai.framesCannotHaveWorkflowConnections':
    'Le cornici non possono avere connessioni a flusso di lavoro.',
  'errors.ai.triggersCannotReceiveIncomingConnections':
    'I trigger non possono ricevere connessioni in arrivo.',
  'errors.ai.aConnectionUsesAnInvalidOutputForItsSourceStep':
    'Una connessione utilizza un output non valido per la sua fase di origine.',
  'errors.ai.duplicateConnectionsAreNotAllowed': 'Non sono consentite connessioni duplicate.',
  'errors.ai.circularConnectionsAreNotSupportedUseARepeatStepInstead':
    'Le connessioni circolari non sono supportate.',
  'errors.ai.aStepWithThatIdAlreadyExists': 'Un passo con quella ID esiste già.',
  'errors.ai.theStepToUpdateDoesNotExist': "Il passo per l'aggiornamento non esiste.",
  'errors.ai.theStepToRemoveDoesNotExist': 'Il passaggio da rimuovere non esiste.',
  'errors.ai.aConnectionWithThatIdAlreadyExists': 'Una connessione con quella ID esiste già.',
  'errors.ai.theConnectionToUpdateDoesNotExist': "La connessione all'aggiornamento non esiste.",
  'errors.ai.theConnectionToRemoveDoesNotExist': 'La connessione da rimuovere non esiste.',
  'errors.ai.theProposedChangesAreIncompleteOrInvalidMessage': ({ message }: { message: string }) =>
    `Le modifiche proposte sono incomplete o non valide: ${message}`,
  'errors.ai.anAiRequestNeedsBetween1AndMessagesMessages': ({ messages }: { messages: string }) =>
    `Una richiesta AI ha bisogno tra 1 e ${messages} messaggi.`,
  'errors.ai.chatMessagesMustHaveAUserOrAssistantRole':
    'I messaggi di chat devono avere un ruolo utente o assistente.',
  'errors.ai.theLastChatMessageMustBeFromTheUser':
    "L'ultimo messaggio di chat deve essere dall'utente.",
  'errors.ai.selectedStepsMustBeAnArrayOfStepIds':
    'I passaggi selezionati devono essere una serie di ID passo.',
  'errors.ai.selectedStepsMustIdentifyExistingStepsWithoutDuplicates':
    'I passaggi selezionati devono identificare i passaggi esistenti senza duplicati.',
  'errors.ai.thisWorkflowAndConversationAreTooLargeForAnAi':
    'Questo flusso di lavoro e conversazione sono troppo grandi per una richiesta AI.',
  'errors.ai.theAiAssistantReturnedAResponseThatIsTooLarge':
    "L'assistente dell'AI ha restituito una risposta troppo grande.",
  'errors.ai.theAiAssistantReturnedAnInvalidResponseTryAgain':
    "L'assistente dell'AI ha restituito una risposta non valida.",
  'errors.ai.chooseASupportedAiProvider': 'Scegli un fornitore di AI supportato.',
  'errors.ai.browserCredentialsRequireHttpsAndConfirmationOfThisServerOrigin':
    'Le credenziali del browser richiedono HTTPS e la conferma di questa origine del server.',
  'errors.ai.browserAiSettingsAreIncompleteOrInvalidSaveAComplete':
    "Le impostazioni dell'IA del browser sono incomplete o non valide.",
  'errors.ai.useBrowserAiSettingsForProviderCredentialsReserveAiHeaders':
    "Utilizzare le impostazioni AI del browser per le credenziali del fornitore; riserva ai.headers per l'autenticazione dell'applicazione.",
  'errors.ai.removeCredentialsFromYourConversationOrWorkflowBeforeSending':
    'Rimuovere le credenziali dalla conversazione o dal flusso di lavoro prima di inviare.',
  'errors.ai.couldNotReachTheAiAssistantCheckTheConnectionAnd':
    "Non poteva raggiungere l'assistente dell'AI. Controllare la connessione e riprovare.",
  'errors.ai.aiServerRedirectsAreNotAllowedConfigureTheFinalHttps':
    "I reindirizzamenti del server AI non sono consentiti. Configurare l'endpoint HTTPS finale.",
  'errors.ai.theAiEndpointRejectedTheRequestCheckYourEndpointConfiguration':
    'Il endpoint AI ha respinto la richiesta. Controllare la configurazione endpoint.',
  'errors.ai.thisProviderIsUnavailableInTheCurrentExecutionModeSave':
    'Questo provider non è disponibile nella modalità di esecuzione corrente. Salvare la sua configurazione in Impostazioni AI.',
  'errors.ai.theAiAssistantIsBusyTryAgainInAMoment':
    "L'assistente dell'AI è impegnato, riprova in un momento.",
  'errors.ai.theAiAssistantIsNotConfiguredOrIsTemporarilyUnavailable':
    "L'assistente AI non è configurato o temporaneamente non è disponibile.",
  'errors.ai.checkYourApiKeyAndModelInAiSettings':
    'Controlla il tasto API e il modello in Impostazioni AI.',
  'errors.ai.theAiRequestFailedTryAgainOrCheckAiSettings':
    "La richiesta dell'IA non è riuscita. Prova di nuovo o controlla le impostazioni dell'AI.",
  'errors.ai.theAiServerReturnedAnUnsafeResponseNoChangesWere':
    'Il server AI ha restituito una risposta non sicura.',
  'errors.ai.theAiAssistantTookTooLongToRespondTryAgain':
    "L'assistente dell'AI ha impiegato troppo tempo per rispondere.",
  'errors.picker.enterAWebsiteUrl': 'Inserisci un sito web URL.',
  'errors.picker.enterAnHttpOrHttpsWebsiteUrl': 'Inserisci un http:// o https:// sito web URL.',
  'errors.picker.useAWebsiteUrlWithoutEmbeddedCredentials':
    'Utilizzare un sito web URL senza credenziali incorporate.',
  'errors.picker.theWebsiteIsNotReadyYet': 'Il sito web non è ancora pronto.',
  'nodes.trigger.description':
    "Avvia il flusso di lavoro quando si verifica un evento selezionato. Usalo per rispondere all'attività della pagina o alle azioni dei visitatori.",
  'nodes.http.description':
    'Invia una richiesta HTTP a un API. Usalo per chiamare un servizio esterno.',
  'nodes.dom.description':
    'Personalizza più elementi della pagina. Modifica testo, immagini, link, aspetto e visibilità insieme.',
  'nodes.cookie.description':
    'Salva un cookie su questo sito web. Utilizzalo per ricordare un valore per i passaggi successivi o le visite.',
  'nodes.delay.description':
    'Pausa il flusso di lavoro prima di continuare. Usalo per spaziare fuori passi collegati.',
  'nodes.fork.description':
    'Scegli un percorso basato su una condizione. Utilizzalo per personalizzare il flusso di lavoro al visitatore o alla pagina.',
  'nodes.loop.description':
    'Ripeti i passaggi collegati. Usalo per eseguire la stessa sequenza più di una volta.',
  'nodes.popover.description':
    'Visualizza un pannello sulla pagina. Utilizzalo per mostrare un messaggio o un sito web incorporato, o per raccogliere i dati del modulo.',
  'nodes.tour.description':
    'Guida i visitatori attraverso una sequenza di popover con pulsanti Precedente, Successivo e Fatto. Il prossimo nodo viene eseguito una volta che il tour è finito o chiuso.',
  'nodes.note.description':
    'Aggiunge il testo alla tela. Utilizzalo per documentare idee, contesto o promemoria.',
  'nodes.frame.description':
    'Gruppi nodi sulla tela in modo da muoversi insieme. Utilizzare per organizzare parti correlate di un flusso di lavoro.',
  'nodes.trigger.label': 'Trigger',
  'nodes.http.label': 'Richiesta HTTP',
  'nodes.dom.label': 'Personalizza la pagina',
  'pageEditor.apply': 'Applica modifica',
  'pageEditor.value': 'Valore',
  'pageEditor.editPage': 'Modifica della pagina',
  'pageEditor.connectionError': 'Non poteva connettersi al sito web. Ricaricare per riprovare.',
  'pageEditor.selectElementButton': "Seleziona l'elemento",
  'pageEditor.saveChanges': 'Salvare le modifiche',
  'pageEditor.pageChanges': 'Modifiche della pagina',
  'pageElement.heading': 'Denominazione',
  'pageElement.image': 'Immagine',
  'pageElement.link': 'Link',
  'pageElement.button': 'Pulsante',
  'pageElement.field': 'Campo di applicazione',
  'pageElement.text': 'Testo',
  'pageElement.element': 'Elemento',
  'pageContext.header': 'Intestazione',
  'pageContext.footer': 'Piede',
  'pageContext.navigation': 'Navigazione',
  'pageContext.main': 'Contenuto principale',
  'pageChange.text': ({ value }: { value: string }) => `Testo cambiato in “${value}”`,
  'pageChange.html': 'Contenuto HTML sostituito',
  'pageChange.hidden': 'Elemento nascosto',
  'pageChange.shown': 'Elemento indicato',
  'pageChange.addClass': ({ value }: { value: string }) => `Classi aggiunti: “${value}”`,
  'pageChange.removeClass': ({ value }: { value: string }) => `Lezioni rimosse: “${value}”`,
  'pageChange.image': ({ value }: { value: string }) => `Immagine sostituita con “${value}”`,
  'pageChange.destination': ({ value }: { value: string }) => `Destinazione cambiata a “${value}”`,
  'pageChange.alt': ({ value }: { value: string }) => `Alt testo cambiato in “${value}”`,
  'pageChange.altCleared': 'Testo alt sgomberato',
  'pageChange.newTab': 'Si apre in una nuova scheda',
  'pageChange.sameTab': 'Si apre nella stessa scheda',
  'pageChange.attribute': ({ attribute, value }: { attribute: string; value: string }) =>
    `Attribuisci “${attribute}” cambiato in “${value}”`,
  'pageEditor.changeCount': ({ count, elements }: { count: number; elements: number }) =>
    `${count} ${count === 1 ? 'cambiamento' : 'modifiche'} · ${elements} ${elements === 1 ? 'elemento' : 'elementi'}`,
  'pageEditor.empty': "Apri l'editor per personalizzare testo, immagini, link e altro ancora.",
  'pageEditor.description':
    'Fare clic sugli elementi per personalizzare la pagina. Tutte le modifiche vengono salvate insieme in questo passaggio.',
  'pageEditor.appliedWhenRun':
    'Questi cambiamenti vengono applicati quando questo passaggio viene eseguito.',
  'pageEditor.selectedElement': 'Elemento selezionato',
  'pageEditor.selectElement': 'Selezionare un elemento nella pagina per modificarlo.',
  'pageEditor.editMode': 'Modifica della modalità',
  'pageEditor.previewDevice': 'Dispositivo di anteprima',
  'pageEditor.inlineHint':
    'Modificare il testo direttamente sulla pagina, o utilizzare il campo sottostante.',
  'pageEditor.linkText': 'Testo del link',
  'pageEditor.destination': 'Destinazione',
  'pageEditor.newTab': 'Aprire in una nuova scheda',
  'pageEditor.advanced': 'Avanzato',
  'pageEditor.undo': 'Annulla ultima modifica',
  'pageEditor.remove': 'Rimuovere il cambiamento',
  'pageEditor.cancelTitle': 'Eliminare i cambiamenti di pagina non salvati?',
  'pageEditor.discard': 'Scarta modifiche',
  'pageEditor.keepEditing': 'Continua a modificare',
  'pageEditor.invalidChange': 'Un cambiamento di pagina non è valido.',
  'pageEditor.previewError':
    'Alcuni cambiamenti non potrebbero essere previsti. Controllare gli elementi e i valori selezionati.',
  'pageEditor.unsupportedBridge':
    'Aggiorna bridge.js su questo sito per abilitare la modifica della pagina.',
  'pageEditor.invalidLink': 'Inserire un relativo URL o un HTTP, HTTPS, mailto, o tel link.',
  'nodes.delay.label': 'Attesa',
  'nodes.fork.label': 'Condizione',
  'nodes.loop.label': 'Ciclo',
  'nodes.popover.label': 'Finestra popover',
  'nodes.tour.label': 'Tour guidato',
  'nodes.cookie.label': 'Imposta cookie',
  'nodes.note.label': 'Nota',
  'nodes.frame.label': 'Cornice',
  'triggers.thePageLoads': 'La pagina viene caricata',
  'triggers.thisWorkflowStartsOnceThePageIsReady':
    'Questo flusso di lavoro inizia una volta che la pagina è pronta.',
  'triggers.anElementIsClicked': 'Un elemento è cliccato',
  'triggers.startsEachTimeAVisitorClicksTheSelectedElementOr':
    "Avvia ogni volta che un visitatore clicca l'elemento selezionato o qualsiasi cosa all'interno di esso.",
  'triggers.anElementIsHovered': 'Un elemento è ossessionato',
  'triggers.startsEachTimeThePointerMovesOntoTheSelectedElement':
    "Avvia ogni volta che il puntatore si sposta sull'elemento selezionato o uno dei suoi elementi di bambino.",
  'triggers.aFormIsSubmitted': 'Un modulo è presentato',
  'triggers.startsEachTimeTheSelectedFormIsSubmittedChooseThe':
    'Inizia ogni volta che il modulo selezionato viene presentato. Scegli il modulo come elemento di destinazione.',
  'triggers.anInputChanges': 'Cambiamento di input',
  'triggers.startsWhenAVisitorCommitsAChangeToTheSelected':
    "Inizia quando un visitatore commette una modifica al campo selezionato, come la scelta di un'opzione, il gioco di una casella di controllo, o l'uscita di un campo di testo dopo la modifica.",
  'triggers.anElementIsZoomedInto': 'Un elemento è ingrandito in',
  'triggers.startsOncePerPinchOrCtrlWheelZoomInGesture':
    "Inizia una volta per pizzico o Ctrl+ruota zoom-in gesto sopra l'elemento selezionato o qualsiasi cosa all'interno di esso.",
  'triggers.anElementIsSwiped': 'Un elemento è sfregato',
  'triggers.startsOnceWhenAFingerOrPenSwipeBeginsOn':
    "Comincia una volta quando un dito o una penna striscia inizia sull'elemento selezionato o qualcosa dentro di esso e finisce almeno 50 px via entro un secondo, in qualsiasi direzione.",
  'triggers.exitIntention': "L'intenzione dell'uscita",
  'triggers.startsOnceWhenTheMouseLeavesThroughTheTopOf':
    'Inizia una volta quando il mouse lascia attraverso la parte superiore della pagina, verso i controlli del browser.',
  'triggers.rageClicking': "Rage's click",
  'triggers.detectsRapidClicksInTheSameAreaAnywhereOnThe':
    'Rileva rapidamente i clic nella stessa area in qualsiasi punto della pagina. Ogni gruppo di clic corrispondente inizia il flusso di lavoro.',
  'triggers.clickCount': 'Fare clic su conteggio',
  'triggers.clickTimeWindowMs': 'Fare clic su finestra di tempo (ms)',
  'triggers.clickRadiusPx': 'Raggio di scatto (px)',
  'triggers.inactivity': 'Inattività',
  'triggers.startsAfterNoPointerKeyboardTouchOrScrollActivityRuns':
    "Inizia dopo nessun puntatore, tastiera, tocco, o attività di scorrimento. Esegue una volta per periodo di inattività e si resetta quando l'attività riprende.",
  'triggers.inactivityDurationMs': "Durata dell'inattività (ms)",
  'triggers.scrollThrashing': 'Scorrimento del rotolo',
  'triggers.detectsRapidUpDownDirectionChangesWhileScrollingThePage':
    'Rileva i rapidi cambiamenti di direzione in su/down mentre scorre la pagina. I piccoli movimenti vengono ignorati. Ogni gruppo corrispondente inizia il flusso di lavoro.',
  'triggers.directionChanges': 'Cambiamenti di direzione',
  'triggers.scrollTimeWindowMs': 'Intervallo di scorrimento (ms)',
  'triggers.minimumScrollTravelPx': 'Viaggio minimo di scorrimento (px)',
  'triggers.scrollDownThreshold': 'Scorrere la soglia',
  'triggers.startsOnceWhenTheVisitorScrollsDownToThisPercentage':
    'Inizia una volta quando il visitatore scorre verso il basso a questa percentuale della distanza percorribile della pagina. 100% significa il fondo della pagina.',
  'triggers.scrollThreshold': 'Soglia di scorrimento (%)',
  'triggers.aCustomEventIsDispatched': 'Un evento personalizzato viene inviato',
  'triggers.startsEachTimeTheWebsiteDispatchesACustomEvent':
    "Ogni volta che il sito invia un CustomEvent con esattamente questo nome. I nomi sono caso-sensibili; altri nomi degli eventi e gli eventi del browser incorporati sono ignorati. Non è necessario alcun elemento di destinazione: l'evento può essere spedito su finestra, documento o qualsiasi elemento. Il dettaglio dell'evento viene passato al passo successivo come dati (null quando l'evento non ha).",
  'triggers.customEventName': "Nome dell'evento personalizzato",
  'triggers.customEventNameHint':
    'Usa il nome esatto che il tuo sito passa a new CustomEvent(), per esempio window.dispatchEvent(new CustomEvent("cart:updated", { detail: { items: 3 } })). I prossimi passaggi possono leggere il dettaglio, ad esempio con {{items}}.',
  'triggers.customEventNamePlaceholder': 'ad esempio cart:updated',
  'validation.unsupportedTrigger': 'Scegli un evento di trigger supportato.',
  'validation.triggerRange': ({ label, min, max }: { label: string; min: number; max: number }) =>
    `${label} deve essere un numero intero tra ${min} e ${max}.`,
  'validation.enterACustomEventNameForThisTrigger':
    'Inserire un nome di evento personalizzato per questo trigger.',
  'validation.aWorkflowMustContainArraysOfStepsAndConnections':
    'Un flusso di lavoro deve contenere array di passaggi e connessioni.',
  'validation.everyStepMustHaveAnIdTypeLabelAndConfiguration':
    'Ogni passo deve avere un oggetto ID, tipo, etichetta e configurazione.',
  'validation.everyConnectionMustHaveAnIdSourceTargetAndValid':
    'Ogni connessione deve avere una maniglia di uscita ID, sorgente, obiettivo e valida.',
  'validation.invalidSelector': ({ value }: { value: string }) =>
    `Selettore CSS non valido: ${value}`,
  'validation.includeSubpagesMustBeABoolean': 'Includere sottopagine deve essere un booleano.',
  'validation.thisWorkflowVersionIsNotSupported':
    'Questa versione del flusso di lavoro non è supportata.',
  'validation.addATriggerAndAStepToGetStarted': 'Aggiungi un trigger e un passo per iniziare.',
  'validation.addAtLeastOneTrigger': 'Aggiungi almeno un trigger.',
  'validation.everyStepMustHaveAUniqueId': 'Ogni passo deve avere una ID unica.',
  'validation.unknownStepType': 'Un tipo di passo sconosciuto.',
  'validation.nodesMustBelongToAnExistingTopLevelFrame':
    'I nodi devono appartenere a un telaio di alto livello esistente.',
  'validation.frameDimensionsMustBePositiveNumbers':
    'Le dimensioni del telaio devono essere numeri positivi.',
  'validation.stepTextParametersMustContainStrings':
    'I parametri del testo passo devono contenere stringhe.',
  'validation.noteTextFormattingMustUseSortedNonoverlappingRangesWithinThe':
    "La formattazione del testo deve utilizzare intervalli ordinati, non sovrapponibili all'interno del testo della nota.",
  'validation.noteTextFormattingMustContainBooleanValues':
    'La formattazione del testo deve contenere valori booleani.',
  'validation.noteColorsMustBeASixDigitHexColorOr':
    'I colori delle note devono essere un colore esagonale a sei cifre o trasparente.',
  'validation.chooseATargetElementForThisTrigger':
    'Scegli un elemento di destinazione per questo trigger.',
  'validation.enterAValidHttpOrHttpsRequestUrl': 'Inserisci una richiesta HTTP valida o HTTPS URL.',
  'validation.chooseASupportedHttpMethod': 'Scegli un metodo HTTP supportato.',
  'validation.headersMustBeAJsonObjectWithStringValues':
    'Le intestazioni devono essere un oggetto JSON con valori di stringa.',
  'validation.chooseAnElementToUpdate': 'Scegli un elemento da aggiornare.',
  'validation.chooseASupportedElementAction': "Scegli un'azione di elemento supportata.",
  'validation.enterAnAttributeName': 'Inserisci un nome di attributo.',
  'validation.delayMustBeBetween0And86400000Milliseconds':
    'Il ritardo deve essere tra 0 e 86.400.000 millisecondi.',
  'validation.chooseACssSelectorForTheBranchCondition':
    'Scegli un selettore CSS per la condizione del ramo.',
  'validation.chooseDesktopOrMobileForTheDeviceCondition':
    'Scegliere desktop o mobile per la condizione del dispositivo.',
  'validation.enterALanguageCodeSuchAsEnEsOrEn':
    'Inserisci un codice di lingua come en, es, o en-US.',
  'validation.enterAValidReferrerDomainSuchAsExampleCom':
    'Inserire un dominio di referrer valido come example.com.',
  'validation.enterANameForTheConditionVariable':
    'Inserisci un nome per la variabile di condizione.',
  'validation.enterAnExpectedValueForTheConditionAnEmptyString':
    'Inserire un valore atteso per la condizione (è consentito una stringa vuota).',
  'validation.chooseASupportedConditionType': 'Scegli un tipo di condizione supportato.',
  'validation.repeatCountMustBeAnIntegerFrom1To1':
    'Il conteggio di ripetizione deve essere un intero da 1 a 1.000.',
  'validation.chooseHtmlOrAnIframeForThePopoverContent':
    'Scegliere HTML o iframe per il contenuto di popover.',
  'validation.chooseASupportedPopoverPosition': 'Scegli una posizione popover supportata.',
  'validation.enterAValidHttpOrHttpsUrlForThePopover':
    'Inserisci un HTTP valido o HTTPS URL per il popover iframe.',
  'validation.chooseAnAnchorElementForThePopover':
    'Scegli un elemento di ancoraggio per il popover.',
  'validation.popoverWidthMustBeBetween240And960Pixels':
    'La larghezza del popover deve essere compresa tra 240 e 960 pixel.',
  'validation.addAtLeastOneTourStep': 'Aggiungi almeno un passo al tour.',
  'validation.tourStepsMustContainPopoverSettings':
    'I passaggi del tour devono essere un elenco delle impostazioni di popover.',
  'validation.tourStepIssue': ({ step, message }: { step: number; message: string }) =>
    `Passo ${step}: ${message}`,
  'validation.everyConnectionMustHaveAUniqueId': 'Ogni connessione deve avere una ID unica.',
  'validation.aConnectionRefersToAMissingStep': 'Una connessione si riferisce a un passo mancante.',
  'validation.notesCannotHaveWorkflowConnections':
    'Le note non possono avere connessioni a flusso di lavoro.',
  'validation.framesCannotHaveWorkflowConnections':
    'Le cornici non possono avere connessioni a flusso di lavoro.',
  'validation.triggersCannotReceiveIncomingConnections':
    'I trigger non possono ricevere connessioni in arrivo.',
  'validation.connectBranchesUsingTheYesOrNoOutputs':
    'Collegare i rami utilizzando le uscite Sì o No.',
  'validation.connectRepeatsUsingTheRepeatOrDoneOutputs':
    'Collegare le ripetizioni utilizzando le uscite Ripeti o Fatto.',
  'validation.circularConnectionsAreNotSupportedUseARepeatStepWith':
    'Le connessioni circolari non sono supportate. Utilizzare un passo Ripeti con uscite separate Ripetere e Fatto.',
  'data.hint.1':
    'Arrays: voce corrispondente (JSON o testo normale; citazione stringhe numeriche, ad esempio "42"). Oggetti: chiave esatta.',
  'data.hint.2':
    "Utilizza il tipo in arrivo: numeri, vero/falso, testo esatto sensibile al caso, o JSON per l'eguaglianza di array/object profondo.",
  'data.hint.3':
    'Confronto numerico. I numeri e le stringhe numeriche sono accettati solo quando entrambi i lati sono numeri finiti validi.',
  'data.hint.4':
    "Inserire un'espressione regolare sensibile al caso senza / delimitatori, ad esempio ^premium o sale$.",
  'data.hint.5':
    'Vuoto significa una stringa vuota, un array o un oggetto. Whitespace, 0, e falsi non sono vuoti. Null e dati mancanti hanno bisogno dei loro controlli.',
  'data.hint.6':
    'Esiste include null. È null e non è null richiedono un percorso risolto; i dati mancanti non corrispondono.',
  'data.hint.7': 'Solo dati booleani; stringhe come "true" non sono booleani.',
  'data.hint.8': 'Esatto, confronto di testo sensibile al caso.',
  'data.operator.equal': 'Parità',
  'data.operator.not-equal': 'Non uguale',
  'data.operator.greater-than': 'Più grande di',
  'data.operator.less-than': 'Meno di meno',
  'data.operator.greater-than-or-equal': 'Più grande o uguale',
  'data.operator.less-than-or-equal': 'Meno o uguale',
  'data.operator.contains': 'Contiene',
  'data.operator.not-contains': 'Non contiene',
  'data.operator.matches': 'Corrispondenza',
  'data.operator.not-matches': 'Non corrisponde',
  'data.operator.starts-with': 'Inizia con',
  'data.operator.ends-with': 'Fine con',
  'data.operator.is-empty': 'È vuoto',
  'data.operator.is-not-empty': 'Non è vuoto',
  'data.operator.exists': 'Esistiti',
  'data.operator.not-exists': 'Non esiste',
  'data.operator.is-null': 'È nullo',
  'data.operator.is-not-null': 'Non è nullo',
  'data.operator.is-true': 'È vero',
  'data.operator.is-false': 'È falso',
  'flow.node.a11yDescription.default':
    'Premere inserire o lo spazio per selezionare un nodo. Premere cancellare per rimuoverlo e fuggire per annullare.',
  'flow.node.a11yDescription.keyboardDisabled':
    'Premere inserire o lo spazio per selezionare un nodo. È quindi possibile utilizzare i tasti freccia per spostare il nodo intorno. Premere delete per rimuoverlo e fuggire per annullare.',
  'flow.edge.a11yDescription.default':
    'Premere inserire o lo spazio per selezionare un bordo. È quindi possibile premere eliminare per rimuoverlo o fuggire per annullare.',
  'flow.controls.ariaLabel': 'Pannello di controllo',
  'flow.controls.zoomIn.ariaLabel': 'Ingrandisci',
  'flow.controls.zoomOut.ariaLabel': 'Riduci',
  'flow.controls.fitView.ariaLabel': 'Vista su misura',
  'flow.controls.interactive.ariaLabel': "Attivare l'interattività",
  'flow.minimap.ariaLabel': 'Mini mappa',
  'flow.handle.ariaLabel': 'Maniglia',
  'flow.nodeMoved': ({ direction, x, y }: { direction: string; x: number; y: number }) =>
    `Spostato nodo selezionato ${directionLabels[direction] ?? direction}. Nuova posizione, x: ${x}, y: ${y}`,
  'summary.chooseElement': 'Scegli un elemento',
  'summary.pageLoad': 'Quando un visitatore atterra sul tuo sito',
  'summary.exitIntent': 'Quando un visitatore intende partire',
  'summary.rageClick': ({ count, seconds }: { count: number; seconds: number }) =>
    `${count} clicca vicino all'interno ${seconds}s`,
  'summary.inactivity': ({ seconds }: { seconds: number }) => `Dopo ${seconds}s di inattività`,
  'summary.scrollThrashing': ({ count, seconds }: { count: number; seconds: number }) =>
    `${count} inversione di scorrimento all'interno ${seconds}s`,
  'summary.scrollDepth': ({ percent }: { percent: number }) =>
    `Scorrere verso il basso per ${percent}%`,
  'summary.customEvent': ({ name }: { name: string }) => `Evento personalizzato · ${name}`,
  'summary.chooseCustomEvent': 'Inserisci un nome di evento',
  'summary.elementEvent': ({ event, element }: { event: string; element: string }) =>
    `${eventLabels[event] ?? event} · ${element}`,
  'summary.http': ({ method, url }: { method: string; url: string }) => `${method}  ${url}`,
  'summary.configureUrl': 'Configurare una URL',
  'summary.dom': ({
    action,
    element,
    incoming,
    path,
  }: {
    action: string;
    element: string;
    incoming: boolean;
    path: string;
  }) =>
    `${actionLabels[action] ?? action} · ${element}${incoming ? ` · Dati in arrivo${path ? `: ${path}` : ''}` : ''}`,
  'summary.cookie': ({ name, value, days }: { name: string; value: string; days: number }) =>
    `${name} = ${value} · ${days ? `${days} giorni` : 'Sessione'}`,
  'summary.chooseCookie': 'Scegli un nome di cookie',
  'summary.delay': ({ seconds }) => `Attendi ${seconds} ${seconds === 1 ? 'secondo' : 'secondi'}`,
  'summary.data': ({ path, operator, value }: { path: string; operator: string; value: string }) =>
    `${path} · ${operator.toLowerCase()}${value ? ` ${value}` : ''}`,
  'summary.dataLabel': 'Dati',
  'summary.time': ({ start, end, zone }: { start: string; end: string; zone: string }) =>
    `Tempo ${start}–${end} · ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'Visitatori locali'}`,
  'summary.date': ({ start, end, zone }: { start: string; end: string; zone: string }) =>
    `Entro ${start} a ${end} · ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'Visitatori locali'}`,
  'summary.selector': ({ selector }: { selector: string }) => `${selector} esiste sulla pagina`,
  'summary.chooseSelector': 'Scegli un selettore',
  'summary.device': ({ value }: { value: string }) => `Il dispositivo è ${value}`,
  'summary.language': ({ value }: { value: string }) => `La lingua è ${value}`,
  'summary.referrer': ({ value }: { value: string }) => `Dominio di provenienza uguale a ${value}`,
  'summary.variable': ({ source, name, value }: { source: string; name: string; value: string }) =>
    `${source === 'cookie' ? 'Cookie' : 'Parametro URL'} ${name} = ${value}`,
  'summary.chooseCondition': 'Scegli un tipo di condizione',
  'summary.loop': ({ count }) => `Ripeti ${count} ${count === 1 ? 'volta' : 'volte'}`,
  'summary.popover': ({ contentType, position }: { contentType: string; position: string }) =>
    `${contentType === 'iframe' ? 'Pagina incorporata' : 'HTML personalizzato'} · ${positionLabels[position] ?? position}`,
  'summary.tour': ({ count }) => `${count} ${count === 1 ? 'passaggio' : 'passaggi'}`,
  'summary.writeNote': 'Scrivi una nota...',
  'summary.frame': 'Spostare i nodi raggruppati insieme',
  'website.exportTargetRequired':
    "Configurare il tuo sito web URL prima di esportare. Il sito demo è solo per l'anteprima.",
  'aiSettings.activeProvider': ({ label }: { label: string }) => `Fornitore attivo: ${label}`,
  'aiSettings.apiKeyLabel': ({ provider, optional }: { provider: string; optional: boolean }) =>
    `${provider} API chiave${optional ? ' (opzionale)' : ''}`,
  'aiSettings.modelLabel': ({ provider }: { provider: string }) => `${provider} modello ID`,
  'aiSettings.confirmDestination': ({ previous, next }: { previous: string; next: string }) =>
    `Destinazione salvata: ${previous}. Permetti che questa configurazione venga inviata a ${next} per questa sessione sbloccata?`,
  'nodeInspector.detailsHeading': ({ kind }: { kind: string }) => `DETTAGLI ${kind.toUpperCase()}`,
  'nodeInspector.annotationOutputs': ({ kind }: { kind: string }) =>
    `${kind === 'note' ? 'Osservazioni' : 'Cornici'} organizza la tela e non esegue i passi del flusso di lavoro.`,
  'nodeInspector.dateRangeHelp': ({ zone }: { zone: string }) =>
    `È vero quando la data corrente è all'interno di questa gamma. Entrambe le date sono incluse, utilizzando ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'zona orario locale del visitatore'}.`,
  'nodeInspector.timeRangeHelp': ({ zone }: { zone: string }) =>
    `Controlla l'ora corrente usando ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'zona orario locale del visitatore'}. Entrambi i minuti selezionati sono inclusi. Un tempo di fine precedente attraversa la mezzanotte. Pari volte corrispondono a quel minuto.`,
  'canvasChat.editsApplied': ({ count }) =>
    `${count} ${count === 1 ? 'modifica applicata' : 'modifiche applicate'} · Annulla nell’area di lavoro`,
  'canvasChat.unavailable': "Incapace di raggiungere l'assistente dell'AI.",
  'websiteSetup.installInstructions': ({ filename }: { filename: string }) =>
    `Aggiungi questo script ${filename} alle pagine del tuo sito per abilitare la selezione degli elementi e le anteprime dal vivo.`,
  'websiteSetup.embeddingInstructions':
    "Il sito web deve inoltre consentire l'integrazione tramite le sue impostazioni CSP frame-ancestors e X-Frame-Options.",
  'aiSettings.privacy':
    "La chiave API viene memorizzata crittografata in localStorage di questo browser. Quando si utilizza l'assistente AI, viene inviato al server AI configurato applicazione sopra HTTPS, che contatta il provider selezionato senza salvarlo.",
  'aiSettings.storageUnavailable':
    "Le impostazioni del browser non possono essere lette. Ripristina l'accesso all'archiviazione o rimuove le impostazioni danneggiate prima di usare l'IA.",
  'aiSettings.providerDamaged':
    'Le impostazioni del browser di questo provider sono danneggiate. Rimuovere o sostituire la sua configurazione.',
  'canvasChat.selectedStep': ({ label }: { label: string }) => `Selezionato: ${label}`,
  'website.exportTargetFailure': ({ reason }: { reason: string }) =>
    `Configura il tuo sito URL prima di esportare. Il sito demo è solo per l'anteprima. ${reason}`,
} satisfies BuilderMessages;

const directionLabels: Record<string, string> = {
  left: 'a sinistra',
  right: 'a destra',
  up: 'verso l’alto',
  down: 'verso il basso',
};
const eventLabels: Record<string, string> = {
  'zoom-in': 'Ingrandisci',
  swipe: 'Scorri',
  click: 'Clic',
  hover: 'Passaggio del mouse',
  submit: 'Invio',
  change: 'Modifica',
};
const actionLabels: Record<string, string> = {
  'replace-image': 'Sostituisci immagine',
  text: 'Modifica testo',
  html: 'Sostituisci HTML',
  'add-class': 'Aggiungi classe CSS',
  'remove-class': 'Rimuovi classe CSS',
  hide: 'Nascondi',
  show: 'Mostra',
  attribute: 'Imposta attributo',
};
const positionLabels: Record<string, string> = {
  center: 'Al centro',
  'top-left': 'In alto a sinistra',
  'top-right': 'In alto a destra',
  'bottom-left': 'In basso a sinistra',
  'bottom-right': 'In basso a destra',
  anchor: 'Accanto a un elemento',
};
