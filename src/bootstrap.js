// Seul point d'entrée Bootstrap du site.
// Le thème Sass (variables puis Bootstrap) remplace le CSS précompilé,
// pour que la palette de src/styles/theme.scss agisse réellement.
// Le bundle pose les comportements data-api (menu, accordéon).
// Collapse est la classe utilisée par la barre de navigation pour refermer le menu.
import "./styles/theme.scss";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";

export { Collapse } from "bootstrap";
