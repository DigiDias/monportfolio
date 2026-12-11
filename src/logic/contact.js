function capitaliser(valeur) {
  return valeur.charAt(0).toUpperCase() + valeur.slice(1).toLowerCase();
}

// Prépare le corps envoyé à l'API, ou le message d'erreur déjà affiché.
export function preparerMessage({
  nomF,
  prenomF,
  email,
  telephone,
  sujet,
  message,
}) {
  const tel = telephone.replace(/\D/g, "");

  if (tel.length !== 10) {
    return {
      erreur: "Le numéro de téléphone doit comporter 10 chiffres.",
    };
  }

  return {
    data: {
      nom: capitaliser(nomF),
      prenom: capitaliser(prenomF),
      email,
      telephone: tel,
      sujet,
      message,
    },
  };
}
