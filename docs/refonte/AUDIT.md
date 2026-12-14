# Audit du site personnel — Sammy Gouljiar

Audit de l'état de `main` au commit `25bf89e` (`feature calculateur de distances`), avant toute refonte visuelle. Il sert de référence pour la règle 6 : les contenus et les stats listés ici doivent rester, et le site doit continuer à fonctionner.

## 1. Méthode

Lecture de l'ensemble des sources (`src/`, `public/`, `backend/`), de `package.json`, du README, de la configuration Git, et d'un passage ESLint. Le rendu React 19 a été vérifié pour l'attribut `class` (il est bien écrit dans le DOM, avec un avertissement). Aucune modification visuelle n'accompagne cet audit.

## 2. Stack

| Couche | Technologie | Version constatée |
| --- | --- | --- |
| UI | React, React DOM | 19.0.0 |
| Routage | react-router-dom | 7.3.0 |
| Styles | Bootstrap, Bootstrap Icons, Sass | 5.3.3, 1.11.3, 1.85.1 |
| Outillage front | Create React App (`react-scripts`) | 5.0.1 |
| Tests déjà installés | Jest (via react-scripts), Testing Library | voir `package.json` |
| Mesure | web-vitals | 2.1.4 |
| API | Express, CORS, Helmet, dotenv, node-mailjet | Express 5 déclaré à la racine ; Mailjet, CORS et Helmet dans `backend/package.json` |
| Proxy dev | `http://localhost:5000` | champ `proxy` de `package.json` |

Le front est une SPA. Le backend Express (`backend/app.js`, port `process.env.PORT` ou 5000) expose trois API consommées par le navigateur :

- `POST /api/mail/send` — envoi Mailjet du formulaire de contact
- `GET /api/foot/getFoot` — classement (URL externe `URL_CLASSEMENT`)
- `POST /api/adresses` — autocomplétion (URL externe `API_ADRESSES`)

`backend/package.json` ne déclare ni `express`, ni `dotenv`, ni `nodemon`, alors que `app.js` les importe. Ces modules sont résolus depuis `node_modules` à la racine, où `express` et `dotenv` sont des dépendances du front. `npm run dev` du backend appelle `nodemon`, qui n'est pas déclaré.

Il n'y a pas de workflow CI. Le seul test (`src/App.test.js`) cherche le texte « learn react » et ne peut pas passer. Jest 27, celui de Create React App, ne résout pas non plus le champ `exports` de React Router 7 : les tests ont besoin d'un `moduleNameMapper` vers les builds CommonJS.

Node utilisé pour cet audit : 22.24.0.

## 3. Structure

```
src/
  index.js, index.css, App.jsx, App.css, reportWebVitals.js, setupTests.js, logo.svg
  assets/home.css
  styles/navbar-footer.scss
  components/   Navbar.js, Footer.jsx, ScollTopTop.jsx, dedale.js, infocontact.jsx
  Pages/        Home, Services, Portfolio, Contact, Mentions, SAV, PowerBI, Holding, Foot, Tva, adresses
public/         index.html, manifest.json, robots.txt, sitemap.xml, img/, videos/
backend/        app.js, routes/, controllers/, services/
build/          build de production versionné
```

`App.jsx` porte l'identité (objet `userData`), le routeur, la barre de navigation, le pied de page et le retour en haut de page.

Routes déclarées :

| Chemin | Page | Rôle |
| --- | --- | --- |
| `/` | Home | Accueil, présentation, compétences, profil GitHub |
| `/services` | Services | Trois offres |
| `/portfolio` | Portfolio | Six réalisations |
| `/contact` | Contact | Formulaire et coordonnées |
| `/mentions` | Mentions | Éditeur, hébergeur, crédits |
| `/sav` | SAV | Étude de cas SAV |
| `/powerbi` | PowerBI | Étude de cas tableaux de bord |
| `/holding` | Holding | Étude de cas gestion de SCI |
| `/foot` | Foot | Classement Ligue 1 |
| `/tva` | Tva | Coefficient de marge et TVA |
| `/adresses` | adresses | Distance entre deux adresses |

La navigation principale ne montre que Accueil, Services, Portfolio, Contact et Mentions légales. Les outils et les études de cas ne sont atteints que par le portfolio ou le pied de page.

