import { useEffect, useId, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { Collapse } from "../bootstrap";
import {
  applicationsMetier,
  titreApplicationsMetier,
} from "./applicationsMetier";
import "../styles/navbar-footer.scss";

// Menu déroulant « Applications métier » (motif « disclosure » du WAI-ARIA) :
// - un vrai bouton, activable au clavier (Entrée, Espace) ;
// - aria-expanded annonce l'état aux lecteurs d'écran ;
// - Échap referme le menu et rend le focus au bouton ;
// - sortir du menu au clavier (Tab) ou cliquer à côté le referme.
// Les liens ne sont dans le DOM que lorsque le menu est ouvert.
const MenuApplicationsMetier = ({ onNavigate }) => {
  const [ouvert, setOuvert] = useState(false);
  const conteneurRef = useRef(null);
  const boutonRef = useRef(null);
  const idMenu = useId();

  useEffect(() => {
    if (!ouvert) {
      return undefined;
    }
    const fermerSiClicExterieur = (event) => {
      if (conteneurRef.current && !conteneurRef.current.contains(event.target)) {
        setOuvert(false);
      }
    };
    // « Esc » est l'ancienne valeur de event.key (IE, anciens Edge) pour Échap.
    const fermerAvecEchap = (event) => {
      if (event.key === "Escape" || event.key === "Esc") {
        setOuvert(false);
        if (boutonRef.current) {
          boutonRef.current.focus();
        }
      }
    };
    // Le bundle JS de Bootstrap écoute keydown sur document en phase de
    // capture, pour les éléments .dropdown-menu. Comme ce menu n'est pas un
    // menu Bootstrap (aucun data-bs-toggle="dropdown"), Bootstrap ne trouve
    // pas de bouton associé et lève une TypeError (lecture de parentNode).
    // On intercepte donc ces touches sur window, avant document, et on coupe
    // leur propagation : Échap est traité ici, les flèches sont ignorées.
    const intercepterTouchesBootstrap = (event) => {
      const dansLeMenu =
        conteneurRef.current && conteneurRef.current.contains(event.target);
      if (!dansLeMenu) {
        return;
      }
      if (event.key === "Escape" || event.key === "Esc") {
        event.stopPropagation();
        fermerAvecEchap(event);
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.stopPropagation();
      }
    };
    window.addEventListener("keydown", intercepterTouchesBootstrap, true);
    document.addEventListener("mousedown", fermerSiClicExterieur);
    document.addEventListener("keydown", fermerAvecEchap);
    return () => {
      window.removeEventListener("keydown", intercepterTouchesBootstrap, true);
      document.removeEventListener("mousedown", fermerSiClicExterieur);
      document.removeEventListener("keydown", fermerAvecEchap);
    };
  }, [ouvert]);

  // Referme le menu quand le focus clavier sort du bloc.
  const fermerSiFocusExterieur = (event) => {
    if (
      conteneurRef.current &&
      !conteneurRef.current.contains(event.relatedTarget)
    ) {
      setOuvert(false);
    }
  };

  const suivreLien = () => {
    setOuvert(false);
    onNavigate();
  };

  return (
    <div
      className="nav-item dropdown"
      ref={conteneurRef}
      onBlur={fermerSiFocusExterieur}
    >
      <button
        type="button"
        className="nav-link dropdown-toggle"
        ref={boutonRef}
        aria-expanded={ouvert}
        aria-controls={idMenu}
        onClick={() => setOuvert(!ouvert)}
      >
        {titreApplicationsMetier}
      </button>
      <div id={idMenu} className={`dropdown-menu${ouvert ? " show" : ""}`}>
        {ouvert &&
          applicationsMetier.map(({ libelle, to }) => (
            <NavLink
              key={to}
              className="dropdown-item"
              to={to}
              onClick={suivreLien}
            >
              {libelle}
            </NavLink>
          ))}
      </div>
    </div>
  );
};

const Navbar = ({ prenom, nom }) => {
  const menuRef = useRef(null);

  const closeMenu = () => {
    if (menuRef.current) {
      const bsCollapse = Collapse.getInstance(menuRef.current);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        const bsCollapse = Collapse.getInstance(menuRef.current);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header>
    <nav
      className="navbar fixed-top navbar-expand-lg bg-body-tertiary bg-primary"
      data-bs-theme="dark"
    >
      <div className="container-fluid text-uppercase">
        <a className="navbar-brand" href="/" onClick={closeMenu}>
          {prenom} {nom}
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNavAltMarkup"
          ref={menuRef}
        >
          <div className="navbar-nav">
            <NavLink className="nav-link" to="/" onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink className="nav-link" to="/services" onClick={closeMenu}>
              Services
            </NavLink>

            <NavLink className="nav-link" to="/portfolio" onClick={closeMenu}>
              Portfolio
            </NavLink>

            <MenuApplicationsMetier onNavigate={closeMenu} />

            <NavLink
              to="/contact"
              onClick={closeMenu}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              Contact
            </NavLink>

            <NavLink className="nav-link" to="/mentions" onClick={closeMenu}>
              Mentions Légales
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
    </header>
  );
};

export default Navbar;