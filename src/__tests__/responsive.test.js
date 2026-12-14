import fs from "fs";
import path from "path";
import { screen } from "@testing-library/react";
import { afficher } from "../test-utils/renderApp";

const largeurs = [375, 768, 1440];

describe("responsive", () => {
  test("le document autorise l'adaptation à la largeur de l'écran", () => {
    const html = fs.readFileSync(
      path.join(process.cwd(), "public/index.html"),
      "utf8"
    );
    expect(html).toMatch(/width=device-width,\s*initial-scale=1/);
  });

  test("le protocole documente les largeurs mobile, tablette et ordinateur", () => {
    const protocole = fs.readFileSync(
      path.join(process.cwd(), "docs/refonte/VERIFICATION-RESPONSIVE.md"),
      "utf8"
    );
    largeurs.forEach((largeur) => {
      expect(protocole).toContain(String(largeur));
    });
  });

  function elementAvecClasses(texteInclus, classesRequises) {
    return (_, element) => {
      const classes =
        typeof element.className === "string"
          ? element.className
          : element.getAttribute?.("class") || "";
      const presentes = classesRequises.every((classe) =>
        classes.split(/\s+/).includes(classe)
      );
      return presentes && (element.textContent || "").includes(texteInclus);
    };
  }

  test("la navigation, les offres et le portfolio déclarent un repli mobile", () => {
    afficher("/services");
    expect(screen.getByRole("navigation")).toHaveClass("navbar-expand-lg");
    expect(screen.getByRole("button", { name: "Toggle navigation" })).toBeInTheDocument();
    expect(
      screen.getByText(elementAvecClasses("UX Design", ["card", "col-12"]))
    ).toBeInTheDocument();

    afficher("/portfolio");
    expect(
      screen.getByText(elementAvecClasses("Championnat de Foot", ["col-12", "col-sm-6"]))
    ).toBeInTheDocument();
  });

  test("le contact, la TVA, le classement et les distances passent en colonne", () => {
    const contact = afficher("/contact");
    expect(
      screen.getByText(elementAvecClasses("Formulaire de contact", ["cont-A", "flex-wrap"]))
    ).toBeInTheDocument();
    contact.unmount();

    const tva = afficher("/tva");
    expect(
      screen.getAllByText(elementAvecClasses("Taux de Marge", ["flex-md-row"])).length
    ).toBeGreaterThan(0);
    tva.unmount();

    // « Rank » n'est pas dans le DOM tant que l'API n'a pas répondu.
    // Le conteneur flex-md-row, lui, entoure déjà « Voir les résultats ».
    const classement = afficher("/foot");
    expect(
      screen.getAllByText(elementAvecClasses("Voir les résultats", ["flex-md-row"])).length
    ).toBeGreaterThan(0);
    classement.unmount();

    afficher("/adresses");
    expect(
      screen.getAllByText(elementAvecClasses("Géolocalisation", ["flex-wrap"])).length
    ).toBeGreaterThan(0);
  });

  test("la grille des cartes est dans un container Bootstrap", () => {
    // La gouttière négative de .row déborde de 12 px si elle n'est pas
    // compensée par le padding d'un .container.
    for (const fichier of ["src/Pages/Services.jsx", "src/Pages/Portfolio.jsx"]) {
      const source = fs.readFileSync(path.join(process.cwd(), fichier), "utf8");
      expect(source).toMatch(
        /className="container">\s*<div className="Contener-Card row/
      );
    }
  });

  test("le socle actuel impose encore min-width 300px, cause de débordement sous 375 px", () => {
    const css = fs.readFileSync(path.join(process.cwd(), "src/App.css"), "utf8");
    expect(css).toMatch(/min-width:\s*300px/);
  });
});
