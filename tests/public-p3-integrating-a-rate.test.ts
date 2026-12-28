import assert from "node:assert/strict";
import test from "node:test";
import {p3RateFamiliesDeck as deck} from "../src/lib/public-p3-integrating-a-rate-deck";
import {familyTrial,p3RateFamiliesLabs,type P3RateFamiliesModel} from "../src/lib/public-p3-integrating-a-rate-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 8.2 · arbitrary constants, inner multipliers, branch restrictions and signed changes",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_de_general",21,[
    [0,3],"B",[3,-3,5],[4,2],-7,5,-1,"7/3",[4,2],"C",5,4,-2,2,2,
    1,-3,-2,[2,3],"1/2,-1/4",6,-12,2,"C",6,11,3,"2,-5/2",-3,4
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"14/6")&&ok(20,".5","-.25")&&ok(28,"2","-2.5"));
  assert(!ok(1,"-1","2")&&!ok(3,"3","-3","0")&&!ok(4,"4","-2")&&!ok(5,"7"));
  assert(!ok(6,"20")&&!ok(7,"1")&&!ok(8,"21")&&!ok(9,"4","-2"));
  assert(!ok(11,"15")&&!ok(12,"-4")&&!ok(13,"2")&&!ok(14,"4")&&!ok(15,"5"));
  assert(!ok(16,"4")&&!ok(17,"3")&&!ok(18,"2")&&!ok(19,"2","-3")&&!ok(20,".5","-.5"));
  assert(!ok(21,"-6")&&!ok(22,"12")&&!ok(23,"1")&&!ok(25,"3")&&!ok(26,"5"));
  assert(!ok(27,"4")&&!ok(28,"2","2.5")&&!ok(29,"3")&&!ok(30,"-4"));
});

test("9709 P3 8.2 · numerical differentiation, translation and cancellation at every probe",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7);
  for(const key of Object.keys(p3RateFamiliesLabs) as P3RateFamiliesModel[]){
    for(let k=0;k<=8;k++)for(let c=-2;c<=2;c++)for(const j of [0,1]){
      const seed=[k,c,j,2],t=familyTrial(key,seed),{x,y,f,base,m}=t,h=1e-5;
      for(const tex of [t.derivative,t.primitive])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert.equal(p3RateFamiliesLabs[key].result(seed),t.report);
      assert(Math.abs(x)<=t.radius&&Math.abs(y)<t.limit);
      near((f(x+h)-f(x-h))/(2*h),m);near(y-base(x),c);
      if(t.log)assert(j?m<0:m>0);
      if(t.exp)assert(m>0);
      if(t.rise)near(t.delta,(x-t.a)*(3-x-t.a));
      for(let i=0;i<=160;i++){
        const v=(i-80)*t.radius/80;
        assert(Number.isFinite(f(v))&&Number.isFinite(t.rate(v)));
      }
    }
  }
});
