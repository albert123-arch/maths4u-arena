import assert from "node:assert/strict";
import test from "node:test";
import {amDerivativeTestsDeck as deck} from "../src/lib/public-am-derivative-tests-deck";
import {testTrial,amDerivativeTestsLabs,type AmDerivativeTestsModel} from "../src/lib/public-am-derivative-tests-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-9)=>assert(Math.abs(x-y)<eps,x+" against "+y);

test("0606 14.9 · give the evidence for a maximum or a minimum",()=>{
  checkAdditionalHour(deck,"d2-applications",21,[
    "Positive, zero, negative",[1,0],"The sign of the first derivative",[2,4],[20,-7],
    [2,4],"The gradient at 3 is 4.",[-1,5],[-16,2],[-2,2],"It is inconclusive.",[4,-4],[-1,3],
    "f has a minimum and g has a maximum.","The gradient changes from positive to negative.|Every non-zero input gives a value below 7.",
    "A minimum at x = −2",1,[-1,1],[2,.5],[1,-1],[3,6],[-2,3],[1.5,-1],[1,3],[.25,1.25],4,
    "~3\\pi/4~|~7\\pi/4~",[-18,18],"The first derivative is negative before zero and positive after zero.",[-1,-1]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(10,"2","-2")&&ok(19,"2","1/2")&&ok(23,"3/2","-1")&&ok(25,"5/4","1/4"));
  assert(!ok(30,"-1")&&!ok(19,"2","1/0")&&!ok(25,"0.25","0.25"));
  for(const [n,...a] of [[2,-1,4],[4,0,0],[5,-2,1],[6,2,-5],[8,1,5],[9,0,2],[10,0,2],[12,-4,4],
    [13,1,3],[17,-1],[18,-1,-1],[19,2,2],[20,1,0],[21,-3,-6],[22,2,3],[23,.5,3],[24,3,1],
    [25,.75,1.75],[26,2],[28,18,-18],[30,-1,1]])assert(!ok(n,...a.map(String)));
});

test("Every local sign chart matches its height differences and both derivatives",()=>{
  for(const model of Object.keys(amDerivativeTestsLabs) as AmDerivativeTestsModel[]){
    const {fields}=amDerivativeTestsLabs[model];
    for(let i=1;i<=fields[1][2];i++){
      const d=testTrial(model,[0,i,1,2]);
      const {curve,c,height,frame:{left,right}}=d;
      close(curve.g(c),0);
      assert.notEqual(d.before,d.after);
      assert.equal(d.verdict,model==="amFlatTest"?"inconclusive":d.nature);
      for(let n=0;n<=120;n++){
        const x=left+n*(right-left)/120,h=.00001;
        if(curve.positive)assert(x>0);
        close((curve.f(x+h)-curve.f(x-h))/(2*h),curve.g(x),1e-6);
        close((curve.g(x+h)-curve.g(x-h))/(2*h),curve.h(x),1e-6);
        if(n===60)continue;
        assert.equal(curve.g(x)>0,x<c?d.before:d.after);
        assert.equal(curve.f(x)>height,d.nature==="minimum");
      }
      for(const panel of [1,2]){
        const t=testTrial(model,[0,i,panel,2]);
        for(let n=-t.hi;n<=t.hi;n++){
          const v=testTrial(model,[n,i,panel,2]);
          assert(Math.abs(v.relative(v.x))<=v.top+1e-8&&Math.abs(v.lower(v.x))<=v.limit+1e-8);
          assert.equal(v.report,d.report);
        }
      }
    }
  }
});

test("The thirty starting positions distinguish heights, gradients, scale factors and angles",()=>{
  const q=(n:number)=>{
    const {model,seed}=deck.fullLesson[n-1];
    return testTrial(model as AmDerivativeTestsModel,seed);
  };
  assert.equal(q(1).nature,"maximum");close(q(2).height,0);close(q(3).c,0);close(q(4).height,4);
  close(q(5).height,20);close(q(5).curve.f(1),-7);close(q(6).second,4);close(q(7).slope,4);
  close(q(8).height,5);close(q(9).second,-16);close(q(10).second,32);close(q(11).second,0);
  close(q(12).slope,4);close(q(13).height,3);assert.equal(q(14).nature,"minimum");assert.equal(q(15).nature,"maximum");
  close(q(16).c,-2);close(q(17).second*Math.exp(2),1);close(q(18).height,Math.E);close(q(19).second,.5);
  close(q(20).height,-1);close(q(21).height,6);close(q(22).height,3);close(q(23).c/Math.PI,1.5);
  close(q(24).second,3);close(q(25).c/Math.PI,.25);close(q(26).second,4);close(q(27).c/Math.PI,1.75);
  close(q(28).second,18);assert.equal(q(29).verdict,"inconclusive");close(q(30).second,-Math.E);
});
