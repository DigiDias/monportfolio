import React, { useState, useEffect } from "react";
import "../App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

const Dedale = ({site}) => {
  const [users, setUsers] = useState(null);

  useEffect(() => {
    // Une seule lecture du profil au montage. La fonction reste dans l'effet
    // pour ne pas relancer la requête à chaque rendu.
    const getUsers = async () => {
      try {
        const res = await fetch("https://api.github.com/users/digidias");
        if (!res.ok)
          throw new Error("Erreur lors de la récupération des données");
        const json = await res.json();
        setUsers(json);
      } catch (error) {
        console.error(error);
      }
    };

    getUsers();
  }, []);

  return (
    <div>
      <h2 className="w-100 mb-0 ms-0 border-bottom border-2 border-secondary text-center">
        Mon profil GitHub
      </h2>

      <div className="popup">
        <div className="popup-img t">
          <img src="/img/Caricature_Sammy.jpg" alt="Caricature Sammy" style={{"height":"25rem"}}/>
        </div>

        {users && (
          <div className="popup-me d-flex flex-column">
            <ul className="d-flex flex-column">
              <li className="border-bottom border-secondary pb-2">
                <i class="bi bi-person"></i> <span>{users.name}</span>
              </li>

              <li className="border-bottom border-secondary pb-2">
                <i class="bi bi-card-text"></i> {users.bio}
              </li>
              <li className="border-bottom border-secondary pb-2">
                <i class="bi bi-box"></i> Repositories : {users.public_repos}
              </li>
              <li className="border-bottom border-secondary pb-2">
                <i class="bi bi-people"></i> Followers : {users.followers}
              </li>
            <li className="border-bottom border-secondary pb-2">
                <i class="bi bi-people"></i> Following : {users.following}
              </li>

                       <li className="border-bottom border-secondary pb-2">
                <i className="bi bi-file-earmark-person cv-icon"></i>{" "}
  <a
    href={site} target="_blank" rel="noreferrer"
    style={{ textDecoration: "none", color: "inherit" }}
  >
    Voir mon CV
  </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dedale;
