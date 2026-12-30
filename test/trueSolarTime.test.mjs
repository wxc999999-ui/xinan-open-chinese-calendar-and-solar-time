import test from "node:test";
import assert from "node:assert/strict";
import { calculateTrueSolarTime } from "../src/trueSolarTime.mjs";

test("Singapore UTC+8 shows roughly -65 min solar offset", () => {
  const res = calculateTrueSolarTime({
    year: 1995, month: 6, day: 15, hour: 14, minute: 30,
    longitudeDeg: 103.8198, standardMeridianDeg: 120, isDst: false
  });
  assert.ok(res.longitudeOffsetMinutes < -64 && res.longitudeOffsetMinutes > -66);
  assert.equal(res.trueSolarTime.startsWith("13:"), true);
});

test("San Francisco summer DST applies -60 min DST + longitude offset", () => {
  const res = calculateTrueSolarTime({
    year: 1995, month: 7, day: 15, hour: 14, minute: 30,
    longitudeDeg: -122.4194, standardMeridianDeg: -120, isDst: true
  });
  assert.equal(res.dstCorrectionMinutes, -60);
  assert.ok(res.totalOffsetMinutes < -70);
});
