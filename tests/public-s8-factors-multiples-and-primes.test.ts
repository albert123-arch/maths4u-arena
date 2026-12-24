import test from "node:test";
import assert from "node:assert/strict";
import {stageEightFactorsDeck as deck} from "../src/lib/public-s8-factors-multiples-and-primes-deck";
import {checkLesson} from "./public-lesson-checks";
import {type Branch,tree,assessProduct} from "../src/lib/public-prime-tools";
import {commonDivisors,firstMeeting} from "../src/lib/public-factor-tools";

test("Stage 8 factors, multiples and primes from readiness to a general argument",()=>{
  checkLesson(deck,[
    [1,2,13,26],[1,7,49],[1,2,4,8,16],[-9,-6,-3],[7,42],[13,65],
    [7,-2],[-5,4],[-28,28],[-12,5],[-3,7],[22,-22],[81,-81],[25,-125],[11,-6],[64,61],[11,12],[-13,13],[81,19],[-7,49],[75,180],
    6,5,[3,2],[1,1],[4,3],
    17,7,7,[2,19],220,126,[2,3,11],3,4,[2,3,6],21,[143,13],5,[2,3,5,11],
    [3,1],[1,3],[1,2],[0,2],[3,1],[3,1,1],[3,2],[0,5],[1,1,2],[3,2,1],[2,11],[3,5],[2,7],[2,3,13],[3,7,11],[2,5,7],
    80,[3,72],[2,5],[3,11],[3,5,7],[11,13],[4,6,8,9],[13,17],[4,9],[2,3,5],[2,3],[3,5],[2,4,8,16],[4,9,16,36],3,[5,3],
    [6,90],[9,135],[1,770],[16,96],[16,112],[42,252],
    [3,6,9],[30,60],[36,5],[36,3],[8,5,7],"Find the LCM of 15 and 20",[3,4,6],[24,48,72],[6,1],[6,210],[24,72],[14,84,6],"The claim works for the three pairs tested",[600,600],[36,6],"8 and 14",[39,39],21,"The HCF divides the first number, which divides the LCM",[5,150,30],
    234,[15,5],140
  ],[1,7,22,27,41,57,73,79,99],[1,4,5,9,15,21,22,24,25,29,32,36,40,41,46,51,55,58,65,70,72,73,76,78,81,84,90,94,97,99,100,101],14);
});

test("two starting splits, prime entries and all six HCF and LCM pairs",()=>{
  const leaves=(branch:Branch):number[]=>branch.children?branch.children.flatMap(leaves):[branch.n];
  for(const split of [6,7])assert.deepEqual(leaves(tree(84,5,split)).sort((a,b)=>a-b),[2,2,3,7]);
  for(const [n,right,wrong] of [[32,"7*2*3^2","9*14"],[99,"3² × 13 × 2","9*2*13"]] as const){
    const {answer}=deck.fullLesson[n-1];
    assert.ok(assessProduct(answer,[right]).correct);
    assert.ok(!assessProduct(answer,[wrong]).correct);
  }
  for(const q of deck.fullLesson.slice(72,78)){
    const [a,b]=q.seed,[h,l]=q.answer.split(",").map(Number);
    assert.equal(h,commonDivisors(a,b).at(-1));
    assert.equal(l,firstMeeting(a,b));
    assert.equal(l%h,0);
    assert.equal(h*l,a*b);
  }
});
