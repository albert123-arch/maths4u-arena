import assert from "node:assert/strict";
import test from "node:test";
import {m1VariableAccelerationDeck as deck} from "../src/lib/public-m1-variable-acceleration-deck";
import {variableTrial,m1VariableAccelerationLabs,type M1VariableAccelerationModel} from "../src/lib/public-m1-variable-acceleration-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 2.4 · derive both functions, set constants and split at sign changes",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_kin_variable",21,[
    19,-6,[1,3],"Rest with no reversal",[-2,8],[-1,0],"Moving in the negative direction and speeding up",2,[3,14],[2,10],
    -1,22,5,16,4,15,[-1,3],5,26,4,[1,3],[4,12],"-4/3",16,6,24,3,[-8,-12],10,[-16,48]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"3","1")&&ok(21,"3","1")&&ok(23,"-8/6"));
  assert(!ok(1,"10")&&!ok(2,"24")&&!ok(3,"1")&&!ok(5,"-2","12")&&!ok(6,"0","-1"));
  assert(!ok(8,"-1")&&!ok(9,"5","10")&&!ok(10,"10","2")&&!ok(11,"-4")&&!ok(12,"21"));
  assert(!ok(13,"8")&&!ok(14,"6")&&!ok(15,"0")&&!ok(16,"12")&&!ok(17,"3","3"));
  assert(!ok(18,"25")&&!ok(19,"30")&&!ok(20,"2")&&!ok(21,"1","1")&&!ok(22,"4","4"));
  assert(!ok(23,"4/3")&&!ok(24,"0")&&!ok(25,"12")&&!ok(26,"16")&&!ok(27,"0"));
  assert(!ok(28,"8","-12")&&!ok(29,"14")&&!ok(30,"-16","16"));
});

test("9709 M1 2.4 · verify all slopes, initial values, shaded integrals and graph bounds independently",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-6);
  const derivative=(fn:(t:number)=>number,x:number)=>(fn(x+.0001)-fn(x-.0001))/.0002;
  for(const key of Object.keys(m1VariableAccelerationLabs) as M1VariableAccelerationModel[]){
    for(let n=0;n<=16;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=variableTrial(key,values);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(m1VariableAccelerationLabs[key].result(values),d.report);
      near(derivative(d.pos,d.t),d.v);near(derivative(d.vel,d.t),d.a);
      if(d.gradient!==undefined)near(derivative(d.trace,d.t),d.gradient);
      assert(d.position>=d.left&&d.position<=d.right);
      assert(d.trace(d.t)>=d.low&&d.trace(d.t)<=d.high);
      const areas=(d.areas??[]).map(({from:x,to:y})=>(y-x)*(d.trace(x)+4*d.trace((x+y)/2)+d.trace(y))/6);
      const signed=areas.reduce((a,b)=>a+b,0);
      if(key==="m1RecoverVelocity"){
        near(d.vel(0),3*i);near(signed,d.v-3*i);
      }
      if(key==="m1RecoverPosition"){
        near(d.vel(0),i?-2:1);near(d.pos(0),j?-4:3);
      }
      if(key==="m1TurningAreas"){
        near(signed,d.displacement);
        near(areas.reduce((a,b)=>a+Math.abs(b),0),d.distance!);
        if(j)near(d.distance!,Math.abs(d.displacement));
        if(n===16&&!j)near(d.distance!,4);
      }
    }
  }
});
