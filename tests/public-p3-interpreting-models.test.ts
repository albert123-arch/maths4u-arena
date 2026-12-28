import assert from "node:assert/strict";
import test from "node:test";
import {p3ModelMeaningDeck as deck} from "../src/lib/public-p3-interpreting-models-deck";
import {meaningTrial,p3ModelMeaningLabs,type P3ModelMeaningModel} from "../src/lib/public-p3-interpreting-models-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 8.5 · finite targets, signed readings, loss magnitudes and forecasts",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_de_interpretation",21,[
    [70,40],"It rises towards 40","At no finite time",-16,[30,90],4,10,4,6,"24 degrees",10,[-10,10],-1,68,"1/6",
    4,"Zero volume, no finite rate",5,2,"16,-1/2","Extrapolation before capacity",7,"It exceeds the known capacity",40,5,20,8,
    [57,75],[3,-4],8
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(15,"2/12")&&ok(20,"16","-.5")&&ok(29,"6/2","-8/2"));
  assert(!ok(1,"40","70")&&!ok(4,"16")&&!ok(5,"90","30")&&!ok(6,"2")&&!ok(7,"5")&&!ok(8,"3"));
  assert(!ok(9,"-6")&&!ok(11,"20")&&!ok(12,"10","-10")&&!ok(13,"1")&&!ok(14,"12")&&!ok(15,"10"));
  assert(!ok(16,"8")&&!ok(18,"25")&&!ok(19,"4")&&!ok(20,"16","0")&&!ok(22,"8")&&!ok(24,"30"));
  assert(!ok(25,"-5")&&!ok(26,"55")&&!ok(27,"4")&&!ok(28,"75","57")&&!ok(29,"3","4")&&!ok(30,"6"));
});

test("9709 P3 8.5 · rates, limits, strict thresholds, endpoints and observation windows",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-6);
  for(const key of Object.keys(p3ModelMeaningLabs) as P3ModelMeaningModel[]){
    const lab=p3ModelMeaningLabs[key];
    for(let n=0;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=meaningTrial(key,seed),{f,y,rate,end}=t,h=1e-5;
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      for(let r=0;r<=160;r++){const v=f(end*r/160);assert(v>=0&&v<=t.max)}
      if(n>end){assert.equal(y,null);assert.equal(rate,null);continue}
      if(rate===null){
        assert(t.dry&&j&&n===end&&y===0);
      }else near((f(n+h)-f(n-h))/(2*h),rate);
      if(t.limit||t.speed){
        assert((y!-t.level)*(t.start-t.level)>0);
        near(f(300),t.level);
        assert((y!-t.level)*rate!<0);
      }
      if(t.target){
        near(f(t.threshold),t.level);
        assert(f(t.threshold-1)>t.level&&f(t.threshold+1)<t.level);
      }
      if(t.window){
        near(f(end),t.level);
        assert.equal(t.status,n===end?"At capacity":n<=t.observed?"Observed interval":"Extrapolation");
      }
      if(t.dry){near(f(end),0);if(n<end&&j)near(y!*rate!,-8)}
    }
  }
});
