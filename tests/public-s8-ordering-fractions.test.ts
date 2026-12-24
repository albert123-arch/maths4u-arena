import test from "node:test";
import assert from "node:assert/strict";
import {lineOrderingDeck as deck} from "../src/lib/public-s8-ordering-fractions-deck";
import {checkLesson} from "./public-lesson-checks";
import {betweenTicks,cardOrder,orders} from "../src/lib/public-s8-ordering-fractions-tools";

test("Stage 8 signed comparisons, open and closed endpoints, card sets and success rates",()=>{
  checkLesson(deck,[
    ">","<","=",[-9,-8],"-1/6,1/8","-3/4,-7/10","11/10,7/6","A",
    [20,21],[91,90],"-10/13,-7/9","5/8 > 1/4","-11/8,-4/3","0,6/5","-5/6,1/3",
    "=","<",">","0.6,5/8","11/20,0.54","1.08,13/12","-0.45,-4/9",[24,25],"0.83,1/300",
    [0.3,0.7],[0.5,0.7],[7,6],[-0.7,-0.5],[-0.2,0.3],[9,11],[-7,-4],[0,1],[0.5,0.05],[-2,3],[4,7],
    [2,1,3],[3,1,2],1,[60,65],[0.7,0.72],"0.33,1/3,0.34",
    [0.66,0.67],[-0.46,-0.45],[3,1,2],1,[3,1,2],[2,3],
    [11,14],[25,27],[13,14],"No",[1,3],[28,29],3,
    "<","0.75|4/5",7
  ],[1,9,16,25,36,42,48,55],[1,3,5,7,8,9,11,12,15,16,18,19,22,24,25,27,29,31,34,36,37,39,41,42,44,46,47,48,50,52,54,55,56,57],5);
});

test("The open grid excludes endpoints even with reversed, equal or negative bounds",()=>{
  for(let a=-5;a<=5;a++)for(let c=-4;c<=4;c++)for(let k=1;k<=36;k++){
    const grid=betweenTicks([a,5,c,4,k]);
    const valid=Array.from({length:2*k+1},(_,i)=>i-k).filter(n=>(5*n-a*k)*(4*n-c*k)<0);
    assert.equal(grid.count,valid.length);
    if(valid.length){
      assert.equal(grid.first,valid[0]);
      assert.equal(grid.last,valid.at(-1));
    }
  }
  assert.deepEqual(orders.map((_,i)=>cardOrder(i+1).map(x=>x.id).join("")),["213","312","213","312","213","312","213","123","123"]);
});
