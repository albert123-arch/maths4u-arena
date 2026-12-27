import assert from "node:assert/strict";
import test from "node:test";
import {amFunctionRangesDeck as deck} from "../src/lib/public-am-function-ranges-deck";
import {amFunctionRangesLabs,rangeTrial,inBand,visiblePieces,probeFromPoint,type AmFunctionRangesModel} from "../src/lib/public-am-function-ranges-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 1.2 · complete domains and ranges with endpoint checks",()=>{
  checkAdditionalHour(deck,"functions-domain-range",21,[
    [-3,5],"~-1<y\\le7~","~-2<x\\le2~",[1,-3],"0|2",
    [2,1],"~x\\le1~","~y\\le3~",[2,-1],"2|4|8",-3,
    [1,2],"All real y except −3.","5/2",[-1,3],"The input −1 is excluded.|The output 1 is impossible.|Zero is an output.",
    [-2,7],"~-6<y\\le3~","~1\\le y\\le5~","~-1<y\\le15~","−1|0|2",
    [-4,4],[0,3],"~-4<x<4~",[0,1],"~y\\ge1~",[-3,3],
    [-1,2],[-1,-2],"~1\\le y<10~"
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(14,"10/4")&&ok(14,"2.5")&&ok(27,"3","-3"));
  for(const [n,...v] of [[1,5,-3],[4,0,-3],[6,-2,1],[9,-1,2],[11,3],[12,2,1],[14,2],[15,1,3],[17,-1,7],[22,0,4],[23,-3,3],[25,1,0],[27,3,3],[28,1,2],[29,1,-2]]){
    assert(!ok(n,...v.map(String)));
  }
});

test("Bounded projections agree with a direct inverse-image test at each candidate height",()=>{
  for(const model of ["amLinearWindow","amTurnWindow"] as const){
    for(let a=-2;a<=2;a++)for(let b=-3;b<=3;b++)for(const flip of [0,1])for(let ends=0;ends<4;ends++){
      const d=rangeTrial(model,model==="amTurnWindow"?[a,b,flip,ends,0,0]:[a,b,ends%2,ends>>1,0,0]);
      const contains=(x:number)=>(x>-2||x===-2&&!(ends&1))&&(x<2||x===2&&!(ends&2));
      for(let y=-20;y<=20;y+=.5){
        const r=(y-b)*(flip?-1:1);
        const found=d.linear?a?contains((y-b)/a):y===b:r>=0&&(contains(a+Math.sqrt(r))||contains(a-Math.sqrt(r)));
        assert.equal(inBand(d.range,y),found,d.header+" at "+y);
      }
      assert.equal(inBand(d.domain,-2),contains(-2));
      assert.equal(inBand(d.domain,2),contains(2));
    }
  }
});

test("Every permitted probe satisfies the original rule, including the reciprocal output probe",()=>{
  for(const model of Object.keys(amFunctionRangesLabs) as AmFunctionRangesModel[]){
    const lab=amFunctionRangesLabs[model];
    function visit(v:number[]){
      if(v.length<lab.fields.length-1){
        const [,lo,hi]=lab.fields[v.length];
        for(let j=lo;j<=hi;j++)visit([...v,j]);
        return;
      }
      const d=rangeTrial(model,[...v,2]);
      const {x,y,probe,h,k}=d;
      assert(!/NaN|Infinity|undefined/.test(d.report));
      if(d.root)assert.equal(y!==null,d.m?probe<=h:probe>=h);
      if(d.gap)assert.equal(x!==null,probe!==k);
      if(d.double)assert.equal(y!==null,k?Math.abs(probe)<h:Math.abs(probe)<=h);
      if(x!==null&&y!==null){
        assert(inBand(d.domain,x)&&inBand(d.range,y));
        assert(Math.abs(d.f(x)-y)<1e-9,d.report);
        if(d.root)assert(Math.abs((y-k)**2-(d.m?h-x:x-h))<1e-9);
        if(d.double)assert(Math.abs(x*x+(k?h/y:y)**2-h*h)<1e-9);
      }
      assert.equal(probeFromPoint(d,213+160*probe/d.limit,167-105*probe/d.height),probe);
    }
    visit([]);
  }
});

test("Graphs stop at the visible limits and never join across a missing input",()=>{
  for(let h=-2;h<=2;h++)for(let k=-3;k<=3;k++)for(let c=0;c<4;c++){
    const d=rangeTrial("amReciprocalGap",[h,k,c,k,0]);
    assert.equal(d.x,null);
    const branches=visiblePieces(d);
    assert.equal(branches.length,2);
    for(const [i,branch] of branches.entries())for(const [x,y] of branch){
      assert(i?x>h:x<h);
      assert(Math.abs(y)<=d.height+1e-8);
      assert(Math.abs((x-h)*(y-k)-d.a)<1e-8);
    }
  }
  for(const h of [2,3,4]){
    const d=rangeTrial("amDoubleGate",[h,1,0,2]);
    assert.equal(d.y,1);
    for(const [x,y] of visiblePieces(d)[0])assert(Math.abs(x)<h&&y>=1&&y<=6+1e-8);
  }
});
