# Pannes : guide d'utilisation

Version 2.2.0. Elle marche hors ligne et envoie les changements au retour du réseau.

## 1. Installer sur un téléphone

1. Avant tout, si vous utilisez Pannes 1.2, ouvrez-la et faites une sauvegarde.
2. Copiez `Pannes.apk` sur le téléphone et ouvrez le fichier. Acceptez l'installation depuis cette source.
3. L'installation se fait par-dessus Pannes 1.2. Ne désinstallez pas l'ancienne : ses données seraient perdues. Au premier démarrage, son journal, ses machines, ses codes QR et ses chronos en cours sont repris.

Android 7 ou plus récent.

## 2. Première connexion

Chaque agent reçoit de l'administrateur un identifiant et un mot de passe provisoire, à changer à la première connexion. Administrateur : voir `MISE-EN-LIGNE.md`.

## 2 bis. L'espace agent

Tout compte qui n'est pas administrateur voit seulement la feuille du bon de travail.

- **Nouveau BT** : la feuille vide, partie rose. Touchez les cases, signez, puis « Déclarer la panne ».
- **Mes BT** : l'état de vos BT, le PDF, et « Annuler mon BT » tant que personne ne l'a pris en charge.
- **À traiter** : les BT à clôturer. « Prendre en charge », puis touchez les cases de la partie jaune. « Enregistrer » garde la ligne en cours, « Reste ouvert » passe la suite à un autre agent, « Clôturer » termine.
- **Lecture, Largeur, Page, −, +** : taille de la feuille. Deux doigts pour agrandir.
- En haut : « En direct », « Connecté », « Hors ligne » ou le nombre d'envois en attente.

Les chapitres 3 à 14 décrivent l'interface de l'administrateur.

L'administrateur remplit aussi la feuille. Quand il touche une case, un bouton « + Ajouter » (machine, zone, ligne, article, câble, type de panne, pièce…) crée la valeur qui manque et la met dans la case. Pour le site et l'équipe, « + Ajouter » est à côté des cases à cocher. Les agents n'ont pas ce bouton.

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
7. Clôture signée par un autre agent que celui qui a ouvert (voir 15). Elle suffit : les étapes 2 à 6 sont facultatives

Si le test échoue, la panne reste ouverte et l'arrêt continue de compter.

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

## 9. Rôles et droits

**Utilisateurs > Rôles et permissions** : cochez ce que chaque rôle peut faire. Une exception pour une personne se règle sur son compte. Comptes, machines, pièces et listes restent toujours réservés à l'administrateur. Il doit toujours rester au moins un administrateur actif.

« Voir l'application comme un agent » montre l'interface d'un rôle. Rien n'est enregistré pendant ce temps.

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

Un BT se fait entre deux agents. Chaque panne a son BT, avec le même numéro.

**La feuille se remplit directement** : touchez une case, choisissez ou écrivez, la valeur apparaît dessus. « Page entière » montre toute la feuille ; « Formulaire rapide » ouvre l'ancien écran. L'administrateur prépare les sites, les lignes, les zones, les câbles, les priorités et les sous-catégories de pannes (bouton « Détails ») dans « Listes ».

1. **Ouvrir** : « Signaler » ou « Ouvrir un BT ». La machine, ce que vous voyez, le site (obligatoire), la ligne, la zone, la référence du câble, l'heure de début, votre équipe (A, B, C ou Centrale), votre signature, puis « Ouvrir le BT ».
2. **Clôturer** : un autre agent ouvre le BT et touche « Clôturer le BT ». Ce qu'il a fait, la référence de la pièce changée, le début et la fin de son intervention, l'état de la machine, son équipe, sa signature. Le métier ne compte pas.

Sans clôture par un autre agent, le BT reste ouvert. Celui qui a ouvert ne peut pas clôturer. Un BT ne se supprime pas.

Chaque BT est une seule feuille : la partie **rose** pour celui qui déclare, la partie **jaune** pour celui qui intervient et clôture. Chacun signe dans sa partie. Si le travail n'est pas fini à la fin du poste, touchez « Ajouter une intervention » : votre intervention est enregistrée et le BT reste ouvert. Si la machine n'est pas dans la liste, écrivez son nom dans la recherche, puis touchez « Machine pas dans la liste ». « PDF du BT » donne la feuille à imprimer. Dans le carnet, les listes filtrent par agent (ouverts ou clôturés par vous), par site et par équipe. Sous « Fiches détaillées (facultatives) » : déclaration signée, qualité, intervention, méthode, motif d'attente. Elles ne bloquent pas la clôture.

