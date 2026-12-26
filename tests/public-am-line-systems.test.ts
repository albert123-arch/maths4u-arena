import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amLineSystemsDeck as deck} from "../src/lib/public-am-line-systems-deck";
import {lineSystem,signedSurd,type AmLineSystemsModel} from "../src/lib/public-am-line-systems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const problem=(n:number)=>{
  const card=deck.fullLesson[n-1];
  return lineSystem(card.model as AmLineSystemsModel,card.seed);
};
const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);

function verify(d:ReturnType<typeof lineSystem>){
  assert(d.A>0);
  assert.equal(d.points.length,d.D<0?0:d.D===0?1:2);
  for(const {x,y,z,w} of d.points){
    near(w,d.m*z+d.k);
    near(d.side?x:y,w);
    near(d.side?y:x,z);
    if(d.par)near(w,d.a*z*z+d.b*z+d.c);
    else near((x-d.h)**2+d.t*x*y+(y-d.j)**2,d.N);
  }
  for(const {x,y,valid} of d.trial){
    assert.equal(valid,Math.abs((d.side?x:y)-d.line(d.side?y:x))<1e-8);
  }
  const [p,q]=d.points;
  if(q){
    assert(p.z<q.z);
    near(p.z+q.z,-d.B/d.A);
    near(p.z*q.z,d.C/d.A);
  }
}

test("0606 5.1a · ordered intersections, fractions, matching signs and exact coordinates",()=>{
  checkAdditionalHour(deck,"quadratics-simultaneous-line-curve",21,[
    [-2,4,2,-4],[-3,-2,2,3],"~(2,3)~|~(3,2)~","~(\\sqrt{3},3\\sqrt{3})~","1/2,1/2",[-1,1,4,6],[8,0],
    "-2,1,3/2,9/2",2,[-12,0],[-1,4],[2,-2,7,3],[8,-4],"15/2,5/2",[1,-1],[-2,0],8,[1,3],[0,1],[-3,5,8],
    "~(1-\\sqrt{5},2-\\sqrt{5})~|~(1+\\sqrt{5},2+\\sqrt{5})~",[3,3],[-2,-1,1,2],[1,-2,-3],[-1,3,2,-3],
    [1,1],[1,-2,2,-1],[0,5,4,-3],[5,-1,1,3],[-2,-5,3,5]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"-2","-4","2","4")&&!good(7,"0","8"));
  assert(good(8,"-2","1","1.5","18/4")&&!good(8,"-2","1","1.5","4.49"));
  assert(!good(12,"-2","2","3","7")&&!good(29,"1","3","5","-1"));
  assert(!good(28,"4","-3")&&!good(30,"-2","5","3","-5"));
  for(const card of deck.fullLesson){
    const d=problem(card.n);
    verify(d);
    for(const tex of [d.lineText,d.curveText,d.equation,d.length??"0",...d.points.map(p=>p.tex)]){
      katex.renderToString(tex,{throwOnError:true,strict:"error"});
    }
    if(card.format==="ordered"&&card.answer.split(",").length===4){
      const numeric=card.answer.split(",").map(v=>{const [p,q=1]=v.split("/").map(Number);return p/q;});
      assert.deepEqual(numeric,d.points.flatMap(({x,y})=>[x,y]));
    }
  }
});

test("0606 5.1a · sign distribution and simplification preserve both radical branches",()=>{
  assert.equal(signedSurd(4,-1,80,4),"1-\\sqrt{5}");
  assert.equal(signedSurd(-6,2,72,18),"\\frac{-1+2\\sqrt{2}}{3}");
  assert.equal(signedSurd(0,-1,20,4),"\\frac{-\\sqrt{5}}{2}");
  assert.equal(signedSurd(-7,0,17,2),"-7/2");
  assert.deepEqual(problem(4).points.map(p=>[p.X,p.Y]),[["-\\sqrt{3}","-3\\sqrt{3}"],["\\sqrt{3}","3\\sqrt{3}"]]);
  assert.deepEqual(problem(21).points.map(p=>[p.X,p.Y]),[["1-\\sqrt{5}","2-\\sqrt{5}"],["1+\\sqrt{5}","2+\\sqrt{5}"]]);
  assert.equal(problem(21).length,"2\\sqrt{10}");
});

test("0606 5.1a · horizontal and vertical cuts agree with distance from the centre",()=>{
  for(const h of [-4,0,3])for(const j of [-3,0,4])for(const N of [1,5,10,18,25,50]){
    for(let m=-4;m<=4;m++)for(let k=-12;k<=12;k++)for(const side of [0,1]){
      const d=lineSystem("amPairChord",[h,j,N,m,k,side,2]);
      verify(d);
      const offset=side?h-m*j-k:j-m*h-k;
      const halfSquared=N-offset**2/(1+m*m);
      assert.equal(d.points.length,halfSquared<0?0:halfSquared===0?1:2);
      const [p,q]=d.points;
      if(!q){assert.equal(d.length,null);continue;}
      near(Math.hypot(p.x-q.x,p.y-q.y),2*Math.sqrt(halfSquared));
      near(((p.x+q.x)/2-h)**2+((p.y+q.y)/2-j)**2,N-halfSquared);
    }
  }
  assert.equal(problem(17).length,"8");
  assert.equal(problem(20).length,"8");
  assert.equal(problem(22).D,0);
});

test("0606 5.1a · coordinate exchange works in both orientations and preserves equal partners",()=>{
  for(const a of [1,2,3])for(const b of [-6,-1,0,3,6])for(const c of [-12,-4,0,2,12]){
    for(let m=-4;m<=4;m++)for(let k=-12;k<=12;k++){
      const v=[a,b,c,m,k,1,2];
      const p=lineSystem("amPairParabola",v),s=lineSystem("amPairSideways",v);
      verify(p);verify(s);
      assert.equal(p.swapped,p.points.length===2);
      assert.deepEqual(p.points.map(t=>t.tex),s.points.map(t=>"("+t.Y+",\\ "+t.X+")"));
      assert.equal(p.trial.some(t=>!t.valid),p.swapped&&m!==0);
      const x=(m-b)/(2*a),gap=p.curve(x)-p.line(x);
      near(gap,-p.D/(4*a));
    }
  }
  assert.equal(problem(10).D,-12);
  assert.equal(problem(15).points[0].y,-1);
  assert.equal(problem(16).curve(3),-2);
});

test("0606 5.1a · both product signs and the circular case give the same polynomial as direct substitution",()=>{
  for(const t of [-1,0,1])for(const N of [1,3,7,13,19,50])for(let m=-4;m<=4;m++)for(let k=-12;k<=12;k++){
    const d=lineSystem("amPairMixed",[t,N,m,k,2]);
    verify(d);
    for(const x of [-2,0,3]){
      const y=m*x+k;
      near(d.A*x*x+d.B*x+d.C,x*x+t*x*y+y*y-N);
    }
    if(!t)assert.deepEqual(d.points,lineSystem("amPairCircle",[N,m,k,2]).points);
  }
  const d=problem(24);
  assert.deepEqual([d.A,d.B,d.C],[1,-2,-3]);
  assert.equal(problem(26).D,0);
});
