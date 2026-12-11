import { useEffect, useRef, useState } from "react";

// Nombre de visuels demandés par chaque étude de cas, même si le fichier manque.
const NOMBRE_VISUELS = 50;

// Les trois pages réutilisent le même zoom. L'attribut alt reste « SAV-n »
// partout : c'est le texte publié, y compris sur Power BI et la SCI.
const Galerie = ({ titre, dossier, doubleConteneur = false, children }) => {
  const [selectedImg, setSelectedImg] = useState(null);
  const dialogueRef = useRef(null);
  const fermerRef = useRef(null);
  const origineRef = useRef(null);
  const images = [];

  for (let i = 1; i <= NOMBRE_VISUELS; i += 1) {
    images.push(`/img/${dossier}/${i}.jpg`);
  }

  const ouvrir = (src, bouton) => {
    origineRef.current = bouton;
    setSelectedImg(src);
  };

  const fermer = () => {
    setSelectedImg(null);
  };

  useEffect(() => {
    if (!selectedImg) {
      return undefined;
    }

    const corps = document.body.style.overflow;
    const racine = document.documentElement.style.overflow;
    // Bloque le défilement derrière la modale, y compris sur mobile.
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    fermerRef.current?.focus();

    const surTouche = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        fermer();
        return;
      }

      if (event.key !== "Tab" || !dialogueRef.current) {
        return;
      }

      const focusables = [
        ...dialogueRef.current.querySelectorAll("button, a[href]"),
      ].filter((element) => !element.disabled);
      if (focusables.length === 0) {
        return;
      }

      const premier = focusables[0];
      const dernier = focusables[focusables.length - 1];
      const actif = document.activeElement;

      if (event.shiftKey && (actif === premier || !dialogueRef.current.contains(actif))) {
        event.preventDefault();
        dernier.focus();
      } else if (!event.shiftKey && (actif === dernier || !dialogueRef.current.contains(actif))) {
        event.preventDefault();
        premier.focus();
      }
    };

    document.addEventListener("keydown", surTouche);
    return () => {
      document.body.style.overflow = corps;
      document.documentElement.style.overflow = racine;
      document.removeEventListener("keydown", surTouche);
      origineRef.current?.focus();
    };
  }, [selectedImg]);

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
          <button
            key={index}
            type="button"
            className="p-0 border-0 bg-transparent"
            style={{ width: "250px", lineHeight: 0, cursor: "pointer" }}
            onClick={(event) => ouvrir(src, event.currentTarget)}
          >
            <img
              src={src}
              alt={`SAV-${index}`}
              className="img-thumbnail shadow-sm w-100"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                event.currentTarget.closest("button").style.display = "none";
              }}
            />
          </button>
        ))}
      </div>

      {selectedImg && (
        <div
          ref={dialogueRef}
          className="modal show d-block"
          role="dialog"
          aria-modal="true"
          aria-label="Agrandissement"
          tabIndex={-1}
          onClick={fermer}
          style={{ background: "rgba(0,0,0,0.7)" }}
        >
          <div className="modal-dialog modal-dialog-centered modal-xl">
            <div className="modal-content bg-transparent border-0 d-flex flex-column">
              <button
                ref={fermerRef}
                type="button"
                className="btn btn-light align-self-end mb-2"
                onClick={(event) => {
                  event.stopPropagation();
                  fermer();
                }}
              >
                Fermer
              </button>
              <img
                src={selectedImg}
                alt="zoom"
                className="img-fluid rounded shadow"
                onClick={(event) => event.stopPropagation()}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Galerie;
