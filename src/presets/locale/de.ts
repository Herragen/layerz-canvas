import type { PresetMessages } from './en';

export const germanPresetMessages = {
  'headline-experiment.name': 'Kopfversuch',
  'headline-experiment.description':
    'Teilen Sie die Besucher zwischen zwei Helden Schlagzeilen mit einem 50/50-Experiment.',
  'headline-experiment.overview': 'Überblick zur Vorlage',
  'headline-experiment.load': 'Seite besucht',
  'headline-experiment.split': 'Split Headline Traffic',
  'headline-experiment.a': 'A: Alltagsnotwendigkeiten',
  'headline-experiment.b': 'B: Nachdenkliches Design',
  'headline-experiment.value-a': 'Alltägliches Wesentliches, außergewöhnlich gemacht.',
  'headline-experiment.value-b': 'Nachdenkliches Design für die Art, wie du lebst.',
  'headline-experiment.setup': 'Setup: Schlagzeilen und Traffic',
  'headline-experiment.instructions':
    'Wählen Sie Ihre Heldenüberschrift in beiden Seitenknoten und passen Sie jede Überschrift an. Passen Sie den Experiment-Split an, um den Prozentsatz zu steuern, der A zugewiesen wurde; der Rest geht an B. Nur der ausgewählte Branch läuft. Jeder Browser behält seine zugewiesene Variante bei zukünftigen Besuchen, wenn lokaler Speicher verfügbar ist.',
  'headline-experiment.testing': 'Setup: Versuchen Sie beide Varianten',
  'headline-experiment.testing-instructions':
    'Zuweisungen verwenden den Schlüssel dxp_headline_experiment im lokalen Speicher. Um A zu versuchen, setzen Sie den Split auf 100%; für B setzen Sie ihn auf 0%. Verwenden Sie für jeden Test einen neuen Experimentschlüssel und starten Sie die Vorschau neu. Stellen Sie 50% und einen freigegebenen Schlüssel vor der Veröffentlichung wieder her. Analytics ist deaktiviert; konfigurieren Sie GA4 im Experiment-Knoten, um Ergebnisse zu messen.',
  'headline-experiment.edge-a': 'Variante A',
  'headline-experiment.edge-b': 'Variante B',
  'complexity.beginner': 'Anfänger',
  'complexity.intermediate': 'Zwischendurch',
  'complexity.advanced': 'fortgeschritten',
  'contextual-support.name': 'Kontextbezogene Unterstützung durch Öffnungszeiten',
  'contextual-support.description':
    'Helfen sie, den demo-support-chat während der öffnungszeiten von montag bis freitag zu enthüllen oder eine offline-nachricht außerhalb von ihnen, einschließlich wochenenden, anzuzeigen.',
  'contextual-support.workflow.name': 'Kontextbezogene Unterstützung durch Öffnungszeiten',
  'contextual-support.workflow.nodes.support-hover.data.label': 'Mauszeiger über „Hilfe“ bewegen',
  'contextual-support.workflow.nodes.support-weekdays.data.label': 'Support an Wochentagen (UTC)',
  'contextual-support.workflow.edges.support-weekdays-to-support-hours.label': 'Wochentag',
  'contextual-support.workflow.edges.support-weekdays-to-support-offline.label': 'Wochenende',
  'contextual-support.workflow.nodes.support-hours.data.label': 'Support-Stunden (UTC)',
  'contextual-support.workflow.nodes.support-online.data.label': 'Unterstützungszentrum',
  'contextual-support.workflow.nodes.support-offline.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere"><div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;letter-spacing:-1px">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px">®</span></span></div><p style="margin:22px 0 12px;font-size:10px;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Hier, um zu helfen</p><h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15">Wir sind bald wieder da</h2><p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Unsere Supportzeiten sind 09:00-17:00 UTC, Montag-Freitag. Bitte besuchen Sie diese Zeiten erneut. In der Zwischenzeit erkunden Sie die Sammlung in Ihrem eigenen Tempo.</p><a href="#collection" style="display:inline-block;margin-top:22px;padding:12px 20px;background:#697856;color:#fff;border-radius:6px;text-decoration:none;font-size:13px">Erkunden Sie die Sammlung</a></div>',
  'contextual-support.workflow.nodes.support-offline.data.label': 'Außerhalb der Support-Stunden',
  'contextual-support.workflow.nodes.support-trigger-note.data.config.noteText':
    'Wählen Sie den Hilfe-Link, der diese Reise beginnt. Bewegen Sie in der Demo die Maus über Hilfe in der Fußzeile, um den Chat während der Öffnungszeiten von Montag bis Freitag oder eine Auswärtsnachricht außerhalb von ihnen, einschließlich Wochenenden, anzuzeigen. Das Klicken auf den Link funktioniert weiterhin wie gewohnt.',
  'contextual-support.workflow.nodes.support-trigger-note.data.label': 'Setup: Hilfe-Link',
  'contextual-support.workflow.nodes.support-hours-note.data.config.noteText':
    'Die Demo bietet Chat Montag-Freitag von 09:00 bis 17:00 UTC, eine weltweite Referenzzeit. Die letzte ausgewählte Minute ist enthalten: 16:59 bedeutet, dass sie um 17:00 Uhr schließt. Aktualisieren Sie die ausgewählten Wochentage, Stunden und Auswärtsnachricht zusammen. Behalten Sie beide Bedingungen in der gleichen Zeitzone. Lokale Zeit bedeutet die Zeitzone des Besuchers. Wochenenden zeigen die Auswärtsnachricht an. Feiertage und Personalverfügbarkeit werden nicht überprüft.',
  'contextual-support.workflow.nodes.support-hours-note.data.label': 'Einrichtung: Öffnungszeiten',
  'contextual-support.workflow.nodes.support-embed-note.data.config.noteText':
    'Die Demo zeigt ein Chat-Symbol an. Klicken Sie darauf, um eine Beispielkonversation zu öffnen; kein Support-Agent erhält diese Nachrichten. Bitten Sie Ihr Website-Team, Ihr eigenes Chat-Tool zu verbinden. Aktualisieren Sie die Nachrichten und den Sammellink.',
  'contextual-support.workflow.nodes.support-embed-note.data.label': 'Setup: Support Chat',
  'contextual-support.workflow.nodes.contextual-support-overview.data.config.noteText':
    'Helfen sie, den demo-support-chat während der öffnungszeiten von montag bis freitag zu enthüllen oder eine offline-nachricht außerhalb von ihnen, einschließlich wochenenden, anzuzeigen.',
  'contextual-support.workflow.nodes.contextual-support-overview.data.label':
    'Überblick zur Vorlage',
  'contextual-support.workflow.edges.support-hours-to-support-online.label': 'Offen',
  'contextual-support.workflow.edges.support-hours-to-support-offline.label': 'Geschlossen',
  'welcome-journey.name': 'Willkommensreise',
  'welcome-journey.description':
    'Wenn sich die Seite öffnet, prüfen Sie, ob der Besucher das Willkommensgeschenk erhalten hat. Warten Sie einen Moment, bevor Sie das Geschenk zeigen, oder begrüßen Sie wiederkehrende Besucher in der Überschrift des Newsletters.',
  'welcome-journey.welcome': 'Seite besucht',
  'welcome-journey.pause': 'Gib ihm einen Moment',
  'welcome-journey.check': 'Haben Sie das Geschenk bereits erhalten?',
  'welcome-journey.offer': 'Ein kleines Willkommensgeschenk',
  'welcome-journey.cookie': 'Erinnern Sie sich an das Willkommensgeschenk',
  'welcome-journey.update': 'Willkommen zurück',
  'welcome-journey.value': 'Willkommen zurück! Es ist schön, dich wiederzusehen.',
  'welcome-journey.true': 'Geschenk bereits gezeigt',
  'welcome-journey.false': 'Erstes Willkommensgeschenk',
  'welcome-journey.overview': 'Überblick zur Vorlage',
  'welcome-journey.setup': 'Setup: Willkommensnachricht und Seiteninhalt',
  'welcome-journey.instructions':
    'Wählen Sie die Überschrift des Newsletters auf Ihrer Website und passen Sie die Willkommensnachricht an. Aktualisieren Sie das Willkommensangebot, den Rabattcode und den Sammellink vor der Veröffentlichung. Die Reise überprüft das Cookie auf jeder Seite, die sich öffnet oder neu geladen wird, und wartet nur 1,5 Sekunden, bevor Sie das Geschenk vorzeigen. Nach dem Vorzeigen des Geschenks setzt es dxp_welcome_gift=shown für 30 Tage. Halten Sie die Zustands- und Cookie-Knotennamen und -werte synchron.',
  'welcome-journey.content':
    '<div style="padding:28px;font-family:system-ui;color:#203a30"><span style="font-size:11px;letter-spacing:2px;color:#277457">Ein kleines Etwas für dich</span><h2 style="font-size:29px;line-height:1.15;font-weight:500;margin:14px 0">Gute Dinge beginnen hier.</h2><p style="color:#6b7770;line-height:1.6">Willkommen bei Atelier. Genießen Sie 15% Rabatt auf Ihre erste Bestellung mit Code <strong>HELLO15</strong>.</p><a href="#collection" style="display:inline-block;background:#267456;color:white;padding:12px 20px;text-decoration:none;border-radius:6px;margin-top:8px">Finden Sie Ihren alltäglichen Favoriten</a></div>',
  'blank.name': 'Leer',
  'blank.description':
    'Beginnen Sie mit einer leeren Leinwand und erstellen Sie Ihren eigenen Workflow.',
  'bounded-cta-attention.name': 'Gebundene CTA Aufmerksamkeitssequenz',
  'bounded-cta-attention.description':
    'Nachdem jemand auf den Haupt-Shop-Button geklickt hat, markieren Sie die Überschrift der Sammlung dreimal und zeigen Sie einen letzten Tipp.',
  'bounded-cta-attention.workflow.name': 'Gebundene CTA Aufmerksamkeitssequenz',
  'bounded-cta-attention.workflow.nodes.attention-click.data.label': 'Klicksammlung CTA',
  'bounded-cta-attention.workflow.nodes.attention-loop.data.label': 'Dreimal wiederholen',
  'bounded-cta-attention.workflow.nodes.attention-add.data.label': 'Highlight-Zielort',
  'bounded-cta-attention.workflow.nodes.attention-on.data.label': 'Halten Sie 600 ms',
  'bounded-cta-attention.workflow.nodes.attention-remove.data.label': 'Highlight entfernen',
  'bounded-cta-attention.workflow.nodes.attention-off.data.label': 'Ruhezeit von 600 ms',
  'bounded-cta-attention.workflow.nodes.attention-done.data.label': 'Sammlung ist bereit',
  'bounded-cta-attention.workflow.nodes.attention-done.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Die alltägliche Kollektion</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Entdecken Sie in Ihrem eigenen Tempo</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Die Überschrift der Sammlung wurde dreimal hervorgehoben. Schauen Sie sich jedes Objekt genauer an, das Ihnen ins Auge fällt.</p>\n</div>',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-1.data.label':
    'Setup: Highlight Aussehen',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-1.data.config.noteText':
    'Die Demo hebt die Überschrift "Sammlung" hervor, nachdem jemand auf "Jetzt einkaufen" geklickt hat. Wählen Sie die Schaltfläche und die Überschrift für Ihre Website. Bitten Sie Ihr Website-Team, den gleichen Umrisseffekt hinzuzufügen. dxp-cta-attention.',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-2.data.label':
    'Setup: Wiederholen Sie das Highlight',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-2.data.config.noteText':
    'Die Highlight-Sequenz wiederholt sich dreimal, dauert insgesamt 3,6 Sekunden und zeigt dann den letzten Tipp. Halten Sie den letzten Warteschritt innerhalb der Sequenz ohne ausgehende Verbindung. Der Wiederholungsschritt steuert bereits, wann wiederholt und wann beendet werden soll.',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-3.data.label':
    'Setup: Wenn das Highlight endet',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-3.data.config.noteText':
    'Beenden bedeutet nur, dass die Highlight-Sequenz beendet ist; es bedeutet nicht, dass der Besucher es bemerkt hat. Wieder klicken kann eine andere Sequenz vor dem ersten Ende beginnen. Wenn Sie die Reise vorzeitig stoppen, bleibt das Highlight möglicherweise sichtbar; bitten Sie Ihr Website-Team, es bei Bedarf zu löschen.',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-overview.data.label':
    'Überblick zur Vorlage',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-overview.data.config.noteText':
    'Nachdem jemand auf den Haupt-Shop-Button geklickt hat, markieren Sie die Überschrift der Sammlung dreimal und zeigen Sie einen letzten Tipp.',
  'bounded-cta-attention.workflow.edges.attention-loop-to-attention-add.label': 'Wiederholkörper',
  'bounded-cta-attention.workflow.edges.attention-loop-to-attention-done.label':
    'Nach beiden Wiederholungen',
  'campaign-headline.name': 'Kampagnen-Schlagzeile',
  'campaign-headline.description':
    'Zeigen Sie eine Kampagnenüberschrift während der ausgewählten Daten an. Behalten Sie die übliche Überschrift außerhalb dieser Daten.',
  'campaign-headline.workflow.name': 'Kampagnen-Schlagzeile',
  'campaign-headline.workflow.nodes.headline-load.data.label': 'Seite geladen',
  'campaign-headline.workflow.nodes.headline-day.data.label': 'Kampagnenwoche (UTC)?',
  'campaign-headline.workflow.nodes.headline-update.data.label': 'Schlagzeile der Kampagne',
  'campaign-headline.workflow.nodes.headline-update.data.config.value':
    'Eine neue Saison der alltäglichen Favoriten.',
  'campaign-headline.workflow.nodes.campaign-headline-setup-1.data.label': 'Setup: Kampagnendaten',
  'campaign-headline.workflow.nodes.campaign-headline-setup-1.data.config.noteText':
    'Wählen Sie den ersten und letzten Tag Ihrer Kampagne. Die vorgeschlagenen Termine umfassen Montag bis Sonntag der aktuellen Woche in UTC, einer weltweiten Referenzzeit.',
  'campaign-headline.workflow.nodes.campaign-headline-setup-2.data.label':
    'Setup: Seitenüberschrift',
  'campaign-headline.workflow.nodes.campaign-headline-setup-2.data.config.noteText':
    'Wählen Sie die Hauptseitenüberschrift, um Ihre Kampagnennachricht zu ersetzen und zu schreiben. Wenn Sie sie ersetzen, wird möglicherweise eine spezielle Formatierung innerhalb der Überschrift entfernt. Außerhalb der Kampagnendaten bleibt die Seite so, wie sie ist.',
  'campaign-headline.workflow.nodes.campaign-headline-overview.data.label': 'Überblick zur Vorlage',
  'campaign-headline.workflow.nodes.campaign-headline-overview.data.config.noteText':
    'Zeigen Sie eine Kampagnenüberschrift während der ausgewählten Daten an. Behalten Sie die übliche Überschrift außerhalb dieser Daten.',
  'campaign-headline.workflow.edges.headline-day-to-headline-update.label': 'Kampagnenwoche',
  'campaign-url-personalization.name': 'Kampagne URL Personalisierung',
  'campaign-url-personalization.description':
    'Zeigen Sie eine besondere Begrüßung für Besucher, die über den Sommerverkaufs-Kampagnenlink ankommen, und eine Standardnachricht an alle anderen.',
  'campaign-url-personalization.workflow.name': 'Kampagne URL Personalisierung',
  'campaign-url-personalization.workflow.nodes.campaign-load.data.label': 'Seite geladen',
  'campaign-url-personalization.workflow.nodes.campaign-check.data.label':
    'Sommerverkaufskampagne?',
  'campaign-url-personalization.workflow.nodes.campaign-matched.data.label': 'Kampagnenmeldung',
  'campaign-url-personalization.workflow.nodes.campaign-matched.data.config.value':
    'Willkommen bei Summer Sale: nachdenkliche Objekte für langsamere Morgen.',
  'campaign-url-personalization.workflow.nodes.campaign-default.data.label': 'Standardmeldung',
  'campaign-url-personalization.workflow.nodes.campaign-default.data.config.value':
    'Entdecken Sie nachdenkliche Objekte für den Alltag.',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-1.data.label':
    'Setup: Kampagnen-Link',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-1.data.config.noteText':
    'Um die Demo auszuprobieren, fügen Sie ?utm_campaign=Sommer-Verkauf am Ende der Seitenadresse hinzu. Dieser Teil des Links identifiziert die Kampagne. Ändern Sie den Kampagnennamen und -wert, um Ihren eigenen Links, einschließlich Groß- und Kleinbuchstaben, zu entsprechen.',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-2.data.label':
    'Setup: Seite zur Vorschau',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-2.data.config.noteText':
    'Diese Reise ändert die Einleitung unter der Überschrift der Hauptseite. Wählen Sie den Text, den Sie auf Ihrer Website ändern möchten, und legen Sie die Seitenadresse fest, die Sie in der Vorschau anzeigen möchten.',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-overview.data.label':
    'Überblick zur Vorlage',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-overview.data.config.noteText':
    'Zeigen Sie eine besondere Begrüßung für Besucher, die über den Sommerverkaufs-Kampagnenlink ankommen, und eine Standardnachricht an alle anderen.',
  'campaign-url-personalization.workflow.edges.campaign-check-to-campaign-matched.label':
    'Kampagnenmatch',
  'campaign-url-personalization.workflow.edges.campaign-check-to-campaign-default.label': 'Ausfall',
  'click-to-open-help.name': 'Aufmerksamkeit auf Newsletter lenken',
  'click-to-open-help.description':
    'Machen Sie beim Seitenladen auf den Newsletter aufmerksam, indem Sie ein Popover neben dem Anmeldeformular nur dann anzeigen, wenn das Formular vorhanden ist.',
  'click-to-open-help.workflow.name': 'Aufmerksamkeit auf Newsletter lenken',
  'click-to-open-help.workflow.nodes.help-load.data.label': 'Seite geladen',
  'click-to-open-help.workflow.nodes.help-check.data.label': 'Newsletter-Formular existiert',
  'click-to-open-help.workflow.nodes.help-popover.data.label': 'Newsletter Hilfe',
  'click-to-open-help.workflow.nodes.help-popover.data.config.content':
    '<style>[data-visual-dxp-popover="help-popover"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="help-popover"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="help-popover"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">✉️</span> Geben Sie Ihre E-Mail ein und wählen Sie dann den Pfeil zum Abonnieren.</p>',
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-1.data.label':
    'Setup: Newsletter Formular Check',
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-1.data.config.noteText':
    'Beim Seitenladen prüft die Bedingung, ob das #Newsletter-Formular existiert. Wenn dies der Fall ist, öffnet der eigentliche Branch den Popover; andernfalls endet der Flow. Setzen Sie den Bedingungswähler und den Popover-Anker auf das gleiche Newsletter-Formular auf Ihrer Website.',
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-2.data.label':
    'Setup: Newsletter Nachricht',
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-2.data.config.noteText':
    'Bearbeiten Sie die Popover-Nachricht, um auf Ihren Newsletter aufmerksam zu machen und die Anmeldebedingungen zu erläutern. Die Nachricht wird automatisch angezeigt, wenn das Formular vorhanden ist; es wird niemanden angemeldet oder ein Abonnement bestätigt.',
  'click-to-open-help.workflow.nodes.click-to-open-help-overview.data.label':
    'Überblick zur Vorlage',
  'click-to-open-help.workflow.nodes.click-to-open-help-overview.data.config.noteText':
    'Machen Sie beim Seitenladen auf den Newsletter aufmerksam, indem Sie ein Popover neben dem Anmeldeformular nur dann anzeigen, wenn das Formular vorhanden ist.',
  'click-to-open-help.workflow.edges.help-check-to-help-popover.label': 'Form existiert',
  'delayed-welcome.name': 'Verspätete Begrüßung',
  'delayed-welcome.description':
    'Geben Sie den Besuchern zwei Sekunden Zeit, um sich vor einer kleinen Begrüßungsnachricht einzuleben.',
  'delayed-welcome.workflow.name': 'Verspätete Begrüßung',
  'delayed-welcome.workflow.nodes.welcome-load.data.label': 'Seite geladen',
  'delayed-welcome.workflow.nodes.welcome-delay.data.label': 'Warten Sie zwei Sekunden',
  'delayed-welcome.workflow.nodes.welcome-popover.data.label': 'Willkommen im Atelier',
  'delayed-welcome.workflow.nodes.welcome-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Willkommen im Atelier</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Machen Sie sich zu Hause</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Entdecken Sie als Objekte für den Alltag, in Ihrem eigenen Tempo.</p>\n  <a href="#collection" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Durchsuchen der Sammlung</span><span aria-hidden="true">↗</span></a>\n</div>',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-1.data.label':
    'Setup: Willkommensnachricht',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-1.data.config.noteText':
    'Aktualisieren Sie die Begrüßungsnachricht und wählen Sie, wohin der Link die Besucher führen soll.',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-2.data.label':
    'Setup: Wie oft erscheint es',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-2.data.config.noteText':
    'Die Begrüßung erscheint jedes Mal, wenn jemand die Seite öffnet oder neu lädt, und kann bei späteren Besuchen erneut erscheinen.',
  'delayed-welcome.workflow.nodes.delayed-welcome-overview.data.label': 'Überblick zur Vorlage',
  'delayed-welcome.workflow.nodes.delayed-welcome-overview.data.config.noteText':
    'Geben Sie den Besuchern zwei Sekunden Zeit, um sich vor einer kleinen Begrüßungsnachricht einzuleben.',
  'engaged-reader-invitation.name': 'Einladung des engagierten Lesers',
  'engaged-reader-invitation.description':
    'Laden Sie Besucher ein, die 70% der Seite durchblättern, um den Newsletter zu erkunden.',
  'engaged-reader-invitation.workflow.name': 'Einladung des engagierten Lesers',
  'engaged-reader-invitation.workflow.nodes.reader-scroll.data.label': 'Scrollen Sie bis zu 70%',
  'engaged-reader-invitation.workflow.nodes.reader-popover.data.label': 'Ein wenig Inspiration',
  'engaged-reader-invitation.workflow.nodes.reader-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Das Atelier Journal</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Genießen Sie die Sammlung?</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Finden Sie gelegentliche Geschichten und neue Objekte in unserem Newsletter.</p>\n  <a href="#newsletter" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Entdecken Sie den Newsletter</span><span aria-hidden="true">↗</span></a>\n</div>',
  'engaged-reader-invitation.workflow.nodes.reader-cookie.data.label': 'Aufzeichnung der Einladung',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-1.data.label':
    'Setup: Scrolling und Destination',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-1.data.config.noteText':
    'Testen Sie auf einer Seite, die lang genug ist, um nach unten zu scrollen. Die Einladung erscheint, nachdem der Besucher durch 70% der verfügbaren Scrolldistanz gescrollt hat. Wählen Sie, wohin der Link führen soll; die Demo verwendet den Newsletter-Bereich.',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-2.data.label':
    'Setup: Erinnerung an die Einladung',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-2.data.config.noteText':
    'Der Browser erinnert sich 7 Tage lang daran, dass die Einladung erschienen ist, was nicht bedeutet, dass sich der Besucher angemeldet hat, und es verhindert nicht, dass die Einladung erscheint, nachdem die Seite wieder geöffnet wurde.',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-overview.data.label':
    'Überblick zur Vorlage',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-overview.data.config.noteText':
    'Laden Sie Besucher ein, die 70% der Seite durchblättern, um den Newsletter zu erkunden.',
  'exit-intent-offer.name': 'Ausstiegsangebot',
  'exit-intent-offer.description':
    'Zeigen Sie eine Versanderinnerung an, wenn die Maus den oberen Teil der Seite verlässt, es sei denn, sie ist bereits während dieser Browsersitzung erschienen.',
  'exit-intent-offer.workflow.name': 'Ausstiegsangebot',
  'exit-intent-offer.workflow.nodes.exit-trigger.data.label': 'Zeiger links oben',
  'exit-intent-offer.workflow.nodes.exit-check.data.label': 'Angebot bereits gezeigt?',
  'exit-intent-offer.workflow.nodes.exit-popover.data.label': 'Bevor Sie gehen',
  'exit-intent-offer.workflow.nodes.exit-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Eine durchdachte Lieferung</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Eine durchdachte Lieferung</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Kostenloser Versand bei Bestellungen über 75 €. Werfen Sie einen weiteren Blick, wann immer Sie bereit sind.</p>\n  <a href="#collection" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Zurück zur Sammlung</span><span aria-hidden="true">↗</span></a>\n</div>',
  'exit-intent-offer.workflow.nodes.exit-cookie.data.label': 'Erinnern Sie sich an diese Sitzung',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-1.data.label':
    'Einrichtung: Angebotsdetails',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-1.data.config.noteText':
    'Ersetzen Sie das Musterversandangebot durch Ihr eigenes und überprüfen Sie die Bedingungen, bevor Sie es verwenden. Wählen Sie, wohin der Angebotslink führen soll; die Demo verweist auf die Sammlung.',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-2.data.label':
    'Setup: Das Angebot einmal anzeigen',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-2.data.config.noteText':
    'Der Browser merkt sich, dass das Angebot für die aktuelle Browsersitzung erschienen ist und überspringt es danach. Um es erneut zu testen, löschen Sie die gespeicherten Daten für diese Website in Ihren Browsereinstellungen.',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-3.data.label':
    'Setup: Wenn jemand gehen kann',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-3.data.config.noteText':
    'Die Reise beginnt, wenn die Maus den oberen Rand der Seite verlässt. Sie kann jedes Mal beginnen, wenn die Reise geladen wird. Sie erkennt niemanden mit der Zurück-Taste auf einem Telefon.',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-overview.data.label': 'Überblick zur Vorlage',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-overview.data.config.noteText':
    'Zeigen Sie eine Versanderinnerung an, wenn die Maus den oberen Teil der Seite verlässt, es sei denn, sie ist bereits während dieser Browsersitzung erschienen.',
  'exit-intent-offer.workflow.edges.exit-check-to-exit-popover.label': 'Noch nicht gezeigt',
  'guided-website-tour.name': 'Geführte Website Tour',
  'guided-website-tour.description':
    'Begrüßen Sie Erstbesucher mit einer kurzen Führung durch die Website, die nur einmal pro Browser angezeigt wird, unabhängig davon, ob der Besucher die Tour beendet oder schließt.',
  'guided-website-tour.workflow.name': 'Geführte Website Tour',
  'guided-website-tour.workflow.nodes.tour-trigger.data.label': 'Seite besucht',
  'guided-website-tour.workflow.nodes.tour-check.data.label': 'Tour bereits gezeigt?',
  'guided-website-tour.workflow.nodes.tour-cookie.data.label':
    'Denken Sie daran, dass die Tour gesehen wurde',
  'guided-website-tour.workflow.nodes.guided-tour.data.label': 'Website Tour',
  'guided-website-tour.workflow.steps.welcome.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #f8f6f1 !important; border-color: #dedfd4 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { border-radius: 2px !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="done"] { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="previous"] { background: transparent !important; border-color: #c9ccbd !important; color: #353b32 !important; }</style><div style="color:#353b32;font-family:Arial,Helvetica,sans-serif;overflow-wrap:anywhere">\n  <div style="padding:0 0 14px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:20px 0 10px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Eine schnelle Tour</p>\n  <h2 style="margin:0 0 12px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.15;letter-spacing:-0.6px;color:#353b32">Willkommen im Atelier</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Lassen Sie uns Ihnen zeigen, wo Sie Dinge finden können. Es dauert nur einen Moment, und Sie können die Tour jederzeit schließen.</p>\n</div>',
  'guided-website-tour.workflow.steps.menu.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="guided-tour"] button[aria-label="Close experience"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-popover-controls] span { color: #fff !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { background: transparent !important; border-color: rgba(255, 255, 255, 0.6) !important; border-radius: 2px !important; color: #fff !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"] { background: #fff !important; border-color: #fff !important; color: #4f5b40 !important; }</style><p style="margin:0;padding-right:16px;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;overflow-wrap:anywhere"><span aria-hidden="true">🧭</span> Durchsuchen Sie die gesamte Sammlung oder unsere neuesten Ankünfte aus dem Hauptmenü.</p>',
  'guided-website-tour.workflow.steps.collection.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="guided-tour"] button[aria-label="Close experience"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-popover-controls] span { color: #fff !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { background: transparent !important; border-color: rgba(255, 255, 255, 0.6) !important; border-radius: 2px !important; color: #fff !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"] { background: #fff !important; border-color: #fff !important; color: #4f5b40 !important; }</style><p style="margin:0;padding-right:16px;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;overflow-wrap:anywhere"><span aria-hidden="true">✨</span> Beginnen Sie hier, um die alltäglichen Favoriten dieser Saison zu erkunden.</p>',
  'guided-website-tour.workflow.steps.newsletter.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="guided-tour"] button[aria-label="Close experience"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-popover-controls] span { color: #fff !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { background: transparent !important; border-color: rgba(255, 255, 255, 0.6) !important; border-radius: 2px !important; color: #fff !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"] { background: #fff !important; border-color: #fff !important; color: #4f5b40 !important; }</style><p style="margin:0;padding-right:16px;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;overflow-wrap:anywhere"><span aria-hidden="true">✉️</span> Treten Sie dem Newsletter für Neuankömmlinge und langsame Geschichten bei, die ab und zu geliefert werden.</p>',
  'guided-website-tour.workflow.steps.finish.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #f8f6f1 !important; border-color: #dedfd4 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { border-radius: 2px !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="done"] { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="previous"] { background: transparent !important; border-color: #c9ccbd !important; color: #353b32 !important; }</style><div style="color:#353b32;font-family:Arial,Helvetica,sans-serif;overflow-wrap:anywhere">\n  <div style="padding:0 0 14px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:20px 0 10px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Ihr seid alle gesetzt</p>\n  <h2 style="margin:0 0 12px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.15;letter-spacing:-0.6px;color:#353b32">Genießen Sie das Surfen</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Das ist die ganze Tour. Es wird nicht wieder erscheinen, also nimm dir Zeit und erkunde in deinem eigenen Tempo.</p>\n</div>',
  'guided-website-tour.workflow.buttons.previous': 'Vorherig',
  'guided-website-tour.workflow.buttons.next': 'Nächster Artikel',
  'guided-website-tour.workflow.buttons.done': 'Starten Sie das Browsing',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-1.data.label':
    'Setup: Wenn die Tour beginnt',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-1.data.config.noteText':
    'Die Reise beginnt, wenn eine Seite geladen ist, so dass Besucher die Tour zum ersten Mal auf der Seite sehen, auf der sie ankommen. Der Tour-Knoten gibt die Kontrolle erst weiter, wenn der Besucher die Tour beendet oder schließt; der nächste Schritt erinnert sich dann daran.',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-2.data.label':
    'Setup: Die Tour einmal zeigen',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-2.data.config.noteText':
    'Nachdem der Besucher die Tour beendet oder beendet hat, erinnert sich der Browser 365 Tage lang daran und überspringt die Tour. Das Verlassen oder erneute Laden der Seite während der Tour zählt nicht, so dass die Tour auf der nächsten Seite erneut erscheint. Jeder Test-Workflow-Lauf beginnt ohne Cookies, also starten Sie ihn neu, um die Tour erneut zu sehen. Auf Ihrer Website löschen Sie die gespeicherten Daten für die Website.',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-3.data.label':
    'Setup: Tour-Schritte',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-3.data.config.noteText':
    'Die Schritte 2 bis 4 zeigen auf das Hauptmenü, die Explore the collection-Schaltfläche (#shop-now) und das Newsletter-Formular weiter unten auf der Seite. Die Tour scrollt zum Formular, weil es beim Laden der Seite nicht sichtbar ist. Ersetzen Sie sie durch Elemente auf Ihrer Website; jeder Schritt, dessen Element nicht sichtbar ist, scrollt zu ihm. Jeder Schritt-Style-Block färbt es mit dem Tour-Knoten ID, geführte Tour; Aktualisieren Sie diese Selektoren, wenn Sie die Schritte in einen anderen Tour-Knoten kopieren.',
  'guided-website-tour.workflow.nodes.guided-website-tour-overview.data.label':
    'Überblick zur Vorlage',
  'guided-website-tour.workflow.nodes.guided-website-tour-overview.data.config.noteText':
    'Begrüßen Sie Erstbesucher mit einer kurzen Führung durch die Website, die nur einmal pro Browser angezeigt wird, unabhängig davon, ob der Besucher die Tour beendet oder schließt.',
  'guided-website-tour.workflow.edges.tour-check-to-guided-tour.label': 'Noch nicht gezeigt',
  'frustration-recovery.name': 'Frust Recovery',
  'frustration-recovery.description':
    'Bieten Sie Hilfe an, wenn jemand wiederholt klickt oder schnell hin und her scrollt, und notieren Sie dann, dass Hilfe angezeigt wurde.',
  'frustration-recovery.workflow.name': 'Frust Recovery',
  'frustration-recovery.workflow.nodes.recovery-trigger.data.label': 'Drei Klicks in der Nähe',
  'frustration-recovery.workflow.nodes.recovery-scroll-trigger.data.label': 'Scroll Thrashing',
  'frustration-recovery.workflow.nodes.recovery-check.data.label': 'Hilfe bereits gezeigt?',
  'frustration-recovery.workflow.nodes.recovery-help.data.label': 'Ein wenig Browsing Hilfe',
  'frustration-recovery.workflow.nodes.recovery-help.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Ein wenig Führung</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Haben Sie Probleme beim Erkunden?</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Probieren Sie die Sammlungsnavigation aus oder machen Sie eine Pause und kehren Sie zurück, wenn Sie bereit sind.</p>\n  <a href="#collection" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Sehen Sie sich die Sammlung</span><span aria-hidden="true">↗</span></a>\n</div>',
  'frustration-recovery.workflow.nodes.recovery-event.data.label':
    'Dargestellte Aufzeichnungshilfe',
  'frustration-recovery.workflow.nodes.recovery-cookie.data.label':
    'Erinnern Sie sich an gezeigte Hilfe',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-1.data.label':
    'Setup: Wo Sie Hilfe aufzeichnen können',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-1.data.config.noteText':
    'Diese Reise sendet eine Nachricht, um aufzuzeichnen, dass die Anleitung angezeigt wurde. Die Beispieldienstadresse funktioniert nicht. Bevor Sie sie verwenden, bitten Sie Ihr Website-Team, sie durch eine Arbeitsadresse zu ersetzen und überprüfen Sie, ob die Website Nachrichten dorthin senden kann.',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-2.data.label':
    'Setup: Was aufgezeichnet wird',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-2.data.config.noteText':
    'Die Nachricht sagt nur, dass Hilfe gezeigt wurde. Halten Sie persönliche Daten, Seitenadressen, Formularantworten, Passwörter und Besucherkennungen heraus. Es kontaktiert keinen Support-Agenten oder erstellt eine Support-Anfrage.',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-3.data.label':
    'Setup: Wenn Hilfe erscheint',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-3.data.config.noteText':
    'Hilfe kann auf zwei Arten beginnen: drei Klicks in der Nähe innerhalb von 1 Sekunde oder vier Änderungen der Scrollenrichtung innerhalb von 2 Sekunden. Jeder Scrollenwechsel benötigt mindestens 50 Pixel Bewegung, so dass kleine Bewegungen nicht zählen. Beide schauen die ganze Seite an. Aktualisieren Sie die Hilfenachricht und den Sammellink für Ihre Website.',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-4.data.label':
    'Setup: Vermeiden Sie wiederholte Hilfe',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-4.data.config.noteText':
    'Nach dem Versuch, den Datensatz zu senden, erinnert sich der Browser daran, dass für diese Browsersitzung Hilfe erschien, auch wenn das Senden fehlschlug. Bis dieser Versuch beendet ist, können weitere Klicks oder Scrollen erneut Hilfe anzeigen und einen weiteren Datensatz senden.',
  'frustration-recovery.workflow.nodes.frustration-recovery-overview.data.label':
    'Überblick zur Vorlage',
  'frustration-recovery.workflow.nodes.frustration-recovery-overview.data.config.noteText':
    'Bieten Sie Hilfe an, wenn jemand wiederholt klickt oder schnell hin und her scrollt, und notieren Sie dann, dass Hilfe angezeigt wurde.',
  'frustration-recovery.workflow.edges.recovery-check-to-recovery-help.label': 'Noch nicht gezeigt',
  'inactivity-assistance.name': 'Inaktivitätshilfe',
  'inactivity-assistance.description':
    'Nach 30 Sekunden ohne Aktivität, bieten Newsletter-Anleitung, wenn das Formular vorhanden ist oder allgemeine Anleitung anderweitig.',
  'inactivity-assistance.workflow.name': 'Inaktivitätshilfe',
  'inactivity-assistance.workflow.nodes.idle-trigger.data.label': 'Leerlauf für 30 Sekunden',
  'inactivity-assistance.workflow.nodes.idle-check.data.label': 'Newsletter-Formular existiert?',
  'inactivity-assistance.workflow.nodes.idle-delay.data.label': 'Warten Sie noch eine Sekunde',
  'inactivity-assistance.workflow.nodes.idle-help.data.label': 'Newsletter-Anleitung',
  'inactivity-assistance.workflow.nodes.idle-help.data.config.content':
    '<style>[data-visual-dxp-popover="idle-help"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="idle-help"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="idle-help"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">✉️</span> Geben Sie Ihre E-Mail ein und verwenden Sie die Pfeiltaste, um zu abonnieren.</p>',
  'inactivity-assistance.workflow.nodes.idle-fallback.data.label': 'Allgemeine Browser-Hilfe',
  'inactivity-assistance.workflow.nodes.idle-fallback.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">In deinem eigenen Tempo</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Nimm dir Zeit</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Verwenden Sie die Seitennavigation, um weiter zu erkunden. Sie können diesen Tipp schließen, wann immer Sie möchten.</p>\n</div>',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-1.data.label':
    'Setup: Wo Hilfe erscheint',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-1.data.config.noteText':
    'Wählen Sie das Newsletterformular, neben dem die Hilfe erscheinen soll. Wenn das Formular fehlt, zeigt die Reise stattdessen eine allgemeine Nachricht an. Es wird nur überprüft, ob das Formular auf der Seite ist, nicht ob es sichtbar ist, korrekt ausgefüllt ist oder benutzt wird.',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-2.data.label':
    'Setup: Wenn Hilfe erscheint',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-2.data.config.noteText':
    'Die Besucheraktivität startet die 30-Sekunden-Wartezeit neu, so dass Hilfe nach einer weiteren ruhigen Zeit wieder erscheinen kann. Wenn das Formular gefunden wird, gibt es eine zusätzliche Sekunde, bevor Hilfe erscheint. Die Aktivität während dieser zusätzlichen Sekunde storniert die Nachricht nicht und das Formular muss immer noch auf der Seite sein.',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-overview.data.label':
    'Überblick zur Vorlage',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-overview.data.config.noteText':
    'Nach 30 Sekunden ohne Aktivität, bieten Newsletter-Anleitung, wenn das Formular vorhanden ist oder allgemeine Anleitung anderweitig.',
  'inactivity-assistance.workflow.edges.idle-check-to-idle-delay.label': 'Vordruck verfügbar',
  'inactivity-assistance.workflow.edges.idle-check-to-idle-fallback.label': 'Keine Form',
  'mobile-specific-messaging.name': 'Mobiles spezifisches Messaging',
  'mobile-specific-messaging.description':
    'Zeigen Sie eine kürzere Einführung auf Telefonen und eine detailliertere auf Computern.',
  'mobile-specific-messaging.workflow.name': 'Mobiles spezifisches Messaging',
  'mobile-specific-messaging.workflow.nodes.device-load.data.label': 'Seite geladen',
  'mobile-specific-messaging.workflow.nodes.device-check.data.label': 'Mobiles Gerät?',
  'mobile-specific-messaging.workflow.nodes.device-mobile.data.label': 'Mobile Nachricht',
  'mobile-specific-messaging.workflow.nodes.device-mobile.data.config.value':
    'Alltägliche Favoriten, bereit, unterwegs zu erkunden.',
  'mobile-specific-messaging.workflow.nodes.device-desktop.data.label': 'Desktop-Nachricht',
  'mobile-specific-messaging.workflow.nodes.device-desktop.data.config.value':
    'Werfen Sie einen genaueren Blick auf natürliche Materialien und durchdachte Details in unserer alltäglichen Kollektion.',
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-setup-1.data.label':
    'Setup: Telefon oder Computer',
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-setup-1.data.config.noteText':
    'Wählen Sie die Einleitung unter der Überschrift der Hauptseite und schreiben Sie eine Version für Telefone und eine andere für Computer. Die Reise verwendet Geräteinformationen aus dem Browser. Wenn Sie das Vorschaufenster schmaler machen, wird es nicht zu einem Telefon; Testen Sie es auch auf einem Telefon.',
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-overview.data.label':
    'Überblick zur Vorlage',
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-overview.data.config.noteText':
    'Zeigen Sie eine kürzere Einführung auf Telefonen und eine detailliertere auf Computern.',
  'mobile-specific-messaging.workflow.edges.device-check-to-device-mobile.label': 'Mobil',
  'mobile-specific-messaging.workflow.edges.device-check-to-device-desktop.label': 'Desktop',
  'segmented-onboarding.name': 'Segmentierte Fahrt an Bord',
  'segmented-onboarding.description':
    'Begrüßen Sie neue Besucher mit einer Anleitung basierend auf ihrem Kampagnenlink und denken Sie daran, dass die Anleitung angezeigt wurde, damit sie bei späteren Besuchen nicht wiederholt wird.',
  'segmented-onboarding.workflow.name': 'Segmentierte Fahrt an Bord',
  'segmented-onboarding.workflow.nodes.onboarding-entry.data.label': '1 · Erkennen Sie den Besuch',
  'segmented-onboarding.workflow.nodes.onboarding-guidance.data.label':
    '2 · Kontextbezogene Leitlinien',
  'segmented-onboarding.workflow.nodes.onboarding-record.data.label': '3 · Rekordlieferung',
  'segmented-onboarding.workflow.nodes.onboarding-load.data.label': 'Seite geladen',
  'segmented-onboarding.workflow.nodes.onboarding-seen.data.label': 'Vorherige Anleitung?',
  'segmented-onboarding.workflow.nodes.onboarding-return.data.label': 'Willkommen zurück',
  'segmented-onboarding.workflow.nodes.onboarding-return.data.config.value':
    'Willkommen zurück. Ihre Sammlung ist bereit zu erkunden.',
  'segmented-onboarding.workflow.nodes.onboarding-entry-note.data.label':
    'Setup: Die Reise verstehen',
  'segmented-onboarding.workflow.nodes.onboarding-entry-note.data.config.noteText':
    'Die Felder gruppieren die Reise in Etappen: Erkennen eines Besuchers, Zeigen von Anleitungen und Aufzeichnen. Diese Notizen erklären die Schritte und führen keine Aktionen aus. Um als neuer Besucher erneut zu testen, löschen Sie die gespeicherten Daten für diese Website in Ihren Browsereinstellungen.',
  'segmented-onboarding.workflow.nodes.onboarding-campaign.data.label': 'Onboarding-Kampagne?',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-copy.data.label': 'Onboarding-Nachricht',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-copy.data.config.value':
    'Willkommen bei Ihrem Onboarding. Beginnen Sie mit der Kollektion und lernen Sie Atelier kennen.',
  'segmented-onboarding.workflow.nodes.onboarding-default-copy.data.label': 'Entdeckungsmeldung',
  'segmented-onboarding.workflow.nodes.onboarding-default-copy.data.config.value':
    'Willkommen. Entdecken Sie natürliche Materialien und durchdachte Details.',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-delay.data.label':
    'Setzen Sie sich für 1,5 Sekunden ein',
  'segmented-onboarding.workflow.nodes.onboarding-default-delay.data.label':
    'Setzen Sie sich für 2 Sekunden ein',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-help.data.label':
    'Entdecken Sie Ihr Onboarding',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-help.data.config.content':
    '<style>[data-visual-dxp-popover="onboarding-campaign-help"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="onboarding-campaign-help"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="onboarding-campaign-help"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">🌿</span> Beginnen Sie hier, um die Sammlung zu erkunden.</p>',
  'segmented-onboarding.workflow.nodes.onboarding-default-help.data.label':
    'Beginnen Sie mit der Sammlung',
  'segmented-onboarding.workflow.nodes.onboarding-default-help.data.config.content':
    '<style>[data-visual-dxp-popover="onboarding-default-help"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="onboarding-default-help"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="onboarding-default-help"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">🌿</span> Durchsuchen Sie alle Objekte in der Sammlung.</p>',
  'segmented-onboarding.workflow.nodes.onboarding-guidance-note.data.label':
    'Setup: Auswählen des Seiteninhalts',
  'segmented-onboarding.workflow.nodes.onboarding-guidance-note.data.config.noteText':
    'Testen Sie die Seite mit und ohne ?utm_campaign=onboarding am Ende der Adresse, um beide Willkommenspfade zu sehen. Die Schaltfläche und der Abschnitt müssen sich immer noch auf der Seite befinden, wenn jeder Warteschritt endet.',
  'segmented-onboarding.workflow.nodes.onboarding-event.data.label':
    'Aufzeichnungsführung angezeigt',
  'segmented-onboarding.workflow.nodes.onboarding-cookie.data.label':
    'Ablieferung des Zeichens vollständig',
  'segmented-onboarding.workflow.nodes.onboarding-record-note.data.label':
    'Setup: Wo man Anleitung aufzeichnet',
  'segmented-onboarding.workflow.nodes.onboarding-record-note.data.config.noteText':
    'Diese Reise sendet eine Nachricht, um aufzuzeichnen, dass die Anleitung angezeigt wurde. Die Beispieldienstadresse funktioniert nicht. Bevor Sie sie verwenden, bitten Sie Ihr Website-Team, sie durch eine Arbeitsadresse zu ersetzen und überprüfen Sie, ob die Website Nachrichten dorthin senden kann.',
  'segmented-onboarding.workflow.nodes.onboarding-marker-note.data.label':
    'Setup: Erinnerung an gezeigte Anleitung',
  'segmented-onboarding.workflow.nodes.onboarding-marker-note.data.config.noteText':
    'Während dieser Zeit überspringt diese Reise die Anleitung und sendet keine neue Aufzeichnung. Andernfalls wählt sie eine Begrüßung basierend auf dem Kampagnenlink und sendet eine Nachricht, dass die Anleitung erschienen ist.',
  'segmented-onboarding.workflow.nodes.onboarding-completion-note.data.label':
    'Setup: Was fertig ist bedeutet',
  'segmented-onboarding.workflow.nodes.onboarding-completion-note.data.config.noteText':
    'Beendet bedeutet, dass der Seitentext geändert wurde, die Anleitung erschien und die Reise versuchte, einen Datensatz zu senden. Es bedeutet nicht, dass der Besucher ihn gelesen, angeklickt, angemeldet oder etwas gekauft hat. Der Browser erinnert sich an den Abschluss, auch wenn der Datensatz vom Empfangsdienst nicht gesendet oder gespeichert werden konnte.',
  'segmented-onboarding.workflow.nodes.segmented-onboarding-overview.data.label':
    'Überblick zur Vorlage',
  'segmented-onboarding.workflow.nodes.segmented-onboarding-overview.data.config.noteText':
    'Begrüßen Sie neue Besucher mit einer Anleitung basierend auf ihrem Kampagnenlink und denken Sie daran, dass die Anleitung angezeigt wurde, damit sie bei späteren Besuchen nicht wiederholt wird.',
  'segmented-onboarding.workflow.edges.onboarding-seen-to-onboarding-return.label': 'Rückkehr',
  'segmented-onboarding.workflow.edges.onboarding-seen-to-onboarding-campaign.label':
    'Erste Anleitung',
  'segmented-onboarding.workflow.edges.onboarding-campaign-to-onboarding-campaign-copy.label':
    'Onboarding',
  'segmented-onboarding.workflow.edges.onboarding-campaign-to-onboarding-default-copy.label':
    'Sonstige Besucher',
  'satisfaction-survey.name': 'Zufriedenheitserhebung',
  'satisfaction-survey.description':
    'Fragen Sie Besucher, die es noch nicht gesehen haben, eine kurze Zufriedenheitsumfrage in einem Popover, senden Sie die Antworten an eine API und antworten Sie je nach Feedback mit einem Dankeschön oder einer Support-Nachricht.',
  'satisfaction-survey.workflow.name': 'Zufriedenheitserhebung',
  'satisfaction-survey.workflow.nodes.survey-trigger.data.label': 'Seite besucht',
  'satisfaction-survey.workflow.nodes.survey-seen-check.data.label': 'Umfrage bereits gesehen?',
  'satisfaction-survey.workflow.nodes.survey-seen-cookie.data.label':
    'Erinnern Sie sich an die Umfrage gesehen',
  'satisfaction-survey.workflow.edges.survey-seen-check-to-survey-delay.label':
    'Noch nicht gesehen',
  'satisfaction-survey.workflow.nodes.survey-delay.data.label':
    'Geben Sie den Besuchern einen Moment',
  'satisfaction-survey.workflow.nodes.survey-popover.data.label': 'Zufriedenheitserhebung',
  'satisfaction-survey.workflow.nodes.survey-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Schnelle Frage</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.2;letter-spacing:-0.5px;color:#353b32">Wie läuft Ihr Besuch?</h2>\n  <form style="margin:0">\n    <fieldset style="margin:0;padding:0;border:0;min-width:0">\n      <legend style="padding:0;margin:0 0 10px;font-size:13px;line-height:1.6;color:#626b59">Wählen Sie eine Antwort.</legend>\n      <label style="display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:12px 14px;border:1px solid #dedfd4;border-radius:2px;background:#fff;font-size:13px;line-height:1.5;cursor:pointer"><input type="radio" name="satisfaction" value="positive" required style="margin:0;accent-color:#697856"><span><span aria-hidden="true">😊 </span>Gut - ich habe gefunden, was ich brauchte</span></label>\n      <label style="display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:12px 14px;border:1px solid #dedfd4;border-radius:2px;background:#fff;font-size:13px;line-height:1.5;cursor:pointer"><input type="radio" name="satisfaction" value="negative" required style="margin:0;accent-color:#697856"><span><span aria-hidden="true">🙁 </span>Nicht toll - etwas ist schief gelaufen</span></label>\n    </fieldset>\n    <label style="display:block;margin:16px 0 0;font-size:13px;line-height:1.6;color:#626b59">Etwas hinzuzufügen? (optional)<textarea name="comment" rows="3" maxlength="500" placeholder="Please don’t include personal details." style="display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:10px 12px;border:1px solid #dedfd4;border-radius:2px;background:#fff;color:#353b32;font:13px/1.5 Arial,Helvetica,sans-serif;resize:vertical"></textarea></label>\n    <button type="submit" style="display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;box-sizing:border-box;min-height:44px;margin-top:20px;padding:13px 16px;border:0;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;text-align:left;text-decoration:none;cursor:pointer"><span>Senden Sie Feedback</span><span aria-hidden="true">→</span></button>\n  </form>\n</div>',
  'satisfaction-survey.workflow.nodes.survey-select.data.label': 'Wählen Sie die Antwort',
  'satisfaction-survey.workflow.nodes.survey-check.data.label': 'Positives Feedback?',
  'satisfaction-survey.workflow.nodes.survey-thanks.data.label': 'Vielen Dank an den Besucher',
  'satisfaction-survey.workflow.nodes.survey-thanks.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Feedback erhalten</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.2;letter-spacing:-0.5px;color:#353b32">Vielen Dank! Wir haben dein Feedback bekommen</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Es hilft uns, Atelier für alle besser zu machen.</p>\n</div>',
  'satisfaction-survey.workflow.nodes.survey-support.data.label': 'Angebotsunterstützung',
  'satisfaction-survey.workflow.nodes.survey-support.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Es tut uns leid</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:23px;font-weight:400;line-height:1.2;letter-spacing:-0.5px;color:#353b32">Lassen Sie uns wissen, was schief gelaufen ist <a href="mailto:support@example.test" style="color:#697856">support@example.test</a></h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Erzählen Sie uns, was passiert ist, und wir helfen Ihnen, es zu korrigieren.</p>\n  <a href="mailto:support@example.test" style="display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;box-sizing:border-box;min-height:44px;margin-top:20px;padding:13px 16px;border:0;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;text-align:left;text-decoration:none;cursor:pointer"><span>E-Mail-Unterstützung</span><span aria-hidden="true">↗</span></a>\n</div>',
  'satisfaction-survey.workflow.nodes.survey-send.data.label': 'Feedback an die API senden',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-1.data.label':
    'Setup: Wann zu fragen',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-1.data.config.noteText':
    'Wiederkehrende Besucher, die die Umfrage bereits gesehen haben, überspringen sie. Kurz bevor die Umfrage erscheint, 3 Sekunden nachdem die Seite geladen wurde, erinnert sich der Browser 365 Tage lang daran, dass sie angezeigt wurde (Cookie dxp_survey_seen=gesehen), auch wenn der Besucher nie antwortet. Wenn Cookies blockiert sind, stoppt die Reise dort und die Umfrage wird nicht angezeigt, so dass sie nicht auf jeder Seite wieder angezeigt werden kann. Test-Workflow speichert Cookies im Speicher und löscht sie, wenn Sie den Workflow neu starten, also starten Sie neu, um die Umfrage erneut zu sehen. Auf Ihrer Website löschen Sie das dxp_survey_seen-Cookie, um es wieder zu sehen.',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-2.data.label':
    'Setup: Umfragefragen',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-2.data.config.noteText':
    'Bearbeiten Sie den Wortlaut im Popover-Editor. Die Reise wartet hier, bis der Besucher das Formular absendet; der Browser sendet es nie ab. Die Antworten werden zu Daten für die nächsten Schritte: Zufriedenheit ist "positiv" oder "negativ" und Kommentar ist der optionale Text. Behalten Sie diese Namen und Werte oder aktualisieren Sie die Bedingung und die Anforderung, dass sie übereinstimmen. Das Schließen der Umfrage ohne Antwort beendet die Reise.',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-3.data.label':
    'Setup: Wo Feedback gesendet wird',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-3.data.config.noteText':
    'Die Anfrage sendet {"Zufriedenheit": ..., "Kommentar": ...} als JSON. Die Beispieldienstadresse funktioniert nicht. Ersetzen Sie sie durch eine Adresse, die POST-Anfragen von Ihrer Website (CORS) akzeptiert. Kommentare sind freier Text: Sagen Sie den Besuchern, wie Feedback verwendet wird, und fragen Sie nicht nach persönlichen Daten.',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-4.data.label':
    'Setup: Antworten auf Feedback',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-4.data.config.noteText':
    'Wählen Sie die Antwort wählt Zufriedenheit aus den Umfragedaten; eine fehlende Antwort wird zu leerem Text. Die Bedingung prüft, ob sie positiv ist: true danke dem Besucher, und alles andere zeigt die Support-Nachricht. Ersetzen Sie support@example.test durch Ihre Support-Adresse in diesem Popover.',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-overview.data.label':
    'Überblick zur Vorlage',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-overview.data.config.noteText':
    'Fragen Sie Besucher, die es noch nicht gesehen haben, eine kurze Zufriedenheitsumfrage in einem Popover, senden Sie die Antworten an eine API und antworten Sie je nach Feedback mit einem Dankeschön oder einer Support-Nachricht.',
  'satisfaction-survey.workflow.edges.survey-popover-to-survey-select.label': 'Antworten',
  'satisfaction-survey.workflow.edges.survey-popover-to-survey-send.label': 'Antworten',
  'satisfaction-survey.workflow.edges.survey-check-to-survey-thanks.label': 'Positiv',
  'satisfaction-survey.workflow.edges.survey-check-to-survey-support.label': 'Negativ',
} satisfies PresetMessages;
