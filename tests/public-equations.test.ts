import test from "node:test";
import assert from "node:assert/strict";
import {equationsDeck as deck} from "../src/lib/public-equations-deck";
import {checkLesson} from "./public-lesson-checks";
import {balance,equationsLabs,isEquationsModel,isolate,machine,prepare,steps} from "../src/lib/public-equations-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
import {exponentAnswer} from "../src/lib/public-indices-tools";

test("6.2 both parts, exact answer keys and previous index launches",()=>{
  checkLesson(deck,[
    7,1,"Divide by 4, then add 6",-5,"3/2","21/4,3",-7,
    "Add 13 to both sides",-8,-13,"-3/2",23,-3,"Divide both sides by −4|Add 4 to both sides",
    7,7,-7,"7/4","None","Every real number works",0,
    "~4x+9=53~",31,8,12,8,"No, the solution is not a whole number",
    7,-2,17,13,"-8/5","~3-6x=-2x+8~","All real values",
    11,18,"-11/4","~4(x+7)=5(3x-1)~",14,24,
    7,0,-3,5,
    4,"3/2","-1/2","~2(x-1)=x+4~",
    6,"9/11",7
  ],[1,8,15,22,28,35,41,45,49],[1,3,6,8,10,12,14,15,17,19,20,22,24,27,28,30,32,34,35,37,40,41,43,45,47,48,49,50,51],6);
  for(const g of deck.groups){
    const sections=publicLessonsFor(g.reading!).map(d=>d.section);
    const expected=g.reading==="equations-fractional"?["6.2","14.1","14.8"]:
      g.reading==="equations-model"?["6.2","14.1","22.1"]:g.reading!.startsWith("indices-")?["2.5","6.2"]:["6.2","22.1"];
    assert.deepEqual(sections,expected);
  }
  for(const q of deck.fullLesson.filter(q=>q.format==="value"&&![12,36].includes(q.n))){
    const out=isEquationsModel(q.model)?equationsLabs[q.model].result(q.seed):exponentAnswer(q.seed);
    assert.ok(out.endsWith("x = "+q.answer),"Q"+q.n);
    if(q.model==="sameBase"){
      const [n,d=1]=q.answer.split("/").map(Number);
      assert.ok(Number.isInteger(2*n/d)&&Math.abs(n/d)<=9);
    }
  }
});
test("swapping operations, fractional trial inputs and degenerate equations",()=>{
  assert.equal(isolate(machine([4,3,24,0]).coeff),"x = 21/4");
  assert.equal(isolate(machine([4,3,24,1]).coeff),"x = 3");
  assert.deepEqual(balance([7,-4,3,3,7,4]),{x:"7/4",left:"33/4",right:"33/4",tilt:0,sign:"="});
  assert.equal(steps("lnMove",[6,2,6,-9,4]).at(-1)![0],"No solution");
  assert.equal(steps("lnMove",[-3,8,-3,8,4]).at(-1)![0],"All real x");
  assert.equal(steps("lnExpand",[-4,2,-3,3,1,1,5]).at(-1)![0],"x = 9/11");
  assert.equal(steps("lnClear",[2,1,6,1,-4,9,5])[1][0],"6x+3 = 2x−8");
});
test("clearing numerical denominators always preserves equality at each trial input",()=>{
  for(let c=1;c<=12;c++)for(let f=1;f<=12;f++){
    const {coeff:[a,b,d,e]}=prepare("lnClear",[2,-5,c,-3,4,f,1]);
    for(let x=-12;x<=12;x++)assert.equal(Math.sign((a*x+b)-(d*x+e)),Math.sign(f*(2*x-5)-c*(-3*x+4)));
  }
});
