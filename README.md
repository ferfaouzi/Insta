# PANNES INDUSTRY 2027

Application Android et page Web de suivi des pannes, avec un serveur gratuit (Supabase). Dépôt public : aucune donnée réelle, aucun secret.

| Dossier | Contenu |
|---|---|
| `app/src/main/assets/core.js` | règles métier et droits, partagés par le téléphone et le serveur |
| `app/src/main/assets/seed.js` | données de démonstration inventées ; seules les listes générales vont au serveur |
| `supabase/migrations` | base : tables privées, sécurité par ligne sans aucune ouverture publique |
| `supabase/functions/api` | serveur : connexion, droits, synchronisation, photos |
| `web/`, `tools/page-worker.js`, `tools/page.sh` | page Web installable et programme qui la sert |
| `tools/online.sh` | met l'adresse du serveur dans l'application et en retire les données |
| `tools/sauvegarde.mjs` | sauvegarde chiffrée de la base, restaurable dans l'application |
| `tests/` | tests automatiques |

Documents : `AUDIT_INITIAL.md`, `ROADMAP.md`, `ARCHITECTURE.md`, `SECURITY.md`, `TEST_REPORT.md`, `DEPLOYMENT.md`, `ROLLBACK.md`, `USER_GUIDE_FR.md`, `ADMIN_GUIDE.md`, `MISE-EN-LIGNE.md`, et dans `docs/` : droits, normes, indicateurs.

## Tester

Il faut Node 22 et un PostgreSQL local jetable :

    npm ci
    PG_URL=postgres://postgres:test@127.0.0.1:5432/postgres npm test
    npm i --no-save playwright && npx playwright install chromium
    node tests/ui-5-en-ligne.js

Le code doit rester compatible avec Chrome 69 (Android 9) : pas de `?.`, `??`, ni `gap` en flex.
