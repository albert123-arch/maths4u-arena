import assert from "node:assert/strict";
import test from "node:test";
import {amFunctionNotationDeck as deck} from "../src/lib/public-am-function-notation-deck";
import {substitutionTrial,tableTrial,shiftTrial,preimageTrial,notationTrial,notationProbe,notationHeight} from "../src/lib/public-am-function-notation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const parse=(s:string)=>{
  const [a,b="1"]=s.replace("−","-").split("/");
  return a.startsWith("√")?Math.sqrt(Number(a.slice(1))):Number(a)/Number(b);
};
test("0606 1.3 · read every notation, argument, sign and table result",()=>{
  checkAdditionalHour(deck,"functions-mappings",21,[
    12,-14,5,"-1/2","1","−3|−1|1",
    [-2,2],[-2,1],1,[1,2],1,
    [2,3],[-5,4],"~x^2-2x-3~",[-3,3],[6,3],
    [-1,3],-2,0,[-5,3],"~2-\\sqrt3,\\ 2+\\sqrt3~",
    [15,49],"1,1/5","-3/2","~1/f(1)~",[-3,7],"~9x-4~|~3f(x)-1~|~f^2(x)~",
    [-4,4],[-1,5],[-13,0]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(4,"-3/6")&&ok(23,"1","0.2")&&ok(24,"-1.5")&&ok(29,"5","-1"));
  for(const [n,...z] of [[1,-8],[2,14],[3,-5],[4,.5],[7,2,-2],[8,1],[9,-2],[10,2,1],[11,2],[12,4,3],[13,-5,10],[15,3,3],[16,4,4],[17,3],[18,2],[19,1],[20,3],[22,49,15],[23,.2,1],[24,-3],[26,7,-3],[28,4,4],[29,5],[30,0,-13]]){
    assert(!ok(n,...z.map(String)));
  }
});

test("Substitute signed inputs and distinguish inverse, iterate, squared output and reciprocal",()=>{
  for(let x=-4;x<=4;x++){
    for(let i=0;i<5;i++){
      const d=substitutionTrial([i,x,2]);
      const value=[(x-1)*(x-2),x*(2*x*x-1),Math.abs(2*x+1),(x+2)/(x-1),Math.sqrt(x+3)][i];
      if(Number.isFinite(value))assert.equal(parse(d.final),value===0?0:value);
      else assert.equal(d.final,"no value");
    }
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      const d=notationTrial([i,x,j,2]);
      const f=(a:number)=>[2*a+1,3*a-1,4-a,2*a-2][i];
      if(j===3&&!f(x))assert.equal(d.final,"no value");
      else if(j===2)assert(Math.abs(f(parse(d.final))-x)<1e-9);
      else assert.equal(parse(d.final),[f(f(x)),f(x)**2,0,1/f(x)][j]);
    }
    assert.equal(notationProbe(220+x*42),x);
  }
});

test("The table uses its intermediate output as a new input",()=>{
  const f=(x:number)=>[1,2,-2,1,0][x+2],g=(x:number)=>[0,-2,2,-1,1][x+2];
  for(let x=-2;x<=2;x++)for(let i=0;i<5;i++){
    const d=tableTrial([x,i,2]);
    assert.equal(d.middle,i===1||i===2?g(x):f(x));
    assert.equal(d.result,[f(x),g(x),f(g(x)),g(f(x)),f(f(x))][i]);
    assert.equal(notationProbe(220+80*x,true),x);
  }
});

test("Every expansion is identical at three points, and horizontal scans return every root",()=>{
  for(let b=-2;b<=2;b++)for(let c=-3;c<=3;c++)for(let h=-3;h<=3;h++)for(const reverse of [0,1]){
    const d=shiftTrial([b,c,h,reverse,2]);
    for(const x of [-2,0,3]){
      const t=reverse?h-x:h+x;
      assert.equal(x*x+d.p*x+d.q,t*t+b*t+c);
    }
  }
  for(let h=-2;h<=2;h++)for(let k=-2;k<=2;k++)for(const abs of [0,1])for(let y=-2;y<=5;y++){
    const d=preimageTrial([h,k,abs,y,2]);
    assert.equal(notationHeight(211-27*y),y);
    assert.equal(d.solutions.length,y===k?1:y<k?0:2);
    assert.equal(new Set(d.solutions).size,d.solutions.length);
    for(const x of d.solutions)assert(Math.abs((abs?Math.abs(x-h):(x-h)**2)+k-y)<1e-8);
  }
});
