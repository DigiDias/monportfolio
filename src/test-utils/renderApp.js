import { render } from "@testing-library/react";
import App from "../App";

// Jest 27, livré avec react-scripts, ne résout pas le champ "exports"
// de React Router 7. Le mapping vers les builds CommonJS est dans package.json.

// BrowserRouter lit l'URL courante. jsdom n'a pas de navigation réelle :
// on pose le chemin avant de monter l'application.
export function afficher(chemin = "/") {
  window.history.pushState({}, "", chemin);
  return render(<App />);
}

export function normaliser(texte) {
  return (texte || "").replace(/\s+/g, " ").trim();
}

// Cible le nœud le plus profond qui contient le fragment, espaces ramenés
// à une seule espace, pour ignorer l'indentation JSX.
export function contientLeTexte(fragment) {
  const attendu = normaliser(fragment);
  return (_contenu, element) => {
    if (!element) {
      return false;
    }
    const texte = normaliser(element.textContent);
    if (!texte.includes(attendu)) {
      return false;
    }
    return !Array.from(element.children).some((enfant) =>
      normaliser(enfant.textContent).includes(attendu)
    );
  };
}
