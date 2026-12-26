# Indicateurs : ce que l'application calcule vraiment

Formules de `core.js`, fonction `stats`. Un indicateur sans données affiche « — ».

| Indicateur | Formule | Unité | Remarque |
|---|---|---|---|
| Temps d'arrêt | Somme des périodes « Non disponible » d'une panne, limitée à la période | min | S'arrête quand le test est réussi |
| MTTR affiché | Arrêt total des pannes terminées ÷ nombre de pannes terminées avec arrêt | min | **C'est une durée moyenne d'arrêt**, attente comprise, pas un temps de réparation. À séparer en phase 3 |
| MTBF | (temps calendaire × machines − arrêts) × heures de production ÷ 24 ÷ nombre de pannes | min | Suppose toutes les machines utilisées aux heures réglées ; les heures réelles demandent un compteur |
| Disponibilité | 1 − arrêts ÷ (temps calendaire × machines) | % | Temps calendaire, pas temps de production |
| Coût | Heures × taux + pièces × prix + coût externe | monnaie réglée | Taux et prix du jour de l'intervention |
| Panne répétitive | Même machine et même type, N fois en X jours | – | 3 fois en 30 jours par défaut |
| Reprises | Pannes dont un test ou une validation a échoué | nombre | – |

Pas encore calculés, faute de données : taux de réalisation du préventif, ratio correctif/préventif, respect des délais, arriéré en heures.
