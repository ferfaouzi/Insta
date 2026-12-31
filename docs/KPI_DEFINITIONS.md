# Indicateurs : ce que l'application calcule vraiment

Formules de `core.js`, fonction `stats`. Un indicateur sans données affiche « — ».

| Indicateur | Formule | Unité | Remarque |
|---|---|---|---|
| Temps d'arrêt | Somme des périodes « Non disponible » d'une panne, limitée à la période | min | S'arrête quand le test est réussi |
| MTTR | Temps de réparation des pannes terminées ÷ nombre de ces pannes | min | Temps couvert par les interventions ; deux techniciens ensemble ne comptent qu'une fois. Une clôture rapide donne seulement l'arrêt : elle est exclue, et l'écran dit sur combien de pannes le chiffre est mesuré |
| Arrêt moyen par panne | Arrêt total des pannes terminées ÷ nombre de pannes terminées avec arrêt | min | Attente comprise. Affiché sous le nom de MTTR jusqu'à la 2.3 |
| Attente avant réparation | Début de l'arrêt → début de la première intervention, moyenne | min | Sur les mêmes pannes que le MTTR |
| MTBF | (temps calendaire × machines − arrêts) × heures de production ÷ 24 ÷ nombre de pannes | min | Suppose toutes les machines utilisées aux heures réglées ; les heures réelles demandent un compteur |
| Disponibilité | 1 − arrêts ÷ (temps calendaire × machines) | % | Temps calendaire, pas temps de production |
| Coût | Heures × taux + pièces × prix + coût externe | monnaie réglée | Taux et prix du jour de l'intervention |
| Panne répétitive | Même machine et même type, N fois en X jours | – | 3 fois en 30 jours par défaut |
| Reprises | Pannes dont un test ou une validation a échoué | nombre | – |
| Préventif réalisé à temps | Contrôles faits au plus tard le jour prévu ÷ (faits + passés + échéances manquées + plans en retard) | % | Fonction `prevStats`, échéances de la période. Un contrôle fait en retard compte comme réalisé, pas comme « à temps » |
| Temps de préventif | Somme des temps saisis | min | Le pourcentage compare avec préventif + interventions sur pannes |
| Moyenne du compteur | (cumul du dernier relevé − cumul du plus ancien des 90 jours avant lui) ÷ jours entre les deux | unité par jour | Affichée à partir d'un jour d'écart. Sert seulement à estimer une date |
| Pannes avant et après une analyse | Pannes de la même machine et du même type, sur N jours avant la première action faite et N jours après la dernière | nombre | N = jours écoulés depuis la dernière action, 90 au plus. Rien n'est affiché avant un jour entier. Peu de jours donnent un chiffre fragile : le verdict reste humain |

## Production déclarée (2.15)

Fonctions `prodSum` et `stops`. Source : saisie à la main, jamais une machine.

| Indicateur | Formule | Remarque |
|---|---|---|
| Taux de réalisation | bonnes ÷ prévues | Seulement les déclarations qui ont un objectif ; l'écran dit combien |
| Taux de rebut | rebut ÷ (bonnes + rebut) | Seulement les déclarations où le rebut est indiqué |
| Arrêts déclarés | somme des arrêts des BT, coupés aux limites de la période | Même calcul que le temps d'arrêt |

## Rapports (2.16)

Fonctions `shiftReport` et `monthReport`.

| Chiffre | Règle |
|---|---|
| Fenêtre du poste | Du début à la fin réglés par l'administrateur ; une nuit finit le lendemain. Sans horaire : journée entière, écrit sur le rapport |
| Arrêts et temps d'intervention | Coupés aux limites du poste |
| BT ouverts, clôturés | Heure d'enregistrement dans la fenêtre |
| Production du poste | Déclarée par jour et par équipe : le total du jour est affiché, jamais réparti entre les postes |
| Comparaison avec le mois précédent | Seulement si le mois est terminé et si les données commencent avant le mois précédent |
| Effectif prévu | Comptes actifs ayant un poste dans le planning ; les autres sont comptés « sans planning » |

## Qualité (2.17)

| Chiffre | Règle |
|---|---|
| Non-conformités ouvertes | Fiches ouvertes, sans les annulées |
| Lots bloqués, suspects | Dernière décision enregistrée sur les fiches ouvertes |
| Actions en retard | Actions ni faites ni retirées dont la date est passée |
| Contrôle conforme | Visuel conforme et aucune mesure hors des limites saisies. Une mesure sans limite n'est pas jugée |

Aucun taux de qualité, PPM ou Cpk n'est calculé : il manque les quantités contrôlées complètes.

Les unités différentes ne sont jamais additionnées. TRS, cadence et temps d'ouverture ne sont pas calculés : il manque la cadence théorique, les horaires et une source de l'usine.

Pas encore calculés, faute de données : respect des délais de réponse, arriéré en heures.