React Router 7 compare les chemins sans tenir compte de la casse (`caseSensitive` vaut `false` par défaut). Le lien `/SAV` atteint donc la route `/sav`. La casse reste incohérente dans le code (`/SAV` dans le portfolio et le pied de page, `/sav` dans le routeur).

## 4. Inventaire des contenus et des stats à préserver

### 4.1 Identité

| Champ | Valeur |
| --- | --- |
| Nom | Gouljiar |
| Prénom | Sammy |
| Adresse | 200 rue Emmanuel Burel Trois Mares |
| Code postal | 97430 |
| Ville | le Tampon |
| Pays | Réunion |
| Téléphone | 06 92 82 39 99 |
| E-mail | sammy.gouljiar@digidias.re |
| Site / CV | https://sammygouljiar.digidias.re |
| GitHub (lien) | https://github.com/DigiDias |
| GitHub (API profil) | https://api.github.com/users/digidias |
| LinkedIn | https://www.linkedin.com/in/sammy-gouljiar-a9057b2b7 |
| Carte | iframe Google Maps centrée sur 200 Rue Emmanuel Burel, Le Tampon 97430 |

Titre du document et métadonnées : « Sammy Gouljiar – Développeur web ». Description : développeur web full-stack, sites React, applications, rapports Power BI.

Le pied de page affiche l'année courante : `© {année} Sammy Gouljiar - Tous droits réservés.`

Écart connu, à ne pas « corriger » sans test dédié : `Mentions.jsx` lit la prop `Ville` (V majuscule) alors que `App.jsx` passe `ville`. Dans l'accordéon « Editeur du site », la ville n'apparaît donc pas. Elle est correcte dans le pied de page, le formulaire de contact et `userData`.

### 4.2 Accueil

- Titre : « Bonjour, je suis Sammy Gouljiar »
- Sous-titre : « Développeur web full stack – React, Node.js, Power BI » (tiret demi-cadratin U+2013)
- Bouton « En savoir plus », puis panneau « Mon profil GitHub » et bouton « Fermer »
- Photo : `/img/Photo_SG_LK.jpg`
- Caricature du profil : `/img/Caricature_Sammy.jpg`
- Trois paragraphes « À propos » (contrôleur de gestion reconverti, applications orientées données et Power BI, outils fiables). Les apostrophes typographiques (U+2019) font partie du texte.
- Libellés GitHub affichés tels quels, valeurs issues de l'API (non figées, car elles vivent) : nom, bio, « Repositories », « Followers », « Following », lien « Voir mon CV » vers le site.

### 4.3 Compétences (stats)

| Compétence | Valeur affichée | `aria-valuenow` | Classe de barre (écrite `class`) |
| --- | --- | --- | --- |
| HTML5 | 90% | 90 | `progress-bar bg-danger` |
| CSS3 | 80% | 80 | `progress-bar bg-info` |
| JAVASCRIPT | 70% | 70 | `progress-bar bg-warning` |
| PHP | 60% | 60 | `progress-bar bg-success` |
| POWER BI | 60% | 60 | `progress-bar bg-warning` |
| REACT | 50% | 50 | `progress-bar` |
| EXPRESS | 50% | 50 | `progress-bar bg-secondary` |

Les `aria-label` actuels sont ceux des exemples Bootstrap (« Danger example », « Info example », « Warning example », « Success example », « Example with label »), pas le nom de la compétence.

### 4.4 Services

Titre « Mon offre de services ». Chapô : « Voici les prestations sur lequelles je peux intervenir ».

| Titre | Texte actuel (orthographe comprise) |
| --- | --- |
| UX Design | « l'UX Design est une discipline qui consite à concevoir des produits (sitesweb, applications mobiles, logiciels, objects connéctés, etc) en plaçant l'utilisateur » |
| Dévéloppement web | « Le développement de sites web consites à créer des sites internet en utilisant des langages de programmation (HTML, CSS, JavaScript, PHP, etc.) et des frameworks (Boorstrap, react, Angular, ect). » |
| Référencement | « Le référencement naturel (SEO) est une technique qui consite à optimiser un site web pour le faire remonter dans les résultats des moteurs de recherche (Google, Bing, Yahoo, ect.). L'objectif est d'attirer un maximum de visiteurs qualifiés sur le site. » |

