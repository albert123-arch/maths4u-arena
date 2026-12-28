import assert from "node:assert/strict";
import test from "node:test";
import {p3ImplicitDeck as deck} from "../src/lib/public-p3-implicit-deck";
import {implicitTrial,p3ImplicitLabs,type P3ImplicitModel} from "../src/lib/public-p3-implicit-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 4.3 · implicit gradients and directions at ordinary, special and crossing points",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_diff_implicit",21,[
    -6,"2/3","3/4,-3/4","-8/3","(3, −2)",-2,"2/3","-4/3","1/3","-5/3",
    4,"1/4",5,"-4/5,-5/4","-5/13",-1,"-1/3",-6,2,"-1/3",
    "x = 0",0,[-4,4],[-4,4],"4/3","Two intersecting lines",[2,-3],"-3/4","5/4",-1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,".75","-.75")&&ok(12,".25")&&ok(14,"-.8","-1.25")&&ok(23,"4","-4"));
  assert(!ok(1,"-3")&&!ok(2,"-2/3")&&!ok(3,"-.75",".75")&&!ok(4,"-2/3")&&!ok(6,"-1"));
  assert(!ok(7,"-2/3")&&!ok(8,"-2/3")&&!ok(9,"-1/3")&&!ok(10,"-5")&&!ok(11,"2"));
  assert(!ok(12,"-1/4")&&!ok(13,"-5")&&!ok(14,"-5/4","-4/5")&&!ok(15,"-5/12"));
  assert(!ok(16,"1")&&!ok(17,"-3")&&!ok(18,"-3/2")&&!ok(19,"-2")&&!ok(20,"-.5"));
  assert(!ok(22,"1")&&!ok(23,"4","4")&&!ok(24,"-2","2")&&!ok(25,"-3/4")&&!ok(27,"-3","2"));
  assert(!ok(28,"-2")&&!ok(29,"-4/5")&&!ok(30,"-2"));
});

test("9709 P3 4.3 · verify curve membership and directions against centred differences",()=>{
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-7);
  for(const key of Object.keys(p3ImplicitLabs) as P3ImplicitModel[]){
    const {fields,result}=p3ImplicitLabs[key];
    for(let probe=fields[0][1];probe<=fields[0][2];probe++)for(let i=0;i<=fields[1][2];i++){
      const seed=[probe,i,1,2],t=implicitTrial(key,seed),{x,y}=t;
      assert.equal(result(seed),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      if(t.circle)close(x*x+y*y,t.radius**2);
      if(t.product)close(x*y,t.c);
      if(t.mixed)close(x*x+t.k*x*y+y*y,4);
      if(t.exp)close(x+Math.exp(y),t.c);
      if(t.axes)close(t.i?y*y:x*x,2*(t.i?x:y));
      const h=1e-6,[x0,y0]=t.param(t.t-h),[x1,y1]=t.param(t.t+h);
      const dx=(x1-x0)/(2*h),dy=(y1-y0)/(2*h);
      assert(Math.hypot(dx,dy)>1e-5);
      close(dx*t.A+dy*t.B,0);
      if(t.m===null)close(dx,0);
      else close(t.m*dx,dy);
      if(t.n===null)close(dy,0);
      else close(t.n*dy,-dx);
    }
  }
});
