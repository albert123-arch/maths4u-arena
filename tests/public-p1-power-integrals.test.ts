import assert from "node:assert/strict";
import test from "node:test";
import {p1PowerIntegralsDeck as deck} from "../src/lib/public-p1-power-integrals-deck";
import {powerTrial,p1PowerIntegralsLabs,type P1PowerIntegralsModel} from "../src/lib/public-p1-power-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 8.1 · reverse powers and evaluate directed and improper integrals",()=>{
  checkAdvancedHour(deck,"p1","orig_integration_power_integrals",21,[
    "~x^3-3x+C~",[3,4],[4,-7],"~2x-x^2~|~5-(x-1)^2~|~2x-x^2-9~",3,
    "6,3/2",[-4,-2],10,[5,6],"The raised exponent is zero, so the division is impossible.",
    2,"2,3/2",2,"4,3/4","~-10\\sqrt{6-x}+C~",3,-8,
    "The integral is zero.|The integral from −2 to 0 is −4.|The total geometric area is 8.",[2,0],"5/3",
    "3/2,2","It grows without bound.",6,"15/4,4","No, because the partial area grows without bound.",3,
    "~\\int_0^1 x^{-1/2}\\,dx~|~\\int_1^\\infty x^{-2}\\,dx~",[-1,-2],-9,100
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(6,"6","1.5")&&ok(14,"4","0.75")&&ok(21,"1.5","2")&&ok(24,"3.75","4"));
  assert(!ok(2,"4","3")&&!ok(3,"4","7")&&!ok(5,"-3")&&!ok(6,"18","1/2")&&!ok(7,"4","-2"));
  assert(!ok(8,"2.5")&&!ok(9,"5","-6")&&!ok(11,"4")&&!ok(12,"6","1.5")&&!ok(13,"-2"));
  assert(!ok(14,"4","3")&&!ok(16,"-3")&&!ok(17,"8")&&!ok(19,"2","-2")&&!ok(20,"16/3"));
  assert(!ok(21,"2","3/2")&&!ok(23,"2/3")&&!ok(24,"4","4")&&!ok(26,"6")&&!ok(28,"-3","-2"));
  assert(!ok(29,"9")&&!ok(30,"50"));
});

test("Check slopes, reversed bounds, inner factors and exact changes of cutoff",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-6*Math.max(1,Math.abs(a)),a+" vs "+b);
  const diff=(fn:(x:number)=>number,z:number)=>(fn(z+1e-5)-fn(z-1e-5))/2e-5;
  for(const model of Object.keys(p1PowerIntegralsLabs) as P1PowerIntegralsModel[]){
    const {fields,result}=p1PowerIntegralsLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=powerTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.family||t.directed){
        near(diff(z=>t.rule.F(z)+t.constant,t.x),t.slope);
        near(t.top-t.rule.F(t.x),t.constant);
        if(t.directed){
          near(t.difference,(t.x-t.u)*(t.slope+4*t.rule.f((t.x+t.u)/2)+t.rule.f(t.u))/6);
          near(t.difference,-powerTrial(model,[c,k,n,2]).difference);
        }
      }else if(t.limit){
        const partial=t.partial(n),gap=partial-t.partial(n-1);
        assert(gap>0);
        near(t.partial(n+1)-partial,gap*4**(t.end.tail?t.m:-t.m));
        const totals=[2,null,3,1,null,2];
        if(totals[k-1]===null)assert.equal(t.total,null);
        else{
          near(t.total!,c*totals[k-1]!);
          near(t.total!-partial,t.total!*4**(-n*Math.abs(t.m)));
        }
      }else if(t.n===-1){
        assert.equal(t.coefficient,null);
        assert.match(t.report,/does not apply/);
      }else{
        const z=(2-t.b)/t.a;
        near(diff(u=>t.coefficient!*(t.a*u+t.b)**t.m,z),n*2**t.n);
      }
    }
  }
});
