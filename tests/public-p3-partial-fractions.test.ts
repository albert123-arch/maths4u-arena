import assert from "node:assert/strict";
import test from "node:test";
import {p3PartialFractionsDeck as deck} from "../src/lib/public-p3-partial-fractions-deck";
import {partialFractionsTrial,p3PartialFractionsLabs,type P3PartialFractionsModel} from "../src/lib/public-p3-partial-fractions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 1.6 · clear denominators, retain factor order and handle all required forms",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_alg_partial_fractions",21,[
    [2,-1],[1,2],[0,3],"1/2,3/2",-1,1,[1,-2,2],[-1,2,1],[2,1,-1],-2,
    "x + 1|x − 2|(x − 2)²",1,[2,-1,1],[1,2,-1],[-1,1,2],"Bx + C",[1,2,-1],[-1,2,1],[2,-2,1],2,
    2,[2,-1,1],[-1,1,2],[1,2,-2],"1/2,1,-1",[1,-2,1],3,[1,2,-1],[1,-2,3],[-1,3,1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"3","0")&&ok(4,"0.5","1.5")&&ok(25,"2/4","1","-1"));
  assert(!ok(1,"2","1")&&!ok(2,"2","1")&&!ok(3,"3")&&!ok(4,"1","3")&&!ok(5,"1"));
  assert(!ok(6,"-6")&&!ok(7,"1","2","-2")&&!ok(8,"-1","1","2")&&!ok(9,"-2","1","-1")&&!ok(10,"2"));
  assert(!ok(12,"3")&&!ok(13,"2","1","-1")&&!ok(14,"1","2","1")&&!ok(15,"-1","2"));
  assert(!ok(17,"1","-1","2")&&!ok(18,"-1","4","1")&&!ok(19,"2","-2","-1")&&!ok(20,"3"));
  assert(!ok(21,"1")&&!ok(22,"-1","1")&&!ok(23,"1","1","2")&&!ok(24,"1","-2","2")&&!ok(25,"1","1","-1"));
  assert(!ok(26,"1","-2","-4")&&!ok(27,"2")&&!ok(28,"-1","2","1")&&!ok(29,"1","3","-2")&&!ok(30,"-1","3","0"));
});

test("9709 P3 1.6 · recombine at seven ordinary inputs and confirm one unique fit for every target",()=>{
  const at=(p:number[],x:number)=>p.reduce((sum,c)=>sum*x+c,0);
  for(const key of Object.keys(p3PartialFractionsLabs) as P3PartialFractionsModel[]){
    const {fields,result}=p3PartialFractionsLabs[key],fits=[0,0,0];
    function check(v:number[]){
      if(v.length<fields.length-1){
        const [,lo,hi]=fields[v.length];
        for(let n=lo;n<=hi;n++)check([...v,n]);
        return;
      }
      const t=partialFractionsTrial(key,[...v,2]),[a,b,c]=t.trial;
      assert.equal(result([...v,2]),t.report);
      for(const tex of [t.expression,t.form,...t.cleared])katex.renderToString(tex,{strict:"error",throwOnError:true});
      if(t.matches===3)fits[t.k]++;
      let identical=true;
      for(const x of [-7,-6,-5,-4,4,5,6]){
        const l=at(t.l,x),r=at(t.r,x),f=at(t.f,x),d=l*r*(t.repeat?r:f);
        assert(d!==0);
        const sum=t.two?a/l+b/r:t.three?a/l+b/r+c/f:t.repeat?a/l+b/r+c/(r*r):t.quadratic?a/l+(b*x+c)/r:a+b/l+c/r;
        assert(Math.abs(at(t.sum,x)-sum*d)<1e-9);
        if(Math.abs(at(t.target,x)-sum*d)>1e-9)identical=false;
      }
      assert.equal(t.matches===3,identical);
    }
    check([]);
    assert.deepEqual(fits,[1,1,1]);
  }
});
