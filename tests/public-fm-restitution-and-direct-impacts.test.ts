import assert from "node:assert/strict";
import test from "node:test";
import {fmDirectImpactsDeck as deck} from "../src/lib/public-fm-restitution-and-direct-impacts-deck";
import {restitutionTrial,fmDirectImpactsLabs,type FMDirectImpactsModel} from "../src/lib/public-fm-restitution-and-direct-impacts-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9231 FM 6.1 · Momentum, Restitution and Direct Impacts",()=>{
  checkAdvancedHour(deck,"fm","fm_momentum_direct",21,[
    -6,2,"~-1,-4~","Negligible net external impulse on the pair",-4,7,"9/2","~v_B-v_A=4~","1/2","~6~",
    "8,6","-2,4","-27/8,-7/8","0,9/2","The pair is still approaching","-32/5",1,12,"12/5",-150,
    6,"-3,5",24,"4,12","Linear momentum only",-2,"1/2,12",6,"1,4",-9
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"18/4")&&ok(13,"-54/16","-14/16")&&ok(16,"-64/10"));
  assert(!ok(1,"6")&&!ok(8,"~v_A-v_B=4~")&&!ok(12,"4","-2"));
  assert(!ok(25,"Both quantities")&&!ok(27,"12","1/2")&&!ok(30,"9"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 6.1 · verify contact, relative speed, opposite impulses and energy loss",()=>{
  for(const key of Object.keys(fmDirectImpactsLabs) as FMDirectImpactsModel[]){
    const lab=fmDirectImpactsLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let n=0;n<=16;n++){
      const values=[n,i,j,2],d=restitutionTrial(key,values),{m,M,u,U,v,V,e,frame}=d;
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
