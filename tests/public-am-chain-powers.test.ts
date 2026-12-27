import assert from "node:assert/strict";
import test from "node:test";
import {amChainPowersDeck as deck} from "../src/lib/public-am-chain-powers-deck";
import {chainTrial} from "../src/lib/public-am-chain-powers-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 14.3b · evaluate both rates, test the domain and recover an inner factor",()=>{
  checkAdditionalHour(deck,"d1-chain-rule",21,[
    [5,75],12,-24,-96,-4,[5,4],40,-288,"The derivative of the inner function",[0,4],
    .75,-1,[2,.5],-6,"Strictly between −2 and 2","No derivative because the two slopes disagree",
    "-2/9","4/27","4/27",[-3,3],-.125,
    [8,24],"0|2",[108,0],18,-3,0,8,"1/3",-.5
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(11,"3/4")&&ok(13,"2","1/2")&&ok(17,"-4/18")&&ok(20,"3","-3")&&ok(29,"2/6"));
  assert(!ok(1,"5")&&!ok(13,"1/2","2")&&!ok(18,"4/0")&&!ok(20,"3","3")&&!ok(29,"0.333"));
  for(const [n,...a] of [[1,5,150],[2,4],[3,12],[4,-32],[5,5],[6,4,5],[7,10],[8,48],[10,4,0],
    [11,.25],[12,.5],[13,2,1],[14,3],[17,2],[18,-4],[19,-4],[21,.125],[22,8,8],[24,0,108],
    [25,6],[26,3],[27,1],[28,-4],[29,3],[30,-.25]])assert(!ok(n,...a.map(String)));
});

test("Exact products for linear inputs distinguish agreement at one point from a missing factor",()=>{
  for(let a=-4;a<=4;a++)for(let b=-6;b<=6;b++)for(let x=-3;x<=3;x++)for(let n=2;n<=4;n++){
    const state=[x,a,b,n,2],d=chainTrial("amCascadeRates",state),other=chainTrial("amOmittedFactor",state);
    const fn=(t:number)=>(a*t+b)**n;
    assert.equal(d.y,fn(x));
    const exact=(fn(x-2)-8*fn(x-1)+8*fn(x+1)-fn(x+2))/12;
    assert(d.m===exact&&other.m===exact);
    assert.equal(other.same,a===1||a*x+b===0);
  }
});

test("One-sided endpoints, forbidden roots, corners and removable restrictions on the chain formula",()=>{
  for(let i=1;i<=12;i++)for(let x=-3;x<=3;x++){
    for(const model of ["amInnerBend","amInsideRoot","amInverseChain"] as const){
      for(let k=model==="amInnerBend"?2:1;k<=3;k++){
        const d=chainTrial(model,[x,i,k,2]);
        const inside=(t:number)=>[2*t+1,5-2*t,t*t+3,t*t-4,4-t*t,t*t,t*t+8,9-t*t,3*t*t+1,t*t-2*t+2,3*t-2,4-t][i-1];
        assert.equal(d.u,inside(x));
        const power=model==="amInnerBend"?k:model==="amInsideRoot"?[.5,1.5,-.5][k-1]:-k;
        const f=(t:number)=>inside(t)**power;
        const bad=model==="amInverseChain"?d.u===0:model==="amInsideRoot"&&d.u<=0&&!(x===0&&i===6&&k===2);
        assert.equal(d.m===null,bad,model+" "+[x,i,k]);
        if(d.m===null)continue;
        const slope=(f(x+.00001)-f(x-.00001))/.00002;
        assert(Math.abs(slope-d.m)<1e-6*(1+Math.abs(d.m)));
      }
    }
  }
  assert.match(chainTrial("amInsideRoot",[0,6,1,2]).report,/Corner/);
  assert.match(chainTrial("amInsideRoot",[0,6,2,2]).report,/Gradient 0/);
  assert.match(chainTrial("amInsideRoot",[0,6,3,2]).report,/Zero denominator/);
});
