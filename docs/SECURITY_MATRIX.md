# Matrice des droits et des contrôles

Tous les droits sont vérifiés sur le serveur. Tests : `tests/server.test.js`.

| Droit | Admin | Chef de service | Ingénieur, méthode | Maintenancier | Chefs d'équipe et de ligne | Magasinier |
|---|---|---|---|---|---|---|
| Comptes et accès | oui | – | – | – | – | – |
| Réglages | oui | listes | – | – | – | – |
| Signaler une panne | oui | oui | oui | oui | oui | oui |
| Attribuer | oui | oui | oui | se l'attribuer | – | – |
| Intervenir, tester | oui | oui | oui | oui | – | – |
| Annuler une panne | oui | oui | oui | – | son chrono | – |
| Gérer les plans préventifs | oui | oui | oui | – | – | – |
| Faire un contrôle préventif | oui | oui | oui | oui | – | – |
| Analyser les causes, donner le verdict | oui | oui | oui | – | – | – |
| Marquer faite une action corrective | oui | oui | oui | les siennes | – | – |
| Relever un compteur | oui | oui | oui | oui | oui | oui |
| Effacer un relevé | oui | oui | oui | les siens | les siens | – |
| Voir le préventif | oui | oui | oui | oui | oui | – |
| Voir coûts et prix | oui | oui | oui | – | – | oui |
| Machines | oui | oui | oui | code QR | – | – |
| Mouvements de stock | oui | oui | pièces utilisées | pièces utilisées | – | oui |
| BT : ouvrir ; clôturer celui d'un autre agent | oui | oui | oui | oui | oui | oui |
| BT : motif d'attente, reprise (facultatif) | oui | oui | oui | oui | – | – |
| BT : fiche méthode (facultatif) | oui | oui | oui | – | – | – |
| BT : consulter, imprimer | oui | oui | oui | oui | oui | oui |
| Voir le journal | oui | oui | – | – | – | – |

Le contrôleur qualité (2.8) ouvre un BT, clôture celui d'un autre, remplit la fiche qualité et consulte le reste.

| Menace | Protection | Test |
|---|---|---|
| Appel sans session, faux jeton, jeton d'une session fermée | Refus 401 | oui |
| Se donner un autre rôle, changer le mot de passe d'un autre | Refus sur le serveur | oui |
| Effacer l'historique, clôturer sans test | Refus sur le serveur | oui |
| Clôturer un BT qu'on a ouvert soi-même ou sans signer, modifier ou supprimer une fiche signée ou un BT, signer au nom d'un autre | Refus sur le serveur, administrateur compris | oui |
| Modifier ou effacer un contrôle déjà enregistré, le signer au nom d'un autre | Refus sur le serveur ; seul l'administrateur peut supprimer | oui |
| Marquer l'action d'un autre, changer sa date ou signer à sa place | Refus sur le serveur | oui |
| Modifier un relevé de compteur ou le signer au nom d'un autre | Refus sur le serveur | oui |
| Lire la production, une passation, une disponibilité ou une demande d'aide sans y avoir droit | La fiche ne quitte pas le serveur | oui |
| Lire ou changer le planning d'un collègue | Le planning d'un autre ne quitte pas le serveur ; seul l'administrateur écrit | oui |
| Importer une production au nom d'un autre, inventer une source | Refus sur le serveur | oui |
| Modifier une passation, recevoir la sienne, effacer l'historique d'une production | Refus sur le serveur, administrateur compris | oui |
| Libérer un lot sans le droit, effacer une décision, changer un contrôle enregistré | Refus sur le serveur, administrateur compris pour l'effacement et le contrôle | oui |
| Valider son propre document sans le droit | Refus sur le serveur | oui |
| Lire un document réservé ou son PDF | Ni la fiche ni le fichier ne quittent le serveur | oui |
| Lire les messages d'un autre service, écrire au nom d'un autre, effacer un message | Refus sur le serveur | oui |
| Détourner une notification, viser une adresse interne par l'abonnement | Abonnement lié à une session ouverte ; seuls les services de Google, Mozilla, Apple et Microsoft sont acceptés | oui |
| Lire une notification pendant son transport | Chiffrement vers l'appareil (RFC 8291) | oui |
| Fausser un prix ou un taux | Valeur du serveur remise | oui |
| Injection SQL | Requêtes paramétrées partout | relecture |
| Injection de HTML | Échappement et politique de contenu stricte | oui |
| Requête forgée depuis un autre site | Pas de cookie : jeton dans l'en-tête | relecture |
| Fichier piégé | Photos JPEG ou PNG, documents PDF (début du fichier vérifié), taille limitée, jamais exécutés par l'application. Le contenu d'un PDF n'est pas analysé par un antivirus | oui |
| Essais de mots de passe | Limite par adresse et par compte | oui |
| Accès entre entreprises | **Sans objet : une seule entreprise par serveur aujourd'hui** | – |
