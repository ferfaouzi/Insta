# Mise en ligne depuis le téléphone

Aucune valeur secrète ne va dans un fichier, un message ou une conversation. Elles vont seulement dans la page « Secrets » de GitHub.

## 1. Supabase

1. Ouvrir https://supabase.com/dashboard/new et créer un projet gratuit. Un compte gratuit a droit à 2 projets actifs.
2. Dans l'adresse du projet, `https://supabase.com/dashboard/project/abcdefghijklmnopqrst`, copier les 20 lettres de la fin.
3. Ouvrir https://supabase.com/dashboard/account/tokens et créer un jeton. Il ne s'affiche qu'une fois.

## 2. Secrets GitHub

Ouvrir https://github.com/ferfaouzi/Insta/settings/secrets/actions/new une fois par ligne :

| Name | Secret |
|---|---|
| `SUPABASE_REF` | les 20 lettres du projet |
| `SUPABASE_ACCESS_TOKEN` | le jeton Supabase |
| `ADMIN_PASS` | mot de passe provisoire de l'admin : 8 caractères ou plus, lettres et chiffres |

Facultatif, pour la page Web : `CLOUDFLARE_API_TOKEN` (droit « Cloudflare Pages : Edit ») et `CLOUDFLARE_ACCOUNT_ID`.

`ANDROID_KEY_B64` et `ANDROID_KEY_PASS` contiennent la clé de signature de l'APK.

## 3. Publier

1. Ouvrir https://github.com/ferfaouzi/Insta/actions/workflows/publier.yml, puis **Run workflow**.
2. L'APK se trouve ensuite sur https://github.com/ferfaouzi/Insta/releases/latest

## 4. Première connexion

Identifiant `admin`, mot de passe `ADMIN_PASS`. L'application demande un nouveau mot de passe. Créer ensuite un compte par agent dans **Plus > Utilisateurs**.

Le serveur démarre sans machines ni pièces. L'administrateur importe le fichier privé `donnees-usine.json` : **Plus > Sauvegarde > Restaurer > Ajouter ce qui manque**.

Téléphone qui contient déjà des pannes de la version 2.0 : faire une sauvegarde, installer l'APK par-dessus, puis **Plus > Synchronisation > Relier cet appareil** avec le compte admin du serveur. Ses pannes sont envoyées au serveur.

## Limites du gratuit

- Base 500 Mo, photos 1 Go, 500 000 appels par mois : environ 40 téléphones ouverts 8 heures par jour.
- Supabase met en pause un projet sans activité pendant une semaine : il faut alors le réactiver dans Supabase.
- Supabase Free ne fait pas de sauvegarde. L'administrateur en fait une par semaine dans l'application. Une sauvegarde ne doit jamais être mise dans ce dépôt public.

## Connexion Google

1. Sur https://console.cloud.google.com : créez un projet, puis l'écran de consentement OAuth, type « Externe », et publiez-le.
2. « Identifiants » > « Créer » > « ID client OAuth » > « Application Web ».
3. « URI de redirection autorisés » : l'adresse exacte de la page, avec la barre finale. Ajoutez aussi celle de l'aperçu.
4. Mettez l'ID client (il finit par `.apps.googleusercontent.com`) dans le secret `GOOGLE_CLIENT_ID` de Supabase. Il n'est pas confidentiel. Le « code secret du client » n'est pas utilisé.
5. Dans l'application, écrivez l'adresse Gmail sur le compte de chaque agent.

Google refuse cette connexion dans une fenêtre d'application : dans l'APK, l'identifiant et le mot de passe restent nécessaires.
