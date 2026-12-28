import assert from "node:assert/strict";
import test from "node:test";
import {s1ConditionalProcessesDeck as deck} from "../src/lib/public-s1-conditional-processes-deck";
import {conditionalProcessesTrial,s1ConditionalProcessesLabs,type S1ConditionalProcessesModel} from "../src/lib/public-s1-conditional-processes-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 6.4 · score mixtures, observation weights and finite rewards",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_dist_conditional_processes",21,[
    "2/25,9/25","1/5,9/25,11/25","31/25,53/25","2/11","4/5","3/10,1/10","9/50,3/5,11/50","9/11","3/5","1/25,1",
    "7/10,4/7","18/7,12/49","2,10/7","4/3",[3,0],"12/25","1/12,5/12,1/2","17/12,59/144","3/10,11/10","8/21,16/21",
    "2/5,9/25,6/25","66/25","19/25,14/5","9/19","62/5,114/25","3/5","S|FS|FF","7/25,18/25","7/3,5/9","19/25,49/25"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,".2","0.36","0.44")&&ok(8,"18/22")&&ok(12,"36/14","24/98")&&ok(22,"2.64"));
  assert(!ok(1,"1/5","3/5")&&!ok(2,"1/5","2/5","2/5")&&!ok(3,"31/25","364/625")&&!ok(4,"2/5")&&!ok(5,"1/5"));
  assert(!ok(6,"3/10","1/6")&&!ok(7,"9/50","30/50","9/50")&&!ok(8,"9/50")&&!ok(9,"18/50")&&!ok(10,"1/10","2/5"));
  assert(!ok(11,"7/10","4/10")&&!ok(12,"20/7","12/49")&&!ok(13,"2","38/7")&&!ok(14,"10/3")&&!ok(15,"3","9"));
  assert(!ok(16,"7/5")&&!ok(17,"2/50","10/50","12/50")&&!ok(18,"17/12","29/12")&&!ok(19,"2/5","11/10")&&!ok(20,"8/50","16/50"));
  assert(!ok(21,"2/5","3/5","2/5")&&!ok(22,"78/25")&&!ok(23,"19/25","76/25")&&!ok(24,"9/25")&&!ok(25,"62/5","14/5")&&!ok(26,"9/25"));
  assert(!ok(28,"7/25","43/25")&&!ok(29,"7/3","4/3")&&!ok(30,"19/25","3"));
});

test("Enumerate weighted tickets, changed boxes, retained scores, signal units and terminal rewards",()=>{
  const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
  for(const name of Object.keys(s1ConditionalProcessesLabs) as S1ConditionalProcessesModel[]){
    const {fields,result}=s1ConditionalProcessesLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=conditionalProcessesTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const kept:number[]=[];
      let joint=0;
      if(t.mixture||t.transfer||t.retry)for(let i=0;i<5;i++){
        if(t.mixture){
          const rows=[[0,1,1,1,2],[0,0,0,1,2],[0,1,2,2,2],[1,1,2,2,2]];
          kept.push(...rows[i<z?k:c]);
        }else if(t.transfer){
          const box=[0,1,2,3].map(j=>Number(j<k)).concat(Number(i<z));
          for(let j=0;j<4;j++)for(let q=j+1;q<5;q++){
            const x=box[j]+box[q];
            kept.push(x);if(x===c&&i<z)joint++;
          }
        }else for(let j=0;j<5;j++)kept.push(t.scores[i<z?0:j<k?1:2]);
      }
      if(t.transfer)assert.equal(joint,t.wa[c]);
      if(t.observe)for(const x of [0,0,1,1,1,1,1,2,2,2])for(let j=0;j<5;j++){
        if(j<[k,z,c][x])kept.push(x);
      }
      if(t.restrict)t.weights.forEach((n,x)=>{if([x>=z,x<=z,x!==z][c])kept.push(...Array<number>(n).fill(x));});
      assert(kept.length>0);
      assert.deepEqual(t.counts,t.values.map(x=>kept.filter(y=>y===x).length));
      assert.equal(t.m.total,kept.length);
      assert.equal(t.m.first,sum(kept));
      const mean=sum(kept)/kept.length;
      assert(Math.abs(sum(kept.map(x=>(x-mean)**2))/kept.length-t.m.spread/kept.length**2)<1e-9);
    }
  }
});
