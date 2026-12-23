# Third-party notices

The project's original code and documentation use **MIT No Attribution (MIT-0)**.
Attribution to the project author is optional and welcome. This grant does not
relicense third-party software, map data, API data, trademarks, or services.

| Component | Use in this app | Applicable information |
| --- | --- | --- |
| Python | Separately installed runtime and standard library | [PSF License Version 2 and incorporated-software notices](https://docs.python.org/3/license.html); not bundled. |
| Node.js | Development checks only | [MIT and bundled notices](https://github.com/nodejs/node/blob/main/LICENSE); not bundled or required by app users. |
| Playwright | Development browser verification only | [Apache-2.0](https://github.com/microsoft/playwright/blob/main/LICENSE); not bundled or required by app users. |
| Leaflet 1.9.4 | JavaScript and CSS loaded from unpkg.com; not bundled in the release | [Leaflet BSD-2-Clause license](https://github.com/Leaflet/Leaflet/blob/v1.9.4/LICENSE). Preserve its required notices when redistributing it. |
| OpenStreetMap | Online street map tiles and underlying map data | [Copyright and ODbL information](https://www.openstreetmap.org/copyright) and [tile usage policy](https://operations.osmfoundation.org/policies/tiles/). Keep required map attribution. |
| Natural Earth | Embedded simplified world land outlines, identified in the supplied source | [Public-domain terms](https://www.naturalearthdata.com/about/terms-of-use/). No attribution is required by Natural Earth; the credit is retained voluntarily. |
| AirGradient | Measurement API, device model names, and documentation links | [API documentation](https://api.airgradient.com/public/docs/api/v1/) and [AirGradient website](https://www.airgradient.com/). API availability, permissions, and data/service terms are controlled by the provider; this project's MIT-0 grant does not cover them. Published public-API records use **CC BY-SA 4.0**, as stated in the [provider's public-data notice](https://www.airgradient.com/documentation/kb/subprocessors); [license terms](https://creativecommons.org/licenses/by-sa/4.0/). The web preview preserves source/contributor credits and groups records with collection metadata without correcting or resampling measurements. |

The map's built-in attribution and existing provider credits remain in place.
An operator/contributor in an API record is not necessarily the manufacturer.
This independent demonstration by Akila DJ using OpenAI does not claim affiliation
with or endorsement by these providers.

See [LICENSE](LICENSE) for the original project code and [README.md](README.md)
for setup and interpretation limits.

GitHub/Actions/Pages, unpkg and OpenAI are hosting, delivery or development services
with their own terms. This project does not relicense them or their trademarks.
Courtesy to AirGradient and every monitor owner/contributor sharing data publicly,
including EnviroScopY SA (ESYair Pro) and AirQo (Sir Apollo Kagwa Road).

## CEA AQI-SL reference

The PM2.5 circle-mode map rings in both editions reference the Central Environmental Authority,
Sri Lanka, [AQI-SL Calculation & Guideline v1.0](https://www.cea.lk/web/images/pdf/airqulity/AQI-SL_Calculation_Guideline_CEA.LK_V1.0.pdf),
Table 10 / Breakpoint Table 3 (page 23) and Table 4 (page 12). This is source
credit for concentration thresholds and colours, not a claim of CEA endorsement
or an official AQI calculation. The extra dark-maroon colour is a project choice.
The guideline itself is not included in release packages or relicensed by MIT-0.
