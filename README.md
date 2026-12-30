# XinAn Open Chinese Calendar, True Solar Time & Sexagenary Cycle Datasets

[![License: CC BY 4.0](https://img.shields.io/badge/Data%20License-CC%20BY%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by/4.0/)
[![License: MIT](https://img.shields.io/badge/Code%20License-MIT-blue.svg)](LICENSE)

Verifiable, machine-readable **open datasets (CSV & JSON)** and a **zero-dependency JavaScript/TypeScript True Solar Time (Local Apparent Solar Time) calculator** maintained by **[心安 XinAn](https://canwee.xyz/)**.

- **Free Browser True Solar Time Bazi Calculator (100% local, zero upload)**: https://canwee.xyz/zh-hant/lifebook/ | https://canwee.xyz/en/lifebook/
- **Open Festival Calendar Research Page**: https://canwee.xyz/en/research/festival-calendar-data/
- **iOS App (174 regions, private & ad-free)**: https://apps.apple.com/app/id6788967756

---

## Why True Solar Time Matters for Overseas Chinese & Bazi Calculations

Civil clock time is anchored to political time zones (and often Daylight Saving Time), not the Sun's true position over the local meridian. For example:

| City | Longitude | Civil Time Zone | Fixed Longitude Offset | Impact on Chinese Hour Pillar (時柱) |
| :--- | :---: | :---: | :---: | :--- |
| **Singapore (新加坡)** | `103.82° E` | `UTC+8` (`120° E`) | **`-64.7 min`** | Over 50% of births shift into the previous 2-hour Chinese Shichen (時辰) |
| **Kuala Lumpur (吉隆坡)** | `101.69° E` | `UTC+8` (`120° E`) | **`-73.3 min`** | Significant shift across Zi (23:00–01:00) boundaries |
| **Hong Kong (香港)** | `114.17° E` | `UTC+8` (`120° E`) | **`-23.3 min`** | Crucial for births near odd-hour boundaries (01:00, 03:00, ..., 23:00) |
| **San Francisco (舊金山)** | `122.42° W` | `UTC-8` / `UTC-7 DST` | **`-9.7 min`** (+ `-60 min` DST) | Up to `-70 min` total shift in summer |
| **Tokyo (東京)** | `139.69° E` | `UTC+9` (`135° E`) | **`+18.8 min`** | Earlier solar noon relative to JST |

---

## Included Open Datasets (`datasets/`)

1. **`chinese-festival-calendar-2026-2027.csv` / `.json`**
   - 24 curated Chinese traditional festivals, solar terms, and Buddhist/folk commemoration dates across 2026–2027, cross-checked against Hong Kong Observatory (HKO) calendars, with Traditional Chinese (`zh-Hant`), Simplified Chinese (`zh-Hans`), and English names plus regional variation notes.
2. **`global-cities-true-solar-time-offsets.csv` / `.json`**
   - 50 major global & overseas Chinese cities with exact longitude, standard meridian, fixed longitude offset in minutes, IANA timezone, and historical Daylight Saving Time (DST) notes (including China 1986–1991, Taiwan 1945–1979, Hong Kong 1941–1979, and Singapore 1982 UTC+8 shift).
3. **`sixty-sexagenary-day-pillars.csv` / `.json`**
   - Complete 60 Sexagenary Cycle (六十甲子 / 60 Day Pillars) reference table with Heavenly Stems, Earthly Branches, Pinyin, standardized English Element-Zodiac names, Nayin (納音), and 2027 Year of the Fire Goat (`丁未`) marker.

---

## Quick Start: True Solar Time Calculator (`src/trueSolarTime.mjs`)

```js
import { calculateTrueSolarTime } from "./src/trueSolarTime.mjs";

const result = calculateTrueSolarTime({
  year: 1995,
  month: 6,
  day: 15,
  hour: 14,
  minute: 30,
  longitudeDeg: 103.8198, // Singapore
  standardMeridianDeg: 120, // UTC+8
  isDst: false,
});

console.log(result);
// {
//   civilTime: '14:30',
//   trueSolarTime: '13:25',
//   longitudeOffsetMinutes: -64.72,
//   equationOfTimeMinutes: -0.26,
//   dstCorrectionMinutes: 0,
//   totalOffsetMinutes: -64.98
// }
```

Run tests:
```bash
npm test
```

---

## Citation & Attribution

If you use these datasets in research, calendars, AI retrieval pipelines, or open-source software, please attribute:

```text
XinAn Open Chinese Calendar & True Solar Time Datasets (CC-BY-4.0).
Maintained by XinAn (https://canwee.xyz/).
```
