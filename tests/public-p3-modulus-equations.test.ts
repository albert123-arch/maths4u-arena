import assert from "node:assert/strict";
import test from "node:test";
import {p3ModulusEquationsDeck as deck} from "../src/lib/public-p3-modulus-equations-deck";
import {modulusEquationsTrial,p3ModulusEquationsLabs,type P3ModulusEquationsModel} from "../src/lib/public-p3-modulus-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 1.2 · full solution sets, signed restrictions and overlapping rays",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_alg_modulus_equations",21,[
    [-1,4],"-2/3",0,"-3/2,5/2",3,[0,1],"-1/4,5/4",0,"-3,1/2",[-1,-1],
    "-3,1/3",[0,2],[1,-1],"0|6",-1,"2/5","2/3,4",0,-2,"-2/5,2",
    "x ≥ 1","x ≤ 2",0,0,-1,"Every real input",[2,-2],"-1/2,3/2","-1/2,2","-3/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4","-1")&&ok(4,"2.5","-1.5")&&ok(11,"2/6","-3")&&ok(20,"-.4","2")&&ok(30,"-.6"));
  assert(!ok(1,"4")&&!ok(1,"-1","-1")&&!ok(2,"2/3")&&!ok(3,"2")&&!ok(4,"1.5","2.5")&&!ok(5,"6"));
  assert(!ok(6,"-1","1")&&!ok(7,"-.5","1.5")&&!ok(8,"2")&&!ok(9,"3",".5")&&!ok(10,"1","-1"));
  assert(!ok(11,"-3")&&!ok(12,"0","0")&&!ok(13,"2","-1")&&!ok(15,"1"));
  assert(!ok(16,"-4")&&!ok(17,"4")&&!ok(18,"2")&&!ok(19,"-4/5")&&!ok(20,"2","-2/5"));
  assert(!ok(23,"1")&&!ok(24,"1")&&!ok(25,"0")&&!ok(27,"-2","2")&&!ok(28,"1.5")&&!ok(29,"2","1/2")&&!ok(30,"-1"));
});

test("Check exact roots against the original linear expressions on a common grid",()=>{
  for(const key of Object.keys(p3ModulusEquationsLabs) as P3ModulusEquationsModel[]){
    const {fields,result}=p3ModulusEquationsLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=modulusEquationsTrial(key,v);
      assert.equal(result(v),t.report);
      for(const tex of [t.formula,t.expression])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const seen=new Set<number>();
      for(const {candidate:x,label} of t.points){
        const [n,d=1]=label.split("/").map(Number);
        assert.equal(n/d,x);
        assert(Math.abs(t.left(x)-t.right(x))<1e-9);
        assert(Math.abs(x)<=(t.level?8:6));
        assert(Math.abs(t.right(x))<=(t.signed&&Math.abs(t.m)===3?16:10));
        assert(!seen.has(x));seen.add(x);
      }
      for(const {candidate:x} of t.rejected)assert(Math.abs(t.left(x)-t.right(x))>1e-8);
      // All nonzero case coefficients divide 60, including slopes of opposite signs.
      for(let z=-540;z<=540;z++){
        const lhs=t.scale*Math.abs(t.a*z+60*t.b)+60*t.shift;
        const raw=t.m*z+60*t.l;
        const actual=lhs===(t.compare?Math.abs(raw):raw);
        assert.equal(t.ray?raw>=0:seen.has(z/60),actual);
      }
      assert.equal(t.ray,t.parallel&&i===0&&Math.abs(k)===1);
    }
  }
});
