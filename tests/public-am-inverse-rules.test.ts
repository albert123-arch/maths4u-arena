import assert from "node:assert/strict";
import test from "node:test";
import {amInverseRulesDeck as deck} from "../src/lib/public-am-inverse-rules-deck";
import {inverseRuleTrial,inputProbe} from "../src/lib/public-am-inverse-rules-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const parse=(s:string)=>{
  const [p,q="1"]=s.replace("−","-").split("/");
  return Number(p)/Number(q);
};
const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
test("0606 1.6a · recover exact inputs, excluded values and both identities",()=>{
  checkAdditionalHour(deck,"functions-inverse-rules",21,[
    2,"-5/4","Subtract 3, then divide by 2.",[-5,1],"3/2,1/3",
    "~(4x-2)/3~","-5/2","2,3/2",-3,-4,"~(1-2x)/3~|~(2x-1)/(-3)~",
    -2,[1,-2],"-7/2","~6/(x-2)-1~","~f^{-1}(1)~ is undefined.|~f^{-1}(0)=4~|The inverse never returns 2.",
    [2,1],"~(4-2x)/(x+1)~","-1/2",[-1,2],"The inverse rule is g itself on the same domain.","8/3",
    0,8,[-1,5],"~g(x)=(2-x)/3~","Both substitutions simplify to x for every real x.",
    "-7/2",[1,-2],[2,1]
  ]);
  const ok=(n:number,...z:string[])=>assess(deck.fullLesson[n-1],z).correct;
  assert(ok(2,"-1.25")&&ok(5,"6/4","2/6")&&ok(8,"2","1.5")&&ok(22,"16/6"));
  for(const [n,...a] of [[1,10],[2,-.5],[4,1,-5],[5,1.5,.33],[7,2.5],[8,2,3],[9,3],[10,4],[12,2],
    [13,-2,1],[14,.5],[17,1,2],[19,.5],[20,1,-2],[22,2.67],[23,1],[24,2],[25,1,1],[28,-2.5],[29,-2,1],[30,-1,1]]){
    assert(!ok(n,...a.map(String)));
  }
});

test("Trace signed linear operations and test candidates in either order",()=>{
  for(const [i,a] of [2,3,4,-2,-3].entries())for(let b=-4;b<=4;b++)for(let x=-4;x<=4;x++){
    assert.equal(inputProbe(220+42*x,false),x);
    for(const d of [2,3,4]){
      const t=inverseRuleTrial("amSolveForInput",[i,b,d,x,2]);
      assert(t.kind==="line");
      close((a*parse(t.answer)+b)/d,x);
      close(parse(t.flow[2]),d*x-b);
    }
    for(const reverse of [0,1]){
      const t=inverseRuleTrial("amUndoLine",[i,b,x,reverse,2]);
      assert(t.kind==="line");
      close(parse(t.answer),reverse?(x-b)/a:a*x+b);
      for(const c of [0,1,2]){
        const r=inverseRuleTrial("amTestReverse",[i,b,x,reverse,c,2]);
        assert(r.kind==="test");
        const f=(t:number)=>a*t+b,g=(t:number)=>[1/a,-1/a,a][c]*(t-b);
        close(parse(r.middle),reverse?g(x):f(x));
        close(r.y,reverse?f(g(x)):g(f(x)));
        assert.equal(r.y===x,!c||x===(reverse?b:0));
        assert.equal(r.report.includes("Inverse confirmed"),c===0);
      }
    }
  }
});

test("Both reciprocal forms omit exactly the exchanged coordinates and reverse the actual value",()=>{
  for(const [i,a] of [2,3,6,-2,-3,-6].entries())for(let h=-2;h<=2;h++)for(let k=-2;k<=2;k++){
    const rule=(x:number)=>(k*x+a-k*h)/(x-h),undo=(x:number)=>(h*x+a-h*k)/(x-k);
    for(let x=-4;x<=4;x++)for(const rev of [0,1])for(const model of ["amSwapGaps","amFractionInverse"] as const){
      const d=inverseRuleTrial(model,[i,h,k,x,rev,2]);
      assert(d.kind==="graph");
      assert.equal(inputProbe(220+33*x,true),x);
      assert.equal(d.gap,rev?k:h);
      assert.equal(d.miss,rev?h:k);
      if(x===d.gap){
        assert.equal(d.y,null);
        assert(d.note.includes("excluded"));
      }else{
        assert(d.y!==null&&d.y!==d.miss);
        close(d.y,rev?undo(x):rule(x));
        close(rev?rule(d.y):undo(d.y),x);
        close(parse(d.note.split("y = ")[1]),d.y);
        assert(Math.abs(d.y)<=8);
      }
    }
  }
});
