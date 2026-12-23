import test from "node:test";
import assert from "node:assert/strict";
import {derivedDeck as deck} from "../src/lib/public-derived-functions-deck";
import {checkLesson} from "./public-lesson-checks";

import {derivedGraph,stationary,tray} from "../src/lib/public-derived-functions-tools";

test("18.7 keeps the 123 investigations and three exit questions in order",()=>{
  checkLesson(deck,[
    [2,4],[2,-4],[4,0],"A straight line|Negative for x below zero|Zero at the turn",
    "6x","-12x^2","10x^4",7,0,2,"x^3",-6,36,64,"3x^5",[-2,6],[-12,-12],[8,-16],[-1,-5],12,6,0,3,-2,-0.5,1.5,
    "6x + 4","3x^2 - 8","-3x^2 + 4x + 3","-x + 5","6x^2 - 8x","-1.5x^2 + 6x",[3,-3],[2,9],[3,0],[-2,6],[11,5],[6,4],[1,-4],[2,13],[-1,1],[4,-11],[0.5,-5],[-2,7],[3,3.5],
    [18,9],"2x + 7","2x + 1","2x - 6","2x","2x - 4",-3,4,-8,0,[7,9],"3x^2 + 6x + 2","3x^2 + 6x - 4","3x^2 - 10x + 6","3x^2 - 9","3x^2 + 8x + 4","6x^2 - 6x - 2","-3x^2 + 9","6x^2 - 18x + 4","3x^2 + 6x - 10",17,15,-16,23,17,-12,-2,-16,-0.5,[12,19],
    [-3,-33],[4,16],[3,-1],[6,-2],[-1,-5,2,4],[3,9],[2,-11],[-3,1],
    "Passes through (1, 3)|Has y-intercept 1",[7,-6],[4,6],[11,-14],[-8,-16],[-2,1],[0,2],[1,-3],[3,-1],[1,-2],
    [-0.5,0.5],
    [3,-5,1],[1,9,2],[-2,-11,1],[-1.5,8.25,2],[-1,4.5,1],[-1,7],[1,3],[2,11],[-2,-21],[0,2],[2,-2],[-4,30],[0,-2],[-1,5],[1,-3],[3,27],[-1,-5],[1,4],[3,0],
    [0,2,0],
    [2,20],[10,-10,2.4],[6,36],"Base side is 24 − 2x|Height is x|0 < x < 12",[972,108],[4,1024],
    "2 + 0.5h|(2h + 0.5h²) / h","Chord gradient exceeds 3|The gradients approach 3 as h shrinks to zero",
    [6,3456],
    "9x^2 - 7",[3,-5],[2,-10]
  ],[1,5,27,46,76,84,94,95,114,115,121,123,124],[1,3,5,10,16,27,34,40,46,52,62,76,80,83,85,93,94,95,100,101,114,115,118,120,121,123,124,125,126],7);
});

test("derived graphs agree with central differences and the tangent contains the contact",()=>{
  for(const {model,seed} of deck.fullLesson){
    if(model!=="dfPower"&&model!=="dfCurve"&&model!=="dfTangent"&&model!=="dfTurns"&&model!=="dfBall")continue;
    const {t,at,slope,p,q,meet,points}=derivedGraph(model,seed),h=1e-5;
    const diff=(x:number)=>(at(x+h)-at(x-h))/(2*h);
    for(const x of [-1,0,1,t])assert.ok(Math.abs(slope(x)-diff(x))<1e-6);
    assert.equal(p.m*t+p.b,at(t));
    if(q&&meet!==null)assert.equal(p.m*meet+p.b,q.m*meet+q.b);
    for(const point of points){
      assert.ok(Math.abs(diff(point.x))<1e-6);
      const before=diff(point.x-0.1),after=diff(point.x+0.1);
      assert.equal(point.kind,before*after>0?"no turn":before>0?"maximum":"minimum");
    }
  }
  assert.equal(stationary([1,0,2,0]).length,0);
  assert.equal(stationary([0,0,1,2]).length,0);
  assert.equal(derivedGraph("dfTangent",[0,1,0,0,2,2,1]).meet,null);
  assert.equal(derivedGraph("dfPower",[3,0,0,1]).gradient,"0");
});

test("the cut a sixth of the way in maximises volume and the displayed rate is signed",()=>{
  for(let side=24;side<=36;side++){
    const top=tray([side,side/6]);
    assert.equal(top.rate,0);
    for(let k=1;k<=23;k++){
      const cut=k/2,v=tray([side,cut]);
      assert.ok(v.base>0&&v.volume<=top.volume+1e-8);
      assert.equal(v.volume,cut*side**2-4*side*cut**2+4*cut**3);
      assert.equal(v.rate,side**2-8*side*cut+12*cut**2);
    }
  }
});
