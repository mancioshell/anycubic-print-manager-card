# Dashboard card roadmap

See the [integration roadmap](https://github.com/mancioshell/ha-anycubic-print-manager/blob/main/ROADMAP.md) for device support and scheduling. These ideas are open for discussion. The [release notes](https://github.com/mancioshell/anycubic-print-manager-card/releases) describe shipped features.

| Priority | Proposal | What a user should be able to do |
| --- | --- | --- |
| Next | Preflight checklist and an activity timeline | Identify which check blocked a job and whether a command was sent before considering a retry. |
| Next | Richer local library | Find files with filters and favorites, inspect slicer thumbnails when available and compare revisions. |
| Next | Camera compatibility | See separate status messages for offline devices, insecure browser contexts and missing upstream support. Keep the external camera selectable. |
| Later | Optional inventory | Compare required grams with known stock and review slot assignments when inventory is available. |
| Later | History, maintenance and cost views | Compare planned and observed consumption and review service intervals. Clearly label incomplete data. |
| Later | Energy-aware windows and printer overview | Review proposed start times, power constraints and independent queues on supported printers. |

## Design commitments

- Keep the scheduling choices focused on starting a job. Show estimated completion in the review.
- Keep a fresh confirmation for every queued print. The simulator must work without real hardware, accounts or uploaded files.
- Keep English and Italian text, dark and light themes, phone and desktop layouts and keyboard controls usable.

[Try the simulator](https://mancioshell.github.io/anycubic-print-manager-card/) and [suggest a change](https://github.com/mancioshell/anycubic-print-manager-card/discussions). A short description of the task, language and screen size helps us reproduce usability issues.
