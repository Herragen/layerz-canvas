export const tutorialFrench = {
  'tutorial.website.custom': ({ url }: { url: string }) =>
    `Les flux de travail ajoutent des expériences à un site cible. Ouvrez le contrôle du site et enregistrez la cible de pratique: ${url}. Votre hôte fournit ce site pratique et son pont de prévisualisation.`,
  'tutorial.restoreContent':
    'Le HTML par défaut a changé. Utilisez « Annuler » pour le rétablir, ou supprimez cette fenêtre contextuelle et ajoutez-en une nouvelle depuis la bibliothèque.',
  'tutorial.untitled': 'Flux de travail sans titre',
  'tutorial.entry': 'Démarrer le tutoriel interactif',
  'tutorial.progress': ({ current, total }: { current: number; total: number }) =>
    `Étape ${current} de ${total}`,
  'tutorial.back': 'Retour',
  'tutorial.continue': 'Continuer',
  'tutorial.exit': 'Quitter',
  'tutorial.keepEditing': 'Reprendre l’édition',
  'tutorial.ready': 'Prêt à continuer',
  'tutorial.pending': 'Suivez l’instruction pour continuer',
  'tutorial.pendingShort': 'Terminez cette étape',
  'tutorial.intro.title': 'Construisez votre première expérience numérique.',
  'tutorial.intro.body': 'Sélectionnez « Continuer » pour commencer.',
  'tutorial.name.title': 'Nommez votre flux de travail',
  'tutorial.name.body':
    'Donnez à votre workflow un nom en utilisant le champ de nom de workflow – par exemple, mon premier workflow.',
  'tutorial.intro.about':
    "Une plate-forme d'expérience numérique (DXP) aide les équipes à créer, gérer et personnaliser des expériences à travers les canaux numériques. Visual DXP se concentre sur les expériences du site Web: vous connectez les déclencheurs et les actions dans un flux de travail visuel pour décider ce que les visiteurs voient et quand.",
  'tutorial.intro.exercise':
    'Vous allez construire un workflow qui montre un popover accueillant après un court délai, le tester sur le site de démonstration, et découvrir des outils pour vous aider à créer plus.',
  'tutorial.website.title': 'Choisissez le site de démonstration',
  'tutorial.website.body':
    "Les flux de travail ajoutent des expériences à un site Web cible. Ouvrez le contrôle du site Web, laissez l'entrée vide pour utiliser le site de démonstration ou ajoutez votre propre site Web et finalement enregistrer.",
  'tutorial.website.demo': 'Utiliser le site de démonstration',
  'tutorial.trigger.title': 'Ajouter un déclencheur',
  'tutorial.trigger.body':
    'Un déclencheur détermine quand le flux démarre. Cliquez sur « Déclencheur » dans la bibliothèque de nœuds ou faites-le glisser dans la zone de travail.',
  'tutorial.event.title': 'Confirmer le chargement de la page',
  'tutorial.event.body':
    'Sélectionnez le déclencheur et ouvrez le menu « Démarrer lorsque ». Choisissez « La page se charge », puis confirmez ci-dessous. Le flux démarre lorsque la page cible se charge.',
  'tutorial.confirmEvent': 'Confirmer le chargement de la page',
  'tutorial.showSettings': 'Afficher les paramètres du nœud',
  'tutorial.delay.title': 'Attendez une seconde.',
  'tutorial.delay.body':
    'Ajoutez un nœud « Attente » et ouvrez ses paramètres. Réglez « Attendre » sur 1 000 ms (1 seconde). La fenêtre contextuelle s’affiche après cette attente.',
  'tutorial.popover.title': 'Ajouter un popover',
  'tutorial.popover.body':
    "Ajouter Popover à partir de la bibliothèque et ouvrir ses paramètres. Un popover affiche du contenu sur le site Web. Choisissez Éditer popover pour ouvrir l'éditeur plein écran. Regardez le contenu et Position HTML dans la barre latérale, et essayez les prévisualisations Bureau et Mobile. Gardez le contenu HTML par défaut et tous les autres paramètres inchangés pour cet exercice.",
  'tutorial.connect.title': 'Connectez le flux de travail',
  'tutorial.connect.body':
    'Espacez les nœuds dans la zone de travail. Reliez le cercle de sortie à droite de « Déclencheur » au cercle d’entrée à gauche de « Attente ». Reliez ensuite « Attente » à « Fenêtre contextuelle ».',
  'tutorial.connectionHint': 'Déclencheur → Attente → Fenêtre contextuelle',
  'tutorial.test.title': 'Testez votre flux de travail',
  'tutorial.test.body':
    'Ouvrez « Tester le flux de travail », puis cliquez sur « Exécuter le flux de travail » dans l’aperçu. La fenêtre contextuelle par défaut devrait apparaître sur le site de démonstration après environ une seconde.',
  'tutorial.openTest': 'Tester le flux de travail',
  'tutorial.result.title': 'Ton popover a marché.',
  'tutorial.result.body':
    "Construisez et testez terminé ! Regardez le popover visible et son entrée Success dans le journal d'exécution. Redémarrez le workflow à nouveau ; Arrêtez de terminer l'exécution et supprimez ses effets. Fermez l'aperçu pour revenir à l'éditeur et découvrez plus d'outils.",
  'tutorial.closePreview': "Retour à l'éditeur",
  'tutorial.ai.title': 'Découvrez le chat AI',
  'tutorial.ai.body':
    "Demandez à l'IA de générer un popover pour tout le contenu dont vous avez besoin – une promotion, une annonce, une invitation à la newsletter, ou autre chose. Il peut utiliser le site Web cible pour garder le résultat sur la marque.",
  'tutorial.ai.example':
    "Créer un popover annonçant notre collection d'automne, en utilisant ce site web de marque.",
  'tutorial.ai.branding':
    "La marque est utilisée lorsqu'un profil de site Web correspondant a été capturé, y compris pour la démo intégrée. Le profil fournit les couleurs observées, la typographie et les styles de boutons à AI. Aucun message ou génération n'est nécessaire ici.",
  'tutorial.ai.unavailable':
    "AI utilise un paramètre d'assistant configuré. S'il n'est pas disponible, configurer ou déverrouiller un fournisseur dans les Paramètres AI, ou demander à l'hôte de configurer le service. Vous pouvez continuer sans identifiants ou une demande.",
  'tutorial.help.title': "Découvrez l'aide Canvas",
  'tutorial.help.body':
    "Ouvrir Canvas Aide pour inspecter les conseils sur l'ajout, l'organisation, la configuration et la connexion des nœuds, des commandes de canvas et des raccourcis clavier.",
  'tutorial.export.title': "Découvrez l'exportation de flux de travail",
  'tutorial.export.body':
    "Ouvrir le workflow Export. JavaScript exporte un script autonome pour votre site cible; Workflow JSON enregistre une définition modifiable. Copier et télécharger sont disponibles pour l'exportation. Inspectez les options, puis fermez la boîte de dialogue; aucun téléchargement n'est nécessaire. La démo est pour la pratique: le déploiement réel nécessite la configuration et la validation de votre cible de site Web prévue. Fermer l'exportation pour continuer.",
  'tutorial.presets.title': 'Découvrez les presets',
  'tutorial.presets.body':
    'Ouvrez « Modèles ». Les modèles sont des points de départ modifiables pour des expériences courantes. Appliquer un modèle remplace le nom, les nœuds et les connexions du flux tout en conservant le site cible. Vous pouvez annuler cette modification.',
  'tutorial.finish.title': 'Vous avez construit une expérience numérique',
  'tutorial.finish.body':
    "Vous avez créé des nœuds, configuré un déclencheur de chargement de page et un délai d'une seconde, connecté le workflow et testé le popover par défaut. Continuez à construire avec les outils que vous venez d'explorer. Canvas Help est toujours l'endroit pour revenir à ce tutoriel.",
  'tutorial.recovery':
    "Un préalable a changé. Retour à l'étape indiquée pour la réparer; votre travail est préservé.",
  'tutorial.repair': "Examen de l'étape requise",
  'tutorial.runtimeError':
    "L'aperçu n'a pas pu terminer cette exécution. Vérifiez le journal d'exécution, validez le site de démonstration et les paramètres requis, puis rechargez l'aperçu et exécutez à nouveau.",
  'tutorial.reset.title': 'Commencer un nouveau tutoriel ?',
  'tutorial.reset.body':
    "Votre toile contient du travail. Enregistrez une copie en utilisant l'exportation de workflow avant de la réinitialiser. Commencer par effacer la toile dans une édition impossible. Annuler maintient tout inchangé.",
  'tutorial.restart': 'Réinitialiser la toile et démarrer',
  'tutorial.backup': 'Enregistrer le flux de travail JSON',
  'tutorial.mismatch.title': 'Examen des progrès du tutoriel sauvegardés',
  'tutorial.mismatch.body':
    'Ce workflow diffère du tutoriel enregistré. Reprendre et réparer les étapes manquantes sur cette toile, ou recommencer à zéro après avoir enregistré votre travail actuel.',
  'tutorial.resumeRepair': 'Reprendre et réparer',
  'tutorial.startOver': 'Recommencer à nouveau...',
  'tutorial.workflowName': 'Nom du flux de travail',
  'tutorial.backupNote':
    'Workflow JSON préserve cette toile, y compris sa pratique ou sa cible de site Web inachevée. Le déploiement JavaScript nécessite une cible de production valide.',
};
