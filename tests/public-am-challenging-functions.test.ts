import assert from "node:assert/strict";
import test from "node:test";
import {amChallengingFunctionsDeck as deck} from "../src/lib/public-am-challenging-functions-deck";
import {challengeTrial,challengeSnap} from "../src/lib/public-am-challenging-functions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const read=(s:string)=>{
  const [n,d=1]=s.replace("−","-").split("/").map(Number);
  return n/d;
};
test("0606 1.X · nonlinear restrictions, both compositions and lost inputs",()=>{
  checkAdditionalHour(deck,"functions-composites",15,[
    "~x\\leq-1~ or ~x\\geq3~",[-5,5],"~1-\\sqrt{y^2+4}~",[-4,2],
    "The range is ~[0,3]~.|~H(H(x))=x~ on ~[0,3]~.|~H^{-1}(2)=\\sqrt5~",
    [2,1],"~x>-2~","1,3/2",-2,[1,-2],
    "~1-\\sqrt{\\log_2 x},\\ x\\geq1~",1,"~gf(1)=-1~|~fg(2)~ is undefined.|~fg(1)=1~","~1/2~","~-1-\\sqrt2~",
    [30,150],[-1,3],"~gf(150^\\circ)=30^\\circ~ and ~fg(2)~ is undefined.","~4\\pi/3~",2,"~-\\sqrt3/2~",
    "g is the inverse of f.|~f^2(1)~ is undefined.|~g(1)=0~","-1/2,2/3,3",2,[1,0],[1,2],"-1,-1/2",
    [-4,2],[-1,1],"It returns x for all real inputs except 0 and 1."
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(8,"1","1.5")&&ok(23,"-0.5","4/6","3")&&ok(27,"-1","-0.5")&&ok(28,"2","-4"));
  for(const [n,...a] of [[2,5],[4,-2,4],[6,1,2],[8,1,1],[9,2],[10,1,2],[12,-3],[16,30,30],[17,1,3],[20,90],
    [23,-.5,.67,3],[24,3],[25,0,1],[26,1],[27,0,-.5],[28,-2,4],[29,3,1]])assert(!ok(n,...a.map(String)));
});

test("Both radicals keep precisely the non-negative radicands, including zero",()=>{
  for(let h=-1;h<=1;h++)for(let r=1;r<=3;r++)for(const sign of [0,1])for(let x=-5;x<=5;x++){
    const d=challengeTrial("amRadicalInputs",[h,r,sign,x,2]);
    assert(d.kind==="curve");
    const accepted=sign?Math.abs(x-h)<=r:Math.abs(x-h)>=r;
    assert.equal(d.y!==null,accepted);
    if(accepted)assert(Math.abs(d.y!**2-Math.abs((x-h+r)*(x-h-r)))<1e-9);
    assert.equal(challengeSnap(220+34*x,d.lo,d.hi),x);
  }
});

test("Check the log and exponential shifts in both orders, including the forbidden boundary",()=>{
  for(const b of [2,3])for(const h of [-1,0,1])for(const g of [-1,0,1])for(let k=-2;k<=2;k++)
    for(let x=-2;x<=4;x++)for(const back of [0,1]){
      const d=challengeTrial("amShiftLogReturn",[b,h,k,g,x,back,2]);
      assert(d.kind==="log");
      assert.equal(d.valid,!back||x>k);
      if(!d.valid){assert.equal(d.values[2],"no value");continue}
      const exp=(t:number)=>b**(t-h)+k,log=(t:number)=>Math.log(t-k)/Math.log(b)+g;
      const z=back?exp(log(x)):log(exp(x));
      assert(Math.abs(read(d.values[2])-z)<1e-9);
      assert.equal(Math.abs(z-x)<1e-9,h===g);
    }
});

test("A real logarithm alone cannot justify a square root or a branch",()=>{
  for(const h of [-1,0,1])for(const l of [0,1])for(const c of [0,1])for(const r of [0,1,2])
    for(let j=0;j<6;j++)for(const back of [0,1]){
      const d=challengeTrial("amPowerBranch",[h,l,c,r,j,back,2]);
      assert(d.kind==="power");
      const y=back?[0,.5,1,2,4,16][j]:2**(r*r);
      assert.equal(d.valid,y>=1);
      assert.equal(d.permitted,y>=1&&(l===c||y===1));
      if(d.valid){
        assert(Math.abs(2**((d.trial-h)**2)-y)<1e-9);
        assert.equal(d.trial===d.original,d.permitted);
      }
      if(back&&!d.permitted)assert.equal(d.values[2],"no value");
    }
});

test("Equal heights and legal angle returns are separate checks",()=>{
  for(const a of [1,2])for(const l of [0,1])for(const c of [0,1])for(let n=0;n<7;n++)
    for(const rad of [0,1])for(const back of [0,1]){
      const d=challengeTrial("amSineBranch",[a,l,c,n,rad,back,2]);
      assert(d.kind==="wave");
      assert.equal(d.valid,l===c||n===6);
      assert(Math.abs(d.f(d.original)-d.f(d.trial))<1e-9);
      assert.equal(d.values[2]==="no value",!!back&&!d.valid);
      assert.equal(d.values[0]===d.values[2],d.valid);
    }
});

test("Every shifted rational chain is evaluated one step at a time before simplifying",()=>{
  for(const h of [-1,0,1])for(let j=0;j<6;j++)for(let x=-4;x<=4;x++){
    const d=challengeTrial("amFractionCycle",[h,j,x,2]);
    assert(d.kind==="cycle");
    let t=x,stop=0;
    for(const [index,op] of [...["ff","fff","fg","gf","gg","ggg"][j]].entries()){
      if(!stop){
        if(t===(op==="f"?h+1:h))stop=index+1;
        else t=op==="f"?h+1/(h+1-t):h+1-1/(t-h);
      }
      if(stop)assert.equal(d.values[index+1],"no value");
      else assert(Math.abs(read(d.values[index+1])-t)<1e-9);
    }
    assert.equal(d.block,stop);
    assert.equal(d.holes.includes(x),stop>0);
    if(!stop&&[1,2,3,5].includes(j))assert(Math.abs(t-x)<1e-9);
  }
});
