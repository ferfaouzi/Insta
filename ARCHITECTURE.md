# Architecture

    Téléphone / PC / page Web              Supabase (Irlande)
    app.js, views.js, prev.js, rca.js, notif.js, ui.js   écrans       fonction « api » : api.js + core.js
    core.js                   règles  ---> PostgreSQL, schéma « pannes »
    store.js                  copie locale stockage privé « pannes-photos »
        SQLite (APK) ou IndexedDB (Web)

- **core.js** : règles et droits. `run` calcule les fiches à enregistrer ; `mayWrite` dit si un rôle a le droit d'écrire une fiche ; `hideCosts` et `keepCosts` protègent les coûts.
- **Synchronisation** : chaque fiche a un numéro de version. L'appareil envoie ses changements avec la version qu'il connaît ; si le serveur en a une plus récente, les champs sont fusionnés et un vrai désaccord devient un conflit à trancher.
- **Sondage de 90 secondes** plutôt que WebSocket : suffisant pour des pannes, et sans connexion permanente à payer.
- **Page Web** : `tools/page-worker.js` sert une liste fermée de fichiers du dépôt, figés sur un commit. `web/sw.js` les garde sur l'appareil.
- **Essai** : fonction `api-test`, schéma `pannes_test`, stockage `pannes-test-photos`. Mêmes programmes, données séparées.

## Maintenance préventive

Deux sortes de fiches : `g` (plan) et `t` (contrôle fait). La prochaine date n'est pas enregistrée : `planDue` la calcule à partir du plan et des contrôles faits. Deux appareils hors ligne ne peuvent donc pas se contredire. Si le même contrôle est fait deux fois, les deux restent dans l'historique et la date n'avance qu'une fois.

## Appels du serveur

| Appel | Session | Rôle |
|---|---|---|
| `GET /api/health` | non | État du serveur |
| `POST /api/login` | non | Connexion, 10 essais par 5 minutes |
| `POST /api/logout` | oui | Ferme la session |
| `POST /api/push` | oui | Envoi de fiches, 200 au plus, droits vérifiés une par une |
| `GET /api/pull?since=N` | oui | Fiches changées depuis la version N, par 400 |
| `GET`, `POST /api/photo/<id>` | oui | Photos JPEG ou PNG, 4 Mo au plus |
