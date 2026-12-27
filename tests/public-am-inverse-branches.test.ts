import assert from "node:assert/strict";
import test from "node:test";
import {amInverseBranchesDeck as deck} from "../src/lib/public-am-inverse-branches-deck";
import {branchProbe,branchTrial} from "../src/lib/public-am-inverse-branches-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 1.6b · signs, endpoints and restrictions after squaring",()=>{
  checkAdditionalHour(deck,"functions-restricted-inverses",21,[
    0,1,"~-1-\\sqrt{x}~",0,"~2-\\sqrt3~",
    2,"~-2-\\sqrt{x+1}~",[2,1],-3,"−2|−1|2","~2+\\sqrt{-1-x},\\ x\\leq-1~",
    [1,5],"~[0,4)~","1|2|3","~(-3,1]~",[-2,-3],
    6,"~(x-2)^2-1,\\ x\\leq2~",-2,"−2",[-1,1],"3 is outside the inverse domain.",
    3,-2,"~2-x~","It is undefined because the inner value is −2.",[-2,-1],
    [-2,-3],"~[-3,1)~",[-3,2]
  ]);
  const ok=(n:number,...z:string[])=>assess(deck.fullLesson[n-1],z).correct;
  assert(ok(12,"2/2","10/2")&&ok(30,"-9/3","4/2"));
  for(const [n,...a] of [[1,-4],[2,3],[4,1],[6,0],[8,1,2],[9,1],[12,-1,1],[16,0,1],[17,4],[19,2],
    [21,1,-1],[23,-1],[24,1],[27,-2,3],[28,-2,1],[30,-3,1]])assert(!ok(n,...a.map(String)));
});

test("Independently vary the opening, chosen side and vertex of each parabola",()=>{
  for(let h=-2;h<=2;h++)for(let k=-2;k<=2;k++)for(const side of [0,1])for(const down of [0,1]){
    const s=side?-1:1,t=down?-1:1;
    const f=(x:number)=>t*x*x-2*t*h*x+(k+t*h*h);
    for(let x=-5;x<=5;x++){
      const d=branchTrial("amVertexInverse",[h,k,side,down,x,1,2]);
      assert.equal(branchProbe(d,220+22*x),x);
      assert.equal(d.valid,down?x<=k:x>=k);
      if(d.valid){
        assert(d.y!==null&&Math.abs(f(d.y)-x)<1e-8);
        assert((d.y-h)*s>=0);
      }else assert.equal(d.y,null);
      if(k===0&&!down){
        const basic=branchTrial("amChooseRoot",[h,side,x,0,1]);
        assert.equal(basic.y,d.y);
        assert.equal(basic.inverse,d.inverse);
      }
    }
    for(let r=-2;r<=2;r++){
      const d=branchTrial("amUndoRadical",[h,k,side,down,r,1,2]);
      assert.equal(branchProbe(d,220+22*(r+h)),r);
      if(r*s<0)assert.equal(d.y,null);
      else{
        assert.equal(d.y,f(r+h));
        assert.equal(h+s*Math.sqrt(t*(d.y!-k)),h+r);
      }
    }
    for(const wrong of [0,1])for(const dist of [0,1,2]){
      const d=branchTrial("amCheckBranch",[h,k,side,down,wrong,dist,1,2]);
      assert.equal(d.x,f(h+s*dist));
      assert.equal(branchProbe(d,220+22*d.x),dist);
      assert.equal(d.y===h+s*dist,!wrong||!dist);
      assert.equal(d.result==="Branch confirmed",!wrong);
    }
  }
});

test("Check every finite interval and transfer open and closed ends independently",()=>{
  for(const h of [-1,0,1])for(const k of [-1,0,1])for(const side of [0,1])for(const down of [0,1])
    for(const near of [0,1])for(let mask=0;mask<4;mask++)for(let x=-5;x<=5;x++){
      const d=branchTrial("amBoundInverse",[h,k,side,down,near,mask,x,1,2]);
      const t=down?-1:1,s=side?-1:1;
      const hit=Array.from({length:5},(_,i)=>i).filter(i=>i+near*near===t*(x-k));
      const distance=hit.length?Math.sqrt(hit[0]+near*near):-1;
      const keep=distance>near&&distance<2||distance===near&&!(mask&1)||distance===2&&!(mask&2);
      assert.equal(d.valid,keep);
      assert.equal(d.y,keep?h+s*distance:null);
      assert.equal(d.domain.left,side?!(mask&2):!(mask&1));
      assert.equal(d.range.right,down?!(mask&1):!(mask&2));
      assert.equal(d.range.lo,down?k-4:k+near*near);
    }
});
