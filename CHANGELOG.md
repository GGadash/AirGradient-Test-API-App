# Changelog

## v2.4.0-rc.2 — 24 December 2026

- Pin Checks to Ubuntu 24.04, which supports both Python 3.9 and 3.14; Ubuntu 26.04 lacks the Python 3.9 package.
- Restore the supplementary Pages workflow after GitHub disabled it for inactivity.
- Keep the six-device map features and actual-data screenshots from rc.1; no UI or API behavior changes.

## v2.4.0-rc.1 — 24 December 2026

- Publish refreshed setup/help/wiki content and a screenshot gallery for both editions.

- Add a persistent upper-right main-map toggle between existing detailed labels and PM2.5 circles. Keep the same current/hourly source and raw/corrected basis; restore the previous parameter when returning to detailed mode.
- Reuse approved circle rings and overlap behaviour in the main app, with paging for large custom groups; clarify the supplementary GitHub link in bold.

- Apply approved overlap spreading to the supplementary map: newest measurement in front, hover/tap/keyboard expansion, original-location lines and mobile popup recovery. Pause automatic reloads during inspection.
- Move the device/API navigation paragraph into the existing introductory notice immediately after the testing/demo disclaimer.

- Apply approved option B to supplementary map circles: 48 px diameter, 10 px AQI-SL PM2.5 rings, visible legend and CEA source; preserve status fills and distinguish concentrations from AQI.

- Add CEA - Test Device (218382, Open Air O-1PST) first; preserve the previous five in slots 2–6 and migrate saved settings.
- Keep its API name AQ10 CEA unchanged in original records.
- Add prominent jump links and always-visible, line-separated full public API URLs in both editions.
- Update current guides/wiki, fix Markdown link spacing, and use a three-column desktop layout for six cards.

## v2.3.0-rc.2 — 17 September 2026

- Show compact parameter/value lists in clicked map popups and every device card in both editions, keeping PM2.5/AQI as the headline.
- Include PM1/2.5/10, particle count, CO2, NO2, O3, temperature, humidity, pressure and all additional returned measurements.
- Explain unsupported (N/A), no-data (N/D) and unreported/unknown-support (—) states; keep zeros, negative warnings and unknown units.
- Remove separate NO2/O3 highlighting in cards and fix main-map clicks so the popup stays open after device selection.
- Update user guides, local/published wiki and regression coverage.
- Use “Air Quality Data” in relevant app, documentation and wiki headings.

## v2.3.0-rc.1 — 17 September 2026

- Add ESYair Pro (196780) first; keep the existing four in slots 2–5 across both editions.
- Display NO2/O3 in ppb, raw electrode signals in mV when supplied, and preserve negative/zero/missing readings without fabricating data.
- Migrate saved devices and preferences; move the non-gas Max replacement control to slot 3.
- Update responsive layouts, parameter guides, demo disclaimers and licensing/credits.
- Publish the GitHub wiki and include its source pages in the repository and release ZIP.

## 2.2.0-rc.2 — 2026-09-13

- Placed the supplementary device map before the published readings and clarified section titles.
- Kept the top main-release button and added the full release URL as a wrapping text link at the very bottom.
- Added GDTT-style GitHub funding configuration: Ko-fi `gadash` and this project's dedicated support URL.
- Added optional support details to the website, guides, release notes, and portable package.


## 2.2.0-rc.1 — 2026-09-13

- Kept the Python + localhost app as the main product; corrected a leftover README.txt reference and added a link to the supplementary website.
- Added a separately maintained, clearly labelled GitHub Pages preview for the four default public devices, with raw PM2.5, returned fields, original records, and a world outline map.
- Added nominal 15-minute GitHub Actions collection with per-device original timestamps, unavailable/stale/error labels, and validated retention on collection failure. No private tokens or external hosting account required.
- Documented the supplementary page's limitations and recommended the main local app for fuller API testing and on-demand requests.
- Preserved AirGradient public-data attribution under CC BY-SA 4.0, separate from MIT-0 for original code/docs.
- Added regression checks and included all supplementary source in the release ZIP. Generated measurement snapshots remain outside Git source and the downloadable release.


## 2.1.0-rc.1 — 2026-09-13

- Prepared the first GitHub release as a release candidate.
- Added Python installation steps, official download links, and the internet requirement to the user guide and top-level `START_HERE.md`.
- Added MIT No Attribution (MIT-0), plain-language permission summaries, and third-party notices. Author credit is optional and welcome.
- Added setup/license information in the app and dedicated GitHub release notes.

### Changes prepared on 2026-09-12

- Renamed the supplied AirGradient Max Atlas v2.1 project to **AirGradient Test API App**.
- Renamed the HTML entry file and updated the page title, metadata, launcher, API client/server header, user agent, browser preference key, and browser tool name.
- Renamed the optional port setting to `AIRGRADIENT_TEST_API_PORT` (default: `8765`).
- Converted the original README to Markdown and added development and release instructions.
- Added Git exclusions, line-ending rules, automated checks, and a portable ZIP builder with SHA-256 checksums.
- Preserved the four default devices, API behavior, and original attribution.

Saved browser preferences under the former app name are not migrated. The original package's device-selection measurements are historical notes, not new measurements taken for this release.
