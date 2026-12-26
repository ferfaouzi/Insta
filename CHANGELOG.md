# Journal des changements

## 2.2.0

- Signalement rapide : machine, symptôme, envoyer. Avertit si la machine est déjà signalée. Priorité proposée.
- Accueil différent pour chaque rôle. Recherche dans toutes les fiches. Saisie interrompue proposée à la reprise.
- Nouvelle identité « PANNES INDUSTRY 2027 », nom modifiable dans les réglages.
- Page Web installable, qui s'ouvre sans réseau et annonce les nouvelles versions.
- Coûts et prix visibles seulement par les rôles autorisés, contrôle sur le serveur.
- La déconnexion ferme aussi la session du serveur. Envoi groupé plus rapide. En-têtes de sécurité renforcés.
- Bandeau « Aperçu » sur la page d'essai, pour ne pas la confondre avec la vraie.
- Corrigé : une connexion pouvait échouer sans message, si le contrôle automatique des 30 secondes tombait au même instant. Le défaut existait déjà en 2.1.
- Un scan ouvre le signalement avec la machine déjà choisie ; le chrono reste à un bouton.

## 2.1.0

- Version en ligne : serveur Supabase, publication par GitHub Actions.
- Droits : seul l'administrateur gère les comptes et peut maintenant les supprimer. Chef d'équipe et chef de ligne déclarent. Maintenancier, technicien méthode, ingénieur et chef de service interviennent et clôturent.
- Le déclarant peut corriger sa déclaration tant que personne ne l'a prise.
- Nouvel état « Réglage long ».
- Corrigé : en contournant l'écran, on pouvait enregistrer une panne déjà clôturée ou effacer son historique.
- Compte supprimé ou désactivé : l'agent est déconnecté à la synchronisation suivante.
- Le mot de passe de départ et les noms d'agents ne sont plus dans le code de la version en ligne.
- Dépôt public : aucune donnée réelle d'atelier. Les machines et les pièces s'importent dans l'application.
