# Publier

Production : https://pannes-tkyaxj.pages.dev/ (projet Cloudflare `pannes-tkyaxj`, branche `main`). Ne jamais créer un autre projet.

1. Travailler sur une branche, ouvrir une demande de fusion, attendre les tests.
2. **Aperçu** : `sh tools/page.sh <commit> https://<ref>.supabase.co test` donne le programme de la page ; il est publié sur la branche Cloudflare `preview`. Il utilise la fonction `api-test` et une base séparée.
3. Essayer l'aperçu sur un téléphone.
4. Faire une sauvegarde dans l'application de production.
5. Accord écrit du propriétaire.
6. Fusionner, publier la fonction `api`, puis la page avec `production`.
7. Contrôler : la page s'ouvre, `/api/health` répond, un appel sans session est refusé, une vraie connexion marche.

Le workflow « Publier » fait les étapes 6 et 7 quand les secrets GitHub sont renseignés (`MISE-EN-LIGNE.md`). Il n'a encore jamais été lancé.
