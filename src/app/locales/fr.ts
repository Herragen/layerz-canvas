import type { BuilderMessages } from '../../lib/i18n';
import { tutorialFrench } from '../../tutorial/fr';

export const frenchMessages = {
  ...tutorialFrench,
  'analytics.payload': 'Charge utile (JSON)',
  'analytics.payloadHint':
    "Paramètres optionnels d'objet d'événement JSON. N'incluez pas les renseignements personnels.",
  'analytics.invalidPayload': "Saisissez un objet JSON valide pour la charge utile de l'événement.",
  'analytics.invalidPayloadKey':
    "Les noms de paramètres de charge utile doivent commencer par une lettre, utiliser jusqu'à 40 lettres, chiffres ou soulignés, et ne pas dépasser les champs d'analyse réservés.",
  'analytics.setupSuggestion':
    "Configurez une intégration analytique pour comprendre comment les visiteurs progressent à travers vos workflows, comparez les expériences et suivez les jalons. Sélectionnez Google Analytics ci-dessus pour configurer l'intégration et afficher le guide de configuration.",
  'analytics.guide.title': 'Guide',
  'analytics.guide.intro':
    'Connectez Visual DXP à Google Analytics 4 (GA4), puis transformez les événements de workflow en rapports utiles.',
  'analytics.guide.conceptsTitle': '1. Comprendre ce qui est mesuré',
  'analytics.guide.concepts':
    "Visual DXP exécute votre workflow et émet des événements. Le site web Google tag ou Google Tag Manager (GTM) les livre à GA4. Un événement enregistre quelque chose qui s'est passé; les paramètres le décrivent. Une dimension personnalisée rend un paramètre texte disponible dans les rapports. L'envoi d'un événement et la configuration d'un rapport sont des étapes distinctes.",
  'analytics.guide.identifiers':
    'La mesure G ID identifie un flux web GA4. Workflow ID identifie votre trajet; la version de rapport distingue les révisions. Experiment ID identifie une affectation A/B et est séparée de la mesure ID. Définir des ID stables avant la publication. Si non défini, le workflow ID utilise le nom du workflow, la version de rapport utilise 1, et Experiment ID utilise le nœud ID.',
  'analytics.guide.setupTitle': '2. Connectez le site Web et choisissez une méthode de livraison',
  'analytics.guide.prerequisites':
    "Utilisez une propriété GA4 avec un flux de données web et une balise Google fonctionnante sur le site cible. Vous devez accéder au site Web ou à son conteneur GTM et à l'éditeur GA4 pour configurer des définitions personnalisées. Visual DXP n'installe pas une balise ou crée une propriété GA4.",
  'analytics.guide.configure':
    "Sélectionnez Google Analytics ci-dessus, définissez Workflow ID et Reporting version, et choisissez Google tag ou Google Tag Manager. Utilisez une route pour ces événements pour éviter la collection dupliquée. Aucun suivi ne désactive l'intégration partagée.",
  'analytics.guide.milestones':
    "Placez des nœuds d'événements après des actions ou des conditions qui confirment des jalons significatifs. Choisissez un nom statique tel que offer_accepted : 1–40 lettres, chiffres ou soulignés ASCII, en commençant par une lettre. Les noms sont sensibles aux cas ; les noms et préfixes réservés tels que dxp_ sont rejetés. Les tâches expérimentales sont suivies automatiquement.",
  'analytics.guide.deploy':
    "Exportez le flux de travail et chargez son script sur le site Web de la cible configuré. Le script doit correspondre à sa cible URL. Testez un véritable déclencheur sur cette page ; l'aperçu de l'éditeur ne simule que l'analyse.",
  'analytics.guide.tagSetup':
    "Choisissez une balise Google lorsque la page affiche window.gtag. Visual DXP appelle l'événement existant API. Laissez la mesure optionnelle ID vide pour utiliser les destinations existantes, ou entrez le flux G prévu ID pour définir send_to. Ce champ oriente les événements; il n'installe ni n'initialise Google Analytics. Chargez la balise existante avant que le flux de travail ne puisse s'éteindre.",
  'analytics.guide.gtmVariables':
    'Dans GTM, créez des variables de calque de données pour les paramètres que vous allez transmettre, en utilisant leurs noms exacts ci-dessous. Par exemple, nommez une variable DLV - workflow_id et définissez son nom de variable de calque de données à workflow_id.',
  'analytics.guide.gtmTrigger':
    "Créez un déclencheur d'événement personnalisé séparé pour chacun des trois noms d'événement dxp_workflow_* et chaque nom de jalon. Utilisez le nom exact, y compris la capitalisation. Par exemple, le déclencheur d'événement de démarrage correspond à dxp_workflow_started.",
  'analytics.guide.gtmTag':
    "Créez une balise d'événement Google Analytics: GA4 pour chaque événement, sélectionnez la mesure prévue ID, et utilisez le nom exact de l'événement. Cartez ses paramètres d'événement à vos variables de la couche de données, puis attachez le déclencheur d'événement personnalisé correspondant. Une poussée dataLayer seule n'envoie rien à GA4.",
  'analytics.guide.gtmOptional':
    "Pour les champs experiment-only sur dxp_workflow_step, utilisez une balise/trigger séparée limitée à step_type = experiment et excluez ces étapes de l'étiquette d'étape générale. Ceci évite les événements dupliqués et les valeurs optionnelles statiques conservées dans la couche de données.",
  'analytics.guide.gtmPublish':
    "Utilisez GTM Preview / Tag Assistant pour vérifier l'événement et le lancement de la balise, puis soumettez et publiez les modifications de conteneur. Configurez la destination GA4 dans GTM; la mesure optionnelle Visual DXPS ID est utilisée uniquement par la livraison de la balise Google.",
  'analytics.guide.gtmExample':
    "Exemple de nom exact d'événement pour un déclencheur d'événement personnalisé. Créez des déclencheurs correspondants pour les autres événements du cycle de vie et jalons.",
  'analytics.guide.eventsTitle': '3. Connaître les événements et leurs paramètres',
  'analytics.guide.eventsCaption': "Événements émis par l'intégration partagée",
  'analytics.guide.event': 'Événement',
  'analytics.guide.meaning': 'Moment d’envoi et signification',
  'analytics.guide.started':
    "Une fois pour chaque invocation de déclenchement, avant d'exécuter son chemin.",
  'analytics.guide.step':
    'Après une action ou une condition réussie. Comprend step_id, step_type et step_index. Conditions et expériences ajoutent branche; expériences ajoutent également experiment_id et variant_id (a ou b).',
  'analytics.guide.completed':
    "Après l'exécution se termine sans erreurs d'exécution ou d'annulation. step_count. Cela signifie que le workflow a fonctionné avec succès, pas qu'un visiteur converti. Échec HTTP demande supprimer l'achèvement même si un chemin d'erreur continue.",
  'analytics.guide.custom':
    "Exemple de nom à partir d'un nœud d'événement Track. Feux chaque fois que ce nœud s'exécute, avec step_id et step_type. Définissez vos propres noms de jalon; seules les valeurs entrantes explicitement cartographiées dans Payload sont incluses.",
  'analytics.guide.commonParameters':
    "Chaque événement ci-dessus comprend: workflow_id, workflow_version, trigger_id et run_id. La course ID connecte les événements d'une invocation de déclenchement, y compris les opérations de chevauchement. Les identifiants de nœuds sont des identifiants d'étapes stables, et non leurs étiquettes d'affichage modifiables. DebugView.",
  'analytics.guide.repetition':
    "Les déclencheurs, les notes et les frames n'émettent pas d'événements d'étape. Les corps de boucle et les nœuds de jalon rapportent chaque exécution; l'étape de boucle est signalée après les itérations de son corps.",
  'analytics.guide.verifyTitle': '4. Vérifier la collecte avant les rapports de construction',
  'analytics.guide.preview':
    "Exécutez l'aperçu de l'éditeur et vérifiez les noms et paramètres d'événements simulés dans son journal d'exécution. Preview n'envoie aucun événement analytique en direct.",
  'analytics.guide.liveTest':
    "Testez le script exporté sur le site cible avec le mode de débogage GTM Preview / Tag Assistant ou GA4 activé par votre balise existante. Visual DXP n'autorise pas debug_mode automatiquement. Ouvrez GA4 Admin → DebugView et sélectionnez votre appareil de test.",
  'analytics.guide.inspect':
    "Lancez le déclencheur, suivez le chemin prévu et inspectez l'ordre de l'événement, le flux de travail ID, les identifiants d'étape et la variante assignée. Vérifier séparément les jalons personnalisés. Visual DXP log signifie le navigateur API accepté l'événement, pas que GA4 l'a reçu.",
  'analytics.guide.troubleshoot':
    'Si les événements manquent, vérifiez la cible URL, la méthode de livraison sélectionnée, la disponibilité des tags, la destination ID, les déclencheurs GTM publiés et les mappages de paramètres. Les paramètres de consentement, les bloqueurs et les défaillances réseau peuvent empêcher la collecte.',
  'analytics.guide.dimensionsTitle': '5. Rendre les paramètres disponibles dans les rapports GA4',
  'analytics.guide.dimensionsSetup':
    "Dans GA4 Admin → Définitions personnalisées → Créez une dimension personnalisée, donnez à la dimension un nom lisible, choisissez la portée de l'événement, et entrez le nom exact du paramètre de l'événement. Commencez par les champs nécessaires à votre rapport; la création d'une dimension ne fait pas que Visual DXP envoie de nouvelles données.",
  'analytics.guide.workflowDimensions':
    'Filtrer les résultats à un flux de travail et à une révision des rapports.',
  'analytics.guide.stepDimensions':
    "Identifiez l'action, son type de nœud et le déclencheur qui a démarré l'exécution.",
  'analytics.guide.experimentDimensions':
    "Comparez les affectations d'expériences et les chemins sélectionnés. Ces champs ne sont présents que sur les événements d'étape de workflow applicables.",
  'analytics.guide.numericParameters':
    'Ordre numérique et nombre d’étapes réussies. Pour les rapports agrégés, utilisez des métriques personnalisées de portée Événement.',
  'analytics.guide.runParameter':
    "Éviter de l'enregistrer comme une dimension personnalisée en raison de sa grande cardinalité; gardez-la pour l'analyse d'événement brut.",
  'analytics.guide.dimensionValues':
    'Enregistrer les noms de paramètres, pas toutes les valeurs possibles : IDs et a/b arrivent automatiquement. Laissez 24 à 48 heures pour que les nouvelles dimensions personnalisées configurées deviennent disponibles dans les rapports. Utilisez DebugView pour les vérifications immédiates de la collecte.',
  'analytics.guide.reportingTitle': '6. Construire un entonnoir et comparer les expériences',
  'analytics.guide.funnel':
    "Dans GA4 Explorer → Exploration d'entonnoir, définissez les étapes par nom d'événement. Filtrez à workflow_id et workflow_version. Utilisez des noms de jalons personnalisés, ou dxp_workflow_step avec une condition step_id. L'exemple ci-dessous vous demande d'ajouter les deux nœuds de jalon aux chemins appropriés.",
  'analytics.guide.funnelRules':
    "Utilisez un entonnoir fermé lorsque les utilisateurs doivent commencer à la première étape; utilisez un entonnoir ouvert lorsque l'entrée à des étapes ultérieures est significative. Préférez suivre indirectement des étapes lorsque d'autres événements de workflow se produisent entre. GA4 les entonnoirs comptent les utilisateurs, pas les exécutions exactes de l'exécution; utiliser les exportations brutes groupées par run_id pour l'analyse par course.",
  'analytics.guide.experiments':
    "Une étape d'expérience envoie experiment_id et variant_id automatiquement. Construisez des segments de comparaison à partir de son événement d'affectation, puis comparez les étapes en aval pour A et B. Les événements de jalon personnalisés ne héritent pas variant_id; ne présumez pas qu'une simple rupture de variante sur ces événements fonctionnera. ID stable lors d'un test; le changement commence de nouvelles affectations de navigateur.",
  'analytics.guide.scope':
    "Visual DXP exécute l'expérience et GA4 rapporte les observations. Ceci ne crée pas d'expérience GA native ou détermine automatiquement la signification statistique. Le guide d'intégration d'expérience de Google=S couvre les expériences internes et personnalisées. Un jalon doit confirmer un résultat réel; l'achèvement du workflow à lui seul n'est pas une conversion.",
  'analytics.guide.privacyTitle': '7. Données et vie privée',
  'analytics.guide.privacy':
    'Visual DXP envoie des métadonnées intégrées et des valeurs personnalisées explicitement cartographiées dans Payload. Ne jamais cartographier des informations ou des secrets personnels. Il réutilise le site web , la configuration analytique et le consentement.',
  'analytics.guide.tagLink': 'Google guide: envoyer des événements GA4',
  'analytics.guide.gtmLink': "Google guide: configurer les balises d'événements GA4",
  'analytics.guide.dimensionsLink': "Guide Google: dimensions personnalisées de l'événement",
  'analytics.guide.debugLink': 'Guide Google: DebugView',
  'analytics.guide.funnelLink': 'Google guide: exploration des entonnoirs',
  'analytics.guide.experimentLink': "Google guide: intégrations d'expériences",
  'analytics.gtmHint':
    "Pousser le flux de travail, les étapes et les événements d'expérience à l'actuel dataLayer. Configurer GTM les déclencheurs d'événements personnalisés, les variables de couche de données, et GA4 tags d'événement pour chaque nom d'événement que vous voulez collecter.",
  'nodes.track-event.label': 'Enregistrer un événement',
  'nodes.track-event.description':
    "Envoie un événement personnalisé à travers l'intégration analytique de workflow. Utilisez-le pour marquer un jalon sur un chemin choisi.",
  'analytics.chooseEventName': "Choisissez un nom d'événement",
  'analytics.eventName': "Nom de l'événement",
  'analytics.eventNameHint':
    'Utilisez 1–40 lettres, chiffres ou soulignés, en commençant par une lettre. Par exemple : offer_accepted. Les noms sont sensibles à la casse.',
  'analytics.invalidEventName':
    "Utilisez un nom d'événement de 1 à 40 lettres, chiffres ou soulignés, en commençant par une lettre.",
  'analytics.reservedEventName':
    "Choisissez un nom d'événement personnalisé qui n'est pas réservé par Google Analytics ou Visual DXP.",
  'analytics.invalidIdentity':
    'Workflow ID et la version de reporting doivent contenir de 1 à 100 caractères.',
  'analytics.outputHint':
    "Continue jusqu'à l'étape suivante, même si l'analyse n'est pas disponible.",
  'analytics.milestoneHint':
    "Ce nœud nécessite une intégration analytique pour envoyer des événements. Configurez une intégration dans l'onglet Analytics.",
  'analytics.customDisabledHint':
    "Activez Google Analytics dans l'onglet Analytics pour envoyer des événements personnalisés.",
  'analytics.workflowId': 'Flux de travail ID',
  'analytics.workflowIdHint':
    "Stabilité des rapports ID envoyé comme workflow_id. Si ce n'est pas configuré, le nom du workflow est utilisé. ID inchangé lors du renommage du flux de travail.",
  'analytics.workflowVersion': 'Version de rapport',
  'analytics.workflowVersionHint':
    'Envoyé comme workflow_version. Changez-le lors de la révision de votre entonnoir afin que les résultats puissent être comparés par version.',
  'analytics.lifecycleHint':
    "Envoie automatiquement dxp_workflow_started lorsqu'un déclencheur s'allume, dxp_workflow_step après chaque action ou condition réussie, et dxp_workflow_completed lorsque l'exécution se termine sans erreurs d'exécution ou d'annulation. Loops signale chaque itération exécutée; l'achèvement ne signifie pas un visiteur converti.",
  'analytics.funnelGuide': "Configurer les rapports d'entonnoir de flux de travail",
  'analytics.funnelGuideBody':
    "Enregistrez les dimensions personnalisées de l'événement workflow_id, workflow_version, step_id, step_type, trigger_id, et branche au besoin. GA4 Explorations, construire un entonnoir de dxp_workflow_started à travers dxp_workflow_step filtré par step_id, ou utilisez vos événements jalons personnalisés , pour dxp_workflow_completed. En GTM, faire suivre les trois événements du cycle de vie et vos noms d'événements personnalisés en utilisant des déclencheurs d'événements personnalisés, des variables de couche de données, et GA4 tags événement. Vérifier avec DebugView.",
  'analytics.runIdHint':
    "run_id groupe les événements à partir d'une invocation de déclenchement, y compris les recoupements. Évitez de l'enregistrer comme une dimension personnalisée parce que chaque exécution a une valeur unique. GA4 Les entonnoirs comptent les utilisateurs; utilisez les exportations d'événements bruts pour l'analyse exacte par course.",
  'builder.analytics': 'Analyse',
  'analytics.description':
    "Configurez l'avancement du workflow, les affectations d'expériences et les événements jalons personnalisés ici.",
  'analytics.openSettings': "Paramètres de l'analytique ouverte",
  'activity.analyticsUpdated': 'Paramètres analytiques actualisés',
  'errors.ai.semantic_review_failed':
    "Le workflow ne correspond toujours pas à la demande après examen. Aucun changement de workflow n'a été appliqué. Essayez de clarifier le comportement prévu.",
  'errors.ai.invalid_workflow_edit':
    "L'IA a proposé une modification du flux de travail non valide. Aucun changement de flux de travail n'a été appliqué. Essayez une demande plus spécifique.",
  'errors.ai.repeated_tool_loop':
    "L'IA a répété une modification sans faire de progrès. Aucun changement de flux de travail n'a été appliqué. Essayez une demande plus spécifique.",
  'nodes.experiment.label': 'Expérience',
  'nodes.experiment.description':
    'Sépare les visiteurs entre les variantes A et B. Utilisez-le pour tester deux expériences avec un partage de trafic configurable et des affectations de navigateurs cohérentes.',
  'experiment.sharedAnalyticsHint':
    "Cette expérience est suivie automatiquement par la plate-forme analytique configurée dans l'onglet Analytics. Le suivi est désactivé lorsqu'aucune plate-forme n'est activée.",
  'experiment.analytics': 'Analyse',
  'experiment.none': 'Pas de suivi',
  'experiment.premium': 'Prime',
  'experiment.id': 'Expérience ID',
  'experiment.delivery': "Livraison d'événements",
  'experiment.gtag': 'Étiquette Google',
  'experiment.gtm': 'Google Tag Manager',
  'experiment.gtagHint':
    'Appele le site web : window.gtag. existant Laissez la mesure ID vide pour utiliser ses destinations existantes.',
  'experiment.measurementId': 'Mesure GA4 ID (facultatif)',
  'experiment.measurementIdHint':
    'Lorsque le site Web a plusieurs destinations, entrez un ID pour cibler un flux GA4 particulier.',
  'experiment.privacyHint':
    "Visual DXP n'installe pas une autre balise ou ne modifie pas le consentement du site Web. Les événements en question ne sont pas confirmés; l'analyse bloquée ou manquante n'arrêtera pas le flux de travail. Les aperçus de l'éditeur simulent les événements dans le journal d'exécution.",
  'experiment.invalidPlatform': "Choisissez une plateforme d'analyse supportée.",
  'experiment.requiredId': "Entrez une expérience ID pour l'analyse.",
  'experiment.requiredSelector': "Choisissez un élément CTA pour l'analyse.",
  'experiment.invalidInteraction': "Choisissez cliquer ou modifier pour l'interaction CTA.",
  'experiment.invalidDelivery': 'Choisissez Google tag ou Google Tag Manager livraison.',
  'experiment.invalidMeasurementId':
    'Entrez une mesure GA4 valide ID, comme G-XXXXXXXXXX, ou laissez-la vide.',
  'experiment.trafficA': 'Trafic à destination de A (%)',
  'experiment.splitHint':
    "B reçoit le trafic restant. Les changements s'appliquent aux nouvelles affectations; les visiteurs existants conservent leur variante.",
  'experiment.key': 'Expérience ID',
  'experiment.keyHint':
    "Changez l'expérience ID pour lancer une nouvelle expérience. Quitter ce vide utilise le nœud ID",
  'experiment.assignmentHint':
    "Les tâches sont enregistrées dans ce navigateur sur ce site. Si le stockage n'est pas disponible, y compris les prévisualisations sandbox, elles ne durent que jusqu'au redémarrage du workflow. Connectez A et B aux expériences que vous souhaitez comparer. Le suivi de la conversion n'est pas collecté automatiquement.",
  'experiment.variantA': 'Variante A',
  'experiment.variantB': 'Variante B',
  'experiment.outputA': 'Il court pour A.',
  'experiment.outputB': 'Il court pour B.',
  'experiment.invalidOutput': 'Connectez les expériences en utilisant les sorties A ou B.',
  'experiment.summary': ({ a, b }: { a: number; b: number }) => `A ${a}% · B ${b}%`,
  'nodes.transform.label': 'Transformer les données',
  'nodes.transform.description':
    'Sélectionne un champ à partir de données entrantes et transforme sa valeur. Le résultat est passé aux étapes en aval.',
  'transform.dataPath': 'Voie des données',
  'transform.pathHint':
    "Laissez vide pour sélectionner toute l'entrée. Utilisez les propriétés et les index de tableau, par exemple user.items[0].name. Sans transformation, la valeur extraite passe à travers inchangé.",
  'transform.wholeValue': 'Valeur totale',
  'transform.transformations': 'Transformations',
  'transform.orderHint':
    "Exécute de haut en bas. Les opérations texte nécessitent du texte. Placez un retour en arrière en premier lorsqu'un champ peut être manquant ou nul.",
  'transform.capitalize': 'Capitaliser',
  'transform.lowercase': 'Basse-case',
  'transform.uppercase': 'En majuscules',
  'transform.title-case': "Titre de l'affaire",
  'transform.trim': 'Espace blanc',
  'transform.prefix': 'Ajouter le préfixe',
  'transform.suffix': 'Ajouter le suffixe',
  'transform.replace': 'Trouver et remplacer',
  'transform.fallback': 'Retour en arrière pour manquant ou nul',
  'transform.textToAdd': 'Texte à ajouter',
  'transform.find': 'Rechercher',
  'transform.replacement': 'Remplacer par',
  'transform.replaceHint':
    'Remplace toutes les correspondances exactes. Le texte est littéral; les expressions régulières ne sont pas utilisées.',
  'transform.fallbackType': 'Type de recul',
  'transform.fallbackValue': 'Valeur de chute',
  'transform.text': 'Texte',
  'transform.json': 'Valeur JSON',
  'transform.invalidFallback':
    'Saisissez JSON valide, comme null, false, 0, "text", un objet, ou un tableau. Cette modification est enregistrée lorsque JSON est valide.',
  'transform.add': 'Ajouter la transformation',
  'transform.outputHint': 'Passe la valeur sélectionnée et transformée au nœud suivant',
  'transform.summary': ({ path, count }: { path: string; count: number }) =>
    `${path} · ${count} ${count === 1 ? 'transformation' : 'transformations'}`,
  'transform.operation': ({ number }: { number: number }) => `Transformation ${number}`,
  'transform.moveUp': ({ number }: { number: number }) =>
    `Déplacer la transformation ${number} vers le haut`,
  'transform.moveDown': ({ number }: { number: number }) =>
    `Déplacer la transformation ${number} vers le bas`,
  'transform.remove': ({ number }: { number: number }) => `Supprimer la transformation ${number}`,
  'common.enterFullscreen': "Saisissez l'écran complet",
  'common.exitFullscreen': 'Sortie en plein écran',
  'nodeInspector.requestTemplates':
    "Utilisez les données entrantes dans le URL, les en-têtes ou le corps avec {{name}} ou {{user.name}}. Les index d'Array tels que {{items[0].id}} fonctionnent également. Les variables manquantes arrêtent la requête.",
  'errors.data.emptyRequestTemplatePath':
    "Saisissez un chemin de données à l'intérieur de l'appareil de template de requête.",
  'errors.data.unclosedRequestTemplate':
    'Fermez les variables du modèle de demande avec deux accessoires de fermeture.',
  'errors.data.unresolvedRequestTemplatePath': ({ path }: { path: string }) =>
    `Demander le chemin de données du modèle =${path}=2 n'a pas pu être résolu.`,
  'errors.data.emptyVariable':
    "Saisissez un nom de variable à l'intérieur de {{ }}; utilisez {{$}} pour toute la valeur entrante.",
  'errors.data.unclosedVariable':
    'Fermez chaque variable avec des bretelles correspondantes, par exemple {{name}}.',
  'errors.data.missingTargetVariable': ({ name }: { name: string }) =>
    `La variable =${name}= est manquante dans le sélecteur d'éléments ou le nom d'attribut.`,
  'aiSettings.assistantCredentials': 'Pouvoirs des assistants',
  'aiSettings.aiSettings': "Paramètres de l'IA",
  'aiSettings.yourAiConnection': 'VOTRE CONNECTION',
  'aiSettings.aiSettings2': "Paramètres de l'IA",
  'aiSettings.lockedUnlockToUseAi': "Verrouillé — déverrouillage pour utiliser l'IA",
  'aiSettings.unavailableRestoreOrRemoveBrowserSettings':
    'Indisponible — restaurer ou supprimer les paramètres du navigateur',
  'aiSettings.noSavedConfiguration': 'Pas de configuration enregistrée',
  'aiSettings.noActiveProvider': 'Pas de prestataire actif',
  'canvasChat.checkAiConfiguration':
    "Vérifiez la configuration du serveur ou enregistrez un fournisseur dans les paramètres de l'IA.",
  'aiSettings.browserSettingsReady': 'Paramètres du navigateur prêts',
  'aiSettings.aiProviders': "Fournisseurs d'IA",
  'aiSettings.active': 'En activité',
  'aiSettings.invalidEndpoint': "Critère d'évaluation non valide",
  'aiSettings.settingsUnavailable': 'Paramètres non disponibles.',
  'aiSettings.browserCredentialsRequireAnHttpsAiServer':
    'Les identifiants du navigateur nécessitent un serveur AI HTTPS.',
  'aiSettings.labelBrowserSettingsAreLockedUnlockBeforeUsingOrActivatingThem': ({
    label,
  }: {
    label: string;
  }) =>
    `Les paramètres du navigateur ${label} sont verrouillés. Déverrouillez avant de les utiliser ou de les activer.`,
  'aiSettings.labelSavedConfigurationIsReadySavedModelModel': ({
    label,
    model,
  }: {
    label: string;
    model: string;
  }) => `La configuration enregistrée ${label} est prête. Modèle sauvegardé: ${model}.`,
  'aiSettings.configureLabelBelowThenSaveAndActivateIt': ({ label }: { label: string }) =>
    `Configurez ${label} ci-dessous, puis enregistrez et activez-le.`,
  'aiSettings.selfHostedSetupInformation': 'Informations de configuration auto-hosted',
  'aiSettings.enterTheApiBaseUrlOfYourSelfHostedOpenaiCompatibleModel':
    "Connectez-vous à un serveur de modèle compatible OpenAI en utilisant n'importe quel HTTP(S) API base URL. Les demandes proviennent du moteur de recherche, de sorte que le serveur doit être accessible à partir de là; localhost se réfère à la machine de recherche de moteur de recherche.",
  'aiSettings.unlockedUseActivateSavedConfigurationToSelectThisProvider':
    'Déverrouillé. Utilisez Activer la configuration sauvegardée pour sélectionner ce fournisseur.',
  'aiSettings.labelSavedAndActivated': ({ label }: { label: string }) =>
    `${label} enregistré et activé.`,
  'aiSettings.selfHostedApiBaseUrl': 'Base API autoportée URL',
  'aiSettings.enterAKeyToReplaceSettingsUseActivateForSavedSettings':
    'Saisissez une clé pour remplacer les paramètres; utilisez Activer pour les paramètres sauvegardés',
  'aiSettings.hideApiKey': 'Cacher la touche API',
  'aiSettings.showApiKey': 'Afficher la clé API',
  'aiSettings.enterAnAvailableModelId': 'Entrez un modèle disponible ID',
  'aiSettings.passphraseToUnlock': 'Une phrase de passe pour déverrouiller',
  'aiSettings.encryptionPassphraseAtLeast12Characters':
    'Phrase de chiffrement (au moins 12 caractères)',
  'aiSettings.unlockBrowserSettings': 'Déverrouiller les paramètres du navigateur',
  'aiSettings.saveAndActivate': 'Enregistrer et activer',
  'aiSettings.labelActivatedUsingSavedSettings': ({ label }: { label: string }) =>
    `${label} activé en utilisant les paramètres enregistrés.`,
  'aiSettings.activateSavedConfiguration': 'Activer la configuration enregistrée',
  'aiSettings.lock': 'Verrouillage',
  'aiSettings.labelConfigurationRemovedConfigureItAgainBelowWhenYouReReady': ({
    label,
  }: {
    label: string;
  }) =>
    `Configuration ${label} supprimée. Configurez-la à nouveau en dessous lorsque vous êtes prêt.`,
  'aiSettings.removeBrowserSettings': 'Supprimer les paramètres du navigateur',
  'aiSettings.yourBrowserNormallyKeepsOtherWebsitesFromAccessingYourSavedApiKey':
    "Votre navigateur empêche normalement d'autres sites Web d'accéder à votre clé API enregistrée. Bien que la clé soit déverrouillée, le code nuisible dans cette application ou extensions de navigateur avec des permissions spéciales pourrait encore y accéder. Choisissez une forte phrase de passe que vous n'utilisez pas ailleurs, et gardez-la en sécurité — nous ne pouvons pas le récupérer si vous l'oubliez.",
  'aiSettings.confirmNewServerOrigin': "Confirmer l'origine du nouveau serveur",
  'activityPanel.today': "Aujourd'hui",
  'activityPanel.yesterday': 'Hier',
  'activityPanel.unknownDate': 'Date inconnue',
  'activityPanel.recentActivity': 'Activité récente',
  'activityPanel.seeWhoChangedThisWorkflowAndWhen':
    'Voyez qui a changé ce flux de travail et quand.',
  'activityPanel.unknownTime': 'Heure inconnue',
  'activityPanel.youReAllCaughtUp': 'Vous êtes tous rattrapés',
  'activityPanel.noActivityYet': "Pas encore d'activité",
  'activityPanel.changesToThisWorkflowWillAppearHere':
    'Des modifications à ce flux de travail apparaîtront ici.',
  'canvasChat.addAWelcomePopoverAfterA2SecondDelay':
    'Ajouter un popover de bienvenue après un délai de 2 secondes',
  'canvasChat.explainThisWorkflow': 'Expliquez ce que fait ce workflow',
  'canvasChat.changeTheSelectedStep': 'Modifier les nœuds sélectionnés pour',
  'canvasChat.explanationInterrupted':
    'Explication arrêtée. Les changements de flux de travail ont été appliqués. Utilisez Annuler pour les revenir.',
  'canvasChat.stoppedNoChangesWereMade': "Aucun changement n'a été apporté.",
  'canvasChat.valueNoChangesWereMade': ({ value }: { value: string }) =>
    `${value} Aucun changement n'a été apporté.`,
  'canvasChat.aiChat': 'Chat IA',
  'canvasChat.yourWorkflowAssistant': 'Votre assistante de flux de travail',
  'canvasChat.startANewConversation': 'Démarrer une nouvelle conversation',
  'canvasChat.newConversation': 'Nouvelle conversation',
  'canvasChat.closeAiChat': 'Fermer le chat AI',
  'canvasChat.unlockActiveproviderInSettingsBelowToUseAi': ({
    activeProvider,
  }: {
    activeProvider: string;
  }) => `Déverrouillez ${activeProvider} dans les paramètres AI pour utiliser l'IA`,
  'canvasChat.aiConfigurationIsIncorrectForActiveproviderCheckSettingsBelow': ({
    activeProvider,
  }: {
    activeProvider: string;
  }) => `La configuration AI est incorrecte pour ${activeProvider}. Vérifiez les paramètres AI.`,
  'canvasChat.workingWithYourCurrentCanvas': 'Travailler avec votre toile actuelle',
  'canvasChat.aiConversation': 'Entretien avec AI',
  'canvasChat.whatWouldYouLikeToCreate': 'Que voulez-vous créer ?',
  'canvasChat.askMeToAddStepsAdjustTheirSettingsOrConnectYourJourney':
    "Demandez-moi d'ajouter des étapes, d'ajuster leurs paramètres ou de connecter votre voyage.",
  'canvasChat.connectYourAiAssistant': 'Connectez votre assistante AI',
  'canvasChat.aiChatIsReadyForSetupAskYourWorkspaceAdministratorToConnect':
    "Le chat AI est prêt pour la configuration. Demandez à votre administrateur d'espace de travail de connecter le service assistant pour l'activer.",
  'canvasChat.you': 'Toi',
  'canvasChat.visualDxpAi': 'IA de Visual DXP',
  'canvasChat.workingOnYourWorkflow': 'Travailler sur votre workflow...',
  'canvasChat.reasoningSummary': 'Résumé des motifs',
  'canvasChat.messageTheWorkflowAssistant': "Messager l'assistant de flux de travail",
  'canvasChat.describeAChangeToYourWorkflow': 'Décrivez un changement à votre workflow...',
  'canvasChat.connectTheAssistantToStartChatting':
    "Connectez l'assistant pour commencer à discuter",
  'canvasChat.stopGenerating': 'Arrêter de générer',
  'canvasChat.sendMessage': 'Envoyer un message',
  'canvasChat.changesAreUndoableTestYourWorkflowBeforePublishing':
    'Les modifications sont irréalisables. Testez votre workflow avant de publier.',
  'canvasHelp.addAStep': 'Ajouter une étape',
  'canvasHelp.clickAnIconInTheNodeLibraryOrDragItOntoThe':
    'Cliquez sur une icône dans la bibliothèque de nœuds ou faites-la glisser sur la toile. Passez sur une icône pour voir son nom. Commencez votre voyage avec un trigger.',
  'canvasHelp.arrangeAndConfigure': 'Arranger et configurer',
  'canvasHelp.dragNodesToMoveThemClickANodeToOpenItsSettings':
    'Faites glisser les nœuds pour les déplacer. Cliquez sur un nœud pour ouvrir ses paramètres, où vous pouvez également le dupliquer ou le supprimer. Maintenez Maj et cliquez sur des nœuds pour les ajouter à la sélection ou les supprimer. Déplacez les nœuds sélectionnés ensemble.',
  'canvasHelp.leaveANote': 'Laissez une note',
  'canvasHelp.addANoteAndTypeDirectlyOnTheCanvasSelectTextThen':
    "Ajoutez une Note et tapez directement sur la toile. Sélectionnez le texte, puis utilisez ses paramètres pour faire cette sélection en gras, en italique, ou frappé à travers. Vous pouvez également changer l'arrière-plan ou choisir la transparence. Faites glisser son en-tête pour la déplacer.",
  'canvasHelp.groupNodesInAFrame': 'Grouper les nœuds dans un cadre',
  'canvasHelp.addAFrameAndGiveItANameInItsSettingsDrop':
    "Ajouter un cadre et lui donner un nom dans ses paramètres. Déposer les nœuds complètement à l'intérieur, ou redimensionner le cadre autour d'eux. Faites glisser son en-tête pour déplacer tout le groupe. Faites glisser un nœud à l'extérieur pour le supprimer du groupe; supprimer un cadre garde ses nœuds.",
  'canvasHelp.connectYourSteps': 'Connectez vos étapes',
  'canvasHelp.dragFromTheCircleOnTheRightOfOneNodeToThe':
    "Faites glisser du cercle à droite d'un nœud vers le cercle à gauche d'un autre. Cliquez sur une connexion pour modifier son nom. Une condition utilise sa sortie supérieure lorsque la condition correspond et sa sortie inférieure autrement.",
  'canvasHelp.moveAroundTheCanvas': 'Déplacer autour de la toile',
  'canvasHelp.useVariables': 'Utiliser les variables',
  'canvasHelp.useVariablesDescription':
    "HTTP Les nœuds de demande produisent des données qui circulent d'étape en étape le long des connexions. Dans n'importe quel paramètre de texte de nœud, les variables sont remplacées par les champs de données qu'elles pointent lorsque le workflow tourne. {{user.name}} pour insérer un nom, {{items[0].name}} pour le premier point, ou {{$}} pour toute la valeur entrante.",
  'canvasHelp.dragEmptySpaceToPanScrollPinchOrUseTheZoomButtons':
    "Maintenez le bouton / Ctrl et déplacez la souris dans la poêle sans cliquer, ou faites glisser l'espace vide comme d'habitude. Faites défiler, pincez ou utilisez les boutons de zoom pour zoomer.",
  'canvasHelp.canvasHelp': 'Aide sur toile',
  'canvasHelp.howToUseTheCanvas': 'Comment utiliser la toile',
  'canvasHelp.closeCanvasHelp': "Fermer l'aide de toile",
  'canvasHelp.canvasInstructions': 'Instructions pour la toile',
  'common.undo': 'Annuler',
  'canvasHelp.ctrlZ': 'Ctrl + Z',
  'common.redo': 'Rétablir',
  'canvasHelp.ctrlShiftZ': 'Ctrl + Maj + Z',
  'canvasHelp.removeSelected': 'Supprimer la sélection',
  'canvasHelp.deleteBackspace': 'Supprimer / Espace arrière',
  'edgeInspector.connectionConfiguration': 'Configuration de la connexion',
  'edgeInspector.connectionDetails': 'DÉTAILS DE CONNECTION',
  'edgeInspector.closeConnectionDetails': 'Fermer les détails de la connexion',
  'edgeInspector.connection': 'Connexion',
  'edgeInspector.betweenWorkflowSteps': 'Entre les étapes du processus',
  'edgeInspector.connectionName': 'Nom de la connexion',
  'edgeInspector.eGContinueToWelcome': 'Par exemple, continuer à accueillir',
  'edgeInspector.shownOnTheConnectionLeaveEmptyToHideTheName':
    'Montré sur la connexion. Laisser vide pour cacher le nom.',
  'edgeInspector.deleteConnection': 'Supprimer la connexion',
  'elementPicker.elementFoundOnThePage': 'Élément trouvé sur la page.',
  'elementPicker.noMatchingElementFoundYouCanStillUseThisSelector':
    'Aucun élément correspondant trouvé. Vous pouvez toujours utiliser ce sélecteur.',
  'elementPicker.thisWebsiteCouldnTConnectToThePickerCheckTheSetupBelow':
    "Ce site Web ne pouvait pas se connecter au sélecteur. Vérifiez l'installation ci-dessous, puis essayez de nouveau Charger le site Web.",
  'elementPicker.selectAnElement': 'Sélectionner un élément',
  'elementPicker.pointClickAndConnectYourExperience':
    'Pointez, cliquez et connectez votre expérience.',
  'elementPicker.closeElementPicker': "Fermez le sélecteur d'éléments",
  'elementPicker.selectionModeIsOn': 'Le mode de sélection est activé',
  'elementPicker.connectingToWebsite': 'Connexion au site web...',
  'elementPicker.connectionRequired': 'Connexion requise',
  'elementPicker.hoverToInspectClickToSelect': "Passez à l'inspection · Cliquez pour sélectionner",
  'elementPicker.websiteSetup': 'Configuration du site Web',
  'elementPicker.websiteElementSelectionPreview': 'Aperçu de la sélection des éléments du site Web',
  'elementPicker.enterAWebsiteUrlToGetStarted': 'Entrez un site web URL pour commencer.',
  'elementPicker.connectingElementPicker': "Se connecter au sélecteur d'éléments",
  'elementPicker.elementSelected': 'Élément sélectionné',
  'elementPicker.cssSelector': 'Sélecteur CSS',
  'elementPicker.clickAnElementOrEnterACssSelector':
    'Cliquez sur un élément ou entrez un sélecteur CSS',
  'elementPicker.enterAValidCssSelector': 'Saisissez un sélecteur CSS valide.',
  'elementPicker.yourSelectorWillBeSavedToThisStep':
    'Votre sélecteur sera enregistré à cette étape.',
  'common.cancel': 'Annuler',
  'elementPicker.useElement': "Élément d'utilisation",
  'frameCard.dragToMoveThisFrameAndItsNodes': 'Faites glisser pour déplacer ce cadre et ses nœuds',
  'frameCard.frame': 'Cadre',
  'frameCard.dropNodesInsideToGroupThem': "Déposer les nœuds à l'intérieur pour les grouper",
  'isolatedPreview.theDemoCouldNotLoadReloadToTryAgain':
    "La démo n'a pas pu charger. Recharger pour essayer à nouveau.",
  'isolatedPreview.theIsolatedPreviewCouldNotRunThisWorkflow':
    "L'aperçu isolé ne pouvait pas exécuter ce workflow.",
  'isolatedPreview.step': 'Étape',
  'isolatedPreview.theWebsiteCouldNotLoad': 'Le site Web ne pouvait pas charger.',
  'nodeInspector.runsWhenTheSelectedEventOccurs':
    "Exécute lorsque l'événement sélectionné se produit",
  'nodeInspector.passesResponseDataOrAnErrorObjectToTheNextNode':
    "Passe des données de réponse ou un objet d'erreur au nœud suivant",
  'nodeInspector.runsAfterTheElementsAreUpdated': 'Exécute après la mise à jour des éléments',
  'nodeInspector.runsAfterTheCookieIsSaved': "Exécute après l'enregistrement du cookie",
  'nodeInspector.runsAfterThePause': 'Exécute après la pause',
  'nodeInspector.runsAfterThePopoverIsDisplayed': "Exécute après l'affichage du popover",
  'nodeInspector.runsAfterTheTourEnds':
    'Exécute après que le visiteur a terminé ou ferme la visite',
  'nodeInspector.tourHint':
    'Chaque étape est un popover avec les boutons Précédent, Suivant et Terminé, et une seule étape est visible à la fois. Faite et le bouton de fermeture terminent la visite et lancent le nœud suivant. Les données entrantes passent à travers inchangé.',
  'nodeInspector.passesTheEventDetailToTheNextNode':
    "Exécute lorsque l'événement personnalisé se produit et passe ses détails au nœud suivant",
  'nodeInspector.passesSubmittedFormDataToTheNextNode':
    'Attend que le formulaire soit soumis, puis passe ses champs au nœud suivant',
  'nodeInspector.popoverFormDetected':
    "Ce popover contient un formulaire, de sorte que le workflow attend ici jusqu'à ce que le visiteur le soumet. Le formulaire n'est jamais envoyé: ses champs sont capturés et passés au nœud suivant, par exemple {{email}}. Les noms de champs répétés deviennent des tableaux.",
  'nodeInspector.collectsFormData': 'Collecte des données du formulaire',
  'nodeInspector.targetElement': 'Élément cible',
  'nodeInspector.optionalWithoutAnAnchorChooseAFixedScreenPosition':
    "Optionnel. Sans ancre, choisissez une position d'écran fixe.",
  'nodeInspector.useACssSelectorOrPickAnElementFromYourWebsite':
    'Utilisez un sélecteur CSS ou choisissez un élément dans votre site Web.',
  'nodeInspector.eGSignupButton': 'Par exemple : bouton #signup',
  'nodeInspector.pickAnElementFromYourWebsite': 'Choisissez un élément dans votre site Web',
  'nodeInspector.selectOnWebsite': 'Sélectionnez sur le site Web',
  'nodeInspector.labelConfiguration': ({ label }: { label: string }) => `Configuration ${label}`,
  'nodeInspector.closeItemnameDetails': ({ itemName }: { itemName: string }) =>
    `Fermer les détails de ${itemName}`,
  'nodeInspector.canvasGroup': 'Groupe de toiles',
  'nodeInspector.canvasAnnotation': 'Annotation sur toile',
  'nodeInspector.workflowStep': 'Étape du flux de travail',
  'nodeInspector.frameName': 'Nom du cadre',
  'nodeInspector.noteName': 'Nom de la note',
  'nodeInspector.stepName': "Nom de l'étape",
  'nodeInspector.groupingNodes': 'Nœuds de regroupement',
  'nodeInspector.textAppearance': 'Texte & apparence',
  'nodeInspector.parameters': 'Paramètres',
  'nodeInspector.dropNodesFullyInsideThisFrameToGroupThemDragItsHeader':
    "Faites glisser son en-tête pour déplacer le groupe, ou redimensionnez ses bords pour entourer les nœuds existants. Faites glisser un nœud à l'extérieur pour le libérer. Supprimez le cadre garde ses nœuds et ses connexions.",
  'nodeInspector.noteText': 'Note texte',
  'nodeInspector.youCanAlsoEditThisTextDirectlyOnTheCanvas':
    'Vous pouvez également modifier ce texte directement sur la toile.',
  'nodeInspector.startWhen': 'Démarrer lorsque',
  'nodeInspector.chooseASupportedTriggerEvent':
    'Choisissez un événement déclencheur pris en charge.',
  'nodeInspector.method': 'Méthode',
  'nodeInspector.requestUrl': 'Demande URL',
  'nodeInspector.headers': 'En-têtes',
  'nodeInspector.enterAJsonObjectLeaveEmptyForDefaultHeaders':
    'Saisissez un objet JSON avec des valeurs de chaîne. Laissez vide pour les en-têtes par défaut.',
  'nodeInspector.requestBody': 'Organisme de demande',
  'nodeInspector.sentAsTheRawRequestBody': 'Envoyé comme le corps de requête brut.',
  'nodeInspector.theApiMustAllowRequestsFromYourWebsiteThroughCors':
    "Le API doit autoriser les demandes provenant de votre site Web par l'intermédiaire de CORS.",
  'nodeInspector.action': 'Action',
  'nodeInspector.replaceImage': "Remplacer l'image",
  'nodeInspector.imageUrl': 'URL de l’image',
  'nodeInspector.imageAlt': 'Texte Alt (facultatif)',
  'nodeInspector.imageAltHint':
    'Laisser en blanc pour préserver la description actuelle. Supporte {{variables}}.',
  'nodeInspector.keepExistingAlt': 'Garder le texte alt existant',
  'nodeInspector.imagePreview': "Aperçu de l'image de remplacement",
  'nodeInspector.imagePreviewHint':
    'Utilisez un HTTP(S) URL complet pour un aperçu. URLs et variables relatives résolvent sur la page cible.',
  'nodeInspector.changeText': 'Modifier le texte',
  'nodeInspector.replaceHtml': 'Remplacer HTML',
  'nodeInspector.addCssClass': 'Ajouter une classe CSS',
  'nodeInspector.removeCssClass': 'Supprimer la classe CSS',
  'nodeInspector.hideElement': "Masquer l'élément",
  'nodeInspector.showElement': "Afficher l'élément",
  'nodeInspector.setAttribute': "Définir l'attribut",
  'nodeInspector.attributeName': "Nom de l'attribut",
  'nodeInspector.eGAriaLabel': 'par exemple aria-label',
  'nodeInspector.htmlContent': 'Contenu de HTML',
  'nodeInspector.cssClassNames': 'Noms de classe CSS',
  'nodeInspector.attributeValue': "Valeur de l'attribut",
  'nodeInspector.newText': 'Nouveau texte',
  'nodeInspector.separateMultipleClassNamesWithSpaces':
    'Séparer plusieurs noms de classes avec des espaces.',
  'nodeInspector.enterAValue': 'Saisissez une valeur...',
  'nodeInspector.cookieName': 'Nom du cookie',
  'nodeInspector.eGAudience': 'Par exemple, public',
  'nodeInspector.cookieValue': 'Valeur des cookies',
  'nodeInspector.anEmptyValueIsAllowed': 'Une valeur vide est permise.',
  'nodeInspector.eGReturning': 'p.ex. retour',
  'nodeInspector.expiration': 'Expiration',
  'nodeInspector.browserSession': 'Session du navigateur',
  'nodeInspector.afterANumberOfDays': 'Après plusieurs jours',
  'nodeInspector.expiresAfter': 'Expire après',
  'nodeInspector.from1To400Days': 'De 1 à 400 jours.',
  'nodeInspector.days': 'jours',
  'nodeInspector.savesTheCookieForAllPagesOnThisWebsiteALaterCondition':
    'Enregistre le cookie pour toutes les pages de ce site Web. Une condition ultérieure peut vérifier son nom et sa valeur.',
  'nodeInspector.waitFor': 'Attendre',
  'nodeInspector.1000Milliseconds1SecondMaximum24Hours':
    '1 000 millisecondes = 1 seconde. 24 heures maximum.',
  'nodeInspector.ms': 'ms',
  'nodeInspector.howItWorks': 'Comment ça marche',
  'nodeInspector.conditionType': 'Type de condition',
  'nodeInspector.elementExistsHelp':
    "Vérifie si un élément correspondant au sélecteur CSS existe sur la page lorsque cette étape s'exécute. Prend le chemin vrai s'il est trouvé, ou le faux chemin si non. Saisissez un sélecteur ou utilisez Sélectionner sur le site Web pour choisir un élément.",
  'nodeInspector.elementExists': 'Élément existe',
  'nodeInspector.incomingData': 'Données entrantes',
  'nodeInspector.userDevice': 'Appareil utilisateur',
  'nodeInspector.userLanguage': 'Langue utilisée',
  'nodeInspector.referrerDomain': 'Domaine référent',
  'nodeInspector.withinDateRange': 'Dans les limites de la date',
  'nodeInspector.weekdays': 'Jours de semaine',
  'nodeInspector.weekdaysHelp':
    "Correspond à n'importe quel jour sélectionné lorsque cette condition tourne. Sélectionnez au moins un jour.",
  'weekday.monday': 'Lundi',
  'weekday.tuesday': 'Mardi',
  'weekday.wednesday': 'Mercredi',
  'weekday.thursday': 'Jeudi',
  'weekday.friday': 'Vendredi',
  'weekday.saturday': 'Samedi',
  'weekday.sunday': 'Dimanche',
  'summary.weekdays': ({ days, zone }: { days: string; zone: string }) =>
    `${days} · ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'Visiteur local'}`,
  'nodeInspector.fixedTimeZone': 'Fuseau horaire spécifique (hors UTC)',
  'nodeInspector.utcOffset': 'Dépassement de UTC (heures)',
  'nodeInspector.utcOffsetHelp': "De -12 à +14. Pas de réglage d'économie de jour.",
  'nodeInspector.timeOfDay': 'Heure de la journée',
  'nodeInspector.urlSearchParameter': 'Paramètre de recherche URL',
  'nodeInspector.cookies': 'Cookies',
  'nodeInspector.evaluatesDataReceivedThroughTheIncomingConnectionSuchAsAnHttpResponse':
    "Évaluer les données reçues par la connexion entrante, comme une réponse HTTP. Choisissez une valeur et un opérateur pour effectuer l'exécution via True ou False.",
  'nodeInspector.operator': 'Opérateur',
  'nodeInspector.comparisonValue': 'Valeur de comparaison',
  'nodeInspector.trueWhenThisCssSelectorMatchesAnElement':
    'Vrai quand ce sélecteur CSS correspond à un élément.',
  'nodeInspector.usesTheBrowserSDeviceInformationWithUserAgentDetectionAsA':
    "Utilise l'information de l'appareil du navigateur, avec la détection de l'agent utilisateur comme un repli.",
  'nodeInspector.checksThePrimaryBrowserLanguageUseEnForAnyEnglishVariantOr':
    "Vérifie la langue principale du navigateur. Utilisez fr pour n'importe quelle variante anglaise, ou fr-US pour une localisation exacte.",
  'nodeInspector.matchesTheExactDomainIgnoringProtocolPortAndPathSubdomainsAreDistinct':
    'Correspond au domaine exact, ignorant le protocole, le port et le chemin. Les sous-domaines sont distincts : example.com ne correspond pas à www.example.com. Une référence manquante prend le faux chemin.',
  'nodeInspector.checksTheCurrentPageUrlAnyMatchingValueInARepeatedParameter':
    'Vérifie la page actuelle URL. Toute valeur correspondante dans un paramètre répété compte.',
  'nodeInspector.checksCookiesLocalstorageAndSessionstorageOnThisWebsiteTrueIfAnySource':
    'Vérifie les cookies, localStorage et sessionStorage sur ce site Web. Vrai si une source contient le nom et la valeur. Les noms et les valeurs des cookies sont décodés URL. Si aucune ne correspond, le chemin Faux tourne.',
  'nodeInspector.exactCaseSensitiveMatchAnEmptyValueMatchesOnlyAPresentEmpty':
    "Une valeur vide ne correspond qu'à une variable actuelle et vide.",
  'nodeInspector.eGLoggedIn': 'p.ex. .logged-in',
  'nodeInspector.deviceIs': 'Le périphérique est',
  'nodeInspector.chooseADevice': 'Choisir un périphérique',
  'nodeInspector.desktop': 'Bureau',
  'nodeInspector.mobile': 'Mobile',
  'nodeInspector.languageIs': 'La langue est:',
  'nodeInspector.eGEnEsEnUs': 'p.ex. en, es, en-US',
  'nodeInspector.referrerDomainEquals': 'Le domaine du référent est égal',
  'nodeInspector.exampleCom': 'example.com',
  'nodeInspector.dateBasedOn': 'Date fondée sur',
  'nodeInspector.timeBasedOn': 'Temps basé sur',
  'nodeInspector.visitorLocalDate': 'Date locale du visiteur',
  'nodeInspector.visitorLocalTime': 'Heure locale des visiteurs',
  'nodeInspector.utc': 'UTC',
  'nodeInspector.startDate': 'Date de début',
  'nodeInspector.endDate': 'Date de fin',
  'nodeInspector.startTime': 'Heure de début',
  'nodeInspector.endTime': 'Heure de fin',
  'nodeInspector.parameterName': 'Nom du paramètre',
  'nodeInspector.cookieOrStorageKey': 'Cookie ou clé de stockage',
  'nodeInspector.eGUtmSource': 'par exemple utm_source',
  'nodeInspector.valueEquals': 'Valeur égale',
  'nodeInspector.eGNewsletter': "Par exemple, bulletin d'information",
  'nodeInspector.numberOfRepetitions': 'Nombre de répétitions',
  'nodeInspector.times': 'heures',
  'nodeInspector.contentType': 'Type de contenu',
  'nodeInspector.customHtml': 'Personnalisé HTML',
  'nodeInspector.embeddedWebsite': 'Site Web intégré',
  'nodeInspector.websiteUrl': 'Site web URL',
  'nodeInspector.theWebsiteMustAllowEmbeddingInAnIframe':
    "Le site Web doit permettre l'intégration dans un iframe.",
  'nodeInspector.popoverAnimation': 'Animation',
  'nodeInspector.animationNone': 'Aucune',
  'nodeInspector.animationFade': 'Fondu',
  'nodeInspector.animationSlide': 'Diapositive',
  'nodeInspector.animationZoom': 'Zoom',
  'nodeInspector.animationBounce': 'Rebond',
  'nodeInspector.animationHint':
    "Les animations jouent dans l'aperçu. La direction suit la position popover.",
  'nodeInspector.position': 'Fonction',
  'nodeInspector.centerOfScreen': "Centre d'écran",
  'nodeInspector.topLeft': 'En haut à gauche',
  'nodeInspector.topRight': 'En haut à droite',
  'nodeInspector.bottomLeft': 'En bas à gauche',
  'nodeInspector.bottomRight': 'En bas à droite',
  'nodeInspector.nextToAnElement': "À côté d'un élément",
  'nodeInspector.anchorElement': "Élément d'ancrage",
  'nodeInspector.popoverWidth': 'Largeur popover',
  'nodeInspector.chooseAWidthBetween240And960Pixels':
    'Choisissez une largeur entre 240 et 960 pixels.',
  'nodeInspector.px': 'Px',
  'nodeInspector.contentPreview': 'PRÉVUE DU CONTENU',
  'nodeInspector.openFullscreenContentPreview': "Ouvrir l'aperçu du contenu en plein écran",
  'nodeInspector.previewOnTheDemoWebsite': 'Aperçu sur le site de démonstration',
  'nodeInspector.fullscreen': 'Plein écran',
  'nodeInspector.popoverHtmlPreview': 'Aperçu Popover HTML',
  'nodeInspector.previewYourPopoverInPositionOnTheDemoWebsite':
    'Prévisualiser votre popover en position sur le site de démonstration.',
  'nodeInspector.outputs': 'Produits',
  'nodeInspector.true': 'Vrai',
  'nodeInspector.conditionMatches': 'État des allumettes',
  'nodeInspector.conditionMatchesWithData': 'Transmet les données lorsque la condition correspond',
  'nodeInspector.false': 'Faux',
  'nodeInspector.conditionDoesNotMatch': 'La condition ne correspond pas',
  'nodeInspector.conditionDoesNotMatchWithData':
    'Transmet les données lorsque la condition ne correspond pas',
  'nodeInspector.body': 'Corps',
  'nodeInspector.runsEachRepetition': 'Exécute chaque répétition',
  'nodeInspector.done': 'Fait',
  'nodeInspector.runsAfterTheLastOne': 'Il court après le dernier.',
  'nodeInspector.connectTheStepsToRepeatToBodyConnectTheNextStepTo':
    'Connectez les étapes à répéter au Corps. Connectez la prochaine étape à Terminé.',
  'nodeInspector.data': 'Données',
  'nodeInspector.next': 'Suivant',
  'nodeInspector.duplicateItemname': ({ itemName }: { itemName: string }) =>
    `Duplicate ${itemName}`,
  'nodeInspector.actions': 'Actions de nœuds',
  'nodeInspector.edit': 'Modifier',
  'nodeInspector.duplicate': 'Dupliquer',
  'nodeInspector.deleteItemname': ({ itemName }: { itemName: string }) => `Supprimer ${itemName}`,
  'nodeInspector.delete': 'Supprimer',
  'nodeLibrary.moreNodes': 'Plus de nœuds',
  'nodeLibrary.nodeLibrary': 'Bibliothèque de nœuds',
  'nodeLibrary.addLabel': ({ label }: { label: string }) => `Ajouter : ${label}`,
  'noteCard.dragToMoveNote': 'Faites glisser pour déplacer la note',
  'noteCard.note': 'Note',
  'noteCard.valueText': ({ value }: { value: string }) => `Texte ${value}`,
  'noteControls.yellow': 'Jaune',
  'noteControls.green': 'Vert',
  'noteControls.blue': 'Bleu',
  'noteControls.purple': 'Pourpre',
  'noteControls.pink': 'Rose',
  'noteControls.white': 'Blanc',
  'noteControls.transparent': 'Transparent',
  'noteControls.bold': 'Poêle',
  'noteControls.italic': 'italique',
  'noteControls.strikethrough': 'Grèves',
  'noteControls.textStyle': 'Style de texte',
  'noteControls.selectTextInTheNoteOrAboveThenChooseAStyle':
    'Sélectionnez le texte dans la note ou au-dessus, puis choisissez un style.',
  'noteControls.background': 'Historique',
  'noteControls.labelBackground': ({ label }: { label: string }) => `Fond ${label}`,
  'noteControls.customBackgroundColor': "Couleur d'arrière-plan personnalisée",
  'noteControls.customColor': 'Couleur personnalisée',
  'noteTextEditor.writeANote': 'Écris une note...',
  'popoverEditor.formDetected':
    "Formulaire détecté : le workflow attend qu'il soit soumis et passe ses champs au nœud suivant au lieu de l'envoyer.",
  'popoverEditor.pickingHint':
    "Cliquez sur un élément de l'aperçu pour l'utiliser comme ancre. Appuyez sur Esc pour annuler.",
  'popoverEditor.pickingUnavailable':
    "La sélection des éléments n'est pas disponible sur ce site Web. Entrez un sélecteur CSS à la place.",
  'popoverEditor.editPopover': 'Modifier la fenêtre contextuelle',
  'popoverEditor.description':
    "Personnalisez le contenu, l'apparence et la position de votre popover, et prévisualisez-le sur votre site Web.",
  'popoverEditor.settings': 'Paramètres popover',
  'popoverEditor.openHint': "Modifier le contenu et l'apparence en prévisualisant les résultats.",
  'popoverEditor.unsavedChanges': 'Changements de popover non enregistrés',
  'popoverEditor.previewHint':
    "Prévisualiser les changements sur le bureau ou mobile avant d'enregistrer.",
  'popoverEditor.cancelTitle': 'Jeter les changements de popovers non sauvés?',
  'popoverPreview.centerOfScreen': "Centre d'écran",
  'popoverPreview.topLeft': 'En haut à gauche',
  'popoverPreview.topRight': 'En haut à droite',
  'popoverPreview.bottomLeft': 'En bas à gauche',
  'popoverPreview.bottomRight': 'En bas à droite',
  'popoverPreview.nextToAnElement': "À côté d'un élément",
  'popoverPreview.fullscreenPopoverPreview': 'Aperçu du popover plein écran',
  'popoverPreview.contentPreview': 'PRÉVUE DU CONTENU',
  'popoverPreview.popover': 'Fenêtre contextuelle',
  'popoverPreview.restartPreview': "Redémarrer l'aperçu",
  'popoverPreview.closePopoverPreview': "Fermer l'aperçu du popover",
  'popoverPreview.closePreviewEsc': "Fermer l'aperçu (Esc)",
  'popoverPreview.demoWebsite': 'Site Web de démonstration',
  'popoverPreview.px': 'Px',
  'popoverPreview.loadingWebsite': 'Chargement du site web...',
  'popoverPreview.popoverPreviewWebsite': 'Site de prévisualisation de Popover',
  'tourEditor.editTour': 'Modifier la visite',
  'tourEditor.description':
    'Construisez votre visite étape par étape et prévisualiser chaque étape sur votre site Web.',
  'tourEditor.settings': 'Paramètres de la visite',
  'tourEditor.steps': 'Étapes',
  'tourEditor.step': ({ number }: { number: number }) => `Étape ${number}`,
  'tourEditor.stepSettings': ({ number }: { number: number }) => `Paramètres de l' étape ${number}`,
  'tourEditor.addStep': 'Ajouter une étape',
  'tourEditor.moveStepUp': ({ number }: { number: number }) =>
    `Déplacez l'étape ${number} vers le haut`,
  'tourEditor.moveStepDown': ({ number }: { number: number }) =>
    `Déplacer l'étape ${number} vers le bas`,
  'tourEditor.deleteStep': ({ number }: { number: number }) => `Supprimer l'étape ${number}`,
  'tourEditor.buttons': 'Étiquettes de boutons',
  'tourEditor.buttonsHint':
    'Afficher aux visiteurs. Laisser une étiquette vide pour utiliser la valeur par défaut.',
  'tourEditor.previousLabel': 'Bouton précédent',
  'tourEditor.nextLabel': 'Bouton suivant',
  'tourEditor.doneLabel': 'Bouton terminé',
  'tourEditor.formHint':
    "Les étapes de la visite ne collectent pas de données de formulaire. La soumission de ce formulaire passe à l'étape suivante, et le formulaire n'est jamais envoyé.",
  'tourEditor.unsavedChanges': 'Changements de tournée non enregistrés',
  'tourEditor.previewHint':
    "L'aperçu s'ouvre à l'étape sélectionnée. Utilisez ses boutons pour passer à travers la visite.",
  'tourEditor.cancelTitle': 'Jeter les changements de tournée non sauvés?',
  'tourEditor.previewWebsite': 'Site web de la visite',
  'presetsPanel.workflowPresets': 'Préréglages de flux de travail',
  'presetsPanel.applyingAPresetReplacesAllCurrentNodesAndConnectionsYourWorkflowName':
    "L'application d'un preset remplace tous les nœuds et connexions actuels et met à jour le nom du workflow. Les paramètres de votre site Web cible et de votre sous-page restent les mêmes. Vous pouvez annuler ce changement.",
  'presetsPanel.setupInstructions': 'Instructions de configuration',
  'presetsPanel.applyPresetName': ({ name }: { name: string }) =>
    `Appliquer le préréglage: ${name}`,
  'presetsPanel.applyPreset': 'Appliquer le préréglage',
  'preview.previewWorkflow': 'Aperçu du flux de travail',
  'preview.testYourExperience': 'ESSAI DE VOTRE EXPÉRIENCE',
  'preview.seeYourJourneyInAction': 'Voir votre voyage en action',
  'preview.closePreview': "Fermer l'aperçu",
  'preview.searchParams': 'Paramètres de recherche',
  'preview.reloadWebsite': 'Recharger le site Web',
  'preview.connectingToBridge': 'Connexion au pont de prévisualisation…',
  'preview.directBridgePending':
    'Le pont de prévisualisation directe ne s’est pas encore connecté.',
  'preview.useHostedPreview': 'Utiliser l’aperçu hébergé',
  'preview.hostedConnectionTitle': 'Aperçu hébergé expérimental.',
  'preview.hostedConnectionAdvice':
    'Pour de meilleurs résultats, installez le {bridgeScript} sur votre site.',
  'preview.bridgeScript': 'script du pont de prévisualisation',
  'isolatedPreview.reloadLoop':
    "Le site a continué à recharger, donc l'aperçu a été arrêté. Recharger le site pour essayer à nouveau.",
  'preview.stopWorkflow': 'Arrêter le workflow',
  'preview.restartWorkflow': 'Relancer le flux de travail',
  'preview.runWorkflow': 'Exécuter le flux de travail',
  'preview.workflowPreviewWebsite': 'Site web de prévisualisation du flux de travail',
  'preview.executionLog': "Journal d'exécution",
  'preview.listeningForYourTriggers': "À l'écoute de vos déclencheurs.",
  'preview.yourJourneyStepByStep': 'Votre voyage, pas à pas.',
  'preview.interactWithTheWebsiteToTriggerYourWorkflow':
    'Interagissez avec le site Web pour déclencher votre flux de travail.',
  'preview.runTheWorkflowToSeeEachActionHappenOnThePage':
    'Exécutez le workflow pour voir chaque action se produire sur la page.',
  'preview.externalWebsitesNeedThePreviewBridgeConfiguredForThisBuilderOriginPreviews':
    "Les prévisualisations s'exécutent dans une origine sandbox séparée. Les déclencheurs de chargement de page s'exécutent lorsque vous démarrez. D'autres déclencheurs répondent à ce site, tout comme le script exporté. Recharger pour réinitialiser les changements de page.",
  'builder.theActivityCouldNotBeSavedYourWorkflowEditIsStillApplied':
    "L'activité n'a pas pu être sauvegardée. Votre modification du flux de travail est toujours appliquée.",
  'builder.browserStorageIsUnavailableExportYourWorkflowToKeepACopy':
    "Le stockage du navigateur n'est pas disponible. Exportez votre workflow pour en conserver une copie.",
  'builder.theChangeWasUndoneButItsActivityEntryCouldNotBeRemoved':
    "Le changement a été annulé, mais son entrée dans l'activité n'a pas pu être supprimée.",
  'builder.connectThisStepToADifferentStep': 'Connectez cette étape à une autre étape.',
  'builder.notesAreCanvasAnnotationsAndCannotBeConnected':
    'Les notes sont des annotations de toile et ne peuvent pas être connectées.',
  'builder.connectTheStepsInsideAFrameToBuildYourWorkflow':
    "Connectez les étapes à l'intérieur d'un cadre pour construire votre workflow.",
  'builder.triggersBeginAJourneyAndCannotReceiveConnections':
    'Les déclencheurs commencent un voyage et ne peuvent pas recevoir de connexions.',
  'builder.labelAdded': ({ label }: { label: string }) => `${label} ajouté`,
  'builder.invalidWorkflowStructure': 'Structure du flux de travail non valide.',
  'builder.couldNotApplyNameValue': ({ name, value }: { name: string; value: string }) =>
    `Impossible de l'appliquer${name}”. ${value}`,
  'builder.appliedNameUseUndoToRestoreYourPreviousWorkflow': ({ name }: { name: string }) =>
    `Appliquée -${name}. Utilisez « Annuler » pour restaurer votre flux de travail précédent.`,
  'builder.chooseAValidVisualDxpWorkflowJsonFile':
    'Choisissez un fichier Visual DXP valide de flux de travail JSON.',
  'builder.workflowImported': 'Flux de travail importé',
  'builder.couldNotImportThisFile': "Impossible d'importer ce fichier",
  'builder.targetWebsiteUpdated': 'Mise à jour du site Web cible',
  'builder.connectTheAssistantServiceToStartChatting':
    "Connectez le service d'assistant pour commencer à discuter.",
  'builder.theCanvasChangedWhileIWasWorkingSendYourMessageAgainTo':
    'La toile a changé pendant que je travaillais. Envoyez encore votre message pour utiliser la dernière version.',
  'builder.aiUpdatedYourWorkflowUseUndoToRevertThisChange':
    'AI a mis à jour votre flux de travail. Utilisez Annuler pour revenir à ce changement.',
  'builder.builderViews': 'Vues du constructeur',
  'builder.canvas': 'Zone de travail',
  'builder.presets': 'Modèles',
  'builder.activity': 'Activité',
  'builder.aiSettings': "Paramètres de l'IA",
  'builder.allChangesSaved': 'Tous les changements enregistrés',
  'builder.saving': 'Sauver...',
  'builder.readyToBuild': 'Prêt à construire',
  'builder.changeTargetWebsite': 'Modifier le site Web cible',
  'builder.demoWebsite': 'Site Web de démonstration',
  'builder.undoZ': 'Annuler (⌘Z)',
  'builder.redoZ': 'Rétablir (⌘⇧Z)',
  'builder.importAWorkflowJsonFile': 'Importer un fichier de flux de travail JSON',
  'builder.import': 'Importation',
  'canvas.zoomOut': 'Réduire',
  'canvas.zoomIn': 'Agrandir',
  'builder.fitAllNodes': 'Adapter tous les nœuds',
  'builder.toggleMinimap': 'Basculer la mini-carte',
  'builder.everyExperienceStartsSomewhere': 'Chaque expérience commence quelque part.',
  'builder.addATriggerFromTheLibraryToBeginYourJourney':
    'Ajoutez un déclencheur de la bibliothèque pour commencer votre voyage.',
  'builder.addYourFirstTrigger': 'Ajouter votre premier déclencheur',
  'builder.step': 'Étape',
  'builder.createdWithLoveByDanielJLBeltran': "CRÉÉ AVEC L'AMOUR DE DANIEL J.L. BELTRAN",
  'builder.reactFlowAttribution': 'FONDÉ SUR LA FLUX DE RÉACTIVITÉ',
  'builder.zToUndo': 'Z à annuler',
  'builder.dismissNotification': 'Notification de rejet',
  'builder.targetElementSelected': 'Élément cible sélectionné',
  'builder.targetWebsite': 'Site Web cible',
  'builder.yourDigitalExperience': 'VOTRE EXPÉRIENCE NUMÉRIQUE',
  'builder.chooseYourWebsite': 'Choisissez votre site Web',
  'builder.closeDialog': 'Fermer la boîte de dialogue',
  'builder.thisExperienceWillRunOnlyOnThePageAtThisUrl':
    "Cette expérience ne s'exécutera que sur la page de ce URL.",
  'builder.websiteUrl': 'Site web URL',
  'builder.leaveEmptyToUseTheDemoWebsite': 'Laisser vide pour utiliser le site de démonstration',
  'builder.effectiveScope': "Champ d'application effectif:",
  'builder.trailingSlashesQueryParametersAndFragmentsDoNotChangeTheScope':
    'Les slashes de trailer, les paramètres de requête et les fragments ne changent pas la portée.',
  'builder.includeSubpages': 'Inclure les sous-pages',
  'builder.alsoRunThisExperienceOnPagesBeneathThisUrl':
    'Exécutez également cette expérience sur les pages sous ce URL.',
  'builder.useTheDemoWebsite': 'Utilisez le site de démonstration',
  'website.save': 'Enregistrer le site web',
  'websiteConnectionCheck.readingBranding': 'Lire le site de marque...',
  'websiteConnectionCheck.brandingUnavailable':
    "Site connecté, mais la marque n'a pas pu être lue. Mettre à jour bridge.js à la dernière version et rouvrir cette boîte de dialogue pour réessayer.",
  'websiteConnectionCheck.brandingStorageUnavailable':
    "Branding est disponible pour cette session, mais n'a pas pu être enregistré dans ce navigateur.",
  'websiteConnectionCheck.websiteConnectionCheck': 'Vérification de la connexion du site Web',
  'websiteConnectionCheck.connectingToYourWebsite': 'Connexion à votre site web...',
  'websiteConnectionCheck.websiteConnectedSuccessfully': 'Site Web connecté avec succès',
  'websiteConnectionCheck.connectionNeedsAttention': "Votre connexion a besoin d'attention",
  'websiteConnectionCheck.couldnTConnectToYourWebsiteCompleteTheSetupBelow':
    'Impossible de se connecter à votre site Web. Compléter la configuration ci-dessous.',
  'websiteSetup.connectYourWebsite': 'Connectez votre site Web',
  'websiteSetup.proxyTitle': 'Aperçu du site Web public',
  'websiteSetup.proxyInstructions':
    'Le proxy de prévisualisation connecte les pages publiques et ajoute automatiquement le pont de sélection. Recharger pour se reconnecter si la session a expiré.',
  'websiteSetup.proxyLimitations':
    "Les cookies sont conservés en mémoire et effacés chaque fois que le workflow s'exécute ou redémarre. Le stockage du navigateur, les soumissions de formulaire et certaines fonctionnalités dynamiques du site Web ne sont pas disponibles.",
  'isolatedPreview.proxyUnavailable':
    'Le site proche ne se connecte pas. Recharger pour renouveler la session de prévisualisation. Certains scripts de site peuvent ne pas fonctionner dans un prévisualisation public isolé.',
  'websiteSetup.copied': 'Copié',
  'websiteSetup.copyScript': 'Copier le script',
  'isolatedPreview.bridgeUnavailable':
    "Installez bridge.js sur ce site avec data-parent-origin réglé à l'origine exacte de l'éditeur, puis rechargez. Vérifiez la console du navigateur pour les scripts bloqués ou les erreurs d'intégration.",
  'websiteSetup.couldnTCopyAutomaticallySelectTheScriptAboveAndCopyItManually':
    'Impossible de copier automatiquement. Sélectionnez le script ci-dessus et copiez-le manuellement.',
  'workflowCard.incomingData': 'Données entrantes',
  'workflowCard.usesIncomingData': 'Recevoir les données',
  'workflowCard.producesData': 'Produit des données',
  'workflowCard.forwardsData': 'Transmettre les données',
  'workflowCard.running': 'Courir',
  'workflowCard.needsAttention': "Besoin d'attention",
  'workflowCard.completed': 'Achevé',
  'workflowCard.configured': 'Configuré',
  'workflowCard.missingParameters': 'Paramètres manquants',
  'workflowCard.2Paths': '2 PATHES',
  'workflowCard.dataOut': 'DONNÉES',
  'workflowCard.truePassesIncomingDataUnchanged': 'Vrai — passe les données entrantes inchangées',
  'workflowCard.body': 'Corps',
  'workflowCard.falsePassesIncomingDataUnchanged': 'Faux — passe les données entrantes inchangées',
  'workflowCard.done': 'Fait',
  'workflowCard.responseDataOutput': 'Sortie des données de réponse',
  'workflowCard.formDataOutput': 'Sortie des données du formulaire soumis',
  'workflowCard.eventDetailOutput': "Sortie personnalisée des détails de l'événement",
  'activity.previewOpened': ({ name }) => `Aperçu de test de « ${name} » ouvert`,
  'activity.workflowRenamed': ({ name }) => `Flux de travail renommé « ${name} »`,
  'activity.settingsUpdated': ({ label }) => `Paramètres de « ${label} » mis à jour`,
  'activity.descriptionUpdated': ({ label }) => `Description de « ${label} » mise à jour`,
  'activity.nodeResized': ({ label }) => `« ${label} » redimensionné`,
  'activity.nodeMoved': ({ label }) => `« ${label} » déplacé dans la zone de travail`,
  'activity.nodesMoved': ({ count }: { count: number }) => `Étapes ${count} déplacées sur la toile`,
  'activity.connected': ({ source, target }) => `« ${source} » relié à « ${target} »`,
  'activity.disconnected': ({ source, target }) =>
    `Connexion de « ${source} » à « ${target} » supprimée`,
  'activity.nodeAdded': ({ label }) => `Ajout de « ${label} »`,
  'activity.nodeDeleted': ({ label }) => `Suppression de « ${label} »`,
  'activity.nodeDuplicated': ({ label }) => `Duplication de « ${label} »`,
  'activity.presetApplied': ({ name }) => `Modèle « ${name} » appliqué`,
  'activity.workflowImported': ({ name }) => `Flux de travail « ${name} » importé`,
  'activity.websiteConfigured': ({
    url,
    includeSubpages,
  }: {
    url: string;
    includeSubpages: boolean;
  }) =>
    `Modifie le site Web cible en ${url} (${includeSubpages ? 'y compris les sous-pages' : 'cette page seulement'})`,
  'activity.aiEditsApplied': ({ count }) =>
    `${count} ${count <= 1 ? 'modification appliquée' : 'modifications appliquées'} avec l’assistant IA`,
  'activity.deleted': ({
    count,
    label,
    connections,
  }: {
    count: number;
    label: string;
    connections: number;
  }) =>
    `${count === 1 ? `Supprimé${label}”` : `Étapes ${count} supprimées`}${connections ? ` et ${connections} ${connections === 1 ? 'connexion' : 'connexions'}` : ''}`,
  'activity.connectionsRemoved': ({ count }: { count: number }) =>
    `Supprimé les connexions ${count}`,
  'activity.nodeRenamed': ({ kind, label }: { kind: string; label: string }) =>
    `Renommé un ${kind === 'frame' ? 'cadre' : 'étape'} en ${label}`,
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
      ? `Rebaptisé la connexion de ${source} à ${target} à ${label}`
      : `Supprimé le nom de la connexion de .${source}* à *${target}”`,
  'canvas.nodeCount': ({ count }) => `${count} ${count <= 1 ? 'nœud' : 'nœuds'}`,
  'nodeInspector.multipleNodes': 'Nœuds sélectionnés',
  'nodeInspector.closeSelectionDetails': 'Fermer les détails de la sélection',
  'nodeInspector.selectedNodeCount': ({ count }) =>
    `${count} ${count <= 1 ? 'nœud sélectionné' : 'nœuds sélectionnés'}`,
  'nodeInspector.deleteNodes': 'Supprimer les nœuds',
  'canvas.connectionCount': ({ count }) => `${count} ${count <= 1 ? 'connexion' : 'connexions'}`,
  'activity.actionCount': ({ count }) => `${count} ${count <= 1 ? 'action' : 'actions'}`,
  'errors.cookies.enterACookieNameWithoutSpacesOrSeparatorsSuchAs':
    'Saisissez un nom de cookie sans espaces ou séparateurs tels que = et ;.',
  'errors.cookies.missingNameVariable': ({ name }: { name: string }) =>
    `La variable =${name}= est manquante dans le nom du cookie.`,
  'errors.cookies.cookiesWithAnHttponlyNamePrefixMustBeSetBy':
    'Les cookies avec un préfixe de nom HttpOnly doivent être définis par un serveur.',
  'errors.cookies.enterACookieValueAnEmptyStringIsAllowed':
    'Saisissez une valeur de cookie (une chaîne vide est autorisée).',
  'errors.cookies.cookieLifetimeMustBeAnIntegerFrom0SessionTo':
    "La durée de vie des cookies doit être d'un entier de 0 (session) à 400 jours.",
  'errors.cookies.cookieNamesAndValuesMustContainValidUnicodeText':
    'Les noms et valeurs des cookies doivent contenir du texte Unicode valide.',
  'errors.cookies.theEncodedCookieAndItsSettingsMustFitWithin4':
    'Le cookie encodé et ses paramètres doivent correspondre à 4 096 octets.',
  'errors.dateRange.chooseVisitorLocalTimeOrUtcForTheDateRange':
    "Choisissez l'heure locale du visiteur ou UTC, ou entrez un décalage UTC fixe, pour la plage de dates.",
  'errors.dateRange.chooseAValidLabelDateYyyyMmDd': ({ label }) =>
    `Saisissez une date valide pour « ${label} » (YYYY-MM-DD).`,
  'errors.dateRange.endDateMustBeOnOrAfterTheStartDate':
    'La date de fin doit être à la date de début ou après celle-ci.',
  'errors.timeRange.chooseVisitorLocalTimeOrUtcForTheTimeOf':
    "Choisissez l'heure locale du visiteur ou UTC, ou entrez un décalage UTC fixe, pour l'heure de la journée.",
  'errors.timeRange.chooseAValidLabelTimeHhMmFrom0000': ({ label }: { label: string }) =>
    `Choisissez une période ${label} valide (HH:MM, de 00:00 à 23:59).`,
  'errors.data.dataPathMustBeText': 'Le chemin de données doit être texte.',
  'errors.data.invalidDataPathPathUsePropertiesAndArrayIndexesE': ({ path }) =>
    `Chemin de données « ${path} » non valide. Utilisez des propriétés et des indices, par exemple data.items[0].price.`,
  'errors.data.incomingCssClassesMustBeTextANumberABoolean':
    'Les classes CSS entrantes doivent être texte, un nombre, un booléen ou un tableau de chaînes.',
  'errors.data.chooseASupportedIncomingDataConditionOperator':
    'Choisissez un opérateur de conditions de données entrantes supporté.',
  'errors.data.enterAComparisonValueForTheIncomingDataCondition':
    "Saisissez une valeur de comparaison pour l'état des données entrantes.",
  'errors.data.invalidRegularExpressionEnterAPatternSuchAsPremiumWithout':
    'Expression régulière non valide. Saisissez un motif tel que ^premium, sans / délimiteurs.',
  'errors.data.numericComparisonsRequireValidFiniteNumbersOnBothSides':
    'Les comparaisons numériques exigent des nombres finis valides des deux côtés.',
  'errors.data.dataPathValue1CouldNotBeResolvedUseExistsOr': ({ value1 }: { value1: string }) =>
    `Impossible de résoudre le chemin de données -${value1}-Z. Utilisez Exists ou N'existe pas pour vérifier les données manquantes.`,
  'errors.data.value1IsNotSupportedForTypeData': ({
    value1,
    type,
  }: {
    value1: string;
    type: string;
  }) => `L'option "${value1}" n'est pas prise en charge pour les données ${type}.`,
  'errors.data.booleanComparisonsRequireTrueOrFalse':
    'Les comparaisons booléennes exigent vrai ou faux.',
  'errors.data.arrayAndObjectEqualityRequiresAValidJsonComparisonValue':
    "Array et l'égalité d'objet nécessite une valeur de comparaison JSON valide.",
  'errors.data.enterAJsonTypeToCompareWithType2Data': ({
    type,
    type2,
  }: {
    type: string;
    type2: string;
  }) => `Saisissez un JSON ${type} pour comparer avec les données ${type2}.`,
  'errors.targeting.enterAWebsiteUrl': 'Entrez un site web URL.',
  'errors.targeting.encodeSpacesInTheWebsiteUrl': 'Encoder les espaces dans le site web URL.',
  'errors.targeting.enterAValidHttpOrHttpsUrlForARelative':
    "Saisissez un HTTP ou HTTPS URL valide. Pour un chemin relatif, fournissez l'éditeur baseUrl.",
  'errors.targeting.enterAnHttpOrHttpsWebsiteUrlWithoutEmbeddedCredentials':
    'Entrez un site web HTTP ou HTTPS URL sans identifiants intégrés.',
  'errors.targeting.chooseYourOwnWebsiteInsteadOfTheBuiltInDemo':
    'Choisissez votre propre site Web au lieu de la démo intégrée.',
  'errors.targeting.includeSubpagesMustBeABoolean': 'Inclure les sous-pages doit être un booléen.',
  'errors.aiSettings.webCryptoIsUnavailableUseASecureBrowserContext':
    "Web Crypto n'est pas disponible. Utilisez un contexte de navigateur sécurisé.",
  'errors.aiSettings.aiConfigurationChangedSendYourMessageAgain':
    "La configuration de l'IA a changé. Envoyez à nouveau votre message.",
  'errors.aiSettings.browserSettingsCouldNotBeSavedEnableLocalstorageAndTry':
    "Les paramètres du navigateur n'ont pas pu être enregistrés. Activez localStorage et essayez à nouveau. Les paramètres actifs précédents ont été conservés.",
  'errors.aiSettings.useAnHttpsAiServerBeforeSavingBrowserSettings':
    "Utilisez un serveur AI HTTPS avant d'enregistrer les paramètres du navigateur.",
  'errors.aiSettings.enterAValidApiKeyAndModelId': 'Saisissez une clé API valide et le modèle ID.',
  'errors.aiSettings.keepCredentialsOutOfModelIdsAndUrls':
    'Gardez les identifiants hors des ID et URLs du modèle.',
  'errors.aiSettings.useAPassphraseWithAtLeast12Characters':
    'Utilisez une phrase de passe avec au moins 12 caractères.',
  'errors.aiSettings.settingsChangedSaveAgain': 'Les paramètres ont changé.',
  'errors.aiSettings.browserSettingsAreUnavailableRestoreStorageAccessOrRemoveThem':
    "Les paramètres du navigateur ne sont pas disponibles. Restaurer l'accès au stockage ou les supprimer.",
  'errors.aiSettings.couldNotUnlockSettingsCheckYourPassphraseOrRemoveSettings':
    'Impossible de déverrouiller les paramètres. Vérifiez votre phrase de passe, ou supprimez les paramètres et enregistrez une nouvelle clé.',
  'errors.aiSettings.unlockThisProviderBeforeActivatingIt':
    "Déverrouillez ce fournisseur avant de l'activer.",
  'errors.aiSettings.saveAConfigurationBeforeActivatingThisProvider':
    "Enregistrer une configuration avant d'activer ce fournisseur.",
  'errors.aiSettings.browserCredentialsRequireAnHttpsAiServer':
    'Les identifiants du navigateur nécessitent un serveur AI HTTPS.',
  'errors.aiSettings.unlockValue1InAiSettingsBeforeUsingAi': ({ value1 }: { value1: string }) =>
    `Déverrouillez ${value1} dans les paramètres d'IA avant d'utiliser l'IA.`,
  'errors.aiSettings.theAiServerOriginChangedConfirmTheNewDestinationIn':
    "L'origine du serveur AI a changé. Confirmez la nouvelle destination dans les paramètres AI ou l'assistant avant d'envoyer.",
  'errors.aiCredentials.enterAValidHttpSLocalApiBaseUrlWithout':
    'Saisissez une base HTTP(S) API URL sans identifiant, requête ou fragment.',
  'errors.aiCredentials.configureAValidHttpOrHttpsAiEndpointWithoutEmbedded':
    'Configurer un paramètre AI HTTP ou HTTPS valide sans identifiants intégrés.',
  'errors.ai.labelMustBeAnObject': ({ label }: { label: string }) => `${label} doit être un objet.`,
  'errors.ai.labelMustBeValue2OfAtMostMaxCharacters': ({
    label,
    value2,
    max,
  }: {
    label: string;
    value2: string;
    max: string;
  }) => `${label} doit être ${value2} au maximum des caractères ${max}.`,
  'errors.ai.idsCannotContainSurroundingWhitespaceOrControlCharacters':
    "Les identifiants ne peuvent contenir les caractères d'espace blanc ou de contrôle environnants.",
  'errors.ai.stepPositionsMustContainFiniteCoordinatesWithinTheCanvasLimits':
    "Les positions de l'étape doivent contenir des coordonnées finies dans les limites de la toile.",
  'errors.ai.stepConfigurationNumbersMustBeFinite':
    "Les numéros de configuration de l'étape doivent être finis.",
  'errors.ai.noteTextFormattingMustContainBooleanValues':
    'Noter le formatage du texte doit contenir des valeurs booléennes.',
  'errors.ai.noteTextFormattingMustUseSortedNonoverlappingRangesWithinThe':
    'Noter le formatage du texte doit utiliser des plages triées et non superposées dans le texte de la note.',
  'errors.ai.noteColorsMustBeASixDigitHexColorOr':
    'Les couleurs de note doivent être de couleur hexagonale à six chiffres ou transparentes.',
  'errors.ai.chooseASupportedWorkflowStepType':
    "Choisissez un type d'étape de workflow pris en charge.",
  'errors.ai.frameDimensionsMustBePositiveNumbers':
    'Les dimensions du cadre doivent être des nombres positifs.',
  'errors.ai.connectionsMustUseASupportedOutputHandle':
    'Les connexions doivent utiliser une poignée de sortie supportée.',
  'errors.ai.connectionsCannotSpecifyTargetHandles':
    'Les connexions ne peuvent pas spécifier les poignées de cible.',
  'errors.ai.anAiResponseMayContainAtMostOperationsChanges': ({
    operations,
  }: {
    operations: string;
  }) => `Une réponse d'IA peut contenir au maximum des modifications de ${operations}.`,
  'errors.ai.anUpdateCannotChangeAStepTypeRemoveAndAdd':
    "Une mise à jour ne peut pas changer un type d'étape; supprimer et ajouter une étape à la place.",
  'errors.ai.aStepUpdateMustContainAChange': 'Une mise à jour étape doit contenir un changement.',
  'errors.ai.aConnectionUpdateMustContainAChange':
    'Une mise à jour de connexion doit contenir un changement.',
  'errors.ai.theAiResponseContainsAnUnsupportedWorkflowChange':
    "La réponse d'IA contient un changement de flux de travail non soutenu.",
  'errors.ai.includeSubpagesMustBeABoolean': 'Inclure les sous-pages doit être un booléen.',
  'errors.ai.thisWorkflowVersionIsNotSupported':
    "Cette version de workflow n'est pas prise en charge.",
  'errors.ai.aiEditingSupportsUpToNodesStepsAndEdgesConnections': ({
    nodes,
    edges,
  }: {
    nodes: string;
    edges: string;
  }) => `L'édition AI prend en charge jusqu'à des étapes ${nodes} et des connexions ${edges}.`,
  'errors.ai.everyStepMustHaveAUniqueId': 'Chaque étape doit avoir un ID unique.',
  'errors.ai.nodesMustBelongToAnExistingTopLevelFrame':
    'Les nœuds doivent appartenir à un cadre de haut niveau existant.',
  'errors.ai.everyConnectionMustHaveAUniqueId': 'Chaque connexion doit avoir un ID unique.',
  'errors.ai.aConnectionRefersToAMissingStep':
    'Une connexion fait référence à une étape manquante.',
  'errors.ai.notesCannotHaveWorkflowConnections':
    'Les notes ne peuvent pas avoir de connexions de flux de travail.',
  'errors.ai.framesCannotHaveWorkflowConnections':
    'Les images ne peuvent pas avoir de connexions de flux de travail.',
  'errors.ai.triggersCannotReceiveIncomingConnections':
    'Les déclencheurs ne peuvent pas recevoir les connexions entrantes.',
  'errors.ai.aConnectionUsesAnInvalidOutputForItsSourceStep':
    'Une connexion utilise une sortie non valide pour son étape source.',
  'errors.ai.duplicateConnectionsAreNotAllowed':
    'Les connexions dupliquées ne sont pas autorisées.',
  'errors.ai.circularConnectionsAreNotSupportedUseARepeatStepInstead':
    'Les connexions circulaires ne sont pas prises en charge. Utilisez plutôt une étape Répéter.',
  'errors.ai.aStepWithThatIdAlreadyExists': 'Une étape avec ce ID existe déjà.',
  'errors.ai.theStepToUpdateDoesNotExist': "L'étape de mise à jour n'existe pas.",
  'errors.ai.theStepToRemoveDoesNotExist': "L'étape à supprimer n'existe pas.",
  'errors.ai.aConnectionWithThatIdAlreadyExists': 'Une connexion avec ce ID existe déjà.',
  'errors.ai.theConnectionToUpdateDoesNotExist': "La connexion à la mise à jour n'existe pas.",
  'errors.ai.theConnectionToRemoveDoesNotExist': "La connexion à supprimer n'existe pas.",
  'errors.ai.theProposedChangesAreIncompleteOrInvalidMessage': ({ message }: { message: string }) =>
    `Les modifications proposées sont incomplètes ou non valides : ${message}`,
  'errors.ai.anAiRequestNeedsBetween1AndMessagesMessages': ({ messages }: { messages: string }) =>
    `Une demande d'IA nécessite entre 1 et ${messages} messages.`,
  'errors.ai.chatMessagesMustHaveAUserOrAssistantRole':
    "Les messages de discussion doivent avoir un rôle d'utilisateur ou d'assistant.",
  'errors.ai.theLastChatMessageMustBeFromTheUser':
    "Le dernier message de chat doit être de l'utilisateur.",
  'errors.ai.selectedStepsMustBeAnArrayOfStepIds':
    "Les étapes sélectionnées doivent être un tableau d'identifications des étapes.",
  'errors.ai.selectedStepsMustIdentifyExistingStepsWithoutDuplicates':
    'Les étapes choisies doivent identifier les étapes existantes sans duplicata.',
  'errors.ai.thisWorkflowAndConversationAreTooLargeForAnAi':
    "Ce flux de travail et cette conversation sont trop importants pour une demande d'IA.",
  'errors.ai.theAiAssistantReturnedAResponseThatIsTooLarge':
    "L'assistante de l'IA a renvoyé une réponse trop importante.",
  'errors.ai.theAiAssistantReturnedAnInvalidResponseTryAgain':
    "L'assistante d'IA a répondu invalidement.",
  'errors.ai.chooseASupportedAiProvider': "Choisissez un fournisseur d'IA supporté.",
  'errors.ai.browserCredentialsRequireHttpsAndConfirmationOfThisServerOrigin':
    "Les identifiants du navigateur nécessitent HTTPS et la confirmation de l'origine de ce serveur.",
  'errors.ai.browserAiSettingsAreIncompleteOrInvalidSaveAComplete':
    'Les paramètres AI du navigateur sont incomplets ou invalides.Enregistrez une paire complète de clés et de modèles.',
  'errors.ai.useBrowserAiSettingsForProviderCredentialsReserveAiHeaders':
    "Utilisez les paramètres AI du navigateur pour les identifiants du fournisseur; réservez ai.headers pour l'authentification des applications.",
  'errors.ai.removeCredentialsFromYourConversationOrWorkflowBeforeSending':
    "Supprimez les identifiants de votre conversation ou de votre workflow avant d'envoyer.",
  'errors.ai.couldNotReachTheAiAssistantCheckTheConnectionAnd':
    "Impossible d'atteindre l'assistant AI. Vérifiez la connexion et essayez à nouveau.",
  'errors.ai.aiServerRedirectsAreNotAllowedConfigureTheFinalHttps':
    'Les redirections de serveur AI ne sont pas autorisées. Configurez le paramètre HTTPS final.',
  'errors.ai.theAiEndpointRejectedTheRequestCheckYourEndpointConfiguration':
    'Le paramètre AI a rejeté la demande. Vérifiez la configuration du paramètre.',
  'errors.ai.thisProviderIsUnavailableInTheCurrentExecutionModeSave':
    "Ce fournisseur n'est pas disponible dans le mode d'exécution actuel. Enregistrez sa configuration dans Paramètres AI.",
  'errors.ai.theAiAssistantIsBusyTryAgainInAMoment': "L'assistante de l'IA est occupée.",
  'errors.ai.theAiAssistantIsNotConfiguredOrIsTemporarilyUnavailable':
    "L'assistant AI n'est pas configuré ou est temporairement indisponible.",
  'errors.ai.checkYourApiKeyAndModelInAiSettings':
    "Vérifiez votre clé API et votre modèle dans les paramètres de l'IA.",
  'errors.ai.theAiRequestFailedTryAgainOrCheckAiSettings':
    "La demande d'IA a échoué. Essayez de nouveau ou vérifiez les paramètres d'IA.",
  'errors.ai.theAiServerReturnedAnUnsafeResponseNoChangesWere':
    "Le serveur AI a renvoyé une réponse dangereuse. Aucun changement n'a été appliqué.",
  'errors.ai.theAiAssistantTookTooLongToRespondTryAgain':
    "L'assistante de l'IA a mis trop de temps à répondre.",
  'errors.picker.enterAWebsiteUrl': 'Entrez un site web URL.',
  'errors.picker.enterAnHttpOrHttpsWebsiteUrl':
    'Entrez une adresse http:// ou https:// site web URL.',
  'errors.picker.useAWebsiteUrlWithoutEmbeddedCredentials':
    'Utilisez un site Web URL sans identifiants intégrés.',
  'errors.picker.theWebsiteIsNotReadyYet': "Le site n'est pas encore prêt.",
  'nodes.trigger.description':
    "Démarre le flux de travail lorsqu'un événement sélectionné se produit. Utilisez-le pour répondre à l'activité de la page ou aux actions du visiteur.",
  'nodes.http.description':
    'Envoie une demande HTTP à un API. Utilisez-la pour appeler un service externe.',
  'nodes.dom.description':
    "Personnalise plusieurs éléments sur la page. Modifier le texte, les images, les liens, l'apparence et la visibilité ensemble.",
  'nodes.cookie.description':
    'Enregistre un cookie sur ce site Web. Utilisez-le pour mémoriser une valeur pour les étapes ou les visites ultérieures.',
  'nodes.delay.description':
    'Pause le workflow avant de continuer. Utilisez-le pour espacer les étapes connectées.',
  'nodes.fork.description':
    "Choisissez un chemin en fonction d'une condition. Utilisez-le pour adapter le workflow au visiteur ou à la page.",
  'nodes.loop.description':
    "Répéte les étapes connectées. Utilisez-le pour exécuter la même séquence plus d'une fois.",
  'nodes.popover.description':
    'Affiche un panneau sur la page. Utilisez-le pour afficher un message ou un site Web intégré, ou pour collecter des données de formulaire.',
  'nodes.tour.description':
    'Guide les visiteurs à travers une séquence de popovers avec les boutons Précédent, Suivant et Terminé. Le prochain nœud court une fois la visite terminée ou fermée.',
  'nodes.note.description':
    'Ajoute du texte à la toile. Utilisez-la pour documenter les idées, le contexte ou les rappels.',
  'nodes.frame.description':
    "Groupe les nœuds sur la toile afin qu'ils se déplacent ensemble. Utilisez-le pour organiser les parties connexes d'un workflow.",
  'nodes.trigger.label': 'Déclencheur',
  'nodes.http.label': 'Demande HTTP',
  'nodes.dom.label': 'Personnaliser la page',
  'pageEditor.apply': 'Appliquer la modification',
  'pageEditor.value': 'Valoriser',
  'pageEditor.editPage': 'Modifier la page',
  'pageEditor.connectionError':
    'Impossible de se connecter au site. Recharger pour essayer à nouveau.',
  'pageEditor.selectElementButton': "Sélectionner l'élément",
  'pageEditor.saveChanges': 'Enregistrer les modifications',
  'pageEditor.pageChanges': 'Changements de page',
  'pageElement.heading': 'Rubrique',
  'pageElement.image': 'Image',
  'pageElement.link': 'Lien',
  'pageElement.button': 'Bouton',
  'pageElement.field': 'Champ',
  'pageElement.text': 'Texte',
  'pageElement.element': 'Élément',
  'pageContext.header': 'En-tête',
  'pageContext.footer': 'Pied de page',
  'pageContext.navigation': 'Navigation',
  'pageContext.main': 'Contenu principal',
  'pageChange.text': ({ value }: { value: string }) => `Texte modifié en -${value}`,
  'pageChange.html': 'Contenu HTML remplacé',
  'pageChange.hidden': 'Élément caché',
  'pageChange.shown': 'Élément indiqué',
  'pageChange.addClass': ({ value }: { value: string }) => `Classes ajoutées:${value}”`,
  'pageChange.removeClass': ({ value }: { value: string }) => `Classes enlevées : -${value}`,
  'pageChange.image': ({ value }: { value: string }) =>
    `Image remplacée par le texte suivant :${value}”`,
  'pageChange.destination': ({ value }: { value: string }) => `Destination changée en ${value}`,
  'pageChange.alt': ({ value }: { value: string }) => `Texte Alt modifié en -${value}`,
  'pageChange.altCleared': 'Le texte Alt est effacé',
  'pageChange.newTab': 'Ouvre dans un nouvel onglet',
  'pageChange.sameTab': 'Ouvre dans le même onglet',
  'pageChange.attribute': ({ attribute, value }: { attribute: string; value: string }) =>
    `L'attribut -${attribute}-Z est changé en -${value}-Z`,
  'pageEditor.changeCount': ({ count, elements }: { count: number; elements: number }) =>
    `${count} ${count === 1 ? 'changement' : 'changements'} · ${elements} ${elements === 1 ? 'élément' : 'éléments'}`,
  'pageEditor.empty':
    "Ouvrez l'éditeur pour personnaliser le texte, les images, les liens et plus encore.",
  'pageEditor.description':
    'Cliquez sur les éléments pour personnaliser la page. Tous les changements sont enregistrés ensemble dans cette étape.',
  'pageEditor.appliedWhenRun': 'Ces changements sont appliqués lorsque cette étape est exécutée.',
  'pageEditor.selectedElement': 'Élément sélectionné',
  'pageEditor.selectElement': "Sélectionnez un élément sur la page pour l'éditer.",
  'pageEditor.editMode': 'Modifier le mode',
  'pageEditor.previewDevice': 'Prévisualiser le périphérique',
  'pageEditor.inlineHint':
    'Modifier le texte directement sur la page, ou utiliser le champ ci-dessous.',
  'pageEditor.linkText': 'Lien texte',
  'pageEditor.destination': 'Destination',
  'pageEditor.newTab': 'Ouvrir dans un nouvel onglet',
  'pageEditor.advanced': 'Avancé',
  'pageEditor.undo': 'Annuler le dernier changement',
  'pageEditor.remove': 'Supprimer la modification',
  'pageEditor.cancelTitle': 'Jeter les changements de page non enregistrés?',
  'pageEditor.discard': 'Éliminer les modifications',
  'pageEditor.keepEditing': 'Reprendre l’édition',
  'pageEditor.invalidChange': 'Un changement de page est invalide.',
  'pageEditor.previewError':
    "Certains changements n'ont pas pu être prévisualisés. Vérifiez les éléments et les valeurs sélectionnés.",
  'pageEditor.unsupportedBridge':
    "Mettre à jour bridge.js sur ce site Web pour activer l'édition de page.",
  'pageEditor.invalidLink': 'Entrez un lien relatif URL ou HTTP, HTTPS, mailto ou tel.',
  'nodes.delay.label': 'Attente',
  'nodes.fork.label': 'Condition',
  'nodes.loop.label': 'Boucle',
  'nodes.popover.label': 'Fenêtre contextuelle',
  'nodes.tour.label': 'Visite guidée',
  'nodes.cookie.label': 'Définir le cookie',
  'nodes.note.label': 'Note',
  'nodes.frame.label': 'Cadre',
  'triggers.thePageLoads': 'La page se charge',
  'triggers.thisWorkflowStartsOnceThePageIsReady': 'Ce workflow commence une fois la page prête.',
  'triggers.anElementIsClicked': 'Un élément est cliqué',
  'triggers.startsEachTimeAVisitorClicksTheSelectedElementOr':
    "Commence à chaque fois qu'un visiteur clique sur l'élément sélectionné ou sur quelque chose à l'intérieur.",
  'triggers.anElementIsHovered': 'Un élément est plané',
  'triggers.startsEachTimeThePointerMovesOntoTheSelectedElement':
    "Démarre chaque fois que le pointeur se déplace sur l'élément sélectionné ou l'un de ses éléments enfants. Déplacer entre les éléments enfants peut le déclencher à nouveau.",
  'triggers.aFormIsSubmitted': 'Un formulaire est soumis',
  'triggers.startsEachTimeTheSelectedFormIsSubmittedChooseThe':
    'Démarre chaque fois que le formulaire sélectionné est soumis. Choisissez le formulaire comme élément cible.',
  'triggers.anInputChanges': "Changements d'entrée",
  'triggers.startsWhenAVisitorCommitsAChangeToTheSelected':
    "Démarre lorsqu'un visiteur effectue une modification dans le champ sélectionné, comme choisir une option, basculer une case à cocher ou laisser un champ texte après l'avoir modifié.",
  'triggers.anElementIsZoomedInto': 'Un élément est zoomé dans',
  'triggers.startsOncePerPinchOrCtrlWheelZoomInGesture':
    "Commence une fois par pincée ou par le geste de zoom-in Ctrl+wheel sur l'élément sélectionné ou quelque chose à l'intérieur.",
  'triggers.anElementIsSwiped': 'Un élément est balayé',
  'triggers.startsOnceWhenAFingerOrPenSwipeBeginsOn':
    "Commence une fois lorsqu'un doigt ou un stylo swipe commence sur l'élément sélectionné ou quelque chose à l'intérieur et finit au moins 50 px dans une seconde, dans n'importe quelle direction.",
  'triggers.exitIntention': 'Intention de sortie',
  'triggers.startsOnceWhenTheMouseLeavesThroughTheTopOf':
    'Commence une fois lorsque la souris sort à travers le haut de la page, vers les commandes du navigateur. Pour les visiteurs utilisant une souris.',
  'triggers.rageClicking': "Cliquer sur l'âge",
  'triggers.detectsRapidClicksInTheSameAreaAnywhereOnThe':
    "Détecte les clics rapides dans la même zone n'importe où sur la page. Chaque groupe de clics correspondant commence le flux de travail.",
  'triggers.clickCount': 'Cliquez sur le nombre',
  'triggers.clickTimeWindowMs': 'Cliquez sur la fenêtre de temps (ms)',
  'triggers.clickRadiusPx': 'Rayon de clic (px)',
  'triggers.inactivity': 'Inactivité',
  'triggers.startsAfterNoPointerKeyboardTouchOrScrollActivityRuns':
    "Commence après aucun pointeur, clavier, toucher, ou faire défiler l'activité. Exécute une fois par période de repos et réinitialise quand l'activité reprend.",
  'triggers.inactivityDurationMs': "Durée de l'inactivité (ms)",
  'triggers.scrollThrashing': 'Faire défiler les griffes',
  'triggers.detectsRapidUpDownDirectionChangesWhileScrollingThePage':
    'Détecte les changements rapides de direction vers le haut/vers le bas tout en défilant la page. Les petits mouvements sont ignorés. Chaque groupe correspondant commence le flux de travail.',
  'triggers.directionChanges': 'Changements de direction',
  'triggers.scrollTimeWindowMs': 'Fenêtre de temps de défilement (ms)',
  'triggers.minimumScrollTravelPx': 'Déplacement minimal du rouleau (px)',
  'triggers.scrollDownThreshold': 'Défiler le seuil vers le bas',
  'triggers.startsOnceWhenTheVisitorScrollsDownToThisPercentage':
    'Commence une fois lorsque le visiteur défile vers le bas à ce pourcentage de la distance défileable de la page. 100% signifie le bas de la page.',
  'triggers.scrollThreshold': 'Seuil de défilement (%)',
  'triggers.aCustomEventIsDispatched': 'Un événement personnalisé est envoyé',
  'triggers.startsEachTimeTheWebsiteDispatchesACustomEvent':
    "Commence chaque fois que le site envoie un événement personnalisé avec exactement ce nom. Les noms sont sensibles à la casse; d'autres noms d'événements et des événements intégrés dans le navigateur sont ignorés. Aucun élément cible n'est nécessaire: l'événement peut être envoyé sur une fenêtre, un document ou n'importe quel élément. Le détail de l'événement est passé à l'étape suivante en tant que données (null lorsque l'événement n'a pas).",
  'triggers.customEventName': "Nom de l'événement personnalisé",
  'triggers.customEventNameHint':
    'Utilisez le nom exact de votre site Web passe à new CustomEvent(), par exemple window.dispatchEvent(new CustomEvent("cart:updated", { detail: { items: 3 } })). Les prochaines étapes peuvent lire les détails, par exemple avec {{items}}.',
  'triggers.customEventNamePlaceholder': 'par exemple cart:updated',
  'validation.unsupportedTrigger': 'Choisissez un événement déclencheur pris en charge.',
  'validation.triggerRange': ({ label, min, max }: { label: string; min: number; max: number }) =>
    `${label} doit être un nombre entier entre ${min} et ${max}.`,
  'validation.enterACustomEventNameForThisTrigger':
    "Saisissez un nom d'événement personnalisé pour ce déclencheur.",
  'validation.aWorkflowMustContainArraysOfStepsAndConnections':
    "Un workflow doit contenir des tableaux d'étapes et de connexions.",
  'validation.everyStepMustHaveAnIdTypeLabelAndConfiguration':
    'Chaque étape doit avoir un objet ID, type, étiquette et configuration.',
  'validation.everyConnectionMustHaveAnIdSourceTargetAndValid':
    'Chaque connexion doit avoir une poignée de sortie ID, source, cible et valide.',
  'validation.invalidSelector': ({ value }: { value: string }) =>
    `Sélecteur CSS non valide: ${value}`,
  'validation.includeSubpagesMustBeABoolean': 'Inclure les sous-pages doit être un booléen.',
  'validation.thisWorkflowVersionIsNotSupported':
    "Cette version de workflow n'est pas prise en charge.",
  'validation.addATriggerAndAStepToGetStarted':
    'Ajoutez un déclencheur et une étape pour commencer.',
  'validation.addAtLeastOneTrigger': 'Ajouter au moins un déclencheur.',
  'validation.everyStepMustHaveAUniqueId': 'Chaque étape doit avoir un ID unique.',
  'validation.unknownStepType': "Type d'étape inconnu.",
  'validation.nodesMustBelongToAnExistingTopLevelFrame':
    'Les nœuds doivent appartenir à un cadre de haut niveau existant.',
  'validation.frameDimensionsMustBePositiveNumbers':
    'Les dimensions du cadre doivent être des nombres positifs.',
  'validation.stepTextParametersMustContainStrings':
    "Les paramètres de texte de l'étape doivent contenir des chaînes.",
  'validation.noteTextFormattingMustUseSortedNonoverlappingRangesWithinThe':
    'Noter le formatage du texte doit utiliser des plages triées et non superposées dans le texte de la note.',
  'validation.noteTextFormattingMustContainBooleanValues':
    'Noter le formatage du texte doit contenir des valeurs booléennes.',
  'validation.noteColorsMustBeASixDigitHexColorOr':
    'Les couleurs de note doivent être de couleur hexagonale à six chiffres ou transparentes.',
  'validation.chooseATargetElementForThisTrigger':
    'Choisissez un élément cible pour ce déclencheur.',
  'validation.enterAValidHttpOrHttpsRequestUrl': 'Entrez une requête HTTP ou HTTPS valide URL.',
  'validation.chooseASupportedHttpMethod': 'Choisissez une méthode HTTP prise en charge.',
  'validation.headersMustBeAJsonObjectWithStringValues':
    'Les en-têtes doivent être un objet JSON avec des valeurs de chaîne.',
  'validation.chooseAnElementToUpdate': 'Choisissez un élément à mettre à jour.',
  'validation.chooseASupportedElementAction': "Choisissez une action d'élément prise en charge.",
  'validation.enterAnAttributeName': "Saisissez un nom d'attribut.",
  'validation.delayMustBeBetween0And86400000Milliseconds':
    'Le délai doit être compris entre 0 et 86 400 000 millisecondes.',
  'validation.chooseACssSelectorForTheBranchCondition':
    "Choisissez un sélecteur CSS pour l'état de la branche.",
  'validation.chooseDesktopOrMobileForTheDeviceCondition':
    "Choisissez bureau ou mobile pour l'état de l'appareil.",
  'validation.enterALanguageCodeSuchAsEnEsOrEn': 'Entrez un code de langue comme en, es ou en-US.',
  'validation.enterAValidReferrerDomainSuchAsExampleCom':
    'Entrez un domaine de référence valide tel que example.com.',
  'validation.enterANameForTheConditionVariable': 'Saisissez un nom pour la variable condition.',
  'validation.enterAnExpectedValueForTheConditionAnEmptyString':
    "Saisissez une valeur prévue pour l'état (une chaîne vide est autorisée).",
  'validation.chooseASupportedConditionType': 'Choisissez un type de condition pris en charge.',
  'validation.repeatCountMustBeAnIntegerFrom1To1':
    'Le nombre répété doit être un nombre entier de 1 à 1 000.',
  'validation.chooseHtmlOrAnIframeForThePopoverContent':
    'Choisissez HTML ou un iframe pour le contenu popover.',
  'validation.chooseASupportedPopoverPosition': 'Choisissez une position popover prise en charge.',
  'validation.enterAValidHttpOrHttpsUrlForThePopover':
    'Entrez un HTTP ou HTTPS URL valide pour le popover iframe.',
  'validation.chooseAnAnchorElementForThePopover':
    "Choisissez un élément d'ancrage pour le popover.",
  'validation.popoverWidthMustBeBetween240And960Pixels':
    'La largeur du popover doit être comprise entre 240 et 960 pixels.',
  'validation.addAtLeastOneTourStep': 'Ajoutez au moins une étape à la visite.',
  'validation.tourStepsMustContainPopoverSettings':
    'Les étapes de la visite doivent être une liste de paramètres de popover.',
  'validation.tourStepIssue': ({ step, message }: { step: number; message: string }) =>
    `Étape ${step}: ${message}`,
  'validation.everyConnectionMustHaveAUniqueId': 'Chaque connexion doit avoir un ID unique.',
  'validation.aConnectionRefersToAMissingStep':
    'Une connexion fait référence à une étape manquante.',
  'validation.notesCannotHaveWorkflowConnections':
    'Les notes ne peuvent pas avoir de connexions de flux de travail.',
  'validation.framesCannotHaveWorkflowConnections':
    'Les images ne peuvent pas avoir de connexions de flux de travail.',
  'validation.triggersCannotReceiveIncomingConnections':
    'Les déclencheurs ne peuvent pas recevoir les connexions entrantes.',
  'validation.connectBranchesUsingTheYesOrNoOutputs':
    'Connectez les branches en utilisant les sorties Oui ou Non.',
  'validation.connectRepeatsUsingTheRepeatOrDoneOutputs':
    "Connectez les répétitions à l'aide des sorties Répéter ou Terminer.",
  'validation.circularConnectionsAreNotSupportedUseARepeatStepWith':
    'Les connexions circulaires ne sont pas prises en charge. Utilisez une étape Répéter avec des sorties séparées Répéter et Terminer.',
  'data.hint.1':
    'Chaînes: sous-chaîne sensible à la casse. Arrays: élément correspondant (JSON ou texte simple; citation de chaînes numériques, p.ex. "42"). Objets: clé exacte.',
  'data.hint.2':
    "Utilise le type entrant : nombres, true/false, texte sensible aux cas exacts, ou JSON pour l'égalité de tableau/objet profond.",
  'data.hint.3':
    'Comparaison numérique. Les nombres et les chaînes numériques ne sont acceptés que lorsque les deux côtés sont des nombres finis valides.',
  'data.hint.4':
    'Saisissez une expression régulière sensible à la casse sans / délimiteurs, par exemple ^premium ou sale$.',
  'data.hint.5':
    'Vide signifie une chaîne, un tableau ou un objet vide. Whitespace, 0, et false ne sont pas vides. Null et données manquantes ont besoin de leurs propres vérifications.',
  'data.hint.6':
    "Existe comprend null. Est null et null n'exige pas un chemin résolu; les données manquantes ne correspondent pas non plus.",
  'data.hint.7':
    'Les données booléennes seulement; les chaînes telles que "true" ne sont pas des booléens.',
  'data.hint.8': 'Chaînes seulement. Comparaison exacte de texte sensible à la casse.',
  'data.operator.equal': 'Égal',
  'data.operator.not-equal': 'Pas égal',
  'data.operator.greater-than': 'Plus grande que',
  'data.operator.less-than': 'Moins de',
  'data.operator.greater-than-or-equal': 'Supérieur ou égal à',
  'data.operator.less-than-or-equal': 'inférieur ou égal à',
  'data.operator.contains': 'Contenu',
  'data.operator.not-contains': 'Ne contient pas',
  'data.operator.matches': 'Correspondance',
  'data.operator.not-matches': 'Ne correspond pas',
  'data.operator.starts-with': 'Commence par',
  'data.operator.ends-with': 'se termine par',
  'data.operator.is-empty': 'Est vide',
  'data.operator.is-not-empty': "N'est pas vide",
  'data.operator.exists': 'Existe',
  'data.operator.not-exists': "N'existe pas",
  'data.operator.is-null': 'Est nul',
  'data.operator.is-not-null': "N'est pas nul",
  'data.operator.is-true': 'Est-ce vrai ?',
  'data.operator.is-false': 'Est faux',
  'flow.node.a11yDescription.default':
    'Appuyez sur Entrée ou espace pour sélectionner un nœud. Appuyez sur supprimer pour le supprimer et évader pour annuler.',
  'flow.node.a11yDescription.keyboardDisabled':
    'Appuyez sur Entrée ou espace pour sélectionner un nœud. Vous pouvez ensuite utiliser les touches fléchées pour déplacer le nœud. Appuyez sur supprimer pour le supprimer et échapper pour annuler.',
  'flow.edge.a11yDescription.default':
    "Appuyez sur Entrée ou espace pour sélectionner un bord. Vous pouvez ensuite appuyer sur Supprimer pour le supprimer ou s'échapper pour annuler.",
  'flow.controls.ariaLabel': 'Panneau de configuration',
  'flow.controls.zoomIn.ariaLabel': 'Agrandir',
  'flow.controls.zoomOut.ariaLabel': 'Réduire',
  'flow.controls.fitView.ariaLabel': 'Ajustement de la vue',
  'flow.controls.interactive.ariaLabel': 'Toggle Interactivité',
  'flow.minimap.ariaLabel': 'Mini-carte',
  'flow.handle.ariaLabel': 'Poignée',
  'flow.nodeMoved': ({ direction, x, y }: { direction: string; x: number; y: number }) =>
    `Déplacement du nœud sélectionné ${directionLabels[direction] ?? direction}. Nouvelle position, x: ${x}, y: ${y}`,
  'summary.chooseElement': 'Choisir un élément',
  'summary.pageLoad': 'Quand un visiteur atterrit sur votre site',
  'summary.exitIntent': "Quand un visiteur a l'intention de partir",
  'summary.rageClick': ({ count, seconds }: { count: number; seconds: number }) =>
    `${count} clics à proximité dans ${seconds}s`,
  'summary.inactivity': ({ seconds }: { seconds: number }) => `Après ${seconds} d'inactivité`,
  'summary.scrollThrashing': ({ count, seconds }: { count: number; seconds: number }) =>
    `Les inversions de défilement ${count} dans les ${seconds}`,
  'summary.scrollDepth': ({ percent }: { percent: number }) =>
    `Faites défiler vers le bas à ${percent}%`,
  'summary.customEvent': ({ name }: { name: string }) => `Événement personnalisé · ${name}`,
  'summary.chooseCustomEvent': "Saisissez un nom d'événement",
  'summary.elementEvent': ({ event, element }: { event: string; element: string }) =>
    `${eventLabels[event] ?? event} · ${element}`,
  'summary.http': ({ method, url }: { method: string; url: string }) => `${method}  ${url}`,
  'summary.configureUrl': 'Configurer un URL',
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
    `${actionLabels[action] ?? action} · ${element}${incoming ? ` · Données entrantes${path ? `: ${path}` : ''}` : ''}`,
  'summary.cookie': ({ name, value, days }: { name: string; value: string; days: number }) =>
    `${name} = ${value} · ${days ? `Jours ${days}` : 'Séance'}`,
  'summary.chooseCookie': 'Choisissez un nom de cookie',
  'summary.delay': ({ seconds }) => `Attendre ${seconds} ${seconds < 2 ? 'seconde' : 'secondes'}`,
  'summary.data': ({ path, operator, value }: { path: string; operator: string; value: string }) =>
    `${path} · ${operator.toLowerCase()}${value ? ` ${value}` : ''}`,
  'summary.dataLabel': 'Données',
  'summary.time': ({ start, end, zone }: { start: string; end: string; zone: string }) =>
    `Heure ${start}–${end} · ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'Visiteur local'}`,
  'summary.date': ({ start, end, zone }: { start: string; end: string; zone: string }) =>
    `À l'intérieur de ${start} à ${end} · ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'Visiteur local'}`,
  'summary.selector': ({ selector }: { selector: string }) => `${selector} existe sur la page`,
  'summary.chooseSelector': 'Choisir un sélecteur',
  'summary.device': ({ value }: { value: string }) => `Le périphérique est ${value}`,
  'summary.language': ({ value }: { value: string }) => `La langue est ${value}`,
  'summary.referrer': ({ value }: { value: string }) => `Le domaine référent est égal à ${value}`,
  'summary.variable': ({ source, name, value }: { source: string; name: string; value: string }) =>
    `${source === 'cookie' ? 'Cookie' : 'paramètre URL'} ${name} = ${value}`,
  'summary.chooseCondition': 'Choisir un type de condition',
  'summary.loop': ({ count }) => `Répéter ${count} fois`,
  'summary.popover': ({ contentType, position }: { contentType: string; position: string }) =>
    `${contentType === 'iframe' ? 'Page intégrée' : 'Personnalisé HTML'} · ${positionLabels[position] ?? position}`,
  'summary.tour': ({ count }) => `${count} ${count <= 1 ? 'étape' : 'étapes'}`,
  'summary.writeNote': 'Écris une note...',
  'summary.frame': 'Déplacer les nœuds groupés ensemble',
  'website.exportTargetRequired':
    "Configurez votre site web URL avant d'exporter. Le site de démonstration est uniquement pour prévisualiser.",
  'aiSettings.activeProvider': ({ label }: { label: string }) => `Fournisseur actif: ${label}`,
  'aiSettings.apiKeyLabel': ({ provider, optional }: { provider: string; optional: boolean }) =>
    `${provider} API key${optional ? ' (facultatif)' : ''}`,
  'aiSettings.modelLabel': ({ provider }: { provider: string }) => `Modèle ${provider} ID`,
  'aiSettings.confirmDestination': ({ previous, next }: { previous: string; next: string }) =>
    `Destination enregistrée: ${previous}. Permettre que cette configuration soit envoyée à ${next} pour cette session déverrouillée?`,
  'nodeInspector.detailsHeading': ({ kind }: { kind: string }) =>
    `DÉTAILS DE ${kind.toUpperCase()}`,
  'nodeInspector.annotationOutputs': ({ kind }: { kind: string }) =>
    `Aucune sortie. ${kind === 'note' ? 'Remarques' : 'Cadres'} organiser la toile et ne pas exécuter les étapes de workflow.`,
  'nodeInspector.dateRangeHelp': ({ zone }: { zone: string }) =>
    `Vrai lorsque la date actuelle se situe dans cette plage. Les deux dates sont incluses, en utilisant ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'le fuseau horaire local du visiteur'}.`,
  'nodeInspector.timeRangeHelp': ({ zone }: { zone: string }) =>
    `Vérifie l'heure actuelle en utilisant ${zone.startsWith('UTC') ? zone : zone === 'utc' ? 'UTC' : 'le fuseau horaire local du visiteur'}. Les deux minutes sélectionnées sont incluses. Un temps de fin plus tôt passe à minuit. Les temps égaux correspondent à une minute.`,
  'canvasChat.editsApplied': ({ count }) =>
    `${count} ${count <= 1 ? 'modification appliquée' : 'modifications appliquées'} · Annuler dans la zone de travail`,
  'canvasChat.unavailable': "Impossible de joindre l'assistante d'IA.",
  'websiteSetup.installInstructions': ({ filename }: { filename: string }) =>
    `Ajoutez ce script ${filename} à vos pages web pour activer la sélection des éléments et les prévisualisations en direct.`,
  'websiteSetup.embeddingInstructions':
    "Le site Web doit également permettre l'intégration via ses paramètres CSP frame-ancestors et X-Frame-Options.",
  'aiSettings.privacy':
    "Votre clé API est stockée cryptée dans ce navigateur.localStorage. Lorsque vous utilisez l'assistant AI, il est envoyé au serveur AI d'application configuré sur HTTPS, qui contacte le fournisseur sélectionné sans l'enregistrer. Il n'est jamais inclus dans votre site publié ou exportation de workflow.",
  'aiSettings.storageUnavailable':
    "Les paramètres du navigateur ne peuvent pas être lus. Restaurer l'accès au stockage ou supprimer les paramètres endommagés avant d'utiliser l'IA.",
  'aiSettings.providerDamaged':
    'Les paramètres du navigateur sont endommagés. Supprimez ou remplacez sa configuration.',
  'canvasChat.selectedStep': ({ label }: { label: string }) => `Sélectionné : ${label}`,
  'website.exportTargetFailure': ({ reason }: { reason: string }) =>
    `Configurez votre site Web URL avant d'exporter. Le site de démonstration est pour prévisualiser seulement. ${reason}`,
} satisfies BuilderMessages;

const directionLabels: Record<string, string> = {
  left: 'vers la gauche',
  right: 'vers la droite',
  up: 'vers le haut',
  down: 'vers le bas',
};
const eventLabels: Record<string, string> = {
  'zoom-in': 'Agrandir',
  swipe: 'Balayer',
  click: 'Cliquer',
  hover: 'Survoler',
  submit: 'Envoyer',
  change: 'Modifier',
};
const actionLabels: Record<string, string> = {
  'replace-image': 'Remplacer l’image',
  text: 'Modifier le texte',
  html: 'Remplacer le HTML',
  'add-class': 'Ajouter une classe CSS',
  'remove-class': 'Supprimer une classe CSS',
  hide: 'Masquer',
  show: 'Afficher',
  attribute: 'Définir un attribut',
};
const positionLabels: Record<string, string> = {
  center: 'Au centre',
  'top-left': 'En haut à gauche',
  'top-right': 'En haut à droite',
  'bottom-left': 'En bas à gauche',
  'bottom-right': 'En bas à droite',
  anchor: 'Près d’un élément',
};
