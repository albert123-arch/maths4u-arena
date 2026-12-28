import assert from "node:assert/strict";
import test from "node:test";
import {s1ReconstructionDeck as deck} from "../src/lib/public-s1-reconstruction-deck";
import {reconstructionTrial,s1ReconstructionLabs,type S1ReconstructionModel} from "../src/lib/public-s1-reconstruction-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 3.3 · lower bounds, exceptional counts and valid branches",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_var_reconstruction",21,[
    [9,1.5],"16|18|24","50/3",3,-4,[-4,4],4,1,0,27,[4,9],8,4,9,[6,5],[8,32],15,0,[13,15],[8,2],
    [1,5],[-3,7],"1, 4, 4, 4, 4, 7","Possible for real numbers only",36,0,[24,3],"9,2/3",[-16,16],[13,4]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"18/2","3/2")&&ok(3,"100/6")&&ok(6,"-8/2","8/2")&&ok(28,"9","6/9"));
  assert(!ok(1,"6","1.5")&&!ok(3,"17")&&!ok(4,"20")&&!ok(5,"4")&&!ok(6,"4")&&!ok(7,"-4"));
  assert(!ok(8,"2")&&!ok(9,"1")&&!ok(10,"33")&&!ok(11,"9")&&!ok(12,"2")&&!ok(13,"4.5")&&!ok(14,"1"));
  assert(!ok(15,"5","6")&&!ok(16,"12","32")&&!ok(17,"13")&&!ok(18,"1")&&!ok(19,"15")&&!ok(20,"8","4"));
  assert(!ok(21,"5","1")&&!ok(22,"3","7")&&!ok(25,"12")&&!ok(26,"1")&&!ok(27,"24","18"));
  assert(!ok(28,"4","1.5")&&!ok(29,"-4","4")&&!ok(30,"15","-4"));
});

test("Construct observations from feasible totals and filter every origin and mean",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(s1ReconstructionLabs) as S1ReconstructionModel[]){
    const {fields,result}=s1ReconstructionLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let step=l;step<=h;step++){
      const v=[step,k,c,2],t=reconstructionTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{throwOnError:true,strict:"error"});
      if(t.bound){
        assert.equal(t.gap<0,t.T<t.S**2/t.n);
        if(t.gap>=0){
          const d=Math.sqrt((t.T-t.S**2/t.n)/2);
          const xs=Array.from({length:t.n},(_,i)=>t.S/t.n+(i===0?-d:i===1?d:0));
          near(xs.reduce((s,x)=>s+x*x,0),t.T);
          near(xs.reduce((s,x)=>s+x,0),t.S);
        }
      }
      if(t.branches){
        assert.equal(t.roots.length,t.T<4*step?0:t.T===4*step?1:2);
        for(const x of t.means){near(4*(x*x+step),t.T);assert(c===0||(c===1?x>0:x<0));}
        assert.equal(t.means.length,c===0?t.roots.length:t.T>4*step?1:0);
      }
      if(t.counts){
        const counts=Array.from({length:200},(_,i)=>i+1).filter(n=>
          (n!==1||c===0)&&Math.abs(t.T/n-(t.S/n)**2-c)<1e-10);
        assert.deepEqual(t.matches,counts);
        assert.equal(t.possible(step),counts.includes(step));
      }
      if(t.lost){
        const xs=[t.mean-2,t.mean-2,t.mean+2,t.mean+2].map(x=>x-step);
        near(t.d(step),xs.reduce((s,x)=>s+x,0));
        near(t.e(step),xs.reduce((s,x)=>s+x*x,0));
        assert.equal(t.agree,t.e(step)===t.E&&(c===2||(c===3?t.d(step)>0:t.d(step)===t.D)));
      }
      if(t.witness){
        near(t.stats.sum,c*t.n);
        near(t.stats.squares,t.n*c*c+2*step*step);
        near(t.stats.variance,2*step*step/t.n);
      }
    }
  }
});
