import "../App.css";
import { chapoServices, services, titreServices } from "../data/services";

const Services = () => {
  return (
    <main style={{ paddingTop: "100px" }}>
      <div>
        <div className="center">
          <h2 className="title-h2 fw-semibold">{titreServices}</h2>
          <p>{chapoServices}</p>

          <hr></hr>
        </div>
        <div className="container">
          <div className="Contener-Card row d-flex justify-content-evenly mb-4 gap-4">
            {services.map((service) => (
              <div
                key={service.titre}
                className="card col-md-4 col-sm-4 col-12 mb-3"
                style={{ width: "18rem" }}
              >
                <div className="card-body d-flex  flex-column align-items-center ">
                  <i className={service.icone}></i>
                  <h5 className="card-title ">{service.titre}</h5>
                  <p className="card-text text-center">{service.texte}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Services;
