import { screen, fireEvent } from "@testing-library/react";
import { afficher, contientLeTexte } from "../test-utils/renderApp";

const competences = [
  ["HTML5", "90"],
  ["CSS3", "80"],
  ["JAVASCRIPT", "70"],
  ["PHP", "60"],
  ["POWER BI", "60"],
  ["REACT", "50"],
  ["EXPRESS", "50"],
];

describe("identité et compétences", () => {
  test("l'accueil affiche l'identité et le positionnement", () => {
    afficher("/");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Bonjour, je suis Sammy Gouljiar",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Développeur web full stack – React, Node.js, Power BI",
      })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        contientLeTexte(
          "Ancien contrôleur de gestion reconverti en développeur web full-stack, je combine une solide maîtrise des enjeux financiers avec des compétences techniques en développement applicatif. Cette double expertise me permet de concevoir des outils métiers performants, adaptés aux besoins concrets des équipes et aux réalités opérationnelles de l’entreprise."
        )
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        contientLeTexte(
          "Spécialisé dans le développement d’applications web orientées données, j’interviens aussi bien sur le front-end que sur le back-end, en portant une attention particulière à la qualité du code, à la maintenabilité et à l’expérience utilisateur. J’intègre également des rapports et tableaux de bord Power BI afin de piloter la performance, centraliser les indicateurs et faciliter l’analyse et la prise de décision."
        )
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        contientLeTexte(
          "Curieux, rigoureux et orienté solutions, je développe des outils fiables, utiles et alignés avec les enjeux métiers et les objectifs de performance."
        )
      )
    ).toBeInTheDocument();
  });

  test("les sept compétences gardent leur pourcentage", () => {
    afficher("/");
    competences.forEach(([nom, valeur]) => {
      expect(screen.getByText(`${nom} ${valeur}%`)).toBeInTheDocument();
    });
    expect(
      screen
        .getAllByRole("progressbar")
        .map((barre) => barre.getAttribute("aria-valuenow"))
    ).toEqual(competences.map(([, valeur]) => valeur));
  });

  test("le pied de page reprend les coordonnées complètes, ville comprise", () => {
    afficher("/");
    expect(
      screen.getByText("200 rue Emmanuel Burel Trois Mares")
    ).toBeInTheDocument();
    expect(screen.getByText("97430 le Tampon Réunion")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "06 92 82 39 99" })
    ).toHaveAttribute("href", "tel:06 92 82 39 99");
    expect(
      screen.getByRole("link", { name: "sammy.gouljiar@digidias.re" })
    ).toHaveAttribute("href", "mailto:sammy.gouljiar@digidias.re");
    const hrefs = screen.getAllByRole("link").map((lien) => lien.getAttribute("href"));
    expect(hrefs).toEqual(
      expect.arrayContaining([
        "https://github.com/DigiDias",
        "https://www.linkedin.com/in/sammy-gouljiar-a9057b2b7",
      ])
    );
  });

  test("comportement actuel : les mentions légales ne reçoivent pas la ville", () => {
    afficher("/mentions");
    fireEvent.click(screen.getByRole("button", { name: "Editeur du site" }));
    const editeur = screen.getByText((_, element) => {
      const classes = typeof element.className === "string" ? element.className : "";
      return (
        classes.includes("accordion-body") &&
        element.textContent.includes("200 rue Emmanuel Burel")
      );
    });
    expect(editeur).toHaveTextContent("Sammy Gouljiar");
    expect(editeur).toHaveTextContent("97430");
    expect(editeur).toHaveTextContent("Réunion");
    expect(editeur).not.toHaveTextContent("le Tampon");
  });

  test("l'hébergeur et les crédits restent ceux d'OVH et du CEF", () => {
    afficher("/mentions");
    fireEvent.click(screen.getByRole("button", { name: "Hébergeur" }));
    fireEvent.click(screen.getByRole("button", { name: "Crédits" }));
    expect(screen.getByText("2, rue Kellermann, 59100 Roubaix")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "https://www.ovhcloud.com/fr/" })).toHaveAttribute(
      "href",
      "https://www.ovhcloud.com/fr/"
    );
    expect(
      screen.getByRole("link", { name: "Centre Européen de la formation" })
    ).toHaveAttribute("href", "https://www.centre-europeen-formation.fr/");
    expect(
      screen.getByText("Les images utilisées sur ce site sont libres de droits")
    ).toBeInTheDocument();
  });
});

