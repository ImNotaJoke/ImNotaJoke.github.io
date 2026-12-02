# Sulivan Cerdan — Portfolio

Portfolio personnel développé avec **React 19**, **TypeScript** et **Vite**.

## Architecture

- `src/components/` — Composants d'interface réutilisables (en-tête, pied de page, cartes projets, index GitHub)
- `src/layouts/` — Structure commune des pages (`MainLayout`)
- `src/pages/` — Pages applicatives (`Home`, `About`, `Projects`, `Contact`) et conformité légale (`LegalNotice`, `PrivacyPolicy`)
- `src/locales/` — Système d'internationalisation FR / EN sans dépendance lourde
- `src/data/` — Données structurées du profil, compétences, parcours et projets
- `src/hooks/` — Hook `useGitHubRepos` avec mise en cache `localStorage` (TTL 20 min)
- `src/styles/` — Système de design éditorial basé sur variables CSS (`tokens.css`, `base.css`, `layout.css`, `pages.css`)

## Commandes

```bash
npm install
npm run dev      # Serveur de développement
npm run lint     # Vérification ESLint
npm run build    # Vérification TypeScript + build de production
```
