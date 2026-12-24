import test from "node:test";
import assert from "node:assert/strict";
import {compareQuantitiesDeck as deck} from "../src/lib/public-s8-ordering-decimals-deck";
import {checkLesson} from "./public-lesson-checks";
import {cardValues,commonUnits,decimalRun,swimTimes} from "../src/lib/public-s8-ordering-decimals-tools";

test("Stage 8 decimal comparisons, measures and times",()=>{
  checkLesson(deck,[
    [13.52,0.08],[1.09,0.005],[0.69,0.906,0.96],[2.05,4.55],[0.75,0.57],
    [2.52,0.48],[6.25,5.45],[24,0.24],[16,15.44],"0.56",[8,1.8],[8,4.5],[2.65,5.3],[0.315,6.3],">",
    [3.098,3.12],"They are equal",[0.381,0.001],[358,360],[840,804],[0.4,0.0001],[8.081,8.108,8.18],[1.02,1.002,0.999],[0.48,0.076],[6.09,6.099],"1.210,1.211",[9.977,9.98],
    [0.375,0.025],[0.6,0.62],[0.35,0.001],"=|≤|≥","2/3 < 0.667","9/20 ≠ 0.45",[0.807,0.87,0.875],[0.242,0.24],[0.38,0.02],[0.55,0.055],
    [8.4,8.6],[182,3],[1350,45],[8.9,87,88],[74,70.4],[1006,10],[929,920,902],[48.5,0.5],[725,23],[608,72],[45,50,54],[1.125,0.005],[605,3],[307,5],[34.9,0.1],[2090,86],[208,1],[920,5],
    [-1.81,-1.8,-1.08],"−7/10 < −0.68",[-0.052,-0.025,0.005],[-3.05,0.45],[-0.625,-0.63],[3.1,1.65],[-0.606,-0.6],[0.81,0.49],[2,0.53],[2,0.54],[2,0.01],"No, both round to 25.3",
    [0.77,0.72],[0.66,0.67],[-0.4,-0.4],[0.08,0.37],[5,0.74],[0.35,0.83],[0.12,0.54],
    [0.28,0.75],[-0.75,-0.4,0],"3/5",">|≥|≠","0.627",
    [-0.4,-0.405,-0.41],[307,269.5],"−1/4"
  ],[1,6,16,28,38,56,68,75,80],[1,2,4,5,6,8,10,11,13,15,16,17,19,21,23,25,27,28,30,31,32,34,36,38,40,43,45,47,49,51,54,56,58,59,61,63,64,65,67,68,70,72,74,75,76,78,80,81,82],12);
});

test("compare negative rational cards, equal quantities, ties and crossing sequences",()=>{
  assert.equal(cardValues([-2,3,-667,3]).relation,">");
  assert.equal(cardValues([-2,5,-40,2]).relation,"=");
  assert.equal(cardValues([2,3,667,3]).relation,"<");
  assert.equal(commonUnits([74,3,704,2,2]).gap,.36);
  assert.equal(commonUnits([208,3,208,1,2]).gap,0);
  assert.deepEqual(swimTimes([2450,2450,2451]).winners,[1,2]);
  assert.equal(decimalRun([30,11,58,2,4]).rule,"0.63 < 0.64");
  assert.equal(decimalRun([30,11,58,2,5]).rule,"0.74 > 0.66");
});
