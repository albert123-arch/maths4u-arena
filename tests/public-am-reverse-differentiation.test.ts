import assert from "node:assert/strict";
import test from "node:test";
import {amReverseDifferentiationDeck as deck} from "../src/lib/public-am-reverse-differentiation-deck";
import {undoTrial,recoverTrial,amReverseDifferentiationLabs,type AmReverseDifferentiationModel} from "../src/lib/public-am-reverse-differentiation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);

test("0606 14.10 · recover a family, fit the conditions and verify by differentiating",()=>{
  checkAdditionalHour(deck,"int-reverse",21,[
    5,-2,"~-4x+C~",3,.5,"~x^2-3x+2~|~x^2-3x-5~",[5,0],[-3,-4],"~F(x)=C~",1,
    7,-3,"~F(x)=4x-x^2-3~",[4,2],6,[5,13],-6,-14,20,0,[5,-1],-2,[-2,4],[3,-6],4,
    [2,1],[-2,-1],-1.5,[7,9],[-3,0]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(5,"1/2")&&ok(11,"21/3")&&ok(20,"0/3")&&ok(28,"-6/4"));
  assert(!ok(17,"6/0")&&!ok(23,"-2")&&!ok(28,"-1.5001"));
  for(const [n,...a] of [[1,20],[2,2],[4,4],[5,2],[7,5,5],[8,-4,-3],[10,0],[11,5],[12,-2],[14,2,4],
    [15,4],[16,1,9],[17,6],[18,14],[19,15],[20,2],[21,5,1],[22,2],[23,4,-2],[24,3,-1],[25,1],
    [26,2,4],[27,-2,3],[28,1.5],[29,5,7],[30,0,-3]])assert(!ok(n,...a.map(String)));
});

test("Shifting the constant preserves the derivative and both height differences",()=>{
  for(const model of Object.keys(amReverseDifferentiationLabs) as AmReverseDifferentiationModel[]){
    const {fields}=amReverseDifferentiationLabs[model];
    const sweep=(values:number[])=>{
      if(values.length<fields.length-1){
        const [,lo,hi]=fields[values.length];
        for(let i=lo;i<=hi;i++)sweep([...values,i]);
        return;
      }
      const v=[...values,2];
      if(model==="amUndoFactor"){
        const d=undoTrial(v);
        assert.equal(d.match,d.solution===d.a);
        assert(undoTrial([2*d.solution,d.i,2]).match);
        return;
      }
      const d=recoverTrial(model,v),h=.00001;
      for(let n=-20;n<=20;n++){
        const x=n/10;
        close((d.value(x+h)-d.value(x-h))/(2*h),d.slope(x));
        assert(Math.abs(d.value(x))<=d.top+1e-7&&Math.abs(d.slope(x))<=d.bottom+1e-7);
      }
      if(d.fit||d.twice){
        assert.equal(d.matched,d.constant===d.requiredConstant&&d.linear===d.requiredSlope);
        assert(Math.abs(d.requiredConstant)<=(d.fit?10:6));
        const exact=d.twice?[d.requiredSlope,d.i,d.requiredConstant,2]:[d.requiredConstant,d.i,2];
        assert(recoverTrial(model,exact).matched);
      }else{
        const shifted=recoverTrial(model,[d.k,d.i,0,2]);
        close(d.change,shifted.change);close(d.finish-shifted.finish,d.constant);close(d.gradient,shifted.gradient);
      }
    };
    sweep([]);
  }
});

test("Each trial and target corresponds to the thirty prompts",()=>{
  const power=(n:number)=>undoTrial(deck.fullLesson[n-1].seed);
  const read=(n:number)=>{
    const {model,seed}=deck.fullLesson[n-1];
    assert(model!=="amUndoFactor");
    return recoverTrial(model as Exclude<AmReverseDifferentiationModel,"amUndoFactor">,seed);
  };
  assert.deepEqual([1,2,3,4,5,28].map(n=>power(n).solution),[5,-2,-4,3,.5,-1.5]);
  close(read(6).gradient,-1);close(read(7).finish,0);close(read(8).finish,-3);close(read(8).gradient,-4);
  close(read(9).gradient,0);close(read(10).slope(0),1);
  assert.deepEqual([11,12,13,14,15,16,29].map(n=>read(n).requiredConstant),[7,-3,-3,4,4,5,7]);
  assert.deepEqual([17,18,19,20,21].map(n=>read(n).change),[-6,-14,15,0,8]);
  assert.deepEqual([22,23,24,25,26,27,30].map(n=>[read(n).requiredSlope,read(n).requiredConstant]),
    [[-2,4],[-2,4],[3,-6],[1,4],[4,-3],[-2,-1],[4,-3]]);
});
