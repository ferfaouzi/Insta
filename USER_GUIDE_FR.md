# Pannes : guide d'utilisation

Version 2.2.0. Elle marche hors ligne et envoie les changements au retour du réseau.

## 1. Installer sur un téléphone

1. Avant tout, si vous utilisez Pannes 1.2, ouvrez-la et faites une sauvegarde.
2. Copiez `Pannes.apk` sur le téléphone et ouvrez le fichier. Acceptez l'installation depuis cette source.
3. L'installation se fait par-dessus Pannes 1.2. Ne désinstallez pas l'ancienne : ses données seraient perdues. Au premier démarrage, son journal, ses machines, ses codes QR et ses chronos en cours sont repris.

Android 7 ou plus récent.

## 2. Première connexion

Chaque agent reçoit de l'administrateur un identifiant et un mot de passe provisoire, à changer à la première connexion. Administrateur : voir `MISE-EN-LIGNE.md`.

## 3. Une machine s'arrête

- **Signaler** : touchez « Signaler », choisissez la machine, touchez ce que vous voyez, puis « Envoyer ». Le numéro, l'heure et la priorité se mettent seuls.
- **Avec un code QR** : Accueil > « Scanner une machine ». Le signalement s'ouvre avec la machine déjà choisie. Si une panne est ouverte, elle s'affiche. Un code inconnu peut être relié à une machine par un technicien.
- **Chrono** : Accueil > « Machine arrêtée », pour compter l'arrêt tout de suite.
- **Rapport complet** : « Formulaire détaillé » en bas du signalement.

Une saisie interrompue est gardée sur l'appareil ; l'accueil propose de la reprendre. La loupe en haut cherche dans toutes les fiches.

Priorités : A = Urgent, B = Court terme, C = Normal / jour.

## 4. De la déclaration à la clôture

1. Déclaration
2. Attribution à un technicien, ou « Je la prends »
3. Diagnostic et intervention : cause, action, photos avant et après, signature
4. Pièces : « Demander une pièce » réserve la pièce et peut mettre la panne en attente
5. Fin de l'intervention
6. Test de fonctionnement. S'il réussit, l'arrêt se termine à ce moment
7. Validation par un maintenancier, un technicien méthode, un ingénieur ou un chef de service
8. Clôture

Si le test ou la validation échoue, la panne reste ouverte et l'arrêt continue de compter.

Le **temps d'arrêt** compte seulement quand la machine est « Non disponible ».

## 5. Maintenance préventive

**Créer un plan** (technicien méthode, ingénieur, chef de service, administrateur) : « Plus », « Préventif », « Ajouter un plan ». Choisissez la machine, la périodicité, la première date, puis les contrôles, un par ligne. Pour une pression ou une température, ouvrez « C'est une mesure » et donnez l'unité et les limites.

**Faire un contrôle** (maintenancier et responsables) : touchez le plan, puis « Faire maintenant ». Répondez à chaque contrôle. Une mesure hors limite devient un défaut et demande une observation. Tout marche sans réseau.

**Défaut trouvé** : il reste dans « Défauts à traiter ». Un chef d'équipe ou de ligne peut en faire une panne ; un responsable peut noter la suite donnée.

**Dates** : « Garder les dates prévues » convient au calendrier de l'atelier. « Repartir du jour où il est fait » convient à une usure qui repart de zéro. « Reporter » et « Passer cette fois » demandent un motif.

**Au compteur** : ouvrez la machine, « Modifier », choisissez l'unité de son compteur. Relevez-le depuis sa fiche ou dans « Préventif », « Compteurs ». Dans le plan, touchez « Suivre le compteur de la machine » et indiquez l'intervalle, par exemple 500. L'entretien devient à faire quand un relevé atteint la limite, ou à la date de sécurité si elle arrive avant. La date affichée « Vers le » est une estimation. Si le compteur est remplacé, cochez la case dans le relevé.

## 6. Pièces de rechange

Entrée, sortie et inventaire se font sur la fiche de la pièce. Les pièces saisies dans une intervention sortent du stock automatiquement. Une alerte apparaît quand le stock libre (stock moins réservations) passe sous le minimum.

**Importer une liste** : « Pièces », « Importer ». La référence et la désignation sont obligatoires. Cochez « Prendre les quantités du fichier comme inventaire d'aujourd'hui » pour reprendre aussi le stock. Vérifiez la liste proposée, puis « Enregistrer ».

## 7. Statistiques et rapports

- **MTTR** : temps de réparation moyen, sans l'attente.
- **Arrêt moyen par panne** : attente comprise.
- **MTBF** : temps de fonctionnement divisé par le nombre de pannes.
- **Disponibilité** : part du temps sans arrêt.

