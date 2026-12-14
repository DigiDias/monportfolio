# Plan de refonte UX et visuelle

Direction validable par Sammy avant le lot 2. Le lot 1 est le seul lot réalisé dans cette branche pour l'instant.

## 1. Direction

Le site doit se lire comme le portfolio d'un développeur web spécialisé dans les applications métier, la data et Power BI, qui utilise des agents IA dans l'aide au développement, avec un passé de contrôleur de gestion. Le ton est celui d'un outil de travail : précis, calme, démontrable. Les visiteurs visés sont un responsable métier, une DSI ou un recruteur technique.

Ce que la première lecture doit faire comprendre, sans réécrire les textes déjà publiés :

1. Le métier d'abord : applications utiles aux équipes, données, décision. La stack (React, Node.js, Power BI) illustre, elle ne remplace pas cette phrase.
2. Les preuves ensuite : tableaux de bord Power BI, SAV, gestion de SCI, puis les calculateurs (TVA, distances) comme réflexes de contrôleur de gestion devenu développeur.
3. Les agents IA comme pratique de travail, ajoutés à l'accueil, à côté des paragraphes existants, pas à la place.
4. Le reste (services UX / SEO, GitHub, championnat, maquette Figma) reste accessible, visuellement en second.

Principes :

- Bootstrap 5 reste le système d'interface (grille, navbar, cartes, formulaires, accordéon, modale, utilitaires). Les variables déjà esquissées dans `src/styles/navbar-footer.scss` deviennent le thème, plutôt qu'une bibliothèque supplémentaire.
- Aucune dépendance lourde n'est ajoutée pour la refonte. Un outil de test éventuel reste en `devDependencies`. Jest et Testing Library, déjà présents via Create React App, suffisent pour le filet fonctionnel. Un runner navigateur (Playwright) n'est pas introduit : il pèse lourd pour un contrôle que Chrome, déjà disponible, couvre en vérification manuelle documentée. On le proposera seulement si Sammy veut une non-régression visuelle automatisée.
- Les textes et les stats de `docs/refonte/AUDIT.md` restent. La seule phrase nouvelle prévue est une mention, sur l'accueil, de la mise en place d'agents IA dans l'aide au développement. Elle s'ajoute, elle ne remplace pas les trois paragraphes « À propos ».
- L'orthographe actuelle (y compris « coeficient », « Boorstrap », « sur lequelles ») n'est pas corrigée dans la refonte visuelle. Une passe éditoriale serait un lot séparé, explicitement accepté.
- Règle 8 : chaque lot d'interface est regardé à 375 px, 768 px et 1440 px. Le protocole est dans `docs/refonte/VERIFICATION-RESPONSIVE.md`.

Piste visuelle, à ajuster au lot 3 si la direction ne convient pas :

- Fond clair (`#F4F7FB`), encre ardoise (`#0B1F33`), bleu métier (`#1F4E79`) pour les actions. L'accent cuivre (`#C47B3A`) est réservé aux chiffres (compétences, distance, coefficient), pas à un second bouton principal.
- Le bouton d'action principal n'est plus `btn-danger`. Le rouge reste disponible pour une erreur de formulaire.
- Une seule colonne de lecture sur mobile. Les outils qui prouvent le métier (TVA, distances) deviennent une section identifiable. Le classement de foot reste un lien, pas une preuve métier.
- Les études de cas Power BI, SAV et SCI passent devant les cartes génériques : problème métier, réponse data, preuve (captures et phrases déjà écrites). Les pourcentages de compétences ne bougent pas. L'ordre des six cartes du portfolio reste celui du lot 1, sauf accord explicite pour le changer : les tests le figent.

## 2. Découpage

### Lot 1 — Filet de sécurité et nettoyage inerte

Objectif : figer les contenus et les stats, couvrir le rendu des routes, poser la vérification responsive et une CI lint / tests / build, et retirer uniquement ce qui ne change pas l'écran.

Fichiers : `src/__tests__/`, `src/test-utils/renderApp.js`, `src/setupTests.js`, `src/App.test.js` (supprimé), `src/App.jsx`, `src/Pages/Home.jsx`, `src/Pages/Portfolio.jsx`, `src/Pages/Contact.jsx`, `src/Pages/Foot.jsx`, `src/Pages/Tva.jsx`, `src/components/dedale.js`, `package.json`, `package-lock.json`, `.github/workflows/ci.yml`, `README.md`, `backend/.env.example`, `agent.md`, `docs/refonte/`.

