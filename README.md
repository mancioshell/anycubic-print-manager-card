# Anycubic Print Manager Card

**0.1.0-beta.3** · Home Assistant dashboard · [Italiano](README.it.md)

Plan a print, review filament and drying settings, manage the local library and monitor an active reservation. One card per printer. Italian and English labels follow your Home Assistant language.

![Dashboard with primary ACE and a dedicated power switch](docs/preview-en.png)

## Offline demo

Download the source and open [demo/index.html](demo/index.html) in a browser with the adjacent `dist` folder. No server or login is required. Try the switches in the toolbar to change hardware, theme and language. This simulator uses fictional data in memory. Selecting a file uses its name and size with simulated metadata. It has no connection to a printer or to Home Assistant. Changing the demo settings resets the simulation.

## Install through Marketplace (HACS)

In **Settings → Marketplace**, connect GitHub and add `mancioshell/anycubic-print-manager-card` as a custom dashboard repository. Open **Anycubic Print Manager Card**, enable beta versions if needed, select the tagged beta and download it. Install the companion integration first. Reload the browser and select the Print Manager sensor in the card editor. In storage mode the resource is registered automatically.

Use only one installation method. This repository is available as a custom source. An automatic catalog listing is separate.

## Install from source

1. Set up [Anycubic Print Manager](https://github.com/mancioshell/ha-anycubic-print-manager) first. Use a Home Assistant 2026.12+ administrator account. Check that the selected printer has a Print Manager sensor with `apm_api: 1`.
2. Copy [dist/anycubic-print-manager-card.js](dist/anycubic-print-manager-card.js) to `<config>/www/`. Add `/local/anycubic-print-manager-card.js?v=0.1.0-beta.3` as a JavaScript module in dashboard resources. Reload the page. Register the resource only once.
3. Add **Anycubic Print Manager** in the dashboard editor. Select the corresponding status sensor. Optionally enter a display title.

```yaml
type: custom:anycubic-print-manager-card
entity: sensor.example_print_manager
```

The [dashboard packaging guide](https://contributors.home-assistant.io/marketplace/guides/dashboard/) explains the distribution layout.

## What changes with your hardware

- External spool hides ACE controls. A primary ACE shows four slots. Verify filament and quantity even if a percentage is available. The manager compares material, slot and nozzle before submitting.
- A dedicated switch enables a power-on schedule. Optional shutdown is separate from the five default-on print options. A linked camera opens Home Assistant's more-info dialog.
- If the G-code contains valid bed coordinates, a diagram shows the declared footprint. Always inspect the actual toolpath in the slicer.
- Bookings use the Home Assistant time zone. A print-from time is the earliest permitted start. A separate confirmation is required for every submission. Cancelling a pending reservation cannot stop a physical job.

The card only talks to Home Assistant. It sends a multipart upload to the authenticated file endpoint, passes the returned temporary ID to the manager and uses the manager actions for all other operations. The card stores no credentials.

## Development

Use Node.js 24 or newer. Run `npm run build` then `npm test`. Build and tests use Node built-ins. Commit `src/` and the regenerated `dist/` file together. Check the [mobile preview](docs/mobile-it.png) and the simulator at different widths. The production card has no external runtime dependencies.

[GPL-3.0-only](LICENSE). Independent community project.
