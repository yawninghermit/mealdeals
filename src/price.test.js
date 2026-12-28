// Run with: node --test
import test from "node:test";
import assert from "node:assert/strict";
import { tidyPrice } from "./price.js";

const cases = {
  // Plain amounts get a "$"
  "7": "$7", "10.50": "$10.50", ".99": "$.99", " 7 ": "$7", "1/slice": "$1/slice", "6 each": "$6 each",
  // Already right
  "$7": "$7", "$1/slice": "$1/slice", "$5 off": "$5 off", "$2 for 1 slice": "$2 for 1 slice",
  // Not money
  "50% off": "50% off", "2 for 1": "2 for 1", "1/2 off": "1/2 off", "BOGO": "BOGO", "Free": "Free",
  // Saved while the form put "$" in front of everything
  "$50% off": "50% off", "$BOGO": "BOGO", "$ 12.5 % off": "12.5 % off",
  // Nothing there
  "": "", "   ": "", "$": "$",
};

for (const [typed, shown] of Object.entries(cases)) {
  test(`"${typed}" becomes "${shown}"`, () => assert.equal(tidyPrice(typed), shown));
}

test("a missing price is empty, and tidying twice changes nothing", () => {
  assert.equal(tidyPrice(null), "");
  for (const shown of Object.values(cases)) assert.equal(tidyPrice(shown), shown);
});