Ces formulations, y compris les fautes et la phrase UX inachevée, sont le contenu publié. Toute correction d'orthographe est un changement de contenu et doit être validée à part.

### 4.5 Portfolio — six réalisations

| Titre | Description | Lien | Pied de carte |
| --- | --- | --- | --- |
| Championnat de Foot | Site de gestion d'un championnat interne de foot | https://ravatefoot.onrender.com/ | Site réalisé avec PHP MYSQL et BOOTSTRAPP |
| Service après vente | Site de SAV | `/SAV` | Site réalisé avec REACT, EXPRESS, API JIRA, BOOTSTRAPP, JAVASCRIPT et POWER BI |
| Curriculum vitae | Digitalisation de mon CV | `{site}` | Site HTML CSS et BOOTSTRAPP |
| Tableaux de Bord Power BI Intégrés | Mise en place de tableaux de bord Power BI intégrés dans une application web | `/powerbi` | POWER BI, HTML, JAVASCRIPT, BOOTSRAPP, EXPRESS |
| Gestion de SCI | Création d'une appli de gestion des loyers | `/holding` | EXPRESS, REACT, API INSEE, BOOTSTRAPP, JAVASCRIPT |
| Maquette d'un site Web | Création du prototype d'un site réalisé dans le cadre d'un devoir du CFE | maquette Figma `Devoir-4-Figma` (node `48-12`) | Réalisé avec FIGMA |

Images : `foot.jpg`, `sav.jpg`, `avatar_Sammy.jpg`, `PowerBi.jpg`, `Loyer.jpg`, `screens.jpg`.

Le pied de page reprend les mêmes réalisations avec des libellés parfois différents, à préserver eux aussi :

- « Lien utiles » (sans « s »)
- « Mes dernieres réalisations » (sans accent)
- « Championnat de Football » (et non « Championnat de Foot »)
- « Service aprés-vente »
- « API vers le classement de la ligue 1 » → `/foot`
- « Calculateur de TVA » → `/tva`
- « Calculateur de distances » → `/adresses`

### 4.6 Études de cas

Chaque galerie construit 50 URL (`/img/SAV/{n}.jpg`, `/img/PowerBI/{n}.jpg`, `/img/Holding/{n}.jpg`, n de 1 à 50) et masque l'image si elle est absente. Fichiers réellement présents : SAV 1 à 7, Power BI 1 à 3, Holding 1 à 8.

L'attribut `alt` des trois galeries est `SAV-{index}` (index à partir de 0), y compris sur les pages Power BI et Holding.

Textes à préserver intégralement (apostrophes U+2019, « œuvre ») :

- SAV — titre « Application SAV ». Application full-stack de suivi d'interventions. Backend Node.js et Express, JWT, routes / contrôleurs / services / middlewares. API Jira. Frontend React. Bonnes pratiques full-stack.
- Power BI — titre « Application Tableau de Bord Power BI ». Centralisation des rapports du groupe. Node.js, Express, JWT. Double authentification Google Authenticator (TOTP).
- Holding — titre « Application de Gestion des Loyers de SCI ». Bâtiments, locaux, locataires, gérants. Révision des loyers via l'API INSEE et l'IRL. Signature électronique, PDF, e-mails. Node.js / Express, JWT, React. Phrase de clôture : « Projet en cours non encore déployé. »

### 4.7 Calculateur de coefficient et de TVA

Textes :

- Titre : « Commerce : Calcul d'un coeficient » (un seul « f »)
- « Quel coefficient multiplicateur appliquer pour obtenir un taux de marge donné ? »
- Définition du coefficient : appliqué à un prix d'achat, il donne le prix de vente TTC.
- Définition du taux de marge : marge divisée par le prix de vente HT.

Taux proposés, à conserver : 20 %, 8,5 %, 5,5 %, 2,1 %. Le taux 8,5 % est celui en vigueur à La Réunion pour le taux normal réduit local : c'est une stat métier.

Formules actuelles :

- `TTC = HT × (1 + taux / 100)`
- `coefficient = (1 + taux / 100) / (1 − taux de marge / 100)`
- Vérification par défaut sur une base d'achat de 100 lorsque le montant HT n'est pas saisi : TTC = `100 × coefficient`, HT = ce TTC hors taxe, marge = HT − 100.

Exemple de contrôle : marge 20 % et TVA 20 % → coefficient `1.500` ; HT saisi `100` → TTC `120.00€`.

