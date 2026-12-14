# agent.md — Instructions pour les agents (monportfolio)

## Instructions

### Règles générales du projet

Mission globale qui s'applique à tout agent intervenant sur ce dépôt.

1. Audit complet du site personnel de Sammy Gouljiar présentant ses réalisations.
2. Optimisation du code : suppression des doublons, nettoyage.
3. Préparation et ajout de tests pour sécuriser les changements.
4. Refonte visuelle et UX complète : direction alignée sur le métier de développeur web spécialisé en applications métier, data et Power BI, avec une mention de la mise en place d'agents IA dans l'aide au développement.
5. S'inspirer des meilleures pratiques UX actuelles pour un rendu très professionnel.
6. Contrainte absolue : respecter les stats et contenus existants, ne rien casser, tout doit continuer à fonctionner.
7. Vérification finale que l'ensemble du site fonctionne correctement après refonte.
8. Le site doit être pleinement responsive sur mobile, tablette et ordinateur. Chaque lot qui touche à l'interface prévoit des tests dédiés ou des vérifications manuelles documentées, avec des captures à environ 375 px, 768 px et 1440 px.
9. Gouvernance des agents :
   - Hors DigiDias/DiGiPro, DiGiPro Front code le front (UX, responsive, accessibilité, interface) et DiGiPro Back code le back (données, logique, API, serveur). Chaque agent écrit les tests de son propre code ; DiGiPro Back maintient la CI et le build.
   - Revue croisée : DiGiPro Back relit les PR de DiGiPro Front, et DiGiPro Front relit celles de DiGiPro Back. Personne ne relit son propre code.
   - Sammy valide et fusionne chaque PR ; aucun agent ne fusionne.
   - Un commit par sujet en Conventional Commits standard (feat, fix, docs, style, refactor, test, chore, ci, build, perf), une branche dédiée et une PR par lot, ouverte en brouillon.
   - Lint, tests, build avec CI=true et CI GitHub verts avant toute demande de revue.
   - Jamais de push sur main, de rebase de branche partagée ni de push --force.
   - Un lot ne démarre que sur le feu vert explicite de Sammy, donné directement à l'agent qui code.
   - Commentaires en français obligatoires sur tout le code.
   - Rappel de périmètre : Sur DigiDias/DiGiPro, Claude Code reste le seul codeur ; DiGiPro Front et DiGiPro Back ne font que superviser.

## Skills

<!-- Section à compléter : instructions futures dictées par Sammy. -->
