import assert from "node:assert/strict";
import test from "node:test";
import {p3FixedPointDeck as deck} from "../src/lib/public-p3-fixed-point-iteration-deck";
import {iterationTrial,p3FixedPointLabs,type P3FixedPointModel} from "../src/lib/public-p3-fixed-point-iteration-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 6.4 · indices, valid fixed points and stored precision",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_num_iteration",21,[
    "7/3","25/9","10/3,28/9",7,"1/3",[3,8],[-1,-5],[-5,0],"2.72938","2.791",
    7,"1.73057",-2,"Cube root of (7 − x)|7 − x³","1.7392",-3,3,"1.4785","1.50","1.51",
    -4,1,"5/8,40/37",[-5,1],1,"37/8",[8,3],"29/25",3,[4,-11]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"14/6")&&ok(5,"3/9")&&ok(23,".625","80/74")&&ok(26,"4.625")&&ok(28,"1.16"));
  assert(!ok(1,"1")&&!ok(2,"7/3")&&!ok(3,"10/3","10/3")&&!ok(4,"6")&&!ok(5,"3"));
  assert(!ok(6,"3","2.828")&&!ok(7,"1","-5")&&!ok(8,"0","-5")&&!ok(9,"2.72937")&&!ok(10,"2.792"));
  assert(!ok(11,"-7")&&!ok(12,"1.73058")&&!ok(13,"2")&&!ok(15,"1.7391")&&!ok(16,"3")&&!ok(17,"-3"));
  assert(!ok(18,"1.4784")&&!ok(19,"1.5")&&!ok(19,"1.51")&&!ok(20,"1.50"));
  assert(!ok(21,"4")&&!ok(22,"12")&&!ok(23,".63","1.08")&&!ok(24,"-4","1")&&!ok(25,"-5"));
  assert(!ok(26,"5.25")&&!ok(27,"3","8")&&!ok(28,"7/5")&&!ok(29,"-1")&&!ok(30,"-4","11"));
});

test("9709 P3 6.4 · each unrounded update reverses exactly and early rounding can change the last digit",()=>{
  for(const key of Object.keys(p3FixedPointLabs) as P3FixedPointModel[]){
    for(const i of [0,1])for(const j of [0,1])for(let n=0;n<=10;n++){
      const seed=[n,i,j,2],t=iterationTrial(key,seed);
      for(const tex of [t.equation,t.rule])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert.equal(p3FixedPointLabs[key].result(seed),t.report);
      assert.equal(t.series[0],i?4:1);
      assert(t.current>0&&t.current<=4&&t.output>0&&t.output<=4);
      const x=t.full[n],y=t.full[n+1];
      const recovered=key==="p3FeedbackLine"?3*y-6:key==="p3PositiveBranch"?y*y-5:
        key==="p3RearrangeCube"?7-y**3:key==="p3LogUpdate"?Math.exp(y)-3:5/y-4;
      assert(Math.abs(recovered-x)<1e-11);
      assert(Math.abs(t.rounded[n+1]-t.next(t.rounded[n]))<=.00500000001);
      assert.equal(t.output,j?t.rounded[n+1]:t.full[n+1]);
      if(n===10)assert(Math.abs(t.f(t.full[n]))<.0001);
    }
  }
  const t=iterationTrial("p3LogUpdate",[9,0,1,2]);
  assert.equal(t.rounded[9].toFixed(2),"1.50");
  assert.equal(t.full[9].toFixed(2),"1.51");
});
