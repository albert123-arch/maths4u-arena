import assert from "node:assert/strict";
import test from "node:test";
import {s1CumulativeDeck as deck} from "../src/lib/public-s1-cumulative-deck";
import {cumulativeTrial,s1CumulativeLabs,type S1CumulativeModel} from "../src/lib/public-s1-cumulative-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 1.4 · heights, complementary counts and inverse readings on stated segments",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_rep_cumulative",21,[
    [3,0],[10,32],[24,12],"There are no times from 7 to under 13.|There are 19 times below 13.","0, 7, 23, 23, 52",
    20,40,18,4,60,52,15,7.4,"56/3",80,48,28,39,60,"3/5",[21,42,63],"7,52/3","12,31/3",
    "A by 5 percentage points",[90,19.75],[40,56,10],
    "The rise equals the class frequency.|The model spreads observations uniformly within the class.",
    [12,24,20],20,"11.5,3/10"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(13,"37/5")&&ok(14,"112/6")&&ok(22,"7","104/6")&&ok(30,"23/2","0.3"));
  assert(!ok(1,"8","14")&&!ok(2,"10","24")&&!ok(3,"48","60")&&!ok(6,"12")&&!ok(7,"8")&&!ok(8,"62"));
  assert(!ok(9,"24")&&!ok(10,"36")&&!ok(11,"65")&&!ok(12,"52")&&!ok(13,"7.6")&&!ok(14,"64")&&!ok(15,"48"));
  assert(!ok(16,"64")&&!ok(17,"7")&&!ok(18,"51")&&!ok(19,"36")&&!ok(20,"36/75")&&!ok(21,"25","50","75"));
  assert(!ok(22,"20","60")&&!ok(23,"12","40")&&!ok(25,"19.75","90")&&!ok(26,"40","64","10"));
  assert(!ok(28,"24","48","12")&&!ok(29,"12")&&!ok(30,"30","18"));
});

test("All graph segments preserve frequencies and invert their positive slopes",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(s1CumulativeLabs) as S1CumulativeModel[]){
    const {fields,result}=s1CumulativeLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=cumulativeTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(t.total,t.freq.reduce((s,x)=>s+x));
      assert.equal(t.sums[0],0);
      const units=t.freq.flatMap((z,i)=>{
        const w=t.times[i+1]-t.times[i];
        assert(z>=0);
        near(t.count(t.times[i+1])-t.count(t.times[i]),z);
        return Array<number>(w).fill(z/w);
      });
      const sum=(l:number,r:number)=>units.slice(l,r).reduce((s,x)=>s+x,0);
      if(t.build)near(t.y,sum(0,t.times[n]));
      if(t.forward){near(t.y,sum(0,n));near(t.tail,sum(n,24))}
      if(t.inverse)near(t.count(t.x),t.total*(c?20-n:n)/20);
      if(t.interval)near(t.diff,sum(Math.min(n,c),Math.max(n,c)));
      for(const [i,x] of t.q.entries())near(t.count(x),t.total*(i+1)/4);
      near(t.iqr,t.q[2]-t.q[0]);
      assert(t.iqr>0);
      if(t.quartiles){
        assert.equal(t.total,[80,60,100][k-1]);
        near(t.y,n*t.total/4);
      }
    }
  }
});
