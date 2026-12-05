# Saltline

A browser-based first-person terminal breach game. The environment, geometry, materials, and sound are generated in the browser.

## Development

Requires Node.js 20 or newer.

```sh
npm install
npm run check
npx playwright install chromium
npm run test:smoke
npm run build
npm run preview
```

The production build is written to `dist/`. GitHub Pages deploys this build after syntax checks and browser smoke tests pass.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the migration boundaries and staged plan for decomposing the bundled runtime.
