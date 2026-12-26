import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amGroupQuotasDeck as deck} from "../src/lib/public-am-group-quotas-deck";
import {quotaExperiment,type AmGroupQuotasModel} from "../src/lib/public-am-group-quotas-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const problem=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return quotaExperiment(q.model as AmGroupQuotasModel,q.seed);
};
// Generate every subset by appending the next available name, independently of groupCount.
function subsets(n:number,r:number){
  const out:number[][]=[];
  function visit(group:number[],from:number){
    if(group.length===r){out.push(group);return;}
    for(let i=from;i<=n-r+group.length;i++)visit([...group,i],i+1);
  }
  visit([],0);
  return out;
}

test("0606 11.3c · all keys, timed route, cases and mathematical notation",()=>{
  checkAdditionalHour(deck,"count-group-choices",21,[
    [8,3,56],21,10,"A, C, E|D, A, B",[1,0],[10,6,60],350,40,"~{}^5C_2\\times{}^6C_2~",0,[120,60],
    [10,74],21,[90,80,15,185],350,200,[1,3,4],30,[40,55],91,"A, B, E|B, D, F|C, D, E",[56,56,112],
    180,[36,24,12,72],14,[27,81,108],90,150,[21,35,56],[60,108,36,204]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(good(2,"42/2")&&!good(1,"9","3","84")&&!good(2,"28")&&!good(4,"A, C, E"));
  assert(!good(5,"0","1")&&!good(6,"10","6","16")&&!good(8,"80")&&!good(10,"1"));
  assert(!good(13,"20")&&!good(14,"90","80","15","170")&&!good(16,"205"));
  assert(!good(17,"1","0","1")&&!good(18,"10")&&!good(19,"55","40")&&!good(20,"56"));
  assert(!good(22,"56","56","56")&&!good(24,"12","24","36","72")&&!good(30,"60","108","36","168"));
  for(const q of deck.fullLesson){
    const d=problem(q.n);
    for(const tex of d.reason)katex.renderToString(tex,{throwOnError:true,strict:"error"});
  }
  for(const q of [2,3,7,8,10,13,15,16,18,20,25,28])assert.equal(problem(q).total,Number(deck.fullLesson[q-1].answer));
  assert.equal(problem(23).picked.count,180);
  assert.equal(problem(27).splits.filter(s=>s.i===2).reduce((v,s)=>v+s.count,0),90);
});

test("0606 11.3c · required names occupy places and exclusions only reduce the pool",()=>{
  for(let n=2;n<=12;n++)for(let r=1;r<=6;r++){
    const teams=subsets(n,r);
    for(let must=0;must<=2;must++)for(let omit=0;omit<=2;omit++){
      const d=quotaExperiment("amReserveSet",[n,r,must,omit,2]);
      const allowed=teams.filter(t=>t.filter(i=>i<must).length===must&&!t.some(i=>i>=n-omit));
      assert.equal(d.total,allowed.length);
      assert.equal(d.need,r-must);
      assert.equal(d.free,n-must-omit);
    }
  }
});

test("0606 11.3c · exact quotas match every group, also with the first red item required",()=>{
  for(let a=1;a<=7;a++)for(let b=1;b<=7;b++)for(let r=1;r<=6;r++){
    const groups=subsets(a+b,r);
    for(const force of [0,1]){
      const counts=Array(7).fill(0) as number[];
      for(const group of groups)if(!force||group.includes(0))counts[group.filter(i=>i<a).length]++;
      for(let k=0;k<=6;k++){
        const d=quotaExperiment("amExactSplit",[a,b,r,k,force,2]);
        assert.equal(d.total,counts[k]);
        assert.equal(d.total,d.red*d.blue);
      }
    }
  }
});

test("0606 11.3c · every interval, empty interval and complement selects the correct bars",()=>{
  for(let a=1;a<=7;a++)for(let b=1;b<=7;b++)for(let r=1;r<=6;r++){
    const groups=subsets(a+b,r);
    const counts=Array(r+1).fill(0) as number[];
    for(const group of groups)counts[group.filter(i=>i<a).length]++;
    for(let lo=0;lo<=6;lo++)for(let hi=0;hi<=6;hi++){
      const d=quotaExperiment("amRangeSplit",[a,b,r,lo,hi,2]);
      assert.deepEqual(d.counts,counts);
      assert.equal(d.total,counts.slice(lo,hi+1).reduce((s,v)=>s+v,0));
      assert.equal(d.all,groups.length);
      assert.equal(d.all-d.total,counts.reduce((s,v,i)=>s+(!d.hit[i]?v:0),0));
    }
  }
});

test("0606 11.3c · the implication accepts B alone while the both-or-neither rule excludes it",()=>{
  for(let n=2;n<=12;n++)for(let r=1;r<=6;r++){
    const counts=[0,0,0,0],totals=Array(7).fill(0) as number[];
    for(const group of subsets(n,r)){
      const a=group.includes(0),b=group.includes(1);
      counts[Number(!a)*2+Number(!b)]++;
      [a&&b,!a&&!b,a!==b,a===b,a||b,!a||!b,!a||b].forEach((v,i)=>{if(v)totals[i]++;});
    }
    for(let rule=0;rule<=6;rule++){
      const d=quotaExperiment("amPairPolicy",[n,r,rule,2]);
      assert.deepEqual(d.cells,counts);
      assert.equal(d.total,totals[rule]);
      d.samples.forEach((s,i)=>{
        if(!counts[i]){assert.equal(s,"");return;}
        assert.equal(s.length,r);
        assert.equal(new Set(s).size,r);
        assert.equal(Number(!s.includes("A"))*2+Number(!s.includes("B")),i);
      });
    }
  }
});

test("0606 11.3c · three-colour allocations include each positive split once and mark impossible splits",()=>{
  for(let a=1;a<=5;a++)for(let b=1;b<=5;b++)for(let c=1;c<=5;c++)for(let r=3;r<=6;r++){
    const tally=new Map<string,number>();
    for(const group of subsets(a+b+c,r)){
      const red=group.filter(i=>i<a).length,green=group.filter(i=>i>=a+b).length,blue=r-red-green;
      if(!red||!blue||!green)continue;
      const key=[red,blue,green].join();
      tally.set(key,(tally.get(key)??0)+1);
    }
    const total=[...tally.values()].reduce((s,v)=>s+v,0);
    for(let shift=0;shift<10;shift++){
      const d=quotaExperiment("amThreePools",[a,b,c,r,shift,2]);
      assert.equal(d.total,total);
      assert.equal(d.splits.length,(r-1)*(r-2)/2);
      assert.equal(d.focus,shift%d.splits.length);
      const seen=new Set<string>();
      for(const s of d.splits){
        const key=[s.i,s.j,s.k].join();
        assert(!seen.has(key));seen.add(key);
        assert.equal(s.i+s.j+s.k,r);
        assert.equal(s.count,tally.get(key)??0);
      }
    }
  }
});
