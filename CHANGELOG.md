# Journal des changements

## 2.18.0
- Anglais et allemand pour la page de connexion et tous les écrans des agents. Choix sur la page de connexion ou dans « Profil », gardé sur l'appareil, sans réseau aussi.
- L'interface complète de l'administrateur est aussi en anglais et en allemand.
- Le choix de la langue est en haut de « Plus », dans « Réglages », dans le profil des agents et sur la page de connexion. Il change tout de suite et reste gardé sur l'appareil.
- Les PDF, les fichiers Excel et les notifications restent en français.
- Les valeurs enregistrées ne changent pas : un BT ouvert en allemand se lit en français chez l'administrateur. Les listes de départ (types de panne, travaux, causes) s'affichent traduites. Ce que les personnes écrivent, les noms, les valeurs ajoutées par l'usine, les notifications, les PDF et les fichiers Excel ne sont pas traduits.
- Une phrase sans traduction reste en français : elle n'est jamais devinée.
- APK : le choix d'un PDF ou d'un fichier Excel ouvre la bonne liste de fichiers (avant, seulement les images).
- PDF du BT : un texte hors alphabet latin est dessiné sur la couleur de la partie.
- Serveur et base de données : aucun changement.

## 2.17.0
- Qualité : non-conformité déclarée depuis un BT ou seule, lot suspect ou bloqué, décision sur le lot réservée à une personne autorisée, recherche de la cause, actions avec un responsable et une date, vérification de l'efficacité, clôture avec conclusion. Historique jamais effacé. PDF et Excel.
- Contrôles : première pièce, après intervention, échantillonnage. Une mesure est jugée seulement si l'administrateur a saisi une limite avec le document de l'entreprise. L'application ne propose aucune limite.
- Documents : fiches avec texte, photos et PDF (5 Mo), validées avant d'être montrées, accès réservé possible à certains services. Recherche par mots. Sous un BT, « Documents utiles » propose des fiches validées et dit pourquoi. « Garder la solution » prépare une fiche depuis un BT.
- Messages entre services, liés à un BT, une machine, une non-conformité ou un document. Demande de validation, réunion, « J'ai vu » volontaire, transmission au chef. Seuls les services concernés, les personnes prévenues et l'administrateur lisent.
- Correction : une notification touchée pendant une synchronisation ouvre bien la panne, au lieu de l'accueil.
- Cinq droits réglables, non donnés au départ, sauf la qualité au rôle Qualité.
- Base de données : aucun changement de structure. La fonction `api` doit être publiée avant la page.

## 2.16.0
- Planning de l'équipe par semaine, pour l'administrateur : matin, après-midi, nuit, journée, repos, congé, formation, absent. Remplissage rapide, copie de la semaine précédente, effectif prévu par jour, Excel et PDF à afficher (sans le motif des absences).
- Chaque agent voit son planning, et seulement le sien, dans son profil. Il est prévenu d'un changement.
- Horaires des postes réglables. Sans horaire, le rapport de poste couvre la journée entière et le dit.
- « Qui peut intervenir ? » tient compte du planning.
- Rapport de poste et rapport du mois : BT, arrêts, interventions, préventif, production, pièces, passation. PDF et Excel. Comparaison avec le mois précédent seulement si les deux mois sont entiers et couverts par des données.
- Import de la production depuis Excel ou CSV, avec contrôle ligne par ligne avant l'enregistrement. Une production déjà déclarée n'est jamais comptée deux fois. La source (saisie ou fichier) est affichée.
- Correction : le titre de la page n'est plus écrasé quand des fiches attendent d'être envoyées.
- Import des machines : le numéro affiché est bien celui de la ligne du fichier.
- Base de données : aucun changement de structure. La fonction `api` doit être publiée avant la page.

