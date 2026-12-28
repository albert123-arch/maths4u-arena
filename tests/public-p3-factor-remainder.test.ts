import assert from "node:assert/strict";
import test from "node:test";
import {p3FactorRemainderDeck as deck} from "../src/lib/public-p3-factor-remainder-deck";
import {factorRemainderTrial,p3FactorRemainderLabs,type P3FactorRemainderModel} from "../src/lib/public-p3-factor-remainder-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 1.5 · divisors, exact remainders and complete real solution sets",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_alg_factor_remainder",21,[
    -4,2,7,1,[0,6],"33/8","32/27","-1/9","-431/256",7,
    -2,"x − 1|2x − 1",[1,-3],-7,-1,[-3,2],[2,-4],[3,1],[-4,3],[7,6],
    [-2,1,3],"-2,1/2,2",[-1,2],[-2,-1,1,2],-2,"-1/2,1,3",0,"41/9",[1,-2],"-2,-3/2,2"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"4.125")&&ok(9,"-862/512")&&ok(22,".5","2","-2")&&ok(24,"1","-2","2","-1")&&ok(30,"-1.5","2","-2"));
  assert(!ok(1,"0")&&!ok(2,"-4")&&!ok(3,"-1")&&!ok(4,"10")&&!ok(5,"6","0"));
  assert(!ok(6,"33/16")&&!ok(7,"32/9")&&!ok(8,"1/9")&&!ok(9,"-1.68")&&!ok(10,"-21"));
  assert(!ok(11,"2")&&!ok(13,"-3","1")&&!ok(14,"7")&&!ok(15,"1"));
  assert(!ok(16,"3","2")&&!ok(17,"-4","2")&&!ok(18,"1","3")&&!ok(19,"-4","-3")&&!ok(20,"7","-6"));
  assert(!ok(21,"1","3")&&!ok(22,"2","-2")&&!ok(23,"-1","-1","2")&&!ok(24,"1","2"));
  assert(!ok(25,"2")&&!ok(26,"1","3","1")&&!ok(27,"3")&&!ok(28,"4.556")&&!ok(29,"-2","1")&&!ok(30,"-2","-1.5"));
});

test("9709 P3 1.5 · verify rational totals, simultaneous constraints and root multiplicities",()=>{
  const number=(s:string)=>{const [n,d=1]=s.split("/").map(Number);return n/d;};
  const at=(p:number[],x:number)=>p.reduce((sum,c,i)=>sum+c*x**(p.length-1-i),0);
  const solutions=new Map<number,number>();
  for(const key of Object.keys(p3FactorRemainderLabs) as P3FactorRemainderModel[]){
    const {fields,result}=p3FactorRemainderLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=factorRemainderTrial(key,v);
      assert.equal(result(v),t.report);
      for(const tex of [t.formula,t.tex,t.d])katex.renderToString(tex,{strict:"error",throwOnError:true});
      if(t.match){
        for(const {actual,target,error,r,known} of t.lines){
          assert.equal(actual,at(t.p,r));
          assert.equal(error,known+i*r+k-target);
        }
        if(t.exact===2)solutions.set(j,1+(solutions.get(j)??0));
        continue;
      }
      assert.equal(number(t.label)*t.a,i);
      assert(Math.abs(number(t.remainder)-at(t.p,t.x))<1e-9);
      t.rows.forEach((row,n)=>{
        assert(Math.abs(number(row.total)-at(t.p.slice(0,n+1),t.x))<1e-9);
        assert(Math.abs(number(row.product)+row.b-number(row.total))<1e-9);
      });
      if(t.roots){
        let p=t.p,hits=0;
        while(p.length>1&&at(p,t.x)===0){
          hits++;
          p=p.slice(0,-1).map((n,idx)=>n*(p.length-1-idx));
        }
        assert.equal(hits,t.hits);
        const candidates=Array.from({length:13},(_,i)=>(i-6)/2);
        assert.deepEqual(t.distinct,candidates.filter(x=>at(t.p,x)===0));
      }
    }
  }
  assert.deepEqual([...solutions.values()],[1,1,1,1,1]);
});
