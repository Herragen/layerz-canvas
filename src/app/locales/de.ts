import type { BuilderMessages } from '../../lib/i18n';
import { tutorialGerman } from '../../tutorial/de';

export const germanMessages = {
  ...tutorialGerman,
  'analytics.payload': 'Nutzlast (JSON)',
  'analytics.payloadHint':
    'Optionale Parameter des JSON-Ereignisses; keine personenbezogenen Daten enthalten.',
  'analytics.invalidPayload': 'Geben Sie ein gültiges JSON-Objekt für die Ereignisnutzlast ein.',
  'analytics.invalidPayloadKey':
    'Payload-Parameternamen müssen mit einem Buchstaben beginnen, bis zu 40 Buchstaben, Zahlen oder Unterstriche verwenden und dürfen reservierte Analysefelder nicht überschreiben.',
  'analytics.setupSuggestion':
    'Richten Sie eine Analyseintegration ein, um zu verstehen, wie Besucher durch Ihre Workflows vorankommen, Experimente vergleichen und Meilensteine verfolgen. Wählen Sie Google Analytics oben, um die Integration zu konfigurieren und das Setup-Handbuch anzuzeigen.',
  'analytics.guide.title': 'Führung',
  'analytics.guide.intro':
    'Verbinden Sie Visual DXP mit Google Analytics 4 (GA4), und verwandeln Sie Workflow-Ereignisse in nützliche Berichte.',
  'analytics.guide.conceptsTitle': '1. Verstehen, was gemessen wird',
  'analytics.guide.concepts':
    'Visual DXP führt Ihren Workflow aus und sendet Ereignisse aus. Der Google-Tag der Website oder Google Tag Manager (GTM) liefert sie an GA4. Ein Ereignis zeichnet etwas auf, das passiert ist; Parameter beschreiben es. Eine benutzerdefinierte Dimension stellt einen Textparameter in Berichten zur Verfügung. Das Senden eines Ereignisses und das Konfigurieren eines Berichts sind separate Schritte.',
  'analytics.guide.identifiers':
    'Die G- Messung ID identifiziert einen GA4-Webstream. Workflow ID identifiziert Ihre Reise; Reporting-Version unterscheidet Revisionen. Experiment ID identifiziert eine A/B-Zuweisung und ist getrennt von der Messung ID. Setzen Sie stabile IDs vor der Veröffentlichung. Wenn es deaktiviert wird, verwendet Workflow ID den Workflownamen, Reporting-Version verwendet 1 und Experiment ID verwendet den Knoten ID.',
  'analytics.guide.setupTitle': '2. Verbinden Sie die Website und wählen Sie eine Liefermethode',
  'analytics.guide.prerequisites':
    'Verwenden Sie eine GA4-Eigenschaft mit einem Webdatenstrom und einem funktionierenden Google-Tag auf der Zielwebsite. Sie benötigen Zugriff auf die Website oder ihren GTM-Container und GA4-Editorzugriff, um benutzerdefinierte Definitionen zu konfigurieren. Visual DXP installiert kein Tag oder erstellt keine GA4-Eigenschaft.',
  'analytics.guide.configure':
    'Wählen Sie Google Analytics oben, legen Sie Workflow ID und Reporting-Version fest und wählen Sie Google Tag oder Google Tag Manager. Verwenden Sie eine Route für diese Ereignisse, um doppelte Sammlung zu vermeiden. Kein Tracking deaktiviert die gemeinsame Integration.',
  'analytics.guide.milestones':
    'Ereignisknoten nach Aktionen oder Bedingungen verfolgen, die aussagekräftige Meilensteine bestätigen. Wählen Sie einen statischen Namen wie offer_accepted: 1–40 ASCII-Buchstaben, -Zahlen oder -Unterstriche, beginnend mit einem Buchstaben. Namen sind fallsensibel; reservierte Namen und Präfixe wie dxp_ werden abgelehnt. Experimentalzuordnungen werden automatisch verfolgt.',
  'analytics.guide.deploy':
    'Exportieren Sie den Workflow und laden Sie das Skript auf die konfigurierte Ziel-Website. Das Skript muss mit dem Ziel URL übereinstimmen. Testen Sie einen echten Trigger auf dieser Seite; die Editor-Vorschau simuliert nur Analysen.',
  'analytics.guide.tagSetup':
    'Wählen Sie Google-Tag, wenn die Seite window.gtag. Visual DXP aufruft, das bestehende Ereignis API aufruft. Lassen Sie die optionale Messung ID leer, um bestehende Ziele zu verwenden, oder geben Sie den beabsichtigten G-Strom ID ein, um send_to festzulegen. Dieses Feld leitet Ereignisse weiter; es installiert oder initialisiert Google Analytics nicht. Laden Sie das vorhandene Tag, bevor der Workflow ausgelöst werden kann.',
  'analytics.guide.gtmVariables':
    'Erstellen Sie in GTM Datenschichtvariablen für die Parameter, die Sie weiterleiten möchten, unter Verwendung deren genauer Namen, z. B. benennen Sie eine Variable DLV - workflow_id und setzen Sie den Namen der Datenschichtvariablen auf workflow_id.',
  'analytics.guide.gtmTrigger':
    'Erstellen Sie einen separaten Custom Event Trigger für jeden der drei dxp_workflow_* Ereignisnamen und jeder Meilensteinname. Verwenden Sie den genauen Namen, einschließlich Großbuchstabierung. dxp_workflow_started.',
  'analytics.guide.gtmTag':
    'Erstellen Sie für jedes Ereignis ein Google Analytics: GA4 Event-Tag, wählen Sie die beabsichtigte Messung ID aus und verwenden Sie den genauen Ereignisnamen. Weisen Sie die Ereignisparameter Ihren Datenschichtvariablen zu, fügen Sie dann den passenden Custom Event-Trigger an. Ein dataLayer-Push allein sendet nichts an GA4.',
  'analytics.guide.gtmOptional':
    'Nur die Parameter abbilden, die zu diesem Ereignis gehören. Für reine Experimentalfelder auf dxp_workflow_step verwenden Sie einen separaten Tag/Trigger, der auf step_type = experiment beschränkt ist, und schließen diese Schritte vom allgemeinen Step-Tag aus. Dadurch werden doppelte Ereignisse und veraltete optionale Werte vermieden, die in der Datenschicht beibehalten werden.',
  'analytics.guide.gtmPublish':
    'Verwenden Sie GTM Preview / Tag Assistant, um das Ereignis und das Abfeuern von Tags zu überprüfen, dann die Containeränderungen einzureichen und zu veröffentlichen. Konfigurieren Sie das GA4-Ziel in GTM; Visual DXPs optionale Messung ID wird nur von der Google-Tag-Lieferung verwendet.',
  'analytics.guide.gtmExample':
    'Beispiel für den exakten Ereignisnamen für einen benutzerdefinierten Ereignis-Trigger: Erstellen Sie passende Trigger für die anderen Lebenszyklus- und Meilenstein-Ereignisse.',
  'analytics.guide.eventsTitle': '3. Kennen Sie die Ereignisse und ihre Parameter',
  'analytics.guide.eventsCaption': 'Ereignisse, die von der gemeinsamen Integration ausgehen',
  'analytics.guide.event': 'Veranstaltung',
  'analytics.guide.meaning': 'Zeitpunkt und Bedeutung',
  'analytics.guide.started': 'Einmal für jeden Triggeraufruf, bevor er seinen Pfad ausführt.',
  'analytics.guide.step':
    'Einschließlich step_id, step_type und step_index. Bedingungen und Experimente fügen Verzweigung hinzu; Experimente fügen auch experiment_id und variant_id (a oder b) hinzu.',
  'analytics.guide.completed':
    'Nach dem Lauf ohne Ausführungsfehler oder Stornierung. Adds step_countDas bedeutet, dass der Workflow erfolgreich lief, nicht dass ein Besucher konvertiert hat. HTTP Anforderungen unterdrücken den Abschluss, auch wenn ein Fehlerpfad fortgesetzt wird.',
  'analytics.guide.custom':
    'Beispielname aus einem Ereignisknoten Track. Wird jedes Mal, wenn dieser Knoten ausgeführt wird, mit step_id und step_type ausgelöst. Definieren Sie Ihre eigenen Meilensteinnamen; nur eingehende Werte, die explizit in Payload abgebildet sind, sind enthalten.',
  'analytics.guide.commonParameters':
    'Jedes obige Ereignis beinhaltet workflow_id, workflow_version, trigger_id und run_id. Der Ablauf ID verbindet Ereignisse von einem Triggeraufruf, einschließlich überlappender Durchläufe. Knoten-IDs sind stabile Schrittkennungen, nicht ihre bearbeitbaren Anzeigeetiketten. Suchen Sie die ausgegebenen IDs in Vorschauprotokollen oder DebugView.',
  'analytics.guide.repetition':
    'Trigger, Notizen und Frames senden keine Schrittereignisse aus. Schleifenkörper und Meilensteinknoten melden jede Ausführung; der Schleifenschritt wird nach seinen Body-Iterationen gemeldet. Ein Track-Ereignisknoten sendet sowohl sein benutzerdefiniertes Ereignis als auch das normale Workflow-Schrittereignis aus.',
  'analytics.guide.verifyTitle': '4. Überprüfung der Sammlung vor Bauberichten',
  'analytics.guide.preview':
    'Führen Sie die Editorvorschau aus und überprüfen Sie die simulierten Ereignisnamen und -parameter im Ausführungsprotokoll. Vorschau sendet keine Live-Analyseereignisse.',
  'analytics.guide.liveTest':
    'Testen Sie das exportierte Skript auf der Zielwebsite mit dem GTM Preview / Tag Assistant oder GA4 Debug-Modus, der über Ihr vorhandenes Tag aktiviert ist. Visual DXP aktiviert debug_mode nicht automatisch. Öffnen Sie GA4 Admin → DebugView und wählen Sie Ihr Testgerät aus.',
  'analytics.guide.inspect':
    'Zünden Sie den Auslöser, folgen Sie dem beabsichtigten Pfad und prüfen Sie die Ereignisreihenfolge, den Workflow ID, die Schritt-IDs und die zugewiesene Variante. Überprüfen Sie die benutzerdefinierten Meilensteine separat. "Queued" in einem Visual DXP-Protokoll bedeutet, dass der Browser API das Ereignis akzeptiert hat, nicht dass GA4 es erhalten hat.',
  'analytics.guide.troubleshoot':
    'Wenn Ereignisse fehlen, überprüfen Sie das Ziel URL, die ausgewählte Bereitstellungsmethode, die Verfügbarkeit von Tags, das Ziel ID, veröffentlichte GTM-Trigger und Parameterzuordnungen. Einwilligungseinstellungen, Blocker und Netzwerkfehler können die Erfassung verhindern. Fehlende Analysen stoppen niemals Workflow-Aktionen; Deaktivieren Sie nicht die Zustimmungskontrollen der Website zum Testen.',
  'analytics.guide.dimensionsTitle': '5. Parameter in GA4-Berichten verfügbar machen',
  'analytics.guide.dimensionsSetup':
    'In GA4 Admin → Benutzerdefinierte Definitionen → Erstellen Sie benutzerdefinierte Dimension, geben Sie der Dimension einen lesbaren Namen, wählen Sie Ereignisumfang und geben Sie den genauen Ereignisparameternamen ein. Beginnen Sie mit den Feldern, die für Ihren Bericht benötigt werden; Erstellen einer Dimension führt nicht dazu, dass Visual DXP neue Daten sendet.',
  'analytics.guide.workflowDimensions':
    'Filtern Sie die Ergebnisse zu einem Workflow und einer Revision des Berichts.',
  'analytics.guide.stepDimensions':
    'Identifizieren Sie die Aktion, ihren Knotentyp und den Auslöser, der den Lauf gestartet hat.',
  'analytics.guide.experimentDimensions':
    'Vergleichen Sie Experimentalzuweisungen und ausgewählte Pfade, diese Felder sind nur auf den jeweiligen Workflow-Schrittereignissen vorhanden.',
  'analytics.guide.numericParameters':
    'Reihenfolge und Anzahl erfolgreicher Schritte. Verwende für aggregierte Berichte benutzerdefinierte Messwerte auf Ereignisebene.',
  'analytics.guide.runParameter':
    'Einmalig pro Invokation. Vermeiden Sie es, es als eine benutzerdefinierte Dimension wegen seiner hohen Kardinalität zu registrieren; Behalten Sie es für die Rohereignisanalyse.',
  'analytics.guide.dimensionValues':
    'Registrieren Sie Parameternamen, nicht alle möglichen Werte: IDs und a/b werden automatisch angezeigt. Ermöglichen Sie 24-48 Stunden, bis neu konfigurierte benutzerdefinierte Dimensionen in der Berichterstattung verfügbar sind. Verwenden Sie DebugView für sofortige Erfassungsprüfungen.',
  'analytics.guide.reportingTitle': '6. Baue einen Trichter und vergleiche Experimente',
  'analytics.guide.funnel':
    'In GA4 Explore → Funnel Exploration definieren Sie Schritte nach Ereignisnamen. Filtern nach workflow_id und workflow_version. Verwenden Sie benutzerdefinierte Meilensteinnamen oder dxp_workflow_step mit einer step_id-Bedingung. Im folgenden Beispiel müssen Sie beide Meilensteinknoten zu den entsprechenden Pfaden hinzufügen.',
  'analytics.guide.funnelRules':
    'Verwenden Sie einen geschlossenen Trichter, wenn Benutzer mit dem ersten Schritt beginnen müssen; Verwenden Sie einen offenen Trichter, wenn der Eintrag in späteren Schritten sinnvoll ist; Bevorzugen Sie indirekt gefolgte Schritte, wenn andere Workflow-Ereignisse dazwischen auftreten; Legen Sie ein geeignetes Zeitfenster fest. GA4-Trichter zählen Benutzer, nicht genaue Laufzeitausführungen; Verwenden Sie Rohexporte, die nach run_id gruppiert sind, für die Analyse pro Lauf.',
  'analytics.guide.experiments':
    'Ein Experiment-Schritt sendet experiment_id und variant_id automatisch. Erstellen Sie Vergleichssegmente von seinem Zuweisungsereignis, vergleichen Sie dann nachgelagerte Meilensteine für A und B. Benutzerdefinierte Meilenstein-Ereignisse erben variant_id nicht; gehen Sie nicht davon aus, dass eine einfache Variantenaufteilung für diese Ereignisse funktioniert. Halten Sie das Experiment ID während eines Tests stabil; Ändern startet neue Browserzuweisungen.',
  'analytics.guide.scope':
    'Visual DXP führt das Experiment aus und GA4 meldet die Beobachtungen. Dadurch wird kein natives GA-Experiment erstellt oder automatisch die statistische Signifikanz ermittelt. Googles Experiment-Integrationshandbuch behandelt „In-House- und benutzerdefinierte Experimente. Ein Meilenstein sollte ein echtes Ergebnis bestätigen; Workflow-Abschluss allein ist keine Konvertierung.',
  'analytics.guide.privacyTitle': '7. Daten und Privatsphäre',
  'analytics.guide.privacy':
    'Visual DXP sendet eingebaute Metadaten und benutzerdefinierte Werte, die explizit in Payload abgebildet sind. Niemals persönliche Informationen oder Geheimnisse abbilden. Es verwendet die Analyse- und Zustimmungskonfiguration der Website wieder. Verwenden Sie deskriptive Berichts-IDs und Meilensteinnamen, ohne persönliche Informationen.',
  'analytics.guide.tagLink': 'Google Guide: GA4-Ereignisse senden',
  'analytics.guide.gtmLink': 'Google Guide: Konfigurieren von GA4 Event Tags',
  'analytics.guide.dimensionsLink': 'Google Guide: Event-scoped benutzerdefinierte Dimensionen',
  'analytics.guide.debugLink': 'Google Guide: DebugView',
  'analytics.guide.funnelLink': 'Google Guide: Trichter-Exploration',
  'analytics.guide.experimentLink': 'Google Guide: Experimentelle Integrationen',
  'analytics.gtmHint':
    'Schieben Sie Workflow, Meilensteine und Experimente auf die vorhandene dataLayer. Konfigurieren Sie GTM benutzerdefinierte Ereignisauslöser, Datenschichtvariablen und GA4-Ereignis-Tags für jeden Ereignisnamen, den Sie sammeln möchten.',
  'nodes.track-event.label': 'Ereignis erfassen',
  'nodes.track-event.description':
    'Sendet ein benutzerdefiniertes Ereignis durch die Analyseintegration des Workflows und markiert damit einen Meilenstein auf einem ausgewählten Pfad.',
  'analytics.chooseEventName': 'Wählen Sie einen Ereignisnamen',
  'analytics.eventName': 'Name des Ereignisses',
  'analytics.eventNameHint':
    'Verwenden Sie 1–40 Buchstaben, Zahlen oder Unterstriche, beginnend mit einem Buchstaben, z. B. offer_accepted. Namen sind fallsensibel.',
  'analytics.invalidEventName':
    'Verwenden Sie einen Ereignisnamen von 1 bis 40 Buchstaben, Zahlen oder Unterstrichen, beginnend mit einem Buchstaben.',
  'analytics.reservedEventName':
    'Wählen Sie einen benutzerdefinierten Ereignisnamen, der nicht von Google Analytics oder Visual DXP reserviert ist.',
  'analytics.invalidIdentity': 'Workflow ID und Berichtsversion müssen 1–100 Zeichen enthalten.',
  'analytics.outputHint':
    'Fahren Sie mit dem nächsten Schritt fort, auch wenn Analytics nicht verfügbar ist.',
  'analytics.milestoneHint':
    'Dieser Knoten erfordert eine Analyseintegration zum Senden von Ereignissen. Konfigurieren Sie eine Integration in den Analytics-Tab.',
  'analytics.customDisabledHint':
    'Aktivieren Sie Google Analytics im Analytics-Tab, um benutzerdefinierte Ereignisse zu senden.',
  'analytics.workflowId': 'Workflow-ID',
  'analytics.workflowIdHint':
    'Stabiles Reporting ID wird als workflow_id gesendet. Wenn nicht konfiguriert, wird der Workflowname verwendet. Behalten Sie diesen ID unverändert, wenn Sie den Workflow umbenennen.',
  'analytics.workflowVersion': 'Berichterstattungsversion',
  'analytics.workflowVersionHint':
    'Versendet als workflow_version. Ändern Sie es, wenn Sie Ihren Funnel überarbeiten, damit die Ergebnisse nach Version verglichen werden können.',
  'analytics.lifecycleHint':
    'Sendet automatisch dxp_workflow_started, wenn ein Trigger feuert, dxp_workflow_step nach jeder erfolgreichen Aktion oder Bedingung und dxp_workflow_completed, wenn der Lauf ohne Ausführungsfehler oder Stornierung endet.',
  'analytics.funnelGuide': 'Einrichten von Workflow Funnel Reporting',
  'analytics.funnelGuideBody':
    'Registrieren Sie ereignisskalierte benutzerdefinierte Dimensionen für workflow_id, workflow_version, step_id, step_type, trigger_id und verzweigen Sie nach Bedarf. In GA4 Explorations erstellen Sie einen Funnel von dxp_workflow_started bis dxp_workflow_step, der von step_id gefiltert wird, oder verwenden Sie Ihre benutzerdefinierten Meilensteinereignisse in dxp_workflow_completed. In GTM leiten Sie alle drei Lifecycle-Ereignisse und Ihre benutzerdefinierten Ereignisnamen mit benutzerdefinierten Ereignisauslösern, Datenschichtvariablen und GA4-Ereignistags weiter. Überprüfen Sie mit DebugView.',
  'analytics.runIdHint':
    'run_id gruppiert Ereignisse aus einem Triggeraufruf, einschließlich überlappender Läufe. Vermeiden Sie es, sie als benutzerdefinierte Dimension zu registrieren, da jeder Läuf einen eindeutigen Wert hat. GA4-Trichter zählen Benutzer; verwenden Sie Rohereignisexporte für eine genaue Analyse pro Lauf.',
  'builder.analytics': 'Analytik',
  'analytics.description':
    'Konfigurieren Sie den Workflowfortschritt, Experimentalzuweisungen und benutzerdefinierte Meilensteinereignisse hier.',
  'analytics.openSettings': 'Analytics-Einstellungen öffnen',
  'activity.analyticsUpdated': 'Aktualisierte Analytics-Einstellungen',
  'errors.ai.semantic_review_failed':
    'Der Workflow stimmt nach der Überprüfung immer noch nicht mit der Anforderung überein. Es wurden keine Workflowänderungen vorgenommen. Versuchen Sie, das beabsichtigte Verhalten zu klären.',
  'errors.ai.invalid_workflow_edit':
    'Die KI schlug eine ungültige Workflow-Bearbeitung vor. Es wurden keine Workflow-Änderungen vorgenommen. Versuchen Sie eine spezifischere Anforderung.',
  'errors.ai.repeated_tool_loop':
    'Die KI wiederholte eine Bearbeitung, ohne Fortschritte zu machen. Es wurden keine Workflow-Änderungen vorgenommen. Versuchen Sie eine spezifischere Anforderung.',
  'nodes.experiment.label': 'Versuch',
  'nodes.experiment.description':
    'Teilt Besucher zwischen den Varianten A und B auf. Testen Sie damit zwei Erlebnisse mit einem konfigurierbaren Traffic-Split und konsistenten Browserzuweisungen.',
  'experiment.sharedAnalyticsHint':
    'Dieses Experiment wird automatisch von der im Analytics-Tab konfigurierten Analyseplattform verfolgt. Das Tracking ist deaktiviert, wenn keine Plattform aktiviert ist.',
  'experiment.analytics': 'Analytik',
  'experiment.none': 'Kein Tracking',
  'experiment.premium': 'Premium',
  'experiment.id': 'Versuch ID',
  'experiment.delivery': 'Ereignislieferung',
  'experiment.gtag': 'Google Tag',
  'experiment.gtm': 'Google Tag Manager',
  'experiment.gtagHint':
    'Ruft die bestehende window.gtag. der Website auf Lassen Sie die Messung ID leer, um ihre bestehenden Ziele zu verwenden.',
  'experiment.measurementId': 'GA4-Messung ID (optional)',
  'experiment.measurementIdHint':
    'Wenn die Website mehrere Ziele hat, geben Sie eine ID ein, um einen bestimmten GA4-Stream anzuvisieren.',
  'experiment.privacyHint':
    'Verwendet nur die gewählte Liefermethode. Visual DXP installiert kein anderes Tag oder ändert die Zustimmung der Website. Queued Events werden nicht bestätigt; blockierte oder fehlende Analysen werden den Workflow nicht stoppen. Editor-Vorschau simuliert Ereignisse im Ausführungsprotokoll.',
  'experiment.invalidPlatform': 'Wählen Sie eine unterstützte Analyseplattform.',
  'experiment.requiredId': 'Geben Sie ein Experiment ID für Analytik ein.',
  'experiment.requiredSelector': 'Wählen Sie ein CTA-Element für Analytics.',
  'experiment.invalidInteraction': 'Wählen Sie klicken oder ändern für die CTA-Interaktion.',
  'experiment.invalidDelivery': 'Wählen Sie Google Tag oder Google Tag Manager Lieferung.',
  'experiment.invalidMeasurementId':
    'Geben Sie eine gültige GA4-Messung ID ein, z. B. G-XXXXXXXXXXXXXX, oder lassen Sie sie leer.',
  'experiment.trafficA': 'Verkehr nach A (%)',
  'experiment.splitHint':
    'B erhält den restlichen Traffic. Änderungen gelten für neue Zuordnungen; bestehende Besucher behalten ihre Variante bei.',
  'experiment.key': 'Versuch ID',
  'experiment.keyHint': 'Ändern Sie das Experiment ID Um ein neues Experiment zu starten. ID',
  'experiment.assignmentHint':
    'Zuweisungen werden in diesem Browser auf dieser Website gespeichert. Wenn der Speicher nicht verfügbar ist, einschließlich Sandbox-Vorschauen, dauern sie nur bis zum Neustart des Workflows. Verbinden Sie A und B mit den Erfahrungen, die Sie vergleichen möchten. Conversion-Tracking wird nicht automatisch gesammelt.',
  'experiment.variantA': 'Variante A',
  'experiment.variantB': 'Variante B',
  'experiment.outputA': 'Lauft für A.',
  'experiment.outputB': 'Läuft für B.',
  'experiment.invalidOutput': 'Verbinden Sie Experimente mit den A- oder B-Ausgängen.',
  'experiment.summary': ({ a, b }: { a: number; b: number }) => `A ${a}% · B ${b}%`,
  'nodes.transform.label': 'Datentransformation',
  'nodes.transform.description':
    'Aus eingehenden Daten wählt man ein Feld aus und transformiert dessen Wert. Das Ergebnis wird an nachgelagerte Schritte übergeben.',
  'transform.dataPath': 'Datenpfad',
  'transform.pathHint':
    'Verwenden Sie Eigenschaften und Array-Indizes, z. B. user.items[0].name. Ohne Transformationen geht der extrahierte Wert unverändert durch.',
  'transform.wholeValue': 'Gesamtwert',
  'transform.transformations': 'Transformationen',
  'transform.orderHint':
    'Läuft von oben nach unten. Textoperationen erfordern Text. Setzen Sie zuerst ein Fallback, wenn ein Feld fehlt oder null ist.',
  'transform.capitalize': 'Kapitalisierung',
  'transform.lowercase': 'Kleinbuchstaben',
  'transform.uppercase': 'Oberkörper',
  'transform.title-case': 'Titelfall',
  'transform.trim': 'Trim Whitespace',
  'transform.prefix': 'Präfix hinzufügen',
  'transform.suffix': 'Addieren von Suffix',
  'transform.replace': 'Finden und Ersetzen',
  'transform.fallback': 'Fallback für fehlende oder null',
  'transform.textToAdd': 'Text zum Hinzufügen',
  'transform.find': 'Finde',
  'transform.replacement': 'Ersetzen mit',
  'transform.replaceHint':
    'Ersetzt alle exakten Übereinstimmungen. Text ist wörtlich; reguläre Ausdrücke werden nicht verwendet.',
  'transform.fallbackType': 'Rückfallart',
  'transform.fallbackValue': 'Fallback-Wert',
  'transform.text': 'Text',
  'transform.json': 'JSON-Wert',
  'transform.invalidFallback':
    'Enter gültig JSON, z. B. null, false, 0, "text", ein Objekt oder ein Array. JSON gültig ist.',
  'transform.add': 'Add-Transformation',
  'transform.outputHint':
    'Übergibt den ausgewählten und transformierten Wert an den nächsten Knoten',
  'transform.summary': ({ path, count }: { path: string; count: number }) =>
    `${path} · ${count} ${count === 1 ? 'Umwandlung' : 'Transformationen'}`,
  'transform.operation': ({ number }: { number: number }) => `Transformation ${number}`,
  'transform.moveUp': ({ number }: { number: number }) =>
    `Verschieben Sie die Transformation ${number} nach oben`,
  'transform.moveDown': ({ number }: { number: number }) =>
    `Verschieben Sie die Transformation ${number} nach unten`,
  'transform.remove': ({ number }: { number: number }) =>
    `Entfernen Sie die Transformation ${number}`,
  'common.enterFullscreen': 'Vollbild betreten',
  'common.exitFullscreen': 'Vollbildausstieg',
  'nodeInspector.requestTemplates':
    'Verwenden Sie eingehende Daten in URL, Header oder Body mit {{name}} oder {{user.name}}. Array-Indizes wie {{items[0].id}} funktionieren ebenfalls. Fehlende Variablen stoppen die Anforderung.',
  'errors.data.emptyRequestTemplatePath':
    'Geben Sie einen Datenpfad innerhalb von Request Template Braces ein.',
  'errors.data.unclosedRequestTemplate':
    'Schließen Sie Anforderungsvorlagenvariablen mit zwei Schließschienen.',
  'errors.data.unresolvedRequestTemplatePath': ({ path }: { path: string }) =>
    `Request Template Datenpfad "${path}" konnte nicht aufgelöst werden.`,
  'errors.data.emptyVariable':
    'Geben Sie einen Variablennamen in {{ }} ein; verwenden Sie {{$}} für den gesamten eingehenden Wert.',
  'errors.data.unclosedVariable':
    'Schließen Sie jede Variable mit passenden Zahnspangen, zum Beispiel {{name}}.',
  'errors.data.missingTargetVariable': ({ name }: { name: string }) =>
    `Die Variable „${name} fehlt im Element-Selektor oder Attributnamen.`,
  'aiSettings.assistantCredentials': 'Hilfszulassungen',
  'aiSettings.aiSettings': 'KI-Einstellungen',
  'aiSettings.yourAiConnection': 'IHRE KI-VERBINDUNG',
  'aiSettings.aiSettings2': 'AI-Einstellungen',
  'aiSettings.lockedUnlockToUseAi': 'Locked — Entsperren für die Nutzung von AI',
  'aiSettings.unavailableRestoreOrRemoveBrowserSettings':
    'Nicht verfügbar — Browsereinstellungen wiederherstellen oder entfernen',
  'aiSettings.noSavedConfiguration': 'Keine gesicherte Konfiguration',
  'aiSettings.noActiveProvider': 'Kein aktiver Anbieter',
  'canvasChat.checkAiConfiguration':
    'Überprüfen Sie die Serverkonfiguration oder speichern Sie einen Provider in den AI-Einstellungen.',
  'aiSettings.browserSettingsReady': 'Browser-Einstellungen bereit',
  'aiSettings.aiProviders': 'KI-Anbieter',
  'aiSettings.active': 'Aktiv',
  'aiSettings.invalidEndpoint': 'Ungültiger Endpunkt',
  'aiSettings.settingsUnavailable': 'Einstellungen nicht verfügbar.',
  'aiSettings.browserCredentialsRequireAnHttpsAiServer':
    'Browser-Anmeldeinformationen erfordern einen HTTPS AI-Server.',
  'aiSettings.labelBrowserSettingsAreLockedUnlockBeforeUsingOrActivatingThem': ({
    label,
  }: {
    label: string;
  }) =>
    `${label}-Browsereinstellungen sind gesperrt. Entsperren, bevor Sie sie verwenden oder aktivieren.`,
  'aiSettings.labelSavedConfigurationIsReadySavedModelModel': ({
    label,
    model,
  }: {
    label: string;
    model: string;
  }) => `${label} Die gespeicherte Konfiguration ist fertig. ${model}.`,
  'aiSettings.configureLabelBelowThenSaveAndActivateIt': ({ label }: { label: string }) =>
    `Konfigurieren Sie ${label} unten, speichern und aktivieren Sie es dann.`,
  'aiSettings.selfHostedSetupInformation': 'Selbstgehostete Setup-Informationen',
  'aiSettings.enterTheApiBaseUrlOfYourSelfHostedOpenaiCompatibleModel':
    'Verbinden Sie sich mit einem OpenAI-kompatiblen Modellserver mit einer beliebigen HTTP(S) API-Basis URL. Anfragen kommen vom Backend, daher muss der Server von dort aus erreichbar sein; localhost bezieht sich auf die Backend-Maschine. Das Modell muss Toolaufrufe für die Workflow-Bearbeitung unterstützen.',
  'aiSettings.unlockedUseActivateSavedConfigurationToSelectThisProvider':
    'Entsperrt. Verwenden Sie die gespeicherte Konfiguration Aktivieren, um diesen Anbieter auszuwählen.',
  'aiSettings.labelSavedAndActivated': ({ label }: { label: string }) =>
    `${label} gespeichert und aktiviert.`,
  'aiSettings.selfHostedApiBaseUrl': 'Selbstgehostete API-Basis URL',
  'aiSettings.enterAKeyToReplaceSettingsUseActivateForSavedSettings':
    'Geben Sie einen Schlüssel ein, um Einstellungen zu ersetzen; Verwenden Sie Aktivieren für gespeicherte Einstellungen',
  'aiSettings.hideApiKey': 'API Schlüssel ausblenden',
  'aiSettings.showApiKey': 'API-Schlüssel anzeigen',
  'aiSettings.enterAnAvailableModelId': 'Geben Sie ein verfügbares Modell ID ein',
  'aiSettings.passphraseToUnlock': 'Passphrase zum Entsperren',
  'aiSettings.encryptionPassphraseAtLeast12Characters':
    'Verschlüsselungspassphrase (mindestens 12 Zeichen)',
  'aiSettings.unlockBrowserSettings': 'Browsereinstellungen entsperren',
  'aiSettings.saveAndActivate': 'Speichern und Aktivieren',
  'aiSettings.labelActivatedUsingSavedSettings': ({ label }: { label: string }) =>
    `${label} aktiviert mit gespeicherten Einstellungen.`,
  'aiSettings.activateSavedConfiguration': 'Sichere Konfiguration aktivieren',
  'aiSettings.lock': 'Verriegelung',
  'aiSettings.labelConfigurationRemovedConfigureItAgainBelowWhenYouReReady': ({
    label,
  }: {
    label: string;
  }) =>
    `${label}-Konfiguration entfernt. Konfigurieren Sie sie unten erneut, wenn Sie bereit sind.`,
  'aiSettings.removeBrowserSettings': 'Browsereinstellungen entfernen',
  'aiSettings.yourBrowserNormallyKeepsOtherWebsitesFromAccessingYourSavedApiKey':
    'Ihr Browser hält normalerweise andere Websites vom Zugriff auf Ihre gespeicherten API Während der Schlüssel entsperrt ist, könnte schädlicher Code in dieser App oder Browsererweiterungen mit speziellen Berechtigungen immer noch darauf zugreifen. Wählen Sie eine starke Passphrase, die Sie anderswo nicht verwenden, und bewahren Sie sie auf - wir können sie nicht wiederherstellen, wenn Sie sie vergessen.',
  'aiSettings.confirmNewServerOrigin': 'Bestätigen Sie den neuen Server-Ursprung',
  'activityPanel.today': 'Heute',
  'activityPanel.yesterday': 'Gestern',
  'activityPanel.unknownDate': 'Unbekanntes Datum',
  'activityPanel.recentActivity': 'Jüngste Tätigkeit',
  'activityPanel.seeWhoChangedThisWorkflowAndWhen':
    'Sehen Sie, wer diesen Workflow geändert hat und wann.',
  'activityPanel.unknownTime': 'Unbekannte Zeit',
  'activityPanel.youReAllCaughtUp': 'Ihr seid alle gefangen',
  'activityPanel.noActivityYet': 'Noch keine Aktivität',
  'activityPanel.changesToThisWorkflowWillAppearHere':
    'Änderungen an diesem Workflow werden hier angezeigt.',
  'canvasChat.addAWelcomePopoverAfterA2SecondDelay':
    'Hinzufügen eines Willkommens-Popovers nach einer Verzögerung von 2 Sekunden',
  'canvasChat.explainThisWorkflow': 'Erklären Sie, was dieser Workflow tut',
  'canvasChat.changeTheSelectedStep': 'Ändern Sie die ausgewählten Knoten für',
  'canvasChat.explanationInterrupted':
    'Die Erklärung wurde gestoppt. Workflow-Änderungen wurden angewendet. Verwenden Sie „Rückgängig“, um sie rückgängig zu machen.',
  'canvasChat.stoppedNoChangesWereMade': 'Aufgehört. Es wurden keine Änderungen vorgenommen.',
  'canvasChat.valueNoChangesWereMade': ({ value }: { value: string }) =>
    `${value} Es wurden keine Änderungen vorgenommen.`,
  'canvasChat.aiChat': 'KI-Chat',
  'canvasChat.yourWorkflowAssistant': 'Ihr Workflow-Assistent',
  'canvasChat.startANewConversation': 'Starten Sie ein neues Gespräch',
  'canvasChat.newConversation': 'Neues Gespräch',
  'canvasChat.closeAiChat': 'Schließen Sie AI Chat',
  'canvasChat.unlockActiveproviderInSettingsBelowToUseAi': ({
    activeProvider,
  }: {
    activeProvider: string;
  }) => `Entsperren Sie ${activeProvider} in AI-Einstellungen, um AI zu verwenden`,
  'canvasChat.aiConfigurationIsIncorrectForActiveproviderCheckSettingsBelow': ({
    activeProvider,
  }: {
    activeProvider: string;
  }) => `AI-Konfiguration ist für ${activeProvider} falsch. AI-Einstellungen überprüfen.`,
  'canvasChat.workingWithYourCurrentCanvas': 'Arbeiten mit Ihrer aktuellen Canvas',
  'canvasChat.aiConversation': 'KI-Gespräch',
  'canvasChat.whatWouldYouLikeToCreate': 'Was würdest du gerne erschaffen?',
  'canvasChat.askMeToAddStepsAdjustTheirSettingsOrConnectYourJourney':
    'Bitten Sie mich, Schritte hinzuzufügen, ihre Einstellungen anzupassen oder Ihre Reise zu verbinden.',
  'canvasChat.connectYourAiAssistant': 'Verbinden Sie Ihren KI-Assistenten',
  'canvasChat.aiChatIsReadyForSetupAskYourWorkspaceAdministratorToConnect':
    'Der AI-Chat ist bereit für die Einrichtung. Bitten Sie Ihren Workspace-Administrator, den Assistentendienst zu verbinden, um ihn zu aktivieren.',
  'canvasChat.you': 'Sie',
  'canvasChat.visualDxpAi': 'Visual DXP KI',
  'canvasChat.workingOnYourWorkflow': 'Arbeiten an Ihrem Workflow...',
  'canvasChat.reasoningSummary': 'Zusammenfassung der Gründe',
  'canvasChat.messageTheWorkflowAssistant': 'Nachricht an den Workflow-Assistenten',
  'canvasChat.describeAChangeToYourWorkflow': 'Beschreiben Sie eine Änderung an Ihrem Workflow ...',
  'canvasChat.connectTheAssistantToStartChatting':
    'Verbinden Sie den Assistenten, um mit dem Chatten zu beginnen',
  'canvasChat.stopGenerating': 'Anhalten der Erzeugung',
  'canvasChat.sendMessage': 'Senden Sie Nachricht',
  'canvasChat.changesAreUndoableTestYourWorkflowBeforePublishing':
    'Änderungen sind unlösbar. Testen Sie Ihren Workflow vor der Veröffentlichung.',
  'canvasHelp.addAStep': 'Schritt hinzufügen',
  'canvasHelp.clickAnIconInTheNodeLibraryOrDragItOntoThe':
    'Klicken Sie auf ein Symbol in der Knotenbibliothek oder ziehen Sie es auf die Leinwand. Bewegen Sie über ein Symbol, um seinen Namen zu sehen. Beginnen Sie Ihre Reise mit einem Trigger.',
  'canvasHelp.arrangeAndConfigure': 'Arrangieren und konfigurieren',
  'canvasHelp.dragNodesToMoveThemClickANodeToOpenItsSettings':
    'Ziehen Sie Knoten, um sie zu verschieben. Klicken Sie auf einen Knoten, um seine Einstellungen zu öffnen, wo Sie ihn auch duplizieren oder löschen können. Halten Sie Shift und klicken Sie auf Knoten, um sie hinzuzufügen oder aus der Auswahl zu entfernen. Bewegen Sie ausgewählte Knoten zusammen.',
  'canvasHelp.leaveANote': 'Hinterlasse eine Notiz',
  'canvasHelp.addANoteAndTypeDirectlyOnTheCanvasSelectTextThen':
    'Fügen Sie eine Notiz hinzu und geben Sie direkt auf die Leinwand ein. Wählen Sie Text aus und verwenden Sie dann die Einstellungen, um diese Auswahl fett, kursiv oder durchgestrichen zu machen. Sie können auch den Hintergrund ändern oder Transparenz auswählen. Ziehen Sie die Kopfzeile, um sie zu verschieben.',
  'canvasHelp.groupNodesInAFrame': 'Gruppenknoten in einem Frame',
  'canvasHelp.addAFrameAndGiveItANameInItsSettingsDrop':
    'Fügen Sie einen Frame hinzu und geben Sie ihm einen Namen in seinen Einstellungen. Lassen Sie Knoten vollständig innerhalb oder ändern Sie die Größe des Rahmens um sie herum. Ziehen Sie den Header, um die gesamte Gruppe zu verschieben. Ziehen Sie einen Knoten nach draußen, um ihn aus der Gruppe zu entfernen; Löschen eines Rahmens behält seine Knoten.',
  'canvasHelp.connectYourSteps': 'Verbinden Sie Ihre Schritte',
  'canvasHelp.dragFromTheCircleOnTheRightOfOneNodeToThe':
    'Ziehen Sie aus dem Kreis rechts von einem Knoten in den Kreis links von einem anderen. Klicken Sie auf eine Verbindung, um den Namen zu bearbeiten. Eine Bedingung verwendet ihren oberen Ausgang, wenn die Bedingung mit dem unteren Ausgang übereinstimmt.',
  'canvasHelp.moveAroundTheCanvas': 'Bewegen Sie sich um die Leinwand',
  'canvasHelp.useVariables': 'Verwendungsvariablen',
  'canvasHelp.useVariablesDescription':
    'HTTP Request-Knoten erzeugen Daten, die von Schritt zu Schritt entlang von Verbindungen fließen. In jedem Knoten-Textparameter werden Variablen durch die Datenfelder ersetzt, auf die sie beim Ausführen des Workflows verweisen. Schreiben Sie Hello {{user.name}}, um einen Namen einzufügen, {{items[0].name}} für das erste Element oder {{$}} für den gesamten eingehenden Wert.',
  'canvasHelp.dragEmptySpaceToPanScrollPinchOrUseTheZoomButtons':
    'Halten Sie ⌘ / Strg und bewegen Sie die Maus zum Schwenken, ohne zu klicken, oder ziehen Sie wie gewohnt leeren Raum. Scrollen, kneifen oder verwenden Sie die Zoom-Tasten, um zu zoomen. Fit all nodes bringt die gesamte Reise in Sicht; die Minimap gibt Ihnen einen Überblick.',
  'canvasHelp.canvasHelp': 'Canvas Hilfe',
  'canvasHelp.howToUseTheCanvas': 'Wie man die Canvas benutzt',
  'canvasHelp.closeCanvasHelp': 'Hilfe zur Arbeitsfläche schließen',
  'canvasHelp.canvasInstructions': 'Canvas Anweisungen',
  'common.undo': 'Rückgängig',
  'canvasHelp.ctrlZ': '⌘ / Strg + Z',
  'common.redo': 'Wiederholen',
  'canvasHelp.ctrlShiftZ': '⌘ / Strg + Shift + Z',
  'canvasHelp.removeSelected': 'Ausgewählt entfernen',
  'canvasHelp.deleteBackspace': 'Löschen / Backspace',
  'edgeInspector.connectionConfiguration': 'Anschlusskonfiguration',
  'edgeInspector.connectionDetails': 'ANGABEN ZU VERBINDUNGEN',
  'edgeInspector.closeConnectionDetails': 'Enge Verbindungsdetails',
  'edgeInspector.connection': 'Anschluss',
  'edgeInspector.betweenWorkflowSteps': 'Zwischen Workflowschritten',
  'edgeInspector.connectionName': 'Name der Verbindung',
  'edgeInspector.eGContinueToWelcome': 'z.B. Weiter Willkommen',
  'edgeInspector.shownOnTheConnectionLeaveEmptyToHideTheName':
    'Auf der Verbindung angezeigt. Leer lassen, um den Namen zu verbergen.',
  'edgeInspector.deleteConnection': 'Verbindung löschen',
  'elementPicker.elementFoundOnThePage': 'Element auf der Seite gefunden.',
  'elementPicker.noMatchingElementFoundYouCanStillUseThisSelector':
    'Kein passendes Element gefunden. Sie können immer noch diesen Selektor verwenden.',
  'elementPicker.thisWebsiteCouldnTConnectToThePickerCheckTheSetupBelow':
    'Diese Website konnte keine Verbindung zum Picker herstellen. Überprüfen Sie das Setup unten und versuchen Sie dann, die Website erneut zu laden.',
  'elementPicker.selectAnElement': 'Wählen Sie ein Element',
  'elementPicker.pointClickAndConnectYourExperience':
    'Zeigen, klicken und verbinden Sie Ihre Erfahrung.',
  'elementPicker.closeElementPicker': 'Schließelement-Picker',
  'elementPicker.selectionModeIsOn': 'Der Auswahlmodus ist eingeschaltet',
  'elementPicker.connectingToWebsite': 'Verbindung zur Website...',
  'elementPicker.connectionRequired': 'Anschluss erforderlich',
  'elementPicker.hoverToInspectClickToSelect': 'Hover to inspect · Klicken Sie auf die Auswahl',
  'elementPicker.websiteSetup': 'Einrichtung einer Website',
  'elementPicker.websiteElementSelectionPreview': 'Vorschau zur Auswahl des Website-Elements',
  'elementPicker.enterAWebsiteUrlToGetStarted': 'Geben Sie eine Website URL ein, um zu beginnen.',
  'elementPicker.connectingElementPicker': 'Verbindungselement-Aufnehmer',
  'elementPicker.elementSelected': 'Ausgewähltes Element',
  'elementPicker.cssSelector': 'CSS-Selektor',
  'elementPicker.clickAnElementOrEnterACssSelector':
    'Klicken Sie auf ein Element oder geben Sie einen CSS-Selektor',
  'elementPicker.enterAValidCssSelector': 'Geben Sie einen gültigen CSS-Selektor ein.',
  'elementPicker.yourSelectorWillBeSavedToThisStep':
    'Ihr Selektor wird für diesen Schritt gespeichert.',
  'common.cancel': 'Abbrechen',
  'elementPicker.useElement': 'Verwendungselement',
  'frameCard.dragToMoveThisFrameAndItsNodes': 'Drag, um diesen Frame und seine Knoten zu bewegen',
  'frameCard.frame': 'Rahmen',
  'frameCard.dropNodesInsideToGroupThem': 'Drop Nodes innen, um sie zu gruppieren',
  'isolatedPreview.theDemoCouldNotLoadReloadToTryAgain': 'Die Demo konnte nicht geladen werden.',
  'isolatedPreview.theIsolatedPreviewCouldNotRunThisWorkflow':
    'Die isolierte Vorschau konnte diesen Workflow nicht ausführen.',
  'isolatedPreview.step': 'Schritt',
  'isolatedPreview.theWebsiteCouldNotLoad': 'Die Website konnte nicht geladen werden.',
  'nodeInspector.runsWhenTheSelectedEventOccurs': 'Läuft, wenn das ausgewählte Ereignis auftritt',
  'nodeInspector.passesResponseDataOrAnErrorObjectToTheNextNode':
    'Übergibt Antwortdaten oder ein Fehlerobjekt an den nächsten Knoten',
  'nodeInspector.runsAfterTheElementsAreUpdated': 'Läuft, nachdem die Elemente aktualisiert wurden',
  'nodeInspector.runsAfterTheCookieIsSaved': 'Läuft, nachdem das Cookie gespeichert wurde',
  'nodeInspector.runsAfterThePause': 'Läuft nach der Pause',
  'nodeInspector.runsAfterThePopoverIsDisplayed': 'Läuft, nachdem der Popover angezeigt wurde',
  'nodeInspector.runsAfterTheTourEnds':
    'Läuft, nachdem der Besucher die Tour beendet oder beendet hat',
  'nodeInspector.tourHint':
    'Jeder Schritt ist ein Popover mit Vorherigen, Nächsten und Fertigen Tasten, und nur ein Schritt ist gleichzeitig sichtbar. Fertig und der Schließen-Button beenden beide die Tour und führen den nächsten Knoten aus. Eingehende Daten gehen unverändert durch.',
  'nodeInspector.passesTheEventDetailToTheNextNode':
    'Läuft, wenn das benutzerdefinierte Ereignis auftritt, und übergibt seine Details an den nächsten Knoten',
  'nodeInspector.passesSubmittedFormDataToTheNextNode':
    'Wartet, bis das Formular eingereicht wird, und übergibt dann seine Felder an den nächsten Knoten',
  'nodeInspector.popoverFormDetected':
    'Dieser Popover enthält ein Formular, so dass der Workflow hier wartet, bis der Besucher es abgibt. Das Formular wird nie gesendet: seine Felder werden erfasst und an den nächsten Knoten übergeben, z. B. {{email}}. Wiederholte Feldnamen werden zu Arrays. Das Schließen des Popovers ohne Absenden stoppt diesen Pfad.',
  'nodeInspector.collectsFormData': 'Sammeln von Formulardaten',
  'nodeInspector.targetElement': 'Zielelement',
  'nodeInspector.optionalWithoutAnAnchorChooseAFixedScreenPosition':
    'Optional: Wählen Sie ohne Anker eine feste Bildschirmposition.',
  'nodeInspector.useACssSelectorOrPickAnElementFromYourWebsite':
    'Verwenden Sie einen CSS-Selektor oder wählen Sie ein Element von Ihrer Website.',
  'nodeInspector.eGSignupButton': 'z.B. #signup-button',
  'nodeInspector.pickAnElementFromYourWebsite': 'Wählen Sie ein Element von Ihrer Website',
  'nodeInspector.selectOnWebsite': 'Wählen Sie auf der Website',
  'nodeInspector.labelConfiguration': ({ label }: { label: string }) => `${label}-Konfiguration`,
  'nodeInspector.closeItemnameDetails': ({ itemName }: { itemName: string }) =>
    `${itemName}-Details schließen`,
  'nodeInspector.canvasGroup': 'Canvas-Gruppe',
  'nodeInspector.canvasAnnotation': 'Canvas Annotation',
  'nodeInspector.workflowStep': 'Workflowschritt',
  'nodeInspector.frameName': 'Name des Rahmens',
  'nodeInspector.noteName': 'Anmerkungsname',
  'nodeInspector.stepName': 'Schrittbezeichnung',
  'nodeInspector.groupingNodes': 'Gruppierungsknoten',
  'nodeInspector.textAppearance': 'Text und Aussehen',
  'nodeInspector.parameters': 'Parameter',
  'nodeInspector.dropNodesFullyInsideThisFrameToGroupThemDragItsHeader':
    'Knoten vollständig innerhalb dieses Frames ablegen, um sie zu gruppieren. Ziehen Sie den Header, um die Gruppe zu verschieben, oder ändern Sie die Größe der Kanten, um bestehende Knoten zu umgeben. Ziehen Sie einen Knoten nach draußen, um ihn freizugeben. Löschen des Frames behält seine Knoten und Verbindungen bei.',
  'nodeInspector.noteText': 'Anmerkung:',
  'nodeInspector.youCanAlsoEditThisTextDirectlyOnTheCanvas':
    'Sie können diesen Text auch direkt auf der Leinwand bearbeiten.',
  'nodeInspector.startWhen': 'Starten, wenn',
  'nodeInspector.chooseASupportedTriggerEvent': 'Wählen Sie ein unterstütztes Triggerereignis.',
  'nodeInspector.method': 'Methode',
  'nodeInspector.requestUrl': 'Anfrage URL',
  'nodeInspector.headers': 'Kopfzeilen',
  'nodeInspector.enterAJsonObjectLeaveEmptyForDefaultHeaders':
    'Geben Sie ein JSON-Objekt mit String-Werten ein.',
  'nodeInspector.requestBody': 'Anfordernde Stelle',
  'nodeInspector.sentAsTheRawRequestBody': 'Gesendet als raw request body.',
  'nodeInspector.theApiMustAllowRequestsFromYourWebsiteThroughCors':
    'Die API muss Anfragen von Ihrer Website über CORS ermöglichen.',
  'nodeInspector.action': 'Aktion',
  'nodeInspector.replaceImage': 'Bild ersetzen',
  'nodeInspector.imageUrl': 'Bild URL',
  'nodeInspector.imageAlt': 'Alttext (fakultativ)',
  'nodeInspector.imageAltHint':
    'Leer lassen, um die aktuelle Beschreibung beizubehalten. Unterstützt {{variables}}.',
  'nodeInspector.keepExistingAlt': 'Behalten Sie vorhandenen Alt-Text',
  'nodeInspector.imagePreview': 'Ersatzbildvorschau',
  'nodeInspector.imagePreviewHint':
    'Verwenden Sie eine vollständige HTTP(S) URL für eine Vorschau. Relative URLs und Variablen lösen sich auf der Zielseite auf.',
  'nodeInspector.changeText': 'Änderungstext',
  'nodeInspector.replaceHtml': 'Ersetzen Sie HTML',
  'nodeInspector.addCssClass': 'CSS-Klasse hinzufügen',
  'nodeInspector.removeCssClass': 'CSS-Klasse entfernen',
  'nodeInspector.hideElement': 'HINWEISE',
  'nodeInspector.showElement': 'Showelement',
  'nodeInspector.setAttribute': 'Attribut Set',
  'nodeInspector.attributeName': 'Attributname',
  'nodeInspector.eGAriaLabel': 'z. B. aria-label',
  'nodeInspector.htmlContent': 'HTML-Gehalt',
  'nodeInspector.cssClassNames': 'CSS Klassennamen',
  'nodeInspector.attributeValue': 'Attributwert',
  'nodeInspector.newText': 'Neuer Text',
  'nodeInspector.separateMultipleClassNamesWithSpaces':
    'Trennen Sie mehrere Klassennamen mit Leerzeichen.',
  'nodeInspector.enterAValue': 'Geben Sie einen Wert ein...',
  'nodeInspector.cookieName': 'Cookie-Name',
  'nodeInspector.eGAudience': 'z. B. Publikum',
  'nodeInspector.cookieValue': 'Cookie-Wert',
  'nodeInspector.anEmptyValueIsAllowed': 'Ein leerer Wert ist erlaubt.',
  'nodeInspector.eGReturning': 'z. B. Rückkehr',
  'nodeInspector.expiration': 'Ablaufdatum',
  'nodeInspector.browserSession': 'Browsersitzung',
  'nodeInspector.afterANumberOfDays': 'Nach einigen Tagen',
  'nodeInspector.expiresAfter': 'Läuft ab, nachdem',
  'nodeInspector.from1To400Days': '1 bis 400 Tage.',
  'nodeInspector.days': 'Tage',
  'nodeInspector.savesTheCookieForAllPagesOnThisWebsiteALaterCondition':
    'Speichert das Cookie für alle Seiten dieser Website. Eine spätere Bedingung kann seinen Namen und Wert überprüfen. Browser-Cookie-Einstellungen können verhindern, dass es gespeichert wird.',
  'nodeInspector.waitFor': 'Warten',
  'nodeInspector.1000Milliseconds1SecondMaximum24Hours':
    '1000 Millisekunden = 1 Sekunde. Maximal 24 Stunden.',
  'nodeInspector.ms': 'ms',
  'nodeInspector.howItWorks': 'Wie es funktioniert',
  'nodeInspector.conditionType': 'Zustandsart',
  'nodeInspector.elementExistsHelp':
    'Prüft, ob ein Element, das mit dem CSS-Selektor übereinstimmt, auf der Seite vorhanden ist, wenn dieser Schritt ausgeführt wird. Nimmt den wahren Pfad, wenn er gefunden wird, oder den falschen Pfad, wenn nicht. Geben Sie einen Selektor ein oder verwenden Sie Select auf der Website, um ein Element auszuwählen.',
  'nodeInspector.elementExists': 'Element existiert',
  'nodeInspector.incomingData': 'Eingehende Daten',
  'nodeInspector.userDevice': 'Benutzervorrichtung',
  'nodeInspector.userLanguage': 'Benutzersprache',
  'nodeInspector.referrerDomain': 'Referrer-Domain',
  'nodeInspector.withinDateRange': 'Innerhalb des Datumsbereichs',
  'nodeInspector.weekdays': 'Wochentage',
  'nodeInspector.weekdaysHelp':
    'Passt einen beliebigen ausgewählten Tag an, wenn diese Bedingung läuft. Wählen Sie mindestens einen Tag aus.',
  'weekday.monday': 'Montag',
  'weekday.tuesday': 'Dienstag',
  'weekday.wednesday': 'Mittwoch',
  'weekday.thursday': 'Donnerstag',
  'weekday.friday': 'Freitag',
  'weekday.saturday': 'Samstag',
  'weekday.sunday': 'Sonntag',
  'summary.weekdays': ({ days, zone }: { days: string; zone: string }) =>
    `${days} · ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'Besucher vor Ort'}`,
  'nodeInspector.fixedTimeZone': 'Spezifische Zeitzone (UTC-Offset)',
  'nodeInspector.utcOffset': 'UTC Offset (Stunden)',
  'nodeInspector.utcOffsetHelp': 'Von -12 bis +14. Keine Sommerzeitanpassung.',
  'nodeInspector.timeOfDay': 'Tageszeit',
  'nodeInspector.urlSearchParameter': 'URL Suchparameter',
  'nodeInspector.cookies': 'Cookies',
  'nodeInspector.evaluatesDataReceivedThroughTheIncomingConnectionSuchAsAnHttpResponse':
    'Bewertet Daten, die über die ankommende Verbindung empfangen werden, wie z. B. eine HTTP-Antwort, Wählen Sie einen Wert und einen Operator, um die Ausführung über True oder False zu leiten.',
  'nodeInspector.operator': 'Betreiber',
  'nodeInspector.comparisonValue': 'Vergleichswert',
  'nodeInspector.trueWhenThisCssSelectorMatchesAnElement':
    'Wahr, wenn dieser CSS-Selektor mit einem Element übereinstimmt.',
  'nodeInspector.usesTheBrowserSDeviceInformationWithUserAgentDetectionAsA':
    'Verwendet die Geräteinformationen des Browsers, wobei die Erkennung von Benutzeragenten als Fallback dient.',
  'nodeInspector.checksThePrimaryBrowserLanguageUseEnForAnyEnglishVariantOr':
    'Verwendet en für jede englische Variante oder en-US für ein genaues Gebietsschema.',
  'nodeInspector.matchesTheExactDomainIgnoringProtocolPortAndPathSubdomainsAreDistinct':
    'Passt die genaue Domäne an, ignoriert Protokoll, Port und Pfad. Subdomains sind unterschiedlich: example.com stimmt nicht mit www.example.com überein. Ein fehlender Referrer nimmt den falschen Pfad.',
  'nodeInspector.checksTheCurrentPageUrlAnyMatchingValueInARepeatedParameter':
    'Prüft die aktuelle Seite URL. Jeder übereinstimmende Wert in einem wiederholten Parameter zählt.',
  'nodeInspector.checksCookiesLocalstorageAndSessionstorageOnThisWebsiteTrueIfAnySource':
    'Prüft Cookies, localStorage und SessionStorage auf dieser Website. True, wenn eine Quelle den Namen und Wert enthält. Cookie-Namen und -Werte sind URL-dekodiert. Wenn keine übereinstimmen, läuft der falsche Pfad.',
  'nodeInspector.exactCaseSensitiveMatchAnEmptyValueMatchesOnlyAPresentEmpty':
    'Ein leerer Wert stimmt nur mit einer vorhandenen leeren Variablen überein.',
  'nodeInspector.eGLoggedIn': 'z.B. .logged-in',
  'nodeInspector.deviceIs': 'Das Gerät ist',
  'nodeInspector.chooseADevice': 'Wählen Sie ein Gerät',
  'nodeInspector.desktop': 'Desktop',
  'nodeInspector.mobile': 'Mobil',
  'nodeInspector.languageIs': 'Die Sprache ist',
  'nodeInspector.eGEnEsEnUs': 'z. B. en, es, en-US',
  'nodeInspector.referrerDomainEquals': 'Referrer Domain ist gleich',
  'nodeInspector.exampleCom': 'example.com',
  'nodeInspector.dateBasedOn': 'Datum auf Basis von',
  'nodeInspector.timeBasedOn': 'Zeit auf Basis von',
  'nodeInspector.visitorLocalDate': 'Ortsansässiges Besucherdatum',
  'nodeInspector.visitorLocalTime': 'Besucherortszeit',
  'nodeInspector.utc': 'UTC',
  'nodeInspector.startDate': 'Startdatum',
  'nodeInspector.endDate': 'Enddatum',
  'nodeInspector.startTime': 'Startzeit',
  'nodeInspector.endTime': 'Endzeit',
  'nodeInspector.parameterName': 'Parameterbezeichnung',
  'nodeInspector.cookieOrStorageKey': 'Cookie oder Storage Key',
  'nodeInspector.eGUtmSource': 'z. B. utm_source',
  'nodeInspector.valueEquals': 'Wert gleich',
  'nodeInspector.eGNewsletter': 'z.B. Newsletter',
  'nodeInspector.numberOfRepetitions': 'Anzahl Wiederholungen',
  'nodeInspector.times': 'Zeiten',
  'nodeInspector.contentType': 'Inhaltsart',
  'nodeInspector.customHtml': 'Benutzerdefiniertes HTML',
  'nodeInspector.embeddedWebsite': 'eingebettete Website',
  'nodeInspector.websiteUrl': 'Website-URL',
  'nodeInspector.theWebsiteMustAllowEmbeddingInAnIframe':
    'Die Website muss die Einbettung in ein iframe ermöglichen.',
  'nodeInspector.popoverAnimation': 'Animation',
  'nodeInspector.animationNone': 'Keine',
  'nodeInspector.animationFade': 'Überblenden',
  'nodeInspector.animationSlide': 'Rutsche',
  'nodeInspector.animationZoom': 'Zoom',
  'nodeInspector.animationBounce': 'Federn',
  'nodeInspector.animationHint':
    'In der Vorschau werden Animationen abgespielt. Die Richtung folgt der Popover-Position.',
  'nodeInspector.position': 'Position',
  'nodeInspector.centerOfScreen': 'Mitte des Bildschirms',
  'nodeInspector.topLeft': 'Oben links',
  'nodeInspector.topRight': 'Oben rechts',
  'nodeInspector.bottomLeft': 'Unten links',
  'nodeInspector.bottomRight': 'Rechts unten rechts',
  'nodeInspector.nextToAnElement': 'Neben einem Element',
  'nodeInspector.anchorElement': 'Ankerelement',
  'nodeInspector.popoverWidth': 'Breite des Popovers',
  'nodeInspector.chooseAWidthBetween240And960Pixels':
    'Wählen Sie eine Breite zwischen 240 und 960 Pixeln.',
  'nodeInspector.px': 'px',
  'nodeInspector.contentPreview': 'VORBEREITUNG DES INHALTS',
  'nodeInspector.openFullscreenContentPreview': 'Inhaltsvorschau im Vollbild öffnen',
  'nodeInspector.previewOnTheDemoWebsite': 'Vorschau auf der Demo-Website',
  'nodeInspector.fullscreen': 'Vollbild',
  'nodeInspector.popoverHtmlPreview': 'Popover HTML Vorschau',
  'nodeInspector.previewYourPopoverInPositionOnTheDemoWebsite':
    'Zeigen Sie Ihren Popover in Position auf der Demo-Website an.',
  'nodeInspector.outputs': 'Output',
  'nodeInspector.true': 'Wahrhaftig',
  'nodeInspector.conditionMatches': 'Zustandsübereinstimmungen',
  'nodeInspector.conditionMatchesWithData': 'Forward-Daten, wenn die Bedingung übereinstimmt',
  'nodeInspector.false': 'Falsch',
  'nodeInspector.conditionDoesNotMatch': 'Zustand stimmt nicht überein',
  'nodeInspector.conditionDoesNotMatchWithData':
    'Forward-Daten, wenn die Bedingung nicht übereinstimmt',
  'nodeInspector.body': 'Körper',
  'nodeInspector.runsEachRepetition': 'Läuft jede Wiederholung',
  'nodeInspector.done': 'Geschehen',
  'nodeInspector.runsAfterTheLastOne': 'Läuft nach dem letzten',
  'nodeInspector.connectTheStepsToRepeatToBodyConnectTheNextStepTo':
    'Verbinden Sie die Schritte zum Wiederholen mit Body. Verbinden Sie den nächsten Schritt mit Fertig.',
  'nodeInspector.data': 'Daten',
  'nodeInspector.next': 'Nächster Artikel',
  'nodeInspector.duplicateItemname': ({ itemName }: { itemName: string }) =>
    `Doppeltes ${itemName}`,
  'nodeInspector.actions': 'Node-Aktionen',
  'nodeInspector.edit': 'Bearbeiten',
  'nodeInspector.duplicate': 'Duplikat',
  'nodeInspector.deleteItemname': ({ itemName }: { itemName: string }) => `${itemName} löschen`,
  'nodeInspector.delete': 'Löschen',
  'nodeLibrary.moreNodes': 'Mehr Nodes',
  'nodeLibrary.nodeLibrary': 'Knotenbibliothek',
  'nodeLibrary.addLabel': ({ label }: { label: string }) => `${label} hinzufügen`,
  'noteCard.dragToMoveNote': 'Drag to Move Note',
  'noteCard.note': 'Notiz',
  'noteCard.valueText': ({ value }: { value: string }) => `${value}-Text`,
  'noteControls.yellow': 'Gelb',
  'noteControls.green': 'Grüngrün',
  'noteControls.blue': 'Blau',
  'noteControls.purple': 'Purpur',
  'noteControls.pink': 'Rosarot',
  'noteControls.white': 'Weiß',
  'noteControls.transparent': 'Transparent',
  'noteControls.bold': 'Fett',
  'noteControls.italic': 'Italisch',
  'noteControls.strikethrough': 'Streichen',
  'noteControls.textStyle': 'Textstil',
  'noteControls.selectTextInTheNoteOrAboveThenChooseAStyle':
    'Wählen Sie Text in der Notiz oder oben, dann wählen Sie einen Stil.',
  'noteControls.background': 'Hintergrund',
  'noteControls.labelBackground': ({ label }: { label: string }) => `${label} Hintergrund`,
  'noteControls.customBackgroundColor': 'Benutzerdefinierte Hintergrundfarbe',
  'noteControls.customColor': 'Kundenspezifische Farbe',
  'noteTextEditor.writeANote': 'Schreibe eine Notiz...',
  'popoverEditor.formDetected':
    'Formular erkannt: Der Workflow wartet darauf, dass es gesendet wird und übergibt seine Felder an den nächsten Knoten, anstatt es zu senden.',
  'popoverEditor.pickingHint':
    'Klicken Sie auf ein Element in der Vorschau, um es als Anker zu verwenden.',
  'popoverEditor.pickingUnavailable':
    'Die Elementauswahl ist auf dieser Website nicht verfügbar. Geben Sie stattdessen einen CSS-Selektor ein.',
  'popoverEditor.editPopover': 'Popover bearbeiten',
  'popoverEditor.description':
    'Passen Sie den Inhalt, das Aussehen und die Position Ihres Popovers an und sehen Sie ihn auf Ihrer Website an.',
  'popoverEditor.settings': 'Popover-Einstellungen',
  'popoverEditor.openHint':
    'Bearbeiten Sie Inhalt und Aussehen, während Sie die Ergebnisse in der Vorschau anzeigen.',
  'popoverEditor.unsavedChanges': 'Nicht gespeicherte Popover-Änderungen',
  'popoverEditor.previewHint':
    'Vorschauänderungen auf Desktop oder Mobilgeräten vor dem Speichern.',
  'popoverEditor.cancelTitle': 'Verwerfen Sie nicht gespeicherte Popover-Änderungen?',
  'popoverPreview.centerOfScreen': 'Mitte des Bildschirms',
  'popoverPreview.topLeft': 'Oben links',
  'popoverPreview.topRight': 'Oben rechts',
  'popoverPreview.bottomLeft': 'Unten links',
  'popoverPreview.bottomRight': 'Rechts unten rechts',
  'popoverPreview.nextToAnElement': 'Neben einem Element',
  'popoverPreview.fullscreenPopoverPreview': 'Vollbild-Popover-Vorschau',
  'popoverPreview.contentPreview': 'INHALTSVORSCHAU',
  'popoverPreview.popover': 'Popover',
  'popoverPreview.restartPreview': 'Vorschau neu starten',
  'popoverPreview.closePopoverPreview': 'Popover-Vorschau schließen',
  'popoverPreview.closePreviewEsc': 'Vorschau schließen (Esc)',
  'popoverPreview.demoWebsite': 'Demo-Website',
  'popoverPreview.px': 'px',
  'popoverPreview.loadingWebsite': 'Website laden...',
  'popoverPreview.popoverPreviewWebsite': 'Website in der Popover-Vorschau',
  'tourEditor.editTour': 'Tour bearbeiten',
  'tourEditor.description':
    'Erstellen Sie Ihre Tour Schritt für Schritt und sehen Sie sich jeden Schritt auf Ihrer Website an.',
  'tourEditor.settings': 'Toureneinstellungen',
  'tourEditor.steps': 'Stufen',
  'tourEditor.step': ({ number }: { number: number }) => `Schritt ${number}`,
  'tourEditor.stepSettings': ({ number }: { number: number }) => `Schritt ${number} Einstellungen`,
  'tourEditor.addStep': 'Hinzufügen von Schritten',
  'tourEditor.moveStepUp': ({ number }: { number: number }) =>
    `Schritt ${number} nach oben bewegen`,
  'tourEditor.moveStepDown': ({ number }: { number: number }) =>
    `Schritt ${number} nach unten bewegen`,
  'tourEditor.deleteStep': ({ number }: { number: number }) => `Schritt ${number} löschen`,
  'tourEditor.buttons': 'Knopfetiketten',
  'tourEditor.buttonsHint':
    'Besuchern gezeigt. Lassen Sie ein Label leer, um den Standard zu verwenden.',
  'tourEditor.previousLabel': 'Vorheriger Button',
  'tourEditor.nextLabel': 'Nächster Button',
  'tourEditor.doneLabel': 'Fertigknopf',
  'tourEditor.formHint':
    'Das Einreichen dieses Formulars bewegt sich zum nächsten Schritt, und das Formular wird niemals gesendet.',
  'tourEditor.unsavedChanges': 'Nicht gespeicherte Tour-Änderungen',
  'tourEditor.previewHint':
    'Die Vorschau wird beim ausgewählten Schritt geöffnet. Benutzen Sie die Buttons, um sich durch die Tour zu bewegen.',
  'tourEditor.cancelTitle': 'Ungerettete Tour-Änderungen verwerfen?',
  'tourEditor.previewWebsite': 'Website in der Tourvorschau',
  'presetsPanel.workflowPresets': 'Workflow Presets',
  'presetsPanel.applyingAPresetReplacesAllCurrentNodesAndConnectionsYourWorkflowName':
    'Das Anwenden eines Presets ersetzt alle aktuellen Knoten und Verbindungen und aktualisiert den Workflownamen. Ihre Ziel-Website und Unterseiteneinstellungen bleiben gleich. Sie können diese Änderung rückgängig machen.',
  'presetsPanel.setupInstructions': 'Einrichtungsanweisungen',
  'presetsPanel.applyPresetName': ({ name }: { name: string }) =>
    `Voreinstellung anwenden: ${name}`,
  'presetsPanel.applyPreset': 'Preset anwenden',
  'preview.previewWorkflow': 'Vorschau-Workflow',
  'preview.testYourExperience': 'PRÜFEN SIE IHRE ERFAHRUNG',
  'preview.seeYourJourneyInAction': 'Sehen Sie Ihre Reise in Aktion',
  'preview.closePreview': 'Vorschau schließen',
  'preview.searchParams': 'Suchparameter',
  'preview.reloadWebsite': 'Website Reloaden',
  'preview.connectingToBridge': 'Verbindung mit der Vorschau-Bridge wird hergestellt…',
  'preview.directBridgePending': 'Die direkte Vorschau-Bridge ist noch nicht verbunden.',
  'preview.useHostedPreview': 'Gehostete Vorschau verwenden',
  'preview.hostedConnectionTitle': 'Experimentelle gehostete Vorschau.',
  'preview.hostedConnectionAdvice':
    'Installiere für optimale Ergebnisse das {bridgeScript} auf deiner Website.',
  'preview.bridgeScript': 'Skript der Vorschau-Bridge',
  'isolatedPreview.reloadLoop':
    'Die Website wurde immer wieder neu geladen, so dass die Vorschau gestoppt wurde.',
  'preview.stopWorkflow': 'Workflow beenden',
  'preview.restartWorkflow': 'Workflow neu starten',
  'preview.runWorkflow': 'Workflow ausführen',
  'preview.workflowPreviewWebsite': 'Website in der Workflow-Vorschau',
  'preview.executionLog': 'Ausführungsprotokoll',
  'preview.listeningForYourTriggers': 'Hören Sie auf Ihre Trigger.',
  'preview.yourJourneyStepByStep': 'Deine Reise, Schritt für Schritt.',
  'preview.interactWithTheWebsiteToTriggerYourWorkflow':
    'Interagieren Sie mit der Website, um Ihren Workflow auszulösen.',
  'preview.runTheWorkflowToSeeEachActionHappenOnThePage':
    'Führen Sie den Workflow aus, um zu sehen, wie jede Aktion auf der Seite stattfindet.',
  'preview.externalWebsitesNeedThePreviewBridgeConfiguredForThisBuilderOriginPreviews':
    'Externe Websites benötigen die Vorschau-Brücke, die für diesen Builder-Ursprung konfiguriert ist. Vorschauen werden in einem separaten Sandbox-Ursprung ausgeführt. Seitenlade-Trigger werden beim Start ausgeführt. Andere Trigger reagieren auf diese Website, genau wie das exportierte Skript. Neu laden, um Seitenänderungen zurückzusetzen.',
  'builder.theActivityCouldNotBeSavedYourWorkflowEditIsStillApplied':
    'Die Aktivität konnte nicht gespeichert werden. Ihre Workflow-Bearbeitung wird weiterhin angewendet.',
  'builder.browserStorageIsUnavailableExportYourWorkflowToKeepACopy':
    'Der Browserspeicher ist nicht verfügbar. Exportieren Sie Ihren Workflow, um eine Kopie zu behalten.',
  'builder.theChangeWasUndoneButItsActivityEntryCouldNotBeRemoved':
    'Die Änderung wurde rückgängig gemacht, aber sein Aktivitätseintrag konnte nicht entfernt werden.',
  'builder.connectThisStepToADifferentStep':
    'Verbinden Sie diesen Schritt mit einem anderen Schritt.',
  'builder.notesAreCanvasAnnotationsAndCannotBeConnected':
    'Notizen sind Canvas-Annotationen und können nicht verbunden werden.',
  'builder.connectTheStepsInsideAFrameToBuildYourWorkflow':
    'Verbinden Sie die Schritte in einem Frame, um Ihren Workflow zu erstellen.',
  'builder.triggersBeginAJourneyAndCannotReceiveConnections':
    'Trigger beginnen eine Reise und können keine Verbindungen empfangen.',
  'builder.labelAdded': ({ label }: { label: string }) => `${label} hinzugefügt`,
  'builder.invalidWorkflowStructure': 'Ungültige Workflow-Struktur.',
  'builder.couldNotApplyNameValue': ({ name, value }: { name: string; value: string }) =>
    `Konnte nicht gelten${name}”. ${value}`,
  'builder.appliedNameUseUndoToRestoreYourPreviousWorkflow': ({ name }: { name: string }) =>
    `Angewandte "${name}". Verwenden Sie „Rückgängig“, um Ihren vorherigen Workflow wiederherzustellen.`,
  'builder.chooseAValidVisualDxpWorkflowJsonFile':
    'Wählen Sie eine gültige Visual DXP-Workflow-JSON-Datei.',
  'builder.workflowImported': 'Importierter Workflow',
  'builder.couldNotImportThisFile': 'Diese Datei konnte nicht importiert werden',
  'builder.targetWebsiteUpdated': 'Ziel-Website aktualisiert',
  'builder.connectTheAssistantServiceToStartChatting':
    'Verbinden sie den assistentendienst, um mit dem chatten zu beginnen.',
  'builder.theCanvasChangedWhileIWasWorkingSendYourMessageAgainTo':
    'Die Leinwand änderte sich, während ich arbeitete. Senden Sie Ihre Nachricht erneut, um die neueste Version zu verwenden.',
  'builder.aiUpdatedYourWorkflowUseUndoToRevertThisChange':
    'Die KI hat Ihren Workflow aktualisiert. Verwenden Sie „Rückgängig“, um diese Änderung rückgängig zu machen.',
  'builder.builderViews': 'Builderansichten',
  'builder.canvas': 'Arbeitsfläche',
  'builder.presets': 'Vorlagen',
  'builder.activity': 'Tätigkeit',
  'builder.aiSettings': 'AI-Einstellungen',
  'builder.allChangesSaved': 'Alle Änderungen gespeichert',
  'builder.saving': 'Rettung...',
  'builder.readyToBuild': 'Bereit zum Bauen',
  'builder.changeTargetWebsite': 'Ziel-Website ändern',
  'builder.demoWebsite': 'Demo-Website',
  'builder.undoZ': 'Rückgängig (⌘Z)',
  'builder.redoZ': 'Wiederholen (⌘⇧Z)',
  'builder.importAWorkflowJsonFile': 'Importieren einer Workflow-JSON-Datei',
  'builder.import': 'Einfuhr',
  'canvas.zoomOut': 'Verkleinern',
  'canvas.zoomIn': 'Vergrößern',
  'builder.fitAllNodes': 'Fit alle Nodes',
  'builder.toggleMinimap': 'Umschaltminimierung',
  'builder.everyExperienceStartsSomewhere': 'Jede Erfahrung beginnt irgendwo.',
  'builder.addATriggerFromTheLibraryToBeginYourJourney':
    'Fügen Sie einen Trigger aus der Bibliothek hinzu, um Ihre Reise zu beginnen.',
  'builder.addYourFirstTrigger': 'Fügen Sie Ihren ersten Trigger hinzu',
  'builder.step': 'Schritt',
  'builder.createdWithLoveByDanielJLBeltran': 'GESCHAFFEN MIT LIEBE VON DANIEL J.L. BELTRAN',
  'builder.reactFlowAttribution': 'AUF DER GRUNDLAGE DES REAKTFLUSSES',
  'builder.zToUndo': 'Z zu rücken',
  'builder.dismissNotification': 'Ablehnungsmeldung',
  'builder.targetElementSelected': 'Ausgewähltes Zielelement',
  'builder.targetWebsite': 'Ziel-Website',
  'builder.yourDigitalExperience': 'IHRE DIGITALE ERFAHRUNG',
  'builder.chooseYourWebsite': 'Wählen Sie Ihre Website',
  'builder.closeDialog': 'Schließdialog',
  'builder.thisExperienceWillRunOnlyOnThePageAtThisUrl':
    'Diese Erfahrung wird nur auf der Seite in diesem URL laufen.',
  'builder.websiteUrl': 'Website-URL',
  'builder.leaveEmptyToUseTheDemoWebsite': 'Lassen Sie leer, um die Demo-Website zu nutzen',
  'builder.effectiveScope': 'Wirksamer Anwendungsbereich:',
  'builder.trailingSlashesQueryParametersAndFragmentsDoNotChangeTheScope':
    'Trailing-Slashes, Abfrageparameter und Fragmente ändern den Umfang nicht.',
  'builder.includeSubpages': 'Unterseiten einschließen',
  'builder.alsoRunThisExperienceOnPagesBeneathThisUrl':
    'Führen Sie diese Erfahrung auch auf Seiten unter diesem URL aus.',
  'builder.useTheDemoWebsite': 'Verwenden Sie die Demo-Website',
  'website.save': 'Website speichern',
  'websiteConnectionCheck.readingBranding': 'Lesen Sie Website Branding ...',
  'websiteConnectionCheck.brandingUnavailable':
    'Website verbunden, aber Branding konnte nicht gelesen werden. Aktualisieren bridge.js auf die neueste Version und öffnen Sie diesen Dialog erneut.',
  'websiteConnectionCheck.brandingStorageUnavailable':
    'Branding ist für diese Sitzung verfügbar, konnte aber nicht in diesem Browser gespeichert werden.',
  'websiteConnectionCheck.websiteConnectionCheck': 'Überprüfung der Websiteverbindung',
  'websiteConnectionCheck.connectingToYourWebsite': 'Verbinden Sie sich mit Ihrer Website...',
  'websiteConnectionCheck.websiteConnectedSuccessfully': 'Website erfolgreich verbunden',
  'websiteConnectionCheck.connectionNeedsAttention': 'Deine Verbindung braucht Aufmerksamkeit',
  'websiteConnectionCheck.couldnTConnectToYourWebsiteCompleteTheSetupBelow':
    'Konnte keine Verbindung zu Ihrer Website herstellen. Vervollständigen Sie das Setup unten.',
  'websiteSetup.connectYourWebsite': 'Verbinden Sie Ihre Website',
  'websiteSetup.proxyTitle': 'Öffentliche Website Preview',
  'websiteSetup.proxyInstructions':
    'Der Vorschau-Proxy verbindet öffentliche Seiten und fügt automatisch die Auswahlbrücke hinzu.',
  'websiteSetup.proxyLimitations':
    'Öffentliche Vorschauen haben keine Anmeldesitzung. Cookies werden gespeichert und jedes Mal gelöscht, wenn der Workflow ausgeführt oder neu gestartet wird. Browserspeicherung, Formulareinreichungen und einige dynamische Website-Funktionen sind nicht verfügbar.',
  'isolatedPreview.proxyUnavailable':
    'Die Proxied-Website hat keine Verbindung hergestellt. Neu laden, um die Vorschausitzung zu erneuern. Einige Website-Skripte funktionieren möglicherweise nicht in einer isolierten öffentlichen Vorschau.',
  'websiteSetup.copied': 'kopiert',
  'websiteSetup.copyScript': 'Copy-Script',
  'isolatedPreview.bridgeUnavailable':
    'Die Vorschau-Bridge wurde nicht verbunden. Installieren Sie bridge.js auf dieser Website mit data-parent-origin, die auf den genauen Editor-Ursprung eingestellt ist, und laden Sie dann erneut. Überprüfen Sie die Browserkonsole auf blockierte Skripte oder Einbettungsfehler.',
  'websiteSetup.couldnTCopyAutomaticallySelectTheScriptAboveAndCopyItManually':
    'Konnte nicht automatisch kopieren. Wählen Sie das Skript oben und kopieren Sie es manuell.',
  'workflowCard.incomingData': 'Eingehende Daten',
  'workflowCard.usesIncomingData': 'Empfangen von Daten',
  'workflowCard.producesData': 'Erzeugt Daten',
  'workflowCard.forwardsData': 'Forward-Daten',
  'workflowCard.running': 'Laufen',
  'workflowCard.needsAttention': 'braucht Aufmerksamkeit',
  'workflowCard.completed': 'Abgeschlossen',
  'workflowCard.configured': 'konfiguriert',
  'workflowCard.missingParameters': 'Fehlende Parameter',
  'workflowCard.2Paths': '2 PATTEN',
  'workflowCard.dataOut': 'DATEN AUS',
  'workflowCard.truePassesIncomingDataUnchanged': 'True — übergibt eingehende Daten unverändert',
  'workflowCard.body': 'Körper',
  'workflowCard.falsePassesIncomingDataUnchanged': 'Falsch – Übergibt eingehende Daten unverändert',
  'workflowCard.done': 'Geschehen',
  'workflowCard.responseDataOutput': 'Ausgabe von Antwortdaten',
  'workflowCard.formDataOutput': 'Übermittelte Datenausgabe',
  'workflowCard.eventDetailOutput': 'Ausgabe von Daten zu Zollereignissen',
  'activity.previewOpened': ({ name }) => `Testvorschau für „${name}“ geöffnet`,
  'activity.workflowRenamed': ({ name }) => `Workflow in „${name}“ umbenannt`,
  'activity.settingsUpdated': ({ label }) => `Einstellungen für „${label}“ aktualisiert`,
  'activity.descriptionUpdated': ({ label }) => `Beschreibung für „${label}“ aktualisiert`,
  'activity.nodeResized': ({ label }) => `Größe von „${label}“ geändert`,
  'activity.nodeMoved': ({ label }) => `„${label}“ auf der Arbeitsfläche verschoben`,
  'activity.nodesMoved': ({ count }: { count: number }) =>
    `${count}-Schritte auf der Leinwand verschoben`,
  'activity.connected': ({ source, target }) => `„${source}“ mit „${target}“ verbunden`,
  'activity.disconnected': ({ source, target }) =>
    `Verbindung von „${source}“ zu „${target}“ getrennt`,
  'activity.nodeAdded': ({ label }) => `„${label}“ hinzugefügt`,
  'activity.nodeDeleted': ({ label }) => `„${label}“ gelöscht`,
  'activity.nodeDuplicated': ({ label }) => `„${label}“ dupliziert`,
  'activity.presetApplied': ({ name }) => `Vorlage „${name}“ angewendet`,
  'activity.workflowImported': ({ name }) => `Workflow „${name}“ importiert`,
  'activity.websiteConfigured': ({
    url,
    includeSubpages,
  }: {
    url: string;
    includeSubpages: boolean;
  }) =>
    `Ändert die Ziel-Website auf "${url}" (${includeSubpages ? 'einschließlich Unterseiten' : 'Nur diese Seite'})`,
  'activity.aiEditsApplied': ({ count }) =>
    `${count} ${count === 1 ? 'Änderung' : 'Änderungen'} mit dem KI-Assistenten angewendet`,
  'activity.deleted': ({
    count,
    label,
    connections,
  }: {
    count: number;
    label: string;
    connections: number;
  }) =>
    `${count === 1 ? `Gestrichen ‚${label}‘` : `Gelöschte ${count}-Schritte`}${connections ? ` und ${connections} ${connections === 1 ? 'Verbindung' : 'Anschlüsse'}` : ''}`,
  'activity.connectionsRemoved': ({ count }: { count: number }) =>
    `Entfernte ${count}-Verbindungen`,
  'activity.nodeRenamed': ({ kind, label }: { kind: string; label: string }) =>
    `Umbenennt eine ${kind === 'frame' ? 'Rahmen' : 'Schritt'} in "${label}"`,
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
      ? `Umbenennt die Verbindung von „${source} zu „${target} zu „${label}`
      : `Entfernen des Namens der Verbindung von „${source}“ nach „${target}“`,
  'canvas.nodeCount': ({ count }) => `${count} Knoten`,
  'nodeInspector.multipleNodes': 'Ausgewählte Knoten',
  'nodeInspector.closeSelectionDetails': 'Nähere Angaben zur Auswahl',
  'nodeInspector.selectedNodeCount': ({ count }) => `${count} Knoten ausgewählt`,
  'nodeInspector.deleteNodes': 'Knoten löschen',
  'canvas.connectionCount': ({ count }) =>
    `${count} ${count === 1 ? 'Verbindung' : 'Verbindungen'}`,
  'activity.actionCount': ({ count }) => `${count} ${count === 1 ? 'Aktion' : 'Aktionen'}`,
  'errors.cookies.enterACookieNameWithoutSpacesOrSeparatorsSuchAs':
    'Geben Sie einen Cookie-Namen ohne Leerzeichen oder Trennzeichen wie = und ; ein.',
  'errors.cookies.missingNameVariable': ({ name }: { name: string }) =>
    `Die Variable „${name} fehlt im Cookie-Namen.`,
  'errors.cookies.cookiesWithAnHttponlyNamePrefixMustBeSetBy':
    'Cookies mit einem HttpOnly-Namenspräfix müssen von einem Server gesetzt werden.',
  'errors.cookies.enterACookieValueAnEmptyStringIsAllowed':
    'Geben Sie einen Cookie-Wert ein (ein leerer String ist erlaubt).',
  'errors.cookies.cookieLifetimeMustBeAnIntegerFrom0SessionTo':
    'Die Lebensdauer von Cookies muss eine ganze Zahl von 0 (Sitzung) bis 400 Tage betragen.',
  'errors.cookies.cookieNamesAndValuesMustContainValidUnicodeText':
    'Cookie-Namen und -Werte müssen gültigen Unicode-Text enthalten.',
  'errors.cookies.theEncodedCookieAndItsSettingsMustFitWithin4':
    'Das kodierte Cookie und seine Einstellungen müssen innerhalb von 4.096 Bytes passen.',
  'errors.dateRange.chooseVisitorLocalTimeOrUtcForTheDateRange':
    'Wählen Sie die Ortszeit des Besuchers oder UTC oder geben Sie einen festen UTC-Offset für den Datumsbereich ein.',
  'errors.dateRange.chooseAValidLabelDateYyyyMmDd': ({ label }) =>
    `Gib für „${label}“ ein gültiges Datum ein (YYYY-MM-DD).`,
  'errors.dateRange.endDateMustBeOnOrAfterTheStartDate':
    'Das Enddatum muss am oder nach dem Startdatum liegen.',
  'errors.timeRange.chooseVisitorLocalTimeOrUtcForTheTimeOf':
    'Wählen Sie die Ortszeit des Besuchers oder UTC oder geben Sie einen festen UTC-Offset für die Tageszeit ein.',
  'errors.timeRange.chooseAValidLabelTimeHhMmFrom0000': ({ label }: { label: string }) =>
    `Wählen Sie eine gültige ${label}-Zeit (HH:MM, von 00:00 bis 23:59).`,
  'errors.data.dataPathMustBeText': 'Der Datenpfad muss Text sein.',
  'errors.data.invalidDataPathPathUsePropertiesAndArrayIndexesE': ({ path }) =>
    `Ungültiger Datenpfad „${path}“. Verwende Eigenschaften und Array-Indizes, etwa data.items[0].price.`,
  'errors.data.incomingCssClassesMustBeTextANumberABoolean':
    'Eingehende CSS-Klassen müssen Text, eine Zahl, ein boolesches oder ein Array von Strings sein.',
  'errors.data.chooseASupportedIncomingDataConditionOperator':
    'Wählen Sie einen unterstützten Incoming Data Condition Operator.',
  'errors.data.enterAComparisonValueForTheIncomingDataCondition':
    'Geben Sie einen Vergleichswert für die Eingangsdatenbedingung ein.',
  'errors.data.invalidRegularExpressionEnterAPatternSuchAsPremiumWithout':
    'Ungültiger regulärer Ausdruck. Geben Sie ein Muster wie ^premium, ohne / Trennzeichen ein.',
  'errors.data.numericComparisonsRequireValidFiniteNumbersOnBothSides':
    'Numerische Vergleiche erfordern gültige endliche Zahlen auf beiden Seiten.',
  'errors.data.dataPathValue1CouldNotBeResolvedUseExistsOr': ({ value1 }: { value1: string }) =>
    `Der Datenpfad „${value1} konnte nicht aufgelöst werden. Use Exists or Does not exist, um fehlende Daten zu überprüfen.`,
  'errors.data.value1IsNotSupportedForTypeData': ({
    value1,
    type,
  }: {
    value1: string;
    type: string;
  }) => `"${value1}" wird für ${type}-Daten nicht unterstützt.`,
  'errors.data.booleanComparisonsRequireTrueOrFalse':
    'Boolesche Vergleiche erfordern wahr oder falsch.',
  'errors.data.arrayAndObjectEqualityRequiresAValidJsonComparisonValue':
    'Array- und Objektgleichheit erfordern einen gültigen JSON-Vergleichswert.',
  'errors.data.enterAJsonTypeToCompareWithType2Data': ({
    type,
    type2,
  }: {
    type: string;
    type2: string;
  }) => `Geben Sie ein JSON ${type} ein, um mit ${type2}-Daten zu vergleichen.`,
  'errors.targeting.enterAWebsiteUrl': 'Geben Sie eine Website URL ein.',
  'errors.targeting.encodeSpacesInTheWebsiteUrl': 'Codieren Sie Räume auf der Website URL.',
  'errors.targeting.enterAValidHttpOrHttpsUrlForARelative':
    'Geben Sie einen gültigen HTTP oder HTTPS URL ein. Geben Sie für einen relativen Pfad den Editor baseUrl an.',
  'errors.targeting.enterAnHttpOrHttpsWebsiteUrlWithoutEmbeddedCredentials':
    'Geben Sie eine HTTP- oder HTTPS-Website URL ohne eingebettete Anmeldeinformationen ein.',
  'errors.targeting.chooseYourOwnWebsiteInsteadOfTheBuiltInDemo':
    'Wählen Sie Ihre eigene Website anstelle der eingebauten Demo.',
  'errors.targeting.includeSubpagesMustBeABoolean': 'Include-Unterseiten müssen ein Boolean sein.',
  'errors.aiSettings.webCryptoIsUnavailableUseASecureBrowserContext':
    'Web Crypto ist nicht verfügbar. Verwenden Sie einen sicheren Browserkontext.',
  'errors.aiSettings.aiConfigurationChangedSendYourMessageAgain':
    'AI-Konfiguration geändert. Senden Sie Ihre Nachricht erneut.',
  'errors.aiSettings.browserSettingsCouldNotBeSavedEnableLocalstorageAndTry':
    'Browsereinstellungen konnten nicht gespeichert werden. localStorage aktivieren und es erneut versuchen. Vorherige aktive Einstellungen wurden beibehalten.',
  'errors.aiSettings.useAnHttpsAiServerBeforeSavingBrowserSettings':
    'Verwenden Sie einen HTTPS AI-Server, bevor Sie Browsereinstellungen speichern.',
  'errors.aiSettings.enterAValidApiKeyAndModelId':
    'Geben Sie einen gültigen API-Schlüssel und das Modell ID ein.',
  'errors.aiSettings.keepCredentialsOutOfModelIdsAndUrls':
    'Halten Sie Anmeldeinformationen aus Modell-IDs und URLs heraus.',
  'errors.aiSettings.useAPassphraseWithAtLeast12Characters':
    'Verwenden Sie eine Passphrase mit mindestens 12 Zeichen.',
  'errors.aiSettings.settingsChangedSaveAgain':
    'Die Einstellungen haben sich geändert. Sparen Sie noch einmal.',
  'errors.aiSettings.browserSettingsAreUnavailableRestoreStorageAccessOrRemoveThem':
    'Browsereinstellungen sind nicht verfügbar. Speicherzugriff wiederherstellen oder entfernen.',
  'errors.aiSettings.couldNotUnlockSettingsCheckYourPassphraseOrRemoveSettings':
    'Einstellungen konnten nicht entsperren. Überprüfen Sie Ihre Passphrase oder entfernen Sie Einstellungen und speichern Sie einen neuen Schlüssel.',
  'errors.aiSettings.unlockThisProviderBeforeActivatingIt':
    'Entsperren Sie diesen Anbieter, bevor Sie ihn aktivieren.',
  'errors.aiSettings.saveAConfigurationBeforeActivatingThisProvider':
    'Speichern Sie eine Konfiguration, bevor Sie diesen Provider aktivieren.',
  'errors.aiSettings.browserCredentialsRequireAnHttpsAiServer':
    'Browser-Anmeldeinformationen erfordern einen HTTPS AI-Server.',
  'errors.aiSettings.unlockValue1InAiSettingsBeforeUsingAi': ({ value1 }: { value1: string }) =>
    `Entsperren Sie ${value1} in den AI-Einstellungen, bevor Sie AI verwenden.`,
  'errors.aiSettings.theAiServerOriginChangedConfirmTheNewDestinationIn':
    'Der AI-Server-Ursprung wurde geändert. Bestätigen Sie das neue Ziel in den AI-Einstellungen oder den Assistenten vor dem Senden.',
  'errors.aiCredentials.enterAValidHttpSLocalApiBaseUrlWithout':
    'Geben Sie eine HTTP(S) API-Basis URL ohne Anmeldeinformationen, Abfrage oder Fragment ein.',
  'errors.aiCredentials.configureAValidHttpOrHttpsAiEndpointWithoutEmbedded':
    'Konfigurieren Sie einen gültigen HTTP- oder HTTPS-AI-Endpunkt ohne eingebettete Anmeldeinformationen.',
  'errors.ai.labelMustBeAnObject': ({ label }: { label: string }) =>
    `${label} muss ein Objekt sein.`,
  'errors.ai.labelMustBeValue2OfAtMostMaxCharacters': ({
    label,
    value2,
    max,
  }: {
    label: string;
    value2: string;
    max: string;
  }) => `${label} muss ${value2} von höchstens ${max}-Zeichen sein.`,
  'errors.ai.idsCannotContainSurroundingWhitespaceOrControlCharacters':
    'IDs können keine umgebenden Whitespace- oder Kontrollzeichen enthalten.',
  'errors.ai.stepPositionsMustContainFiniteCoordinatesWithinTheCanvasLimits':
    'Schrittpositionen müssen endliche Koordinaten innerhalb der Canvas-Grenzen enthalten.',
  'errors.ai.stepConfigurationNumbersMustBeFinite':
    'Schrittkonfigurationsnummern müssen endlich sein.',
  'errors.ai.noteTextFormattingMustContainBooleanValues':
    'Die Textformatierung von Hinweisen muss boolesche Werte enthalten.',
  'errors.ai.noteTextFormattingMustUseSortedNonoverlappingRangesWithinThe':
    'Die Formatierung von Notiztexten muss sortierte, nicht überlappende Bereiche innerhalb des Notiztexts verwenden.',
  'errors.ai.noteColorsMustBeASixDigitHexColorOr':
    'Notenfarben müssen eine sechsstellige Hex-Farbe oder transparent sein.',
  'errors.ai.chooseASupportedWorkflowStepType':
    'Wählen Sie einen unterstützten Workflow-Schritttyp.',
  'errors.ai.frameDimensionsMustBePositiveNumbers':
    'Rahmenabmessungen müssen positive Zahlen sein.',
  'errors.ai.connectionsMustUseASupportedOutputHandle':
    'Verbindungen müssen einen unterstützten Output-Handle verwenden.',
  'errors.ai.connectionsCannotSpecifyTargetHandles':
    'Verbindungen können keine Zielhandles angeben.',
  'errors.ai.anAiResponseMayContainAtMostOperationsChanges': ({
    operations,
  }: {
    operations: string;
  }) => `Eine KI-Antwort kann höchstens ${operations}-Änderungen enthalten.`,
  'errors.ai.anUpdateCannotChangeAStepTypeRemoveAndAdd':
    'Ein Update kann einen Schritttyp nicht ändern; entfernen und fügen Sie stattdessen einen Schritt hinzu.',
  'errors.ai.aStepUpdateMustContainAChange': 'Ein Step-Update muss eine Änderung enthalten.',
  'errors.ai.aConnectionUpdateMustContainAChange':
    'Ein Verbindungsupdate muss eine Änderung enthalten.',
  'errors.ai.theAiResponseContainsAnUnsupportedWorkflowChange':
    'Die KI-Antwort enthält eine nicht unterstützte Workflowänderung.',
  'errors.ai.includeSubpagesMustBeABoolean': 'Include-Unterseiten müssen ein Boolean sein.',
  'errors.ai.thisWorkflowVersionIsNotSupported': 'Diese Workflow-Version wird nicht unterstützt.',
  'errors.ai.aiEditingSupportsUpToNodesStepsAndEdgesConnections': ({
    nodes,
    edges,
  }: {
    nodes: string;
    edges: string;
  }) => `AI Editing unterstützt bis zu ${nodes}-Schritte und ${edges}-Verbindungen.`,
  'errors.ai.everyStepMustHaveAUniqueId': 'Jeder Schritt muss eine einzigartige ID haben.',
  'errors.ai.nodesMustBelongToAnExistingTopLevelFrame':
    'Nodes müssen zu einem vorhandenen Top-Level-Frame gehören.',
  'errors.ai.everyConnectionMustHaveAUniqueId': 'Jede Verbindung muss eine eindeutige ID haben.',
  'errors.ai.aConnectionRefersToAMissingStep':
    'Eine Verbindung bezieht sich auf einen fehlenden Schritt.',
  'errors.ai.notesCannotHaveWorkflowConnections':
    'Notizen können keine Workflow-Verbindungen haben.',
  'errors.ai.framesCannotHaveWorkflowConnections':
    'Frames können keine Workflow-Verbindungen haben.',
  'errors.ai.triggersCannotReceiveIncomingConnections':
    'Trigger können keine eingehenden Verbindungen empfangen.',
  'errors.ai.aConnectionUsesAnInvalidOutputForItsSourceStep':
    'Eine Verbindung verwendet einen ungültigen Ausgang für ihren Source-Schritt.',
  'errors.ai.duplicateConnectionsAreNotAllowed': 'Doppelte Verbindungen sind nicht erlaubt.',
  'errors.ai.circularConnectionsAreNotSupportedUseARepeatStepInstead':
    'Kreisförmige Verbindungen werden nicht unterstützt.',
  'errors.ai.aStepWithThatIdAlreadyExists': 'Ein Schritt mit diesem ID existiert bereits.',
  'errors.ai.theStepToUpdateDoesNotExist': 'Der Schritt zum Update existiert nicht.',
  'errors.ai.theStepToRemoveDoesNotExist': 'Der Schritt zum Entfernen existiert nicht.',
  'errors.ai.aConnectionWithThatIdAlreadyExists': 'Eine Verbindung mit diesem ID besteht bereits.',
  'errors.ai.theConnectionToUpdateDoesNotExist': 'Die Verbindung zum Update existiert nicht.',
  'errors.ai.theConnectionToRemoveDoesNotExist': 'Die Verbindung zum Entfernen existiert nicht.',
  'errors.ai.theProposedChangesAreIncompleteOrInvalidMessage': ({ message }: { message: string }) =>
    `Die vorgeschlagenen Änderungen sind unvollständig oder ungültig: ${message}`,
  'errors.ai.anAiRequestNeedsBetween1AndMessagesMessages': ({ messages }: { messages: string }) =>
    `Eine AI-Anfrage benötigt zwischen 1 und ${messages}-Nachrichten.`,
  'errors.ai.chatMessagesMustHaveAUserOrAssistantRole':
    'Chat-nachrichten müssen eine benutzer- oder assistentenrolle haben.',
  'errors.ai.theLastChatMessageMustBeFromTheUser':
    'Die letzte chat-nachricht muss vom benutzer stammen.',
  'errors.ai.selectedStepsMustBeAnArrayOfStepIds':
    'Ausgewählte Schritte müssen ein Array von Schritt-IDs sein.',
  'errors.ai.selectedStepsMustIdentifyExistingStepsWithoutDuplicates':
    'Ausgewählte Schritte müssen bestehende Schritte ohne Duplikate identifizieren.',
  'errors.ai.thisWorkflowAndConversationAreTooLargeForAnAi':
    'Dieser Workflow und diese Konversation sind zu groß für eine KI-Anfrage.',
  'errors.ai.theAiAssistantReturnedAResponseThatIsTooLarge':
    'Der KI-Assistent gab eine Antwort zurück, die zu groß ist.',
  'errors.ai.theAiAssistantReturnedAnInvalidResponseTryAgain':
    'Der KI-Assistent gab eine ungültige Antwort zurück. Versuchen Sie es noch einmal.',
  'errors.ai.chooseASupportedAiProvider': 'Wählen Sie einen unterstützten AI-Anbieter.',
  'errors.ai.browserCredentialsRequireHttpsAndConfirmationOfThisServerOrigin':
    'Browseranmeldeinformationen erfordern HTTPS und die Bestätigung dieses Server-Ursprungs.',
  'errors.ai.browserAiSettingsAreIncompleteOrInvalidSaveAComplete':
    'Browser AI-Einstellungen sind unvollständig oder ungültig. Speichern Sie ein vollständiges Schlüssel- und Modellpaar.',
  'errors.ai.useBrowserAiSettingsForProviderCredentialsReserveAiHeaders':
    'Verwenden Sie Browser-KI-Einstellungen für Provider-Anmeldeinformationen; reservieren Sie ai.headers für die Anwendungs-Authentifizierung.',
  'errors.ai.removeCredentialsFromYourConversationOrWorkflowBeforeSending':
    'Entfernen Sie Anmeldeinformationen aus Ihrer Konversation oder Ihrem Workflow, bevor Sie senden.',
  'errors.ai.couldNotReachTheAiAssistantCheckTheConnectionAnd':
    'Konnte den KI-Assistenten nicht erreichen. Überprüfen Sie die Verbindung und versuchen Sie es erneut.',
  'errors.ai.aiServerRedirectsAreNotAllowedConfigureTheFinalHttps':
    'AI-Server-Weiterleitungen sind nicht erlaubt. Konfigurieren Sie den endgültigen HTTPS-Endpunkt.',
  'errors.ai.theAiEndpointRejectedTheRequestCheckYourEndpointConfiguration':
    'Der AI-Endpunkt hat die Anforderung abgelehnt. Überprüfen Sie Ihre Endpunktkonfiguration.',
  'errors.ai.thisProviderIsUnavailableInTheCurrentExecutionModeSave':
    'Dieser Anbieter ist im aktuellen Ausführungsmodus nicht verfügbar. Speichern Sie seine Konfiguration in den AI-Einstellungen.',
  'errors.ai.theAiAssistantIsBusyTryAgainInAMoment':
    'Der KI-Assistent ist beschäftigt. Versuchen Sie es gleich noch einmal.',
  'errors.ai.theAiAssistantIsNotConfiguredOrIsTemporarilyUnavailable':
    'Der KI-Assistent ist nicht konfiguriert oder vorübergehend nicht verfügbar.',
  'errors.ai.checkYourApiKeyAndModelInAiSettings':
    'Überprüfen Sie Ihren API-Schlüssel und Ihr Modell in den AI-Einstellungen.',
  'errors.ai.theAiRequestFailedTryAgainOrCheckAiSettings':
    'Die AI-Anforderung ist fehlgeschlagen. Versuchen Sie es erneut oder überprüfen Sie die AI-Einstellungen.',
  'errors.ai.theAiServerReturnedAnUnsafeResponseNoChangesWere':
    'Der KI-Server gab eine unsichere Antwort zurück. Es wurden keine Änderungen vorgenommen.',
  'errors.ai.theAiAssistantTookTooLongToRespondTryAgain':
    'Der KI-Assistent hat zu lange gebraucht, um zu antworten. Versuchen Sie es noch einmal.',
  'errors.picker.enterAWebsiteUrl': 'Geben Sie eine Website URL ein.',
  'errors.picker.enterAnHttpOrHttpsWebsiteUrl':
    'Geben Sie eine http:// oder https://website URL ein.',
  'errors.picker.useAWebsiteUrlWithoutEmbeddedCredentials':
    'Verwenden Sie eine Website URL ohne eingebettete Anmeldeinformationen.',
  'errors.picker.theWebsiteIsNotReadyYet': 'Die Website ist noch nicht fertig.',
  'nodes.trigger.description':
    'Startet den Workflow, wenn ein ausgewähltes Ereignis eintritt, und verwendet es, um auf Seitenaktivitäten oder Besucheraktionen zu reagieren.',
  'nodes.http.description':
    'Sendet eine HTTP-Anfrage an eine API. Verwenden Sie sie, um einen externen Dienst aufzurufen.',
  'nodes.dom.description':
    'Passt mehrere Elemente auf der Seite an. Bearbeiten Sie Text, Bilder, Links, Aussehen und Sichtbarkeit zusammen.',
  'nodes.cookie.description':
    'Speichert ein Cookie auf dieser Website. Verwenden Sie es, um sich einen Wert für spätere Schritte oder Besuche zu merken.',
  'nodes.delay.description':
    'Unterbrechen Sie den Workflow, bevor Sie fortfahren. Verwenden Sie ihn, um verbundene Schritte auszuräumen.',
  'nodes.fork.description':
    'Wählt einen Pfad basierend auf einer Bedingung aus und verwendet ihn, um den Workflow auf den Besucher oder die Seite zuzuschneiden.',
  'nodes.loop.description':
    'Wiederholt verbundene Schritte. Verwenden Sie es, um dieselbe Sequenz mehr als einmal auszuführen.',
  'nodes.popover.description':
    'Zeigt ein Panel über der Seite an. Verwenden Sie es, um eine Nachricht oder eine eingebettete Website anzuzeigen oder Formulardaten zu sammeln.',
  'nodes.tour.description':
    'Führt die Besucher durch eine Reihe von Popovers mit den Tasten Vorherig, Nächster und Fertig. Der nächste Knoten läuft, sobald die Tour beendet oder geschlossen ist.',
  'nodes.note.description':
    'Fügt Text zur Leinwand hinzu, um Ideen, Kontext oder Erinnerungen zu dokumentieren.',
  'nodes.frame.description':
    'Gruppiert Knoten auf der Leinwand, so dass sie sich zusammen bewegen. Verwenden Sie sie, um verwandte Teile eines Workflows zu organisieren.',
  'nodes.trigger.label': 'Auslöser',
  'nodes.http.label': 'HTTP-Anfrage',
  'nodes.dom.label': 'Angepasste Seite',
  'pageEditor.apply': 'Änderung anwenden',
  'pageEditor.value': 'Tapferkeit',
  'pageEditor.editPage': 'Seite bearbeiten',
  'pageEditor.connectionError':
    'Konnte keine Verbindung zur Website herstellen. Neu laden, um es erneut zu versuchen.',
  'pageEditor.selectElementButton': 'Auswahlelement',
  'pageEditor.saveChanges': 'Speichern Sie Änderungen',
  'pageEditor.pageChanges': 'Seitenänderungen',
  'pageElement.heading': 'Rubrik',
  'pageElement.image': 'Bild',
  'pageElement.link': 'Link',
  'pageElement.button': 'Button',
  'pageElement.field': 'Feld',
  'pageElement.text': 'Text',
  'pageElement.element': 'Element',
  'pageContext.header': 'Kopfzeile',
  'pageContext.footer': 'Fußzeile',
  'pageContext.navigation': 'Navigation',
  'pageContext.main': 'Hauptinhalte',
  'pageChange.text': ({ value }: { value: string }) => `Text geändert zu "${value}"`,
  'pageChange.html': 'HTML Inhalt ersetzt',
  'pageChange.hidden': 'Verstecktes Element',
  'pageChange.shown': 'Element dargestellt',
  'pageChange.addClass': ({ value }: { value: string }) => `Klassen hinzugefügt: "${value}"`,
  'pageChange.removeClass': ({ value }: { value: string }) => `Klassen entfernt: „${value}`,
  'pageChange.image': ({ value }: { value: string }) => `Bild ersetzt durch „${value}`,
  'pageChange.destination': ({ value }: { value: string }) => `Ziel geändert in "${value}"`,
  'pageChange.alt': ({ value }: { value: string }) => `Alt-Text geändert zu "${value}"`,
  'pageChange.altCleared': 'Alttext gelöscht',
  'pageChange.newTab': 'Öffnet sich in einem neuen Tab',
  'pageChange.sameTab': 'Öffnet sich im selben Tab',
  'pageChange.attribute': ({ attribute, value }: { attribute: string; value: string }) =>
    `Attribut „${attribute}“ geändert in „${value}“`,
  'pageEditor.changeCount': ({ count, elements }: { count: number; elements: number }) =>
    `${count} ${count === 1 ? 'Änderung' : 'Änderungen'} · ${elements} ${elements === 1 ? 'Element' : 'Elemente'}`,
  'pageEditor.empty':
    'Noch ändert sich keine Seite. Öffnen Sie den Editor, um Text, Bilder, Links und mehr anzupassen.',
  'pageEditor.description':
    'Klicken Sie auf Elemente, um die Seite anzupassen. Alle Änderungen werden in diesem Schritt zusammen gespeichert.',
  'pageEditor.appliedWhenRun': 'Diese Änderungen werden angewendet, wenn dieser Schritt läuft.',
  'pageEditor.selectedElement': 'Ausgewähltes Element',
  'pageEditor.selectElement': 'Wählen Sie ein Element auf der Seite aus, um es zu bearbeiten.',
  'pageEditor.editMode': 'Edit-Modus',
  'pageEditor.previewDevice': 'Vorschaugerät',
  'pageEditor.inlineHint':
    'Bearbeiten Sie Text direkt auf der Seite oder verwenden Sie das Feld unten.',
  'pageEditor.linkText': 'Linktext',
  'pageEditor.destination': 'Bestimmungsort',
  'pageEditor.newTab': 'Öffnen in einem neuen Tab',
  'pageEditor.advanced': 'Fortgeschritten',
  'pageEditor.undo': 'Letzte Änderung rückgängig machen',
  'pageEditor.remove': 'Änderung entfernen',
  'pageEditor.cancelTitle': 'Ungespeicherte Seitenänderungen verwerfen?',
  'pageEditor.discard': 'Änderungen verwerfen',
  'pageEditor.keepEditing': 'Weiter bearbeiten',
  'pageEditor.invalidChange': 'Ein Seitenwechsel ist ungültig.',
  'pageEditor.previewError':
    'Einige Änderungen konnten nicht vorgeschaut werden. Überprüfen Sie die ausgewählten Elemente und Werte.',
  'pageEditor.unsupportedBridge':
    'Aktualisieren Sie bridge.js auf dieser Website, um die Seitenbearbeitung zu ermöglichen.',
  'pageEditor.invalidLink':
    'Geben Sie einen relativen URL oder einen HTTP, HTTPS, Mailto oder Tel-Link ein.',
  'nodes.delay.label': 'Wartezeit',
  'nodes.fork.label': 'Bedingung',
  'nodes.loop.label': 'Schleife',
  'nodes.popover.label': 'Popover',
  'nodes.tour.label': 'Geführte Tour',
  'nodes.cookie.label': 'Setz-Cookie',
  'nodes.note.label': 'Notiz',
  'nodes.frame.label': 'Rahmen',
  'triggers.thePageLoads': 'Die Seite geladen wird',
  'triggers.thisWorkflowStartsOnceThePageIsReady':
    'Dieser Workflow beginnt, sobald die Seite fertig ist.',
  'triggers.anElementIsClicked': 'Ein Element wird angeklickt',
  'triggers.startsEachTimeAVisitorClicksTheSelectedElementOr':
    'Beginnt jedes Mal, wenn ein Besucher auf das ausgewählte Element oder etwas darin klickt.',
  'triggers.anElementIsHovered': 'Ein Element wird geschwebt',
  'triggers.startsEachTimeThePointerMovesOntoTheSelectedElement':
    'Startet jedes Mal, wenn sich der Zeiger auf das ausgewählte Element oder eines seiner Kind-Elemente bewegt, kann ein Bewegen zwischen Kind-Elementen es erneut auslösen.',
  'triggers.aFormIsSubmitted': 'Ein Formular wird eingereicht',
  'triggers.startsEachTimeTheSelectedFormIsSubmittedChooseThe':
    'Beginnt jedes Mal, wenn das ausgewählte Formular eingereicht wird. Wählen Sie das Formular als Zielelement aus.',
  'triggers.anInputChanges': 'Ein Input ändert sich',
  'triggers.startsWhenAVisitorCommitsAChangeToTheSelected':
    'Beginnt, wenn ein Besucher eine Änderung an das ausgewählte Feld überträgt, z. B. das Auswählen einer Option, das Umschalten eines Kontrollkästchens oder das Verlassen eines Textfelds nach dem Bearbeiten.',
  'triggers.anElementIsZoomedInto': 'Ein Element wird gezoomt in',
  'triggers.startsOncePerPinchOrCtrlWheelZoomInGesture':
    'Beginnt einmal pro Prise oder Strg + Wheel Zoom-In-Geste über das ausgewählte Element oder irgendetwas darin. Gewöhnliches Scrollen und Herauszoomen wird ignoriert.',
  'triggers.anElementIsSwiped': 'Ein Element wird geklaut',
  'triggers.startsOnceWhenAFingerOrPenSwipeBeginsOn':
    'Beginnt einmal, wenn ein Finger- oder Stiftstreich am ausgewählten Element oder irgendetwas darin beginnt und innerhalb von einer Sekunde mindestens 50 px in einer beliebigen Richtung endet. Taps, langsame Ziehungen, Kneifen und abgesagte Gesten werden ignoriert.',
  'triggers.exitIntention': 'Ausstiegsabsicht',
  'triggers.startsOnceWhenTheMouseLeavesThroughTheTopOf':
    'Beginnt einmal, wenn die Maus oben auf der Seite in Richtung der Browsersteuerung geht.',
  'triggers.rageClicking': 'Rage Clicking',
  'triggers.detectsRapidClicksInTheSameAreaAnywhereOnThe':
    'Erkennt schnelle Klicks im selben Bereich überall auf der Seite. Jede übereinstimmende Gruppe von Klicks startet den Workflow.',
  'triggers.clickCount': 'Click Count',
  'triggers.clickTimeWindowMs': 'Klickzeitfenster (ms)',
  'triggers.clickRadiusPx': 'Klickradius (px)',
  'triggers.inactivity': 'Inaktivität',
  'triggers.startsAfterNoPointerKeyboardTouchOrScrollActivityRuns':
    'Startet nach keiner Zeiger-, Tastatur-, Touch- oder Scroll-Aktivität. Läuft einmal pro Leerlaufphase und setzt sich zurück, wenn die Aktivität wieder aufgenommen wird.',
  'triggers.inactivityDurationMs': 'Inaktivitätsdauer (ms)',
  'triggers.scrollThrashing': 'Scroll Thrashing',
  'triggers.detectsRapidUpDownDirectionChangesWhileScrollingThePage':
    'Erkennt schnelle Richtungswechsel nach oben/unten beim Scrollen der Seite. Kleine Bewegungen werden ignoriert. Jede passende Gruppe startet den Workflow.',
  'triggers.directionChanges': 'Richtungsänderungen',
  'triggers.scrollTimeWindowMs': 'Scrollzeitfenster (ms)',
  'triggers.minimumScrollTravelPx': 'Mindestrollweg (px)',
  'triggers.scrollDownThreshold': 'Scroll-Down-Schwelle',
  'triggers.startsOnceWhenTheVisitorScrollsDownToThisPercentage':
    'Beginnt einmal, wenn der Besucher auf diesen Prozentsatz der scrollbaren Entfernung der Seite herunterscrollt. 100% bedeutet den unteren Teil der Seite.',
  'triggers.scrollThreshold': 'Scroll-Schwelle (%)',
  'triggers.aCustomEventIsDispatched': 'Ein Custom Event wird verschickt',
  'triggers.startsEachTimeTheWebsiteDispatchesACustomEvent':
    'Startet jedes Mal, wenn die Website ein CustomEvent mit genau diesem Namen versendet. Namen sind case-sensibel; andere Ereignisnamen und eingebaute Browser-Events werden ignoriert. Es wird kein Zielelement benötigt: das Event kann über Fenster, Dokument oder ein beliebiges Element versendet werden. Das Event-Detail wird als Daten an den nächsten Schritt übergeben (null, wenn das Event keine hat).',
  'triggers.customEventName': 'Name des Custom-Events',
  'triggers.customEventNameHint':
    'Verwenden Sie den genauen Namen, den Ihre Website an new CustomEvent() übergibt, z. B. window.dispatchEvent(new CustomEvent("cart:updated", { detail: { items: 3 } })). Die nächsten Schritte können die Details lesen, z. B. mit {{items}}.',
  'triggers.customEventNamePlaceholder': 'z. B. cart:updated',
  'validation.unsupportedTrigger': 'Wählen Sie ein unterstütztes Triggerereignis.',
  'validation.triggerRange': ({ label, min, max }: { label: string; min: number; max: number }) =>
    `${label} muss eine ganze Zahl zwischen ${min} und ${max} sein.`,
  'validation.enterACustomEventNameForThisTrigger':
    'Geben Sie einen benutzerdefinierten Ereignisnamen für diesen Trigger ein.',
  'validation.aWorkflowMustContainArraysOfStepsAndConnections':
    'Ein Workflow muss Arrays von Schritten und Verbindungen enthalten.',
  'validation.everyStepMustHaveAnIdTypeLabelAndConfiguration':
    'Jeder Schritt muss ein ID-, Typ-, Beschriftungs- und Konfigurationsobjekt haben.',
  'validation.everyConnectionMustHaveAnIdSourceTargetAndValid':
    'Jede Verbindung muss ein ID, eine Quelle, ein Ziel und ein gültiges Ausgabehandle haben.',
  'validation.invalidSelector': ({ value }: { value: string }) =>
    `Ungültiger CSS-Selektor: ${value}`,
  'validation.includeSubpagesMustBeABoolean': 'Include-Unterseiten müssen ein Boolean sein.',
  'validation.thisWorkflowVersionIsNotSupported': 'Diese Workflow-Version wird nicht unterstützt.',
  'validation.addATriggerAndAStepToGetStarted':
    'Fügen Sie einen Trigger und einen Schritt hinzu, um zu beginnen.',
  'validation.addAtLeastOneTrigger': 'Fügen Sie mindestens einen Trigger hinzu.',
  'validation.everyStepMustHaveAUniqueId': 'Jeder Schritt muss eine einzigartige ID haben.',
  'validation.unknownStepType': 'Unbekannter Schritttyp.',
  'validation.nodesMustBelongToAnExistingTopLevelFrame':
    'Nodes müssen zu einem vorhandenen Top-Level-Frame gehören.',
  'validation.frameDimensionsMustBePositiveNumbers':
    'Rahmenabmessungen müssen positive Zahlen sein.',
  'validation.stepTextParametersMustContainStrings':
    'Schritttextparameter müssen Strings enthalten.',
  'validation.noteTextFormattingMustUseSortedNonoverlappingRangesWithinThe':
    'Die Formatierung von Notiztexten muss sortierte, nicht überlappende Bereiche innerhalb des Notiztexts verwenden.',
  'validation.noteTextFormattingMustContainBooleanValues':
    'Die Textformatierung von Hinweisen muss boolesche Werte enthalten.',
  'validation.noteColorsMustBeASixDigitHexColorOr':
    'Notenfarben müssen eine sechsstellige Hex-Farbe oder transparent sein.',
  'validation.chooseATargetElementForThisTrigger': 'Wählen Sie ein Zielelement für diesen Trigger.',
  'validation.enterAValidHttpOrHttpsRequestUrl':
    'Geben Sie eine gültige HTTP- oder HTTPS-Anfrage URL ein.',
  'validation.chooseASupportedHttpMethod': 'Wählen Sie eine unterstützte HTTP-Methode.',
  'validation.headersMustBeAJsonObjectWithStringValues':
    'Header müssen ein JSON-Objekt mit Stringwerten sein.',
  'validation.chooseAnElementToUpdate': 'Wählen Sie ein Element zum Aktualisieren.',
  'validation.chooseASupportedElementAction': 'Wählen Sie eine unterstützte Elementaktion.',
  'validation.enterAnAttributeName': 'Geben Sie einen Attributnamen ein.',
  'validation.delayMustBeBetween0And86400000Milliseconds':
    'Die Verzögerung muss zwischen 0 und 86.400.000 Millisekunden liegen.',
  'validation.chooseACssSelectorForTheBranchCondition':
    'Wählen Sie einen CSS-Selektor für den Branch-Zustand.',
  'validation.chooseDesktopOrMobileForTheDeviceCondition':
    'Wählen Sie Desktop oder Mobile für den Gerätezustand.',
  'validation.enterALanguageCodeSuchAsEnEsOrEn':
    'Geben Sie einen Sprachcode wie en, es oder en-US ein.',
  'validation.enterAValidReferrerDomainSuchAsExampleCom':
    'Geben Sie eine gültige Referrer-Domain wie example.com ein.',
  'validation.enterANameForTheConditionVariable':
    'Geben Sie einen Namen für die Bedingungsvariable ein.',
  'validation.enterAnExpectedValueForTheConditionAnEmptyString':
    'Geben Sie einen erwarteten Wert für die Bedingung ein (ein leerer String ist erlaubt).',
  'validation.chooseASupportedConditionType': 'Wählen Sie einen unterstützten Zustandstyp.',
  'validation.repeatCountMustBeAnIntegerFrom1To1':
    'Die Wiederholzahl muss eine ganze Zahl von 1 bis 1.000 sein.',
  'validation.chooseHtmlOrAnIframeForThePopoverContent':
    'Wählen Sie HTML oder iframe für den Popover-Inhalt.',
  'validation.chooseASupportedPopoverPosition': 'Wählen Sie eine unterstützte Popover-Position.',
  'validation.enterAValidHttpOrHttpsUrlForThePopover':
    'Geben Sie eine gültige HTTP oder HTTPS URL für das Popover iframe ein.',
  'validation.chooseAnAnchorElementForThePopover': 'Wählen Sie ein Ankerelement für den Popover.',
  'validation.popoverWidthMustBeBetween240And960Pixels':
    'Die Popover-Breite muss zwischen 240 und 960 Pixeln liegen.',
  'validation.addAtLeastOneTourStep': 'Fügen Sie mindestens einen Schritt zur Tour hinzu.',
  'validation.tourStepsMustContainPopoverSettings':
    'Tour-Schritte müssen eine Liste von Popover-Einstellungen sein.',
  'validation.tourStepIssue': ({ step, message }: { step: number; message: string }) =>
    `Schritt ${step}: ${message}`,
  'validation.everyConnectionMustHaveAUniqueId': 'Jede Verbindung muss eine eindeutige ID haben.',
  'validation.aConnectionRefersToAMissingStep':
    'Eine Verbindung bezieht sich auf einen fehlenden Schritt.',
  'validation.notesCannotHaveWorkflowConnections':
    'Notizen können keine Workflow-Verbindungen haben.',
  'validation.framesCannotHaveWorkflowConnections':
    'Frames können keine Workflow-Verbindungen haben.',
  'validation.triggersCannotReceiveIncomingConnections':
    'Trigger können keine eingehenden Verbindungen empfangen.',
  'validation.connectBranchesUsingTheYesOrNoOutputs':
    'Verbinden Sie Zweige mit den Ja- oder Nein-Ausgängen.',
  'validation.connectRepeatsUsingTheRepeatOrDoneOutputs':
    'Verbinden Sie Wiederholungen mit den Ausgängen Repeat oder Done.',
  'validation.circularConnectionsAreNotSupportedUseARepeatStepWith':
    'Zirkulare Verbindungen werden nicht unterstützt.Verwenden Sie einen Wiederholungsschritt mit separaten Wiederhol- und Fertig-Ausgängen.',
  'data.hint.1':
    'Strings: case-sensitive Substring, Arrays: matching item (JSON oder Klartext, numerische Strings anführen, z. B. "42"), Objekte: exact key.',
  'data.hint.2':
    'Verwendet den eingehenden Typ: numbers, true/false, exact case-sensitive text, oder JSON for deep array/object equality. numerisch aussehende Strings bleiben Text.',
  'data.hint.3':
    'Zahlen und numerische Zeichenfolgen werden nur akzeptiert, wenn beide Seiten gültige endliche Zahlen sind.',
  'data.hint.4':
    'Geben Sie einen Fall-sensitiven regulären Ausdruck ohne / Trennzeichen ein, z. B. ^premium oder sale$.',
  'data.hint.5':
    'Leer bedeutet eine leere Zeichenfolge, ein Array oder ein Objekt. Whitespace, 0 und false sind nicht leer. Null und fehlende Daten benötigen ihre eigenen Prüfungen.',
  'data.hint.6':
    'Exists beinhaltet null. Is null und Is not null erfordern einen aufgelösten Pfad; fehlende Daten stimmen nicht überein.',
  'data.hint.7': 'Boolesche Daten nur; Strings wie "true" sind keine Boolean.',
  'data.hint.8': 'Nur Strings. Genauer, fallsensitiver Textvergleich.',
  'data.operator.equal': 'Gleichwertig',
  'data.operator.not-equal': 'nicht gleich',
  'data.operator.greater-than': 'Größer als',
  'data.operator.less-than': 'weniger als',
  'data.operator.greater-than-or-equal': 'Größer als oder gleich',
  'data.operator.less-than-or-equal': 'kleiner oder gleich',
  'data.operator.contains': 'Enthält',
  'data.operator.not-contains': 'enthält nicht',
  'data.operator.matches': 'Stimmt überein',
  'data.operator.not-matches': 'Nicht übereinstimmend',
  'data.operator.starts-with': 'Beginnt mit',
  'data.operator.ends-with': 'Enden mit',
  'data.operator.is-empty': 'Ist leer',
  'data.operator.is-not-empty': 'Ist nicht leer',
  'data.operator.exists': 'vorhanden',
  'data.operator.not-exists': 'Es existiert nicht',
  'data.operator.is-null': 'Ist null',
  'data.operator.is-not-null': 'Ist nicht null',
  'data.operator.is-true': 'Ist wahr',
  'data.operator.is-false': 'Ist falsch',
  'flow.node.a11yDescription.default':
    'Drücken Sie Enter oder Leerzeichen, um einen Knoten auszuwählen. Drücken Sie Löschen, um ihn zu entfernen und entkommen, um ihn zu annullieren.',
  'flow.node.a11yDescription.keyboardDisabled':
    'Drücken Sie Enter oder Leerzeichen, um einen Knoten auszuwählen. Sie können dann die Pfeiltasten verwenden, um den Knoten herumzubewegen. Drücken Sie Löschen, um ihn zu entfernen, und entkommen, um ihn zu annullieren.',
  'flow.edge.a11yDescription.default':
    'Drücken Sie Enter oder Leerzeichen, um eine Kante auszuwählen. Sie können dann Löschen drücken, um sie zu entfernen, oder entkommen, um zu annullieren.',
  'flow.controls.ariaLabel': 'Kontrollstelle',
  'flow.controls.zoomIn.ariaLabel': 'Vergrößern',
  'flow.controls.zoomOut.ariaLabel': 'Verkleinern',
  'flow.controls.fitView.ariaLabel': 'Fitte Sicht',
  'flow.controls.interactive.ariaLabel': 'Interaktivität umschalten',
  'flow.minimap.ariaLabel': 'Mini-Karte',
  'flow.handle.ariaLabel': 'Griff',
  'flow.nodeMoved': ({ direction, x, y }: { direction: string; x: number; y: number }) =>
    `Ausgewählter Knoten ${directionLabels[direction] ?? direction} verschoben. Neue Position: x ${x}, y ${y}`,
  'summary.chooseElement': 'Wählen Sie ein Element',
  'summary.pageLoad': 'Wenn ein Besucher auf Ihrer Website landet',
  'summary.exitIntent': 'Wenn ein Besucher die Absicht hat zu gehen',
  'summary.rageClick': ({ count, seconds }: { count: number; seconds: number }) =>
    `${count} in der Nähe Klicks innerhalb ${seconds}s`,
  'summary.inactivity': ({ seconds }: { seconds: number }) => `Nach ${seconds}s Inaktivität`,
  'summary.scrollThrashing': ({ count, seconds }: { count: number; seconds: number }) =>
    `${count} Scroll Umkehrungen innerhalb von ${seconds}s`,
  'summary.scrollDepth': ({ percent }: { percent: number }) =>
    `Scrollen Sie nach unten auf ${percent}%`,
  'summary.customEvent': ({ name }: { name: string }) => `Benutzerdefiniertes Ereignis · ${name}`,
  'summary.chooseCustomEvent': 'Geben Sie einen Ereignisnamen ein',
  'summary.elementEvent': ({ event, element }: { event: string; element: string }) =>
    `${eventLabels[event] ?? event} · ${element}`,
  'summary.http': ({ method, url }: { method: string; url: string }) => `${method}  ${url}`,
  'summary.configureUrl': 'Konfigurieren Sie ein URL',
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
    `${actionLabels[action] ?? action} · ${element}${incoming ? ` · eingehende Daten${path ? `: ${path}` : ''}` : ''}`,
  'summary.cookie': ({ name, value, days }: { name: string; value: string; days: number }) =>
    `${name} = ${value} · ${days ? `${days} Tage` : 'Sitzung'}`,
  'summary.chooseCookie': 'Wählen Sie einen Cookie Namen',
  'summary.delay': ({ seconds }) => `${seconds} ${seconds === 1 ? 'Sekunde' : 'Sekunden'} warten`,
  'summary.data': ({ path, operator, value }: { path: string; operator: string; value: string }) =>
    `${path} · ${operator.toLowerCase()}${value ? ` ${value}` : ''}`,
  'summary.dataLabel': 'Daten',
  'summary.time': ({ start, end, zone }: { start: string; end: string; zone: string }) =>
    `Zeit ${start}–${end} · ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'Besucher vor Ort'}`,
  'summary.date': ({ start, end, zone }: { start: string; end: string; zone: string }) =>
    `Innerhalb von ${start} bis ${end} · ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'Besucher vor Ort'}`,
  'summary.selector': ({ selector }: { selector: string }) => `${selector} existiert auf der Seite`,
  'summary.chooseSelector': 'Wählen Sie einen Selektor',
  'summary.device': ({ value }: { value: string }) => `Gerät ist ${value}`,
  'summary.language': ({ value }: { value: string }) => `Sprache ist ${value}`,
  'summary.referrer': ({ value }: { value: string }) => `Referrer Domain ist gleich ${value}`,
  'summary.variable': ({ source, name, value }: { source: string; name: string; value: string }) =>
    `${source === 'cookie' ? 'Cookie' : 'Parameter URL'} ${name} = ${value}`,
  'summary.chooseCondition': 'Wählen Sie einen Bedingungstyp',
  'summary.loop': ({ count }) => `${count}-mal wiederholen`,
  'summary.popover': ({ contentType, position }: { contentType: string; position: string }) =>
    `${contentType === 'iframe' ? 'Eingebettete Seite' : 'Benutzerdefiniertes HTML'} · ${positionLabels[position] ?? position}`,
  'summary.tour': ({ count }) => `${count} ${count === 1 ? 'Schritt' : 'Schritte'}`,
  'summary.writeNote': 'Schreibe eine Notiz...',
  'summary.frame': 'Gruppierte Knoten gemeinsam verschieben',
  'website.exportTargetRequired':
    'Konfigurieren Sie Ihre Website URL vor dem Exportieren Die Demo-Website dient nur der Vorschau.',
  'aiSettings.activeProvider': ({ label }: { label: string }) => `Aktiver Anbieter: ${label}`,
  'aiSettings.apiKeyLabel': ({ provider, optional }: { provider: string; optional: boolean }) =>
    `${provider} API key${optional ? ' (fakultativ)' : ''}`,
  'aiSettings.modelLabel': ({ provider }: { provider: string }) => `${provider} Modell ID`,
  'aiSettings.confirmDestination': ({ previous, next }: { previous: string; next: string }) =>
    `Gespeichertes Ziel: ${previous}. Erlauben Sie, dass diese Konfiguration für diese freigeschaltete Sitzung an ${next} gesendet wird?`,
  'nodeInspector.detailsHeading': ({ kind }: { kind: string }) => `${kind.toUpperCase()} ANGABEN`,
  'nodeInspector.annotationOutputs': ({ kind }: { kind: string }) =>
    `Keine Ausgänge. ${kind === 'note' ? 'Anmerkungen' : 'Rahmen'} organisiert die Canvas und führt keine Workflowschritte aus.`,
  'nodeInspector.dateRangeHelp': ({ zone }: { zone: string }) =>
    `Wenn das aktuelle Datum innerhalb dieses Bereichs liegt, werden beide Daten unter Verwendung von ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'die lokale Zeitzone des Besuchers'} enthalten.`,
  'nodeInspector.timeRangeHelp': ({ zone }: { zone: string }) =>
    `Prüft die aktuelle Zeit mit ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'die lokale Zeitzone des Besuchers'}. Beide ausgewählten Minuten sind enthalten. Eine frühere Endzeit überschreitet Mitternacht. Gleiche Zeiten stimmen mit dieser einen Minute überein.`,
  'canvasChat.editsApplied': ({ count }) =>
    `${count} ${count === 1 ? 'Änderung' : 'Änderungen'} angewendet · Auf der Arbeitsfläche rückgängig machen`,
  'canvasChat.unavailable': 'Sie können den KI-Assistenten nicht erreichen.',
  'websiteSetup.installInstructions': ({ filename }: { filename: string }) =>
    `Fügen Sie dieses ${filename}-Skript zu den Seiten Ihrer Website hinzu, um die Elementauswahl und die Live-Vorschau zu aktivieren.`,
  'websiteSetup.embeddingInstructions':
    'Die Website muss auch die Einbettung über ihre CSP frame-ancestors- und X-Frame-Options-Einstellungen ermöglichen.',
  'aiSettings.privacy':
    'Ihr API-Schlüssel wird verschlüsselt im localStorage dieses Browsers gespeichert. Wenn Sie den AI-Assistenten verwenden, wird er über HTTPS an den konfigurierten Anwendungs-AI-Server gesendet, der den ausgewählten Anbieter kontaktiert, ohne ihn zu speichern. Er ist niemals in Ihrer veröffentlichten Website oder Workflow-Exporten enthalten.',
  'aiSettings.storageUnavailable':
    'Browsereinstellungen können nicht gelesen werden. Speicherzugriff wiederherstellen oder die beschädigten Einstellungen entfernen, bevor Sie AI verwenden.',
  'aiSettings.providerDamaged':
    'Die Browsereinstellungen dieses Anbieters sind beschädigt. Entfernen oder Ersetzen der Konfiguration.',
  'canvasChat.selectedStep': ({ label }: { label: string }) => `Ausgewählt: ${label}`,
  'website.exportTargetFailure': ({ reason }: { reason: string }) =>
    `Konfigurieren Sie Ihre Website URL Die Demo-Website dient nur zur Vorschau. ${reason}`,
} satisfies BuilderMessages;

const directionLabels: Record<string, string> = {
  left: 'nach links',
  right: 'nach rechts',
  up: 'nach oben',
  down: 'nach unten',
};
const eventLabels: Record<string, string> = {
  'zoom-in': 'Vergrößern',
  swipe: 'Wischen',
  click: 'Klicken',
  hover: 'Mit der Maus darüberfahren',
  submit: 'Absenden',
  change: 'Ändern',
};
const actionLabels: Record<string, string> = {
  'replace-image': 'Bild ersetzen',
  text: 'Text ändern',
  html: 'HTML ersetzen',
  'add-class': 'CSS-Klasse hinzufügen',
  'remove-class': 'CSS-Klasse entfernen',
  hide: 'Ausblenden',
  show: 'Einblenden',
  attribute: 'Attribut setzen',
};
const positionLabels: Record<string, string> = {
  center: 'Mittig',
  'top-left': 'Oben links',
  'top-right': 'Oben rechts',
  'bottom-left': 'Unten links',
  'bottom-right': 'Unten rechts',
  anchor: 'Neben einem Element',
};
