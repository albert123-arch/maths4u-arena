import test from "node:test";
import assert from "node:assert/strict";
import {linesDeck as deck} from "../src/lib/public-lines-deck";
import {checkLesson} from "./public-lesson-checks";
import {across,bisector,compare,linesLabs,segment,through} from "../src/lib/public-lines-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Straight lines covers eight strands in order and preserves all original keys",()=>{
  checkLesson(deck,[
    [-3,5],[-2,-3],"(0, 6)|(0, 0)|(0, −8)",[-4,-7],[-5,6],
    [-5,-1,5],[7,3,0],[7,1,-8],[-8,4,8],[1,1],[0,2,5],6,"(-2, 7)|(3, -3)",[6,3,-3],
    [3,1],[3,5],[3,-1],[-2,2],[0,5],[-2,-3],[-2,0],"Infinitely many",[4,12],13,"1/2,3","-1/2,1/2",11,[4,-2],
    "One meeting point","Distinct and parallel","One meeting point","One meeting point","Distinct and parallel",6,6,13,5,[-3,7],"y = 7 − 2x",8,"y = 3x + 2|y = 2",7,-3,[-2,5],
    "x = -4","y = 6","x = 0","y = -3","x = 5","y = 0",0,"The horizontal change is zero",[6,-4],8,11,-3,[4,4],"(2, -6)|(2, 0)|(2, 2)",[6,8],"Vertical at x = −3",
    "3/2","-2/3","1/5",0,"-7/2","3/7",-1,6,"3/2","-1/2","1/2","-1/10",2,"-3/2","Right 8, down 6|Left 4, up 3|Right 12, down 9",20,45,2,"Rise −5, run 2","-1/4",5,
    3,"-1/2","-3/2","3/4",0,"-3/4","-5/4","1/6",4,"-13/2","The run is zero|The equation is x = 4|The gradient is not defined","-4/3",1,-1,8,"-3/4",
    [-3,4],[1,-7],[-1,2],[0,-6],[5,0],"3/5,-2","-1/2,3",[-3,5],"4/3,2","-3/4,-5/4","5/2,0","-4/3,2","-1/5,-3","3/2,7",-10,
    "3x-4","-3x+5","x","-x-6","(1/2)x+4","(-2/5)x+1","(2/3)x-2","(-5/3)x","2x-7","-3x-1","x-4","-x-2","(1/2)x+5","(-2/3)x+3","(3/2)x+5/2","2x+9","-3x+18","y = −2x + 3",
    "2x-1","-3x-2","(1/2)x+3","(-2/3)x-4/3","(4/3)x+5/3","(3/2)x+1","(-3/2)x+9/2","(-5/4)x-7/2","(1/2)x+3/2","(-2/3)x","-3x+52",-1,11,"(4, 10)",-5,"Infinitely many",[-2,11],
    "2x-4","-3x-9","-x+5","(1/2)x+1","(-2/3)x","(5/2)x","(-3/4)x+3/2","(4/3)x+17/3","They coincide",-2,-3,"4x − 2y = 8|y − 2x = 7",24,10,"x+4",
    "-1/5","1/4",-1,"5/3","-7/2","3/4","(-1/2)x","(1/3)x+1","(-3/2)x-2","4x-2","(2/5)x-2","(-3/4)x+13/2","y = −6",-4,4,[3,5],
    [3,6],[-2,6],"7/2,-7",[-2,-6],"-5/4,5",[7,7],[8,6],[-5,2],[-3,-4],"10/3,5/2",[2,-7],"Both crossings are the origin",9,12,
    26,-11,0,22,3,-7,"5/6","-7/4",[-6,4],23,4,"Any real number works",
    10,13,15,13,11,53,74,25,"AC",[0,6],
    [1,1],[-2,4],[0.5,-1.5],[-5.5,-5.5],[0,0],[3,-2.5],[-6,7],[5,2],[4,-2],[-3,-7],[3,-1],-6,
    "-3x+2","(3/4)x+11/4","(-1/2)x+3/2","-x+1",-2,3,
    "-1/2,3","-2x+3",[0,2,10]
  ],[1,6,15,29,45,61,82,98,113,131,148,163,179,193,205,215,227,233],[1,6,13,15,25,29,48,62,75,88,104,114,140,151,166,175,181,199,205,217,229,233,234,235],11);
  for(const [n,expr] of [[117,"x/2+4"],[127,"(3x+5)/2"],[228,"(3x+11)/4"],[234,"3-2*x"]] as const){
    const q=deck.fullLesson[n-1];
    assert.ok(assessExpression(q,[expr]).correct);
    assert.ok(!assessExpression(q,[expr+"+1"]).correct);
  }
});

test("Parallel, coincident, missing crossings and undefined directions stay distinct",()=>{
  assert.equal(compare([1,3,-1,-2]),"Meet at (-5/2, 1/2).");
  assert.match(compare([3,-2,3,-2]),/coincide/);
  assert.match(compare([-2,6,-2,-6]),/Parallel/);
  assert.match(across([0,1,0]),/whole axis/);
  assert.match(across([0,4,1]),/none/);
  assert.equal(through([2,5,2,3]),"x = 2");
  assert.match(through([2,5,2,5]),/distinct/);
  assert.equal(linesLabs.lnNormal.result([1,0,3,2]),"x = 3");
  assert.equal(linesLabs.lnParallel.result([2,0,3,-4]),"y = -4");
  assert.equal(segment([0,3,2,2]),"Midpoint (1, 2.5) · length √5");
  assert.equal(bisector([-3,-1,2,4]),"y = -x+1");
  assert.match(bisector([3,3,3,3]),/Separate/);
});

test("Reversing the endpoints preserves the line, length and perpendicular bisector",()=>{
  for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)
    for(let u=-3;u<=3;u++)for(let v=-3;v<=3;v++){
      const points=[x,y,u,v],other=[u,v,x,y];
      for(const model of [through,bisector,segment])assert.equal(model(points),model(other));
      if(x===u&&y!==v)assert.equal(bisector(points),"y = "+((v+y)%2?(v+y)+"/2":(v+y)/2));
      if(y===v&&x!==u)assert.equal(bisector(points),"x = "+(x+u)/2);
    }
});
