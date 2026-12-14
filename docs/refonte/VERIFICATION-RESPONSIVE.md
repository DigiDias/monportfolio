# Vérification responsive

Règle 8. Jest (jsdom) ne calcule pas les largeurs réelles. Il vérifie la balise viewport, les classes Bootstrap de repli et le fait que ce document cite les trois largeurs. Le contrôle visuel se fait dans Chrome, sans dépendance ajoutée au projet.

## Largeurs

| Support | Largeur | Hauteur de capture |
| --- | --- | --- |
| Mobile | 375 px | 1600 px |
| Tablette | 768 px | 1600 px |
| Ordinateur | 1440 px | 1600 px |

Le facteur d'échelle est forcé à 1 pour que le fichier fasse bien cette largeur.

## Protocole

1. `npm run build`
2. Servir `build/` avec une retombée vers `index.html` pour les routes de la SPA.
3. Chrome headless : `--force-device-scale-factor=1`, `--window-size` égal au couple ci-dessus, `--screenshot`.
4. Pages regardées : `/` (accueil), `/portfolio`, `/contact`. Ce sont les mises en page les plus sensibles (`min-width: 300px` sur l'accueil et le contact, grille de cartes sur le portfolio).

Les captures de cette exécution sont jointes à la pull request. Elles décrivent l'état avant refonte visuelle. Le lot 1 ne cherche pas à supprimer le débordement horizontal : il le rend visible pour les lots suivants.

## Résultat du lot 1

Build de production servi en local, Chrome headless, facteur d'échelle 1. Neuf captures, jointes à la pull request. Ce n'est pas la refonte : c'est l'état de référence.

| Fichier | Constat |
| --- | --- |
| `accueil-375.png` | Menu replié. Titre, sous-titre et bouton « En savoir plus » tiennent dans le hero. « À propos » commence dessous, en une colonne. |
| `accueil-768.png` | Le bouton hamburger est encore là : `navbar-expand-lg` ne déplie qu'à partir de 992 px. « À propos » et « Mes compétences » passent côte à côte. Les barres HTML5 90 %, CSS3 80 %, JavaScript 70 % sont lisibles. |
| `accueil-1440.png` | Menu déplié (Home, Services, Portfolio, Contact, Mentions légales). Le hero reste un grand visuel avec le bouton rouge. Les deux colonnes d'accueil sont larges. |
| `portfolio-375.png` | Les cartes s'empilent. La première preuve visible est le championnat de foot, puis le SAV, puis le CV. Power BI n'est pas dans le premier écran. |
| `portfolio-768.png` | Grille intermédiaire, cartes encore lisibles, mêmes textes. |
| `portfolio-1440.png` | Trois colonnes. Première ligne : foot, SAV, CV. Seconde ligne : Power BI, SCI, maquette. Le positionnement data n'est pas en tête. |
| `contact-375.png` | Formulaire puis coordonnées, empilés. Adresse, téléphone et e-mail tiennent dans la largeur. |
| `contact-768.png` | Même page, plus d'air latéral. Le formulaire ne passe pas encore en deux colonnes de façon nette. |
| `contact-1440.png` | La page reste une colonne centrée dans un grand écran : beaucoup de vide, peu de hiérarchie. |

Le débordement redouté avec `min-width: 300px` n'est pas flagrant sur ces cadrages, parce que les colonnes passent l'une sous l'autre à 375 px. La règle CSS reste en place et le test Jest la fige. Le menu à 768 px est le point responsive le plus net : la tablette est encore traitée comme un mobile.

Le dossier `build/` régénéré pour ces captures n'est pas commité. La version suivie sur `main` est restaurée.

## Comparaison après le lot 2

Nouvelles captures `lot2-*.png`, mêmes largeurs et même hauteur (1600 px), comparées pixel à pixel aux neuf captures du lot 1.

| Capture | Résultat |
| --- | --- |
| Accueil 375, contact 375 / 768 / 1440, portfolio 375 / 768 / 1440 | Identiques |
| Accueil 768 et 1440 | Même mise en page. Seul écart mesuré : une frange d'environ 15 × 9 px tout en bas du cadre (bord de la photo), moins de 90 pixels dont l'écart de couleur dépasse 5 niveaux. Aucun déplacement de texte, de menu ou de colonne. |

Les écarts d'un ou deux niveaux ailleurs sur l'accueil 1440 px restent sous le seuil visible d'une différence de mise en page. Le lot 2 ne change pas l'écran.

## Vérification du lot 3 (thème et navigation)

Build de production servi en local (base `852890d` et branche du lot 3), Chrome headless, facteur d'échelle 1, 11 routes aux trois largeurs (375, 768, 1440 px), plus le bouton « En savoir plus » ouvert et le menu « Applications métier » ouvert (burger déplié à 375 et 768 px, barre à 1440 px).

| Constat | Résultat |
| --- | --- |
| Hauteur des pages | +33 px partout : le sous-titre « Applications métier » ajoute une ligne au pied de page. |
| Palette | Fond `#F4F7FB`, texte `#0B1F33`, liens, barres et boutons en `#1F4E79`. |
| Bouton principal | Bleu métier à la place du rouge. |
| Menu « Applications métier » | À 375 et 768 px il s'affiche dans le menu replié, en pleine largeur ; à 1440 px il s'ouvre sous la barre. Pas de débordement horizontal. |
| Accessibilité (axe-core, WCAG 2.2 AA + bonnes pratiques) | Mêmes violations qu'avant sur les 33 vues (11 routes × 3 largeurs), aucune nouvelle, menu ouvert compris. |
| Icônes Bootstrap | Toujours grises (`rgb(128, 128, 128)`) à cause de `i { color: gray }`, comme avant. Ratio 3,3:1 sur le pied de page sombre. |
