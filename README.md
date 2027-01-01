# Anycubic Print Manager Card

[![Release](https://img.shields.io/github/v/release/mancioshell/anycubic-print-manager-card?include_prereleases&label=beta)](https://github.com/mancioshell/anycubic-print-manager-card/releases) [![Checks](https://github.com/mancioshell/anycubic-print-manager-card/actions/workflows/checks.yml/badge.svg?branch=main)](https://github.com/mancioshell/anycubic-print-manager-card/actions/workflows/checks.yml) [![GPL-3.0](https://img.shields.io/github/license/mancioshell/anycubic-print-manager-card)](https://github.com/mancioshell/anycubic-print-manager-card/blob/main/LICENSE) [![Card asset downloads](https://img.shields.io/github/downloads/mancioshell/anycubic-print-manager-card/total?label=card%20downloads)](https://github.com/mancioshell/anycubic-print-manager-card/releases)

Plan a Kobra S1 print from your Home Assistant dashboard. Review the file, ACE slot, drying time and estimated cost before you confirm.

**[Try the interactive demo](https://mancioshell.github.io/anycubic-print-manager-card/?lang=en)** · [Integration](https://github.com/mancioshell/ha-anycubic-print-manager) · [Roadmap](ROADMAP.md) · [Discussions](https://github.com/mancioshell/anycubic-print-manager-card/discussions) · [Italiano](README.it.md)

<!-- ha-marketplace:exclude-start -->

[![Open the card in Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=mancioshell&repository=anycubic-print-manager-card&category=plugin)

Custom repository · Enable pre-releases. Install Anycubic Cloud first, then Print Manager and finally the optional card.

<!-- ha-marketplace:exclude-end -->

## Try it without a printer

Open the [simulator](https://mancioshell.github.io/anycubic-print-manager-card/?lang=en), choose **Review print** and confirm the sample booking. Use the simulation controls to step through preparation, printing and completion. You can also hold a second file in the queue. The simulator runs in memory using fictional data. Selected files stay in your browser and live video is disabled.

[![Kobra S1 with ACE and a dedicated power switch. Open the interactive demo.](docs/preview-en.png)](https://mancioshell.github.io/anycubic-print-manager-card/?lang=en)

<details>
<summary>Watch a simulated print from booking to history (GIF)</summary>

![Review, booking, preparation, progress and completed job](docs/walkthrough.gif)

</details>

To try it offline, open `demo/index.html` in the extracted repository with the adjacent `dist` folder. File selection reads the name and size. Other metadata is simulated. Changing language or hardware resets the example.

## Compatibility and test coverage

| Component | Beta support |
| --- | --- |
| Home Assistant | 2026.12+ with an administrator account. Installation and read-only previews verified on Container 2026.12.3. |
| Print Manager | Integration **0.2.0-beta.1** with card **0.2.0-beta.2**. |
| [Anycubic Cloud by ljschmitt](https://github.com/ljschmitt/hass-anycubic_cloud_v3) | Required. Print submission is enabled only on **0.5.7-beta.2** and **0.5.7-beta.5**. |
| Kobra S1 | Firmware 2.7.3.7 on the reference setup. A complete supervised print with this manager is still pending. |
| Filament | Single material, external spool or one primary ACE with slots 1–4. Reference setup uses ACE 2 Pro. |
| Camera | Cloud viewer tested with simulated sessions. Live video needs hardware verification. Optional external Home Assistant camera. |

## Acknowledgements and camera support

Thanks to [ljschmitt](https://github.com/ljschmitt) and the [Anycubic Cloud contributors](https://github.com/ljschmitt/hass-anycubic_cloud_v3/graphs/contributors) for the [Home Assistant integration](https://github.com/ljschmitt/hass-anycubic_cloud_v3) and [Anycubic Cloud Card](https://github.com/ljschmitt/hass-anycubic_card). Their work provides account access, MQTT, printer and ACE telemetry, device controls, G-code parsing, cloud upload and the live video player. Print Manager adds local storage, scheduling, cost estimates and a supervised queue. Both Print Manager repositories are independent community projects.

The camera button uses the player bundled with Anycubic Cloud. No standalone Cloud Card installation is required. Choose **Anycubic Cloud** to start a session over HTTPS or localhost. The upstream player handles the authenticated session and connects to the video provider. Closing the dialog, hiding the page or switching to the external camera removes the player. No camera credentials are saved by Print Manager. Playback depends on the model, firmware, network and upstream frontend. The player interface can change with upstream releases.

An optional Home Assistant `camera.*` entity can be selected in the integration options or with `external_camera` in the card editor. The card setting takes precedence. Choose **External camera** to open its native dialog. Set `hide_cloud_camera: true` to hide the Cloud choice. No unrelated camera is selected automatically.

## Planning and activity in 0.2.0-beta.2

Pair this card with Print Manager integration 0.2.0-beta.1 for all features. The dashboard demo uses fictional values and disables live video.

- Choose **Now**, **Power on at** (with a dedicated switch) or **Print from**. The review still shows the estimated finish time.
- **Hold in queue** saves up to 25 plans per printer in preparation-time order. Only one job can be armed. In **Activity**, clear the bed, review a queued plan, adjust past times and confirm. No automatic chaining or replay. The last 100 outcomes include cancellations and interrupted jobs. Reusing settings always requires a new review.
- Set pre-drying minutes for each material in the integration options. Zero disables its automatic duration. Opt in on each job. The shortest matching ACE preset must cover pre-drying, printing and a 60-minute reserve. Humidity is informational.
- Configure price per kg, price per kWh and average watts in the integration or edit them in **Print options**. Zero leaves a value unspecified. The estimate uses slicer grams and average power across pre-drying and printing. The total requires both components. After completion a continuous W sensor can replace estimated energy with a sample-based calculation over the managed cycle, including cooling when monitored. Filament remains an estimate.
- Preparation, detected print activity, completion and errors update a persistent notification and the optional notify entity. Use the `anycubic_print_manager_job` event for further automation.

<!-- ha-marketplace:exclude-start -->

## Install through Marketplace (HACS)

In **Settings → Marketplace**, connect GitHub and add `mancioshell/anycubic-print-manager-card` as a custom dashboard repository. Open **Anycubic Print Manager Card**, enable beta versions if needed, select the tagged beta and download it. Install the companion integration first. Reload the browser and select the Print Manager sensor in the card editor. In storage mode the resource is registered automatically.

Use only one installation method. This repository is available as a custom source. An automatic catalog listing is separate.

<!-- ha-marketplace:exclude-end -->

## Install from source

1. Set up [Anycubic Print Manager](https://github.com/mancioshell/ha-anycubic-print-manager) first. Use a Home Assistant 2026.12+ administrator account. Check that the selected printer has a Print Manager sensor with `apm_api: 1`.
2. Copy [dist/anycubic-print-manager-card.js](dist/anycubic-print-manager-card.js) to `<config>/www/`. Add `/local/anycubic-print-manager-card.js?v=0.2.0-beta.2` as a JavaScript module in dashboard resources. Reload the page. Register the resource only once.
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

Use Node.js 24 or newer. Run `npm run build:demo` then `npm test`. The Pages workflow publishes the staged `_site/` directory on changes to the demo or bundle. Build and tests use Node built-ins. Commit `src/` and the regenerated `dist/` file together. Check the [mobile preview](docs/mobile-it.png) and the simulator at different widths. The optional video feature loads the upstream bundle on demand.

[GPL-3.0-only](LICENSE). Independent community project.

## Get help and contribute

Use [Discussions](https://github.com/mancioshell/anycubic-print-manager-card/discussions) for setup help and the [issue forms](https://github.com/mancioshell/anycubic-print-manager-card/issues/new/choose) for bugs or feature requests. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md) before sharing examples. Keep G-code, tokens, device IDs and raw diagnostics private.
