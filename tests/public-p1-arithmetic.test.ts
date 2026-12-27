import assert from "node:assert/strict";
import test from "node:test";
import {p1ArithmeticDeck as deck} from "../src/lib/public-p1-arithmetic-deck";
import {arithmeticLab,p1ArithmeticLabs,type P1ArithmeticModel} from "../src/lib/public-p1-arithmetic-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 6.1 · exact steps, ordered parameters, whole positions and strict thresholds",()=>{
  checkAdvancedHour(deck,"p1","orig_series_arithmetic",21,[
    41,24,[15,-3],"~(-1,2,5)~|~(13,13,13)~|~(3/4,1/4,-1/4)~",41,
    [22,-3],"59/2",100,"31|34",67,348,377,220,3,75,34,[9,4],5,[9,4],"Infinitely many",
    11,7,[5,13],[9,10],11,0,5,-14,196,[8,9,10]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(7,"29.5")&&ok(23,"13","5")&&ok(24,"10","9")&&ok(30,"9","8","10"));
  assert(!ok(1,"45")&&!ok(3,"-3","15")&&!ok(6,"-3","22")&&!ok(7,"30")&&!ok(9,"1","31","34"));
  assert(!ok(11,"696")&&!ok(16,"112")&&!ok(18,"0")&&!ok(19,"4","9")&&!ok(21,"10")&&!ok(22,"6.8"));
  assert(!ok(23,"5")&&!ok(24,"9","9")&&!ok(25,"10")&&!ok(26,"1")&&!ok(27,"7")&&!ok(30,"9"));
});

test("Construct every running total by repeated addition and check the two fixed observations",()=>{
  for(const model of Object.keys(p1ArithmeticLabs) as P1ArithmeticModel[]){
    const {fields,result}=p1ArithmeticLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const input=[n,k,c,2],t=arithmeticLab(model,input);
      assert.equal(t.report,result(input));
      assert.doesNotThrow(()=>katex.renderToString(t.tex,{strict:"error",throwOnError:true}));
      let u=t.a,total=0;
      const terms:number[]=[],sums=[0],hits:number[]=[];
      for(const p of t.points){
        terms.push(u);total+=u;sums.push(total);
        assert.equal(p.u,u);assert.equal(p.total,total);
        if(t.gate&&(c===0?total>=t.target:c===1?total>t.target:total===t.target))hits.push(p.r);
        u+=t.d;
      }
      assert.deepEqual(t.hits,hits);
      assert.equal(t.sum(n),sums[n]);assert.equal(t.term(n),terms[n-1]);
      assert.equal(t.delta,terms.slice(t.back,n).reduce((s,v)=>s+v,0));
      if(t.pin){
        assert.equal(terms[t.i-1],t.left);
        assert.equal(terms[t.j-1]-t.right,c*(t.j-t.i)/2);
        assert.equal(t.error===0,c===0);
      }
      if(t.fold){
        assert(terms.every(u=>u>0));
        for(let r=0;r<n;r++)assert.equal(terms[r]+terms[n-1-r],t.pair);
        assert.equal(n*t.pair,2*sums[n]);
      }
      if(t.prefix)assert.equal(t.back,Math.max(0,n-c));
    }
  }
  assert.deepEqual(arithmeticLab("p1IndexGate",[1,3,2,2]).hits,[5,13]);
  assert.deepEqual(arithmeticLab("p1IndexGate",[1,4,2,2]).hits,[9,10]);
  assert.deepEqual(arithmeticLab("p1IndexGate",[1,5,2,2]).hits,[]);
});
