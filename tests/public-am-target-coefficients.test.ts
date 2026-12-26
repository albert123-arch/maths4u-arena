import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amTargetCoefficientsDeck as deck} from "../src/lib/public-am-target-coefficients-deck";
import {targetExperiment,amTargetCoefficientsLabs,type AmTargetCoefficientsModel} from "../src/lib/public-am-target-coefficients-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const card=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return targetExperiment(q.model as AmTargetCoefficientsModel,q.seed);
};
// Independent polynomial multiplication, including gaps.
function multiply(row:number[],a:number,b:number,step=1){
  const out=Array(row.length+step).fill(0) as number[];
  row.forEach((v,i)=>{out[i]+=a*v;out[i+step]+=b*v;});
  return out;
}
function expand(n:number,a:number,b:number,step=1){
  let row=[1];
  for(let i=0;i<n;i++)row=multiply(row,a,b,step);
  return row;
}

test("0606 12.2a · timing, sign checks, ordered routes and answer cards",()=>{
  checkAdditionalHour(deck,"series-target-coefficients",21,[
    [3,4],[9,1],"~10p^3q^2~","~a^6~|~a^3b^3~|~ab^5~",[7,6,21],135,[27,270],"~-280~",
    [6,4,9,216],[-12,1],-6048,[4,60],189,[4,135],
    "~{}^5C_4\\times3\\times(-2)^4~|~{}^5C_1\\times(-2)^4\\times3~",[-3072,-34992],
    80,0,"~x^3~|~x^9~|~x^{12}~",[-32,24],[-1458,729],[4,3],[10,20,30],90,[10,-10,0],-32,2,
    [3,-560],[0,-160],[160,-80,80]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"4","3")&&!good(2,"8","1")&&!good(5,"7","5","21")&&!good(6,"15"));
  assert(!good(8,"~-280x^3~")&&!good(9,"6","4","3","72")&&!good(11,"6048")&&!good(12,"2","60"));
  assert(!good(16,"-34992","-3072")&&!good(17,"0")&&good(18,"0/3")&&!good(18,"3.5"));
  assert(!good(23,"10","20","20")&&!good(24,"70")&&!good(25,"0","0","0")&&!good(27,"-2"));
  assert(!good(28,"4","-560")&&!good(29,"0","160")&&!good(30,"160","80","240"));
  for(const q of deck.fullLesson){
    const d=card(q.n);
    for(const tex of [d.formula,...d.reason])katex.renderToString(tex,{throwOnError:true,strict:"error"});
  }
  for(const n of [6,11,13,17,18,24,26])assert.equal(card(n).value,Number(deck.fullLesson[n-1].answer));
  for(const n of [23,25,30])assert.equal([...card(n).routes,card(n).value].join(","),deck.fullLesson[n-1].answer);
  assert.equal(deck.groups.at(-1)!.start,28);
});

test("0606 12.2a · term and exponent columns include both boundaries and every valid view",()=>{
  for(let n=1;n<=8;n++)for(let k=0;k<=8;k++){
    const d=targetExperiment("amTermIndex",[n,k,2]);
    assert.equal(d.value,expand(n,1,1)[k]??0);
    if(k<=n)assert(d.report.includes("term "+(k+1)+"."));
    else assert.match(d.report,/No such column/);
  }
  for(const [key,lab] of Object.entries(amTargetCoefficientsLabs)){
    const scan=(v:number[])=>{
      if(v.length===lab.fields.length){
        const d=targetExperiment(key as AmTargetCoefficientsModel,v);
        assert.equal(lab.result(v),d.report);
        assert.doesNotMatch([d.formula,d.report,...d.reason].join(" "),/NaN|Infinity|undefined|0\^\{0\}/);
        assert(Number.isSafeInteger(d.value));
        return;
      }
      const [,min,max,step]=lab.fields[v.length];
      for(let x=min;x<=max;x+=step)scan([...v,x]);
    };
    scan([]);
  }
});

test("0606 12.2a · reversing the order changes the column and preserves the target",()=>{
  for(let n=1;n<=8;n++)for(let a=1;a<=3;a++)for(let b=-3;b<=3;b++){
    const asc=expand(n,a,b),desc=expand(n,b,a);
    for(let k=0;k<=8;k++){
      const x=targetExperiment("amWeightTarget",[n,k,a,b,1]);
      const y=targetExperiment("amReverseTarget",[n,k,a,b,2]);
      assert.equal(x.value,asc[k]??0);
      assert.equal(y.value,desc[k]??0);
      assert.equal(y.r,k<=n?n-k:-1);
      assert.equal(x.r,k<=n?k:-1);
      if(k<=n)assert.equal(x.value, targetExperiment("amReverseTarget",[n,n-k,a,b,2]).value);
    }
  }
});

test("0606 12.2a · divisibility alone is insufficient for a power to occur",()=>{
  for(let n=1;n<=6;n++)for(const m of [2,3])for(let b=-3;b<=3;b++){
    const row=expand(n,1,b,m);
    for(let k=0;k<=18;k++){
      const d=targetExperiment("amSkippedTarget",[n,k,m,b,2]);
      assert.equal(d.value,row[k]??0);
      assert.equal(d.valid,k<=n*m&&k%m===0);
    }
  }
});

test("0606 12.2a · signed contributions, end powers and cancellation by direct multiplication",()=>{
  for(let n=1;n<=6;n++)for(let b=-2;b<=2;b++)for(let u=1;u<=2;u++)for(let v=-2;v<=2;v++){
    const inner=expand(n,1,b),poly=multiply(inner,u,v);
    for(let k=0;k<=7;k++){
      const d=targetExperiment("amCollectTarget",[n,k,u,v,b,2]);
      assert.equal(d.value,poly[k]??0);
      assert.deepEqual(d.routes,[u*inner[k]||0,v*inner[k-1]||0]);
    }
  }
  assert.deepEqual(card(25).routes,[10,-10]);
  assert.deepEqual(card(26).routes,[0,-32]);
  assert.equal(multiply(expand(4,1,-2),2,2)[3],-16);
});

test("0606 12.2a · six demonstrations and independent study",()=>{
  assert.equal(expand(6,1,1)[4],15);
  assert.equal(expand(5,2,-3)[3],-1080);
  assert.equal(expand(5,-2,3)[2],-720);
  assert.deepEqual(expand(5,1,-2,3).slice(8,10),[0,-80]);
  assert.equal(multiply(expand(4,1,2),2,-1)[2],40);
  assert.equal(expand(4,1,1,2)[3],0);
  assert.equal(multiply(expand(3,1,1),1,-1)[2],0);
  assert.equal(expand(6,-3,2)[3],-4320);
  assert.deepEqual(expand(5,1,-2,2).slice(7,9),[0,80]);
  assert.equal(multiply(expand(5,1,2),1,-4)[2],0);
});