### 4.8 Calculateur de distance

- Titres (les deux) : « Calculateur de distance »
- Chapô : recherche de deux adresses par autocomplétion et distance entre les points.
- Pastilles : « Géolocalisation », « Autocomplétion », « Calcul GPS »
- Saisie minimale : 3 caractères. Délai : 500 ms.
- Formule : haversine, rayon terrestre `R = 6371` km, coordonnées `[longitude, latitude]`.
- Message si une adresse n'est pas choisie dans la liste : « Veuillez sélectionner les deux adresses »
- Affichage : distance au centième, suffixe « km ». Contrôle : 1° de latitude à la longitude 0 donne `111.19` km.

### 4.9 Classement de football

- Titre : « Classement de la ligue 1 au {date du jour locale} »
- Lien « Voir les résultats » : https://www.maxifoot.fr/resultat-ligue-1-france.htm
- Iframe : https://www.maxifoot.fr/
- Colonnes : Rank, Équipe, Points, Journée, Diff
- Règle d'affichage : l'équipe « Paris Saint-Germain » est montrée « PSG » ; les autres noms restent inchangés.
- Champs lus dans la réponse : `team`, `points`, `journee`, `difference`, `rank`, `color`, `logo`, `lien`.
- Tant que l'appel n'a pas réussi, le texte « Chargement en cours... » reste affiché (y compris après une erreur réseau : `setloading(false)` n'est appelé que dans le chemin de succès).

### 4.10 Contact

- Titre « Contact »
- Chapô : « Pour me contacter en vue d'un entretien ou d'une future collaboration, merci de remplir le formulaire de contact »
- Champs : nom, prénom, e-mail, téléphone (10 chiffres, `maxLength` 10), sujet, message. Bouton « Envoyer ».
- Succès : « Message envoyé avec succès ! », effacé au bout de 2 000 ms.
- Téléphone invalide : « Le numéro de téléphone doit comporter 10 chiffres. »
- Échec réseau : « Erreur lors de l'envoi du message. »
- Le prénom et le nom envoyés sont capitalisés (initiale en capitale, reste en minuscules). Le téléphone est réduit à ses chiffres.
- Point de comportement actuel : si la réponse HTTP n'est pas OK mais que le corps est du JSON, l'interface affiche quand même le succès. `response.ok` n'est pas lu.

### 4.11 Mentions légales

- Éditeur : prénom et nom, puis le composant de coordonnées.
- Hébergeur : OVH, « 2, rue Kellermann, 59100 Roubaix », https://www.ovhcloud.com/fr/
- Crédits : « Ce site a été réalisé par {prénom} {nom}, étudiant au Centre Européen de la formation » (https://www.centre-europeen-formation.fr/). « Les images utilisées sur ce site sont libres de droits ».

### 4.12 Médias référencés et médias orphelins

Utilisés par l'interface : `Photo_SG_LK.jpg`, `Caricature_Sammy.jpg`, `foot.jpg`, `sav.jpg`, `avatar_Sammy.jpg`, `PowerBi.jpg`, `Loyer.jpg`, `screens.jpg`, les séries `SAV/`, `PowerBI/`, `Holding/`, `hero-bg.jpg` (fond d'accueil, résolu par le bundler malgré le chemin `/public/img/hero-bg.jpg`), `favicon.ico`, `logo192.png` et `logo512.png` (manifeste).

Présents mais non référencés par `src/` ni par `public/index.html` : `banner.jpg`, `coder.jpg`, `espace-bien-etre.jpg`, `fresh-food.jpg`, `john-doe-about.jpg`, `phots_JohnDoe.png`, `restaurant-japonais.jpg`, `seo.jpg`, le dossier `public/img/favicon_io (1)/`, `public/icons8-favicon-32.png`, `public/img/favicon.ico`, `src/logo.svg` (logo Create React App), `public/videos/IA_Digidias.mp4` (uniquement dans un bloc JSX commenté).

Le manifeste s'appelle encore « Create React App Sample ». Le sitemap ne couvre que `/`, `/services`, `/portfolio`, `/contact`, `/mentions`, sur le domaine `https://digidias.re/`.

## 5. Doublons

- Feuille Bootstrap importée dans `App.jsx`, puis à nouveau dans `Portfolio.jsx`, `SAV.jsx`, `PowerBI.jsx`, `dedale.js` et `infocontact.jsx`. `App.css` est importé par presque chaque page. L'ordre des imports change la cascade : retirer les imports tardifs de Bootstrap peut modifier le rendu. Ce n'est pas un nettoyage du lot 1.
- `navbar-footer.scss` est importé par `App.jsx` et par `Navbar.js`.
- Trois galeries quasi identiques (`SAV.jsx`, `PowerBI.jsx`, `Holding.jsx`) : état d'image zoomée, boucle de 50 images, modale au clic. `Holding.jsx` enveloppe en plus le texte dans un second `container` aux mêmes classes.
- Coordonnées affichées à la fois par `Footer.jsx` et par `infocontact.jsx`.
- Les réalisations sont décrites deux fois (cartes du portfolio et liens du pied de page), avec des libellés non identiques. Les deux versions font partie du contenu.
- `userData` est le seul objet d'identité, mais les pages répètent les libellés et les URL en dur.

## 6. Code mort et bruit

- `App.jsx` importe `Dedale` sans l'utiliser (l'accueil a son propre import).
- `Tva.jsx` importe `{ type }` depuis `@testing-library/user-event/dist/type` sans l'utiliser. Une bibliothèque de test se retrouve ainsi dans le code de production.
- `console.log` de débogage dans `Contact.jsx` (données du formulaire, dont e-mail et téléphone), `Foot.jsx` (couleur de chaque ligne, à chaque rendu) et `dedale.js`.
- Bloc vidéo commenté dans `Home.jsx`.
- `getMatches` dans `backend/services/getFootService.js` est exporté et n'est appelé par aucune route. La route foot n'expose que `gestFoot`.
- `src/logo.svg` n'est importé nulle part.
- `build/` (60 fichiers) et `backend/node_modules/` (439 fichiers) sont versionnés, alors que `.gitignore` ignore `node_modules/`. Le commentaire `#git /build` laisse le dossier `build` suivi.
- Le README décrit encore `npx-create-app` et une installation manuelle de Bootstrap. Il ne correspond pas aux commandes réelles.

