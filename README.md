# Spaceforce Squadron — Install & Build

Quick commands to run the project locally and produce a production bundle for online hosting.

Install dependencies:

```bash
npm run setup
```

Run development server (hot reload):

```bash
npm run dev
```

Build optimized production files:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

Serve the `dist` folder (static hosting):

```bash
npm run serve
```

Notes:

- `vite` provides a fast dev server and optimized production builds.
- `base: './'` in `vite.config.js` makes the build work when served from a subpath or GitHub Pages.
