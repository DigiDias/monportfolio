import { screen, fireEvent, waitFor, act } from "@testing-library/react";
import { afficher, contientLeTexte } from "../test-utils/renderApp";

function reponse(data, ok = true) {
  return {
    ok,
    json: async () => data,
  };
}

describe("calculateur de TVA et de coefficient", () => {
  test("les quatre taux et les définitions restent affichés", () => {
    afficher("/tva");
    ["20%", "8.5%", "5.5%", "2.1%"].forEach((taux) => {
      expect(screen.getByRole("option", { name: taux })).toBeInTheDocument();
    });
    expect(
      screen.getByText(
        contientLeTexte(
          "Quel coefficient multiplicateur appliquer pour obtenir un taux de marge donné ?"
        )
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        contientLeTexte(
          "Taux de marge : Il s'agit de la marge divisée par le prix de vente HT."
        )
      )
    ).toBeInTheDocument();
  });

  test("marge 20 % et TVA 20 % donnent un coefficient 1.500 et 120.00€ pour 100 HT", () => {
    afficher("/tva");
    fireEvent.change(screen.getByLabelText("Taux de Marge souhaité"), {
      target: { value: "20" },
    });
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "20" } });
    expect(screen.getByText("Coefficient à appliquer : 1.500")).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("HT"), {
      target: { value: "100" },
    });
    expect(screen.getByRole("alert")).toHaveTextContent("120.00€");
  });

  test("la TVA à 8,5 % reste dans la formule", () => {
    afficher("/tva");
    fireEvent.change(screen.getByLabelText("Taux de Marge souhaité"), {
      target: { value: "30" },
    });
    fireEvent.change(screen.getByRole("combobox"), { target: { value: "8.5" } });
    expect(screen.getByText("Coefficient à appliquer : 1.550")).toBeInTheDocument();
  });
});

describe("calculateur de distance", () => {
  test("sans adresse choisie, le message actuel est conservé", () => {
    afficher("/adresses");
    fireEvent.click(
      screen.getByRole("button", { name: "Calculer la distance" })
    );
    expect(window.alert).toHaveBeenCalledWith(
      "Veuillez sélectionner les deux adresses"
    );
  });

  test("la distance haversine utilise le rayon 6371 km", async () => {
    global.fetch = jest.fn(async (_url, options = {}) => {
      const corps = JSON.parse(options.body);
      if (String(corps.adresses).includes("Alpha")) {
        return reponse({
          features: [
            {
              properties: { label: "Point Départ" },
              geometry: { coordinates: [0, 0] },
            },
          ],
        });
      }
      return reponse({
        features: [
          {
            properties: { label: "Point Arrivée" },
            geometry: { coordinates: [0, 1] },
          },
        ],
      });
    });

    afficher("/adresses");
    expect(screen.getByText("Géolocalisation")).toBeInTheDocument();
    expect(screen.getByText("Autocomplétion")).toBeInTheDocument();
    expect(screen.getByText("Calcul GPS")).toBeInTheDocument();

    const champs = screen.getAllByRole("textbox");
    fireEvent.change(champs[0], { target: { value: "Rue Alpha" } });
    fireEvent.click(await screen.findByText("Point Départ"));
    fireEvent.change(champs[1], { target: { value: "Rue Beta" } });
    fireEvent.click(await screen.findByText("Point Arrivée"));
    fireEvent.click(
      screen.getByRole("button", { name: "Calculer la distance" })
    );

    expect(
      await screen.findByRole("heading", { name: /111\.19\s+km/ })
    ).toBeInTheDocument();
  });
});

