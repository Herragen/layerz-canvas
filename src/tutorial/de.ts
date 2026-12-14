export const tutorialGerman = {
  'tutorial.website.custom': ({ url }: { url: string }) =>
    `Workflows fügen Erfahrungen zu einer Ziel-Website hinzu. Öffnen Sie die Website-Steuerung und speichern Sie das Übungsziel: ${url}. Ihr Host stellt diese Übungs-Website und ihre Vorschau-Brücke zur Verfügung.`,
  'tutorial.restoreContent':
    'Der Standard HTML wurde geändert. Verwenden Sie Undo, um ihn wiederherzustellen, oder löschen Sie diesen Popover und fügen Sie einen neuen aus der Bibliothek hinzu.',
  'tutorial.untitled': 'Unbenannter Workflow',
  'tutorial.entry': 'Interaktives Tutorial starten',
  'tutorial.progress': ({ current, total }: { current: number; total: number }) =>
    `Schritt ${current} von ${total}`,
  'tutorial.back': 'Zurück',
  'tutorial.continue': 'Weiter',
  'tutorial.exit': 'Beenden',
  'tutorial.keepEditing': 'Weiter bearbeiten',
  'tutorial.ready': 'Bereit zum Fortfahren',
  'tutorial.pending': 'Führe die Anweisung aus, um fortzufahren',
  'tutorial.pendingShort': 'Schließe diesen Schritt ab',
  'tutorial.intro.title': 'Bauen Sie Ihre erste digitale Erfahrung auf.',
  'tutorial.intro.body': 'Wähle „Weiter“, um zu beginnen.',
  'tutorial.name.title': 'Workflow benennen',
  'tutorial.name.body':
    'Geben Sie Ihrem Workflow einen Namen mit dem Feld Workflowname, z. B. „Mein erster Workflow. Jeder nicht leere Name, der sich vom Standard unterscheidet, funktioniert.',
  'tutorial.intro.about':
    'Eine Digital Experience Platform (DXP) hilft Teams, Erlebnisse über digitale Kanäle hinweg zu erstellen, zu verwalten und zu personalisieren. Visual DXP konzentriert sich auf Website-Erfahrungen: Sie verbinden Trigger und Aktionen in einem visuellen Workflow, um zu entscheiden, was Besucher sehen und wann.',
  'tutorial.intro.exercise':
    'Sie erstellen einen Workflow, der nach kurzer Verzögerung ein einladendes Popover zeigt, testen es auf der Demo-Website und entdecken Tools, mit denen Sie mehr erstellen können.',
  'tutorial.website.title': 'Wählen Sie die Demo-Website',
  'tutorial.website.body':
    'Workflows fügen Erlebnisse zu einer Ziel-Website hinzu. Öffnen Sie die Website-Steuerung, lassen Sie die Eingaben leer, um die Demo-Website zu verwenden, oder fügen Sie Ihre eigene Website hinzu und speichern Sie schließlich.',
  'tutorial.website.demo': 'Demo-Website nutzen',
  'tutorial.trigger.title': 'Hinzufügen eines Triggers',
  'tutorial.trigger.body':
    'Ein Auslöser legt fest, wann der Workflow startet. Klicke in der Knotenbibliothek auf „Auslöser“ oder ziehe den Knoten auf die Arbeitsfläche.',
  'tutorial.event.title': 'Seitenaufruf bestätigen',
  'tutorial.event.body':
    'Wähle den Auslöser aus und öffne „Starten, wenn“. Wähle „Die Seite geladen wird“ und bestätige unten. Der Workflow startet, sobald die Zielseite geladen wird.',
  'tutorial.confirmEvent': 'Seitenaufruf bestätigen',
  'tutorial.showSettings': 'Knoteneinstellungen anzeigen',
  'tutorial.delay.title': 'Warten Sie eine Sekunde',
  'tutorial.delay.body':
    'Füge den Knoten „Wartezeit“ hinzu und öffne seine Einstellungen. Stelle „Warten“ auf 1.000 ms (1 Sekunde). Nach dieser Wartezeit erscheint das Popover.',
  'tutorial.popover.title': 'Hinzufügen eines Popovers',
  'tutorial.popover.body':
    'Popover aus der Bibliothek hinzufügen und die Einstellungen öffnen. Ein Popover zeigt Inhalte über die Website an. Wählen Sie Popover bearbeiten, um den Vollbild-Editor zu öffnen. Sehen Sie sich HTML-Inhalte und Position in der Seitenleiste an und versuchen Sie die Desktop- und Mobile-Vorschau. Behalten Sie den Standard-HTML-Inhalt und alle anderen Einstellungen für diese Übung unverändert.',
  'tutorial.connect.title': 'Verbinden Sie den Workflow',
  'tutorial.connect.body':
    'Schiebe die Knoten auf der Arbeitsfläche auseinander. Ziehe eine Verbindung vom Ausgang rechts am „Auslöser“ zum Eingang links an der „Wartezeit“. Verbinde dann „Wartezeit“ mit „Popover“.',
  'tutorial.connectionHint': 'Auslöser → Wartezeit → Popover',
  'tutorial.test.title': 'Testen Sie Ihren Workflow',
  'tutorial.test.body':
    'Öffne „Workflow testen“ und klicke in der Vorschau auf „Workflow ausführen“. Nach etwa einer Sekunde sollte das Standard-Popover auf der Demo-Website erscheinen.',
  'tutorial.openTest': 'Workflow testen',
  'tutorial.result.title': 'Dein Popover hat funktioniert',
  'tutorial.result.body':
    'Erstellt und testet komplett! Sehen Sie sich das sichtbare Popover und seinen Erfolgseintrag im Ausführungsprotokoll an. Starten Sie den Workflow erneut. Stoppen Sie den Ablauf und entfernen Sie seine Auswirkungen. Schließen Sie die Vorschau, um zum Editor zurückzukehren und weitere Tools zu entdecken.',
  'tutorial.closePreview': 'Zurück zum Editor',
  'tutorial.ai.title': 'Entdecke den AI Chat',
  'tutorial.ai.body':
    'Offener AI-Chat. Bitten Sie AI, einen Popover für alle Inhalte zu generieren, die Sie benötigen - eine Promotion, Ankündigung, Newsletter-Einladung oder etwas anderes. Es kann das Branding der Zielwebsite verwenden, um das Ergebnis auf der Marke zu halten.',
  'tutorial.ai.example':
    '"Erstellen Sie ein Popover, das unsere Herbstkollektion mit dem Branding dieser Website ankündigt."',
  'tutorial.ai.branding':
    'Branding wird verwendet, wenn ein passendes Website-Profil erfasst wurde, auch für die eingebaute Demo. Das Profil liefert beobachtete Farben, Typografie und Schaltflächenstile an AI. Hier ist keine Nachricht oder Generierung erforderlich.',
  'tutorial.ai.unavailable':
    'AI verwendet einen konfigurierten Assistenten-Endpunkt. Wenn er nicht verfügbar ist, konfigurieren oder entsperren Sie einen Provider in den AI-Einstellungen oder bitten Sie den Host, den Dienst zu konfigurieren. Sie können ohne Anmeldeinformationen oder eine Anfrage fortfahren.',
  'tutorial.help.title': 'Entdecken Sie Canvas Hilfe',
  'tutorial.help.body':
    'Öffnen Sie Canvas Hilfe zum Überprüfen von Anleitungen zum Hinzufügen, Anordnen, Konfigurieren und Verbinden von Knoten, Canvas-Steuerelementen und Tastenkombinationen.',
  'tutorial.export.title': 'Entdecken Sie Workflow Export',
  'tutorial.export.body':
    'Workflow öffnen exportieren. JavaScript exportiert ein eigenständiges Skript für Ihre Ziel-Website; Workflow JSON speichert eine editierbare Definition. Kopieren und Herunterladen sind für den Export verfügbar. Überprüfen Sie die Optionen, schließen Sie dann den Dialog; Es ist kein Download erforderlich. Die Demo ist für die Praxis gedacht: Real Deployment erfordert die Konfiguration und Validierung Ihres beabsichtigten Website-Ziels. Exportieren schließen, um fortzufahren.',
  'tutorial.presets.title': 'Entdecken Sie Presets',
  'tutorial.presets.body':
    'Öffne „Vorlagen“. Vorlagen bieten bearbeitbare Ausgangspunkte für typische Website-Erlebnisse. Eine Vorlage ersetzt den Namen, die Knoten und Verbindungen des Workflows und behält die Zielwebsite bei. Du kannst die Änderung rückgängig machen.',
  'tutorial.finish.title': 'Sie haben ein digitales Erlebnis aufgebaut',
  'tutorial.finish.body':
    'Sie haben Knoten erstellt, einen Seitenlade-Trigger und eine Verzögerung von einer Sekunde konfiguriert, den Workflow verbunden und den Standard-Popover getestet. Bauen Sie weiter mit den Tools, die Sie gerade erkundet haben. Die Canvas-Hilfe ist immer der Ort, um zu diesem Tutorial zurückzukehren.',
  'tutorial.recovery':
    'Eine Voraussetzung hat sich geändert. Kehren Sie zum angegebenen Schritt zurück, um es zu reparieren; Ihre Arbeit ist erhalten.',
  'tutorial.repair': 'Erforderlicher Schritt',
  'tutorial.runtimeError':
    'Die Vorschau konnte diesen Lauf nicht abschließen. Überprüfen Sie das Ausführungsprotokoll, bestätigen Sie die Demo-Website und die erforderlichen Einstellungen, laden Sie die Vorschau erneut und führen Sie sie erneut aus.',
  'tutorial.reset.title': 'Starte ein neues Tutorial?',
  'tutorial.reset.body':
    'Ihre Leinwand enthält Arbeit. Speichern Sie eine Kopie mit Workflow-Export vor dem Zurücksetzen. Starten von Neu löscht die Leinwand in einer undoierbaren Bearbeitung. Abbrechen behält alles unverändert.',
  'tutorial.restart': 'Canvas zurücksetzen und starten',
  'tutorial.backup': 'Speichern Sie Workflow JSON',
  'tutorial.mismatch.title': 'Review Save Tutorial Fortschritt',
  'tutorial.mismatch.body':
    'Dieser Workflow unterscheidet sich vom gespeicherten Tutorial. Resume and repair missing steps on this canvas, or start over over after save your current work.',
  'tutorial.resumeRepair': 'Wiederaufnahme und Reparatur',
  'tutorial.startOver': 'Fangen Sie an...',
  'tutorial.workflowName': 'Workflow-Name',
  'tutorial.backupNote':
    'Der Workflow JSON bewahrt dieses Canvas, einschließlich der Praxis oder des unfertigen Website-Ziels. JavaScript-Bereitstellung erfordert ein gültiges Produktionsziel.',
};