## 2.15.0
- Administrateur : tableau de bord du chef maintenance (machines, BT, production, équipe, à traiter), filtres par site, zone, ligne et équipe. Chaque compteur ouvre sa liste.
- Production déclarée à la main par jour, équipe et ligne ou machine : prévu, bonnes, rebut, retouches, cause de l'écart. Correction avec historique, annulation avec motif, Excel et PDF. Aucun taux n'est calculé sans objectif.
- Mon équipe : disponibilité déclarée par chacun, BT en cours, compétences. Ni classement ni note.
- « Qui peut intervenir ? » propose des personnes avec les raisons. Le chef choisit.
- « J'ai besoin d'aide » pour les agents, depuis un BT ou le profil. Seuls le chef et le collègue choisi voient la demande.
- Passation entre équipes avec la situation remplie automatiquement, réception par un autre agent, PDF.
- Briefing du jour, message du chef, charte de l'équipe.
- Trois droits réglables : demander de l'aide (donné à tous), déclarer la production, faire la passation (non donnés au départ).
- Base de données : aucun changement de structure. La fonction `api` doit être publiée avant la page.

## 2.14.0
- Le BT est une seule feuille au lieu de trois copies : partie rose pour celui qui déclare, partie jaune pour celui qui intervient et clôture, chacune avec sa signature. Même présentation sur le PDF.
- Le carnet filtre « Ouverts par moi » et « Clôturés par moi » ; les anciens BT s'affichent aussi sur une seule feuille.

## 2.13.0
- Administrateur : bouton « + Ajouter » dans les listes de choix ouvertes depuis la feuille du BT et les formulaires (machine, site, zone, ligne, article, référence de câble, équipe, type de panne, cause, action, résolution, pièce). La valeur créée est choisie aussitôt.
- Le texte cherché, le site, la zone et la ligne de la feuille sont repris dans la nouvelle fiche ; un doublon est refusé ou simplement choisi.
- Les autres comptes ne voient pas ce bouton, et le serveur refuse leurs ajouts.
- Le message « Votre saisie a été retrouvée » ne cache plus un message plus récent, comme « BT ouvert ».

## 2.12.0

- Deux interfaces. L'administrateur garde l'application complète. Tous les autres comptes n'ont que la feuille du BT : Nouveau BT, Mes BT, À traiter, Actualiser, Profil.
- Déclarant : la copie rose s'ouvre directement. Intervenant : les copies jaunes à traiter, l'une après l'autre.
- Prendre en charge, Enregistrer, Reste ouvert (avec la raison), Clôturer. Un BT pris en charge ne peut pas l'être par un deuxième agent.
- Le déclarant annule son BT tant que personne ne l'a pris, avec un motif. Ensuite il envoie une demande d'annulation.
- Numéro donné par le serveur, unique dans la base. Sans réseau, un numéro provisoire est affiché.
- Taille de la feuille : Lecture, Largeur, Page, zoom, deux doigts, plein écran.
- Nouvelles cases : article, cause de la panne. Listes filtrées par site, zone et ligne.
- Administration : droits par rôle et par personne, affectation, données de référence avec modifier, désactiver et supprimer, « Voir l'application comme un agent ».
- Mise à jour en direct par WebSocket (Supabase Realtime), avec indicateur et reconnexion.
- Corrigé : modifier un compte depuis l'appareil qui l'avait créé remettait l'ancien mot de passe provisoire.
- Les machines, pièces et listes ne sont plus modifiables que par l'administrateur.
- Base de données : `0003_numeros.sql` ajoute un index et une table de compteur. Aucune fiche n'est modifiée.

## 2.11.0

- « Listes » : l'administrateur ajoute ou retire des sites. Les cases « Lieu » de la feuille suivent cette liste. Un ancien BT garde son site.
- Priorités : nom et couleur réglables, priorité D facultative, priorité proposée selon l'état de la machine.
- Sous-catégories de pannes, sur plusieurs niveaux : « Panne électrique > Capteur > Absence de détection ». Elles apparaissent dans la case « Panne », la feuille, le PDF, l'export et la recherche. Les statistiques restent par type de panne.
- La fiche machine a un site ; il est proposé à l'ouverture du BT.
- Base de données : aucune modification de structure.

## 2.10.0

- La feuille du BT se remplit directement. On touche une case : liste avec recherche, case à cocher, date et heure, texte avec choix habituels, signature. La valeur s'écrit sur la feuille.
- Choisir une machine remplit le code, le site, la ligne et la zone quand sa fiche les contient.
- Tableau des interventions : toucher « Début », « Fin », « Travaux », puis « Ajouter une intervention ». Les lignes déjà ajoutées sont verrouillées. Le temps est calculé.
- L'agent qui ouvre signe sur la feuille. Modifier une case après la signature oblige à signer à nouveau.
- Le temps d'arrêt inconnu s'affiche « Non renseigné », et « Sans arrêt » si la machine n'a jamais été arrêtée.
- « Page entière » montre toute la feuille A4 sur l'écran.
- Nouvelles listes pour l'administrateur : lignes, zones, références de câbles.
- Une notification de panne ouvre la feuille du BT.
- Nom des PDF : BT_numéro_date_Copie_Jaune.pdf.
- L'ancien écran reste disponible : « Formulaire rapide ». Aucune modification de structure de la base.

