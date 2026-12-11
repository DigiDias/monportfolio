import Galerie from "../components/Galerie";

const SAV = () => {
  return (
    <Galerie titre="Application SAV" dossier="SAV">
      <article className="text-start mb-5 p-4 bg-light rounded shadow-sm">
        <p className="fs-5 fw-semibold mb-3 text-center">
          Application web full-stack conçue pour la gestion et le suivi d’interventions SAV.
        </p>

        <p className="mb-2">
          Le backend repose sur <strong>Node.js</strong> et <strong>Express</strong>, avec une API sécurisée par
          authentification <strong>JWT</strong>. L’architecture est structurée autour de routes,
          contrôleurs, services et middlewares afin de garantir maintenabilité et sécurité.
        </p>

        <p className="mb-2">
          L’application intègre l’<strong>API Jira</strong> pour centraliser les tickets et projets,
          facilitant le suivi opérationnel et la coordination des équipes.
        </p>

        <p className="mb-2">
          Le frontend est développé en <strong>React</strong>, avec une gestion avancée des états via les hooks,
          des formulaires dynamiques et une consommation sécurisée des APIs backend.
        </p>

        <p className="mb-0">
          Ce projet met en œuvre des <strong>bonnes pratiques full-stack</strong> : sécurité,
          séparation des responsabilités, architecture modulaire et préparation au déploiement.
        </p>
      </article>
    </Galerie>
  );
};

export default SAV;
