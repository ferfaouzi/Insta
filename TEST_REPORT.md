# Rapport de tests, version 2.4.0

Exécuté le 26 décembre 2026 sur Chromium et un vrai PostgreSQL local, données inventées.

| Suite | Résultat |
|---|---|
| Règles et serveur (`npm test`) | 65 / 65 |
| Parcours complet d'une panne | 49 / 49 |
| Toutes les pages | 79 / 79 |
| Synchronisation et conflits | 25 / 25 |
| Caméra et QR (caméra simulée) | 7 / 7 |
| Application reliée au serveur | 63 / 63 |
| Nouveautés 2.2 : signalement, rôles, coûts, sessions, page installable, retour arrière | 45 / 45 |
| Maintenance préventive 2.3 : plan, calendrier, hors ligne, défaut, droits, coûts, exports, passage de 2.2 à 2.3 | 52 / 52 |
| 2.4 : import Excel et CSV, étiquettes QR relues après impression, temps de réparation | 22 / 22 |
| Ancienne application 2.1.0 avec le nouveau serveur | 63 / 63 (essai fait pour la 2.2) |

2.2, parcours réel sur l'aperçu publié (Cloudflare et Supabase, base séparée), quatre rôles, avec une photo : 19 / 19. Comptes et données de ce test effacés ensuite.

Aussi vérifié : contrastes AA sur 29 pages en clair et en sombre, aucun débordement à 320 px, noms des boutons et des champs, aucun secret ni donnée d'usine dans le dépôt.

## Non testé

- Étiquettes sur une vraie imprimante, puis scannées avec une vraie caméra.
- 2.4 sur un vrai téléphone (la 2.2 a été ouverte sur un téléphone Android), vraie caméra, tablette.
- Firefox, Edge, Safari et iPhone.
- Lecteur d'écran.
- Workflow « Publier ».
- APK 2.2 à 2.4 : pas encore construit.
- Charge avec beaucoup d'utilisateurs en même temps.
