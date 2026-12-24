import test from "node:test";
import assert from "node:assert/strict";
import {significantRoundingDeck as deck} from "../src/lib/public-s8-rounding-deck";
import {checkLesson} from "./public-lesson-checks";
import {cardTrial,measureAreas,roundingCuts} from "../src/lib/public-s8-rounding-tools";
import {assess} from "../src/lib/public-number-tools";

test("Stage 8 significant figures and estimating",()=>{
  checkLesson(deck,[
    [7,70000],[4,0.4],[8,0.0001],[0,0],[4,3],[0,0.00003],[1,9],[5,8],[3,4],[10000,0],
    [3000,3500],[72000,71700],[51000,50700],[100,6400],[6300,49],[206000,205700],82700,"50000",[3,380000],
    [2000,1960],[100000,99800],[80000,80000],"2.0,2.00","0.040,0.0400","1.0,0.999","10,10.0","6.3,6.30","0.10,0.0995","0.020,0.0205","49.0,48.95","3.01,3.010",
    "0.62,0.62","0.062,0.06","6.2,6.17","0.00506,0.005","7.00,7.000","40.1,40.070","0.070,0.07","6.0,5.96","Sometimes","0.1 ≤ x < 1","45|49.8|54.9",
    "4.50 m","5.5,5.46","0.80,0.8017","0.0365,36.5",[8040,8.04],"6,7.00","4,3.9","6.25,6.2","4.4,4.5",[82,0.46],"It is an underestimate","0.020","Use the original lengths and round the product",
    [1500,1372],[1800,308],"58 × 42",[1.8,1.856],[30,32],"High",[40,32],[0.28,0.2829],"20",[800,160],[600,558],"226.86",[20,20],[100,1.3],"It can be high or low","6.4",
    "0.0800","0.047,0.05",[40,50]
  ],[1,11,20,32,43,56,72],[1,3,4,6,8,10,11,13,15,17,19,20,22,23,25,27,29,31,32,33,35,36,38,40,42,43,44,46,48,50,52,53,55,56,58,60,62,64,66,68,70,71,72,73,74],8);
});

test("count places after carry and separate a final area from an estimate",()=>{
  for(const [i,wrong] of [[23,["2","2"]],[24,["0.04","0.040"]],[26,["10","10"]],[72,["0.08"]]] as const)
    assert.equal(assess(deck.fullLesson[i-1],[...wrong]).correct,false);
  assert.equal(roundingCuts([70001,4,3]).agree,true);
  assert.equal(roundingCuts([5064,6,3]).agree,false);
  assert.equal(measureAreas([324,216,3]).final,"7.00");
  assert.equal(measureAreas([249,249,2]).estimate,6.25);
  for(let i=0;i<6;i++)for(let j=1;j<6;j++)for(const reverse of [0,1]){
    const c=cardTrial([i,j,3,reverse]);
    assert.equal(c.order.sort().join(""),"004569");
    assert.equal(c.source.indexOf("."),j);
  }
});