## 7. Accessibilité

- `html lang="fr"` et la balise viewport sont présents.
- Beaucoup d'éléments utilisent `class` au lieu de `className`. React 19 écrit quand même la classe dans le DOM et émet « Invalid DOM property `class` ». Les barres, les icônes et les cartes intérieures s'affichent, mais la console est bruitée.
- Les iframes (carte, Maxifoot) n'ont pas de `title`.
- Plusieurs `alt` commencent par « image » ou « photo » (`jsx-a11y/img-redundant-alt`). Les galeries répètent `SAV-{n}` quel que soit le sujet. L'image des loyers a pour `alt` « image coder ».
- Le formulaire de contact n'a que des `placeholder`, pas de `label`. Les deux `label` du calculateur de TVA pointent vers le même `id` (`Txmarge`). La liste de taux a pour nom accessible « Default select example ».
- L'accordéon des mentions est géré à la main, sans `aria-expanded` ni `aria-controls`.
- La modale photo n'a pas de rôle `dialog`, pas de piège de focus, pas de fermeture au clavier.
- Des liens `target="_blank"` n'ont pas `rel="noreferrer"` (portfolio, lien CV du profil GitHub).
- Le bouton de menu a pour libellé « Toggle navigation ».
- Au rendu des mentions, React signale qu'une balise `address` ne peut pas descendre d'un `p`.
- Les liens `tel:` et `mailto:` passent par `Link` de React Router. En version 7 ils restent des URL externes exploitables ; un `<a href>` serait plus direct.
- Contrastes fragiles : texte rouge sur fond clair, blanc sur dégradé vert du classement, pastilles et titres du calculateur en `green` / `greenyellow`.
- `noscript` est en anglais.

## 8. Performance

