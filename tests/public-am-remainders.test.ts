import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amRemaindersDeck as deck} from "../src/lib/public-am-remainders-deck";
import {remainderAt,remainderIdentity,remainderPair,remainderTarget} from "../src/lib/public-am-remainders-tools";
import {polyValue} from "../src/lib/public-am-polynomial-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const seed=(n:number)=>deck.fullLesson[n-1].seed;
const numeric=(n:number)=>remainderAt(n<11?"amRemainderValue":"amRemainderFraction",seed(n));
const tex=(s:string)=>katex.renderToString(s,{strict:"error",throwOnError:true});
const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" vs "+b);
function rational(t:string){
  const [num,den=1]=t.split("/").map(Number);
  return num/den;
}

test("0606 3.1c · signed remainders, fractional values and ordered checks for every prompt",()=>{
  checkAdditionalHour(deck,"factors-polynomials-remainders",21,[
    [3,-7],6,16,5,"The remainder is 0",2,3,[-8,10],-12,"~x-2~ is a factor",
    "11/2","-11/2","25/9","-5/3,-5/3",0,-3,-1,-2,"-15/2","Every real k works",
    [3,-19],[1,4],[-3,4],64,[1,2],"No pairs",10,"20/9",4,31
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(!good(1,"-7","3")&&!good(3,"4")&&!good(8,"10","-8"));
  assert(good(12,"-5.5")&&good(13,"75/27")&&!good(13,"75")&&!good(13,"2.78"));
  assert(good(14,"-5/3","-10/6")&&!good(14,"-5/3","-10/3"));
  assert(!good(19,"15/2")&&!good(22,"4","1")&&!good(30,"-5"));
});

test("0606 3.1c · division identity, quotient changes and the special zero case",()=>{
  for(const [a,b,c] of [[4,8,10],[-4,8,-10],[0,0,0],[0,-2,1]])for(let r=-4;r<=4;r++)for(const R of [-30,-3,0,7,30]){
    for(let t=-4;t<=4;t++)for(const view of [0,1,2]){
      const d=remainderIdentity([a,b,c,r,R,t,view]),x=view?r:t;
      assert(d.base===(x-r)*(a*x*x+b*x+c));
      assert.equal(d.height,d.base+R);
      assert.equal(polyValue(d.coeff,r),R);
      assert.equal(polyValue(d.coeff,t),(t-r)*(a*t*t+b*t+c)+R);
      if(t===0&&view===0)tex(d.input);
    }
  }
  assert.equal(remainderIdentity(seed(3)).height,16);
  assert.equal(remainderIdentity(seed(5)).R,0);
});

test("0606 3.1c · scaled sum is divided back by the cube of the leading multiplier",()=>{
  for(const row of [[1,2,1,4],[10,16,16,30],[-10,0,-16,-30],[0,0,0,0]])for(let n=-5;n<=5;n++)for(let m=2;m<=4;m++){
    const d=remainderAt("amRemainderFraction",[...row,m,n,2]);
    const direct=polyValue(row,-n/m);
    near(d.terms.reduce((a,b)=>a+b,0),direct*m**3);
    near(rational(d.exact),direct);
    near(rational(d.root),-n/m);
    assert.equal(remainderAt("amRemainderFraction",[...row,2*m,2*n,0]).exact,d.exact);
    tex(d.factor);
  }
  assert.equal(numeric(8).exact,"-8");
  assert.equal(numeric(9).exact,"-12");
  assert.equal(numeric(13).numerator,75);
  assert.equal(numeric(13).exact,"25/9");
  assert.equal(numeric(15).exact,"0");
  assert.equal(numeric(28).exact,"20/9");
});

test("0606 3.1c · targets with changing powers, fractional roots, absent and redundant conditions",()=>{
  for(const [a,b,c] of [[1,-2,4],[-16,16,-16],[0,0,0],[16,-16,16]])for(let j=0;j<=3;j++)for(let m=1;m<=4;m++){
    for(let n=-5;n<=5;n++)for(const R of [-30,-1,0,4,30])for(const k of [-16,0,1.75,16]){
      const d=remainderTarget([a,b,c,j,m,n,R,k,2]);
      const coeff=[a,b,c];coeff.splice(3-j,0,k);
      near(d.at(k),polyValue(coeff,-n/m));
      near(rational(d.trialHeight),d.at(k));
      if(d.solution===null){
        assert(n===0&&j>0);
        assert.equal(d.answer,R===c?"Every real k":"No real k");
      }else{
        near(rational(d.answer),d.solution);
        coeff[3-j]=d.solution;
        near(polyValue(coeff,-n/m),R);
      }
    }
  }
  for(const n of [16,17,18,19,20,21,29]){
    const d=remainderTarget(seed(n));
    tex(d.input);tex(d.equation);
    if(n!==20)assert.equal(d.answer,deck.fullLesson[n-1].answer.split(",")[0]);
  }
  assert.equal(remainderTarget(seed(19)).equation,"-4k+10=40");
  assert.equal(remainderTarget(seed(20)).equation,"-4=-4");
});

test("0606 3.1c · two adjusted readings fit both originals and predict a third",()=>{
  for(const [a,b] of [[1,3],[-4,-10],[0,0],[4,10]])for(let r=-4;r<=4;r++)for(let s=-4;s<=4;s++){
    for(const [u,v] of [[-30,30],[4,4],[0,0],[1,-2]])for(const t of [-4,0,1,4]){
      const d=remainderPair([a,b,r,u,s,v,t,2]);
      assert.equal(d.conflict,r===s&&u!==v);
      if(d.p===null||d.q===null||d.prediction===null){
        assert(r===s);
        assert.equal(d.line(t),null);
        assert.equal(d.prediction,u===v&&t===r?String(u):null);
        continue;
      }
      assert.notEqual(r,s);
      const p=rational(d.p),q=rational(d.q);
      for(const [x,y] of [[r,u],[s,v],[t,rational(d.prediction)]]){
        near(polyValue([a,b,p,q],x),y);
        near(d.line(x)!,p*x+q);
      }
    }
  }
  assert.equal(remainderPair(seed(24)).prediction,"64");
  assert.equal(remainderPair(seed(26)).conflict,true);
  assert.equal(remainderPair(seed(27)).prediction,"10");
  assert.equal(remainderPair(seed(30)).prediction,"31");
});
