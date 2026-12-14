// Mêmes formules que l'écran : un champ vide ou non numérique donne un résultat vide.
export function calculerTva({ taux, montantHT, txMarge }) {
  const montantHTNumber = Number(montantHT.replace(",", ".").replace("€", ""));
  const tauxNumber = Number(taux);
  const txMargeNumber = Number(txMarge.replace(",", ".").replace("%", ""));

  const montantTTC =
    tauxNumber && montantHTNumber
      ? montantHTNumber * (1 + tauxNumber / 100)
      : 0;

  const coefficient =
    txMargeNumber && tauxNumber
      ? (1 + tauxNumber / 100) / (1 - txMargeNumber / 100)
      : "";

  const ttc = coefficient ? (100 * coefficient).toFixed(2) : "";
  const HT = coefficient ? (ttc / (1 + tauxNumber / 100)).toFixed(2) : "";
  const marge = HT ? (HT - 100).toFixed(2) : "";

  return {
    montantHTNumber,
    tauxNumber,
    txMargeNumber,
    montantTTC,
    coefficient,
    ttc,
    HT,
    marge,
  };
}