describe("classement et contact", () => {
  test("Paris Saint-Germain s'affiche PSG, une autre équipe garde son nom", async () => {
    global.fetch = jest.fn(async () =>
      reponse({
        standing: [
          {
            team: "Paris Saint-Germain",
            points: 40,
            journee: 15,
            difference: "+20",
            rank: 1,
            color: "#004170",
            logo: "/logo-psg.png",
            lien: "https://psg.example/equipe",
          },
          {
            team: "Le Havre",
            points: 10,
            journee: 15,
            difference: "-5",
            rank: 2,
            color: null,
            logo: "/logo-hac.png",
            lien: "https://hac.example/equipe",
          },
        ],
      })
    );

    afficher("/foot");
    expect(
      await screen.findByRole("link", { name: "PSG" })
    ).toHaveAttribute("href", "https://psg.example/equipe");
    expect(screen.getByRole("link", { name: "Le Havre" })).toHaveAttribute(
      "href",
      "https://hac.example/equipe"
    );
    expect(screen.queryByRole("link", { name: "Paris Saint-Germain" })).not.toBeInTheDocument();
    ["Rank", "Équipe", "Points", "Journée", "Diff"].forEach((colonne) => {
      expect(screen.getByRole("columnheader", { name: colonne })).toBeInTheDocument();
    });
    expect(
      screen.getByRole("link", { name: "Voir les résultats" })
    ).toHaveAttribute(
      "href",
      "https://www.maxifoot.fr/resultat-ligue-1-france.htm"
    );
  });

  test("comportement actuel : un échec réseau laisse le classement en chargement", async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error("réseau"));
    afficher("/foot");
    expect(screen.getByText("Chargement en cours...")).toBeInTheDocument();
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
    expect(screen.getByText("Chargement en cours...")).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  test("le formulaire exige 10 chiffres puis confirme l'envoi", async () => {
    afficher("/contact");
    expect(
      screen.getByText(
        contientLeTexte(
          "Pour me contacter en vue d'un entretien ou d'une future collaboration, merci de remplir le formulaire de contact"
        )
      )
    ).toBeInTheDocument();

    fireEvent.change(screen.getByPlaceholderText("Votre nom"), {
      target: { value: "dupont" },
    });
    fireEvent.change(screen.getByPlaceholderText("Votre prenom"), {
      target: { value: "jean" },
    });
    fireEvent.change(screen.getByPlaceholderText("Votre adresse mail"), {
      target: { value: "jean.dupont@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Votre numero de telephone"), {
      target: { value: "069999999" },
    });
    fireEvent.change(screen.getByPlaceholderText("Sujet"), {
      target: { value: "Collaboration" },
    });
    fireEvent.change(screen.getByPlaceholderText("Votre message"), {
      target: { value: "Bonjour" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Envoyer" }));
    expect(
      screen.getByText("Le numéro de téléphone doit comporter 10 chiffres.")
    ).toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();

    global.fetch = jest.fn(async () => reponse({ message: "ok" }));
    fireEvent.change(screen.getByPlaceholderText("Votre numero de telephone"), {
      target: { value: "0699999999" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Envoyer" }));

    expect(
      await screen.findByText("Message envoyé avec succès !")
    ).toBeInTheDocument();
    expect(global.fetch).toHaveBeenCalledWith(
      "/api/mail/send",
      expect.objectContaining({ method: "POST" })
    );
    const corps = JSON.parse(global.fetch.mock.calls[0][1].body);
    expect(corps).toMatchObject({
      nom: "Dupont",
      prenom: "Jean",
      email: "jean.dupont@example.com",
      telephone: "0699999999",
      sujet: "Collaboration",
      message: "Bonjour",
    });

    await act(async () => {
      await new Promise((resoudre) => setTimeout(resoudre, 2100));
    });
    expect(
      screen.queryByText("Message envoyé avec succès !")
    ).not.toBeInTheDocument();
  });

  test("comportement actuel : un HTTP 500 avec JSON affiche quand même le succès", async () => {
    global.fetch = jest.fn(async () =>
      reponse({ message: "Erreur lors de l'envoi de l'email" }, false)
    );
    afficher("/contact");
    fireEvent.change(screen.getByPlaceholderText("Votre nom"), {
      target: { value: "Martin" },
    });
    fireEvent.change(screen.getByPlaceholderText("Votre prenom"), {
      target: { value: "Lea" },
    });
    fireEvent.change(screen.getByPlaceholderText("Votre adresse mail"), {
      target: { value: "lea.martin@example.com" },
    });
    fireEvent.change(screen.getByPlaceholderText("Votre numero de telephone"), {
      target: { value: "0692888999" },
    });
    fireEvent.change(screen.getByPlaceholderText("Sujet"), {
      target: { value: "Test" },
    });
    fireEvent.change(screen.getByPlaceholderText("Votre message"), {
      target: { value: "Message" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Envoyer" }));
    expect(
      await screen.findByText("Message envoyé avec succès !")
    ).toBeInTheDocument();
  });
});
