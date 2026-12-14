import { Fragment, useState } from "react";
import "../App.css";
import "../assets/home.css";

import Dedale from "../components/dedale";
import { competences } from "../data/competences";
import {
  salutation,
  sousTitre,
  boutonEnSavoirPlus,
  boutonFermer,
  titreAPropos,
  titreCompetences,
  photoAccueil,
  paragraphesAPropos,
} from "../data/accueil";

const Home = ({ ...userData }) => {
  const [showDedale, setShowDedale] = useState(false);

  const handleClick = () => {
    setShowDedale(true);
  };

  const handleClose = () => {
    setShowDedale(false);
  };

  return (
    <div>
      <main className="d-flex flex-column justify-content-center align-items-center w-100 ">
        <div className="home d-flex flex-column align-items-center text-center text-white bg-cover vh-80 w-100 pt-5 mt-5 ">
          <h1 className="home-title-h1 fw-semibold fs-1 animation-name">
            {salutation} {userData.prenom} {userData.nom}
          </h1>
          <h2 className="home-title-h2 fw-semibold animation-title">
            {sousTitre}
          </h2>

          {!showDedale && (
            <button className="btn btn-primary" onClick={handleClick}>
              {boutonEnSavoirPlus}
            </button>
          )}

          {showDedale && (
            <div className="d-flex flex-column bg-dark">
              <Dedale {...userData} />
              <button
                id="btnFermer"
                className="btn btn-primary align-self-center mt-1 mb-1"
                onClick={handleClose}
              >
                {boutonFermer}
              </button>
            </div>
          )}
        </div>

        <section className="cont-A d-flex flex-wrap justify-content-center gap-4 p-4 border border-secondary-subtle mt-3 mb-3 shadow-lg bg-white w-90 mx-auto">
          <article className="cont-A-1 ">
            <p className="title-app">{titreAPropos}</p>

            <img
              src={photoAccueil.src}
              alt={photoAccueil.alt}
              className="about-img"
            />

            <p>
              {paragraphesAPropos.map((paragraphe, index) => (
                <Fragment key={paragraphe.slice(0, 12)}>
                  {index > 0 && (
                    <>
                      <br />
                      <br />
                    </>
                  )}
                  {paragraphe}
                </Fragment>
              ))}
            </p>
          </article>
          <article className="cont-A-2 ">
            <p className="title-app">{titreCompetences}</p>
            {competences.map((competence) => (
              <Fragment key={competence.nom}>
                <p className="comp">
                  {competence.nom} {competence.valeur}%
                </p>
                <div
                  className="progress"
                  role="progressbar"
                  aria-label={competence.etiquette}
                  aria-valuenow={competence.valeur}
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    className={competence.barre}
                    style={{ width: `${competence.valeur}%` }}
                  ></div>
                </div>
              </Fragment>
            ))}
          </article>
        </section>
      </main>
    </div>
  );
};

export default Home;