## 2.9.2

- Ouverture d'un BT : site 1, 2 ou 3 (obligatoire), ligne, zone, référence du câble, date et heure de début. Le site et la ligne connus de la machine sont proposés.
- Clôture : début et fin de l'intervention, référence de la pièce changée. Le temps d'arrêt va du début de la panne à la fin de l'intervention ; la référence saisie ici ne sort pas la pièce du stock.
- Travail sur plusieurs postes : « Laisser au poste suivant » enregistre l'intervention (début, fin, équipe, travail) sans clôturer. Le poste suivant voit ce qui est déjà fait ; la feuille et le PDF listent toutes les interventions.
- Une machine absente de la liste peut être écrite à la main sur le BT. Elle n'est pas ajoutée à la liste des machines.
- Ces champs sont sur la feuille, dans le PDF, la recherche et l'export Excel. Filtre du carnet par site.
- Base de données : aucune modification de structure.

## 2.9.1

- Trois copies de chaque BT, avec le même numéro : rose pour celui qui déclare, jaune pour celui qui clôture, blanche pour l'originale. Chacun voit d'abord la sienne. PDF des trois copies, ou d'une seule.
- Filtre du carnet : BT que j'ai ouverts, BT que j'ai clôturés, équipe.
- Base de données : aucune modification de structure.

## 2.9.0