Tests : suites Jest décrites au § 3. Captures Chrome aux trois largeurs.

Risques : un test trop strict sur un défaut connu (`Ville`, succès affiché malgré un HTTP 500, chargement infini du classement) oblige à mettre le test à jour le jour où le défaut est corrigé. C'est voulu. Le déplacement des bibliothèques de test vers `devDependencies` suppose que le build de production n'importe plus `@testing-library` (l'import mort de `Tva.jsx` est retiré pour cela).

### Lot 2 — Fondations sans nouveau texte

Objectif : séparer données, logique et interface, et factoriser ce qui est dupliqué, avec les mêmes pixels qu'avant la factorisation.

Fichiers prévus : `src/data/` (identité, compétences, réalisations, services, mentions), pages qui consomment ces modules, composant de galerie unique, `class` remplacé par `className`, imports Bootstrap ramenés à un seul point d'entrée.

Tests : les tests du lot 1 doivent rester verts sans modification, sauf si une assertion caractérise un défaut que ce lot corrige (dans ce cas, le test est réécrit dans le même commit). Nouvelles captures 375 / 768 / 1440 comparées à celles du lot 1.

Risques : l'ordre des feuilles CSS change le rendu. La factorisation des galeries peut décaler la modale. On ne retire pas les images orphelines dans ce lot.

### Lot 3 — Thème Bootstrap, navigation et pied de page

Objectif : poser la palette et le chrome, et rendre le positionnement navigable. Les liens existants vers Power BI, le SAV, la SCI, la TVA et les distances sont regroupés visuellement avant le championnat, la maquette et le CV. Aucun libellé du pied de page n'est réécrit (« Lien utiles », « Mes dernieres réalisations », « Service aprés-vente », etc.).

Fichiers prévus : `src/styles/navbar-footer.scss`, `src/App.css`, `src/components/Navbar.js`, `src/components/Footer.jsx`.

Tests : liens et libellés du lot 1 inchangés. Vérification du menu replié à 375 px et déplié à 1440 px.

Risques : le menu fixe masque le contenu si le padding n'est pas recalculé. Ajouter un intitulé de groupe (« Applications métier ») serait un texte nouveau : il ne part que si Sammy le valide, sinon on regroupe sans titre nouveau.

### Lot 4 — Accueil : accroche métier, preuves, agents IA

Objectif : le premier écran dit le métier (applications métier, data, Power BI), pas seulement la stack. Le bouton « En savoir plus » ne doit plus être la seule suite : les trois paragraphes « À propos » et les sept compétences remontent dans la hiérarchie. Une mention nouvelle, et seulement celle-là, indique que des agents IA aident le développement. Elle s'ajoute aux paragraphes, elle ne les remplace pas. Le profil GitHub reste disponible, en second.

Fichiers prévus : `src/Pages/Home.jsx`, `src/components/dedale.js`, `src/assets/home.css`.

Tests : les trois paragraphes et les sept pourcentages restent, dans les mêmes valeurs. Un test nouveau couvre la mention IA et échoue si un paragraphe d'origine disparaît.

Risques : le hero et la `min-width: 300px` sont le principal débordement mobile. Les corriger ici change la mise en page, pas les mots. La vidéo `IA_Digidias.mp4` n'est pas réactivée dans ce lot : la mention est un texte, pas un lecteur.

### Lot 5 — Portfolio des preuves métier, services en second

Objectif : sur la page réalisations, les trois projets métier et data (Power BI, SAV, SCI) se lisent comme les preuves principales, par la taille, le contraste et un rappel de la phrase déjà écrite dans chaque carte. Les trois autres (foot, CV, maquette) restent, visuellement plus discrets, textes et URL intacts. Les trois offres UX / développement / SEO gardent leur formulation actuelle, y compris les fautes, et ne portent plus l'identité de la page : elles passent sous les preuves.

Fichiers prévus : `src/Pages/Services.jsx`, `src/Pages/Portfolio.jsx`.

Tests : les six titres, descriptions, URL et pieds de carte du lot 1, dans le même ordre. Si un réordonnancement des cartes est souhaité, il est un choix explicite de Sammy et met à jour ce test dans le même lot.

Risques : les cartes imbriquées (`class` intérieur + `className` extérieur) ont une structure DOM accidentelle. La simplifier peut changer la hauteur des cartes. Mettre en avant trois cartes ne doit pas faire disparaître les trois autres des tests.

### Lot 6 — Études de cas : Power BI, SAV, SCI comme missions

Objectif : chaque page détail se lit comme une mission métier, dans cet ordre de récit, avec les phrases déjà écrites : le besoin (décider, suivre, encaisser), la réponse (données, API, écran), la preuve (captures présentes). Power BI est la page de référence du positionnement data. Le SAV montre l'application opérationnelle. La SCI montre le lien avec la gestion (IRL, quittances) et garde la phrase « Projet en cours non encore déployé. ». Pas de nouveau paragraphe.

Fichiers prévus : `src/Pages/SAV.jsx`, `src/Pages/PowerBI.jsx`, `src/Pages/Holding.jsx`, galerie du lot 2.

Tests : titres, phrases clés, « Projet en cours non encore déployé. », 50 emplacements d'images, `alt` actuels tant qu'une passe accessibilité ne les renomme pas.

Risques : ne plus demander les images absentes améliore le réseau mais change le nombre de balises. Le test des 50 images devra être adapté dans ce lot, pas avant.

### Lot 7 — Outils qui prouvent le métier

Objectif : le coefficient de marge, les taux de TVA (dont 8,5 %) et le calcul de distance sont présentés comme des outils d'application métier, pas comme des pages d'exercice. Les formules, le rayon 6371 km et les taux ne bougent pas. Le classement de Ligue 1 reste fonctionnel et passe visuellement au second plan : ce n'est pas une preuve du positionnement data / Power BI.

Fichiers prévus : `src/Pages/Tva.jsx`, `src/Pages/adresses.jsx`, `src/Pages/Foot.jsx`, feuilles associées.

Tests : coefficient `1.500`, TTC `120.00€`, taux 20 / 8,5 / 5,5 / 2,1, distance `111.19` km, règle PSG, colonnes du classement.

Risques : extraire la formule du composant pour la tester plus vite ne doit pas changer l'arrondi (`toFixed(2)` / `toFixed(3)`). Différencier visuellement le foot ne doit pas casser son tableau.

### Lot 8 — Contact, mentions, défauts fonctionnels

Objectif : formulaire accessible et correction des défauts caractérisés, après accord, parce qu'ils changent un comportement observable.

Fichiers prévus : `src/Pages/Contact.jsx`, `src/Pages/Mentions.jsx`, `src/components/infocontact.jsx`, éventuellement `backend/controllers/mailController.js` pour l'échappement HTML des e-mails.

Correctifs candidats, chacun avec mise à jour du test de caractérisation :

- prop `ville` dans les mentions ;
- ne plus afficher le succès si `response.ok` est faux ;
- sortir le classement de l'état « Chargement en cours... » en cas d'erreur ;
- associer un `label` à chaque champ.

Risques : ce lot change des comportements que le lot 1 fige volontairement. Il ne part pas sans un oui explicite.

### Lot 9 — Vérification finale

Objectif : responsive, accessibilité, performance raisonnable, parcours complet. Règle 7.

Fichiers : ceux encore en écart après les lots précédents (`public/index.html`, manifeste, sitemap, README si les commandes ont encore bougé).

Tests : suite complète, build, captures aux trois largeurs sur l'accueil, les services, le portfolio, un outil et le contact. Contrôle clavier du menu, du formulaire et d'une galerie.

Risques : retirer `build/` et `backend/node_modules` du suivi Git est sain mais bruyant. Ce sera un commit isolé, pas un mélange avec la maquette.

## 3. Filet du lot 1

| Suite | Ce qu'elle fige |
| --- | --- |
| `pages.render.test.js` | Les 11 routes, le lien `/SAV`, une route inconnue, les liens de navigation |
| `contenus.test.js` | Identité, ville absente des mentions, compétences, services, portfolio, études de cas, pied de page |
| `outils.test.js` | TVA, distance, PSG, formulaire (téléphone, succès, HTTP 500, effacement à 2 s) |
| `responsive.test.js` | Viewport, classes Bootstrap de repli, `min-width: 300px` actuelle, largeurs 375 / 768 / 1440 documentées |

`npm run test:ci` lance Jest une fois. `npm run lint` couvre `src`. Le workflow `.github/workflows/ci.yml` enchaîne lint, tests et build sur les pull requests et sur `main`.

## Règle de commits

Un commit par sujet à partir du lot 3. Types Conventional Commits (`fix:`, `test:`, `docs:`, `refactor:`). Pas de réécriture d'historique.

## 4. Hors de cette exécution

Le lot 2 n'est pas commencé. Pas de fusion vers `main`, pas de push sur `main`, pas de `--force`.