Choisissez la période, l'usine, la machine ou le technicien, puis « Rapport PDF » ou « Rapport Excel ». Les coûts restent à 0 tant que le coût horaire et le prix des pièces ne sont pas saisis.

## 8. Assistant

Il propose des causes, des contrôles, des pièces et des mesures de prévention à partir de l'historique de l'atelier et de règles générales de maintenance. Il fonctionne hors ligne et n'envoie rien. Ce n'est pas une intelligence artificielle en ligne. Chaque proposition indique son origine et doit être retenue ou écartée par un technicien.

## 9. Rôles

Chef d'équipe et chef de ligne déclarent. Maintenancier, technicien méthode, ingénieur et chef de service interviennent et clôturent. Seul l'administrateur gère les comptes. La liste exacte des droits est dans **Plus > Utilisateurs**. Il doit toujours rester au moins un administrateur.

## 10. Sauvegarde

**Plus > Sauvegarde**. L'administrateur fait une sauvegarde par semaine et la garde ailleurs que sur son téléphone. Le mot de passe du fichier est conseillé. S'il est perdu, le fichier est illisible.

## 11. PC

Ouvrir la page Web de l'application avec le même compte que sur le téléphone.

## 12. Étiquettes QR et liste de machines

**Étiquettes** : « Machines », filtrez si besoin, puis « Étiquettes QR ». Choisissez la taille et créez le PDF. Imprimez à 100 %, sans « ajuster à la page ». Pour une seule machine, le bouton est sur sa fiche.

**Import** : « Machines », « Importer ». Le fichier Excel (.xlsx) ou CSV a une ligne par machine et les titres en haut ; un modèle est fourni. L'application montre ce qui sera ajouté, complété ou refusé, avec la raison. Rien n'est enregistré avant « Enregistrer ». Vous pouvez recommencer avec le même fichier sans créer de doublon.

## 13. Analyse des causes

**Commencer** (technicien méthode, ingénieur, chef de service, administrateur) : « Plus », « Causes », ou « Analyser la cause » sur une panne. Choisissez la machine et le type de panne, puis répondez aux « pourquoi » jusqu'à la vraie cause. Elle peut être complétée plus tard.

**Actions** : écrivez ce qui empêchera la panne de revenir, avec un responsable et une date. Le responsable trouve l'action sur son accueil et touche « Fait ».

**Verdict** : quand toutes les actions sont faites, l'application montre le nombre de pannes avant et après, sur la même durée. Touchez « Efficace » ou « Pas efficace ». Si la panne revient, « Modifier » reprend l'analyse.

## 14. Notifications

Sur chaque téléphone : « Réglages », « Notifications sur cet appareil », « Activer », puis acceptez la question de Chrome. « Envoyer un essai » vérifie que tout marche.

- **L'important** : pannes urgentes, et ce qui vous est confié.
- **Toutes les pannes** : aussi les pannes normales et les réparations à valider.

Elles marchent quand l'application est fermée. Elles s'arrêtent quand vous vous déconnectez et reprennent à la connexion suivante. Sur iPhone, ajoutez d'abord la page à l'écran d'accueil. L'APK n'en reçoit pas : utilisez la page Web dans Chrome. Si rien n'arrive, vérifiez que l'économie de batterie d'Android ne bloque pas Chrome.

## 15. Carnet de bons de travail

« Carnet BT » (menu « Plus ») montre les BT ouverts, à signer, restés ouverts et clôturés. Chaque panne a son BT, avec le même numéro.

1. **Chef d'équipe** : « Nouveau BT », ou « Signaler », puis « Signer la déclaration ».
2. **Contrôleur qualité** : « Déclaration qualité », sur un BT ouvert ou en créant un BT.
3. **Maintenancier** : « Prendre en charge », « Ajouter une intervention », « Essai de fonctionnement ».
4. **Méthode** : « Suivi méthode ».
5. **Attente** : « Laisser le BT ouvert » avec le motif et la date, puis « Signer la reprise » quand c'est réglé.
6. **Clôture** : le maintenancier signe la clôture technique. Le chef d'équipe valide ou refuse. La qualité et la méthode valident si c'est demandé, ou si elles ont rempli une fiche. Quand tout est signé, touchez « Clôturer le BT ».

En cas de refus : « Reprendre les travaux », nouvel essai, puis nouvelles signatures. Les anciennes restent dans l'historique.

« PDF de cette fiche » ou « PDF du BT complet » prépare le document à imprimer. L'administrateur règle l'entreprise et le préfixe des codes de formulaire dans « Réglages », et les matricules dans « Utilisateurs ».
