import assert from "node:assert/strict";
import test from "node:test";
import {p3TrigEquationsDeck as deck} from "../src/lib/public-p3-trig-equations-deck";
import {trigEquationsTrial,p3TrigEquationsLabs,type P3TrigEquationsModel} from "../src/lib/public-p3-trig-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 3.5 · excluded zeros, full intervals and unsquared sign checks",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_trig_equations",21,[
    "1 + cos x",90,1,2,"90°",0,[120,240],[90,270],0,[-150,-30],
    [45,225],0,[135,315],1,45,[0,60],[20,60,140],"1/6,1/2",[0,60],3,
    [210,330],[210,330],[45,135,225,315],[45,225],[135,315],[45,315],2,[60,300],4,[30,110,150]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(10,"-30","-150")&&ok(18,".5","2/12")&&ok(23,"315","135","45","225")&&ok(30,"150","30","110"));
  assert(!ok(2,"270")&&!ok(3,"0")&&!ok(4,"1")&&!ok(6,"2")&&!ok(7,"60","300")&&!ok(8,"0","180"));
  assert(!ok(9,"2")&&!ok(10,"210","330")&&!ok(11,"135","315")&&!ok(12,"1")&&!ok(13,"45","225"));
  assert(!ok(14,"3")&&!ok(15,"135")&&!ok(16,"60","180")&&!ok(17,"20","60","180")&&!ok(18,"1/6","5/6"));
  assert(!ok(19,"60","180")&&!ok(20,"4")&&!ok(21,"30","150")&&!ok(22,"30","150")&&!ok(23,"45","225"));
  assert(!ok(24,"135","315")&&!ok(25,"45","225")&&!ok(26,"45","135")&&!ok(27,"4")&&!ok(28,"120","240"));
  assert(!ok(29,"2")&&!ok(30,"30","110","180"));
});

test("9709 P3 3.5 · compare the full graph with independently enumerated admissible branches",()=>{
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  for(const key of Object.keys(p3TrigEquationsLabs) as P3TrigEquationsModel[]){
    const {fields,result}=p3TrigEquationsLabs[key];
    function check(v:number[]){
      if(v.length<fields.length-1){
        const [,lo,hi,inc]=fields[v.length];
        for(let n=lo;n<=hi;n+=inc)check([...v,n]);
        return;
      }
      const seed=[...v,2],t=trigEquationsTrial(key,seed);
      assert.equal(result(seed),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      if(t.reciprocal){
        assert.equal(t.roots.length,Math.abs(t.i)<2?0:Math.abs(t.i)===2?1:2);
        for(const r of t.roots){assert(r!==0);close(r+1/r,t.i);}
      }else if(t.proof){
        if(t.lhs===null)close(t.divisor(t.x),0);
        else close(t.lhs,t.rhs);
      }else{
        const accepted=Array.from({length:t.endpoint},(_,n)=>n).filter(x=>t.valid(x));
        assert.deepEqual(t.hits,accepted);
        if(t.domain&&t.target===0)assert.equal(t.hits.length,0);
        if(t.interval)for(const x of t.hits)close(Math.sin((x*t.i+t.shift)*Math.PI/180),.5);
        if(t.square)for(const x of t.candidates)close(t.left(x)!**2,t.right(x)**2);
      }
    }
    check([]);
  }
});