- Pas de découpage par route : tout le site est dans le bundle principal. Bootstrap JS est importé en entier.
- La feuille Bootstrap est concaténée plusieurs fois.
- Police Google Nunito Sans chargée par `@import` dans `App.css`, en plus de la pile système de `index.css` (les deux s'appliquent, Nunito gagne sur `body` si l'import aboutit).
- Chaque étude de cas demande 50 images et en masque la majorité (erreurs réseau inutiles).
- `console.log` dans le `map` du classement s'exécute à chaque rendu.
- `reportWebVitals()` est appelé sans callback : aucun envoi.
- Le hero dépend d'une image de fond pleine largeur. Le chemin source `/public/img/...` n'est pas l'URL publique (`/img/...`) ; le bundler le réécrit vers `static/media/hero-bg.*.jpg`. Il ne faut pas « corriger » ce chemin sans revérifier le build.
- CSS invalide ignoré par le navigateur : `grey(0, 0, 0, 0.2)`, `font-size: 1, 2rem` (virgule).
- `li { width: 15rem }` est global.

## 9. Responsive

Le site possède déjà des briques Bootstrap utiles : `navbar-expand-lg`, bouton hamburger, `col-12`, `flex-wrap`, `flex-column flex-md-row` (TVA et classement), pastilles qui passent à la ligne.

Limites constatées dans le CSS, avant mesure navigateur :

- `.cont-A-1` et `.cont-A-2` ont `min-width: 300px` et `width: 45%`. Sur un mobile d'environ 375 px, deux colonnes ne tiennent pas : la section accueil / contact déborde horizontalement. Le correctif changera le rendu, il n'est pas dans le lot 1.
- Les cartes services fixent `width: 18rem` en plus des classes de grille.
- Les iframes font `30rem` de haut dans `App.css`, et 600 px pour Maxifoot.
- Le tableau du classement n'est pas dans `.table-responsive`.
- La barre fixe n'est compensée que par un `paddingTop` magique (100 px sur la plupart des pages, 50 px sur les adresses, rien sur le classement). Le contenu du classement passe sous la barre.
- `adresses.jsx` et le formulaire restent des blocs longs sans gouttière dédiée au petit écran, en dehors des utilitaires `flex-wrap`.

Jsdom ne calcule pas la mise en page. Les largeurs 375, 768 et 1440 px sont donc contrôlées par des classes et par des captures navigateur (règle 8), pas par une assertion de pixels dans Jest.

## 10. Écarts avec le positionnement

Le positionnement visé est celui d'un développeur web spécialisé dans les applications métier, la data et Power BI, qui s'appuie sur des agents IA pour l'aide au développement, avec un passé de contrôleur de gestion. Une partie de ce positionnement est déjà écrite. Elle n'est pas celle que la page donne à voir en premier.

### Hiérarchie des sections

L'ordre réel de lecture est : nom, sous-titre technique, bouton « En savoir plus » (profil GitHub), puis deux colonnes « À propos » et barres de compétences, puis, sur d'autres URL, des offres génériques (UX, développement, SEO), puis six cartes de réalisations au même poids, puis des études de cas atteintes seulement par un lien. Les outils qui prouvent le métier (coefficient et TVA, distances, classement) ne sont pas dans la navigation : ils sont en bas du pied de page, après le football et la maquette Figma.

Pour le positionnement, l'ordre utile serait : promesse métier, preuves (Power BI, SAV, SCI), compétence data, outils de gestion, puis le reste (services génériques, GitHub, football, maquette). Le lot 1 ne change pas cet ordre.

### Accroche

Le sous-titre « Développeur web full stack – React, Node.js, Power BI » cite la stack avant le métier. Le paragraphe qui dit vraiment le positionnement (contrôleur de gestion, outils métiers, Power BI pour la décision) est sous la photo, en colonnes étroites, après le bouton rouge. Ce bouton n'ouvre pas une réalisation : il ouvre le composant `dedale`, un profil GitHub (dépôts, followers, following) et un lien vers le CV. Rien, dans les cinq premières secondes, ne montre une application métier.

### Mise en avant des projets métier, data et Power BI

Les trois preuves les plus alignées existent déjà :

- tableaux de bord Power BI intégrés (page `/powerbi`, double authentification, rapports du groupe) ;
- application SAV (Jira, React, Express, Power BI cité dans le pied de carte) ;
- gestion des loyers de SCI (IRL, API INSEE, quittances, « Projet en cours non encore déployé. »).

Elles sont présentées comme six vignettes parmi le championnat de foot, le CV et une maquette Figma. Les pages détail répètent le même gabarit de galerie (50 images, `alt` « SAV-n » même pour Power BI et la SCI). Le calculateur de TVA (taux 8,5 % compris) et le calculateur de distances, qui illustrent le réflexe métier, n'ont pas de place dans le récit : ce sont des pages outils isolées.

