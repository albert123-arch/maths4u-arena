import test from "node:test";
import assert from "node:assert/strict";
import {decimalOrderDeck as deck} from "../src/lib/public-s7-decimal-order-deck";
import {checkLesson} from "./public-lesson-checks";
import {lineUp,replaceColumn,equalLots,inGap} from "../src/lib/public-s7-decimal-order-tools";

test("Stage 7 · compare decimals, order readings and test hidden digits",()=>{
  checkLesson(deck,[
    2.8,0.04,10.01,[3.507,3.57],60,6.08,0,
    [0.62,0.602],[1.003,1.03,1.3],1.93,2,[8.19,8.2,8.205],100,
    6.17,1.45,-2.25,0.989,2.45,1.7,0.96,0.75,11.7,
    "≠|<",[0.36,36],
    3.399,5.73,[4,0.0829],11.04,0.707,[4.081,4.801],1,[7,7.001,7.01,7.011],
    [0.98,0.89,0.809,0.098],2,[9.999,10.003,10.03,10.3],[3.35,3.305],1.202,[7.804,36],"0.9 > 0.899|1.08 ≠ 1.8",[0.6,0.63,0.68],[0.4,12],
    0.125,3,3,[0.2,0.205,0.21,0.25],3,[0.7,0.76],[0.625,0.005],
    7,0,0,6,4,7,6,
    5,6,[7,8,9],10,0,9,[6,9],"≠|>","3/8 < 0.38",
    [109,4],[37,38,39],45,2,
    0.437,9,"0.8211|0.8219",[11,25,0.44,44],
    [0.39,0.4,0.404],5,2.065
  ],[1,8,14,23,25,33,42,49,56,65,69,73],[1,4,9,12,16,19,22,23,24,25,27,32,35,38,41,42,45,48,49,52,55,59,62,64,65,67,69,71,72,73,74,75],7);
});

test("Aligned places preserve values, operation signs and equality",()=>{
  for(const a of [0,1,304,9999])for(let p=0;p<5;p++)for(const b of [0,3,10,9999])for(let q=0;q<5;q++){
    const {left,right,sign,first,one,two,row}=lineUp([a,p,b,q]);
    const diff=a*10**q-b*10**p;
    assert.equal(sign,diff===0?"=":diff<0?"<":">");
    assert.equal(first<0,!diff);
    assert.equal(one.indexOf("."),two.indexOf("."));
    assert.equal(row(left-right).indexOf("."),one.indexOf("."));
    assert.equal(row(left+right).length,one.length);
  }
  assert.deepEqual(equalLots([17,1,4]),{unit:"1.7",amount:"6.8"});
});
test("Each trial changes just one digit and endpoints are excluded",()=>{
  for(const n of [0,247,8139])for(let i=0;i<4;i++)for(let d=0;d<10;d++){
    const s=String(n).padStart(4,"0").split("");
    s[3-i]=String(d);
    const v=replaceColumn([n,14,3,i,d]);
    assert.equal(v.trial,Number(s.join("")));
    assert.equal(v.choices[d],v.trial);
  }
  for(const [a,b] of [[0,0],[53,77],[50,49],[99,5]]){
    let count=0;
    for(let i=0;i<=99;i++){
      const {inside,axis}=inGap([a,b,i]);
      assert.equal(inside,(a-i)*(b-i)<0);
      assert.ok([a,b,i].every(v=>axis(v)>=30&&axis(v)<=338));
      if(inside)count++;
    }
    assert.equal(inGap([a,b,a]).count,count);
  }
});
