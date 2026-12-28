import assert from "node:assert/strict";
import test from "node:test";
import {p3PolynomialDivisionDeck as deck} from "../src/lib/public-p3-polynomial-division-deck";
import {polynomialDivisionTrial,polyTerms,p3PolynomialDivisionLabs,type P3PolynomialDivisionModel} from "../src/lib/public-p3-polynomial-division-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 1.4 · coefficients, degrees, transfers and exact fractional quotients",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_alg_polynomial_division",21,[
    [20,7],[-3,4],"0|−5|2x − 3",-2,1,3,[3,1,5],[-2,3,-4],[0,0],[4,0],
    [3,2],[-1,4],[-2,3,-2],[-1,1],"1/2,1/4,5/4",[-1,2],[2,-1],[4,-1,5],[2,-1,0],[3,3,-4],
    2,[1,3,-2],[-1,5],[1,0],[5,9],[-1,5,-1],"Match all coefficients|Check the remainder degree",[-8,19],[2,-1,5],[-3,-5,6]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(15,"0.5","2/8","1.25")&&ok(30,"-6/2","-5","6"));
  assert(!ok(1,"7","20")&&!ok(2,"-3","-4")&&!ok(4,"2")&&!ok(5,"-1")&&!ok(6,"-1"));
  assert(!ok(7,"3","1","3")&&!ok(8,"2","3","4")&&!ok(9,"0")&&!ok(10,"3","0"));
  assert(!ok(11,"6","2")&&!ok(12,"1","4")&&!ok(13,"-2","3","2")&&!ok(14,"1","-1")&&!ok(15,".5",".25","1.2"));
  assert(!ok(16,"1","2")&&!ok(17,"-1","2")&&!ok(18,"4","1","5")&&!ok(19,"2","-1","1")&&!ok(20,"3","3","4"));
  assert(!ok(21,"-2")&&!ok(22,"-1","3","-2")&&!ok(23,"2","5")&&!ok(24,"1","-8")&&!ok(25,"3","9"));
  assert(!ok(26,"-1","5","1")&&!ok(28,"-8","3")&&!ok(29,"2","1","5")&&!ok(30,"-3","5","6"));
});

test("9709 P3 1.4 · check every trial polynomial, partial subtraction and degree rule",()=>{
  const at=(p:number[],x:number)=>p.reduce((sum,c,i)=>sum+c*x**(p.length-1-i),0);
  const degree=(p:number[])=>p.every(x=>x===0)?-1:p.length-1-p.findIndex(x=>x!==0);
  assert.equal(polyTerms([0,1,0,-1,-2]),"x^3-x-2");
  for(const key of Object.keys(p3PolynomialDivisionLabs) as P3PolynomialDivisionModel[]){
    const {fields,result}=p3PolynomialDivisionLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=polynomialDivisionTrial(key,v);
      assert.equal(result(v),t.report);
      for(const tex of [t.formula,...[t.p,t.d,t.previous,t.current,t.residual,t.rest].map(polyTerms)])
        katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(degree(t.p)<=4&&degree(t.d)>=1&&degree(t.d)<=2&&degree(t.r)<degree(t.d));
      const [a,b,c]=t.rows;
      assert(a.length===5&&b.length===5&&c.length===5);
      assert.equal(t.valid,t.identity?a.every((n,m)=>n===c[m]):degree(c)<t.leading);
      if(!t.identity)assert(a.every((n,m)=>n-b[m]===c[m]));
      for(let x=-4;x<=4;x++){
        const dividend=at(t.p,x),divisor=at(t.d,x);
        assert.equal(dividend,divisor*at(t.q,x)+at(t.r,x));
        assert.equal(dividend,divisor*at(t.previous,x)+at(t.residual,x));
        const total=divisor*at(t.current,x)+at(t.rest,x);
        assert.equal(total-dividend,t.identity?k:0);
        assert.equal(at(c,x),t.identity?total:at(t.rest,x));
        if(t.complete&&t.valid){
          assert.equal(at(t.current,x),at(t.q,x));
          assert.equal(at(t.rest,x),at(t.r,x));
        }
      }
    }
  }
});
