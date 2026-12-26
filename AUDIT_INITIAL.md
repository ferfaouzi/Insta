# Audit initial, 26 décembre 2026

Version auditée : 2.1.0, commit `98deeff`, en production sur https://pannes-tkyaxj.pages.dev/.
Tout ce qui suit vient de la lecture du code, de la base en ligne (lecture seule), des journaux du serveur et des tests. Aucun mot de passe ni secret n'est écrit ici.

## 1. Architecture actuelle

| Partie | Réalité constatée |
|---|---|
| Page Web | Cloudflare Pages, projet `pannes-tkyaxj`. Un petit programme sert les fichiers du dépôt public, figés sur un commit. Pas de D1, KV ni R2. |
| Application | JavaScript sans framework, HTML et CSS, environ 230 Ko de code et une bibliothèque de lecture QR (336 Ko). Le même code sert la page Web et l'APK Android. |
| Serveur | Une fonction Supabase (Deno) nommée `api` : connexion, droits, synchronisation, photos. **Le serveur n'est pas sur Cloudflare.** |
| Base | PostgreSQL 17 chez Supabase, en Irlande (eu-west-1), offre gratuite. |
| Photos | Stockage privé Supabase, lues seulement à travers la fonction. |
| Dépôt | `ferfaouzi/insta`, public, branche `main`. La page n'est pas reliée automatiquement au dépôt : la publication est un acte volontaire. |

Les règles métier sont dans un seul fichier, `core.js`, exécuté sur le téléphone **et** sur le serveur : c'est le point fort du projet, il est conservé.

## 2. Base de données

Schéma `pannes` : `docs` (toutes les fiches, une ligne par fiche, contenu JSON), `tokens` (sessions), `devices`, `fails` (essais de connexion), `journal` (trace écrite par le serveur). Sécurité par ligne activée partout, sans aucune ouverture : la clé publique ne lit rien. Contrôle de sécurité Supabase : aucun avertissement.

## 3. Ce qui existe et marche

Comptes et 8 rôles actifs, déclaration, chrono, attribution, interventions à plusieurs, photos, signature, test, validation, clôture, réouverture, annulation, attente pièce ou fournisseur, réglage long, pièces, stock, réservations, inventaire, machines, codes QR, disponibilité, statistiques (MTBF, MTTR, coûts), rapports PDF et Excel, journal, listes modifiables, assistant local sans Internet, travail hors ligne, fusion des modifications et conflits, sauvegarde chiffrée, thème sombre.

Preuve : 44 tests du serveur et des règles, et 220 contrôles d’écran, tous réussis avant toute modification.

## 4. Ce qui était défectueux ou insuffisant

| Constat | Gravité | État en 2.2 |
|---|---|---|
| Se déconnecter ne fermait pas la session sur le serveur (jeton valable 90 jours) | Haute | Corrigé, testé |
| Prix, taux horaire et coûts envoyés à tous les rôles | Haute | Corrigé côté serveur, testé |
| Téléphone partagé : le deuxième utilisateur ne recevait pas ce qui était masqué au premier | Moyenne | Corrigé, testé |
| Envoi de nombreuses fiches lent : 18 s mesurées lors de l'import des machines | Moyenne | Corrigé, testé en local |
| Fonction exécutée loin de la base : 1 à 10 s par appel depuis un point éloigné, 0,2 s près de la base | Moyenne | Région fixée en Irlande |
| Page impossible à ouvrir sans réseau après quelques minutes | Moyenne | Corrigé, testé |
| Connexion parfois annulée sans message quand le contrôle automatique tombait au même instant | Moyenne | Corrigé, testé |
| Formulaire perdu si la page se ferme | Moyenne | Corrigé, testé |
| En-têtes de sécurité incomplets, scripts en ligne autorisés | Moyenne | Corrigé, testé |
| Déclaration longue : une dizaine de champs visibles | Moyenne | Signalement rapide ajouté |
| Même accueil pour tous les rôles | Moyenne | Accueil par rôle |
| Le « MTTR » affiché est la durée moyenne d'**arrêt**, pas le temps de réparation | Moyenne | Documenté, à corriger en phase 3 |

## 5. Ce qui manque

Maintenance préventive et gammes, relevés de compteurs et seuils, plusieurs entreprises et sites isolés, hiérarchie d'équipements sur plusieurs niveaux, statuts et champs personnalisables, documents PDF attachés, vidéo, anglais et arabe (droite à gauche), notifications push et e-mail, double authentification, réinitialisation du mot de passe par l'utilisateur, analyse des causes (5 pourquoi, Ishikawa), API pour d'autres logiciels, application Windows. Voir `ROADMAP.md`.

## 6. Risques de régression

- L'APK 2.1.0 déjà installé parle au même serveur : toute évolution du serveur doit rester compatible. Vérifié : l'application 2.1.0 passe ses 63 contrôles avec le serveur 2.2.
- Les téléphones gardent une copie des fiches : on n'enlève jamais un champ, on ajoute.
- Android 9 : pas de syntaxe JavaScript récente dans l'application.

## 7. Sécurité

Correct : HTTPS, mots de passe PBKDF2, jetons aléatoires stockés hachés, limite d'essais, droits vérifiés sur le serveur pour chaque fiche, historique non effaçable, photos privées, échappement du HTML, dépôt vérifié sans secret à chaque envoi.

Restant : PBKDF2 à 60 000 tours est sous les recommandations actuelles (limite de calcul de l'offre gratuite) ; pas de double authentification ; **tous les agents reçoivent toutes les pannes et machines** ; dépôt public ; données locales du téléphone non chiffrées par l'application ; les sauvegardes dépendent d'un geste humain.

## 8. Conception

- Une seule entreprise par serveur : aucune colonne « entreprise ». C'est le plus gros chantier de la version internationale.
- Le téléphone télécharge toutes les fiches : adapté à une usine, pas à un groupe. Il faudra limiter par site et par période.
- L'offre gratuite permet 500 000 appels par mois. Avec une synchronisation toutes les 90 secondes, 8 h par jour, cela couvre environ 40 personnes actives (estimation). Au-delà, ou pour vendre à plusieurs clients, il faudra une offre payante.

## 9. Recommandations

Garder l'architecture (règles partagées, hors ligne, serveur unique). Ne pas passer à un framework. Ajouter l'isolation entre entreprises **avant** d'ouvrir l'application à un deuxième client. Séparer la production et l'essai : fait, l'aperçu a sa propre base.

## 10. Migration sans perte

1. Sauvegarde dans l'application avant chaque mise en production.
2. Migrations seulement par ajout ; jamais de suppression de table ou de champ.
3. La version 2.2 **ne change pas la structure de la base**. Retour arrière : voir `ROLLBACK.md`.
4. Pour le multi-entreprise : ajouter `tenant` avec une valeur par défaut pour les données actuelles, puis les contrôles, puis les tests d'isolation, et seulement ensuite un deuxième client.

## 11 et 12. Plan et état des actions

Voir `ROADMAP.md`.
