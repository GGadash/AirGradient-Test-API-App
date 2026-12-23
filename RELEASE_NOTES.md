# AirGradient Test API App v2.4.0-rc.2

**Release candidate for testing and demonstration.** The Python + localhost app
remains the main version; the GitHub Pages site is a supplementary snapshot viewer.

## What changed

- **Publishing fix:** Checks now use Ubuntu 24.04 so both supported Python test versions can install. The supplementary Pages workflow was re-enabled after inactivity. This candidate supersedes rc.1 with the same app features and screenshots.

- **Six devices:** CEA - Test Device (218382, Open Air O-1PST) is first, followed
  by the previous five. Its original API name, AQ10 CEA, remains in raw records.
  Existing saved preferences migrate without losing the other devices.
- **Main-map toggle:** switch between Detailed labels and PM2.5 circles in the
  upper-right corner. Circles use the same main-app current/hourly records and
  raw/corrected setting. The previous parameter is restored in detailed mode.
- **PM2.5 rings:** 48 px circles with 10 px AQI-SL concentration rings in both
  editions. Colours follow CEA Table 10 / Breakpoint Table 3 and Table 4, including
  green through 25.2 and yellow from 25.3 µg/m³. The custom very dark maroon starts
  at 400.4. Numbers are concentrations, not AQI scores; no 24-hour average is computed.
- **Overlap controls:** hover, tap or use the keyboard to spread nearby circles,
  with lines back to their actual locations. Newest valid measurement is on top.
  Expanded groups stay selectable; large main-app groups support paging.
- **Clearer navigation:** all six API links are visible, one per line. The web
  setup prompt sits inside the introduction after the testing disclaimer.
- **Documentation and screenshots:** refreshed README, setup guide, local preview
  guide and wiki; four actual-reading map screenshots included in the source ZIP.

## Install and run

1. Install [Python](https://www.python.org/downloads/) (3.9+ compatibility; use a
   currently supported Python 3 release) and connect to the internet.
2. Download **AirGradient-Test-API-App-v2.4.0-rc.2.zip** from Assets and extract it.
3. Open a terminal in that folder. Run `py serve.py` on Windows or
   `python3 serve.py` on macOS/Linux. `python serve.py` also works when configured.
4. Open the exact localhost URL printed by Python. Keep the terminal open;
   Ctrl+C stops the server. Do not open the HTML file directly. No pip packages needed.

[Start here](https://github.com/GGadash/AirGradient-Test-API-App/blob/v2.4.0-rc.2/START_HERE.md) ·
[Full guide](https://github.com/GGadash/AirGradient-Test-API-App/blob/v2.4.0-rc.2/README.md) ·
[Screenshots](https://github.com/GGadash/AirGradient-Test-API-App/tree/v2.4.0-rc.2/screenshots) ·
[Wiki](https://github.com/GGadash/AirGradient-Test-API-App/wiki) ·
[Supplementary website](https://ggadash.github.io/AirGradient-Test-API-App/)

## Data and interpretation

During screenshot capture on 23 December 2026, CEA, ESYair and BANTHI returned
current data; IDs 172350, 189917 and 76611 returned HTTP 404. They remain configured. The main app reports
retrieval errors; the supplementary collector can retain older records with their
original timestamps and explicit warnings. Screenshots are examples captured at a
particular time, not a live status report. Positive readings do not prove accuracy.

Both editions list all returned measurements in cards and popups, including NO2
and O3 in ppb where provided. N/A means known unsupported, N/D means no usable
reading in an expected/returned field, and — means not reported or unknown support.
This independent test/demo can contain mistakes; consult original records.

## Validation and package

26 automated tests plus desktop/mobile browser checks cover device order,
preference migration, colour boundaries, missing values, circle/detailed modes,
raw/corrected and current/hourly inputs, overlap controls and touch popups.
The ZIP is allowlisted and verified against its manifest; an external SHA-256
checksum is supplied. No credentials, local server state or private handoff notes
are included. Historical releases remain available separately.

## Credits, license and optional support

Courtesy to AirGradient, its API team and the device owners who share data.
CEA supplies the AQI-SL reference; Leaflet and Natural Earth support the maps.
Original code/docs use **MIT No Attribution (MIT-0)**: use, change, share and sell
freely; credit is optional and welcome. No warranty. AirGradient public measurements
retain **CC BY-SA 4.0** terms; other third-party terms remain separate.
[License](https://github.com/GGadash/AirGradient-Test-API-App/blob/v2.4.0-rc.2/LICENSE) ·
[Third-party notices](https://github.com/GGadash/AirGradient-Test-API-App/blob/v2.4.0-rc.2/THIRD_PARTY_NOTICES.md).

Keep the experiments brewing: [project Ko-fi](https://ko-fi.com/s/3f1e7ff9a0) ·
[Gadash on Ko-fi](https://ko-fi.com/gadash). Always optional; the app remains free.