- Bon de travail simplifié : un agent l'ouvre, un autre le clôture directement, en un seul écran, quel que soit le métier. Sans cette clôture, il reste ouvert. Celui qui a ouvert ne peut pas clôturer, administrateur compris ; le serveur le vérifie.
- Équipe A, B, C ou Centrale demandée à l'ouverture et à la clôture. La dernière équipe choisie est proposée.
- Une seule feuille par BT, une page en PDF : ouverture, clôture, visas. Les fiches détaillées (qualité, méthode, motif d'attente) restent disponibles, facultatives, et ne bloquent plus la clôture.
- Changements de droits : maintenancier, méthode, ingénieur, chef de service et magasinier peuvent aussi ouvrir un BT ; chef d'équipe, chef de ligne, contrôleur qualité et magasinier peuvent clôturer celui d'un autre.
- Validations production, qualité et méthode de la 2.8 retirées. Une clôture sans intervention détaillée n'entre pas dans le temps moyen de réparation, car sa durée est inconnue.
- Un appareil resté en 2.8 peut ouvrir et intervenir ; il doit se mettre à jour pour clôturer en une fois.
- Base de données : aucune modification de structure.

## 2.8.0

- Carnet de bons de travail : chaque panne a un BT avec six fiches (déclaration, qualité, intervention, méthode, reste ouvert, clôture), présentées comme des formulaires papier : code documentaire, tableaux, cases à cocher, visas, dates, pagination.
- Fiches signées au doigt. Une fiche signée ne change plus : une correction est une nouvelle fiche, l'ancienne reste visible.
- Clôture : interventions terminées, essai réussi, aucun motif en attente, clôture technique signée, validation du chef d'équipe, et validation qualité ou méthode si besoin. Puis une personne autorisée touche « Clôturer le BT ». Rien ne se ferme tout seul. Le serveur vérifie les signatures.
- « Laisser le BT ouvert » : motif, pièce, aide, action restante, responsable et date de reprise. Rappel sur l'accueil du responsable.
- PDF d'une fiche ou du BT complet, pour tous les rôles.
- Nouveau rôle « Contrôleur qualité ». Matricule dans les comptes.
- Changements de fonctionnement : « Clôture rapide » devient « Saisie rapide » et ne ferme plus la panne ; le réglage qui permettait de clôturer sans validation est retiré ; l'administrateur ne peut plus supprimer une panne, il l'annule avec un motif.
- Un appareil resté en 2.7 ou avec l'APK 2.1 peut déclarer et intervenir, mais ne peut plus clôturer sans les signatures.
- Base de données : aucune modification de structure.

## 2.7.0

- Notifications sur le téléphone, même application fermée : panne urgente, panne ou action confiée, pièce demandée, panne déclarée terminée. Au choix : seulement l'important, ou toutes les pannes.
- Rien n'est envoyé à l'auteur du changement, ni après une déconnexion, ni à un compte désactivé.
- Messages chiffrés de bout en bout jusqu'à l'appareil. La clé d'envoi est créée par le serveur et ne sort jamais de sa base.
- Une panne de notification ne gêne jamais l'enregistrement.
- Base de données : deux tables ajoutées (`abonnements`, `cles`), aucune table existante modifiée.

## 2.6.0

- Compteurs : chaque machine peut avoir un compteur (heures, cycles, pièces, km, tonnes). Relevé sur la fiche de la machine ou dans « Préventif », « Compteurs », même sans réseau.
- Relevés vérifiés : plus petit que le précédent, plus d'heures que le temps écoulé, date future. Un compteur remplacé garde le cumul.
- Préventif au compteur : « tous les 500 h » et au moins une fois tous les 12 mois, par exemple. Le premier atteint compte.
- Mise à jour : juste après une publication, un appareil ne garde plus jamais un mélange d'anciens et de nouveaux fichiers.
- Date estimée d'après les 90 derniers jours. Une estimation n'est jamais comptée comme un retard : l'application demande de relever le compteur.
- Base de données : aucune modification de structure. Un appareil resté en 2.5 continue de marcher et suit ces plans par date.

## 2.5.0

- Import des pièces de rechange depuis Excel ou CSV, avec la même vérification avant l'accord que pour les machines. Le fichier exporté par l'application peut être corrigé puis relu.
- Quantités du fichier : reprises seulement sur demande, comme un inventaire tracé, et seulement par les rôles qui gèrent le stock.
- Analyse des causes : constat, 5 pourquoi, cause racine, famille, actions avec responsable et date.
- Les pannes concernées sont rattachées seules. L'application compte les pannes avant et après les actions, puis un responsable donne le verdict : efficace ou à reprendre.
- Chacun voit ses actions sur son accueil et les marque faites, même sans réseau. Les responsables voient les retards.
- Les pannes répétitives sans analyse sont proposées. Rapport PDF.
- Nouveau droit « Analyser les causes » : technicien méthode, ingénieur, chef de service, administrateur.
- Base de données : aucune modification de structure. Un appareil resté en 2.4 continue de marcher.

## 2.4.0

- MTTR : mesure maintenant le temps de réparation, sans l'attente. L'ancien chiffre reste affiché sous son vrai nom, « Arrêt moyen par panne ». Nouveau : attente moyenne avant réparation.
- Étiquettes QR : feuille A4 de 24 petites ou 8 moyennes, pour une machine ou toute une liste filtrée. Chaque code est relu avant l'impression.
- Un code de machine changé reste reconnu : les étiquettes déjà collées marchent encore.
- Import des machines depuis Excel (.xlsx) ou CSV : colonnes reconnues, contrôle ligne par ligne, rien n'est écrit avant l'accord, pas de doublon si on recommence.
- Base de données : aucune modification de structure.

## 2.3.0

- Maintenance préventive : plans par machine (jours, semaines, mois), liste des contrôles avec mesures et limites, pièces et consignes.
- Écran « Préventif » : à faire, calendrier du mois, plans, contrôles faits. Le maintenancier le trouve dans la barre du bas.
- Saisie guidée : machine consignée si demandé, réponse à chaque contrôle, mesure hors limite notée « Défaut », photos, pièces. Fonctionne sans réseau.
- Un défaut trouvé reste affiché jusqu'à la création d'une panne ou une suite notée.
- Reporter ou passer un contrôle demande un motif, gardé dans l'historique. Copie d'un plan vers d'autres machines.
- Indicateurs : réalisé à temps, temps passé. Rapport PDF et export Excel.
- Nouveau droit « Gérer la maintenance préventive » : technicien méthode, ingénieur, chef de service, administrateur.
- Base de données : aucune modification de structure. Un appareil resté en 2.2 continue de marcher et reçoit les plans après sa mise à jour.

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
