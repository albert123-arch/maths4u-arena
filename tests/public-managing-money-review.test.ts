import test from "node:test";
import assert from "node:assert/strict";
import {managingReviewDeck as deck} from "../src/lib/public-managing-money-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("Managing money revisits the skills in order and reserves six minutes for the independent check",()=>{
  checkLesson(deck,[
    142,[10.5,131.5],2,
    108,"900 × 1.06³|900 × 1.06 × 1.06 × 1.06","1.20",7.5,
    18,"99.20","97.60",32,24,
    14,6,60,"123.03",3,
    20,10,
    1.75,[42,154],156,"6.50","6.7",
    3600,229,2500,34,1.5,
    10.5,135,"7.68",[5,2130],220,
    "487.50",930,[20,25]
  ],[1,4,8,13,18,20,25,30,35],[1,2,3,4,6,7,8,10,11,14,16,17,18,19,20,21,23,25,27,29,30,32,33,34,35,36,37],13);
});

import {activities} from "../src/lib/public-activities";

test("Check both sides of the pay and replacement thresholds and exact interest rounding",()=>{
  const weeks=activities.eaPayroll.result;
  assert.match(weeks([1450,20,31,9000,1]),/salary ahead by \$10.00/);
  assert.match(weeks([1450,20,32,9000,1]),/hourly job ahead by \$280.00/);
  assert.match(activities.pcGrowth.result([1600,2.5,3]),/compound interest 123.03/);
  const worth=activities.fiCurve.result;
  assert.match(worth([4800,-15,4,1]),/value ≈ 2505.63/);
  assert.match(worth([4800,-15,5,1]),/value ≈ 2129.7855/);
  assert.ok(17**4*2>20**4&&17**5*2<20**5);
});
