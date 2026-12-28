import assert from "node:assert/strict";
import test from "node:test";
import {p3ExponentialEquationsDeck as deck} from "../src/lib/public-p3-exponential-equations-deck";
import {exponentialEquationsTrial,p3ExponentialEquationsLabs,type P3ExponentialEquationsModel} from "../src/lib/public-p3-exponential-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 2.3 · threshold direction, integer selection and required precision",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_log_exponential_equations",21,[
    2,"5/2",2,4,0,"2.807","1.591","-0.240","0.596","0.239","0.710","2.409","0.756","-4.607",0,
    4,[4,3],1,"x ≤ 1",5,"x > 3",5,"x ≤ 2","x < 5/2",4,4,1,"3.477",6,2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"2.5")&&ok(8,"-0.240")&&ok(11,"0.710")&&ok(17,"8/2","3"));
  assert(!ok(1,"1")&&!ok(2,"3/2")&&!ok(3,"-2")&&!ok(4,"2")&&!ok(5,"4"));
  assert(!ok(6,"2.808")&&!ok(7,"1.592")&&!ok(8,"-0.24")&&!ok(9,"-0.596")&&!ok(10,"0.238"));
  assert(!ok(11,"0.71")&&!ok(12,"-2.409")&&!ok(13,"0.757")&&!ok(14,"4.607")&&!ok(15,"1"));
  assert(!ok(16,"3")&&!ok(17,"3","4")&&!ok(18,"2")&&!ok(20,"4")&&!ok(22,"4")&&!ok(25,"5")&&!ok(26,"3"));
  assert(!ok(27,"0")&&!ok(28,"3.478")&&!ok(29,"5")&&!ok(30,"3"));
});

test("9709 P3 2.3 · compare all transformed rules with unrounded original powers",()=>{
  for(const key of Object.keys(p3ExponentialEquationsLabs) as P3ExponentialEquationsModel[]){
    const {fields,result}=p3ExponentialEquationsLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=exponentialEquationsTrial(key,v);
      assert.equal(t.report,result(v));
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(t.slope!==0&&t.boundary>=lo&&t.boundary<=hi);
      const original=(x:number)=>{
        const a=t.a**(t.m*x+t.c),b=t.b**(t.n*x+t.d);
        const same=Math.abs(a/b-1)<1e-10;
        return [same,!same&&a<b,same||a<b,!same&&a>b,same||a>b][k];
      };
      assert(Math.abs(t.left(t.boundary)-t.right(t.boundary))<1e-9);
      for(let n=-48;n<=48;n++)assert.equal(t.passes(n/8),original(n/8));
      assert.equal(t.passes(t.boundary),k%2===0);
      if(t.nearest!==null){
        assert(original(t.nearest));
        assert(!original(t.nearest+(t.direction<=2?1:-1)));
      }
    }
  }
});