describe("services, portfolio et pied de page", () => {
  test("les trois offres gardent leur texte publié", () => {
    afficher("/services");
    expect(
      screen.getByText("Voici les prestations sur lequelles je peux intervenir")
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        contientLeTexte(
          "l'UX Design est une discipline qui consite à concevoir des produits (sitesweb, applications mobiles, logiciels, objects connéctés, etc) en plaçant l'utilisateur"
        )
      )
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Dévéloppement web" })).toBeInTheDocument();
    expect(
      screen.getByText(
        contientLeTexte(
          "Le développement de sites web consites à créer des sites internet en utilisant des langages de programmation (HTML, CSS, JavaScript, PHP, etc.) et des frameworks (Boorstrap, react, Angular, ect)."
        )
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        contientLeTexte(
          "Le référencement naturel (SEO) est une technique qui consite à optimiser un site web pour le faire remonter dans les résultats des moteurs de recherche (Google, Bing, Yahoo, ect.). L'objectif est d'attirer un maximum de visiteurs qualifiés sur le site."
        )
      )
    ).toBeInTheDocument();
  });

  test("les six réalisations gardent titre, lien et pied de carte", () => {
    afficher("/portfolio");
    const cartes = [
      [
        "Championnat de Foot",
        "Site de gestion d'un championnat interne de foot",
        "https://ravatefoot.onrender.com/",
        "Site réalisé avec PHP MYSQL et BOOTSTRAPP",
      ],
      [
        "Service après vente",
        "Site de SAV",
        "/SAV",
        "Site réalisé avec REACT, EXPRESS, API JIRA, BOOTSTRAPP, JAVASCRIPT et POWER BI",
      ],
      [
        "Curriculum vitae",
        "Digitalisation de mon CV",
        "https://sammygouljiar.digidias.re",
        "Site HTML CSS et BOOTSTRAPP",
      ],
      [
        "Tableaux de Bord Power BI Intégrés",
        "Mise en place de tableaux de bord Power BI intégrés dans une application web",
        "/powerbi",
        "POWER BI, HTML, JAVASCRIPT, BOOTSRAPP, EXPRESS",
      ],
      [
        "Gestion de SCI",
        "Création d'une appli de gestion des loyers",
        "/holding",
        "EXPRESS, REACT, API INSEE, BOOTSTRAPP, JAVASCRIPT",
      ],
      [
        "Maquette d'un site Web",
        "Création du prototype d'un site réalisé dans le cadre d'un devoir du CFE",
        "https://www.figma.com/design/av8Vhqj53KHlC3Ck8UgFVB/Devoir-4-Figma?node-id=48-12&p=f&t=1mQPdjHJ8UTka2VP-0",
        "Réalisé avec FIGMA",
      ],
    ];

    cartes.forEach(([titre, description, , pied]) => {
      expect(screen.getByRole("heading", { name: titre })).toBeInTheDocument();
      expect(screen.getByText(description)).toBeInTheDocument();
      expect(screen.getByText(pied)).toBeInTheDocument();
    });
    expect(
      screen
        .getAllByRole("link", { name: "Voir le site" })
        .map((lien) => lien.getAttribute("href"))
    ).toEqual(cartes.map((carte) => carte[2]));
  });

  test("le pied de page garde ses libellés, y compris les tournures actuelles", () => {
    afficher("/");
    expect(screen.getByText("Lien utiles")).toBeInTheDocument();
    expect(screen.getByText("Mes dernieres réalisations")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Championnat de Football" })
    ).toHaveAttribute("href", "https://ravatefoot.onrender.com/");
    expect(
      screen.getByRole("link", { name: "Service aprés-vente" })
    ).toHaveAttribute("href", "/SAV");
    expect(
      screen.getByRole("link", { name: "API vers le classement de la ligue 1" })
    ).toHaveAttribute("href", "/foot");
    expect(
      screen.getByRole("link", { name: "Calculateur de TVA" })
    ).toHaveAttribute("href", "/tva");
    expect(
      screen.getByRole("link", { name: "Calculateur de distances" })
    ).toHaveAttribute("href", "/adresses");
    expect(
      screen.getAllByRole("link", { name: "Sammy Gouljiar" }).length
    ).toBeGreaterThanOrEqual(2);
    expect(
      screen.getByText(
        `© ${new Date().getFullYear()} Sammy Gouljiar - Tous droits réservés.`
      )
    ).toBeInTheDocument();
  });
});

describe("études de cas", () => {
  test("le SAV, Power BI et la SCI gardent leurs paragraphes et 50 visuels", () => {
    const sav = afficher("/sav");
    expect(
      screen.getByText(
        contientLeTexte(
          "Application web full-stack conçue pour la gestion et le suivi d’interventions SAV."
        )
      )
    ).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(50);
    sav.unmount();

    const powerbi = afficher("/powerbi");
    expect(
      screen.getByText(
        contientLeTexte(
          "Mise en place d’une application web permettant de centraliser et d’accéder facilement aux différents rapports Power BI du groupe à travers un tableau de bord dédié."
        )
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(contientLeTexte("Google Authenticator"))
    ).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(50);
    powerbi.unmount();

    afficher("/holding");
    expect(
      screen.getByText(
        contientLeTexte("Projet en cours non encore déployé.")
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(contientLeTexte("Indice de Référence des Loyers (IRL)"))
    ).toBeInTheDocument();
    expect(screen.getAllByRole("img")).toHaveLength(50);
    expect(screen.getByAltText("SAV-0")).toBeInTheDocument();
  });
});
