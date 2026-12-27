import assert from "node:assert/strict";
import test from "node:test";
import {amModulusGraphsDeck as deck} from "../src/lib/public-am-modulus-graphs-deck";
import {modulusTrial,foldProbe,guessFromDrag} from "../src/lib/public-am-modulus-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 1.4a · two directions between expressions and graphs",()=>{
  checkAdditionalHour(deck,"functions-modulus-graphs",21,[
    [-2,3],"~(-1,3)~",6,[-1,1],"−1|0|1",
    "3/2,3",[-3,3],"~y=-x-2~",-3,"Corner at ~(-1,0)~, through ~(0,2)~.",
    [3,-2],2,"~y=\\lvert 3x-6\\rvert~|~y=\\lvert 6-3x\\rvert~",[2,2],9,
    [-1,3],[-1,4],"~x<-1~ or ~x>1~","The curves coincide and the origin is smooth.",[2,1],3,
    3,"~2x(x+2)~|~-2x^2-4x~",10,[2,4,-6],"The height at 1 is 3.",6,
    [-2,4],"The corners are at inputs −1 and 3.|The y-intercept is 3.|The middle peak has height 4.",[-3,12]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(4,"1","-1")&&ok(6,"1.5","3")&&ok(6,"6/4","9/3")&&ok(16,"3","-1"));
  for(const [n,...z] of [[1,2,3],[3,3],[4,1],[6,3,1.5],[7,3,-3],[9,1],[11,3,2],[12,-2],[14,2,-2],[15,3],
    [16,-3,1],[17,-1,-4],[20,1,2],[21,4],[22,-3],[24,5],[25,2,-4,-6],[27,-6],[28,2,-4],[30,3,-12]]){
    assert(!ok(n,...z.map(String)));
  }
});

test("Point, arm, crossing and repeated-root counts stay consistent under reflection",()=>{
  const samples=[(x:number)=>x-1,(x:number)=>2-x,(x:number)=>x*x-4,(x:number)=>1-x*x,(x:number)=>(x-1)**2];
  for(let x=-3;x<=3;x++){
    assert.equal(foldProbe(220+41*x),x);
    for(const [i,f] of samples.entries()){
      const d=modulusTrial("amReflectOutput",[i,x,1,2]);
      assert(d.zeros);
      assert.equal(d.y,f(x));
      assert.equal(d.action,f(x)<0?"Reflect this point":f(x)===0?"On the axis":"Keep this point");
      assert.equal(d.corners,[1,1,2,2,0][i]);
    }
    for(const [i,m] of [-3,-2,-1,1,2,3].entries())for(let b=-3;b<=3;b++){
      const d=modulusTrial("amVBuilder",[i,b,x,2,1]);
      assert(d.zeros);
      assert.equal(d.y,m*x+b);
      assert.equal(d.corners,1);
      assert.equal(d.f(d.vertex),0);
      assert(Math.abs(Math.abs(d.y)-Math.abs(m)*Math.abs(x-d.vertex))<1e-9);
    }
    for(let h=-1;h<=1;h++)for(const [j,k] of [-4,-1,0,2].entries())for(const sign of [0,1]){
      const d=modulusTrial("amFoldRoots",[h,j,sign,x,1,0]);
      assert(d.zeros);
      assert.equal(d.y+0,((x-h)**2+k)*(sign?-1:1)+0);
      assert.equal(d.zeros.length,k<0?2:k===0?1:0);
      assert.equal(d.corners,k<0?2:0);
      assert.equal(d.peak+0,k*(sign?-1:1)+0);
      for(const root of d.zeros)assert.equal(d.f(root)+0,0);
    }
  }
  assert.equal(foldProbe(-99),-3);
  assert.equal(foldProbe(442),3);
});

test("The marked height fixes the magnitude and leaves both inner signs possible",()=>{
  for(const model of ["amRecoverLine","amRecoverParabola"] as const){
    const m=model==="amRecoverLine"?2:1;
    for(let h=-m;h<=m;h++)for(const r of [1,2])for(const target of [1,2,3])
      for(const trial of [1,2,3])for(const sign of [0,1]){
        const d=modulusTrial(model,[h,r,target,trial,sign,2]);
        assert(d.match!==undefined);
        assert.equal(guessFromDrag(252-53*trial),trial);
        const unit=m===2?r:r*r;
        assert.equal(d.y,target*unit);
        assert.equal(d.trial,trial*unit);
        assert.equal(d.guess,sign?-trial:trial);
        assert.equal(d.match,trial===target);
        for(let t=-4;t<=4;t++){
          const value=m===2?t-h:(t-h)**2-r*r;
          assert.equal(d.graph(t,d.guess),Math.abs(value)*trial);
        }
      }
  }
  assert.equal(guessFromDrag(0),3);
  assert.equal(guessFromDrag(402),1);
});
