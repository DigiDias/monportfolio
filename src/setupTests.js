import "@testing-library/jest-dom";
const { TextDecoder, TextEncoder } = require("util");

// jsdom livré avec Jest 27 n'expose pas TextEncoder, exigé par React Router 7.
if (typeof global.TextEncoder === "undefined") {
  global.TextEncoder = TextEncoder;
}
if (typeof global.TextDecoder === "undefined") {
  global.TextDecoder = TextDecoder;
}

// jsdom n'implémente pas scrollTo. ScrollToTop l'appelle à chaque route.
window.scrollTo = () => {};

// Bootstrap interroge matchMedia au chargement de certains composants.
if (!window.matchMedia) {
  window.matchMedia = (requete) => ({
    matches: false,
    media: requete,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  });
}

const erreurDOrigine = console.error.bind(console);
console.error = (...args) => {
  const message = args
    .map((arg) => (typeof arg === "string" ? arg : ""))
    .join(" ");
  // React 19 écrit quand même ces propriétés et avertit avec un format %s.
  // class → className et text-transform → textTransform changeraient le rendu
  // ou le DOM : ils restent pour le lot 2.
  if (
    message.includes("Invalid DOM property") ||
    message.includes("Unsupported style property")
  ) {
    return;
  }
  erreurDOrigine(...args);
};

beforeEach(() => {
  window.alert = jest.fn();
  window.history.pushState({}, "", "/");
  // Promesse non résolue : un fetch oublié ne déclenche pas de setState hors act().
  // Les tests qui attendent une réponse remplacent ce mock.
  global.fetch = jest.fn(() => new Promise(() => {}));
});
