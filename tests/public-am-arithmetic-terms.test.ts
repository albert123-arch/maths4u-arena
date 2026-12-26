import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amArithmeticTermsDeck as deck} from "../src/lib/public-am-arithmetic-terms-deck";
import {amArithmeticTermsLabs,arithmeticExperiment,type AmArithmeticTermsModel} from "../src/lib/public-am-arithmetic-terms-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

function series(a:number,d:number,n=60){
  const row=[a];
  while(row.length<n)row.push(row.at(-1)!+d);
  return row;
}
const model=(i:number)=>{
  const q=deck.fullLesson[i-1];
  return arithmeticExperiment(q.model as AmArithmeticTermsModel,q.seed);
};

test("0606 12.4a · timed route, signed differences, positions and auto-marking",()=>{
  checkAdditionalHour(deck,"series-arithmetic-progressions",21,[
    [5,27],-16,10,[-4,2,8],"~u_7=a+6d~|~u_7-u_3=4d~",53,-8.5,[-2,3,25],
    "~7-2(n-1)~|~9-2n~",6,-2.5,13,[39,43],11,"The value would occur one step before the first term.",
    "Every positive integer position gives 6.|The target 7 never occurs.",[4,3],[-3,33,0],[1.5,13],-13,
    [7,17,2,5],45,10,25,[9,42],"Reading 13, when the remaining length is zero.",[7,36],[13,39.5],[9,-1],[3,7,58]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"6","31")&&!good(2,"26")&&!good(3,"9")&&!good(6,"57")&&good(7,"-17/2"));
  assert(!good(8,"-5","3","25")&&!good(9,"~7-2(n-1)~")&&!good(10,"3.5")&&good(11,"-5/2"));
  assert(!good(12,"12")&&!good(13,"9","10")&&!good(14,"10")&&!good(15,"The value is the first term."));
  assert(!good(17,"3","4")&&!good(18,"3","33","0")&&good(19,"3/2","13")&&!good(21,"7","17","10","-3"));
  assert(!good(22,"48")&&!good(23,"9")&&!good(24,"27.5")&&!good(25,"8","38")&&!good(27,"6","36"));
  assert(good(28,"13","79/2")&&!good(29,"8.75","0")&&!good(30,"3","7","61"));
  assert.equal(deck.groups.at(-1)?.start,28);
  assert.deepEqual([model(17).d,model(17).a],[4,3]);
  assert.deepEqual([model(25).n,model(25).value],[9,42]);
  assert.deepEqual([model(30).d,model(30).a,model(30).value],[3,7,58]);
});

test("0606 12.4a · every display mode and positive integer position against repeated addition",()=>{
  const seen=new Set<string>();
  for(const [key,lab] of Object.entries(amArithmeticTermsLabs)){
    function scan(v:number[]){
      if(v.length<lab.fields.length){
        const [,lo,hi,step]=lab.fields[v.length];
        for(let i=lo;i<=hi;i+=step)scan([...v,i]);
        return;
      }
      const d=arithmeticExperiment(key as AmArithmeticTermsModel,v);
      assert.equal(d.report,lab.result(v));
      assert.doesNotMatch(d.report,/undefined|Infinity|NaN/);
      if(d.mode!==2)return;
      for(const tex of d.reason)if(!seen.has(tex)){
        katex.renderToString(tex,{strict:"error",throwOnError:true});
        seen.add(tex);
      }
      const row=series(d.a,d.d);
      assert.deepEqual(d.terms,row.slice(0,d.size));
      assert.equal(d.value,row[d.n-1]);
      if(d.find){
        assert.equal(d.member,row.includes(d.target));
        assert.equal(d.all,row.every(t=>t===d.target));
        if(d.member&&!d.all)assert.equal(d.n,row.indexOf(d.target)+1);
      }
      if(d.pair){
        assert.equal(row[d.i-1],d.left);
        assert.equal(row[d.j-1],d.right);
      }
      if(d.plan){
        assert.equal(d.valid,d.n<=d.plan.limit);
        assert(d.terms.every(v=>v>=0));
      }
    }
    scan([]);
  }
});

test("0606 12.4a · no rounding a target, constant cases and model limits",()=>{
  assert.equal(model(13).candidate,9.75);
  assert.equal(model(13).member,false);
  assert.equal(model(15).candidate,0);
  assert.equal(model(15).member,false);
  assert.equal(model(16).all,true);
  const none=arithmeticExperiment("amFindIndex",[5,1,2]);
  assert(!none.all&&!none.member&&none.candidate===null);
  assert.equal(arithmeticExperiment("amStepPlan",[5,13,2]).value,0);
  assert(!arithmeticExperiment("amStepPlan",[5,14,2]).valid);
  assert.equal(model(29).candidate,8.75);
  assert.equal(model(29).terms.findIndex(t=>t<0)+1,9);
});

test("0606 12.4a · six worked examples and independent study",()=>{
  assert.deepEqual(series(-2,5,4),[-2,3,8,13]);
  assert.equal(series(9,-3)[9],-18);
  assert.deepEqual(series(2,4).slice(5,7),[22,26]);
  assert.deepEqual([series(6,4)[3],series(6,4)[9]],[18,42]);
  assert.equal(series(96,-7)[5],61);
  assert.equal(series(2,4)[1],6);
  assert.equal(series(2,4)[7],30);
  assert(!series(2,4).includes(20));
  const row=series(31,-3),other=series(2.5,1.5);
  assert.deepEqual([row[3],row[9],row[16],row.indexOf(-20)+1],[22,4,-17,18]);
  assert(!row.includes(-21));
  assert.equal(other.findIndex(v=>v>30)+1,20);
  assert.equal(other[19],31);
});
