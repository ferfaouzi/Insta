# Rapport de tests, version 2.18.0

Exécuté le 31 décembre 2026 sur Chromium et un vrai PostgreSQL local, données inventées.

| Suite | Résultat |
|---|---|
| Règles et serveur (`npm test`) | 146 / 146 |
| Parcours complet d'une panne | 53 / 53 |
| Toutes les pages | 82 / 82 |
| Synchronisation et conflits | 25 / 25 |
| Caméra et QR (caméra simulée) | 7 / 7 |
| Application reliée au serveur | 92 / 92 |
| Nouveautés 2.2 : signalement, rôles, coûts, sessions, page installable, retour arrière | 49 / 49 |
| Maintenance préventive 2.3 : plan, calendrier, hors ligne, défaut, droits, coûts, exports, passage de 2.2 à 2.3 | 52 / 52 |
| 2.4 : import Excel et CSV, étiquettes QR relues après impression, temps de réparation | 22 / 22 |
| 2.5 : import des pièces et des quantités, analyse des causes hors ligne et à plusieurs, droits, rapport, passage de 2.4 à 2.5 | 40 / 40 |
| 2.6 : compteurs, préventif au compteur, relevé hors ligne, compteur remplacé, passage de 2.5 à 2.6 | 32 / 32 |
| 2.7 : notifications, réglage, arrêt à la déconnexion ; service de Google simulé | 31 / 31 |
| 2.9 : BT entre deux agents, cinq rôles, hors ligne, deux clôtures en même temps, réouverture, fiches facultatives, une feuille en deux parties (2.14), PDF, filtres, site, début et fin, relais entre deux postes, pièce, machine écrite à la main | 79 / 79 |
| 2.10 : feuille remplie directement (360, 320, tablette 800, PC 1100), chaque case, contrôles, reprise après fermeture, relais, clôture hors ligne, deux feuilles hors ligne, 45 interventions, PDF de plusieurs pages, clavier | 62 / 62 |
| 2.11 : sites, priorités, sous-catégories de pannes, à 320 px | 21 / 21 |
| 2.12 : deux interfaces, droits, annulation, deux prises en charge, double appui, direct, coupure et reconnexion, prévisualisation | 73 / 73 |
| 2.13 : « + Ajouter » dans les listes, administrateur seulement ; deux agents sans bouton, ajout refusé | 39 / 39 |
| 2.15 : tableau de bord, production, aide, affectation, passation, briefing, quatre comptes, saisie hors ligne, droit retiré, fichiers, 360 px | 55 / 55 |
| 2.16 : planning, horaires, planning de l'agent, import de production hors ligne, rapport de poste, rapport du mois, fichiers relus, 360 px | 46 / 46 |
| 2.17 : non-conformité hors ligne, lot bloqué, limites, contrôle, document avec PDF envoyé et relu, solution proposée sur un BT, messages et validation entre deux services, droits, 360 px | 62 / 62 |
| 2.18 : anglais et allemand, 17 écrans d'agent dans chaque langue à 360 et 320 px, aucune phrase française oubliée sur ces écrans, BT ouvert au doigt en allemand et clôturé au doigt en anglais, valeurs enregistrées inchangées, administrateur en anglais puis en français, hors ligne | 38 / 38 |
| 2.18 : 68 écrans de l'administrateur en anglais et en allemand, à 360 et 320 px : aucune phrase française oubliée sur ces écrans, rien ne dépasse, données inchangées ; choix de la langue dans « Plus » et « Réglages » | 17 / 17 |
| 2.18 : fichiers de l'APK avec un stockage de téléphone imité, vrai serveur, photo, PDF, sans réseau, fermeture et réouverture | 11 / 11 |
| Table des langues : trois colonnes, mêmes nombres, aucun doublon, droits et états traduits | 10 / 10 |
| Ancienne application 2.1.0 avec le nouveau serveur | 63 / 63 (essai fait pour la 2.2) |

2.2, parcours réel sur l'aperçu publié (Cloudflare et Supabase, base séparée), quatre rôles, avec une photo : 19 / 19. Comptes et données de ce test effacés ensuite.

Aussi vérifié : contrastes AA sur 32 pages, puis sur les 5 écrans des compteurs en clair et en sombre, aucun débordement à 320 px, noms des boutons et des champs, aucun secret ni donnée d'usine dans le dépôt.

Les suites 2.2, 2.3, 2.5, 2.6 et 2.9 montrent l'interface complète à des rôles différents, pour vérifier les écrans de l'administrateur. L'interface réelle des agents est vérifiée par les suites « reliée au serveur », 2.7, 2.10 et 2.12.

Simultanéité, sur PostgreSQL local : 50 créations en même temps avec le même numéro proposé donnent 50 numéros différents.

## Non testé


- 2.15 à 2.18 sur un vrai téléphone, et avec beaucoup de déclarations de production.
- Import d'un vrai fichier de production de l'usine.
- Carnet de BT : signature au doigt sur un vrai téléphone, impression sur papier.
- Notifications par le vrai service de Google, sur un vrai téléphone.
- Étiquettes sur une vraie imprimante, puis scannées avec une vraie caméra.
- 2.4 à 2.9 sur un vrai téléphone (la 2.2 a été ouverte sur un téléphone Android), vraie caméra, tablette.
- Firefox, Edge, Safari et iPhone.
- Lecteur d'écran.
- Workflow « Publier ».
- APK 2.18 : construit, signé et vérifié (même signature que la 2.1, version 24), mais pas installé sur un vrai téléphone.
- Textes allemands et anglais : pas relus par une personne de l'usine.
- Charge avec beaucoup d'utilisateurs en même temps.
