import assert from "node:assert/strict";
import test from "node:test";
import {fmImpactParametersDeck as deck} from "../src/lib/public-fm-impact-parameters-energy-loss-deck";
import {parameterTrial,fmImpactParametersLabs,type FMImpactParametersModel} from "../src/lib/public-fm-impact-parameters-energy-loss-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9231 FM 6.2 · Unknown Parameters and Energy Loss",()=>{
  checkAdvancedHour(deck,"fm","fm_momentum_inverse",21,[
    "3/2",3,"~-4,-2~","1,3/5",2,10,"7,-1","7,-1","Only the incoming sum is fixed","7,-3",
    "3/8","~2/5<e\\le1~",3,"2/3","1/2",2,32,"25/4","3/5","7/16",
    15,"16 J",18,40,5,2,"When the total momentum is zero",3,"4/7","2/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"6/4")&&ok(4,"2/2","6/10")&&ok(19,"6/10"));
  assert(!ok(3,"~-3,6~")&&!ok(8,"-1","7")&&!ok(12,"~2/5\\le e\\le1~"));
  assert(!ok(19,"-3/5")&&!ok(20,"9/16")&&!ok(29,"7/4"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 6.2 · verify the inverse data, loss identity and reversal threshold",()=>{
  for(const key of Object.keys(fmImpactParametersLabs) as FMImpactParametersModel[]){
    const lab=fmImpactParametersLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let n=0;n<=16;n++){
      const values=[n,i,j,2],d=parameterTrial(key,values),{m,M,u,U,v,V,e,frame}=d;
      assert(m>0&&M>0&&u>U&&V>=v&&e>=0&&e<=1);
      assert.equal(lab.result(values),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      close(m*u+M*U,m*v+M*V);
      close(V-v,e*(u-U));
      close(d.impulse,M*(U-V));
      close(d.loss,m*M*(1-e*e)*(u-U)**2/(2*(m+M)));
      close(d.loss,d.initial-d.remaining);
      close(frame.total,d.before);
      close(frame.A,n<8?u:v);
      close(frame.B,n<8?U:V);
      assert(frame.xA>=22&&frame.xB<=418&&frame.xB-frame.xA>=44-1e-8);
      if(n===8||n>8&&e===0)close(frame.xB-frame.xA,44);
      else assert(frame.xB-frame.xA>44);
    }
  }
});
