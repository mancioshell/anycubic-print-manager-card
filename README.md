# Anycubic Print Manager Card

**0.2.0-beta.1** · Home Assistant dashboard · [Italiano](README.it.md)

Plan a print, review filament and drying settings, manage the local library and monitor an active reservation. One card per printer. Italian and English labels follow your Home Assistant language.

![Dashboard with primary ACE and a dedicated power switch](docs/preview-en.png)

## Offline demo

Download the source and open [demo/index.html](demo/index.html) in a browser with the adjacent `dist` folder. No server or login is required. Try the switches in the toolbar to change hardware, theme and language. This simulator uses fictional data in memory. Selecting a file uses its name and size with simulated metadata. It has no connection to a printer or to Home Assistant. Changing the demo settings resets the simulation.

## Acknowledgements and camera support

Thanks to [ljschmitt](https://github.com/ljschmitt) and the [Anycubic Cloud contributors](https://github.com/ljschmitt/hass-anycubic_cloud_v3/graphs/contributors) for the [Home Assistant integration](https://github.com/ljschmitt/hass-anycubic_cloud_v3) and [Anycubic Cloud Card](https://github.com/ljschmitt/hass-anycubic_card). Their work provides account access, MQTT, printer and ACE telemetry, device controls, G-code parsing, cloud upload and the live video player. Print Manager adds local storage, scheduling, cost estimates and a supervised queue. Both Print Manager repositories are independent community projects.

The camera button uses the player bundled with Anycubic Cloud. No standalone Cloud Card installation is required. Choose **Anycubic Cloud** to start a session over HTTPS or localhost. The upstream player handles the authenticated session and connects to the video provider. Closing the dialog, hiding the page or switching to the external camera removes the player. No camera credentials are saved by Print Manager. Playback depends on the model, firmware, network and upstream frontend. The player interface can change with upstream releases.

An optional Home Assistant `camera.*` entity can be selected in the integration options or with `external_camera` in the card editor. The card setting takes precedence. Choose **External camera** to open its native dialog. Set `hide_cloud_camera: true` to hide the Cloud choice. No unrelated camera is selected automatically.

## Planning and activity in 0.2.0-beta.1

Use both Print Manager packages at this version to enable all features. The dashboard demo uses fictional values and disables live video.

- **Finish by** works backwards from the print estimate, drying and five minutes for connection. Delays remain possible. Review the timeline before confirming.
- **Hold in queue** saves up to 25 plans per printer in preparation-time order. Only one job can be armed. In **Activity**, clear the bed, review a queued plan, adjust past times and confirm. No automatic chaining or replay. The last 100 outcomes include cancellations and interrupted jobs. Reusing settings always requires a new review.
- Set pre-drying minutes for each material in the integration options. Zero disables its automatic duration. Opt in on each job. The shortest matching ACE preset must cover pre-drying, printing and a 60-minute reserve. Humidity is informational.
- Configure price per kg, price per kWh and average watts in the integration or edit them in **Print options**. Zero leaves a value unspecified. The estimate uses slicer grams and average power across pre-drying and printing. The total requires both components. After completion a continuous W sensor can replace estimated energy with a sample-based calculation over the managed cycle, including cooling when monitored. Filament remains an estimate.
- Preparation, detected print activity, completion and errors update a persistent notification and the optional notify entity. Use the `anycubic_print_manager_job` event for further automation.

## Install through Marketplace (HACS)

In **Settings → Marketplace**, connect GitHub and add `mancioshell/anycubic-print-manager-card` as a custom dashboard repository. Open **Anycubic Print Manager Card**, enable beta versions if needed, select the tagged beta and download it. Install the companion integration first. Reload the browser and select the Print Manager sensor in the card editor. In storage mode the resource is registered automatically.

Use only one installation method. This repository is available as a custom source. An automatic catalog listing is separate.

## Install from source

1. Set up [Anycubic Print Manager](https://github.com/mancioshell/ha-anycubic-print-manager) first. Use a Home Assistant 2026.12+ administrator account. Check that the selected printer has a Print Manager sensor with `apm_api: 1`.
2. Copy [dist/anycubic-print-manager-card.js](dist/anycubic-print-manager-card.js) to `<config>/www/`. Add `/local/anycubic-print-manager-card.js?v=0.2.0-beta.1` as a JavaScript module in dashboard resources. Reload the page. Register the resource only once.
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

For file management the card sends a multipart upload to the authenticated file endpoint, passes the returned temporary ID to the manager and uses the manager actions for all other operations. The card stores no credentials.

## Development

Use Node.js 24 or newer. Run `npm run build` then `npm test`. Build and tests use Node built-ins. Commit `src/` and the regenerated `dist/` file together. Check the [mobile preview](docs/mobile-it.png) and the simulator at different widths. The optional video feature loads the upstream bundle on demand.

[GPL-3.0-only](LICENSE). Independent community project.
