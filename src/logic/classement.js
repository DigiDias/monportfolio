// Seul le nom long du PSG est abrégé à l'écran. Les autres équipes restent inchangées.
export function nomEquipe(equipe) {
  return equipe === "Paris Saint-Germain" ? "PSG" : equipe;
}
