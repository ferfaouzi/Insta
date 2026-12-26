# Sécurité

- Aucun secret dans le dépôt ; un test automatique bloque l'envoi d'une clé.
- Mots de passe : PBKDF2-SHA256, sel aléatoire. Jetons : 32 octets aléatoires, seul leur condensé est gardé, 90 jours au plus, détruits à la déconnexion et au changement de mot de passe.
- Droits et menaces : `docs/SECURITY_MATRIX.md`. Points restants : `AUDIT_INITIAL.md`, partie 7.
- Téléphone perdu : l'administrateur désactive le compte ou change son mot de passe, les sessions tombent.
- Changer un secret : le remplacer dans Supabase ou GitHub. `ADMIN_PASS` ne sert qu'à la première mise en route.
- Ne jamais relier un automate directement à Internet ni à ce serveur.

Signaler une faille : écrire à l'administrateur de l'application, sans ouvrir de ticket public.
