import assert from "node:assert/strict";
import test from "node:test";
import {s1MixedBinomialDeck as deck} from "../src/lib/public-s1-mixed-binomial-deck";
import {mixedBinomialTrial,s1MixedBinomialLabs,type S1MixedBinomialModel} from "../src/lib/public-s1-mixed-binomial-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 7.3 · route weights, shared causes and conditional moments",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_bg_mixed_binomial",21,[
    "15/64","59/128","9/256,1/16","3/8,1/4","69/256","9/23","207/512,27/46","1/7",[2,0],"3/5",
    "7/32","27/28","1/2","1/8,3/4","3/2,9/8","1/2,3/8","675/2048","343/1024","3/2,15/16",
    "A fixed number of batches|Independent qualification events|The same qualifying chance",
    "15/16,2/5","32/15","176/225","4/5,4/25","54/67,148/67","66/67",[4,0],"81/118","1/28","2401/4096"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"60/256")&&ok(6,"162/414")&&ok(13,".5")&&ok(17,"1350/4096")&&ok(24,"0.8","0.16"));
  assert(!ok(1,"1/4")&&!ok(2,"3/8")&&!ok(3,"1/16","1/16")&&!ok(4,"3/8","3/8")&&!ok(5,"60/256"));
  assert(!ok(6,"162/1024")&&!ok(7,"414/1024","243/1024")&&!ok(8,"3/5")&&!ok(9,"1","0")&&!ok(10,"1/2"));
  assert(!ok(11,"1/8")&&!ok(12,"27/128")&&!ok(13,"3/4")&&!ok(14,"7/32","9/8")&&!ok(15,"1.5",".75"));
  assert(!ok(16,"3/8","3/8")&&!ok(17,"3/8")&&!ok(18,"1/8")&&!ok(19,"2","1"));
  assert(!ok(21,"15/16","6/16")&&!ok(22,"2")&&!ok(23,"16/3")&&!ok(24,"4/5","4/5")&&!ok(25,"54/256","148/67"));
  assert(!ok(26,"15/16")&&!ok(27,"4","1")&&!ok(28,"81/256")&&!ok(29,"27/28")&&!ok(30,"7/8"));
});

test("Enumerate uniform tickets for the two groups, machine redraws, panels and reports",()=>{
  const count=(n:number,base:number,select:(i:number,r:number)=>boolean)=>{
    const frequency=Array<number>(n+1).fill(0);
    for(let i=0;i<base**n;i++){
      let x=0;
      for(let j=0;j<n;j++)x+=Number(select(Math.floor(i/base**j)%base,j));
      frequency[x]++;
    }
    return frequency;
  };
  const row=(n:number,p:number)=>count(n,4,i=>i<p);
  for(const key of Object.keys(s1MixedBinomialLabs) as S1MixedBinomialModel[]){
    const {fields,result}=s1MixedBinomialLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=mixedBinomialTrial(key,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.pair){
        const b=t.source?3:k,n=t.source?3:2;
        const distribution=count(n+2,4,(ticket,r)=>ticket<(r<n?j:b));
        assert.equal(t.joint,distribution[i]);
        assert.deepEqual(t.diagonal,row(n,j).map((w,x)=>w*(row(2,b)[i-x]??0)));
        assert.deepEqual(t.grid,row(n,j).map(w=>row(2,b).map(y=>w*y)));
      }else{
        let expected:number[]=[];
        if(t.hidden){
          if(k)expected=count(3,16,a=>a%4<(Math.floor(a/4)<i?1:3));
          else expected=row(3,1).map((w,x)=>i*w+(4-i)*row(3,3)[x]);
        }else if(t.batch){
          const pass=(x:number)=>{
            const y=(x&1)+((x>>1)&1)+(x>>2);
            return k?y===j:y>=j;
          };
          expected=count(4,8,pass);
          assert.equal(t.q,[0,1,2,3,4,5,6,7].filter(pass).length);
        }else expected=row(4,j).map((w,x)=>(k?x<=i:x>=i)?w:0);
        assert.deepEqual(t.counts,expected);
        const total=expected.reduce((a,b)=>a+b),mean=expected.reduce((a,w,x)=>a+w*x,0)/total;
        assert.equal(t.m.total,total);
        assert(Math.abs(expected.reduce((a,w,x)=>a+w*(x-mean)**2,0)/total-t.m.spread/total**2)<1e-9);
      }
    }
  }
});
