import assert from "node:assert/strict";
import test from "node:test";
import { apps, findApp } from "../src/constants/site.js";
import { scrollTopFor, stationAt } from "../src/utils/scroll.js";

const box = { top: 0, height: 5760, view: 900 };
const count = apps.length + 1;

test("choosing an app scrolls to a place that shows that app", () => {
  for (let station = 0; station < count; station += 1) {
    assert.equal(stationAt(scrollTopFor(station, box, count), box, count), station);
  }
});

test("scrolling before, past or through a section that is too short stays in range", () => {
  assert.equal(stationAt(-300, box, count), 0);
  assert.equal(stationAt(99999, box, count), count - 1);
  assert.equal(stationAt(200, { top: 0, height: 700, view: 900 }, count), 0);
});

test("old project addresses still find their app", () => {
  assert.equal(apps[findApp("devdesk")].slug, "devlab");
  assert.equal(apps[findApp("swiftdrop-web")].slug, "swiftdrop");
  assert.equal(findApp("no-such-app"), -1);
});
