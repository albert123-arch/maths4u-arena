import assert from "node:assert/strict";
import test from "node:test";
import {p1BranchesDeck as deck} from "../src/lib/public-p1-branches-deck";
import {branchTrial,p1BranchesLabs,type P1BranchesModel} from "../src/lib/public-p1-branches-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 2.3 · inverse existence, domain cutoffs, endpoint transfer and checked restrictions",()=>{
  checkAdvancedHour(deck,"p1","orig_functions_restricted_inverse",21,[
    [-2,2],0,"~2-x~|~x^3~","This height has a unique source","~x\\le0~|~x>1~|~{-5}\\le x\\le-2~",
    -2,"(6 − t) ÷ 2",[0,1/8],-5,10,5,-1,-1,1,"~{-2}-\\sqrt{t-2}~",-1,
    [-1,8],"~{-1}<t\\le8~",-1,"1|3|8","~{-2}<x<0~",-2,2,-1,"~{-2}+6/(t-1),\\ t\\ne1~",5/2,-2,-4,
    "~1+\\sqrt{t+1},\\ 0\\le t<8~","~x\\le2~"
  ]);
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert.match(branchTrial("p1ReciprocalUndo",[2,-1,-2,2]).report,/Recovered input: 0\.5\./);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"2","-2")&&ok(8,"0","1/8")&&ok(26,"5/2"));
  assert(!ok(1,"-2","-2")&&!ok(8,"1/8","0")&&!ok(12,"5")&&!ok(17,"8","-1")&&!ok(22,"4")&&!ok(23,"-1"));
});

test("Every branch model respects its domain and recovers all the permitted sources",()=>{
  const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
  for(const model of Object.keys(p1BranchesLabs) as P1BranchesModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1BranchesLabs[model].fields;
    for(let t=l;t<=r;t++)for(let i=a;i<=b;i++)for(let k=c;k<=e;k++){
      const d=branchTrial(model,[t,i,k,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      if("inverse" in d)katex.renderToString(d.inverse,{throwOnError:true,strict:"error"});
      if(d.kind==="curve"){
        const falling=model==="p1FallingBranch";
        const fn=(x:number)=>falling?10-2*(x-i)**2:d.quadratic?(x-i)**2+2:[2-x,x*x-1,x*x*x,Math.abs(x)][i-1];
        assert.equal(new Set(d.hits).size,d.hits.length);
        for(const x of d.hits){close(fn(x),t);assert((x-d.h)*k>=0)}
        const increasingOrDecreasing=!d.quadratic&&(i===1||i===3);
        assert.equal(d.one,!!k||increasingOrDecreasing);
        const offset=falling?10-t:d.quadratic?t-2:i===2?t+1:t;
        const single=i===1?2-t:Math.cbrt(t);
        assert.equal(d.hits.length,increasingOrDecreasing?Number(single*k>=0):
          offset<0?0:offset===0||k!==0?1:2);
      }else if(d.kind==="chain"){
        const fn=(x:number)=>[3*x+2,6-2*x,(x+3)**3,x/2-4][i-1];
        if(k)close(fn(d.answer),t);else close(d.answer,fn(t));
      }else if(d.kind==="interval"){
        const [lo,hi]=[[1,4],[-2,1],[2,4],[-2,0]][i-1];
        const legal=(x:number)=>(x>lo||x===lo&&!(k&1))&&(x<hi||x===hi&&!(k&2));
        const values=[...new Set([1-Math.sqrt(t+1),1+Math.sqrt(t+1)])].filter(legal);
        assert.equal(d.x,values[0]??null);
        if(d.x!==null)close((d.x-1)**2-1,t);
        assert.equal(d.range.left,legal(lo===1||lo===2?lo:hi));
        assert.equal(d.range.right,legal(lo===1||lo===2?hi:lo));
      }else if(d.kind==="fraction"){
        assert.equal(d.x===null,t===k);
        if(d.x!==null){assert.notEqual(d.x,i);close(k+6/(d.x-i),t)}
      }else{
        assert.equal(d.ok,k?t>=i:t<=i);
        assert.equal(d.z,d.ok?t:2*i-t);
        assert.equal((d.z-i)**2+2,d.path[1]);
      }
    }
  }
});
