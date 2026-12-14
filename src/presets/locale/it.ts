import type { PresetMessages } from './en';

export const italianPresetMessages = {
  'headline-experiment.name': 'esperimento di testa',
  'headline-experiment.description':
    'Spaccare i visitatori tra due titoli di eroe con un esperimento 50/50.',
  'headline-experiment.overview': 'Panoramica del modello',
  'headline-experiment.load': 'Pagina visitata',
  'headline-experiment.split': 'Traffico di titoli di Spalato',
  'headline-experiment.a': 'A: Elementi essenziali di ogni giorno',
  'headline-experiment.b': 'B: Design riflessivo',
  'headline-experiment.value-a': 'Tutti i giorni essenziali, reso straordinario.',
  'headline-experiment.value-b': 'Design riflessivo per il modo in cui vivi.',
  'headline-experiment.setup': 'Setup: Headlines e traffico',
  'headline-experiment.instructions':
    'Scegli il tuo eroe intestazione in entrambi Personalizza i nodi di pagina e personalizza ogni titolo. Regolare la divisione Sperimentale per controllare la percentuale assegnata a A; il resto va a B. Solo il ramo selezionato viene eseguito. Ogni browser mantiene la sua variante assegnata nelle visite future quando lo storage locale è disponibile.',
  'headline-experiment.testing': 'Setup: Provare entrambe le varianti',
  'headline-experiment.testing-instructions':
    "Le assegnazioni usano la chiave dxp_headline_experiment Per provare A, impostare la divisione al 100%; per B, impostarla al 0%. Utilizzare una nuova chiave di esperimento per ogni prova e riavviare l'anteprima. Ripristinare il 50% e una chiave condivisa prima di pubblicare. GA4 nel nodo sperimentale per misurare i risultati.",
  'headline-experiment.edge-a': 'Variante A',
  'headline-experiment.edge-b': 'Variante B',
  'complexity.beginner': 'principiante',
  'complexity.intermediate': 'intermedio',
  'complexity.advanced': 'avanzato',
  'contextual-support.name': 'Supporto contestuale per orari di apertura',
  'contextual-support.description':
    "Hover over Aiuta a rivelare la chat di supporto demo durante l'apertura di lunedì-venerdì o mostrare un messaggio offline al di fuori di essi, compresi i fine settimana.",
  'contextual-support.workflow.name': 'Supporto contestuale per orari di apertura',
  'contextual-support.workflow.nodes.support-hover.data.label': 'Hover sopra Aiuto',
  'contextual-support.workflow.nodes.support-weekdays.data.label':
    'Sostegno nei giorni feriali (UTC)',
  'contextual-support.workflow.edges.support-weekdays-to-support-hours.label': 'Settimanale',
  'contextual-support.workflow.edges.support-weekdays-to-support-offline.label': 'Fine settimana',
  'contextual-support.workflow.nodes.support-hours.data.label': 'Ore di supporto (UTC)',
  'contextual-support.workflow.nodes.support-online.data.label': 'Centro di supporto',
  'contextual-support.workflow.nodes.support-offline.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere"><div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;letter-spacing:-1px">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px">®</span></span></div><p style="margin:22px 0 12px;font-size:10px;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Qui per aiutare</p><h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15">Torneremo presto</h2><p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Le nostre ore di supporto sono 09:00–17:00 UTC, Lunedi–Friday. Visitate di nuovo durante quelle ore. Nel frattempo, esplorate la collezione al vostro ritmo.</p><a href="#collection" style="display:inline-block;margin-top:22px;padding:12px 20px;background:#697856;color:#fff;border-radius:6px;text-decoration:none;font-size:13px">Esplora la collezione  ⁇</a></div>',
  'contextual-support.workflow.nodes.support-offline.data.label': 'Orari di supporto esterno',
  'contextual-support.workflow.nodes.support-trigger-note.data.config.noteText':
    'Scegli il link Aiuto che inizia questo viaggio. Nella demo, sposta il mouse sopra Aiuto nel footer per mostrare la chat durante lunedi-venerdì orari di apertura o un messaggio di distanza fuori di loro, compresi i fine settimana.',
  'contextual-support.workflow.nodes.support-trigger-note.data.label': 'Configurazione: Aiuto link',
  'contextual-support.workflow.nodes.support-hours-note.data.config.noteText':
    "Il demo offre chat lunedì-venerdì dalle 09:00 alle 17:00 UTC, un tempo di riferimento mondiale. L'ultimo minuto selezionato è incluso: 16:59 significa che si chiude alle 17:00. Aggiornare i giorni feriali selezionati, le ore e il messaggio via insieme. Mantenere entrambe le condizioni nella stessa fuso orario. L'ora locale significa che il tempo del visitatore è zona. I fine settimana mostrano il messaggio di partenza. Le vacanze e la disponibilità del personale non sono controllati.",
  'contextual-support.workflow.nodes.support-hours-note.data.label': 'Setup: Orari di apertura',
  'contextual-support.workflow.nodes.support-embed-note.data.config.noteText':
    "La demo rivela un'icona di chat. Clicca per aprire una conversazione campione; nessun agente di supporto riceve questi messaggi. Per il tuo sito web, chiedere al tuo team di siti web di collegare il proprio strumento di chat.",
  'contextual-support.workflow.nodes.support-embed-note.data.label':
    'Configurazione: Supporto chat',
  'contextual-support.workflow.nodes.contextual-support-overview.data.config.noteText':
    "Hover over Aiuta a rivelare la chat di supporto demo durante l'apertura di lunedì-venerdì o mostrare un messaggio offline al di fuori di essi, compresi i fine settimana.",
  'contextual-support.workflow.nodes.contextual-support-overview.data.label':
    'Panoramica del modello',
  'contextual-support.workflow.edges.support-hours-to-support-online.label': 'Aprire',
  'contextual-support.workflow.edges.support-hours-to-support-offline.label': 'Chiuso',
  'welcome-journey.name': 'Viaggio di benvenuto',
  'welcome-journey.description':
    'Quando la pagina si apre, verificare se il visitatore ha ricevuto il regalo di benvenuto. Attendere un momento prima di mostrare il regalo, o accogliere i visitatori di ritorno nella voce della newsletter.',
  'welcome-journey.welcome': 'Pagina visitata',
  'welcome-journey.pause': 'Dacci un momento.',
  'welcome-journey.check': 'Hai già ricevuto il regalo?',
  'welcome-journey.offer': 'Un piccolo regalo di benvenuto',
  'welcome-journey.cookie': 'Ricorda il regalo di benvenuto',
  'welcome-journey.update': 'Bentornato.',
  'welcome-journey.value': 'Bentornato! È bello rivedervi.',
  'welcome-journey.true': 'Regalo già mostrato',
  'welcome-journey.false': 'Primo regalo di benvenuto',
  'welcome-journey.overview': 'Panoramica del modello',
  'welcome-journey.setup': 'Impostazione: messaggio di benvenuto e contenuto della pagina',
  'welcome-journey.instructions':
    "Aggiornare l'offerta di benvenuto, il codice sconto e il link di raccolta prima di pubblicare. Il viaggio controlla il cookie in ogni apertura o ricarica pagina e aspetta solo 1,5 secondi prima di mostrare il regalo. Dopo aver mostrato il regalo, imposta dxp_welcome_gift=shown per 30 giorni. Mantenere la condizione e i nomi dei nodi dei cookie e i valori in sincronizzazione.",
  'welcome-journey.content':
    '<div style="padding:28px;font-family:system-ui;color:#203a30"><span style="font-size:11px;letter-spacing:2px;color:#277457">Un po\' per te.</span><h2 style="font-size:29px;line-height:1.15;font-weight:500;margin:14px 0">Le cose buone iniziano qui.</h2><p style="color:#6b7770;line-height:1.6">Benvenuti a Atelier. Godetevi il 15% sul vostro primo ordine con il codice <strong>HELLO15</strong>.</p><a href="#collection" style="display:inline-block;background:#267456;color:white;padding:12px 20px;text-decoration:none;border-radius:6px;margin-top:8px">Trova il tuo preferito di tutti i giorni</a></div>',
  'blank.name': 'Vuoto',
  'blank.description': 'Inizia da una tela vuota e costruisci il tuo flusso di lavoro.',
  'bounded-cta-attention.name': 'Sequenza di attenzione CTA Bounded',
  'bounded-cta-attention.description':
    'Dopo che qualcuno fa clic sul pulsante principale del negozio, evidenziare la raccolta intestata tre volte e mostrare una punta finale.',
  'bounded-cta-attention.workflow.name': 'Sequenza di attenzione CTA Bounded',
  'bounded-cta-attention.workflow.nodes.attention-click.data.label':
    'Clic sull’invito a esplorare la collezione',
  'bounded-cta-attention.workflow.nodes.attention-loop.data.label': 'Ripeti tre volte',
  'bounded-cta-attention.workflow.nodes.attention-add.data.label': 'Destinazione luminosa',
  'bounded-cta-attention.workflow.nodes.attention-on.data.label': 'Tenere per 600 ms',
  'bounded-cta-attention.workflow.nodes.attention-remove.data.label': "Togliere l'accento",
  'bounded-cta-attention.workflow.nodes.attention-off.data.label': 'Riposo per 600 ms',
  'bounded-cta-attention.workflow.nodes.attention-done.data.label': 'La collezione è pronta',
  'bounded-cta-attention.workflow.nodes.attention-done.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">La collezione quotidiana</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Esplora il tuo ritmo</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">L\'intestazione della collezione è stata evidenziata tre volte. Date un\'occhiata più da vicino a qualsiasi oggetto che cattura l\'occhio.</p>\n</div>',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-1.data.label':
    "Setup: Evidenzia l'aspetto",
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-1.data.config.noteText':
    "La demo mette in evidenza l'intestazione della collezione dopo che qualcuno fa clic su Shop ora. Scegli il pulsante e la voce per il tuo sito web. Chiedi al tuo team di aggiungere lo stesso effetto sagomato; ha bisogno di uno stile del sito chiamato dxp-cta-attention.",
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-2.data.label':
    'Setup: Ripetere il punto culminante',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-2.data.config.noteText':
    "La sequenza di evidenziazione si ripete tre volte, prendendo 3,6 secondi in totale, quindi mostra la punta finale. Mantenere l'ultimo passo di attesa all'interno della sequenza senza una connessione in uscita. Il passo di ripetizione controlla già quando ripetere e quando terminare.",
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-3.data.label':
    'Configurazione: Quando termina il punto di forza',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-3.data.config.noteText':
    "Finire solo significa che la sequenza di evidenziazione è terminata; non significa che il visitatore l'abbia notato. Fare clic di nuovo può avviare un'altra sequenza prima delle prime estremità. Se si ferma il viaggio in anticipo, il punto forte può rimanere visibile; chiedere al team del sito web di cancellarlo quando necessario.",
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-overview.data.label':
    'Panoramica del modello',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-overview.data.config.noteText':
    'Dopo che qualcuno fa clic sul pulsante principale del negozio, evidenziare la raccolta intestata tre volte e mostrare una punta finale.',
  'bounded-cta-attention.workflow.edges.attention-loop-to-attention-add.label': 'Ripetere il corpo',
  'bounded-cta-attention.workflow.edges.attention-loop-to-attention-done.label':
    'Dopo entrambe le ripetizioni',
  'campaign-headline.name': 'Titolo della campagna',
  'campaign-headline.description':
    'Mostrare una campagna intestata durante le date selezionate. Tenere la solita voce fuori quelle date.',
  'campaign-headline.workflow.name': 'Titolo della campagna',
  'campaign-headline.workflow.nodes.headline-load.data.label': 'Pagina caricata',
  'campaign-headline.workflow.nodes.headline-day.data.label': 'Settimana della campagna (UTC)?',
  'campaign-headline.workflow.nodes.headline-update.data.label': 'Mostra la testata della campagna',
  'campaign-headline.workflow.nodes.headline-update.data.config.value':
    'Una nuova stagione di preferiti quotidiani.',
  'campaign-headline.workflow.nodes.campaign-headline-setup-1.data.label':
    'Configurazione: date della campagna',
  'campaign-headline.workflow.nodes.campaign-headline-setup-1.data.config.noteText':
    "Scegli il primo e l'ultimo giorno della tua campagna. Le date suggerite coprono da lunedì a domenica della settimana attuale in UTC, un tempo di riferimento mondiale.",
  'campaign-headline.workflow.nodes.campaign-headline-setup-2.data.label':
    'Setup: voce della pagina',
  'campaign-headline.workflow.nodes.campaign-headline-setup-2.data.config.noteText':
    "Scegli la pagina principale intestata per sostituire e scrivere il tuo messaggio di campagna. Rimozione può rimuovere la formattazione speciale all'interno della rubrica.",
  'campaign-headline.workflow.nodes.campaign-headline-overview.data.label':
    'Panoramica del modello',
  'campaign-headline.workflow.nodes.campaign-headline-overview.data.config.noteText':
    'Mostrare una campagna intestata durante le date selezionate. Tenere la solita voce fuori quelle date.',
  'campaign-headline.workflow.edges.headline-day-to-headline-update.label':
    'Settimana della campagna',
  'campaign-url-personalization.name': 'Personalizzazione della campagna URL',
  'campaign-url-personalization.description':
    'Mostra un benvenuto speciale ai visitatori che arrivano attraverso il link campagna di vendita estiva, e un messaggio standard a tutti gli altri.',
  'campaign-url-personalization.workflow.name': 'Personalizzazione della campagna URL',
  'campaign-url-personalization.workflow.nodes.campaign-load.data.label': 'Pagina caricata',
  'campaign-url-personalization.workflow.nodes.campaign-check.data.label':
    'Campagna di vendita estiva?',
  'campaign-url-personalization.workflow.nodes.campaign-matched.data.label':
    'Messaggio di campagna',
  'campaign-url-personalization.workflow.nodes.campaign-matched.data.config.value':
    'Benvenuti alla vendita estiva: oggetti premurosi per le mattine più lente.',
  'campaign-url-personalization.workflow.nodes.campaign-default.data.label':
    'Messaggio predefinito',
  'campaign-url-personalization.workflow.nodes.campaign-default.data.config.value':
    'Scopri gli oggetti premurosi per la vita quotidiana.',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-1.data.label':
    'Configurazione: link campagna',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-1.data.config.noteText':
    'Per provare la demo, aggiungere ?utm_campaign=summer-sale alla fine del suo indirizzo di pagina. Questa parte del link identifica la campagna. Cambia il nome della campagna e il valore per abbinare i tuoi link, tra cui il capitale e le lettere minuscole.',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-2.data.label':
    "Impostazione: Pagina per l'anteprima",
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-2.data.config.noteText':
    "Questo viaggio cambia l'introduzione sotto l'intestazione della pagina principale. Scegli il testo per cambiare sul tuo sito web e imposta l'indirizzo della pagina che desideri visualizzare in anteprima.",
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-overview.data.label':
    'Panoramica del modello',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-overview.data.config.noteText':
    'Mostra un benvenuto speciale ai visitatori che arrivano attraverso il link campagna di vendita estiva, e un messaggio standard a tutti gli altri.',
  'campaign-url-personalization.workflow.edges.campaign-check-to-campaign-matched.label':
    'Corrispondenza della campagna',
  'campaign-url-personalization.workflow.edges.campaign-check-to-campaign-default.label':
    'Predefinito',
  'click-to-open-help.name': "Attirare l'attenzione alla newsletter",
  'click-to-open-help.description':
    'Prestare attenzione alla newsletter sul carico di pagina mostrando un popover accanto al modulo di iscrizione solo quando il modulo esiste.',
  'click-to-open-help.workflow.name': "Attirare l'attenzione alla newsletter",
  'click-to-open-help.workflow.nodes.help-load.data.label': 'Pagina caricata',
  'click-to-open-help.workflow.nodes.help-check.data.label': 'La forma di newsletter esiste',
  'click-to-open-help.workflow.nodes.help-popover.data.label': 'Aiuto alla newsletter',
  'click-to-open-help.workflow.nodes.help-popover.data.config.content':
    '<style>[data-visual-dxp-popover="help-popover"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="help-popover"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="help-popover"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">✉️</span> Inserisci la tua e-mail, quindi seleziona la freccia per abbonarti.</p>',
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-1.data.label':
    'Configurazione: Controllo del modulo Newsletter',
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-1.data.config.noteText':
    'Se lo fa, il vero ramo apre il popover; altrimenti, il flusso termina. Impostare il selettore di condizione e popover ancora allo stesso modulo di newsletter sul tuo sito.',
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-2.data.label':
    'Configurazione: Newsletter messaggio',
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-2.data.config.noteText':
    "Modificare il messaggio popover per richiamare l'attenzione sulla newsletter e spiegare i termini di iscrizione. Il messaggio appare automaticamente quando il modulo esiste; non registra nessuno o conferma un abbonamento.",
  'click-to-open-help.workflow.nodes.click-to-open-help-overview.data.label':
    'Panoramica del modello',
  'click-to-open-help.workflow.nodes.click-to-open-help-overview.data.config.noteText':
    'Prestare attenzione alla newsletter sul carico di pagina mostrando un popover accanto al modulo di iscrizione solo quando il modulo esiste.',
  'click-to-open-help.workflow.edges.help-check-to-help-popover.label': 'La forma esiste.',
  'delayed-welcome.name': 'Benvenuto ritardato',
  'delayed-welcome.description':
    'Dare ai visitatori due secondi per stabilirsi prima di un piccolo messaggio di benvenuto.',
  'delayed-welcome.workflow.name': 'Benvenuto ritardato',
  'delayed-welcome.workflow.nodes.welcome-load.data.label': 'Pagina caricata',
  'delayed-welcome.workflow.nodes.welcome-delay.data.label': 'Aspetta due secondi.',
  'delayed-welcome.workflow.nodes.welcome-popover.data.label': 'Benvenuti a Atelier',
  'delayed-welcome.workflow.nodes.welcome-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Benvenuti a Atelier</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Fai come a casa tua</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Esplora oggetti considerati per la vita quotidiana, al tuo ritmo.</p>\n  <a href="#collection" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Sfoglia la collezione</span><span aria-hidden="true">↗</span></a>\n</div>',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-1.data.label':
    'Configurazione: messaggio di benvenuto',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-1.data.config.noteText':
    'Aggiornare il messaggio di benvenuto e scegliere dove il suo link dovrebbe prendere i visitatori. Nella demo, porta alla sezione raccolta.',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-2.data.label':
    'Configurazione: Quante volte appare',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-2.data.config.noteText':
    "L'accoglienza appare ogni volta che qualcuno apre o ricarica la pagina. Può apparire di nuovo nelle visite successive.",
  'delayed-welcome.workflow.nodes.delayed-welcome-overview.data.label': 'Panoramica del modello',
  'delayed-welcome.workflow.nodes.delayed-welcome-overview.data.config.noteText':
    'Dare ai visitatori due secondi per stabilirsi prima di un piccolo messaggio di benvenuto.',
  'engaged-reader-invitation.name': "Invito del revisore d'impegno",
  'engaged-reader-invitation.description':
    'Invita i visitatori che percorrono il 70% della pagina per esplorare la newsletter.',
  'engaged-reader-invitation.workflow.name': "Invito del revisore d'impegno",
  'engaged-reader-invitation.workflow.nodes.reader-scroll.data.label': 'Scorrere fino al 70%',
  'engaged-reader-invitation.workflow.nodes.reader-popover.data.label': "Un po' d'ispirazione",
  'engaged-reader-invitation.workflow.nodes.reader-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">La rivista Atelier</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Ti piace la collezione?</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Trova storie occasionali e nuovi oggetti nella nostra newsletter.</p>\n  <a href="#newsletter" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Esplora la newsletter</span><span aria-hidden="true">↗</span></a>\n</div>',
  'engaged-reader-invitation.workflow.nodes.reader-cookie.data.label': 'Invito record mostrato',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-1.data.label':
    'Setup: Scrolling e destinazione',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-1.data.config.noteText':
    "Prova su una pagina abbastanza lunga per scorrere verso il basso. L'invito appare dopo che il visitatore scorre verso il basso attraverso il 70% della distanza di scorrimento disponibile. Scegliere dove il suo link deve guidare; la demo utilizza la sezione newsletter.",
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-2.data.label':
    "Configurazione: Ricordare l'invito",
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-2.data.config.noteText':
    "Il browser ricorda per 7 giorni che l'invito è apparso. Questo non significa che il visitatore ha firmato, e non impedisce l'invito a comparire dopo che la pagina è aperta di nuovo.",
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-overview.data.label':
    'Panoramica del modello',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-overview.data.config.noteText':
    'Invita i visitatori che percorrono il 70% della pagina per esplorare la newsletter.',
  'exit-intent-offer.name': 'Offerta in corso',
  'exit-intent-offer.description':
    'Mostra un promemoria di spedizione quando il mouse lascia la parte superiore della pagina, a meno che non sia già apparso durante questa sessione di navigazione.',
  'exit-intent-offer.workflow.name': 'Offerta in corso',
  'exit-intent-offer.workflow.nodes.exit-trigger.data.label': 'Il puntatore parte in alto',
  'exit-intent-offer.workflow.nodes.exit-check.data.label': 'Offerta già mostrata?',
  'exit-intent-offer.workflow.nodes.exit-popover.data.label': 'Prima di andare',
  'exit-intent-offer.workflow.nodes.exit-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Una consegna premurosa</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Una consegna premurosa</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Spedizione gratuita su ordini superiori a €75. Dai un\'altra occhiata ogni volta che sei pronto.</p>\n  <a href="#collection" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Torna alla collezione</span><span aria-hidden="true">↗</span></a>\n</div>',
  'exit-intent-offer.workflow.nodes.exit-cookie.data.label': 'Ricordatevi di questa sessione',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-1.data.label':
    "Setup: Dettagli dell'offerta",
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-1.data.config.noteText':
    "Sostituire l'offerta di spedizione campione con il proprio e controllare i suoi termini prima di utilizzarlo. Scegliere dove il link di offerta dovrebbe portare; i link demo alla raccolta.",
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-2.data.label':
    "Setup: Mostrare l'offerta una volta",
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-2.data.config.noteText':
    "Il browser ricorda che l'offerta è apparsa per la sessione di navigazione corrente e lo salta in seguito. Per testarlo ancora una volta, cancellare i dati salvati per questo sito nelle impostazioni del browser.",
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-3.data.label':
    'Setup: Quando qualcuno può lasciare',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-3.data.config.noteText':
    'Il viaggio inizia quando il mouse lascia il bordo superiore della pagina. Può iniziare una volta ogni volta che il viaggio è caricato. Non rileva qualcuno che utilizza il pulsante Indietro su un telefono.',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-overview.data.label':
    'Panoramica del modello',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-overview.data.config.noteText':
    'Mostra un promemoria di spedizione quando il mouse lascia la parte superiore della pagina, a meno che non sia già apparso durante questa sessione di navigazione.',
  'exit-intent-offer.workflow.edges.exit-check-to-exit-popover.label': 'Non ancora mostrato',
  'guided-website-tour.name': 'Visita guidata del sito web',
  'guided-website-tour.description':
    'Benvenuto visitatori di prima volta con una breve visita guidata del sito web. Appare solo una volta per browser, se il visitatore finisce il tour o lo chiude.',
  'guided-website-tour.workflow.name': 'Visita guidata del sito web',
  'guided-website-tour.workflow.nodes.tour-trigger.data.label': 'Pagina visitata',
  'guided-website-tour.workflow.nodes.tour-check.data.label': 'Tour già mostrato?',
  'guided-website-tour.workflow.nodes.tour-cookie.data.label':
    'Ricordate che il tour è stato visto',
  'guided-website-tour.workflow.nodes.guided-tour.data.label': 'Visita del sito web',
  'guided-website-tour.workflow.steps.welcome.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #f8f6f1 !important; border-color: #dedfd4 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { border-radius: 2px !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="done"] { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="previous"] { background: transparent !important; border-color: #c9ccbd !important; color: #353b32 !important; }</style><div style="color:#353b32;font-family:Arial,Helvetica,sans-serif;overflow-wrap:anywhere">\n  <div style="padding:0 0 14px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:20px 0 10px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Un tour veloce</p>\n  <h2 style="margin:0 0 12px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.15;letter-spacing:-0.6px;color:#353b32">Benvenuti a Atelier</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Ti mostriamo dove trovare le cose, ci vuole solo un momento, e puoi chiudere il tour in qualsiasi momento.</p>\n</div>',
  'guided-website-tour.workflow.steps.menu.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="guided-tour"] button[aria-label="Close experience"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-popover-controls] span { color: #fff !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { background: transparent !important; border-color: rgba(255, 255, 255, 0.6) !important; border-radius: 2px !important; color: #fff !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"] { background: #fff !important; border-color: #fff !important; color: #4f5b40 !important; }</style><p style="margin:0;padding-right:16px;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;overflow-wrap:anywhere"><span aria-hidden="true">🧭</span> Sfoglia l\'intera collezione o i nostri nuovi arrivi dal menu principale.</p>',
  'guided-website-tour.workflow.steps.collection.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="guided-tour"] button[aria-label="Close experience"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-popover-controls] span { color: #fff !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { background: transparent !important; border-color: rgba(255, 255, 255, 0.6) !important; border-radius: 2px !important; color: #fff !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"] { background: #fff !important; border-color: #fff !important; color: #4f5b40 !important; }</style><p style="margin:0;padding-right:16px;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;overflow-wrap:anywhere"><span aria-hidden="true">✨</span> Iniziate qui per esplorare i preferiti di questa stagione.</p>',
  'guided-website-tour.workflow.steps.newsletter.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="guided-tour"] button[aria-label="Close experience"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-popover-controls] span { color: #fff !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { background: transparent !important; border-color: rgba(255, 255, 255, 0.6) !important; border-radius: 2px !important; color: #fff !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"] { background: #fff !important; border-color: #fff !important; color: #4f5b40 !important; }</style><p style="margin:0;padding-right:16px;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;overflow-wrap:anywhere"><span aria-hidden="true">✉️</span> Iscriviti alla newsletter per nuovi arrivi e storie lente, consegnate ora e poi.</p>',
  'guided-website-tour.workflow.steps.finish.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #f8f6f1 !important; border-color: #dedfd4 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { border-radius: 2px !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="done"] { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="previous"] { background: transparent !important; border-color: #c9ccbd !important; color: #353b32 !important; }</style><div style="color:#353b32;font-family:Arial,Helvetica,sans-serif;overflow-wrap:anywhere">\n  <div style="padding:0 0 14px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:20px 0 10px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Tu sei tutto pronto</p>\n  <h2 style="margin:0 0 12px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.15;letter-spacing:-0.6px;color:#353b32">Godetevi la navigazione</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Questo è l\'intero tour. Non apparirà di nuovo, quindi prenditi il tuo tempo ed esplora il tuo ritmo.</p>\n</div>',
  'guided-website-tour.workflow.buttons.previous': 'Precedente',
  'guided-website-tour.workflow.buttons.next': 'IL prossimo Articolo',
  'guided-website-tour.workflow.buttons.done': 'Iniziare a navigare',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-1.data.label':
    'Configurazione: Quando il tour inizia',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-1.data.config.noteText':
    'Il viaggio inizia quando una pagina è caricata, quindi i visitatori prima volta vedono il tour in qualsiasi pagina arrivino. Il nodo del Tour passa il controllo solo dopo che il visitatore finisce o chiude il tour; il passo successivo poi lo ricorda.',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-2.data.label':
    'Configurazione: Mostrare il tour una volta',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-2.data.config.noteText':
    'Dopo che il visitatore termina o chiude il tour, il browser lo ricorda per 365 giorni e salta il tour. Lasciando o ricaricando la pagina durante il tour non conta, quindi il tour appare di nuovo sul carico della pagina successiva. Ogni flusso di lavoro di Test inizia senza cookie, quindi riavvialo per rivedere il tour. Sul tuo sito, cancella i dati salvati per il sito.',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-3.data.label':
    'Setup: Passi del tour',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-3.data.config.noteText':
    'Passi 2 a 4 punti al menu principale, il pulsante Esplora il pulsante di raccolta (#shop-now), e la forma di newsletter più avanti lungo la pagina (#newsletter form). Il tour scorre al modulo perché è fuori di vista quando la pagina carica. Sostituiscili con elementi sul tuo sito web; qualsiasi passo il cui elemento è fuori di vista scorre a esso. ID, tour guidato; aggiornare quei selettori se si copiano i passaggi in un altro nodo Tour.',
  'guided-website-tour.workflow.nodes.guided-website-tour-overview.data.label':
    'Panoramica del modello',
  'guided-website-tour.workflow.nodes.guided-website-tour-overview.data.config.noteText':
    'Benvenuto visitatori di prima volta con una breve visita guidata del sito web. Appare solo una volta per browser, se il visitatore finisce il tour o lo chiude.',
  'guided-website-tour.workflow.edges.tour-check-to-guided-tour.label': 'Non ancora mostrato',
  'frustration-recovery.name': 'Ripristino della frustrazione',
  'frustration-recovery.description':
    "Offri aiuto quando qualcuno fa clic ripetutamente o scorre rapidamente avanti e indietro, quindi registrare che l'aiuto è stato mostrato.",
  'frustration-recovery.workflow.name': 'Ripristino della frustrazione',
  'frustration-recovery.workflow.nodes.recovery-trigger.data.label': 'Tre click nelle vicinanze',
  'frustration-recovery.workflow.nodes.recovery-scroll-trigger.data.label':
    'Scorrimento del rotolo',
  'frustration-recovery.workflow.nodes.recovery-check.data.label': 'Assistenza già dimostrata?',
  'frustration-recovery.workflow.nodes.recovery-help.data.label': 'Un piccolo aiuto di navigazione',
  'frustration-recovery.workflow.nodes.recovery-help.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Un po\' di guida</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Hai problemi ad esplorare?</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Prova la navigazione della collezione, o fai una pausa e torna quando sei pronto.</p>\n  <a href="#collection" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Visualizza la collezione</span><span aria-hidden="true">↗</span></a>\n</div>',
  'frustration-recovery.workflow.nodes.recovery-event.data.label': 'Supporto record mostrato',
  'frustration-recovery.workflow.nodes.recovery-cookie.data.label': "Ricorda l'assistenza mostrata",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-1.data.label':
    "Setup: Dove registrare l'aiuto",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-1.data.config.noteText':
    "Questo viaggio invia un messaggio per registrare che la guida è stata mostrata. L'indirizzo di servizio del campione non funziona. Prima di utilizzarlo, chiedere al team del sito di sostituirlo con un indirizzo di lavoro e verificare che il sito web può inviare messaggi lì.",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-2.data.label':
    'Setup: Cosa viene registrato',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-2.data.config.noteText':
    'Mantenere i dati personali, gli indirizzi di pagina, le risposte dei moduli, le password e gli identificatori dei visitatori fuori di esso. Non contatta un agente di supporto o crea una richiesta di supporto.',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-3.data.label':
    "Impostazione: Quando appare l'aiuto",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-3.data.config.noteText':
    "L'aiuto può iniziare in due modi: tre clic vicini entro 1 secondo, o quattro cambiamenti nella direzione di scorrimento entro 2 secondi. Ogni cambiamento di scorrimento ha bisogno di almeno 50 pixel di movimento, quindi piccoli movimenti non contano. Entrambi guardano l'intera pagina.",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-4.data.label':
    "Setup: Evitare l'aiuto ripetuto",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-4.data.config.noteText':
    "Dopo aver provato a inviare il record, il browser ricorda che l'aiuto è apparso per questa sessione di navigazione, anche se l'invio non è riuscito. Fino a che il tentativo termina, più clic o scorrimento può mostrare di nuovo aiuto e inviare un altro record.",
  'frustration-recovery.workflow.nodes.frustration-recovery-overview.data.label':
    'Panoramica del modello',
  'frustration-recovery.workflow.nodes.frustration-recovery-overview.data.config.noteText':
    "Offri aiuto quando qualcuno fa clic ripetutamente o scorre rapidamente avanti e indietro, quindi registrare che l'aiuto è stato mostrato.",
  'frustration-recovery.workflow.edges.recovery-check-to-recovery-help.label':
    'Non ancora mostrato',
  'inactivity-assistance.name': "Assistenza all'attività",
  'inactivity-assistance.description':
    'Dopo 30 secondi senza attività, offrire la guida alla newsletter se il modulo esiste o la guida generale altrimenti.',
  'inactivity-assistance.workflow.name': "Assistenza all'attività",
  'inactivity-assistance.workflow.nodes.idle-trigger.data.label': 'Idle per 30 secondi',
  'inactivity-assistance.workflow.nodes.idle-check.data.label': 'La forma di newsletter esiste?',
  'inactivity-assistance.workflow.nodes.idle-delay.data.label': 'Aspetta un altro secondo',
  'inactivity-assistance.workflow.nodes.idle-help.data.label': 'Guida alla Newsletter',
  'inactivity-assistance.workflow.nodes.idle-help.data.config.content':
    '<style>[data-visual-dxp-popover="idle-help"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="idle-help"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="idle-help"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">✉️</span> Inserisci la tua email e usa il pulsante freccia per abbonarti.</p>',
  'inactivity-assistance.workflow.nodes.idle-fallback.data.label': 'Aiuto di navigazione generale',
  'inactivity-assistance.workflow.nodes.idle-fallback.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Al vostro ritmo</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Prenditi il tuo tempo</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Utilizzare la navigazione della pagina per continuare a esplorare. È possibile chiudere questa punta ogni volta che ti piace.</p>\n</div>',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-1.data.label':
    "Impostazione: Dove appare l'aiuto",
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-1.data.config.noteText':
    'Se il modulo manca, il viaggio mostra un messaggio generale, controlla solo se il modulo è sulla pagina, non se è visibile, compilato correttamente o utilizzato.',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-2.data.label':
    "Impostazione: Quando appare l'aiuto",
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-2.data.config.noteText':
    "L'attività dei visitatori riavvia il tempo di attesa di 30 secondi, quindi l'aiuto può comparire di nuovo dopo un altro periodo tranquillo. Se il modulo è trovato, c'è un secondo in più prima che venga visualizzato l'aiuto. L'attività durante quel secondo in più non cancella il messaggio, e il modulo deve ancora essere sulla pagina.",
  'inactivity-assistance.workflow.nodes.inactivity-assistance-overview.data.label':
    'Panoramica del modello',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-overview.data.config.noteText':
    'Dopo 30 secondi senza attività, offrire la guida alla newsletter se il modulo esiste o la guida generale altrimenti.',
  'inactivity-assistance.workflow.edges.idle-check-to-idle-delay.label': 'Modulo disponibile',
  'inactivity-assistance.workflow.edges.idle-check-to-idle-fallback.label': 'Nessuna forma',
  'mobile-specific-messaging.name': 'Messaggistica specifica per dispositivi mobili',
  'mobile-specific-messaging.description':
    "Mostra un'introduzione più breve sui telefoni e uno più dettagliato sui computer.",
  'mobile-specific-messaging.workflow.name': 'Messaggistica specifica per dispositivi mobili',
  'mobile-specific-messaging.workflow.nodes.device-load.data.label': 'Pagina caricata',
  'mobile-specific-messaging.workflow.nodes.device-check.data.label': 'Dispositivo mobile?',
  'mobile-specific-messaging.workflow.nodes.device-mobile.data.label': 'Messaggio mobile',
  'mobile-specific-messaging.workflow.nodes.device-mobile.data.config.value':
    'Preferiti tutti i giorni, pronti ad esplorare in viaggio.',
  'mobile-specific-messaging.workflow.nodes.device-desktop.data.label': 'Messaggio per il desktop',
  'mobile-specific-messaging.workflow.nodes.device-desktop.data.config.value':
    "Dai un'occhiata più da vicino ai materiali naturali e ai dettagli accattivanti nella nostra collezione quotidiana.",
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-setup-1.data.label':
    'Configurazione: Telefono o computer',
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-setup-1.data.config.noteText':
    "Scegli l'introduzione sotto l'intestazione della pagina principale e scrivi una versione per i telefoni e un'altra per i computer. Il viaggio utilizza le informazioni del dispositivo dal browser. Rendere la finestra di anteprima più stretta non lo trasforma in un telefono; prova anche su un telefono.",
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-overview.data.label':
    'Panoramica del modello',
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-overview.data.config.noteText':
    "Mostra un'introduzione più breve sui telefoni e uno più dettagliato sui computer.",
  'mobile-specific-messaging.workflow.edges.device-check-to-device-mobile.label': 'Mobile',
  'mobile-specific-messaging.workflow.edges.device-check-to-device-desktop.label': 'Desktop',
  'segmented-onboarding.name': 'Segmentato in viaggio di bordo',
  'segmented-onboarding.description':
    'Accogliere nuovi visitatori con una guida basata sul loro link di campagna, e ricordare che la guida è stata mostrata in modo da non essere ripetuta nelle visite successive.',
  'segmented-onboarding.workflow.name': 'Segmentato in viaggio di bordo',
  'segmented-onboarding.workflow.nodes.onboarding-entry.data.label': '1 · Riconoscere la visita',
  'segmented-onboarding.workflow.nodes.onboarding-guidance.data.label': '2 · Guida contestuale',
  'segmented-onboarding.workflow.nodes.onboarding-record.data.label': '3 · Consegna record',
  'segmented-onboarding.workflow.nodes.onboarding-load.data.label': 'Pagina caricata',
  'segmented-onboarding.workflow.nodes.onboarding-seen.data.label': 'Guida consegnata prima?',
  'segmented-onboarding.workflow.nodes.onboarding-return.data.label': 'Bentornato.',
  'segmented-onboarding.workflow.nodes.onboarding-return.data.config.value':
    'Bentornata, la tua collezione è pronta ad esplorare.',
  'segmented-onboarding.workflow.nodes.onboarding-entry-note.data.label':
    'Configurazione: Comprendere il viaggio',
  'segmented-onboarding.workflow.nodes.onboarding-entry-note.data.config.noteText':
    'Le caselle raggruppano il viaggio in fasi: riconoscere un visitatore, mostrare la guida e registrarlo. Queste note spiegano i passaggi e non eseguono alcuna azione. Per testare di nuovo come nuovo visitatore, cancellare i dati salvati per questo sito nelle impostazioni del browser.',
  'segmented-onboarding.workflow.nodes.onboarding-campaign.data.label': 'Campagna di bordo?',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-copy.data.label': 'Messaggio di bordo',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-copy.data.config.value':
    'Benvenuti a bordo. Inizia con la collezione e conoscere Atelier.',
  'segmented-onboarding.workflow.nodes.onboarding-default-copy.data.label': 'Messaggio di scoperta',
  'segmented-onboarding.workflow.nodes.onboarding-default-copy.data.config.value':
    'Benvenuto. Scopri i materiali naturali e i dettagli riflessivi.',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-delay.data.label':
    'Bloccare per 1,5 secondi',
  'segmented-onboarding.workflow.nodes.onboarding-default-delay.data.label':
    'Bloccare per 2 secondi',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-help.data.label':
    'Esplora il tuo a bordo',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-help.data.config.content':
    '<style>[data-visual-dxp-popover="onboarding-campaign-help"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="onboarding-campaign-help"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="onboarding-campaign-help"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">🌿</span> Inizia qui per esplorare la collezione.</p>',
  'segmented-onboarding.workflow.nodes.onboarding-default-help.data.label':
    'Inizia con la collezione',
  'segmented-onboarding.workflow.nodes.onboarding-default-help.data.config.content':
    '<style>[data-visual-dxp-popover="onboarding-default-help"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="onboarding-default-help"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="onboarding-default-help"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">🌿</span> Sfoglia tutti gli oggetti della collezione.</p>',
  'segmented-onboarding.workflow.nodes.onboarding-guidance-note.data.label':
    'Configurazione: Scegliere il contenuto della pagina',
  'segmented-onboarding.workflow.nodes.onboarding-guidance-note.data.config.noteText':
    "Scegli l'introduzione, il pulsante del negozio e la sezione di raccolta per il tuo sito web. Prova la pagina con e senza ?utm_campaign=a bordo alla fine del suo indirizzo per vedere entrambi i percorsi di benvenuto. Il pulsante e la sezione devono ancora essere sulla pagina quando ogni passo di attesa termina.",
  'segmented-onboarding.workflow.nodes.onboarding-event.data.label':
    'Guida di registrazione visualizzata',
  'segmented-onboarding.workflow.nodes.onboarding-cookie.data.label': 'Consegna di marca completa',
  'segmented-onboarding.workflow.nodes.onboarding-record-note.data.label':
    'Impostazione: Dove registrare la guida',
  'segmented-onboarding.workflow.nodes.onboarding-record-note.data.config.noteText':
    "Questo viaggio invia un messaggio per registrare che la guida è stata mostrata. L'indirizzo di servizio del campione non funziona. Prima di utilizzarlo, chiedere al team del sito di sostituirlo con un indirizzo di lavoro e verificare che il sito web può inviare messaggi lì.",
  'segmented-onboarding.workflow.nodes.onboarding-marker-note.data.label':
    'Configurazione: Ricordare la guida mostrata',
  'segmented-onboarding.workflow.nodes.onboarding-marker-note.data.config.noteText':
    'Il browser ricorda per 30 giorni che la guida è stata mostrata. Durante quel periodo, questo viaggio salta la guida e non invia nessun nuovo record. Altrimenti, sceglie un benvenuto in base al link della campagna e invia un messaggio che dice che la guida è apparso.',
  'segmented-onboarding.workflow.nodes.onboarding-completion-note.data.label':
    'Configurazione: Che mezzi finiti',
  'segmented-onboarding.workflow.nodes.onboarding-completion-note.data.config.noteText':
    'Finito significa che il testo della pagina è stato modificato, è apparso una guida, e il viaggio ha cercato di inviare un record. Non significa che il visitatore lo legga, ha cliccato, ha firmato, o ha comprato nulla. Il browser ricorda il completamento anche se il record non poteva essere inviato o salvato dal servizio di ricezione.',
  'segmented-onboarding.workflow.nodes.segmented-onboarding-overview.data.label':
    'Panoramica del modello',
  'segmented-onboarding.workflow.nodes.segmented-onboarding-overview.data.config.noteText':
    'Accogliere nuovi visitatori con una guida basata sul loro link di campagna, e ricordare che la guida è stata mostrata in modo da non essere ripetuta nelle visite successive.',
  'segmented-onboarding.workflow.edges.onboarding-seen-to-onboarding-return.label': 'Ritorno',
  'segmented-onboarding.workflow.edges.onboarding-seen-to-onboarding-campaign.label': 'Prima guida',
  'segmented-onboarding.workflow.edges.onboarding-campaign-to-onboarding-campaign-copy.label':
    'A bordo',
  'segmented-onboarding.workflow.edges.onboarding-campaign-to-onboarding-default-copy.label':
    'Altri visitatori',
  'satisfaction-survey.name': 'Indagine sulla soddisfazione',
  'satisfaction-survey.description':
    "Chiedi ai visitatori che non l'hanno ancora visto un breve sondaggio di soddisfazione in un popover, invia le risposte a un API, e rispondi con un ringraziamento o un messaggio di supporto a seconda del feedback.",
  'satisfaction-survey.workflow.name': 'Indagine sulla soddisfazione',
  'satisfaction-survey.workflow.nodes.survey-trigger.data.label': 'Pagina visitata',
  'satisfaction-survey.workflow.nodes.survey-seen-check.data.label': 'Indagine già vista?',
  'satisfaction-survey.workflow.nodes.survey-seen-cookie.data.label': "Ricordate l'indagine vista",
  'satisfaction-survey.workflow.edges.survey-seen-check-to-survey-delay.label': 'Non ancora visto',
  'satisfaction-survey.workflow.nodes.survey-delay.data.label': 'Dare ai visitatori un momento',
  'satisfaction-survey.workflow.nodes.survey-popover.data.label': 'Indagine sulla soddisfazione',
  'satisfaction-survey.workflow.nodes.survey-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Domanda rapida</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.2;letter-spacing:-0.5px;color:#353b32">Come va la tua visita?</h2>\n  <form style="margin:0">\n    <fieldset style="margin:0;padding:0;border:0;min-width:0">\n      <legend style="padding:0;margin:0 0 10px;font-size:13px;line-height:1.6;color:#626b59">Scegli una risposta.</legend>\n      <label style="display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:12px 14px;border:1px solid #dedfd4;border-radius:2px;background:#fff;font-size:13px;line-height:1.5;cursor:pointer"><input type="radio" name="satisfaction" value="positive" required style="margin:0;accent-color:#697856"><span><span aria-hidden="true">😊 </span>Bene — Ho trovato quello che mi serviva</span></label>\n      <label style="display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:12px 14px;border:1px solid #dedfd4;border-radius:2px;background:#fff;font-size:13px;line-height:1.5;cursor:pointer"><input type="radio" name="satisfaction" value="negative" required style="margin:0;accent-color:#697856"><span><span aria-hidden="true">🙁 </span>Non grande — qualcosa è andato storto</span></label>\n    </fieldset>\n    <label style="display:block;margin:16px 0 0;font-size:13px;line-height:1.6;color:#626b59">C\'è qualcosa da aggiungere? (opzionale)<textarea name="comment" rows="3" maxlength="500" placeholder="Please don’t include personal details." style="display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:10px 12px;border:1px solid #dedfd4;border-radius:2px;background:#fff;color:#353b32;font:13px/1.5 Arial,Helvetica,sans-serif;resize:vertical"></textarea></label>\n    <button type="submit" style="display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;box-sizing:border-box;min-height:44px;margin-top:20px;padding:13px 16px;border:0;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;text-align:left;text-decoration:none;cursor:pointer"><span>Invia feedback</span><span aria-hidden="true">→</span></button>\n  </form>\n</div>',
  'satisfaction-survey.workflow.nodes.survey-select.data.label': 'Seleziona la risposta',
  'satisfaction-survey.workflow.nodes.survey-check.data.label': 'Un feedback positivo?',
  'satisfaction-survey.workflow.nodes.survey-thanks.data.label': 'Grazie al visitatore',
  'satisfaction-survey.workflow.nodes.survey-thanks.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Feedback ricevuto</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.2;letter-spacing:-0.5px;color:#353b32">Grazie! Abbiamo ricevuto il tuo feedback</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Ci aiuta a rendere Atelier migliore per tutti.</p>\n</div>',
  'satisfaction-survey.workflow.nodes.survey-support.data.label': 'Supporto offerta',
  'satisfaction-survey.workflow.nodes.survey-support.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Siamo spiacenti</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:23px;font-weight:400;line-height:1.2;letter-spacing:-0.5px;color:#353b32">Facciamo sapere cosa è successo <a href="mailto:support@example.test" style="color:#697856">support@example.test</a></h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Dicci cosa è successo e ti aiuteremo a metterlo a posto.</p>\n  <a href="mailto:support@example.test" style="display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;box-sizing:border-box;min-height:44px;margin-top:20px;padding:13px 16px;border:0;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;text-align:left;text-decoration:none;cursor:pointer"><span>Supporto e-mail</span><span aria-hidden="true">↗</span></a>\n</div>',
  'satisfaction-survey.workflow.nodes.survey-send.data.label': 'Invia un feedback alla API',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-1.data.label':
    'Configurazione: Quando chiedere',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-1.data.config.noteText':
    "Appena prima che il sondaggio appare, 3 secondi dopo il caricamento della pagina, il browser ricorda per 365 giorni che è stato mostrato (cookie dxp_survey_seenSe i cookie sono bloccati, il viaggio si ferma lì e l'indagine non viene mostrata, quindi non può riapparire su ogni pagina. Il flusso di lavoro di prova mantiene i cookie in memoria e li cancella quando si riavvia il flusso di lavoro, quindi riavviare per rivedere l'indagine. dxp_survey_seen biscotto per rivederlo.",
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-2.data.label':
    "Setup: Domande sull'indagine",
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-2.data.config.noteText':
    'Il viaggio aspetta qui fino a quando il visitatore non invia il modulo; il browser non lo invia mai. Le risposte diventano i dati per i prossimi passi: la soddisfazione è "positiva" o "negativa", e il commento è il testo opzionale. Mantenere quei nomi e valori, o aggiornare la condizione e la richiesta di abbinare.',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-3.data.label':
    'Impostazione: Dove viene inviato il feedback',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-3.data.config.noteText':
    'La richiesta invia {"satisfaction": ..., "commento": ...} come JSON. L\'indirizzo del servizio campione non funziona. Sostituiscilo con un indirizzo che si possiede che accetta le richieste POST dal tuo sito web (CORS).',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-4.data.label':
    'Configurazione: Rispondere al feedback',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-4.data.config.noteText':
    "Selezionare la risposta raccoglie soddisfazione dai dati dell'indagine; una risposta mancante diventa testo vuoto. La condizione controlla se è uguale positivo: grazie al visitatore, e qualsiasi altra cosa mostra il messaggio di supporto. Sostituisci support@example.test con il tuo indirizzo di supporto in quel popover.",
  'satisfaction-survey.workflow.nodes.satisfaction-survey-overview.data.label':
    'Panoramica del modello',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-overview.data.config.noteText':
    "Chiedi ai visitatori che non l'hanno ancora visto un breve sondaggio di soddisfazione in un popover, invia le risposte a un API, e rispondi con un ringraziamento o un messaggio di supporto a seconda del feedback.",
  'satisfaction-survey.workflow.edges.survey-popover-to-survey-select.label': 'Risposte',
  'satisfaction-survey.workflow.edges.survey-popover-to-survey-send.label': 'Risposte',
  'satisfaction-survey.workflow.edges.survey-check-to-survey-thanks.label': 'Positivo',
  'satisfaction-survey.workflow.edges.survey-check-to-survey-support.label': 'Negativo',
} satisfies PresetMessages;
