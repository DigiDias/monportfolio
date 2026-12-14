// Vérifie l'absence de défilement horizontal sur Services et Portfolio.
// Prérequis : le build servi sur http://127.0.0.1:4173
// Usage : node scripts/mesurer-debordement.mjs
import { spawn } from "node:child_process";

const PORT = 9333;
const PAGES = ["/services", "/portfolio"];
const LARGEURS = [375, 768, 1440];

function attendre(ms) {
  return new Promise((resoudre) => setTimeout(resoudre, ms));
}

const chrome = spawn(
  "google-chrome",
  [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    `--remote-debugging-port=${PORT}`,
    "--user-data-dir=/tmp/chrome-mesure-debordement",
  ],
  { stdio: "ignore" }
);

let identifiant = 0;

async function pret() {
  for (let i = 0; i < 40; i += 1) {
    try {
      const reponse = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (reponse.ok) {
        return;
      }
    } catch {
      await attendre(150);
    }
  }
  throw new Error("Chrome n'a pas ouvert le port de débogage");
}

function session(urlSocket) {
  const socket = new WebSocket(urlSocket);
  const enAttente = new Map();
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && enAttente.has(message.id)) {
      enAttente.get(message.id)(message);
      enAttente.delete(message.id);
    }
  });
  return new Promise((resoudre, rejeter) => {
    socket.addEventListener("open", () => {
      resoudre({
        envoyer(methode, params = {}) {
          const id = (identifiant += 1);
          return new Promise((ok) => {
            enAttente.set(id, ok);
            socket.send(JSON.stringify({ id, method: methode, params }));
          });
        },
        fermer() {
          socket.close();
        },
      });
    });
    socket.addEventListener("error", () => rejeter(new Error("socket")));
  });
}

async function mesurerPage(chemin, largeur) {
  const cree = await fetch(
    `http://127.0.0.1:${PORT}/json/new?${encodeURIComponent(`http://127.0.0.1:4173${chemin}`)}`,
    { method: "PUT" }
  );
  const onglet = await cree.json();
  const cdp = await session(onglet.webSocketDebuggerUrl);
  await cdp.envoyer("Emulation.setDeviceMetricsOverride", {
    width: largeur,
    height: 1600,
    deviceScaleFactor: 1,
    mobile: largeur < 800,
  });
  await cdp.envoyer("Page.enable");
  await cdp.envoyer("Page.reload", { ignoreCache: true });
  await attendre(1200);
  const resultat = await cdp.envoyer("Runtime.evaluate", {
    expression: `JSON.stringify({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
      body: document.body.scrollWidth
    })`,
    returnByValue: true,
  });
  cdp.fermer();
  await fetch(`http://127.0.0.1:${PORT}/json/close/${onglet.id}`);
  return JSON.parse(resultat.result.result.value);
}

try {
  await pret();
  let echec = false;
  for (const chemin of PAGES) {
    for (const largeur of LARGEURS) {
      const mesure = await mesurerPage(chemin, largeur);
      const debordement = mesure.scroll - mesure.client;
      if (debordement > 0) {
        echec = true;
      }
      console.log(
        `${chemin} ${largeur}px scroll=${mesure.scroll} client=${mesure.client} debordement=${debordement}`
      );
    }
  }
  if (echec) {
    process.exitCode = 1;
  }
} finally {
  chrome.kill();
}