Les trois cartes de services parlent d'UX design, de développement web généraliste et de SEO. Elles ne nomment ni la donnée, ni Power BI, ni une application métier. Leurs textes restent à préserver ; ils ne doivent plus porter l'identité visuelle du site.

### Preuves

Les pourcentages (HTML5 90 % jusqu'à React et Express 50 %), les photos de réalisations et les paragraphes d'études de cas sont les preuves disponibles. Elles sont peu exploitables : barres sans libellé accessible utile, études de cas noyées sous des images manquantes, pas de lecture « problème / réponse / résultat » alors que les phrases sources contiennent déjà ces éléments (centraliser les rapports, suivre les interventions, réviser les loyers). Les compteurs GitHub (dépôts, followers) sont mis en avant à la place d'un indicateur métier.

### Agents IA

Aucun texte publié ne mentionne la mise en place d'agents IA dans l'aide au développement. Le fichier `public/videos/IA_Digidias.mp4` existe, mais il n'est branché que dans un commentaire JSX. La règle 4 demande cette mention. Ce n'est pas un contenu actuel : elle s'ajoute, elle ne remplace pas les trois paragraphes « À propos », et elle n'entre pas dans le lot 1.

Le nom de fichier `ScollTopTop.jsx` et le composant `dedale` rendent la structure difficile à relire. Les pages mélangent `.js` et `.jsx`, PascalCase et minuscules (`adresses.jsx`).

## 10 bis. Gravité des constats

| Gravité | Constats |
| --- | --- |
| Haute | Débordement mobile (`min-width: 300px`). Positionnement métier illisible au premier écran. Projets Power BI, SAV et SCI au même rang que le foot et la maquette. Ville absente des mentions (`Ville` / `ville`). Succès du formulaire affiché même si HTTP n'est pas OK. HTML des e-mails non échappé. |
| Moyenne | Outils métier seulement dans le pied de page. Galeries qui demandent 50 images. Barres et cartes avec `class` au lieu de `className`. Formulaire sans `label`. Modale et accordéon non utilisables au clavier. Classement bloqué sur « Chargement en cours... » en cas d'erreur. Imports CSS en double. `build/` et `backend/node_modules` versionnés. |
| Basse | Fautes et libellés à préserver tels quels (« coeficient », « Lien utiles »). Images orphelines et logo Create React App. Manifeste et sitemap incomplets. `alt` redondants. Nom de fichiers incohérents. Avertissement React `address` dans un `p` sur les mentions. |

## 11. Sécurité et configuration

Variables lues par le backend, sans valeur dans le dépôt : `PORT`, `MJ_APIKEY_PUBLIC`, `MJ_APIKEY_PRIVATE`, `SMTP_USER_MAIL`, `URL_CLASSEMENT`, `URL_MATCHS`, `API_ADRESSES`. `.gitignore` ignore `.env` et `backend/.env`. Il n'y avait pas de `.env.example`.

Le HTML des e-mails interpole `nom`, `prenom`, `email`, `telephone`, `sujet` et `message` sans échappement. Un message peut donc embarquer du HTML dans l'e-mail reçu. À traiter comme un durcissement, pas comme une refonte visuelle.

`cors()` est ouvert. Helmet pose une CSP minimale sur l'API seulement. Le `console.log` du formulaire écrivait des données personnelles dans la console du visiteur.

## 12. Écarts ESLint au moment de l'audit

Quinze avertissements, zéro erreur : import `Dedale` inutilisé, import `type` inutilisé, deux iframes sans titre, six `alt` redondants, quatre `target="_blank"` sans `rel`, dépendance manquante du `useEffect` de `dedale`. Avec `CI=true`, Create React App fait échouer le build sur ces avertissements. Le lot 1 les traite sans changer le rendu visuel, pour qu'un pipeline lint + build puisse être vert.

## 13. Ce que le lot 1 ne doit pas déplacer

Textes, pourcentages, taux de TVA, rayon 6371, délais 500 ms et 2 000 ms, URL, nombre de réalisations, boucle de 50 images, formules, règle PSG, et le défaut `Ville` / `ville`. Les imports CSS en double et la factorisation des galeries attendent une comparaison de captures, parce qu'ils peuvent changer la cascade ou le DOM.
