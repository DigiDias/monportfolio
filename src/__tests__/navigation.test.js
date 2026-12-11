import fs from "fs";
import path from "path";
import { screen, fireEvent, within } from "@testing-library/react";
import { afficher } from "../test-utils/renderApp";

// Libellés et routes déjà présents au lot 1, dans l'ordre demandé.
const applications = [
  ["Tableaux de Bord Power BI Intégrés", "/powerbi"],
  ["Service aprés-vente", "/SAV"],
  ["Gestion de SCI", "/holding"],
  ["Calculateur de TVA", "/tva"],
  ["Calculateur de distances", "/adresses"],
];

const lireSource = (chemin) =>
  fs.readFileSync(path.join(process.cwd(), chemin), "utf8");

describe("menu « Applications métier » de la barre de navigation", () => {
  test("le bouton est replié par défaut et n'expose aucun lien", () => {
    afficher("/");
    const bouton = screen.getByRole("button", { name: "Applications métier" });
    expect(bouton).toHaveAttribute("aria-expanded", "false");
    expect(bouton).toHaveAttribute("aria-controls");
    const navigation = screen.getByRole("navigation");
    applications.forEach(([libelle]) => {
      expect(
        within(navigation).queryByRole("link", { name: libelle })
      ).not.toBeInTheDocument();
    });
  });

  test("l'ouverture affiche les cinq liens existants vers les bonnes routes", () => {
    afficher("/");
    const bouton = screen.getByRole("button", { name: "Applications métier" });
    fireEvent.click(bouton);
    expect(bouton).toHaveAttribute("aria-expanded", "true");
    const navigation = screen.getByRole("navigation");
    applications.forEach(([libelle, href]) => {
      expect(
        within(navigation).getByRole("link", { name: libelle })
      ).toHaveAttribute("href", href);
    });
  });

  test("Échap referme le menu et rend le focus au bouton", () => {
    afficher("/");
    const bouton = screen.getByRole("button", { name: "Applications métier" });
    fireEvent.click(bouton);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(bouton).toHaveAttribute("aria-expanded", "false");
    expect(bouton).toHaveFocus();
  });

  test("suivre un lien referme le menu", () => {
    afficher("/");
    fireEvent.click(screen.getByRole("button", { name: "Applications métier" }));
    const navigation = screen.getByRole("navigation");
    fireEvent.click(
      within(navigation).getByRole("link", { name: "Calculateur de TVA" })
    );
    expect(
      screen.getByRole("button", { name: "Applications métier" })
    ).toHaveAttribute("aria-expanded", "false");
  });

  test("les liens principaux d'origine restent présents dans la barre", () => {
    afficher("/");
    const navigation = screen.getByRole("navigation");
    ["Home", "Services", "Portfolio", "Contact", "Mentions Légales"].forEach(
      (nom) => {
        expect(
          within(navigation).getByRole("link", { name: nom })
        ).toBeInTheDocument();
      }
    );
  });
});

describe("groupe « Applications métier » du pied de page", () => {
  test("le groupe contient les cinq liens et précède championnat, CV et maquette", () => {
    afficher("/");
    const pied = screen.getByRole("contentinfo");
    const groupe = within(pied).getByRole("group", {
      name: "Applications métier",
    });
    applications.forEach(([libelle, href]) => {
      expect(within(groupe).getByRole("link", { name: libelle })).toHaveAttribute(
        "href",
        href
      );
    });
    ["Championnat de Football", "Curriculum Vitae", "Maquette d'un site Web"].forEach(
      (nom) => {
        const lien = within(pied).getByRole("link", { name: nom });
        // DOCUMENT_POSITION_FOLLOWING : le lien vient après le groupe.
        expect(
          groupe.compareDocumentPosition(lien) & Node.DOCUMENT_POSITION_FOLLOWING
        ).toBeTruthy();
      }
    );
  });
});

describe("bouton principal et thème", () => {
  test("les boutons d'action de l'accueil ne sont plus rouges", () => {
    afficher("/");
    const ouvrir = screen.getByRole("button", { name: "En savoir plus" });
    expect(ouvrir).toHaveClass("btn-primary");
    expect(ouvrir).not.toHaveClass("btn-danger");
    fireEvent.click(ouvrir);
    const fermer = screen.getByRole("button", { name: "Fermer" });
    expect(fermer).toHaveClass("btn-primary");
    expect(fermer).not.toHaveClass("btn-danger");
  });

  test("aucun bouton d'action des pages ne porte btn-danger", () => {
    ["/", "/contact", "/foot", "/adresses", "/portfolio"].forEach((chemin) => {
      const rendu = afficher(chemin);
      const rouges = [
        ...screen.queryAllByRole("button"),
        ...screen.queryAllByRole("link"),
      ].filter((element) => element.classList.contains("btn-danger"));
      expect(rouges).toHaveLength(0);
      rendu.unmount();
    });
  });

  test("le thème pose la palette avant l'import de Bootstrap", () => {
    const theme = lireSource("src/styles/theme.scss");
    const positionImport = theme.indexOf('@import "bootstrap/scss/bootstrap"');
    expect(positionImport).toBeGreaterThan(-1);
    [
      "$body-bg: #f4f7fb",
      "$body-color: #0b1f33",
      "$primary: #1f4e79",
      "$copper: #c47b3a",
    ].forEach((variable) => {
      const position = theme.indexOf(variable);
      expect(position).toBeGreaterThan(-1);
      expect(position).toBeLessThan(positionImport);
    });
  });

  test("Bootstrap vient du thème Sass, chargé avant les feuilles du site", () => {
    expect(lireSource("src/bootstrap.js")).not.toContain("bootstrap.min.css");
    expect(lireSource("src/bootstrap.js")).toContain("./styles/theme.scss");
    const app = lireSource("src/App.jsx");
    expect(app.indexOf('import "./bootstrap"')).toBeLessThan(
      app.indexOf('import "./styles/navbar-footer.scss"')
    );
    expect(lireSource("src/styles/navbar-footer.scss")).not.toMatch(
      /^\$primary\s*:/m
    );
  });
});
