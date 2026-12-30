/**
 * Zero-dependency True Solar Time (Local Apparent Solar Time) & Equation of Time calculator.
 * Maintained by XinAn (https://canwee.xyz/) — MIT License.
 */

export function dayOfYearUTC(year, month, day) {
  const start = Date.UTC(year, 0, 0);
  const current = Date.UTC(year, month - 1, day);
  return Math.floor((current - start) / 86400000);
}

/**
 * Spencer (1971) / NOAA approximation for the Equation of Time in minutes.
 * Accurate to within ~30 seconds across the entire solar year.
 */
export function equationOfTimeMinutes(year, month, day) {
  const n = dayOfYearUTC(year, month, day);
  const b = (2 * Math.PI * (n - 81)) / 365;
  return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
}

/**
 * Compute True Solar Time from local civil clock time.
 * @param {object} params
 * @param {number} params.year
 * @param {number} params.month - 1..12
 * @param {number} params.day - 1..31
 * @param {number} params.hour - 0..23
 * @param {number} params.minute - 0..59
 * @param {number} params.longitudeDeg - East positive, West negative (e.g. Singapore 103.8198, SF -122.4194)
 * @param {number} params.standardMeridianDeg - e.g. UTC+8 -> 120, UTC-8 -> -120, UTC+0 -> 0
 * @param {boolean} [params.isDst=false] - Whether civil clock includes +60 min Daylight Saving Time
 */
export function calculateTrueSolarTime({
  year,
  month,
  day,
  hour,
  minute,
  longitudeDeg,
  standardMeridianDeg,
  isDst = false,
}) {
  const longitudeOffsetMinutes = (longitudeDeg - standardMeridianDeg) * 4;
  const eotMinutes = equationOfTimeMinutes(year, month, day);
  const dstCorrectionMinutes = isDst ? -60 : 0;
  const totalOffsetMinutes = longitudeOffsetMinutes + eotMinutes + dstCorrectionMinutes;

  const baseMs = Date.UTC(year, month - 1, day, hour, minute, 0);
  const solarDate = new Date(baseMs + Math.round(totalOffsetMinutes * 60000));

  return {
    civilTime: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`,
    trueSolarTime: `${String(solarDate.getUTCHours()).padStart(2, "0")}:${String(solarDate.getUTCMinutes()).padStart(2, "0")}`,
    trueSolarDateISO: solarDate.toISOString().slice(0, 10),
    longitudeOffsetMinutes: Number(longitudeOffsetMinutes.toFixed(2)),
    equationOfTimeMinutes: Number(eotMinutes.toFixed(2)),
    dstCorrectionMinutes,
    totalOffsetMinutes: Number(totalOffsetMinutes.toFixed(2)),
  };
}
