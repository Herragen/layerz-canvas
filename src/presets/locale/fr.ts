import type { PresetMessages } from './en';

export const frenchPresetMessages = {
  'headline-experiment.name': "Expérience en tête d'affiche",
  'headline-experiment.description':
    'Divisez les visiteurs entre deux titres de héros avec une expérience de 50/50.',
  'headline-experiment.overview': 'Présentation du modèle',
  'headline-experiment.load': 'Page visitée',
  'headline-experiment.split': 'Trafic de gros titres divisé',
  'headline-experiment.a': "A: L'essentiel quotidien",
  'headline-experiment.b': 'B: Conception réfléchie',
  'headline-experiment.value-a': "L'essentiel quotidien, rendu extraordinaire.",
  'headline-experiment.value-b': 'Un design réfléchi pour votre façon de vivre.',
  'headline-experiment.setup': 'Configuration: Headlines et la circulation',
  'headline-experiment.instructions':
    'Choisissez le titre de votre héros dans les deux nœuds Personnalisez les pages et personnalisez chaque titre. Ajustez la fraction Experiment pour contrôler le pourcentage attribué à A; le reste va à B. Seulement la branche sélectionnée fonctionne. Chaque navigateur conserve sa variante assignée lors de futures visites lorsque le stockage local est disponible.',
  'headline-experiment.testing': 'Configuration : Essayez les deux variantes',
  'headline-experiment.testing-instructions':
    "Les missions utilisent la clé dxp_headline_experiment dans le stockage local. Pour essayer A, définissez le split à 100%; pour B, définissez-le à 0%. Utilisez une nouvelle clé d'expérience pour chaque test et redémarrez l'aperçu. Restaurer 50% et une clé partagée avant publication. L'analytique est désactivée; configurer GA4 dans le nœud Experiment pour mesurer les résultats.",
  'headline-experiment.edge-a': 'Variante A',
  'headline-experiment.edge-b': 'Variante B',
  'complexity.beginner': 'débutant',
  'complexity.intermediate': 'intermédiaire',
  'complexity.advanced': 'avancé',
  'contextual-support.name': "Soutien contextuel par heures d'ouverture",
  'contextual-support.description':
    "Passez en revue Aide pour révéler le chat de support de démonstration pendant les heures d'ouverture du lundi au vendredi ou afficher un message hors ligne en dehors d'eux, y compris les week-ends.",
  'contextual-support.workflow.name': "Soutien contextuel par heures d'ouverture",
  'contextual-support.workflow.nodes.support-hover.data.label': "Survolez l'aide",
  'contextual-support.workflow.nodes.support-weekdays.data.label':
    'Journées de soutien en semaine (UTC)',
  'contextual-support.workflow.edges.support-weekdays-to-support-hours.label': 'Jour de semaine',
  'contextual-support.workflow.edges.support-weekdays-to-support-offline.label': 'Fin de semaine',
  'contextual-support.workflow.nodes.support-hours.data.label': 'Heures de soutien (UTC)',
  'contextual-support.workflow.nodes.support-online.data.label': 'Centre de soutien',
  'contextual-support.workflow.nodes.support-offline.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere"><div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;letter-spacing:-1px">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px">®</span></span></div><p style="margin:22px 0 12px;font-size:10px;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Ici pour aider</p><h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15">Nous reviendrons bientôt.</h2><p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Nos heures d\'assistance sont 09:00–17:00 UTC, lundi–vendredi. Veuillez visiter à nouveau pendant ces heures. En attendant, explorez la collection à votre propre rythme.</p><a href="#collection" style="display:inline-block;margin-top:22px;padding:12px 20px;background:#697856;color:#fff;border-radius:6px;text-decoration:none;font-size:13px">Explorez la collection</a></div>',
  'contextual-support.workflow.nodes.support-offline.data.label': 'Heures de soutien extérieures',
  'contextual-support.workflow.nodes.support-trigger-note.data.config.noteText':
    "Choisissez le lien Aide qui commence ce voyage. Dans la démo, déplacez la souris sur Aide dans le pied de page pour afficher le chat pendant les heures d'ouverture du lundi au vendredi ou un message en dehors d'eux, y compris les week-ends.",
  'contextual-support.workflow.nodes.support-trigger-note.data.label':
    "Configuration : lien d'aide",
  'contextual-support.workflow.nodes.support-hours-note.data.config.noteText':
    "La démo offre un chat du lundi au vendredi de 09:00 à 17:00 UTC, une heure de référence mondiale. La dernière minute sélectionnée est incluse: 16:59 signifie qu'il ferme à 17:00. Mettre à jour le message sélectionné en semaine, heures, et loin ensemble. Conserver les deux conditions dans le même fuseau horaire. L'heure locale signifie le fuseau horaire du visiteur.",
  'contextual-support.workflow.nodes.support-hours-note.data.label':
    "Configuration : Heures d'ouverture",
  'contextual-support.workflow.nodes.support-embed-note.data.config.noteText':
    'La démo révèle une icône de chat. Cliquez dessus pour ouvrir une conversation exemple; aucun agent de support ne reçoit ces messages. Pour votre site Web, demandez à votre équipe de site Web de connecter votre propre outil de chat. Mettez à jour le message absent et son lien de collecte.',
  'contextual-support.workflow.nodes.support-embed-note.data.label':
    'Configuration : Support du chat',
  'contextual-support.workflow.nodes.contextual-support-overview.data.config.noteText':
    "Passez en revue Aide pour révéler le chat de support de démonstration pendant les heures d'ouverture du lundi au vendredi ou afficher un message hors ligne en dehors d'eux, y compris les week-ends.",
  'contextual-support.workflow.nodes.contextual-support-overview.data.label':
    'Présentation du modèle',
  'contextual-support.workflow.edges.support-hours-to-support-online.label': 'Ouvrir',
  'contextual-support.workflow.edges.support-hours-to-support-offline.label': 'Fermé',
  'welcome-journey.name': 'Voyage de bienvenue',
  'welcome-journey.description':
    "Lorsque la page s'ouvre, vérifiez si le visiteur a reçu le cadeau de bienvenue. Attendez un moment avant de montrer le cadeau, ou bien accueillez les visiteurs de retour dans la rubrique de la newsletter.",
  'welcome-journey.welcome': 'Page visitée',
  'welcome-journey.pause': 'Donnez-lui un moment.',
  'welcome-journey.check': 'Vous avez déjà reçu le cadeau ?',
  'welcome-journey.offer': 'Un petit cadeau de bienvenue',
  'welcome-journey.cookie': 'Souvenez-vous du cadeau de bienvenue',
  'welcome-journey.update': 'Bienvenue.',
  'welcome-journey.value': "C'est ravi de vous revoir.",
  'welcome-journey.true': 'Cadeau déjà montré',
  'welcome-journey.false': 'Premier cadeau de bienvenue',
  'welcome-journey.overview': 'Présentation du modèle',
  'welcome-journey.setup': 'Configuration : Message de bienvenue et contenu de la page',
  'welcome-journey.instructions':
    "Choisissez le titre de la newsletter sur votre site Web et personnalisez le message de bienvenue. Mettez à jour l'offre de bienvenue, le code de réduction et le lien de collection avant de publier. Le trajet vérifie le cookie sur chaque page d'ouverture ou de rechargement et attend seulement 1,5 secondes avant d'afficher le cadeau. Après avoir montré le cadeau, il définit dxp_welcome_gift=shown pendant 30 jours.",
  'welcome-journey.content':
    '<div style="padding:28px;font-family:system-ui;color:#203a30"><span style="font-size:11px;letter-spacing:2px;color:#277457">Une petite chose pour toi</span><h2 style="font-size:29px;line-height:1.15;font-weight:500;margin:14px 0">Les bonnes choses commencent ici.</h2><p style="color:#6b7770;line-height:1.6">Bienvenue à Atelier. Profitez de 15% de rabais sur votre première commande avec code <strong>Bonjour15.</strong>.</p><a href="#collection" style="display:inline-block;background:#267456;color:white;padding:12px 20px;text-decoration:none;border-radius:6px;margin-top:8px">Trouvez votre préféré quotidien</a></div>',
  'blank.name': 'Vide',
  'blank.description': 'Commencez par une toile vide et créez votre propre workflow.',
  'bounded-cta-attention.name': "Séquence d'attention Bounded CTA",
  'bounded-cta-attention.description':
    "Après que quelqu'un ait cliqué sur le bouton principal de la boutique, mettez en évidence le titre de la collection trois fois et montrez un dernier conseil.",
  'bounded-cta-attention.workflow.name': "Séquence d'attention Bounded CTA",
  'bounded-cta-attention.workflow.nodes.attention-click.data.label':
    'Cliquez sur la collection CTA',
  'bounded-cta-attention.workflow.nodes.attention-loop.data.label': 'Répéter trois fois',
  'bounded-cta-attention.workflow.nodes.attention-add.data.label':
    'Destination de mise en évidence',
  'bounded-cta-attention.workflow.nodes.attention-on.data.label': 'Maintenez 600 ms',
  'bounded-cta-attention.workflow.nodes.attention-remove.data.label': 'Supprimer le point fort',
  'bounded-cta-attention.workflow.nodes.attention-off.data.label': 'Repos pour 600 ms',
  'bounded-cta-attention.workflow.nodes.attention-done.data.label': 'La collecte est prête',
  'bounded-cta-attention.workflow.nodes.attention-done.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">La collection quotidienne</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Explorez à votre rythme</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Le titre de la collection a été mis en évidence trois fois. Regardez de plus près tout objet qui attire votre attention.</p>\n</div>',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-1.data.label':
    'Configuration: Aspect en surbrillance',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-1.data.config.noteText':
    "La démo met en évidence le cap de la collection après que quelqu'un clique sur Shop maintenant. Choisissez le bouton et le cap pour votre site Web. Demandez à votre équipe de site Web d'ajouter le même effet de contour; il a besoin d'un style de site Web nommé dxp-cta-attention.",
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-2.data.label':
    'Configuration : Répétez le point fort',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-2.data.config.noteText':
    "La séquence de sursauts se répète trois fois, en prenant 3,6 secondes au total, puis affiche la pointe finale. Gardez la dernière étape d'attente dans la séquence sans connexion sortante. La répétition contrôle déjà quand répéter et quand terminer.",
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-3.data.label':
    'Configuration : Lorsque le point culminant se termine',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-setup-3.data.config.noteText':
    "Finition signifie seulement que la séquence de surpoint a pris fin; cela ne signifie pas que le visiteur l'a remarqué. Cliquer à nouveau peut commencer une autre séquence avant les premières fins. Si vous arrêtez le voyage tôt, le surpoint peut rester visible; demandez à votre équipe de site Web de l'effacer au besoin.",
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-overview.data.label':
    'Présentation du modèle',
  'bounded-cta-attention.workflow.nodes.bounded-cta-attention-overview.data.config.noteText':
    "Après que quelqu'un ait cliqué sur le bouton principal de la boutique, mettez en évidence le titre de la collection trois fois et montrez un dernier conseil.",
  'bounded-cta-attention.workflow.edges.attention-loop-to-attention-add.label': 'Répéter le corps',
  'bounded-cta-attention.workflow.edges.attention-loop-to-attention-done.label':
    'Après les deux répétitions',
  'campaign-headline.name': 'Titre de la campagne',
  'campaign-headline.description':
    "Afficher le cap d'une campagne pendant les dates sélectionnées. Gardez le cap habituel en dehors de ces dates.",
  'campaign-headline.workflow.name': 'Titre de la campagne',
  'campaign-headline.workflow.nodes.headline-load.data.label': 'Page chargée',
  'campaign-headline.workflow.nodes.headline-day.data.label': 'Semaine de campagne (UTC)?',
  'campaign-headline.workflow.nodes.headline-update.data.label': 'Afficher le titre de la campagne',
  'campaign-headline.workflow.nodes.headline-update.data.config.value':
    'Une nouvelle saison de favoris quotidiens.',
  'campaign-headline.workflow.nodes.campaign-headline-setup-1.data.label':
    'Configuration : dates de la campagne',
  'campaign-headline.workflow.nodes.campaign-headline-setup-1.data.config.noteText':
    'Choisissez le premier et dernier jour de votre campagne. Les dates proposées couvrent du lundi au dimanche de la semaine en cours en UTC, un temps de référence mondial.',
  'campaign-headline.workflow.nodes.campaign-headline-setup-2.data.label':
    'Configuration : en-tête de page',
  'campaign-headline.workflow.nodes.campaign-headline-setup-2.data.config.noteText':
    "Choisissez l'en-tête de page principale pour remplacer et écrire votre message de campagne. Le remplacer peut supprimer le formatage spécial dans l'en-tête. En dehors des dates de campagne, la page reste telle qu'elle est.",
  'campaign-headline.workflow.nodes.campaign-headline-overview.data.label':
    'Présentation du modèle',
  'campaign-headline.workflow.nodes.campaign-headline-overview.data.config.noteText':
    "Afficher le cap d'une campagne pendant les dates sélectionnées. Gardez le cap habituel en dehors de ces dates.",
  'campaign-headline.workflow.edges.headline-day-to-headline-update.label': 'Semaine de campagne',
  'campaign-url-personalization.name': 'Personnalisation de la campagne URL',
  'campaign-url-personalization.description':
    "Montrez un accueil spécial aux visiteurs arrivant par le lien de la campagne de vente d'été, et un message standard à tous les autres.",
  'campaign-url-personalization.workflow.name': 'Personnalisation de la campagne URL',
  'campaign-url-personalization.workflow.nodes.campaign-load.data.label': 'Page chargée',
  'campaign-url-personalization.workflow.nodes.campaign-check.data.label':
    "Campagne de vente d'été ?",
  'campaign-url-personalization.workflow.nodes.campaign-matched.data.label': 'Message de campagne',
  'campaign-url-personalization.workflow.nodes.campaign-matched.data.config.value':
    "Bienvenue à la vente d'été: objets réfléchis pour les matins plus lents.",
  'campaign-url-personalization.workflow.nodes.campaign-default.data.label': 'Message par défaut',
  'campaign-url-personalization.workflow.nodes.campaign-default.data.config.value':
    'Découvrez des objets réfléchis pour la vie quotidienne.',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-1.data.label':
    'Configuration : lien de campagne',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-1.data.config.noteText':
    'Pour essayer la démo, ajoutez ?utm_campaign=summer-sale à la fin de son adresse de page. Cette partie du lien identifie la campagne. Changez le nom et la valeur de la campagne pour correspondre à vos propres liens, y compris les lettres majuscules et minuscules.',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-2.data.label':
    'Configuration : Page à prévisualiser',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-setup-2.data.config.noteText':
    "Ce trajet modifie l'introduction ci-dessous l'en-tête de la page principale. Choisissez le texte à modifier sur votre site Web et définissez l'adresse de la page que vous souhaitez prévisualiser.",
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-overview.data.label':
    'Présentation du modèle',
  'campaign-url-personalization.workflow.nodes.campaign-url-personalization-overview.data.config.noteText':
    "Montrez un accueil spécial aux visiteurs arrivant par le lien de la campagne de vente d'été, et un message standard à tous les autres.",
  'campaign-url-personalization.workflow.edges.campaign-check-to-campaign-matched.label':
    'Comparatif de campagne',
  'campaign-url-personalization.workflow.edges.campaign-check-to-campaign-default.label':
    'Par défaut',
  'click-to-open-help.name': "Appeler l'attention sur le bulletin d'information",
  'click-to-open-help.description':
    "Attirez l'attention sur le bulletin d'information sur le chargement de la page en montrant un popover à côté du formulaire d'inscription seulement lorsque le formulaire existe.",
  'click-to-open-help.workflow.name': "Appeler l'attention sur le bulletin d'information",
  'click-to-open-help.workflow.nodes.help-load.data.label': 'Page chargée',
  'click-to-open-help.workflow.nodes.help-check.data.label': 'Le formulaire de bulletin existe',
  'click-to-open-help.workflow.nodes.help-popover.data.label': 'Aide à la newsletter',
  'click-to-open-help.workflow.nodes.help-popover.data.config.content':
    '<style>[data-visual-dxp-popover="help-popover"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="help-popover"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="help-popover"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">✉️</span> Entrez votre courriel, puis sélectionnez la flèche pour vous abonner.</p>',
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-1.data.label':
    "Configuration : Vérification du formulaire de lettre d'information",
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-1.data.config.noteText':
    "Sur la charge de page, l'état vérifie si le formulaire #newsletter existe. Si c'est le cas, la vraie branche ouvre le popover; sinon, le flux se termine. Réglez le sélecteur de condition et l'ancre popover sur le même formulaire de newsletter sur votre site.",
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-2.data.label':
    'Configuration : Message de la newsletter',
  'click-to-open-help.workflow.nodes.click-to-open-help-setup-2.data.config.noteText':
    "Modifiez le message popover pour attirer l'attention sur votre newsletter et expliquer ses conditions d'inscription. Le message apparaît automatiquement lorsque le formulaire existe; il ne s'inscrit à personne ou ne confirme pas un abonnement.",
  'click-to-open-help.workflow.nodes.click-to-open-help-overview.data.label':
    'Présentation du modèle',
  'click-to-open-help.workflow.nodes.click-to-open-help-overview.data.config.noteText':
    "Attirez l'attention sur le bulletin d'information sur le chargement de la page en montrant un popover à côté du formulaire d'inscription seulement lorsque le formulaire existe.",
  'click-to-open-help.workflow.edges.help-check-to-help-popover.label': 'La forme existe',
  'delayed-welcome.name': 'Mot de bienvenue retardé',
  'delayed-welcome.description':
    "Donnez aux visiteurs deux secondes pour s'installer avant un petit message de bienvenue.",
  'delayed-welcome.workflow.name': 'Mot de bienvenue retardé',
  'delayed-welcome.workflow.nodes.welcome-load.data.label': 'Page chargée',
  'delayed-welcome.workflow.nodes.welcome-delay.data.label': 'Attendez deux secondes',
  'delayed-welcome.workflow.nodes.welcome-popover.data.label': 'Bienvenue à Atelier',
  'delayed-welcome.workflow.nodes.welcome-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Bienvenue à Atelier</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Faites comme chez vous.</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Explorez les objets considérés pour la vie quotidienne, à votre propre rythme.</p>\n  <a href="#collection" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Parcourir la collection</span><span aria-hidden="true">↗</span></a>\n</div>',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-1.data.label':
    'Configuration : message de bienvenue',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-1.data.config.noteText':
    "Mettre à jour le message d'accueil et choisir où son lien devrait amener les visiteurs. Dans la démo, il mène à la section de collection.",
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-2.data.label':
    'Configuration : Combien de fois il apparaît',
  'delayed-welcome.workflow.nodes.delayed-welcome-setup-2.data.config.noteText':
    "L'accueil apparaît chaque fois que quelqu'un ouvre ou recharge la page. Il peut réapparaître lors de visites ultérieures.",
  'delayed-welcome.workflow.nodes.delayed-welcome-overview.data.label': 'Présentation du modèle',
  'delayed-welcome.workflow.nodes.delayed-welcome-overview.data.config.noteText':
    "Donnez aux visiteurs deux secondes pour s'installer avant un petit message de bienvenue.",
  'engaged-reader-invitation.name': 'Invitation de lecteur engagé',
  'engaged-reader-invitation.description':
    'Invitez les visiteurs qui parcourent 70 % de la page à explorer le bulletin.',
  'engaged-reader-invitation.workflow.name': 'Invitation de lecteur engagé',
  'engaged-reader-invitation.workflow.nodes.reader-scroll.data.label': "Faites défiler jusqu'à 70%",
  'engaged-reader-invitation.workflow.nodes.reader-popover.data.label': "Un peu d'inspiration",
  'engaged-reader-invitation.workflow.nodes.reader-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Le journal Atelier</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Vous appréciez la collection ?</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Trouvez des histoires occasionnelles et de nouveaux objets dans notre newsletter.</p>\n  <a href="#newsletter" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Explorez la newsletter</span><span aria-hidden="true">↗</span></a>\n</div>',
  'engaged-reader-invitation.workflow.nodes.reader-cookie.data.label': 'Invitation enregistrée',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-1.data.label':
    'Configuration: défilement et destination',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-1.data.config.noteText':
    "Testez sur une page assez longue pour faire défiler vers le bas. L'invitation apparaît après que le visiteur défile jusqu'à 70% de la distance de défilement disponible. Choisissez où son lien devrait mener; la démo utilise la section de bulletin.",
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-2.data.label':
    "Configuration : Se souvenir de l'invitation",
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-setup-2.data.config.noteText':
    "Le navigateur se souvient pendant 7 jours que l'invitation est apparue. Cela ne signifie pas que le visiteur s'est inscrit, et il n'empêche pas l'invitation d'apparaître après l'ouverture de la page.",
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-overview.data.label':
    'Présentation du modèle',
  'engaged-reader-invitation.workflow.nodes.engaged-reader-invitation-overview.data.config.noteText':
    'Invitez les visiteurs qui parcourent 70 % de la page à explorer le bulletin.',
  'exit-intent-offer.name': "Offre d'intention de sortie",
  'exit-intent-offer.description':
    "Afficher un rappel d'expédition lorsque la souris quitte le haut de la page, à moins qu'elle ne soit déjà apparue pendant cette session de navigation.",
  'exit-intent-offer.workflow.name': "Offre d'intention de sortie",
  'exit-intent-offer.workflow.nodes.exit-trigger.data.label': 'Pointeur feuilles en haut',
  'exit-intent-offer.workflow.nodes.exit-check.data.label': 'Offre déjà montrée ?',
  'exit-intent-offer.workflow.nodes.exit-popover.data.label': 'Avant de partir',
  'exit-intent-offer.workflow.nodes.exit-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Une livraison réfléchie</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Une livraison réfléchie</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Livraison gratuite sur les commandes de plus de 75 €. Jetez un coup d\'œil à chaque fois que vous êtes prêt.</p>\n  <a href="#collection" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Retour à la collection</span><span aria-hidden="true">↗</span></a>\n</div>',
  'exit-intent-offer.workflow.nodes.exit-cookie.data.label': 'Rappelez-vous pour cette session',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-1.data.label':
    "Configuration: Détails de l'offre",
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-1.data.config.noteText':
    "Remplacez l'offre d'expédition par la vôtre et vérifiez ses termes avant de l'utiliser. Choisissez où le lien d'offre devrait mener; les liens de démonstration à la collection.",
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-2.data.label':
    "Configuration : Afficher l'offre une fois",
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-2.data.config.noteText':
    "Le navigateur se souvient que l'offre est apparue pour la session de navigation actuelle et le saute ensuite. Pour le tester à nouveau, effacer les données enregistrées pour ce site Web dans les paramètres de votre navigateur.",
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-3.data.label':
    "Configuration : Quand quelqu'un peut partir",
  'exit-intent-offer.workflow.nodes.exit-intent-offer-setup-3.data.config.noteText':
    "Le voyage commence lorsque la souris quitte le bord supérieur de la page. Il peut commencer une fois que le voyage est chargé. Il ne détecte pas quelqu'un en utilisant le bouton Back sur un téléphone.",
  'exit-intent-offer.workflow.nodes.exit-intent-offer-overview.data.label':
    'Présentation du modèle',
  'exit-intent-offer.workflow.nodes.exit-intent-offer-overview.data.config.noteText':
    "Afficher un rappel d'expédition lorsque la souris quitte le haut de la page, à moins qu'elle ne soit déjà apparue pendant cette session de navigation.",
  'exit-intent-offer.workflow.edges.exit-check-to-exit-popover.label': 'Non encore montré',
  'guided-website-tour.name': 'Visite guidée du site',
  'guided-website-tour.description':
    "Bienvenue pour la première fois les visiteurs avec une courte visite guidée du site. Il n'apparaît qu'une fois par navigateur, que le visiteur termine la visite ou la ferme.",
  'guided-website-tour.workflow.name': 'Visite guidée du site',
  'guided-website-tour.workflow.nodes.tour-trigger.data.label': 'Page visitée',
  'guided-website-tour.workflow.nodes.tour-check.data.label': 'Tour déjà montré ?',
  'guided-website-tour.workflow.nodes.tour-cookie.data.label':
    'Souvenez-vous que la tournée a été vue',
  'guided-website-tour.workflow.nodes.guided-tour.data.label': 'Visite du site Web',
  'guided-website-tour.workflow.steps.welcome.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #f8f6f1 !important; border-color: #dedfd4 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { border-radius: 2px !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="done"] { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="previous"] { background: transparent !important; border-color: #c9ccbd !important; color: #353b32 !important; }</style><div style="color:#353b32;font-family:Arial,Helvetica,sans-serif;overflow-wrap:anywhere">\n  <div style="padding:0 0 14px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:20px 0 10px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Une visite rapide</p>\n  <h2 style="margin:0 0 12px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.15;letter-spacing:-0.6px;color:#353b32">Bienvenue à Atelier</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Laissez-nous vous montrer où trouver les choses. Cela ne prend qu\'un instant, et vous pouvez fermer la tournée à tout moment.</p>\n</div>',
  'guided-website-tour.workflow.steps.menu.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="guided-tour"] button[aria-label="Close experience"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-popover-controls] span { color: #fff !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { background: transparent !important; border-color: rgba(255, 255, 255, 0.6) !important; border-radius: 2px !important; color: #fff !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"] { background: #fff !important; border-color: #fff !important; color: #4f5b40 !important; }</style><p style="margin:0;padding-right:16px;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;overflow-wrap:anywhere"><span aria-hidden="true">🧭</span> Parcourez l\'ensemble de la collection ou nos nouveaux arrivages à partir du menu principal.</p>',
  'guided-website-tour.workflow.steps.collection.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="guided-tour"] button[aria-label="Close experience"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-popover-controls] span { color: #fff !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { background: transparent !important; border-color: rgba(255, 255, 255, 0.6) !important; border-radius: 2px !important; color: #fff !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"] { background: #fff !important; border-color: #fff !important; color: #4f5b40 !important; }</style><p style="margin:0;padding-right:16px;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;overflow-wrap:anywhere"><span aria-hidden="true">✨</span> Commencez ici pour explorer cette saison les favoris quotidiens.</p>',
  'guided-website-tour.workflow.steps.newsletter.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="guided-tour"] button[aria-label="Close experience"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-popover-controls] span { color: #fff !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { background: transparent !important; border-color: rgba(255, 255, 255, 0.6) !important; border-radius: 2px !important; color: #fff !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"] { background: #fff !important; border-color: #fff !important; color: #4f5b40 !important; }</style><p style="margin:0;padding-right:16px;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;overflow-wrap:anywhere"><span aria-hidden="true">✉️</span> Joignez-vous à la newsletter pour les nouveaux arrivants et les histoires lentes, livrées de temps en temps.</p>',
  'guided-website-tour.workflow.steps.finish.content':
    '<style>[data-visual-dxp-popover="guided-tour"] > div { background: #f8f6f1 !important; border-color: #dedfd4 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action] { border-radius: 2px !important; font-family: Arial, Helvetica, sans-serif !important; font-size: 12px !important; font-weight: 400 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="next"], [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="done"] { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="guided-tour"] [data-visual-dxp-action="previous"] { background: transparent !important; border-color: #c9ccbd !important; color: #353b32 !important; }</style><div style="color:#353b32;font-family:Arial,Helvetica,sans-serif;overflow-wrap:anywhere">\n  <div style="padding:0 0 14px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:20px 0 10px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Vous êtes prêts.</p>\n  <h2 style="margin:0 0 12px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.15;letter-spacing:-0.6px;color:#353b32">Profitez de la navigation</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">C\'est toute la tournée. Il n\'apparaît pas à nouveau, alors prenez votre temps et explorez à votre propre rythme.</p>\n</div>',
  'guided-website-tour.workflow.buttons.previous': 'Précédent',
  'guided-website-tour.workflow.buttons.next': 'Suivant',
  'guided-website-tour.workflow.buttons.done': 'Démarrer la navigation',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-1.data.label':
    'Configuration : Quand la visite commence',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-1.data.config.noteText':
    "Le voyage commence lorsqu'une page est chargée, de sorte que les visiteurs pour la première fois voient la visite sur la page où ils arrivent. Le nœud du Tour passe le contrôle seulement après que le visiteur termine ou ferme la visite; l'étape suivante se souvient alors.",
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-2.data.label':
    'Configuration: Affichage de la tournée une fois',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-2.data.config.noteText':
    'Après la fin ou la fermeture de la visite, le navigateur se souvient de celle-ci pendant 365 jours et saute la visite. Partir ou recharger la page pendant la visite ne compte pas, donc la visite apparaît à nouveau sur la charge de page suivante. Chaque workflow de test commence sans cookies, donc redémarrez-la pour voir la visite à nouveau. Sur votre site Web, effacez les données enregistrées pour le site.',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-3.data.label':
    'Configuration : étapes de la visite',
  'guided-website-tour.workflow.nodes.guided-website-tour-setup-3.data.config.noteText':
    "Sélectionnez la visite et choisissez Édition tour pour changer ses étapes et étiquettes de bouton. Étapes 2 à 4 point au menu principal, le bouton Explorez la collection (#shop-maintenant), et le formulaire de bulletin d'information plus loin dans la page (#bulletin formulaire). La visite défile vers le formulaire parce qu'il est hors de vue lorsque la page charge. Remplacez-les par des éléments sur votre site Web; toute étape dont l'élément est hors de vue défile vers lui. Chaque étape style bloque les couleurs à l'aide du noeud tour=ID, visite guidée; mettez à jour ces sélecteurs si vous copiez les étapes dans un autre noeud Tour.",
  'guided-website-tour.workflow.nodes.guided-website-tour-overview.data.label':
    'Présentation du modèle',
  'guided-website-tour.workflow.nodes.guided-website-tour-overview.data.config.noteText':
    "Bienvenue pour la première fois les visiteurs avec une courte visite guidée du site. Il n'apparaît qu'une fois par navigateur, que le visiteur termine la visite ou la ferme.",
  'guided-website-tour.workflow.edges.tour-check-to-guided-tour.label': 'Non encore montré',
  'frustration-recovery.name': 'Récupération de la frustration',
  'frustration-recovery.description':
    "Offrez de l'aide lorsque quelqu'un clique plusieurs fois ou fait défiler rapidement, puis enregistrez l'aide affichée.",
  'frustration-recovery.workflow.name': 'Récupération de la frustration',
  'frustration-recovery.workflow.nodes.recovery-trigger.data.label': 'Trois clics à proximité',
  'frustration-recovery.workflow.nodes.recovery-scroll-trigger.data.label':
    'Faire défiler les griffes',
  'frustration-recovery.workflow.nodes.recovery-check.data.label': "L'aide est déjà montrée ?",
  'frustration-recovery.workflow.nodes.recovery-help.data.label': 'Une petite aide à la navigation',
  'frustration-recovery.workflow.nodes.recovery-help.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Un petit conseil</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Vous avez du mal à explorer ?</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Essayez la navigation de collecte, ou faites une pause et revenez lorsque vous êtes prêt.</p>\n  <a href="#collection" style="display:flex;align-items:center;justify-content:space-between;gap:16px;box-sizing:border-box;min-height:44px;margin-top:22px;padding:13px 16px;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;line-height:1.5;text-decoration:none"><span>Voir la collection</span><span aria-hidden="true">↗</span></a>\n</div>',
  'frustration-recovery.workflow.nodes.recovery-event.data.label':
    "Aide à l ' enregistrement indiquée",
  'frustration-recovery.workflow.nodes.recovery-cookie.data.label':
    "Souvenez-vous de l'aide montrée",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-1.data.label':
    "Configuration : Où enregistrer l'aide",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-1.data.config.noteText':
    "Avant de l'utiliser, demandez à votre équipe de site Web de le remplacer par une adresse de travail et vérifiez que le site Web peut y envoyer des messages.",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-2.data.label':
    'Configuration : Ce qui est enregistré',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-2.data.config.noteText':
    "Le message indique seulement que l'aide a été affichée. Conservez les données personnelles, les adresses de page, les réponses de formulaire, les mots de passe et les identifiants de visiteur. Il ne contacte pas un agent de support ou ne crée pas de demande de support.",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-3.data.label':
    "Configuration : Lorsque l'aide apparaît",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-3.data.config.noteText':
    "L'aide peut commencer de deux façons : trois clics à proximité en 1 seconde, ou quatre changements dans la direction de défilement en 2 secondes. Chaque changement de défilement nécessite au moins 50 pixels de mouvement, de sorte que les petits mouvements ne comptent pas. Les deux regardent toute la page. Mettez à jour le message d'aide et son lien de collecte pour votre site Web.",
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-4.data.label':
    'Configuration: Éviter les aides répétées',
  'frustration-recovery.workflow.nodes.frustration-recovery-setup-4.data.config.noteText':
    "Après avoir essayé d'envoyer l'enregistrement, le navigateur se souvient que l'aide est apparue pour cette session de navigation, même si l'envoi a échoué. Jusqu'à ce que cette tentative se termine, plus de clics ou défilement peut montrer l'aide à nouveau et envoyer un autre enregistrement.",
  'frustration-recovery.workflow.nodes.frustration-recovery-overview.data.label':
    'Présentation du modèle',
  'frustration-recovery.workflow.nodes.frustration-recovery-overview.data.config.noteText':
    "Offrez de l'aide lorsque quelqu'un clique plusieurs fois ou fait défiler rapidement, puis enregistrez l'aide affichée.",
  'frustration-recovery.workflow.edges.recovery-check-to-recovery-help.label': 'Non encore montré',
  'inactivity-assistance.name': "Aide à l'inactivité",
  'inactivity-assistance.description':
    'Après 30 secondes sans activité, offrez des conseils de bulletin si le formulaire existe ou des conseils généraux autrement.',
  'inactivity-assistance.workflow.name': "Aide à l'inactivité",
  'inactivity-assistance.workflow.nodes.idle-trigger.data.label': 'Idle pendant 30 secondes',
  'inactivity-assistance.workflow.nodes.idle-check.data.label': 'Le bulletin existe-t-il?',
  'inactivity-assistance.workflow.nodes.idle-delay.data.label': 'Attendez encore une seconde.',
  'inactivity-assistance.workflow.nodes.idle-help.data.label': "Guide de la lettre d'information",
  'inactivity-assistance.workflow.nodes.idle-help.data.config.content':
    '<style>[data-visual-dxp-popover="idle-help"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="idle-help"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="idle-help"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">✉️</span> Entrez votre courriel et utilisez le bouton flèche pour vous abonner.</p>',
  'inactivity-assistance.workflow.nodes.idle-fallback.data.label': 'Aide générale à la navigation',
  'inactivity-assistance.workflow.nodes.idle-fallback.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">A votre propre rythme</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:29px;font-weight:400;line-height:1.15;letter-spacing:-0.7px;color:#353b32">Prenez votre temps.</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Utilisez la page de navigation pour continuer à explorer. Vous pouvez fermer ce conseil quand vous voulez.</p>\n</div>',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-1.data.label':
    "Configuration : Où apparaît l'aide",
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-1.data.config.noteText':
    "Choisissez le formulaire de newsletter que l'aide doit apparaître à côté. Si le formulaire est manquant, le voyage affiche plutôt un message général. Il vérifie seulement si le formulaire est sur la page, pas s'il est visible, rempli correctement, ou étant utilisé.",
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-2.data.label':
    "Configuration : Lorsque l'aide apparaît",
  'inactivity-assistance.workflow.nodes.inactivity-assistance-setup-2.data.config.noteText':
    "L'activité du visiteur redémarre le temps d'attente de 30 secondes, donc l'aide peut apparaître à nouveau après une autre période tranquille. Si le formulaire est trouvé, il y a une seconde supplémentaire avant l'aide apparaît. L'activité pendant cette seconde supplémentaire n'annule pas le message, et le formulaire doit toujours être sur la page.",
  'inactivity-assistance.workflow.nodes.inactivity-assistance-overview.data.label':
    'Présentation du modèle',
  'inactivity-assistance.workflow.nodes.inactivity-assistance-overview.data.config.noteText':
    'Après 30 secondes sans activité, offrez des conseils de bulletin si le formulaire existe ou des conseils généraux autrement.',
  'inactivity-assistance.workflow.edges.idle-check-to-idle-delay.label': 'Formulaire disponible',
  'inactivity-assistance.workflow.edges.idle-check-to-idle-fallback.label': 'Pas de formulaire',
  'mobile-specific-messaging.name': 'Messagerie spécifique à la téléphonie mobile',
  'mobile-specific-messaging.description':
    'Montrez une introduction plus courte sur les téléphones et une plus détaillée sur les ordinateurs.',
  'mobile-specific-messaging.workflow.name': 'Messagerie spécifique à la téléphonie mobile',
  'mobile-specific-messaging.workflow.nodes.device-load.data.label': 'Page chargée',
  'mobile-specific-messaging.workflow.nodes.device-check.data.label': 'Un appareil mobile ?',
  'mobile-specific-messaging.workflow.nodes.device-mobile.data.label': 'Message mobile',
  'mobile-specific-messaging.workflow.nodes.device-mobile.data.config.value':
    'Tous les jours favoris, prêts à explorer sur la route.',
  'mobile-specific-messaging.workflow.nodes.device-desktop.data.label': 'Message bureautique',
  'mobile-specific-messaging.workflow.nodes.device-desktop.data.config.value':
    'Regardez de plus près les matériaux naturels et les détails réfléchis de notre collection quotidienne.',
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-setup-1.data.label':
    'Configuration: Téléphone ou ordinateur',
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-setup-1.data.config.noteText':
    "Choisissez l'introduction ci-dessous le titre de la page principale et écrivez une version pour les téléphones et une autre pour les ordinateurs. Le voyage utilise les informations de l'appareil du navigateur. Faire la fenêtre de prévisualisation rétrécit ne le transforme pas en un téléphone; test sur un téléphone aussi.",
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-overview.data.label':
    'Présentation du modèle',
  'mobile-specific-messaging.workflow.nodes.mobile-specific-messaging-overview.data.config.noteText':
    'Montrez une introduction plus courte sur les téléphones et une plus détaillée sur les ordinateurs.',
  'mobile-specific-messaging.workflow.edges.device-check-to-device-mobile.label': 'Mobile',
  'mobile-specific-messaging.workflow.edges.device-check-to-device-desktop.label': 'Bureau',
  'segmented-onboarding.name': 'Déplacement à bord segmenté',
  'segmented-onboarding.description':
    "Accueillez de nouveaux visiteurs avec des conseils basés sur leur lien de campagne, et rappelez-vous que les conseils ont été montrés de sorte qu'il n'est pas répété lors de visites ultérieures.",
  'segmented-onboarding.workflow.name': 'Déplacement à bord segmenté',
  'segmented-onboarding.workflow.nodes.onboarding-entry.data.label': '1 · Reconnaître la visite',
  'segmented-onboarding.workflow.nodes.onboarding-guidance.data.label':
    '2 · Orientations contextuelles',
  'segmented-onboarding.workflow.nodes.onboarding-record.data.label': '3 · Livraison des dossiers',
  'segmented-onboarding.workflow.nodes.onboarding-load.data.label': 'Page chargée',
  'segmented-onboarding.workflow.nodes.onboarding-seen.data.label': 'Conseils déjà donnés ?',
  'segmented-onboarding.workflow.nodes.onboarding-return.data.label': 'Bienvenue.',
  'segmented-onboarding.workflow.nodes.onboarding-return.data.config.value':
    'Votre collection est prête à être explorée.',
  'segmented-onboarding.workflow.nodes.onboarding-entry-note.data.label':
    'Configuration: Comprendre le voyage',
  'segmented-onboarding.workflow.nodes.onboarding-entry-note.data.config.noteText':
    "Les boîtes regroupent le voyage en étapes: reconnaître un visiteur, montrer des conseils et l'enregistrer. Ces notes expliquent les étapes et ne lancent aucune action. Pour tester en tant que nouveau visiteur, effacer les données enregistrées pour ce site Web dans les paramètres de votre navigateur.",
  'segmented-onboarding.workflow.nodes.onboarding-campaign.data.label': "Campagne d'embarquement ?",
  'segmented-onboarding.workflow.nodes.onboarding-campaign-copy.data.label':
    "Message d'embarquement",
  'segmented-onboarding.workflow.nodes.onboarding-campaign-copy.data.config.value':
    'Bienvenue à votre embarquement. Commencez par la collection et découvrez Atelier.',
  'segmented-onboarding.workflow.nodes.onboarding-default-copy.data.label': 'Message de découverte',
  'segmented-onboarding.workflow.nodes.onboarding-default-copy.data.config.value':
    'Bienvenue. Découvrez les matériaux naturels et les détails réfléchis.',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-delay.data.label':
    'Réglez-vous pendant 1,5 seconde',
  'segmented-onboarding.workflow.nodes.onboarding-default-delay.data.label':
    'Régler pendant 2 secondes',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-help.data.label':
    'Explorez votre embarquement',
  'segmented-onboarding.workflow.nodes.onboarding-campaign-help.data.config.content':
    '<style>[data-visual-dxp-popover="onboarding-campaign-help"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="onboarding-campaign-help"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="onboarding-campaign-help"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">🌿</span> Commencez ici pour explorer la collection.</p>',
  'segmented-onboarding.workflow.nodes.onboarding-default-help.data.label':
    'Commencez par la collection',
  'segmented-onboarding.workflow.nodes.onboarding-default-help.data.config.content':
    '<style>[data-visual-dxp-popover="onboarding-default-help"] > div { background: #697856 !important; border-color: #697856 !important; } [data-visual-dxp-popover="onboarding-default-help"] > svg path { fill: #697856 !important; stroke: #697856 !important; } [data-visual-dxp-popover="onboarding-default-help"] button[aria-label="Close experience"] { color: #fff !important; }</style><p style="margin:-28px -24px -24px;padding:14px 40px 14px 16px;background:#697856;color:#fff;font:300 14px/1.5 Georgia,serif;letter-spacing:-0.15px;box-sizing:border-box;overflow-wrap:anywhere"><span aria-hidden="true">🌿</span> Parcourez tous les objets de la collection.</p>',
  'segmented-onboarding.workflow.nodes.onboarding-guidance-note.data.label':
    'Configuration : Choisir le contenu de la page',
  'segmented-onboarding.workflow.nodes.onboarding-guidance-note.data.config.noteText':
    "Choisissez la section introduction, bouton boutique et collection pour votre site Web. Testez la page avec et sans ?utm_campaign=onboarding à la fin de son adresse pour voir les deux chemins de bienvenue. Le bouton et la section doivent toujours être sur la page lorsque chaque étape d'attente se termine.",
  'segmented-onboarding.workflow.nodes.onboarding-event.data.label':
    'Guide des enregistrements affiché',
  'segmented-onboarding.workflow.nodes.onboarding-cookie.data.label':
    'Marquer la livraison terminée',
  'segmented-onboarding.workflow.nodes.onboarding-record-note.data.label':
    'Configuration: Où enregistrer les conseils',
  'segmented-onboarding.workflow.nodes.onboarding-record-note.data.config.noteText':
    "Avant de l'utiliser, demandez à votre équipe de site Web de le remplacer par une adresse de travail et vérifiez que le site Web peut y envoyer des messages.",
  'segmented-onboarding.workflow.nodes.onboarding-marker-note.data.label':
    'Configuration : Se souvenir des conseils affichés',
  'segmented-onboarding.workflow.nodes.onboarding-marker-note.data.config.noteText':
    "Le navigateur se souvient pendant 30 jours que l'orientation a été montrée. Pendant ce temps, ce voyage saute l'orientation et n'envoie aucun nouvel enregistrement. Sinon, il choisit un accueil basé sur le lien de campagne et envoie un message disant que l'orientation est apparue.",
  'segmented-onboarding.workflow.nodes.onboarding-completion-note.data.label':
    'Configuration : ce que signifie fini',
  'segmented-onboarding.workflow.nodes.onboarding-completion-note.data.config.noteText':
    "Terminé signifie que le texte de la page a été modifié, guide apparu, et le voyage a essayé d'envoyer un enregistrement. Cela ne signifie pas que le visiteur l'a lu, cliqué, inscrit, ou acheté quoi que ce soit. Le navigateur se souvient de l'achèvement même si l'enregistrement ne pouvait pas être envoyé ou enregistré par le service de réception.",
  'segmented-onboarding.workflow.nodes.segmented-onboarding-overview.data.label':
    'Présentation du modèle',
  'segmented-onboarding.workflow.nodes.segmented-onboarding-overview.data.config.noteText':
    "Accueillez de nouveaux visiteurs avec des conseils basés sur leur lien de campagne, et rappelez-vous que les conseils ont été montrés de sorte qu'il n'est pas répété lors de visites ultérieures.",
  'segmented-onboarding.workflow.edges.onboarding-seen-to-onboarding-return.label': 'Retour',
  'segmented-onboarding.workflow.edges.onboarding-seen-to-onboarding-campaign.label':
    'Première orientation',
  'segmented-onboarding.workflow.edges.onboarding-campaign-to-onboarding-campaign-copy.label':
    'à bord',
  'segmented-onboarding.workflow.edges.onboarding-campaign-to-onboarding-default-copy.label':
    'Autres visiteurs',
  'satisfaction-survey.name': 'Enquête de satisfaction',
  'satisfaction-survey.description':
    "Demandez aux visiteurs qui ne l'ont pas encore vu un court sondage de satisfaction dans un popover, envoyez les réponses à un API, et répondez avec un merci ou un message de support en fonction de la rétroaction.",
  'satisfaction-survey.workflow.name': 'Enquête de satisfaction',
  'satisfaction-survey.workflow.nodes.survey-trigger.data.label': 'Page visitée',
  'satisfaction-survey.workflow.nodes.survey-seen-check.data.label': 'Une enquête déjà vue ?',
  'satisfaction-survey.workflow.nodes.survey-seen-cookie.data.label': 'Rappelez-vous enquête vue',
  'satisfaction-survey.workflow.edges.survey-seen-check-to-survey-delay.label': 'Pas encore vu',
  'satisfaction-survey.workflow.nodes.survey-delay.data.label': 'Donnez un moment aux visiteurs',
  'satisfaction-survey.workflow.nodes.survey-popover.data.label': 'Enquête de satisfaction',
  'satisfaction-survey.workflow.nodes.survey-popover.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Question rapide</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.2;letter-spacing:-0.5px;color:#353b32">Comment se passe votre visite ?</h2>\n  <form style="margin:0">\n    <fieldset style="margin:0;padding:0;border:0;min-width:0">\n      <legend style="padding:0;margin:0 0 10px;font-size:13px;line-height:1.6;color:#626b59">Choisissez une réponse.</legend>\n      <label style="display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:12px 14px;border:1px solid #dedfd4;border-radius:2px;background:#fff;font-size:13px;line-height:1.5;cursor:pointer"><input type="radio" name="satisfaction" value="positive" required style="margin:0;accent-color:#697856"><span><span aria-hidden="true">😊 </span>Bien — j\'ai trouvé ce dont j\'avais besoin</span></label>\n      <label style="display:flex;align-items:center;gap:10px;margin:0 0 8px;padding:12px 14px;border:1px solid #dedfd4;border-radius:2px;background:#fff;font-size:13px;line-height:1.5;cursor:pointer"><input type="radio" name="satisfaction" value="negative" required style="margin:0;accent-color:#697856"><span><span aria-hidden="true">🙁 </span>Pas grand — quelque chose s\'est mal passé</span></label>\n    </fieldset>\n    <label style="display:block;margin:16px 0 0;font-size:13px;line-height:1.6;color:#626b59">Quelque chose à ajouter? (facultatif)<textarea name="comment" rows="3" maxlength="500" placeholder="Please don’t include personal details." style="display:block;width:100%;box-sizing:border-box;margin-top:6px;padding:10px 12px;border:1px solid #dedfd4;border-radius:2px;background:#fff;color:#353b32;font:13px/1.5 Arial,Helvetica,sans-serif;resize:vertical"></textarea></label>\n    <button type="submit" style="display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;box-sizing:border-box;min-height:44px;margin-top:20px;padding:13px 16px;border:0;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;text-align:left;text-decoration:none;cursor:pointer"><span>Envoyer des commentaires</span><span aria-hidden="true">→</span></button>\n  </form>\n</div>',
  'satisfaction-survey.workflow.nodes.survey-select.data.label': 'Sélectionnez la réponse',
  'satisfaction-survey.workflow.nodes.survey-check.data.label': "Un retour d'information positif ?",
  'satisfaction-survey.workflow.nodes.survey-thanks.data.label': 'Merci au visiteur',
  'satisfaction-survey.workflow.nodes.survey-thanks.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Réactions reçues</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:27px;font-weight:400;line-height:1.2;letter-spacing:-0.5px;color:#353b32">Merci! Nous avons eu vos commentaires</h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Cela nous aide à améliorer l\'Atelier pour tout le monde.</p>\n</div>',
  'satisfaction-survey.workflow.nodes.survey-support.data.label': "Appui à l'offre",
  'satisfaction-survey.workflow.nodes.survey-support.data.config.content':
    '<div style="margin:-28px -24px -24px;padding:36px 24px 28px;background:#f8f6f1;color:#353b32;font-family:Arial,Helvetica,sans-serif;box-sizing:border-box;overflow-wrap:anywhere">\n  <div style="padding:0 0 16px;border-bottom:1px solid #dedfd4"><span style="font-family:Georgia,serif;font-size:25px;font-weight:400;letter-spacing:-1px;line-height:1">atelier<span aria-hidden="true" style="font-family:Arial,Helvetica,sans-serif;font-size:9px;vertical-align:top;margin-left:3px;letter-spacing:0">®</span></span></div>\n  <p style="margin:22px 0 12px;font-size:10px;font-weight:400;line-height:1.5;letter-spacing:1.7px;text-transform:uppercase;color:#697856">Nous sommes désolés.</p>\n  <h2 style="margin:0 0 14px;font-family:Georgia,serif;font-size:23px;font-weight:400;line-height:1.2;letter-spacing:-0.5px;color:#353b32">Dites-nous ce qui s\'est passé. <a href="mailto:support@example.test" style="color:#697856">support@exemple.test</a></h2>\n  <p style="margin:0;font-size:13px;line-height:1.75;color:#626b59">Dites-nous ce qui s\'est passé et nous vous aiderons à le mettre bien.</p>\n  <a href="mailto:support@example.test" style="display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;box-sizing:border-box;min-height:44px;margin-top:20px;padding:13px 16px;border:0;border-radius:2px;background:#697856;color:#fff;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.5;text-align:left;text-decoration:none;cursor:pointer"><span>Assistance par courriel</span><span aria-hidden="true">↗</span></a>\n</div>',
  'satisfaction-survey.workflow.nodes.survey-send.data.label': 'Envoyez vos commentaires au API',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-1.data.label':
    'Configuration : Quand demander',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-1.data.config.noteText':
    "Retournant les visiteurs qui ont déjà vu le sondage sauter. Juste avant que le sondage apparaisse, 3 secondes après le chargement de la page, le navigateur se souvient pendant 365 jours qu'il a été montré (cookie dxp_survey_seen=seen), même si le visiteur ne répond jamais. Si les cookies sont bloqués, le trajet s'arrête là et le sondage n'est pas affiché, de sorte qu'il ne peut pas réapparaître sur chaque page. Tester le flux de travail garde les cookies en mémoire et les efface lorsque vous redémarrez le flux de travail, donc redémarrez pour voir le sondage à nouveau. Sur votre site Web, supprimer le cookie dxp_survey_seen pour le voir à nouveau.",
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-2.data.label':
    "Configuration: questions d'enquête",
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-2.data.config.noteText':
    'Modifier la formulation dans l\'éditeur popover. Le voyage attend ici jusqu\'à ce que le visiteur envoie le formulaire; le navigateur ne le soumet jamais. Les réponses deviennent les données pour les prochaines étapes: la satisfaction est "positive" ou "négative", et le commentaire est le texte optionnel. Gardez ces noms et valeurs, ou mettez à jour la condition et la demande pour correspondre.',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-3.data.label':
    'Configuration : où les commentaires sont envoyés',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-3.data.config.noteText':
    'La demande envoie {"satisfait": ..., "comment": ...} comme JSON. L\'adresse de service type ne fonctionne pas. Remplacez-la par une adresse que vous possédez qui accepte les demandes POST de votre site Web (CORS). Les commentaires sont un texte gratuit: indiquez aux visiteurs comment les commentaires sont utilisés, et ne demandez pas de détails personnels.',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-4.data.label':
    'Configuration : Répondre à la rétroaction',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-setup-4.data.config.noteText':
    'Sélectionnez la réponse sélectionne la satisfaction à partir des données du sondage ; une réponse manquante devient un texte vide. La condition vérifie si elle est positive : vrai grâce au visiteur, et tout ce qui montre le message de support. Remplacez support@exemple.test par votre adresse de support dans ce popover.',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-overview.data.label':
    'Présentation du modèle',
  'satisfaction-survey.workflow.nodes.satisfaction-survey-overview.data.config.noteText':
    "Demandez aux visiteurs qui ne l'ont pas encore vu un court sondage de satisfaction dans un popover, envoyez les réponses à un API, et répondez avec un merci ou un message de support en fonction de la rétroaction.",
  'satisfaction-survey.workflow.edges.survey-popover-to-survey-select.label': 'Réponses',
  'satisfaction-survey.workflow.edges.survey-popover-to-survey-send.label': 'Réponses',
  'satisfaction-survey.workflow.edges.survey-check-to-survey-thanks.label': 'Positif',
  'satisfaction-survey.workflow.edges.survey-check-to-survey-support.label': 'Négatif',
} satisfies PresetMessages;
