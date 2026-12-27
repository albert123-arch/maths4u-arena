import assert from "node:assert/strict";
import test from "node:test";
import {amMappingFunctionsDeck as deck} from "../src/lib/public-am-mapping-functions-deck";
import {arrowTrial,bubbleY,pickBubble,finiteInputs,lineTrial,orderTrial,scanPoint} from "../src/lib/public-am-mapping-functions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 1.1 · functions, image sets, inverses and composition order",()=>{
  checkAdditionalHour(deck,"functions-mappings",21,[
    "It is a function. Two inputs share 3.",3,2,4,"Move the arrow from 4 to target 2.|Swap the outputs of 1 and 2.",
    4,[1,4],[4,3],[0,2],[-5,-1,1,3],
    [3,2],[-1,1],"One-one function",[2,1],"Many-one function","No. The input −1 is outside the domain.",
    4,-3,"~\\{0,1,2,3\\}~",[0,1,4,9],4,
    [9,19],25,-4,"−2|0",[9,7],"4|6",
    [4,2],2,[3,5]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(10,"3","-1","1","-10/2")&&ok(20,"4","0","9","1"));
  for(const [n,...z] of [[2,2],[3,3],[4,3],[7,1,1,4,4],[8,4,4],[9,-1,1],[10,-5,-1,0,1],[11,2,3],[12,1],[14,2,2],[17,2],[18,-5],[20,0,1,2,3],[21,1],[22,19,9],[23,19],[24,4],[26,7,9],[28,4,1],[29,5],[30,5,3]]){
    assert(!ok(n,...z.map(String)));
  }
});

test("Every four-input assignment · missing arrows, shared images and split inputs",()=>{
  for(let n=0;n<625;n++)for(let selected=1;selected<=4;selected++)for(const extra of [0,1]){
    const targets=[1,5,25,125].map(k=>Math.floor(n/k)%5);
    const d=arrowTrial("amArrowEditor",[...targets,selected,extra,0,0]);
    const split=Boolean(extra&&targets[selected-1]);
    assert.deepEqual(d.missing,[1,2,3,4].filter(x=>targets[x-1]===0));
    assert.deepEqual(d.split,split?[selected]:[]);
    assert.equal(d.valid,!targets.includes(0)&&!split);
    assert.equal(d.pairs.length,targets.filter(Boolean).length+Number(split));
    if(d.valid)assert.equal(d.type,new Set(targets).size===4?"One-one function":"Many-one function");
    assert.equal(pickBubble(bubbleY(selected-1,4),4),selected-1);
  }
});

test("Reversal uses the original range and succeeds precisely for one-one functions",()=>{
  for(const [i,inputs] of finiteInputs.entries())for(let r=0;r<5;r++)for(let j=1;j<=4;j++){
    const out=inputs.map(x=>[x*x,x<0?-x:x,x+x+1,3,x*x-2*x+1][r]);
    const range=[...new Set(out)].sort((a,b)=>a-b);
    const f=arrowTrial("amImageSet",[r,i,j,0]),g=arrowTrial("amReverseArrows",[r,i,j,1,0]);
    assert.deepEqual(f.range,range);
    assert.deepEqual(g.source,range);
    assert.deepEqual(g.pairs,f.pairs.map(([x,y])=>[y,x]));
    assert.equal(g.valid,range.length===inputs.length);
    assert.equal(g.marked,out[j-1]);
    assert.equal(f.shared.length,g.split.length);
  }
});

test("Vertical and horizontal scans include endpoints, tangencies and a whole segment",()=>{
  for(let i=0;i<5;i++)for(const h of [0,1])for(let z=-2;z<=4;z++){
    const d=lineTrial([i,h,z,0]);
    const count=i===4&&h?0:i===3?Number(h?z>=-1&&z<=3:z<=2):
      h===Number(i===2)?Number(z>=(i===1?0:-2)&&z<=2):
      z<0?0:z===0||i===1?1:2;
    assert.equal(d.matches.length,count,d.report);
    assert.equal(d.segment,i===4&&h===1&&z===1);
    for(const [x,y] of d.matches){
      assert(Math.abs((h?y:x)-z)<1e-10);
      assert(Math.abs([y-x*x,y-x*x,x-y*y,y-x-1,y-1][i])<1e-10);
    }
    assert.equal(scanPoint(z+.4),z);
  }
});

test("Composition checks the input of f at the correct stage",()=>{
  for(let x=-4;x<=6;x++)for(const restrict of [0,1])for(let r=0;r<3;r++){
    const f=(a:number)=>restrict&&a<0?null:2*a+1;
    const g=(a:number)=>[a*a,a-4,Math.abs(a)][r];
    const fg=orderTrial([r,x,0,2,restrict,2]),gf=orderTrial([r,x,1,2,restrict,2]);
    assert.equal(fg.middle,g(x));assert.equal(fg.out,f(g(x)));
    const mid=f(x);assert.equal(gf.middle,mid);assert.equal(gf.out,mid===null?null:g(mid));
    assert(!/NaN|undefined|null/.test(fg.report+gf.report));
  }
});
