import path from "path";
import * as sass from "sass";
import { screen, fireEvent, within, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afficher } from "../test-utils/renderApp";

// Libellés et routes déjà présents au lot 1, dans l'ordre demandé.
const applications = [
  ["Tableaux de Bord Power BI Intégrés", "/powerbi"],
  ["Service aprés-vente", "/SAV"],
  ["Gestion de SCI", "/holding"],
  ["Calculateur de TVA", "/tva"],
  ["Calculateur de distances", "/adresses"],
];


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

  test("Échap depuis un lien du menu le referme, rend le focus au bouton et ne déclenche aucune erreur", async () => {
    // Le bundle Bootstrap est chargé par l'application : on surveille les
    // erreurs non interceptées, comme celle que Bootstrap levait ici.
    const erreurs = [];
    const noterErreur = (event) => erreurs.push(event.error || event.message);
    window.addEventListener("error", noterErreur);
    try {
      afficher("/");
      const bouton = screen.getByRole("button", { name: "Applications métier" });
      await userEvent.click(bouton);
      const lien = within(screen.getByRole("navigation")).getByRole("link", {
        name: "Gestion de SCI",
      });
      lien.focus();
      expect(lien).toHaveFocus();
      await userEvent.keyboard("{Escape}");
      expect(bouton).toHaveAttribute("aria-expanded", "false");
      expect(bouton).toHaveFocus();
      expect(erreurs).toEqual([]);
    } finally {
      window.removeEventListener("error", noterErreur);
    }
  });

  test.each(["Escape", "Esc"])(
    "la touche %s depuis un lien referme le menu et rend le focus au bouton, sans erreur",
    async (touche) => {
      // « Esc » est l'ancienne valeur de event.key pour la touche Échap.
      const erreurs = [];
      const noterErreur = (event) => erreurs.push(event.error || event.message);
      window.addEventListener("error", noterErreur);
      try {
        afficher("/");
        const bouton = screen.getByRole("button", {
          name: "Applications métier",
        });
        await userEvent.click(bouton);
        const lien = within(screen.getByRole("navigation")).getByRole("link", {
          name: "Gestion de SCI",
        });
        lien.focus();
        fireEvent.keyDown(lien, { key: touche });
        expect(bouton).toHaveAttribute("aria-expanded", "false");
        expect(bouton).toHaveFocus();
        expect(erreurs).toEqual([]);
      } finally {
        window.removeEventListener("error", noterErreur);
      }
    }
  );

  test("les flèches dans le menu ne déclenchent pas le menu Bootstrap", async () => {
    const erreurs = [];
    const noterErreur = (event) => erreurs.push(event.error || event.message);
    window.addEventListener("error", noterErreur);
    try {
      afficher("/");
      const bouton = screen.getByRole("button", { name: "Applications métier" });
      await userEvent.click(bouton);
      within(screen.getByRole("navigation"))
        .getByRole("link", { name: "Calculateur de TVA" })
        .focus();
      await userEvent.keyboard("{ArrowDown}{ArrowUp}");
      expect(bouton).toHaveAttribute("aria-expanded", "true");
      expect(erreurs).toEqual([]);
    } finally {
      window.removeEventListener("error", noterErreur);
    }
  });

  test("une autre touche que Échap laisse le menu ouvert", async () => {
    afficher("/");
    const bouton = screen.getByRole("button", { name: "Applications métier" });
    await userEvent.click(bouton);
    await userEvent.keyboard("a");
    expect(bouton).toHaveAttribute("aria-expanded", "true");
  });

  test("Tab depuis le dernier lien sort du menu, le referme et passe au lien suivant", async () => {
    afficher("/");
    const bouton = screen.getByRole("button", { name: "Applications métier" });
    await userEvent.click(bouton);
    const navigation = screen.getByRole("navigation");
    within(navigation)
      .getByRole("link", { name: "Calculateur de distances" })
      .focus();
    await userEvent.tab();
    expect(bouton).toHaveAttribute("aria-expanded", "false");
    expect(within(navigation).getByRole("link", { name: "Contact" })).toHaveFocus();
  });

  test("Tab depuis le bouton vers un lien du menu le laisse ouvert", async () => {
    afficher("/");
    const bouton = screen.getByRole("button", { name: "Applications métier" });
    bouton.focus();
    await userEvent.keyboard("{Enter}");
    expect(bouton).toHaveAttribute("aria-expanded", "true");
    await userEvent.tab();
    expect(bouton).toHaveAttribute("aria-expanded", "true");
    expect(
      within(screen.getByRole("navigation")).getByRole("link", {
        name: "Tableaux de Bord Power BI Intégrés",
      })
    ).toHaveFocus();
  });

  test("un clic à l'extérieur referme le menu, un clic à l'intérieur le laisse ouvert", async () => {
    afficher("/");
    const bouton = screen.getByRole("button", { name: "Applications métier" });
    await userEvent.click(bouton);
    // Clic sur un lien du menu lui-même : le menu reste ouvert jusqu'au clic.
    fireEvent.mouseDown(
      within(screen.getByRole("navigation")).getByRole("link", {
        name: "Service aprés-vente",
      })
    );
    expect(bouton).toHaveAttribute("aria-expanded", "true");
    fireEvent.mouseDown(document.body);
    expect(bouton).toHaveAttribute("aria-expanded", "false");
  });

  test("un second clic sur le bouton referme le menu", async () => {
    afficher("/");
    const bouton = screen.getByRole("button", { name: "Applications métier" });
    await userEvent.click(bouton);
    expect(bouton).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(bouton);
    expect(bouton).toHaveAttribute("aria-expanded", "false");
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

describe("menu burger de la barre de navigation", () => {
  // Bootstrap pose aria-expanded="true" dès le début de l'ouverture, mais
  // ignore hide() tant que l'animation (classe « collapsing ») n'est pas
  // terminée. On attend donc l'événement « shown.bs.collapse », émis quand la
  // classe « show » est posée, avant de demander la fermeture. L'écouteur est
  // posé avant le clic pour ne pas manquer l'événement.
  const ouvrirBurgerEtAttendreLaFin = async (toggler) => {
    const ouvertureTerminee = new Promise((resolve) => {
      document.addEventListener("shown.bs.collapse", resolve, { once: true });
    });
    await userEvent.click(toggler);
    await ouvertureTerminee;
    expect(toggler).toHaveAttribute("aria-expanded", "true");
  };

  test("suivre un lien de la barre referme le menu burger ouvert", async () => {
    afficher("/");
    const toggler = screen.getByRole("button", { name: "Toggle navigation" });
    await ouvrirBurgerEtAttendreLaFin(toggler);
    await userEvent.click(
      within(screen.getByRole("navigation")).getByRole("link", {
        name: "Services",
      })
    );
    await waitFor(() =>
      expect(toggler).toHaveAttribute("aria-expanded", "false")
    );
  });

  test("un clic hors de la barre referme le menu burger ouvert", async () => {
    afficher("/");
    const toggler = screen.getByRole("button", { name: "Toggle navigation" });
    await ouvrirBurgerEtAttendreLaFin(toggler);
    fireEvent.mouseDown(document.body);
    await waitFor(() =>
      expect(toggler).toHaveAttribute("aria-expanded", "false")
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

  // Jest remplace les feuilles de style par des modules vides : on compile
  // donc le thème avec Sass (déjà présent dans le projet) et on vérifie le CSS
  // réellement produit, plutôt que le texte des fichiers source.
  const compiler = (fichier) =>
    sass.compile(path.join(process.cwd(), fichier), {
      loadPaths: [path.join(process.cwd(), "node_modules")],
      quietDeps: true,
      silenceDeprecations: ["import"],
    }).css;

  // Renvoie la valeur d'une variable CSS dans le bloc :root de Bootstrap.
  const variableRacine = (css, nom) => {
    const trouve = css.match(new RegExp(`${nom}:\\s*([^;]+);`));
    return trouve ? trouve[1].trim() : null;
  };

  test("le thème compilé applique la palette du lot 3", () => {
    const css = compiler("src/styles/theme.scss");
    expect(variableRacine(css, "--bs-body-bg")).toBe("#f4f7fb");
    expect(variableRacine(css, "--bs-body-color")).toBe("#0b1f33");
    expect(variableRacine(css, "--bs-primary")).toBe("#1f4e79");
    expect(variableRacine(css, "--bs-copper")).toBe("#c47b3a");
    // Le bleu métier sert bien de fond au bouton principal.
    const boutonPrincipal = css.match(/\.btn-primary\s*\{([^}]*)\}/);
    expect(boutonPrincipal).not.toBeNull();
    expect(boutonPrincipal[1]).toContain("--bs-btn-bg: #1f4e79");
  });

  test("les styles de la barre, compilés après le thème, gardent la palette", () => {
    // Reproduit l'ordre de chargement de l'application : thème, puis
    // navbar-footer.scss. Si cette feuille redéfinissait une variable Sass,
    // ou si Bootstrap était chargé en CSS précompilé, les valeurs changeraient.
    const css = sass.compileString(
      '@import "src/styles/theme";\n@import "src/styles/navbar-footer";',
      {
        loadPaths: [process.cwd(), path.join(process.cwd(), "node_modules")],
        quietDeps: true,
        silenceDeprecations: ["import"],
      }
    ).css;
    expect(variableRacine(css, "--bs-primary")).toBe("#1f4e79");
    expect(variableRacine(css, "--bs-body-bg")).toBe("#f4f7fb");
    // Bootstrap est bien présent dans le CSS compilé (composant dropdown).
    expect(css).toMatch(/\.dropdown-menu\s*\{/);
  });
});
