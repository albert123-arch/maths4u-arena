import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amGeneralTermDeck as deck} from "../src/lib/public-am-general-term-deck";
import {generalTermExperiment,amGeneralTermLabs,type AmGeneralTermModel} from "../src/lib/public-am-general-term-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

// Multiply one bracket at a time, collecting equal powers including negative ones.
function multiply(n:number,p:number,q:number,a=1,b=1){
  let row=new Map([[0,1]]);
  for(let h=0;h<n;h++){
    const next=new Map<number,number>();
    for(const [power,coefficient] of row){
      for(const [exponent,k] of [[p,a],[-q,b]]){
        const i=power+exponent;
        next.set(i,(next.get(i)??0)+coefficient*k);
      }
    }
    row=next;
  }
  return row;
}
const constant=(n:number,p:number,q:number,a=1,b=1)=>multiply(n,p,q,a,b).get(0)??0;
const ordinary=(n:number,b:number,r:number)=>multiply(n,0,-1,1,b).get(r)??0;

test("0606 12.2b · 60 minutes, signed powers, two possible signs and integer counts",()=>{
  checkAdditionalHour(deck,"series-general-term",21,[
    2,[2,-6,-4],"~18-4r~",[8,3,-2,-7],[5,21],20,[3,84],[1,-2,0],"4|8",210,24,[4,9,135],"~-12~",
    80,-160,[1280,-1280],-3,[-2,2],-3,[2,280],-2,7,9,8,"No, it lies between consecutive counts.",
    [6,60],8,[2,2160],[-3,-24],[10,30]
  ]);
  const good=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(!good(2,"2","6","8")&&!good(5,"21","5")&&!good(7,"6","84")&&!good(8,"1","-2","1"));
  assert(!good(9,"4")&&!good(11,"-24")&&!good(12,"4","3","45")&&!good(14,"-80")&&!good(17,"3"));
  assert(good(18,"2","-2")&&!good(18,"2")&&!good(18,"-2","-2")&&!good(19,"3"));
  assert(!good(22,"-7")&&!good(23,"-8")&&!good(24,"-7")&&!good(28,"2","-2160")&&!good(30,"-9","-27"));
  assert.equal(deck.groups.at(-1)?.start,28);
  const fraction=generalTermExperiment("amLaurentWeight",[6,1,2,2,-3,2,1]);
  assert.equal(fraction.formula,"\\left(2x-\\frac{3}{x^{2}}\\right)^{6}");
  assert.equal(fraction.value,2160);
  for(const q of deck.fullLesson){
    const d=generalTermExperiment(q.model as AmGeneralTermModel,q.seed);
    for(const tex of [d.formula,...d.reason])katex.renderToString(tex,{strict:"error",throwOnError:true});
  }
});

test("0606 12.2b · every column, gap, multiplier and table entry against direct multiplication",()=>{
  for(const [model,lab] of Object.entries(amGeneralTermLabs)){
    const scan=(values:number[])=>{
      if(values.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[values.length];
        for(let v=lo;v<=hi;v+=step)scan([...values,v]);
        return;
      }
      const d=generalTermExperiment(model as AmGeneralTermModel,values);
      assert.equal(d.report,lab.result(values));
      assert.doesNotMatch(d.report,/NaN|Infinity|undefined/);
      if(d.mode!==2)return;
      if(d.reciprocal){
        const row=multiply(d.n,d.p,d.q,d.a,d.b);
        assert.equal(d.value,d.valid?row.get(d.exponent)??0:0);
        if(d.constant)assert.equal(d.value,row.get(0)??0);
        if(d.valid)assert.equal(d.powers[d.r],d.exponent);
        assert.equal(d.zero>=0,row.has(0));
      }else{
        assert.equal(d.value,ordinary(d.n,d.b,d.r));
        assert.deepEqual(d.outputs,d.inputs.map(i=>d.missing?ordinary(d.n,i,d.r):ordinary(i,d.b,d.r)));
        assert.deepEqual(d.matches,d.inputs.filter((_,i)=>d.outputs[i]===d.value));
      }
    };
    scan([]);
  }
});

test("0606 12.2b · all worked examples and independent study",()=>{
  assert.equal(multiply(5,2,1).get(4),10);
  assert.equal(constant(6,2,1),15);
  assert.equal(constant(5,2,1),0);
  assert.equal(constant(6,1,1,2,-3),-4320);
  for(const k of [-3,3])assert.equal(ordinary(6,k,2),135);
  assert.equal(ordinary(6,-3,1),-18);
  assert.equal(ordinary(6,2,2),60);
  for(const k of [-2,2])assert.equal(constant(3,2,1,1,k),12);
  assert.equal(constant(6,2,1,3,-2),2160);
  assert.equal(constant(7,2,1),0);
  for(const k of [-5,5])assert.equal(ordinary(4,k,2),150);
  assert.equal(ordinary(7,-2,2),84);
});
