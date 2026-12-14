import { identite } from "./identite";

export const titrePortfolio = "Portfolio";
export const chapoPortfolio = "Voici quelques unes de mes réalisations";

const classeCarte =
  "card cogit col-lg-3 col-md-4 col-sm-6 col-12 mb-3 px-0";

// La carte SCI publie une classe coupée en deux, sans espace. On la garde
// telle quelle : la corriger changerait les colonnes Bootstrap.
const classeCarteSci =
  "card cogit col-lg-3 col-md-4 col-sm-6 col-12 mb-3 px-0card cogit col-md-4 col-sm-4 col-12 mb-3 px-0";

export const realisations = [
  {
    titre: "Championnat de Foot",
    description: "Site de gestion d'un championnat interne de foot",
    href: "https://ravatefoot.onrender.com/",
    externe: true,
    pied: "Site réalisé avec PHP MYSQL et BOOTSTRAPP",
    image: "./img/foot.jpg",
    alt: "foot",
    classe: classeCarte,
  },
  {
    titre: "Service après vente",
    description: "Site de SAV",
    href: "/SAV",
    externe: false,
    pied: "Site réalisé avec REACT, EXPRESS, API JIRA, BOOTSTRAPP, JAVASCRIPT et POWER BI",
    image: "./img/sav.jpg",
    alt: "service après vente",
    classe: classeCarte,
  },
  {
    titre: "Curriculum vitae",
    description: "Digitalisation de mon CV",
    href: identite.site,
    externe: true,
    pied: "Site HTML CSS et BOOTSTRAPP",
    image: "./img/avatar_Sammy.jpg",
    alt: "mon avatar",
    classe: classeCarte,
  },
  {
    titre: "Tableaux de Bord Power BI Intégrés",
    description:
      "Mise en place de tableaux de bord Power BI intégrés dans une application web",
    href: "/powerbi",
    externe: false,
    pied: "POWER BI, HTML, JAVASCRIPT, BOOTSRAPP, EXPRESS",
    image: "./img/PowerBi.jpg",
    alt: "Power BI",
    classe: classeCarte,
  },
  {
    titre: "Gestion de SCI",
    description: "Création d'une appli de gestion des loyers",
    href: "/holding",
    externe: false,
    pied: "EXPRESS, REACT, API INSEE, BOOTSTRAPP, JAVASCRIPT",
    image: "./img/Loyer.jpg",
    alt: "coder",
    classe: classeCarteSci,
  },
  {
    titre: "Maquette d'un site Web",
    description:
      "Création du prototype d'un site réalisé dans le cadre d'un devoir du CFE",
    href: "https://www.figma.com/design/av8Vhqj53KHlC3Ck8UgFVB/Devoir-4-Figma?node-id=48-12&p=f&t=1mQPdjHJ8UTka2VP-0",
    externe: true,
    pied: "Réalisé avec FIGMA",
    image: "./img/screens.jpg",
    alt: "screens",
    classe: classeCarte,
  },
];
