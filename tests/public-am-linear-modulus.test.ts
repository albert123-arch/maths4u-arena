import assert from "node:assert/strict";
import test from "node:test";
import {amLinearModulusDeck as deck} from "../src/lib/public-am-linear-modulus-deck";
import {foldedLine,modulusCuts} from "../src/lib/public-am-linear-modulus-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 4.1a · one hour with original problems, exact roots and sign choices",()=>{
  checkAdditionalHour(deck,"equations-inequalities-graphs-linear-modulus-equations",21,[
    [-8,8],"4/3,4",[-2,2],"-1|4",[3,6],"-2,10/3","1,5/2","-7/2",0,[1,4],
    "2/3,4",[-3,1],4,0,2,"-7/2,1/6",[-1,5],-1,"~(3x+2)^2=(x-4)^2~|~(2x+6)(4x-2)=0~",
    "9/5,5",2,"~x\\ge2~","~x\\le-3~","Every real x",7,[2,1],"~k>0~",[-2,3],"3/4","5/3,9/5"
  ]);
  const correct=(n:number,...answers:string[])=>assess(deck.fullLesson[n-1],answers).correct;
  assert(correct(11,"4","4/6"));
  assert(correct(30,"18/10","10/6"));
  assert(!correct(30,"1.67","1.8"));
  assert(!correct(13,"2"));
  assert(!correct(22,"~x>2~"));
  assert(!correct(29,"1"));
});

test("0606 4.1a · reflection preserves the input and changes only negative heights",()=>{
  for(let a=-4;a<=4;a++)for(let b=-8;b<=8;b++)for(let t=-5;t<=5;t+=0.5){
    const {rows,vertex}=foldedLine([a,b,t,1]);
    assert.deepEqual(rows.map(p=>p.x),[t-1,t,t+1]);
    for(const p of rows){
      assert.equal(p.signed,a*p.x+b);
      assert.equal(p.folded,Math.sqrt(p.signed**2));
    }
    assert.equal(vertex.startsWith("Vertex"),a!==0);
  }
  assert.equal(foldedLine([-3,4,1,1]).vertex,"Vertex at (4/3, 0).");
});

test("0606 4.1a · equations in the lesson have the specified graph intersections",()=>{
  const intersections=(n:number)=>{
    const q=deck.fullLesson[n-1];
    assert(q.model==="amLevelCuts"||q.model==="amLineCuts"||q.model==="amTwinCuts");
    return modulusCuts(q.model,q.seed);
  };
  for(const n of [6,7,8,10,11,12,13,15,16,17,18,20,28,29,30]){
    const data=intersections(n);
    assert.equal(data.roots.map(p=>p.exact).join(","),deck.fullLesson[n-1].answer);
    assert(data.roots.every(p=>p.y>=0));
  }
  for(const n of [9,14])assert.equal(intersections(n).points.filter(p=>p.accepted).length,0);
  assert.deepEqual(intersections(13).points.map(p=>[p.exact,p.target,p.accepted]),[["2","-1",false],["4","3",true]]);
  assert.deepEqual(intersections(21).points.map(p=>p.exact),["2","4"]);
  assert.equal(intersections(15).points.length,1);
  assert.equal(intersections(22).solution,"x ≥ 2.");
  assert.equal(intersections(23).solution,"x ≤ -3.");
  assert.equal(intersections(24).solution,"Every real x.");
});

test("0606 4.1a · compare with direct substitution on a rational grid including degenerate graphs",()=>{
  for(let a=-2;a<=2;a++)for(let b=-3;b<=3;b++)for(let c=-2;c<=2;c++)for(let d=-3;d<=3;d++){
    for(const twin of [false,true]){
      const {points,roots,all,ray}=modulusCuts(twin?"amTwinCuts":"amLineCuts",[a,b,c,d,2]);
      assert.equal(new Set(points.map(p=>p.x)).size,points.length);
      for(const p of points){
        const [n,k=1]=p.exact.split("/").map(Number);
        assert.equal(p.x===n/k,true);
        const left=Math.abs(a*n+b*k),right=c*n+d*k;
        assert.equal(left,Math.abs(right));
        assert.equal(p.accepted,left===(twin?Math.abs(right):right));
      }
      // All denominators are at most 4, so twelfths include every isolated root here.
      for(let n=-84;n<=84;n++){
        const x=n/12,left=Math.abs(a*n+12*b),right=c*n+12*d;
        const included=all||(ray?(ray.right?x>=ray.edge:x<=ray.edge):roots.some(p=>p.x===x));
        assert.equal(included,left===(twin?Math.abs(right):right));
      }
    }
  }
});

test("0606 4.1a · fixed heights, moving intercepts and shared arms include the boundary",()=>{
  for(let h=-4;h<=12;h++){
    const target=h>0?2:h===0?1:0;
    assert.equal(modulusCuts("amLevelCuts",[3,-8,h,1]).roots.length,target);
    assert.equal(modulusCuts("amLineCuts",[2,0,1,h,1]).roots.length,target);
    assert.equal(modulusCuts("amLevelCuts",[0,-3,h,1]).all,h===3);
  }
  assert.equal(modulusCuts("amLineCuts",[-3,2,3,-2,2]).solution,"x ≥ 2/3.");
  assert.equal(modulusCuts("amLineCuts",[0,2,0,-2,2]).solution,"No real solution.");
  assert.equal(modulusCuts("amTwinCuts",[0,2,0,-2,2]).all,true);
  assert.equal(modulusCuts("amLevelCuts",[0,0,0,2]).all,true);
});
