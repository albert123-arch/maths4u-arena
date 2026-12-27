import assert from "node:assert/strict";
import test from "node:test";
import {amIntegratingPowersDeck as deck} from "../src/lib/public-am-integrating-powers-deck";
import {amIntegratingPowersLabs,indexTrial,sumTrial,integralTerm,type AmIntegratingPowersModel} from "../src/lib/public-am-integrating-powers-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);
test("0606 14.11a · exact powers, coefficients and admissible intervals",()=>{
  checkAdditionalHour(deck,"int-indefinite",21,[
    [2,3],1.75,"~-8x+C~",[-30,-1.2],-1,[2,-3,5],"~x^3+x^2-4x+C~",-7.5,[-1,2.5],4,
    [-6,-1],1,"-5/3","No. The two intervals can have different constants.",[-4,-3],
    "2/3,3/2",14,2,[-8,-.5],6,"~-6x^{1/3}+C~","~2x^3-4x+C~ on each interval excluding zero",
    5,[1,-3],"1/3,2,4",[1.6,-4],3,-2,[-2,5],[2,-2]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(2,"7/4")&&ok(13,"-10/6")&&ok(16,"4/6","1.5")&&ok(26,"8/5","-4"));
  assert(!ok(4,"-30")&&!ok(16,"0.667","1.5")&&!ok(13,"-5/0"));
  for(const [n,...a] of [[1,3,2],[2,28],[4,-6,-6],[5,0],[6,2,3,5],[8,-5],[9,1,2.5],[10,7],[11,6,-1],
    [12,-1],[13,1.6667],[15,-4,3],[16,1.5,1.5],[17,12],[18,5],[19,8,-.5],[20,-6],[23,4],[24,1,3],
    [25,1,2,4],[26,1.6,-2],[27,-3],[28,2],[29,-2,7],[30,-2,2]])assert(!ok(n,...a.map(String)));
});

test("Differentiate every integrated expression and guard the reciprocal exception",()=>{
  for(let k=-4;k<=6;k++)for(let a=-10;a<=10;a++){
    const d=indexTrial([k,a,2]);
    assert.equal(d.log,k===-1&&a!==0);
    assert.doesNotMatch(d.formula,/NaN|Infinity|null|undefined/);
    if(!a)assert.equal(d.formula,"C");
    else if(d.log)assert.match(d.formula,/ln/);
    else{
      const [n,q=1]=d.factor!.split("/").map(Number);
      close(n*(k+1)/q,a);
    }
  }
  assert.equal(integralTerm([5,-2,2]).factor,null);
  for(const model of Object.keys(amIntegratingPowersLabs) as AmIntegratingPowersModel[]){
    if(model==="amRaiseIndex")continue;
    const fields=amIntegratingPowersLabs[model].fields;
    for(let i=1;i<=fields[1][2];i++)for(let k=-4;k<=4;k++)for(let c=-5;c<=5;c++){
      const d=sumTrial(model,[k,i,c,2]);
      if(d.finish===null){assert(d.note);assert.equal(d.gradient,null);continue;}
      close(d.parts.reduce((s,y)=>s+y,c),d.finish);
      assert(Math.abs(d.finish)<=d.top&&Math.abs(d.gradient!)<=d.bottom);
      if(d.x===0)continue;
      const h=1e-5;
      close((d.fn(d.x+h)!-d.fn(d.x-h)!)/(2*h),d.gradient!,2e-6);
    }
  }
});

test("Starting models match the intended coefficients, missing inputs and point conditions",()=>{
  const read=(n:number)=>{
    const {model,seed}=deck.fullLesson[n-1];
    return sumTrial(model as Exclude<AmIntegratingPowersModel,"amRaiseIndex">,seed);
  };
  const factors=(n:number)=>read(n).pieces.map(t=>t.factor);
  assert.deepEqual([1,2,3,4,5].map(n=>indexTrial(deck.fullLesson[n-1].seed).factor),["2","7/4","-8","-6/5",null]);
  assert.deepEqual(factors(6),["2","-3","5"]);assert.deepEqual(factors(7),["1","1","-4"]);
  close(read(8).finish!,-7.5);close(read(9).finish!,2.5);close(7-read(10).finish!,4);
  assert.deepEqual(factors(11),["-6"]);close(read(12).finish!,1);assert.deepEqual(factors(13),["-5/3"]);
  assert.equal(read(14).finish,null);assert.deepEqual(factors(15),["-4","-3"]);assert.deepEqual(factors(16),["2/3"]);
  close(read(17).finish!,14);assert.deepEqual(factors(18),["2"]);close(read(19).finish!,-8);close(read(20).finish!,6);
  assert.deepEqual(factors(21),["-6"]);assert.equal(read(22).gradient,null);close(read(23).finish!,5);
  assert.deepEqual(factors(24),["1","-3"]);assert.deepEqual(factors(25),["1/3","2","4"]);
  assert.deepEqual(factors(26),["8/5","-4"]);assert.deepEqual(factors(27),["9","3"]);close(read(28).finish!,-2);
  close(read(29).finish!,5);assert.deepEqual(factors(30),["2","-2"]);
});
