// Liens vers les applications métier, partagés par la barre de navigation
// et le pied de page. Les libellés et les routes sont ceux qui existaient déjà
// dans le pied de page : aucun texte n'est réécrit, y compris l'orthographe.
// Seul le titre du groupe est nouveau.
export const titreApplicationsMetier = "Applications métier";

export const applicationsMetier = [
  { libelle: "Tableaux de Bord Power BI Intégrés", to: "/powerbi" },
  { libelle: "Service aprés-vente", to: "/SAV" },
  { libelle: "Gestion de SCI", to: "/holding" },
  { libelle: "Calculateur de TVA", to: "/tva" },
  { libelle: "Calculateur de distances", to: "/adresses" },
];
