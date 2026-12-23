import test from "node:test";
import assert from "node:assert/strict";
import {roundingReadingsDeck as deck} from "../src/lib/public-s7-rounding-readings-deck";
import {checkLesson} from "./public-lesson-checks";
import {assess} from "../src/lib/public-number-tools";
import {halfStep,windowTest,shareCents,roundDivision} from "../src/lib/public-s7-rounding-readings-tools";

test("Stage 7 · ties, windows, exact shares and reported places",()=>{
  checkLesson(deck,[
    "5.7","86.3","0.04","2.41","41.0","7.00",
    "8.1","5.67","0.90","21.048","3.400","Use 6.249 directly to get 6.2",
    "5.55,5.64","2.695,2.704","2.6","2.7","2.7","6.09",
    "4.15|4.24","7.305","2.0 and 1.95",
    "5.0","6.30","13.00","12.99","100.00","1.000",
    "7.10","5.809","5.810","0.01","0.00",
    "18.706","7.00 kg","Use the quotient directly to two places","3.83","1.42","4.38","0.214",
    "$2.67",[360,3],"They pay one cent too little","Three pay $5.01 and one pays $5.00",[4,2],
    "30.00","1.75|1.849","6.78"
  ],[1,7,13,19,22,28,33,40,45],[1,3,5,6,7,9,11,12,13,14,16,18,19,20,21,22,24,26,27,28,30,32,33,35,36,39,40,41,43,44,45,46,47],5);
});

test("Halfway readings go to the upper result, including across a run of nines",()=>{
  for(let p=0;p<=3;p++)for(const b of [1,9,109,9999]){
    for(let r=0;r<=100;r++){
      const h=halfStep([b,p,r]);
      assert.equal(h.result,r>=50?h.right:h.left);
    }
    for(let t=-7;t<=7;t++){
      const w=windowTest([b,p,t]);
      assert.equal(w.inside,w.rounds===w.label);
      assert.equal(w.inside,t>=-5&&t<5);
    }
  }
  assert.equal(assess(deck.fullLesson[44],["30"]).correct,false);
  assert.equal(assess(deck.fullLesson[44],["30.00"]).correct,true);
  assert.equal(assess(deck.fullLesson[6],["8.2"]).correct,false);
});
test("Rounded quotients and exact cents obey independent integer bounds",()=>{
  for(let total=1;total<=9999;total+=7)for(let n=2;n<=10;n++){
    const {amounts,nearest,difference}=shareCents([total,n]);
    assert.equal(amounts.reduce((s,v)=>s+v),total);
    assert.ok(Math.max(...amounts)-Math.min(...amounts)<=1);
    assert.equal(nearest*n-difference,total);
    assert.ok(2*difference<=n&&2*difference> -n);
  }
  for(let d=1;d<100;d++)for(let k=0;k<=4;k++){
    const s=roundDivision([731,d,k]).answer;
    const gap=Number(s.replace(".",""))*d-731*10**k;
    assert.ok(2*gap<=d&&2*gap> -d);
  }
});
