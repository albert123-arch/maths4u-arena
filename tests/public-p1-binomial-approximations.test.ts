import assert from "node:assert/strict";
import test from "node:test";
import {p1BinomialApproximationsDeck as deck} from "../src/lib/public-p1-binomial-approximations-deck";
import {approximationTrial,p1BinomialApproximationsLabs,scaledText,type P1BinomialApproximationsModel} from "../src/lib/public-p1-binomial-approximations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 6.10 · finite cuts, signed remainders, rounding boundaries and attainable endpoints",()=>{
  checkAdvancedHour(deck,"p1","orig_binomial_expansion_approximations",21,[
    0.03,[0.02,0.7816],14.72,24.3,[-0.05,1.3375],1.46,-0.004,"Degree 3|Degree 4",1.18,3,
    -0.0039,[0.029,0.031],0.00051,[0.089,0.091],0.0041,"0.82,0.81","One decimal place|Two decimal places","0.850","1.082",
    "The full polynomial works for every real x.|The same rounded value can hide a non-zero error.",
    [2.5,6.5],[1,2],"~[2,10)~","~(-2,6]~",[8,16],"~[5,17)~","Every value is greater than 2.|The value 4 is attained.",
    [0.04,1.464],0.00049,[0.5,1.5]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(1,"3/100")&&ok(11,"-39/10000")&&ok(18,"0.850")&&ok(29,"49/100000")&&ok(30,"1/2","3/2"));
  assert(!ok(1,"1.06")&&!ok(2,"-0.02","0.7816")&&!ok(5,"0.05","1.3375")&&!ok(6,"1.4641")&&!ok(7,"0.004"));
  assert(!ok(9,"1.168")&&!ok(10,"2")&&!ok(11,"0.0039")&&!ok(12,"0.031","0.029")&&!ok(15,"0.0039"));
  assert(!ok(16,"0.81","0.82")&&!ok(18,"0.85")&&!ok(19,"1.0824")&&!ok(21,"2.5","6")&&!ok(30,"1.5","0.5"));
});

test("Compare scaled integers with full powers and verify all coupled endpoint sets",()=>{
  const sums=["[2, 10)","[8, 16]","[0, 8)","[5, 17)","(2, 10)","[0.5, 5]"];
  const products=["(-2, 6]","[16, 24]","(-8, 0]","(1, 13]","(-2, 6)","[-3, 1.5]"];
  for(const m of Object.keys(p1BinomialApproximationsLabs) as P1BinomialApproximationsModel[]){
    const {fields,result}=p1BinomialApproximationsLabs[m],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=approximationTrial(m,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.pair){
        assert.equal(t.range,(c?products:sums)[k-1]);
        assert.equal(t.point+t.b,t.s);
        assert.equal(t.value(t.point),c?t.s**2+2*t.point*t.b:t.point**2+t.b**2);
        if(t.allowed(t.point))assert(t.value(t.point)>=t.low&&t.value(t.point)<=t.high);
        assert.equal(t.allowed(t.lo),!!t.l);
        assert.equal(t.allowed(t.hi),!!t.r);
      }else{
        const units=10**t.places;
        assert.equal(t.exact,Number(BigInt(t.base)**BigInt(t.n)));
        let row=[1];
        for(let i=0;i<t.n;i++)row=Array.from({length:row.length+1},(_,j)=>100*t.a*(row[j]??0)+t.tick*t.b*(row[j-1]??0)||0);
        assert.deepEqual(row,t.parts);
        assert(t.parts.every(Number.isSafeInteger)&&Number.isSafeInteger(t.cap));
        assert.equal(t.estimate,row.slice(0,t.degree+1).reduce((s,x)=>s+x,0));
        assert.equal(t.rest,t.exact-t.estimate);
        assert(t.error<=t.cap);
        assert.equal(t.cap,row.slice(t.degree+1).reduce((s,x)=>s+Math.abs(x),0));
        if(t.degree===t.n)assert.equal(t.cap,0);
        for(const [amount,str] of [[t.exact,t.exactResult],[t.estimate,t.estimateResult]] as const){
          assert(Math.abs(Number(t.show(amount))*units-amount)<0.5);
          const scale=BigInt(units),p:bigint=BigInt(amount)*BigInt(10**t.dp);
          const digit=(BigInt(2)*(p<BigInt(0)?-p:p)+scale)/(BigInt(2)*scale);
          assert.equal(str,scaledText(Number(p<BigInt(0)?-digit:digit),t.dp,true));
        }
      }
    }
  }
  assert.equal(scaledText(850,3,true),"0.850");
  assert.equal(scaledText(-39,4),"-0.0039");
  assert.match(approximationTrial("p1RoundingTest",[-5,6,2,2]).report,/Rounded 0.82 and 0.81. Differ/);
});
