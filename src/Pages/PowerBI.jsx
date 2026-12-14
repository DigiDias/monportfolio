import Galerie from "../components/Galerie";

const PowerBI = () => {
  return (
    <Galerie titre="Application Tableau de Bord Power BI" dossier="PowerBI">
      <article className="text-start mb-5 p-4 bg-light rounded shadow-sm">
        <p className="fs-5 fw-semibold mb-3 text-center">
          Mise en place d’une application web permettant de centraliser et d’accéder facilement aux
          différents rapports Power BI du groupe à travers un tableau de bord dédié.
        </p>

        <p className="mb-2">
          L’objectif est de faciliter la navigation et d’améliorer l’accessibilité aux rapports
          décisionnels, tout en offrant une interface claire, unifiée et adaptée aux utilisateurs internes.
        </p>

        <p className="mb-2">
          Le backend repose sur <strong>Node.js</strong> et <strong>Express</strong>, avec une API sécurisée
          par authentification <strong>JWT</strong>. L’architecture est organisée autour de routes,
          contrôleurs, services et middlewares afin d’assurer robustesse, maintien et sécurité.
        </p>

        <p className="mb-2">
          Une <strong>double authentification</strong> (2FA) a été mise en place via <strong>Google Authenticator</strong>,
          avec génération de secrets TOTP, stockage sécurisé et validation des codes lors de la connexion
          afin de renforcer la protection des accès applicatifs.
        </p>
      </article>
    </Galerie>
  );
};

export default PowerBI;
