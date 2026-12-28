import assert from "node:assert/strict";
import test from "node:test";
import {p3RootAccuracyDeck as deck} from "../src/lib/public-p3-root-accuracy-deck";
import {p3RootAccuracyLabs,accuracyTrial,type P3RootAccuracyModel} from "../src/lib/public-p3-root-accuracy-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 6.3 · justified bounds and exact written precision",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_num_accuracy",21,[
    "1/200","3.395,3.405","-0.004775,0.040025","2.24","2.449","1.3785,1.3795","1.379",2,
    "1.634","Opposite signs at the rounding boundaries","0.0001","0.06075,0.06085","0.0608","0.06557","0.0900",
    "9.99,10.1","9.995,10.05","10.0","9.999","10.00","-2.655,-2.645","0.049025,-0.003975","-2.65","-2.828",1,2,
    "1.10","1.516","0.09995,0.1005","-3.606"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,".005")&&ok(11,"1/10000")&&ok(14,".06557")&&ok(21,"-531/200","-529/200"));
  assert(!ok(1,".05")&&!ok(2,"3.35","3.45")&&!ok(3,"-.005",".04")&&!ok(4,"2.23")&&!ok(5,"2.450"));
  assert(!ok(6,"1.378","1.380")&&!ok(7,"1.378")&&!ok(8,"3")&&!ok(9,"1.635"));
  assert(!ok(11,".001")&&!ok(12,".0607",".0609")&&!ok(13,".061")&&!ok(14,".06558")&&!ok(15,".09"));
  assert(!ok(16,"9.9","10.1")&&!ok(17,"9.95","10.05")&&!ok(18,"10")&&!ok(19,"10.00")&&!ok(20,"10.0"));
  assert(!ok(21,"-2.645","-2.655")&&!ok(22,"-.003975",".049025")&&!ok(23,"2.65")&&!ok(24,"2.828"));
  assert(!ok(25,".0001")&&!ok(26,"1")&&!ok(27,"1.1")&&!ok(28,"1.515")&&!ok(29,".0995",".1005")&&!ok(30,"-3.605"));
});

test("9709 P3 6.3 · rounding the actual roots independently gives exactly one certified candidate",()=>{
  const roots:Record<P3RootAccuracyModel,number[]>={
    p3HalfPlace:[Math.sqrt(5),Math.sqrt(6)],p3CubicDigits:[1.378796700129551,1.634365293013543],
    p3SmallFigures:[Math.sqrt(.0037),Math.sqrt(.0043)],p3DecadeStep:[Math.sqrt(99.98),Math.sqrt(100.04)],
    p3NegativeBand:[-Math.sqrt(7),-Math.sqrt(8)]
  };
  for(const key of Object.keys(p3RootAccuracyLabs) as P3RootAccuracyModel[]){
    for(const i of [0,1])for(const j of [0,1]){
      let certified=0;
      for(let p=0;p<=8;p++){
        const seed=[p,i,j,2],t=accuracyTrial(key,seed),root=roots[key][j];
        katex.renderToString(t.rule,{strict:"error",throwOnError:true});
        assert.equal(p3RootAccuracyLabs[key].result(seed),t.report);
        assert(Math.abs(t.f(root))<1e-10);
        const answer=t.sig?root.toPrecision(3+i):root.toFixed(2+i);
        assert.equal(t.certified,t.candidate===answer);
        assert.equal(t.certified,t.a<root&&root<t.b);
        assert(Math.abs(t.a-(+t.before+ +t.candidate)/2)<1e-11);
        assert(Math.abs(t.b-(+t.candidate+ +t.after)/2)<1e-11);
        assert(+t.lower===t.a&&+t.upper===t.b&&t.fa!==0&&t.fb!==0);
        if(t.certified){certified++;assert.equal(t.fa>0,t.negative)}
        else assert.equal(t.caption,root<t.a?"Try a lower value":"Try a higher value");
      }
      assert.equal(certified,1);
    }
  }
});
