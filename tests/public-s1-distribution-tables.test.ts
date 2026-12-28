import assert from "node:assert/strict";
import test from "node:test";
import {s1DistributionTablesDeck as deck} from "../src/lib/public-s1-distribution-tables-deck";
import {distributionTablesTrial,s1DistributionTablesLabs,type S1DistributionTablesModel} from "../src/lib/public-s1-distribution-tables-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 6.1 · discrete probabilities, signed values, moment cards and missing entries",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_dist_tables_parameters",21,[
    "5,3/8","1/2,1/4","0,1/2","3/8,1/4",90,"3/10","-1/10","0.2, 0.4, 0.4|0.6, 0, 0.4","1/10,4/5","0,1/3",
    "13/10",[1,52],"33/10",1,"27/10","0,1/2","0 and 1","3/4,11/16","9/2,9",[1,1],
    "1/2,1/5","9/25,11/25","1/5,8/5","-1/50,18/25","31/5","1/2,3/10,1/5","2/5,22/5","61/10,441/100","1/10,7/10","2/5,3/10,87/10"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"5","0.375")&&ok(7,"-0.1")&&ok(18,".75","0.6875")&&ok(24,"-.02",".72")&&ok(28,"6.1","4.41"));
  assert(!ok(1,"8","1/5")&&!ok(2,"3/4","1/4")&&!ok(3,"1/8","1/2")&&!ok(4,"1/8","1/8")&&!ok(5,"48"));
  assert(!ok(6,"7/10")&&!ok(7,"1/10")&&!ok(9,"1/10","3/10")&&!ok(10,"0","1/2"));
  assert(!ok(11,"1")&&!ok(12,"1.3","52")&&!ok(13,"1.3")&&!ok(14,"0")&&!ok(15,"3"));
  assert(!ok(16,"0","1")&&!ok(18,"3/4","3/4")&&!ok(19,"9/2","3")&&!ok(20,"2","1"));
  assert(!ok(21,"1/5","1/2")&&!ok(22,".4",".4")&&!ok(23,"1/5","31/5")&&!ok(24,"0","7/10"));
  assert(!ok(25,"27/25")&&!ok(26,".2",".3",".5")&&!ok(27,"0","5"));
  assert(!ok(28,"6.1","2.1")&&!ok(29,"0.1","1.3")&&!ok(30,"0.4","0.3","2.1"));
});

test("Group physical tickets, check every candidate, recompute squared deviations and find a unique matching card",()=>{
  const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9);
  const hits=new Set<string>();
  for(const name of Object.keys(s1DistributionTablesLabs) as S1DistributionTablesModel[]){
    const {fields,result}=s1DistributionTablesLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=distributionTablesTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(t.values.length,t.weights.length);
      if(t.verify){
        assert.equal(t.valid,t.weights.every(n=>n>=0&&n<=10)&&sum(t.weights)===10);
        if(!c)assert.equal(t.mass,10);
        if(!t.valid)continue;
      }
      const units=t.weights.flatMap((n,i)=>Array<number>(n).fill(t.values[i]));
      assert.equal(units.length,t.denominator);
      assert.equal(t.m.first,sum(units));
      assert.equal(t.m.second,sum(units.map(x=>x*x)));
      const mean=sum(units)/units.length;
      close(t.m.spread/t.denominator**2,sum(units.map(x=>(x-mean)**2))/units.length);
      if(t.groups){
        assert.deepEqual(units,t.tickets);
        assert.equal(t.kept,sum(t.freq.filter((_,i)=>[t.values[i]<=z,t.values[i]===z,t.values[i]>=z][c])));
      }
      if(t.balance)close(mean,1+c+3*(k-z)/10);
      if(t.match&&t.correct){
        const key=k+":"+c;
        assert(!hits.has(key));hits.add(key);
        assert.equal([2,4,0,3,1][z],k);
      }
      if(t.recover){
        assert.equal(t.low+t.high,50-5*k);
        assert.equal(2*5*k+5*t.high,5*t.target);
        assert.equal(t.feasible,t.target>=2*k&&t.target<=2*k+5*(10-k));
      }
    }
  }
  assert.equal(hits.size,15);
});
