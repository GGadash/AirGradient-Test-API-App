# Air Quality Data: locations and parameters

Current defaults in both editions (updated 23 December 2026):

| Slot | Location | ID | Country | Model |
| --- | --- | --- | --- | --- |
| 1 | CEA - Test Device | [218382](https://api.airgradient.com/public/api/v1/world/locations/218382/measures/current) | Sri Lanka | O-1PST |
| 2 | ESYair Pro | [196780](https://api.airgradient.com/public/api/v1/world/locations/196780/measures/current) | Switzerland | O-M-1PPSTON-CE |
| 3 | Sir Apollo Kagwa Road | [172350](https://api.airgradient.com/public/api/v1/world/locations/172350/measures/current) | Uganda | O-M-1PPSTON-CE |
| 4 | BANTHI, LAMPHUN | [189546](https://api.airgradient.com/public/api/v1/world/locations/189546/measures/current) | Thailand | O-M-1PPST-CE |
| 5 | Sri Jayawardenepura Kotte | [189917](https://api.airgradient.com/public/api/v1/world/locations/189917/measures/current) | Sri Lanka | O-1PST |
| 6 | Siththimaavaa Hingun | [76611](https://api.airgradient.com/public/api/v1/world/locations/76611/measures/current) | Maldives | O-1PS |

Names, coordinates, contributors, availability and fields can change upstream.
Models in slots 2 and 3 have dedicated gas hardware; their individual public-current
responses can expose NO2/O3 when available. The other four do not have those dedicated sensors.
Main-app settings can replace slot 4 with another verified Max without gas sensors.
Upgrades migrate existing saved settings on the same browser origin, prepend
CEA without duplication and retain custom devices. Restore six defaults in
Settings to recover this exact list.

## Parameter reference

| Fields | Meaning and units |
| --- | --- |
| `pm01`, `pm02`, `pm10` and corrected variants | PM1, PM2.5, PM10 in micrograms/m3 |
| `pm003Count` | Particle count per 0.1 litre |
| `rco2`, `rco2_corrected` | CO2, ppm |
| `atmp`, `atmp_corrected`, `heatindex` | Temperature / heat index, degrees Celsius |
| `rhum`, `rhum_corrected` | Relative humidity, % |
| `no2`, `o3` | API-reported nitrogen dioxide / ozone concentrations, **ppb** |
| `tvoc` | API-reported TVOC, ppb |
| `tvocIndex`, `noxIndex` | VOC / NOx index or firmware value, not NO2/O3 concentration |
| `tvocRaw`, `noxRaw` | Raw signals; units unspecified here |
| `no2WorkingElectrode`, `no2AuxiliaryElectrode`, `o3WorkingElectrode`, `o3AuxiliaryElectrode` | Raw electrode signals, **mV**, not concentrations |
| `afeTemp` | Analog front-end temperature; unit unspecified in API schema |
| `batteryVoltage`, `panelVoltage` | Battery / solar-panel voltage, V |
| `wifi`, `pres` | Signal strength, dBm / pressure, hPa, where supplied |
| Timestamp, coordinates, model, firmware, contributor and other metadata | Original API record details |

Actual fields vary by model and endpoint. All returned fields remain inspectable;
unknown fields keep their original names and unspecified units. Parameter counts
reflect each response rather than a fixed total. Public world-current responses
may omit raw electrodes; an authorized current endpoint can expose them. Optional
hourly buckets require a token authorized for those locations; availability varies.
See the [AirGradient API specification](https://api.airgradient.com/public/docs/api/v1/).

## Reading gas values

Cards and details show NO2 and O3 in ppb. The main map selector can display either
field. The app displays AirGradient's concentration fields, without deriving them
from electrode voltages. Negative values are preserved and flagged as physically
invalid concentrations; zero and positive numbers alone do not prove accuracy.
Missing/null values stay unavailable. NOx index is never relabelled as NO2.

Check measurement time separately from collection time. Stale readings, offline
status or collection failures can affect interpretation. The app does not certify
calibration or accuracy. **Testing and demo only; mistakes may be present.**

[Credits and licensing](https://github.com/GGadash/AirGradient-Test-API-App/wiki/Credits-and-Licensing) · [Home](https://github.com/GGadash/AirGradient-Test-API-App/wiki)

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
The main app now also offers a Detailed labels / PM2.5 circles toggle; its existing AQI controls remain available in detailed mode.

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


## Main app: detailed labels or PM2.5 circles

Use the large toggle in the map's **upper-right corner** to choose **Detailed
labels** or **PM2.5 circles**. Your choice is saved in this browser; existing
users keep detailed labels until they switch.

Detailed labels retain the existing multi-line display and Map parameter
selector. Circles show only PM2.5 with the 48 px / 10 px ring styling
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
