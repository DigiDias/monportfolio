import { useState } from "react";

// Nombre de visuels demandés par chaque étude de cas, même si le fichier manque.
const NOMBRE_VISUELS = 50;

// Les trois pages réutilisent le même zoom. L'attribut alt reste « SAV-n »
// partout : c'est le texte publié, y compris sur Power BI et la SCI.
const Galerie = ({ titre, dossier, doubleConteneur = false, children }) => {
  const [selectedImg, setSelectedImg] = useState(null);
  const images = [];

  for (let i = 1; i <= NOMBRE_VISUELS; i += 1) {
    images.push(`/img/${dossier}/${i}.jpg`);
  }

  const entete = (
    <>
      <h2 className="text-center fw-bold mb-4">{titre}</h2>
      {children}
    </>
  );

  return (
    <div className="container text-center mt-5 pt-3 height-auto">
      {doubleConteneur ? (
        <div className="container text-center mt-5 pt-3 height-auto">{entete}</div>
      ) : (
        entete
      )}

      <div className="d-flex justify-content-center align-items-center flex-wrap gap-4">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt={`SAV-${index}`}
            className="img-thumbnail shadow-sm"
            style={{ width: "250px", cursor: "pointer" }}
            onClick={() => setSelectedImg(src)}
            onError={(e) => (e.target.style.display = "none")}
          />
        ))}
      </div>

      {selectedImg && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          onClick={() => setSelectedImg(null)}
          style={{ background: "rgba(0,0,0,0.7)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-xl">
            <div className="modal-content bg-transparent border-0">
              <img
                src={selectedImg}
                alt="zoom"
                className="img-fluid rounded shadow"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Galerie;
