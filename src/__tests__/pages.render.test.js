import { screen } from "@testing-library/react";
import { afficher } from "../test-utils/renderApp";

const pages = [
  { chemin: "/", nom: "accueil", titre: /Bonjour, je suis Sammy Gouljiar/ },
  { chemin: "/services", nom: "services", titre: "Mon offre de services" },
  { chemin: "/portfolio", nom: "portfolio", titre: "Portfolio" },
  { chemin: "/contact", nom: "contact", titre: "Contact" },
  { chemin: "/mentions", nom: "mentions", titre: "Mentions légales" },
  { chemin: "/sav", nom: "SAV", titre: "Application SAV" },
  {
    chemin: "/powerbi",
    nom: "Power BI",
    titre: "Application Tableau de Bord Power BI",
  },
  {
    chemin: "/holding",
    nom: "SCI",
    titre: "Application de Gestion des Loyers de SCI",
  },
  {
    chemin: "/foot",
    nom: "classement",
    titre: /Classement de la ligue 1 au /,
  },
  { chemin: "/tva", nom: "TVA", titre: "Commerce : Calcul d'un coeficient" },
  { chemin: "/adresses", nom: "distances", titre: "Calculateur de distance" },
];

describe("rendu des pages", () => {
  test.each(pages)("la route $chemin affiche $nom", ({ chemin, titre }) => {
    afficher(chemin);
    const titres = screen.getAllByRole("heading", { name: titre });
    // La page distances répète le même titre en h1 et en h3.
    expect(titres).toHaveLength(chemin === "/adresses" ? 2 : 1);
  });

  test("le href historique /SAV atteint la même page que /sav", () => {
    afficher("/SAV");
    expect(
      screen.getByRole("heading", { name: "Application SAV" })
    ).toBeInTheDocument();
  });

  test("une route inconnue laisse la navigation et masque l'accueil", () => {
    afficher("/introuvable");
    expect(
      screen.queryByRole("heading", {
        name: /Bonjour, je suis Sammy Gouljiar/,
      })
    ).not.toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Home" }).length).toBeGreaterThan(0);
  });

  test("la navigation principale pointe vers les cinq pages publiques", () => {
    afficher("/");
    const attendus = [
      ["Home", "/"],
      ["Services", "/services"],
      ["Portfolio", "/portfolio"],
      ["Contact", "/contact"],
      ["Mentions Légales", "/mentions"],
    ];

    attendus.forEach(([nom, href]) => {
      const liens = screen.getAllByRole("link", { name: nom });
      expect(liens.some((lien) => lien.getAttribute("href") === href)).toBe(
        true
      );
    });
  });
});