L'administrateur règle l'entreprise et le préfixe des formulaires dans « Réglages », et les matricules dans « Utilisateurs ».

## 16. Espace du chef (administrateur)

- **Tableau de bord** : touchez un chiffre pour voir la liste. « Filtrer » limite à un site, une zone, une ligne ou une équipe.
- **Production** : « Déclarer la production », puis le jour, l'équipe, la ligne et la quantité bonne. Le reste est facultatif : une case vide veut dire « pas renseigné », pas zéro.
- **Mon équipe** : disponibilité, BT en cours et compétences.
- **Sur un BT** : « Qui peut intervenir ? » propose des personnes avec les raisons. Vous choisissez.
- **Passation** : choisissez l'équipe qui part et celle qui arrive, ajoutez les consignes. Un autre agent touche « J'ai reçu la passation ».
- **Briefing du jour** : résumé des fiches et message pour les agents.

Pour qu'un chef d'équipe déclare la production ou fasse la passation : « Utilisateurs », « Rôles et permissions », cochez le droit.

Pour chaque agent : « J'ai besoin d'aide » sur un BT ou dans « Profil », et « Ma disponibilité » dans « Profil ».

## 17. Planning, rapports et import de la production

- **Planning** : touchez un poste (Matin, Nuit, Repos…), puis les jours. « Lun à ven » remplit cinq jours d'un coup. « Copier la semaine précédente » ne change pas les cases déjà remplies. Chaque agent voit son planning dans « Profil ».
- **Horaires des postes** : dans « Planning », tout en bas. Ils servent au rapport de poste.
- **Rapports** : « Rapport de poste » pour un jour et un poste, « Rapport du mois » pour le bilan. PDF ou Excel en bas de la page.
- **Importer la production** : « Production », « Importer un fichier ». « Télécharger un modèle » donne les titres des colonnes. L'application montre d'abord les lignes acceptées et refusées, avec la raison. Rien n'est enregistré avant votre accord.

## 18. Qualité, documents et messages

Avant de commencer (administrateur) : « Messages », « Ajouter les services courants », puis donnez un service à chaque compte dans « Utilisateurs ». Cochez ensuite les droits dans « Rôles et permissions ».

- **Non-conformité** : depuis un BT, « Déclarer une non-conformité », ou « Qualité ». Indiquez le défaut, ce que vous constatez et le lot. Seule une personne autorisée libère un lot.
- **Limites de contrôle** : « Qualité », « Limites de contrôle ». Écrivez les limites de vos documents validés et le nom du document.
- **Contrôle** : « Faire un contrôle ». Un contrôle enregistré ne change plus ; en cas d'erreur, faites-en un autre.
- **Documents** : une fiche proposée est visible par les autres après validation. La recherche lit les fiches, pas l'intérieur des PDF. Ajoutez seulement des documents que l'usine autorise.
- **Garder la solution** : sur un BT avec une intervention finie. Relisez avant d'enregistrer. Elle sera proposée sur les prochains BT semblables.
- **Messages** : « Écrire à un service » depuis un BT ou « Messages ». « J'ai vu » est volontaire. « Transmettre au chef » prévient l'administrateur, qui voit toutes les conversations.

## 19. Langues et application Android

- **Choisir la langue** : Français, English ou Deutsch, en haut de la page de connexion, ou à tout moment ensuite : en haut de « Plus » ou dans « Réglages » pour l'administrateur, dans « Profil » pour les agents. Le choix est gardé sur l'appareil.
- **Ce qui est traduit** : tous les écrans, pour les agents et pour l'administrateur, et les listes de départ. Les PDF, les fichiers Excel et les notifications restent en français. Les noms, les messages et les valeurs ajoutées par l'usine s'affichent comme ils ont été écrits.
- **Une erreur de traduction ?** Notez la phrase et l'écran : la correction se fait dans un seul fichier, `langues.js`.
- **Application Android (APK)** : elle s'installe par-dessus l'ancienne et garde ses données. Sans réseau, vous travaillez sur le téléphone et l'envoi se fait au retour du réseau ; les nouvelles des autres téléphones n'arrivent qu'avec le réseau. Elle ne reçoit pas de notification quand elle est fermée : pour cela, utilisez la page Web.
