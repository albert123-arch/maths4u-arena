import assert from "node:assert/strict";
import test from "node:test";
import {p1IntegralAreasDeck as deck} from "../src/lib/public-p1-integral-areas-deck";
import {areaTrial,p1IntegralAreasLabs,type P1IntegralAreasModel} from "../src/lib/public-p1-integral-areas-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 8.3 · strip sums, multiple changes of order and horizontal bounds",()=>{
  checkAdvancedHour(deck,"p1","orig_integration_areas",21,[
    [1,5],"7/4,2","15/2","Right endpoints give the lower sum.|The upper sum is 7.|The exact area is ~16/3~.","9/4",
    [4,5],"46/3","14/3","The signed integral is zero.|The total area is 5.|The sign changes at three interior inputs.",3,
    "0,3,9/2","9/2","64/3","All three remain unchanged.","2/3",
    8,"49/6","~(-1,0)~|~(1,2)~","-4/3,4","16/3","1,4/3","16/3",
    "~\\int_0^3(3y-y^2)\\,dy~",2,"9/2",3,"11/3,5/3","-32/3,32/3",4,"13/6"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(2,"1.75","2")&&ok(6,"4","5")&&ok(11,"0","3","4.5")&&ok(30,"26/12"));
  assert(!ok(1,"5","1")&&!ok(2,"1.75","3.75")&&!ok(3,"6")&&!ok(5,"6.25")&&!ok(6,"4","4"));
  assert(!ok(7,"6")&&!ok(8,"-14/3")&&!ok(10,"1")&&!ok(11,"3","0","4.5")&&!ok(12,"10/3"));
  assert(!ok(13,"32/3")&&!ok(15,"4/3")&&!ok(16,"0")&&!ok(17,"9/2")&&!ok(19,"4/3","4"));
  assert(!ok(20,"8/3")&&!ok(21,"2","4/3")&&!ok(22,"32/3")&&!ok(24,"-2")&&!ok(25,"10/3"));
  assert(!ok(26,"-3")&&!ok(27,"5/3","11/3")&&!ok(28,"32/3","32/3")&&!ok(29,"8")&&!ok(30,"9/2"));
});

test("All slices agree with exact cubic quadrature and the gap has one sign on each piece",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7,a+" vs "+b);
  for(const model of Object.keys(p1IntegralAreasLabs) as P1IntegralAreasModel[]){
    const {fields,result}=p1IntegralAreasLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=areaTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const gap=(z:number)=>t.a(z)-t.b(z);
      const exact=(l:number,r:number)=>(r-l)*(gap(l)+4*gap((l+r)/2)+gap(r))/6;
      near(t.signed,exact(t.low,t.end));
      near(t.area,t.pieces.reduce((s,p)=>s+Math.abs(exact(p.l,p.r)),0));
      for(const z of t.cuts)near(gap(z),0);
      for(const p of t.pieces){
        near(p.signed,exact(p.l,p.r));
        for(let i=0;i<=32;i++)assert(gap(p.l+(p.r-p.l)*i/32)*p.signed>=-1e-10);
      }
      if(t.strips){
        assert(t.lower<=t.area+1e-9&&t.upper>=t.area-1e-9);
        near(t.upper-t.lower,(t.high-t.low)*Math.abs(gap(t.high)-gap(t.low))/n);
        near((t.lower+4*t.mid+t.upper)/6,t.area);
      }
      if(t.between||t.side)near(t.area,t.signed);
      if(t.between)near(t.gap,areaTrial(model,[n,k,0,2]).gap);
    }
  }
});
