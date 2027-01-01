# Working on Anycubic Print Manager Card

This repository contains the Lovelace card and its public simulator. The [Home Assistant integration](https://github.com/mancioshell/ha-anycubic-print-manager) owns the job lifecycle and device controls. Read [its action contract](https://github.com/mancioshell/ha-anycubic-print-manager/blob/main/docs/architecture.md) when changing service payloads.

## Build and verify

- Use Node.js 24 or newer. From the repository root run `npm run build` then `npm test`. The build and tests use Node built-ins. CI rebuilds and checks `git diff --exit-code -- dist` against the committed bundle, then runs the Marketplace plugin check.
- Edit `src/shared.js` for helpers and labels, `src/views.js` for HTML, `src/card.js` for state and HA actions, `src/camera.js` for video lifecycle and `src/card.css` for layout. Add new modules to `build.mjs` in dependency order. Regenerate and commit `dist/anycubic-print-manager-card.js` with source changes. Never edit the bundle by hand.
- Add a test under `tests/` for each regression. Check the simulator in English and Italian on a narrow phone and a desktop in both themes. Exercise the external spool and ACE configurations, a file selection, review, queue, cancellation and reset. Verify that long filenames wrap and user strings are escaped.
- Keep both locales in sync. Home Assistant owns the `preview` property. Test both values and editor previews. Preserve typed values during telemetry updates and ignore late responses after the user, printer or connection changes.

## Interfaces and simulation

- Use the selected manager sensor and its advertised capabilities. Keep the three start modes. Power controls require a dedicated switch. An estimate of completion is informational. Require a fresh review for queued and historical jobs. Never retry a write automatically.
- Reuse the upstream viewer only after an explicit request and release it on close, page hide, disconnect and account or printer changes. External cameras must be selected explicitly. Keep credentials and session information out of storage, logs and examples.
- Keep `demo/` entirely simulated. Retain the restrictive content security policy, in-memory fixtures, local file name and size handling, and disabled live camera. Never connect to Home Assistant, Cloud, real printers or analytics. Commit only synthetic demo data and recordings.
- Run `npm run build:demo` to stage the public site under `_site/`. Inspect the allowlisted output. The Pages workflow publishes this folder from main. Do not commit generated site files. Test the relative paths under a project subdirectory and keep `demo/index.html` usable offline.

## Delivery

Update both READMEs when changing visible behavior. Preserve credit to the upstream integration and player. Keep card and integration versions independent. When a release is requested, match the tag to `package.json` and attach the tested JavaScript bundle. A demo or documentation change alone does not require a new card release. Use the existing contributor Git identity and keep private HA details out of issues and commits.
