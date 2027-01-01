# Contributing to Anycubic Print Manager Card

Start a [discussion](https://github.com/mancioshell/anycubic-print-manager-card/discussions) for setup help or use the [issue forms](https://github.com/mancioshell/anycubic-print-manager-card/issues/new/choose) for a bug or feature. Check the [roadmap](ROADMAP.md) first. The [integration](https://github.com/mancioshell/ha-anycubic-print-manager) handles device control and persistence.

## Try a change

Use Node.js 24 or newer. From a clean checkout run

```sh
npm run build:demo
npm test
```

Open `demo/index.html` locally. Test both languages, narrow and wide layouts, light and dark modes and the two hardware profiles. Try the sample review and simulated completion. Keep the demo offline-capable. Verify that only the document and local scripts load. Never send selected files over the network. Include the rebuilt `dist/` bundle when editing card source.

## Send a pull request

Describe the problem, your change, what you tested and what remains unverified. Distinguish simulator, mocked and supervised hardware results. Add regression tests, preserve English and Italian text and link related issues. Mention any dependency on a specific version of the companion project.

Review the patch before submitting. Use synthetic examples only. Keep print files, tokens, local addresses, device identifiers, camera footage and raw diagnostics private. Follow [SECURITY.md](SECURITY.md) for sensitive reports.
