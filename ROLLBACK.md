# Revenir en arrière

La version 2.2 ne change pas la structure de la base : le retour à la 2.1 ne touche à aucune donnée.

| Élément | Retour |
|---|---|
| Page Web | Publier le programme donné par `sh tools/page.sh 98deeff3de27134476a43456ff0cf6011434ee36 https://<ref>.supabase.co production retrait` |
| Fonction `api` | Republier la version du commit `98deeff` |
| Pages déjà installées | Le mot `retrait` leur fait effacer la version gardée. **Le bouton « Rollback » de Cloudflare ne suffit pas** : ces appareils garderaient la 2.2 |

Données : les sauvegardes faites dans l'application se restaurent avec Plus > Sauvegarde > Restaurer. L'offre gratuite de Supabase ne garde pas de sauvegarde.

Ordre conseillé : la page d'abord, puis la fonction. L'ancienne page marche avec la nouvelle fonction ; l'inverse n'a pas été testé.
