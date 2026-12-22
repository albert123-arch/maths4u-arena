import test from "node:test";
import assert from "node:assert/strict";
import {furtherEquationsReviewDeck as deck} from "../src/lib/public-further-equations-review-deck";
import {checkLesson} from "./public-lesson-checks";

test("14.R keeps the order of 17 summary, four connected and 15 mixed checks before the exit",()=>{
  checkLesson(deck,[
    [8,9],4,"11/3,2",
    "−7|2.9",[-2,-1,0,1,2],
    [3,5],"-2/3,3","x+7",
    1,[5,3],"Open at −4|Closed at 1.5",
    "(2, 1)|(1, 3)",3,26,
    "(3x-1)(2x+5)","5/2","(x-4)/(x-3)",
    [6,2],[4,3],2,18,
    [-2,2],[-1,3],4,"(2x-5)/(x+2)",
    "x + 2y ≤ 8|2x + y ≤ 10","(2, 3)|(4, 2)",26,[5,0],
    -5,"(x-6)/(x-1)",
    "(x+14)/((x-1)(x+4))",6,
    -4,"(4x-5)(x-3)",7,
    [5,2],-2,"x-7"
  ],[1,4,6,9,12,15,18,22,26,30,32,34,37],[1,3,4,5,6,8,9,11,12,13,15,16,18,19,22,23,26,27,30,32,35,37,38,39],26);
});

test("14.R separates all optimisation extensions and checks the best plans independently",()=>{
  const optional=deck.fullLesson.filter(q=>q.title.startsWith("Optional enrichment")).map(q=>q.n);
  assert.deepEqual(optional,[14,21,28,29]);
  assert.ok(optional.every(i=>!deck.hour.includes(i)));
  for(const [stock,a,b,score,pair] of [[9,3,4,18,[2,3]],[10,5,3,26,[4,2]],[10,5,2,25,[5,0]]] as const){
    const plans=[];
    for(let x=0;x<=stock;x++)for(let y=0;y<=8;y++){
      if(x+2*y<=8&&2*x+y<=stock)plans.push({x,y,value:a*x+b*y});
    }
    assert.equal(Math.max(...plans.map(p=>p.value)),score);
    assert.deepEqual(plans.filter(p=>p.value===score).map(p=>[p.x,p.y]),[pair]);
    if(stock===9)assert.equal(Math.max(...plans.filter(p=>p.x===3).map(p=>p.y)),2);
  }
  // 4x + 5y is twice the first resource use plus the second. The bound is attained.
  assert.equal(4*4+5*2,2*8+10);
  assert.equal(4+2*2,8);
  assert.equal(2*4+2,10);
});

test("14.R checks the original balances, strict endpoints and whole-number constraints",()=>{
  assert.equal(8*2+9*5,61);
  assert.deepEqual([2*2+3*4,2-2*4],[16,-6]);
  assert.deepEqual([3*(11/3)-2*2,6*(11/3)+5*2],[7,32]);
  assert.deepEqual([2*5+3*3,4*5+3],[19,23]);
  assert.deepEqual([4*(-1)+3*3,-4*(-1)+3],[5,7]);
  assert.equal(2*9+5*7,53);
  assert.deepEqual([5+2,5-2],[7,3]);
  const grid=Array.from({length:31},(_,i)=>i-15);
  const steps=[-2,-1,0,1,2];
  assert.deepEqual(grid.filter(t=>t>=-2.5&&t<3),steps);
  assert.deepEqual(grid.filter(x=>7-3*x>=1&&7-3*x<16),steps);
  assert.deepEqual(grid.filter(y=>y>=1&&4+y<=7),[1,2,3]);
  assert.deepEqual(grid.filter(t=>t>=1&&2*t+9>=5*t-3),[1,2,3,4]);
  assert.deepEqual([[2,3],[3,3],[4,2],[5,1]].filter(([x,y])=>x+2*y<=8&&2*x+y<=10),[[2,3],[4,2]]);
});

test("14.R checks squares, factorisations, branch choices and fractions on their domains",()=>{
  const gate=4+3*Math.sqrt(2);
  assert.ok(Math.abs(gate*gate-8*gate-2)<1e-12&&4-3*Math.sqrt(2)<0);
  assert.equal((2.5+1)*(2*2.5-1),14);
  for(const x of [-2/3,3])assert.ok(Math.abs(3*x*x-7*x-6)<1e-12);
  for(let x=-12;x<=12;x++){
    assert.equal(2*x*x-12*x+23,2*(x-3)**2+5);
    assert.equal(3*x*x+12*x+8,3*(x+2)**2-4);
    assert.equal((3*x-1)*(2*x+5),6*x*x+13*x-5);
    assert.equal((4*x-5)*(x-3),4*x*x-17*x+15);
    if(x!==4)assert.ok((x*x+3*x-28)/(x-4)===x+7);
    if(Math.abs(x)!==3)assert.ok((x*x-x-12)/(x*x-9)===(x-4)/(x-3));
    if(x!==-2){
      assert.equal(5*x-1-(3*x+4),2*x-5);
      assert.ok((x*x-5*x-14)/(x+2)===x-7);
    }
    if(x!==-4&&x!==1)assert.ok(Math.abs((x-6)/(x+4)*((x+4)/(x-1))-(x-6)/(x-1))<1e-12);
    if(x>1)assert.ok(Math.abs(3/(x-1)-2/(x+4)-(x+14)/((x-1)*(x+4)))<1e-12);
  }
  assert.ok(Math.abs(15*(3/5-2/10)-6)<1e-12);
});
