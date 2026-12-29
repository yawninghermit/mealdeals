// Run with: node --test
import test from "node:test";
import assert from "node:assert/strict";
import { daysLabel, runsToday } from "./days.js";

const cases = [
  [["Tu"], "Tue"],
  [["Sa", "Su"], "Sat, Sun"],
  [["Fr", "Mo", "We"], "Mon, Wed, Fri"],
  [["Fr", "Mo", "Tu", "We", "Th"], "Mon–Fri"],
  [["Su", "Mo", "Tu", "We", "Th"], "Sun–Thu"],
  [["Mo", "Su"], "Sun, Mon"],
  [["Mo", "Tu", "We", "Sa"], "Mon–Wed, Sat"],
  [["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"], "Every day"],
  [[], ""],
  [null, ""],
];

for (const [days, label] of cases) {
  test(`${JSON.stringify(days)} reads "${label}"`, () => assert.equal(daysLabel(days), label));
}

test("runs today only when today is listed and the deal hasn't expired", () => {
  const tuesday = new Date(2026, 11, 29, 12);
  assert.equal(runsToday({ days: ["Tu"] }, tuesday), true);
  assert.equal(runsToday({ days: ["We"] }, tuesday), false);
  assert.equal(runsToday({ days: [] }, tuesday), false);
  assert.equal(runsToday({ days: null }, tuesday), false);
  assert.equal(runsToday({ days: ["Tu"], expiredAt: "2026-12-01" }, tuesday), false);
});
