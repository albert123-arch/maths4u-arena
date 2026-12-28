import assert from "node:assert/strict";
import test from "node:test";
import {s1AllocationsDeck as deck} from "../src/lib/public-s1-allocations-deck";
import {allocationsTrial,s1AllocationsLabs,type S1AllocationsModel} from "../src/lib/public-s1-allocations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 4.4 · group labels, fixed membership, numbered rows and vacancies",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_count_allocations",21,[
    560,560,35,1680,6,[90,15],105,60,280,280,35,15,20,35,40,[12,288],192,8640,90720,528,
    [28,20160],11520,4320,15840,[11,264],2880,108,1260,23040,4320
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"3360/2")&&ok(6,"180/2","90/6")&&ok(9,"1680/6")&&ok(29,"46080/2"));
  const wrong=[3360,280,70,280,3,0,35,10,840,560,70,30,40,70,20,0,240,17280,60480,192,0,23040,8640,15120,0,5760,120,210,11520,8640];
  wrong.forEach((x,i)=>{if(x)assert(!ok(i+1,String(x)));});
  assert(!ok(6,"90","45")&&!ok(16,"6","144")&&!ok(21,"56","40320")&&!ok(25,"10","240"));
});

const fact=(n:number):number=>n<2?1:n*fact(n-1);
function picks(items:string,size:number){
  const out:string[]=[];
  function take(pool:string,chosen:string){
    if(chosen.length===size){out.push(chosen);return;}
    for(let i=0;i<pool.length;i++)take(pool.slice(i+1),chosen+pool[i]);
  }
  take(items,"");
  return out;
}
const left=(s:string,a:string)=>[...s].filter(i=>!a.includes(i)).join("");

test("List allocations and vacancies and verify independent seat counts for every restriction",()=>{
  const people="ABCDEFGHIJKL";
  for(const name of Object.keys(s1AllocationsLabs) as S1AllocationsModel[]){
    const {fields,result}=s1AllocationsLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=allocationsTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.labelled||t.swap){
        const rows=new Set<string>(),pool=people.slice(0,t.n);
        let count=0;
        for(const group of picks(pool,t.u)){
          const rest=left(pool,group);
          for(const next of picks(rest,t.v)){
            count++;
            rows.add([group,next,left(rest,next)].sort().join("/"));
          }
        }
        assert.equal(t.allocations,count);
        if(t.swap)assert.equal(t.divisions,rows.size);
      }
      if(t.anchor){
        const possible=picks(people.slice(0,2*k),k).filter(s=>{
          const ab=s.includes("A")===s.includes("B"),ac=s.includes("A")===s.includes("C");
          return [true,ab,!ab,!ab&&!ac][z];
        });
        assert.equal(t.anchored,possible.length/(c?1:2));
      }
      if(t.seats){
        const n=k*c,same=n*(k-1),near=2*c*(k-1),all=n*(n-1);
        assert.equal(t.pairCount,[same,all-same,near,n*(c-1),all-near,same-near,near][z]);
        assert.equal(t.seatings,t.pairCount*fact(n-2)/(z===6?2:1));
        if(z===2||z===6)assert(!t.partners[k-1].includes(k));
      }
      if(t.spaces){
        const all=picks("01234567".slice(0,k*2),z);
        const feasible=all.filter(r=>{
          const a=[...r].map(Number),f=a.filter(x=>x<k).length;
          const adjacent=a.some(x=>x%k!==k-1&&a.includes(x+1));
          return [true,f===z,2*f===z,!adjacent,f<k&&z-f<k][c];
        });
        assert.equal(t.locations,feasible.length);
        assert.equal(t.filled,feasible.length*fact(2*k-z));
        if(t.filled)assert(feasible.includes(t.indices.filter(t.vacant).join("")));
      }
    }
  }
});
