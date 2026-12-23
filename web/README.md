# Air Quality Data — Supplementary GitHub Pages edition

**Version: v2.4.0-rc.2.** [Map screenshots and credits](../screenshots/README.md).

**The main product remains `serve.py` + `AirGradient-Test-API-App.html`.** This
website is a convenient, limited public preview and is not a replacement for it.

Visit [the supplementary page](https://ggadash.github.io/AirGradient-Test-API-App/).
For fuller API testing and on-demand requests, [get the main app](https://github.com/GGadash/AirGradient-Test-API-App/releases).
Visitors to the web preview need internet and a browser, but do not need Python.

The page shows **Air Quality Data map** first, followed by **Latest published Air Quality Data by
device**, then parameters and original records. The download button stays at the top; the
full main-release URL is also displayed as a text link at the very bottom.

## Data flow and limitations

GitHub Actions runs `scripts/build_pages.py`, fetches only the six public Location
IDs in `devices.json`, and publishes JSON and static assets to GitHub Pages.
Collection is scheduled every 15 minutes, off the top of the hour. GitHub may delay
or skip runs, and public-repository schedules can be disabled after 60 days without
repository activity. See [GitHub schedule documentation](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule).

The browser reloads the published JSON every five minutes and on the **Reload
published data** button. Neither action requests new readings from AirGradient.
The page displays measurement time, each record's successful collection time,
and the last attempted collection time in UTC. Readings older than 20 minutes and
collection gaps over 45 minutes are flagged. These are demonstration thresholds.
A failed request may retain an earlier validated record with its original times
and an explicit error. If there is no usable earlier record, it stays unavailable.

This edition has six fixed devices, raw PM2.5 and returned fields, a world outline,
and published JSON. It has no private token entry, authenticated hourly history,
custom device addition, corrected-PM selector, or AQI calculation. The main local
app provides fuller controls and reduces the extra publication delay; it does not
improve the underlying sensor accuracy. The page is not an official AirGradient app.

## Build and maintain

- `python scripts/build_pages.py`: collect public readings and build `dist/site/`.
- `python scripts/build_pages.py --offline`: build an unavailable-data page for offline CI; never deploy this mode.
- Preview the generated site with `python -m http.server 8780 --directory dist/site` and open `http://127.0.0.1:8780/`. This static preview command is only for the supplement; use `serve.py` for the main app.
- GitHub Pages publishing source is **GitHub Actions**. Run **Publish supplementary web preview** manually from the Actions tab if needed.
- Change `devices.json` only with verified public AirGradient locations/models; keep it aligned with the main app's six defaults.
- `dist/site/` and snapshots are generated artifacts, not committed source. The workflow publishes Pages artifacts without adding measurement commits to `main`.
- No Cloudflare account, extra hosting service, AirGradient secret, or public CORS proxy is used. GitHub Actions performs the upstream requests.

## Licensing

Original code/docs: **MIT No Attribution (MIT-0)**; reuse, changes, sharing, and sale
are allowed without required attribution. Optional author credit is welcome. No
share-alike obligation applies to original project code. No warranty.

Published AirGradient data: **CC BY-SA 4.0**, with source and contributor credit.
Records are grouped with status/collection metadata; measurements are not corrected
or resampled. This data license remains separate from MIT-0. See the
[provider's public-data notice](https://www.airgradient.com/documentation/kb/subprocessors),
[license terms](https://creativecommons.org/licenses/by-sa/4.0/),
[project license](../LICENSE), and [third-party notices](../THIRD_PARTY_NOTICES.md).

## Optional support

[Project Ko-fi link](https://ko-fi.com/s/3f1e7ff9a0) · [Gadash profile](https://ko-fi.com/gadash).
Support is voluntary. [Full support information](../SUPPORT.md).

## Six devices and gas readings

CEA - Test Device (218382) is first, followed by ESYair Pro (196780),
Sir Apollo Kagwa Road (172350),
BANTHI, LAMPHUN (189546), Sri Jayawardenepura Kotte (189917), and
Siththimaavaa Hingun (76611). NO2 and O3 appear in **ppb** when supplied by the API.
Missing readings stay unavailable. Negative readings are preserved and flagged;
zero or positive numbers alone do not establish accuracy. NOx indices and raw
electrode signals are different parameters.

**Testing and demo only.** Software, labels, calculations and source readings may
contain mistakes. This independent project tests AirGradient API connections;
check original records before relying on results.

[Project wiki](https://github.com/GGadash/AirGradient-Test-API-App/wiki) explains
devices, parameters, credits, licensing and optional support. Its source pages
are also included in the release's `wiki/` folder.

## Compact parameter lists

Click a map location to see a scrollable popup with PM2.5/AQI as the headline and
small parameter/value rows. Device cards show the same list: PM2.5, PM10, PM1,
particle count, CO2, NO2, O3, temperature, relative humidity and pressure, followed
by every additional measurement returned by the API. NO2 and O3 use the same
compact styling as the other fields. Original JSON and metadata remain available
in the details. The supplementary edition keeps its raw-PM2.5 headline and does
not calculate AQI. The main app labels raw/corrected PM2.5 separately; compact
rows retain the original API fields and units.

- **N/A**: known unsupported by this model (currently dedicated NO2/O3 on non-gas models).
- **N/D**: no usable reading in an expected or explicitly returned API field. This may mean a missing sample, null/invalid data or an endpoint limitation; a field's presence alone does not prove hardware support.
- **—**: not reported, and model support has not been established (for example, omitted pressure). Absence is not treated as proof of unsupported hardware.

A legend accompanies each list; hover a row for its explanation. Zero and negative
values remain unchanged; negative gas concentrations have a warning. Units are
shown when known, and unknown units are explicitly left unspecified. Stale and
retained readings keep their timestamp/status labels. Numerical compact values
use up to six decimal places; the raw JSON retains the original response.

## Air Quality Data: visible device API links

Use the Location ID in the main app’s Settings & devices to add a device.
Each link opens its current public JSON result.

- **CEA - Test Device** — ID 218382<br>
  [https://api.airgradient.com/public/api/v1/world/locations/218382/measures/current](https://api.airgradient.com/public/api/v1/world/locations/218382/measures/current)

- **ESYair Pro** — ID 196780<br>
  [https://api.airgradient.com/public/api/v1/world/locations/196780/measures/current](https://api.airgradient.com/public/api/v1/world/locations/196780/measures/current)

- **Sir Apollo Kagwa Road** — ID 172350<br>
  [https://api.airgradient.com/public/api/v1/world/locations/172350/measures/current](https://api.airgradient.com/public/api/v1/world/locations/172350/measures/current)

- **BANTHI, LAMPHUN** — ID 189546<br>
  [https://api.airgradient.com/public/api/v1/world/locations/189546/measures/current](https://api.airgradient.com/public/api/v1/world/locations/189546/measures/current)

- **Sri Jayawardenepura Kotte** — ID 189917<br>
  [https://api.airgradient.com/public/api/v1/world/locations/189917/measures/current](https://api.airgradient.com/public/api/v1/world/locations/189917/measures/current)

- **Siththimaavaa Hingun** — ID 76611<br>
  [https://api.airgradient.com/public/api/v1/world/locations/76611/measures/current](https://api.airgradient.com/public/api/v1/world/locations/76611/measures/current)

All six public links are listed separately; availability can change. CEA - Test
Device is the app display name for the API location currently named AQ10 CEA.

## Air Quality Data map: PM2.5 colour rings

The supplementary map uses the circle style: 48 px circles with 10 px
colour rings and white numbers. Centres stay teal, or brown for freshness and
collection issues. The number remains raw PM2.5 in µg/m³, not an AQI score.
The main app also offers a Detailed labels / PM2.5 circles toggle, using its own current/hourly data and raw/corrected settings. Its detailed-mode AQI controls remain available.

Colours follow [CEA's AQI-SL guideline v1.0](https://www.cea.lk/web/images/pdf/airqulity/AQI-SL_Calculation_Guideline_CEA.LK_V1.0.pdf):
**Table 10 / Breakpoint Table 3 (page 23)** for one-decimal PM2.5 and
**Table 4 (page 12)** for colours. Classification matches the displayed value
rounded to one decimal place; original API records are preserved.

| PM2.5 (µg/m³) | Ring colour |
|---|---|
| 0.0–25.2 | Green `#32CD32` |
| 25.3–50.2 | Yellow `#FFFF00` |
| 50.3–75.7 | Orange `#FF8C00` |
| 75.8–150.4 | Red `#FF0000` |
| 150.5–250.3 | Purple `#9400D3` |
| 250.4–400.3 | Maroon `#800000` |
| ≥400.4 | Custom very dark maroon `#400000` |

Missing, non-numeric and negative values use a neutral grey ring. Negative
readings remain visible rather than being replaced with zero. The dark-maroon
extension is a project choice, not an official colour specified in Table 4.
These rings are a concentration reference only: no official AQI or 24-hour
average is calculated. Retained readings keep their original timestamps and
status warnings; ring colours do not establish accuracy or freshness.


## Air Quality Data map: overlapping devices

The supplementary map places the device with the newest valid measurement
timestamp in front; a newer collection of an older record does not change its
priority. Missing/invalid timestamps and readings more than five minutes in the
future rank behind valid measurements. Ties use the configured device order.

A **+ count** marks overlapping circles. Hover for 0.3 seconds, tap, or use
Tab then Enter/Space to spread the group. Each circle has a line back to its
original location. The group stays open while selecting devices and reading
popups. **Show overlapping group** provides another way to open the first group.
Click empty map space, press Esc, or select **Collapse circles** to restore the
original positions. Dragging, zooming or resizing also resets the spread.

Closing a popup restores the map view so expanded circles remain visible on
small screens. Automatic five-minute reloads pause while a group or popup is
open; the manual reload button remains available. Actual coordinates, original
records, PM2.5 colour rings and freshness labels are preserved.
