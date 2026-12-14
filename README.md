# Portfolio de Sammy Gouljiar

Site personnel en React et Bootstrap : présentation, services, réalisations, outils métier (TVA, distances, classement) et formulaire de contact.

## Stack

- React 19, React Router 7, Bootstrap 5, Sass
- API Express dans `backend/` (contact Mailjet, classement, adresses)
- Tests : Jest et Testing Library, fournis avec Create React App

## Prérequis

- Node.js 22
- npm

## Installation

```bash
npm ci
```

Le backend lit ses secrets dans `backend/.env`. Le modèle sans valeur est `backend/.env.example`.

En développement, le front proxyfie `/api` vers `http://localhost:5000` (`proxy` dans `package.json`).

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm start` | Serveur de développement |
| `npm run build` | Build de production dans `build/` |
| `npm test` | Tests en mode interactif |
| `npm run test:ci` | Tests une seule fois |
| `npm run lint` | ESLint sur `src/` |

Lancer l'API depuis la racine, une fois `backend/.env` renseigné :

```bash
node backend/app.js
```

`backend/package.json` ne déclare pas encore Express ni dotenv : ces modules sont installés à la racine. La CI (`.github/workflows/ci.yml`) exécute le lint, les tests et le build du front.

## Refonte en cours

L'audit, le plan et le protocole responsive sont dans `docs/refonte/`. Les règles du projet sont dans `agent.md`.
