import assert from "node:assert/strict";
import test from "node:test";
import {s1NormalTablesDeck as deck} from "../src/lib/public-s1-normal-tables-deck";
import {s1NormalTablesLabs,tableTrial,tableEntry,type S1NormalTablesModel} from "../src/lib/public-s1-normal-tables-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

test("9709 S1 8.2 · table addresses, signs, scales, intervals and tails",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_norm_normal_areas",21,[
    .9147,"0.1 and 0.04",1.71,"Peak at zero|Shade left of 0.52|More than half shaded","0.0020",
    .0735,.2061,.8508,"~P(Z>1.32)~|~1-\\Phi(1.32)~|~\\Phi(-1.32)~","0.1480","0.9750",
    -1.4,.0968,.2119,.9452,77,.6106,.2726,.7073,"~{-1.1}<Z<{-0.3}~|~0.3\\le Z\\le1.1~",.1934,0,
    .1096,.6318,.151,"53 and 77",.0779,.0202,.2464,.2255
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"9147/10000")&&ok(12,"-7/5")&&ok(25,"0.1510")&&ok(22,"0"));
  assert(!ok(1,".9131")&&!ok(4,"Peak at zero")&&!ok(5,"0.002")&&!ok(10,"0.6480"));
  assert(!ok(14,".7881")&&!ok(17,".1592")&&!ok(23,".0548")&&!ok(30,".7745"));
});

test("Four-place entries agree with independent density integration, including neighbouring columns",()=>{
  const density=(x:number)=>Math.exp(-x*x/2)/Math.sqrt(2*Math.PI);
  let total=.5;
  for(let k=0;k<=259;k++){
    if(k)total+=(density((k-1)/100)+4*density((k-.5)/100)+density(k/100))/600;
    assert.equal(tableEntry(k/100),Number(total.toFixed(4)),String(k));
    assert.equal(tableEntry(-k/100),Number((1-total).toFixed(4)),String(-k));
  }
});

test("Sketch spans match the calculation across every scale, cut, reflection and coincident pair",()=>{
  const cdf=(t:number)=>t===Infinity?1:t===-Infinity?0:tableEntry(t);
  for(const name of Object.keys(s1NormalTablesLabs) as S1NormalTablesModel[]){
    const lab=s1NormalTablesLabs[name];
    function visit(values:number[]){
      if(values.length+1<lab.fields.length){
        const [,lo,hi]=lab.fields[values.length];
        for(let i=lo;i<=hi;i++)visit([...values,i]);
        return;
      }
      const d=tableTrial(name,[...values,2]);
      assert(d.area>=0&&d.area<=1);
      let sum=0;
      for(const [l,r] of d.spans){
        assert(l<=r);
        sum+=cdf(r)-cdf(l);
      }
      assert(Math.abs(sum-d.area)<1e-10);
      assert(Math.abs((d.x-d.mean)/d.sd-d.z)<1e-10);
      assert.equal(lab.result([...values,0]),d.report);
      if(d.mirror){
        assert(Math.abs(tableTrial(name,[d.a,d.b,d.c^1,1]).area-d.area)<1e-10);
        assert(Math.abs(tableTrial(name,[d.a,d.b,d.c^2,1]).area+d.area-1)<1e-10);
      }
    }
    visit([]);
  }
});
