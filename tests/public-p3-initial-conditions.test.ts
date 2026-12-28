import assert from "node:assert/strict";
import test from "node:test";
import {p3InitialConditionsDeck as deck} from "../src/lib/public-p3-initial-conditions-deck";
import {initialTrial,p3InitialConditionsLabs,type P3InitialConditionsModel} from "../src/lib/public-p3-initial-conditions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 8.4 · signed multipliers, root choices, poles and the initial value",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_de_particular",21,[
    1,3,10,"A",2,2,-2,2,3,-2,-1,6,[-1,5],3,"No solution through this point",1,"x greater than 1",[-2,2],"B",[-5,5],
    [2,4],"C",[3,-2],3,3,1,1,5,-7,-2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"2/2")&&ok(11,"-3/3")&&ok(23,"6/2","-4/2"));
  assert(!ok(1,"3")&&!ok(2,"1")&&!ok(3,"12")&&!ok(5,".5")&&!ok(6,"4")&&!ok(7,"2")&&!ok(8,"8"));
  assert(!ok(9,"-1")&&!ok(10,"0")&&!ok(11,"1")&&!ok(12,"0")&&!ok(13,"1","5")&&!ok(14,"-3"));
  assert(!ok(16,"-1")&&!ok(18,"2","-2")&&!ok(20,"-25","25")&&!ok(21,"4","2"));
  assert(!ok(23,"-2","3")&&!ok(24,"5")&&!ok(25,"4")&&!ok(26,"-1")&&!ok(27,"2"));
  assert(!ok(28,"7")&&!ok(29,"3")&&!ok(30,"2"));
});

test("9709 P3 8.4 · initial point, candidate derivative, sign and domain across all trials",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7);
  for(const key of Object.keys(p3InitialConditionsLabs) as P3InitialConditionsModel[]){
    const lab=p3InitialConditionsLabs[key];
    for(let n=0;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=initialTrial(key,seed),{solution:f,x,y,pole}=t,h=1e-5;
      for(const tex of [t.formula,t.condition,"y'="+t.ode])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      if(t.fit)assert.equal(t.matched,t.goal===t.c);
      if(t.branch)assert.equal(t.matched,i===j);
      if(t.verify||t.interval)near(f(t.x0),t.y0);
      if(t.interval){
        assert.equal(t.inside,t.x0<pole?x<pole:x>pole);
        if(x===pole){assert.equal(y,null);continue}
        near(1/y!,pole-x);
      }
      const gradient=(f(x+h)-f(x-h))/(2*h);
      if(t.anchor)near(gradient,2*x+1);
      if(t.multiplier)near(gradient,y!/2);
      if(t.branch){near(gradient*(y!-3),x);near((y!-3)**2-x*x,4)}
      if(t.interval)near(gradient,y!**2);
      if(t.verify){
        near(gradient,t.actual);
        assert.equal(Math.abs(t.required-gradient)<1e-7,!i||x===0);
      }
    }
  }
});
