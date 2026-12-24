import test from "node:test";
import assert from "node:assert/strict";
import {rootsAndSetsDeck as deck} from "../src/lib/public-s8-square-roots-and-cube-roots-deck";
import {checkLesson} from "./public-lesson-checks";
import {pairedPowers,numberFamily} from "../src/lib/public-s8-square-roots-and-cube-roots-tools";

test("Stage 8 roots, equations, rearrangements and nested sets",()=>{
  checkLesson(deck,[
    14,[-216,-6],[-11,11],[7,-7],[-64,-64],[16,-16],[8,4],[1,-1],[1,1],[-27,3],[125,-5],[-729,9],[1728,-12],
    [-8,8],[-15,15],[-22,22],[0,2],[-18,18],[-8,-3],[6,-4],[-11,-15],[9,11],[2,1],[10,-10],[4,-4],[144,1872],
    9,[27,-207],[-7,7],[-12,12],[-10,10],[124,12],[3,3],-15,[20,20],
    17,[24,25],[63,64],[120,121],1,899,14,"19 and 21",[10,12],[5,6,7],"The strip always has the same length as the shorter side",4,
    [13,-13],"Zero and every positive number",[-7,-343],"9 and 16","The cube root of its cube is x",
    [3,5],[-5,-2,0],[2,4,5],"Integers","Rational numbers","Natural numbers","It is an integer and is rational","11/4","An integer divided by one has the same value",
    [19,-19],-3,1599
  ],[1,14,27,36,48,53,62],[1,2,3,5,7,14,16,17,19,22,25,27,29,32,35,36,38,41,44,46,47,48,49,51,52,53,55,56,58,61,62,63,64],5);
});

test("take the principal square root and keep the signed cube root",()=>{
  for(let k=-25;k<=25;k++){
    const square=pairedPowers([k,2]),cube=pairedPowers([k,3]);
    assert.equal(square.root,Math.sqrt(k*k));
    assert.equal(cube.root,Math.cbrt(k*k*k)||0);
    assert.deepEqual(square.solutions,Array.from({length:51},(_,i)=>i-25).filter(n=>n*n===k*k));
    assert.deepEqual(cube.solutions,[k]);
  }
  assert.equal(numberFamily([0,7]),"Integer and rational");
  assert.equal(numberFamily([9,4]),"Rational, not an integer");
  assert.equal(numberFamily([12,4]),"Natural, integer, rational");
});
