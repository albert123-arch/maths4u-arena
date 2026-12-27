import assert from "node:assert/strict";
import test from "node:test";
import {p1CompositeDeck as deck} from "../src/lib/public-p1-composite-deck";
import {compositeTrial,insideInterval,p1CompositeLabs,type P1CompositeModel} from "../src/lib/public-p1-composite-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 2.2 · full-domain composition, explicit restrictions and ranges after two rules",()=>{
  checkAdvancedHour(deck,"p1","orig_functions_composite",21,[
    "~4x^2-4x+3~",21,5,-2,[13,1],-1.5,[-1,5],"~g(u)=\\sqrt{5-u}~|~g(u)=\\sqrt{u+1}~",3,3,
    "~0\\le x<3~|~0\\le x\\le2~",4,"~x>1~","−3|−2|2|5",[-2,2],5,"~{-3}\\le x\\le{-2}~",
    [-5,-1],[1,25],4,"~0<y\\le16~","~0\\le y<9~",-1,-2,0,3,
    "They agree wherever gf is defined|Their domains differ",[2,15],2,"~0<y\\le16~"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"-3/2")&&ok(15,"2","-2")&&ok(28,"2","15"));
  assert(!ok(2,"27")&&!ok(5,"1","13")&&!ok(9,"5")&&!ok(15,"2","2")&&!ok(25,"1")&&!ok(29,"3"));
});

test("Every composition checks both functions including open boundaries, missing points and repeated rules",()=>{
  for(const model of Object.keys(p1CompositeLabs) as P1CompositeModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1CompositeLabs[model].fields;
    for(let x=l;x<=r;x++)for(let j=a;j<=b;j++)for(let k=c;k<=e;k++){
      const d=compositeTrial(model,[x,j,k,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      if("outer" in d)katex.renderToString(d.outer,{throwOnError:true,strict:"error"});
      if(d.kind==="order"){
        const f=(v:number)=>[2*v-1,3-v,v*v,v-2][j-1],g=(v:number)=>[v*v+2,2*v+5,v+4,3*v][j-1];
        assert.equal(d.result,[g(f(x)),f(g(x)),f(f(x)),g(g(x))][k]);
      }else if(d.kind==="fit"){
        const trials=Array.from({length:4*x+1-k},(_,i)=>i/4).map(t=>2*t-1);
        const allowed=(v:number)=>[v<=5,v<5,v!==5][j-1];
        assert.equal(d.valid,trials.every(allowed));
        for(const u of trials)assert.equal(d.accepted.some(s=>insideInterval(u,s)),allowed(u));
      }else if(d.kind==="restrict"){
        const u=[x+2,4-x,2*x-2,x*x-4,9-x*x][j-1];
        const v=[Math.sqrt(u),1/Math.sqrt(u),1/u][k-1];
        assert.equal(d.ok,Number.isFinite(v));
        assert.equal(d.value,d.ok?v:null);
      }else if(d.kind==="trace"){
        const y=(x/2-j)**2;
        assert.equal(d.ok,(x>-4||!(k&1))&&(x<4||!(k&2)));
        assert.equal(d.y,y);
        if(d.ok)assert(insideInterval(y,d.range));
        for(const height of [d.range.lo,d.range.hi]){
          const attained=[j-Math.sqrt(height),j+Math.sqrt(height)].some(t=>insideInterval(t,d.domain));
          assert.equal(insideInterval(height,d.range),attained);
        }
      }else{
        assert.equal(d.input.some(s=>insideInterval(x,s)),x!==j);
        assert.equal(d.output.some(s=>insideInterval(d.y,s)),x!==j);
        if(x!==j)assert(Math.abs(2/(1/(x-j))+k-d.y)<1e-10);
      }
    }
  }
});
