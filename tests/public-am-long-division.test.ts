import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amLongDivisionDeck as deck} from "../src/lib/public-am-long-division-deck";
import {divideCubic,divisionRows,findQuadratic,leadingTrial,quotientText,rebuildDivision} from "../src/lib/public-am-long-division-tools";
import {polyValue} from "../src/lib/public-am-polynomial-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const seed=(n:number)=>deck.fullLesson[n-1].seed;
const staged=(n:number,i:number)=>divisionRows(deck.fullLesson[n-1].model==="amDivideRows"?"amDivideRows":"amDivideScale",[...seed(n).slice(0,-1),i]);
const tex=(s:string)=>katex.renderToString(s,{strict:"error",throwOnError:true});
const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);
function rational(t:string){
  const [num,den=1]=t.split("/").map(Number);
  return num/den;
}

test("0606 3.2a · every check, ordered coefficients and exact fractional rows",()=>{
  checkAdditionalHour(deck,"factors-polynomials-long-division",21,[
    [3,2],"~6x^3+9x^2~",-6,"5/3,7/3",[-8,-2],[1,5,4],[-3,2],[-3,0],[0,5,4],[-6,19],[4,-5],
    [2,-3,-2,1],[2,3,-4],"-1/3,23/9","15/8",[5,-21],[-5,19],"~x^3-x~",-3,10,-7,
    [2,-8],[1,-5,6],"~2x^2+5x-3~",[-2,0],[4,5],2,[-2,-19],[-1,4],[1,-5,4]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"3","-10")&&!good(2,"~3x^2~")&&!good(3,"6"));
  assert(good(4,"10/6","14/6")&&!good(4,"1.667","2.333"));
  assert(!good(9,"5","4")&&!good(12,"2","-3","1","-2"));
  assert(good(14,"-2/6","46/18")&&!good(14,"-1/3","2.56"));
  assert(good(15,"1.875")&&!good(21,"7")&&!good(26,"0","5"));
});

test("0606 3.2a · the trial term cancels exactly when its product matches the cubic",()=>{
  for(let a=-9;a<=9;a++)for(let m=1;m<=3;m++)for(let n=-3;n<=3;n++)for(let k=-9;k<=9;k++){
    for(const view of [0,1]){
      const d=leadingTrial([a,-17,5,6,m,n,k,view]);
      const term=view?a/m:k;
      near(rational(d.chosen),term);
      near(d.after[0]/d.scale,a-m*term);
      near(d.after[1]/d.scale,-17-n*term);
      assert.equal(d.cancelled,!!view||m*k===a);
      assert.deepEqual(d.after.slice(2),[5*d.scale,6*d.scale]);
    }
  }
  assert.equal(leadingTrial(seed(5)).show(leadingTrial(seed(5)).after[0]),"-8");
});

test("0606 3.2a · subtract complete rows, reconstruct the cubic and independently evaluate every remainder",()=>{
  for(const a of [-9,-1,0,4,9])for(const b of [-20,0,1,20])for(const c of [-30,0,30])for(const e of [-40,0,40]){
    for(let m=1;m<=3;m++)for(let n=-3;n<=3;n++){
      const coeff=[a,b,c,e],d=divideCubic(coeff,m,n),[u,v,w]=d.quotient.map(rational);
      const R=rational(d.R);
      near(m*u,a);near(n*u+m*v,b);near(n*v+m*w,c);near(n*w+R,e);
      near(polyValue(coeff,-n/m),R);
      let row=d.initial;
      d.steps.forEach(({term,product,after},i)=>{
        assert([term,...product,...after].every(Number.isSafeInteger));
        for(let j=0;j<=i;j++)assert(after[j]===0);
        after.forEach((v,j)=>assert(v+product[j]===row[j]));
        row=after;
      });
      if(e===40)tex(quotientText(d.terms,d.scale));
    }
  }
  assert.equal(quotientText([-4,2,-12],4),"-x^2+\\frac{1}{2}x-3");
  assert.equal(quotientText([0,0,0],27),"0");
});

test("0606 3.2a · partial quotients retain powers and a missing quotient column stays zero",()=>{
  for(const n of [6,7,8,9,10,11,12,13,14,15,16,28,29])for(let i=0;i<=3;i++){
    const d=staged(n,i);
    assert.equal(d.visible.length,i);
    assert(d.partial.slice(i).every(x=>x===0));
    for(const x of [-3,0,1,5]){
      const partial=(d.m*x+d.n)*polyValue(d.partial,x)+polyValue(d.pending,x);
      assert.equal(polyValue(d.initial,x),partial);
    }
    tex(quotientText(d.partial,d.scale));
  }
  assert.deepEqual(staged(9,1).pending,staged(9,2).pending);
  assert.deepEqual(staged(9,3).quotient,["1","0","5"]);
  assert.equal(staged(14,3).R,"23/9");
  assert.deepEqual(staged(15,3).quotient,["1/2","-1/4","15/8"]);
});

test("0606 3.2a · every rebuilt product divides back to the original quotient and remainder",()=>{
  for(let m=1;m<=3;m++)for(let n=-3;n<=3;n++)for(const a of [-6,0,6])for(const b of [-12,0,12]){
    for(const c of [-12,0,12])for(const R of [-20,-1,0,20]){
      const d=rebuildDivision([m,n,a,b,c,R,2]),inverse=divideCubic(d.coeff,m,n);
      assert.deepEqual(inverse.quotient,[a,b,c].map(String));
      assert.equal(inverse.R,String(R));
      for(const x of [-4,0,2])assert.equal(polyValue(d.coeff,x),(m*x+n)*polyValue([a,b,c],x)+R);
    }
  }
  assert.equal(rebuildDivision(seed(18)).input,"x^{3}-x");
});

test("0606 3.2a · a tested integer gives a quadratic factor precisely at zero",()=>{
  for(const n of [22,23,24,25,26,27,30])for(let r=-4;r<=4;r++){
    const d=findQuadratic([...seed(n).slice(0,4),r,2]);
    const h=d.probes[r+4].y;
    assert.equal(d.R,String(h));
    assert.equal(d.factor,h===0);
    for(const {x,y} of d.probes)assert.equal((x-r)*polyValue(d.terms,x)+h,y);
  }
  assert.equal(findQuadratic(seed(26)).height,4);
  assert.deepEqual(findQuadratic([1,-2,-3,10,-2,2]).quotient,["1","-4","5"]);
  assert.equal(polyValue(findQuadratic(seed(25)).terms,-2),0);
  assert.deepEqual(findQuadratic(seed(27)).terms,[2,-5,3]);
});
