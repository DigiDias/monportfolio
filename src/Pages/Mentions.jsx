import { useState } from "react";
import "../App.css";
import Infocontact from "../components/infocontact";
import {
  formation,
  hebergeur,
  mentionImages,
  sectionsMentions,
  titreMentions,
} from "../data/mentions";

const Mentions = ({
  nom,
  prenom,
  adresse,
  codePostal,
  Ville,
  Pays,
  Tel,
  Email,
}) => {
  const [openItems, setOpenItems] = useState([]);

  const toggleItem = (index) => {
    setOpenItems((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index]
    );
  };

  return (
    <main style={{ paddingTop: "100px" }}>
      <div className="center">
        <h2 className="title-h2 fw-semibold">{titreMentions}</h2>
        <hr />
      </div>

      <div className="accordion">

        {/* ÉDITEUR */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className={`accordion-button ${
                openItems.includes(1) ? "" : "collapsed"
              }`}
              type="button"
              onClick={() => toggleItem(1)}
            >
              {sectionsMentions[0].titre}
            </button>
          </h2>

          <div
            className={`accordion-collapse collapse ${
              openItems.includes(1) ? "show" : ""
            }`}
          >
            <div className="accordion-body">
              <strong>
                {prenom} {nom}
              </strong>
              <Infocontact
                nom={nom}
                prenom={prenom}
                adresse={adresse}
                codePostal={codePostal}
                ville={Ville}
                Pays={Pays}
                Tel={Tel}
                Email={Email}
              />
            </div>
          </div>
        </div>

        {/* HÉBERGEUR */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className={`accordion-button ${
                openItems.includes(2) ? "" : "collapsed"
              }`}
              type="button"
              onClick={() => toggleItem(2)}
            >
              {sectionsMentions[1].titre}
            </button>
          </h2>

          <div
            className={`accordion-collapse collapse ${
              openItems.includes(2) ? "show" : ""
            }`}
          >
            <div className="accordion-body">
              <strong>{hebergeur.nom}</strong>
              <p>
                <address>
                  {hebergeur.adresse}
                </address>
              </p>
              <a
                href={hebergeur.url}
                target="_blank"
                rel="noreferrer"
              >
                {hebergeur.url}
              </a>
            </div>
          </div>
        </div>

        {/* CRÉDITS */}
        <div className="accordion-item">
          <h2 className="accordion-header">
            <button
              className={`accordion-button ${
                openItems.includes(3) ? "" : "collapsed"
              }`}
              type="button"
              onClick={() => toggleItem(3)}
            >
              {sectionsMentions[2].titre}
            </button>
          </h2>

          <div
            className={`accordion-collapse collapse ${
              openItems.includes(3) ? "show" : ""
            }`}
          >
            <div className="accordion-body">
              <strong>Crédits</strong>
              <p>
                Ce site a été réalisé par {prenom} {nom}, étudiant au{" "}
                <a
                  href={formation.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {formation.nom}
                </a>
              </p>
              <p>
                <em>
                  {mentionImages}
                </em>
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
};

export default Mentions;