import assert from "node:assert/strict";
import test from "node:test";
import {s1CombiningDeck as deck} from "../src/lib/public-s1-combining-deck";
import {combiningTrial,s1CombiningLabs,type S1CombiningModel} from "../src/lib/public-s1-combining-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 2.4 · weight both means, combine moments and decode before pooling",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_ct_combining",21,[
    "112,28/3",10,[2,4],"It exceeds 22.|It is below 28.","Equal sizes|Equal means",4,10,[8,12],
    "No integer size works.",20,[16,68],[88,956],18.16,2,[12,12],[4,16],24,21,8,
    "Gap between the means|Combined variance|Combined SD",72,888,8.8,[13,31.6],[0,24],5.6,
    "Decode both groups to x, then pool the totals.",[12,16],5,[10,20]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"112","56/6")&&ok(13,"454/25")&&ok(23,"44/5")&&ok(24,"13","158/5")&&ok(26,"28/5"));
  assert(!ok(1,"112","8")&&!ok(2,"11")&&!ok(3,"4","2")&&!ok(6,"8")&&!ok(7,"6")&&!ok(8,"12","8"));
  assert(!ok(10,"17")&&!ok(11,"16","256")&&!ok(12,"88","7744")&&!ok(13,"95.6")&&!ok(14,"1.75")&&!ok(15,"12","156"));
  assert(!ok(16,"16","4")&&!ok(17,"0")&&!ok(18,"9")&&!ok(19,"4")&&!ok(21,"-108")&&!ok(22,"1428"));
  assert(!ok(23,"-1.4")&&!ok(24,"13","1279")&&!ok(25,"0","0")&&!ok(26,"56")&&!ok(28,"12","4")&&!ok(29,"0")&&!ok(30,"10","4"));
});

test("Check reconstructed samples and the variance decomposition in every experiment",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(s1CombiningLabs) as S1CombiningModel[]){
    const {fields,result}=s1CombiningLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=combiningTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const xs=[t.a,t.b].flatMap(g=>{
        const delta=g.n===1?0:g.sd*Math.sqrt(g.n/2);
        const data=Array.from({length:g.n},(_,i)=>g.mean+(i===0?delta:i===1?-delta:0));
        near(data.reduce((s,x)=>s+(x-g.origin),0),g.first);
        near(data.reduce((s,x)=>s+(x-g.origin)**2,0),g.second);
        near(data.reduce((s,x)=>s+x*x,0),g.squares);
        return data;
      });
      const mean=xs.reduce((s,z)=>s+z,0)/xs.length;
      near(t.mean,mean);
      near(xs.reduce((s,x)=>s+(x-mean)**2,0)/xs.length,t.variance);
      near(t.within+t.between,t.sd**2);
      near(t.a.n*(t.mean-t.a.mean),t.b.n*(t.b.mean-t.mean));
      if(t.target)assert.equal(t.status==="On target",Math.abs(mean-t.aim)<1e-9);
      if(t.split)near(t.within,c*c);
      if(t.coded)near(t.b.second+2*n*t.b.first+t.b.n*n*n,t.b.squares);
    }
  }
});
