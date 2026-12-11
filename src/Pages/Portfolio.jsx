import "../App.css";
import {
  chapoPortfolio,
  realisations,
  titrePortfolio,
} from "../data/realisations";

const Portfolio = () => {
  return (
    <main style={{ paddingTop: "100px" }}>
      <div>
        <div className="center">
          <h2 className="title-h2 fw-semibold">{titrePortfolio}</h2>
          <p>{chapoPortfolio}</p>

          <hr></hr>
        </div>

        <div className="container">
          <div className="Contener-Card row justify-content-evenly d-flex gap-2">
            {realisations.map((carte) => (
              <div key={carte.titre} className={carte.classe}>
                <img
                  src={carte.image}
                  className="card-img-top"
                  alt={carte.alt}
                  height="200"
                ></img>
                <div className="card text-center d-flex flex-column h-100 ">
                  <div className="card-body d-flex flex-column justify-content-between">
                    <h5 className="card-title">{carte.titre}</h5>
                    <p s="card-text">{carte.description}</p>
                    <a
                      href={carte.href}
                      className="btn btn-primary align-self-center "
                      target={carte.externe ? "_blank" : undefined}
                      rel={carte.externe ? "noreferrer" : undefined}
                    >
                      Voir le site
                    </a>
                  </div>
                  <div className="card-footer text-body-secondary mt-auto">
                    {carte.pied}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Portfolio;
