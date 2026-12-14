# Lingo Web

Official landing page for [Lingo](https://lingo.ink), the AI in-game chat translation client for Windows and macOS.

The site mirrors the client's 1.0 "Arena HUD" design language: the same azure token set and logo, local system fonts, and a port of the client's looping translation demo, style picker and replayable tutorial.

## Stack

- React 19 + TypeScript + Vite 6
- Tailwind CSS 4 (utilities) on top of a token-based stylesheet in `src/index.css`
- CSS and native browser animations
- react-i18next / i18next with `zh`, `en` and `ru` copy in `src/i18n`
- lucide-react icons

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run lint
npm run build
npm run preview
```

## Release data

- `src/lib/constants.ts` holds the bundled client version (`APP_VERSION`), release date and stable download aliases.
- `public/releases/latest-web.json` is the bundled copy of the public release manifest. At build time the website workflow refreshes it from the Tencent COS mirror. The page ignores any manifest older than `APP_VERSION` so it never advertises a superseded release.
- The client screenshots in `src/assets/screens` were captured from the 1.0.0 build in all three UI languages.

## Artwork

`src/assets/backdrops`, `src/assets/games/dota2-cover.jpg` and `src/assets/icons` are derived from the Dota 2 asset pack (Valve promotional art, Liquipedia map renders and item icons). They are used for illustration only and credited in the footer; confirm licensing before reusing them elsewhere.

## Deployment

[Publish Lingo website](.github/workflows/deploy.yml) builds the site once and
publishes it to EdgeOne Makers (project `lingo-ink`) and the GitHub Pages backup.
EdgeOne serves [lingo.ink](https://lingo.ink) and [www.lingo.ink](https://www.lingo.ink).

- Push to `main` to publish the official site. Both deployment jobs use the same
  Pages artifact. EdgeOne omits the Pages-only `CNAME` and adds a content digest
  at `/edgeone-build.txt`. The job checks this digest on both production hosts.
- Every six hours the workflow refreshes the COS download manifest. Scheduled
  runs skip the EdgeOne upload when the deployed content digest matches.
- To republish after a failure, run the workflow on `main` from GitHub Actions.
  For a lasting rollback, revert the change on `main`. A manual rollback in
  Makers can be overwritten by the next scheduled sync.
- Keep `EDGEONE_API_TOKEN` in the `edgeone-production` GitHub environment,
  restricted to the `main` branch. To rotate it, replace the environment secret,
  verify a manual run, then revoke the old token in Makers.
- The separate Tencent server mirror is managed by the client repository's
  `deploy-tencent-website.yml` workflow.
