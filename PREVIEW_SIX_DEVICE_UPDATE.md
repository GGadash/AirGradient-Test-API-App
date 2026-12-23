# Preview the six-device AirGradient update locally

Local running and preview instructions for **v2.4.0-rc.1**.
Use the [release download](https://github.com/GGadash/AirGradient-Test-API-App/releases/tag/v2.4.0-rc.1)
or an existing source checkout. Building or viewing locally does not publish changes.

## Main Python app

Open PowerShell in the project folder and run:

```powershell
# Open PowerShell in the extracted project folder first.
python serve.py
```

Open the exact URL printed in the terminal, normally **http://127.0.0.1:8765/**.
If the port is occupied the app prints another available port. Keep the terminal
open. Stop with **Ctrl+C**. You can use `py` instead of `python` if appropriate.
Do not double-click the HTML or use a generic HTTP server for the main app.

## Supplementary website preview

In a second PowerShell window:

```powershell
# Open PowerShell in the extracted project folder first.
python scripts/build_pages.py
python -m http.server 8780 --bind 127.0.0.1 --directory dist/site
```

Open **http://127.0.0.1:8780/**. Keep this terminal open; **Ctrl+C** stops it.
The builder creates `dist/site/`. Re-run it when you
want to collect newer data or after changing website source. The page's reload
button only reloads that generated snapshot; no automatic local collection job
is installed. If 8780 is occupied, use another port, for example 8782, and open
that matching URL. Python and internet are required to build current data.

## PM2.5 ring update

Refresh the supplementary page to see the circle styling: 48 px circles, 10 px
colour rings, teal/brown centres, and a legend under the map. Click a circle
to see its concentration-band explanation alongside the full parameter list.
The number is PM2.5, not AQI. See [ranges and source](web/README.md#air-quality-data-map-pm25-colour-rings).
The main app also offers the circle mode described below.

## Overlap interaction

Open the normal supplementary page (not the separate prototype). Hover briefly
over a **+ count**, tap it, or focus it and press Enter/Space. The circles spread
with lines to their original coordinates; click one for its parameter popup.
Use **Collapse circles**, click empty map space, or press Esc to close the group.
The newest valid measurement is on top. The API-links prompt is now part of the
existing introduction, immediately after the testing/demo disclaimer.

## What to check

1. CEA - Test Device is first, followed by the previous five devices in the same order.
2. CEA's original API name **AQ10 CEA** is preserved in raw records. Model: O-1PST.
3. The top notice jumps to six full API URLs, displayed separately and always visible.
4. All six cards and map popups retain compact parameter/value lists and missing-data notation.
5. The desktop layout has two rows of three cards; mobile stacks the cards.
6. The main app migrates saved v2.3 settings once to add CEA. The replaceable non-gas Max is slot 4.

During screenshot capture on 23 December 2026, CEA, ESYair and BANTHI returned
data. IDs 172350, 189917 and 76611 returned HTTP 404. They remain configured; errors
are shown and any older supplementary readings retain their original timestamps.
This is an upstream availability issue, not a reason to fabricate data.

[Full guide](README.md) · [Quick setup](START_HERE.md) ·
[Supplementary guide](web/README.md) · [Local wiki](wiki/Home.md).


## Main app: detailed labels or PM2.5 circles

Use the large toggle in the map's **upper-right corner** to choose **Detailed
labels** or **PM2.5 circles**. Your choice is saved in this browser; existing
users keep detailed labels until they switch.

Detailed labels retain the existing multi-line display and Map parameter
selector. Circles show only PM2.5 with the approved 48 px / 10 px ring styling
and AQI-SL concentration ranges used by the supplementary page. The number is
PM2.5 in µg/m³, not AQI. The legend changes with the selected map style.

Both modes use the same main-app records and requests through `serve.py`.
Circles respect raw/corrected selection and current/latest-hourly-bucket mode;
they never load the supplementary snapshot. Missing corrected PM2.5 stays
unavailable rather than falling back to raw. The Map parameter selector is
paused in circle mode; switching back restores its previous selection.
Click a circle to select that device and see the full parameter popup.

Circle overlaps use hover/tap/keyboard spreading and lines to actual locations,
with the newest valid measurement in front. Esc, empty-map clicks or **Collapse
circles** close the spread. Large custom groups use **Previous devices / Next
devices** if necessary to fit the map. Automatic refresh waits until inspection
is finished; manual refresh remains available. Detailed-mode AQI estimates and
their existing scale are separate from the circle concentration legend.
