import assert from "node:assert/strict";
import test from "node:test";
import {p3ReciprocalFunctionsDeck as deck} from "../src/lib/public-p3-reciprocal-functions-deck";
import {reciprocalFunctionsTrial,p3ReciprocalFunctionsLabs,trigValues,type P3ReciprocalFunctionsModel} from "../src/lib/public-p3-reciprocal-functions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 3.1 · signs, asymptotes, periods and exact reciprocal identities",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_trig_reciprocal_functions",21,[
    "13/5","-17/8","-7/24","sec|cosec","cot x = 0",-2,30,[-90,90,270],"−1|3|5",[120,240],
    -2,7,-2,90,[30,150],0,-1,[45,225],25,[60,90],
    "16/9","144/25","-5/4","-13/12","16/9",1,[90,270],-2,[90,270],"-5/12"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"2.6")&&ok(8,"270","-90","90")&&ok(18,"225","45")&&ok(21,"32/18")&&ok(23,"-1.25"));
  assert(!ok(1,"5/13")&&!ok(2,"17/8")&&!ok(3,"-24/7")&&!ok(6,"2")&&!ok(7,"90")&&!ok(8,"90","90","270"));
  assert(!ok(10,"60","300")&&!ok(11,"2")&&!ok(12,"6")&&!ok(13,"-8")&&!ok(14,"45")&&!ok(15,"30","210"));
  assert(!ok(16,"1")&&!ok(17,"1")&&!ok(18,"45","135")&&!ok(19,"50")&&!ok(20,"90","60"));
  assert(!ok(21,"7/9")&&!ok(22,"12/5")&&!ok(23,"5/4")&&!ok(24,"13/12")&&!ok(25,"25/9")&&!ok(26,"0"));
  assert(!ok(27,"0","180")&&!ok(28,"2")&&!ok(29,"180","360")&&!ok(30,"5/12"));
});

test("9709 P3 3.1 · six functions across three turns with genuine gaps and cotangent zeros",()=>{
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  for(const key of Object.keys(p3ReciprocalFunctionsLabs) as P3ReciprocalFunctionsModel[]){
    const {fields,result}=p3ReciprocalFunctionsLabs[key];
    for(let a=0;a<=24;a++)for(let i=0;i<=fields[1][2];i++)for(let turn=-1;turn<=1;turn++){
      const seed=[a,i,turn,2],t=reciprocalFunctionsTrial(key,seed);
      assert.equal(t.angle,15*a+360*turn);
      assert.equal(result(seed),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const v=trigValues(t.angle);
      assert.equal(t.ratio,v[t.name]);
      assert.equal(t.base,v[t.other]);
      close(v.sin**2+v.cos**2,1);
      if(a%12===6){
        assert.equal(v.sec,null);assert.equal(v.tan,null);close(v.cot!,0);
      }else{
        close(v.sec!*v.cos,1);close(v.sec!**2,1+v.tan!**2);
        assert(Math.abs(v.sec!)>=1);
      }
      if(a%12===0){
        assert.equal(v.cosec,null);assert.equal(v.cot,null);
      }else{
        close(v.cosec!*v.sin,1);close(v.cosec!**2,1+v.cot!**2);
        close(v.cot!,trigValues(t.angle+180).cot!);
        assert(Math.abs(v.cosec!)>=1);
      }
      if(v.tan!==null&&v.cot!==null)close(v.tan*v.cot,1);
    }
  }
});
