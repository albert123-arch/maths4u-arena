import assert from "node:assert/strict";
import test from "node:test";
import {p1IdentitiesDeck as deck} from "../src/lib/public-p1-identities-deck";
import {identityTrial,evaluateClaim,reducedAt,p1IdentitiesLabs,type P1IdentitiesModel} from "../src/lib/public-p1-identities-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 5.3 · preserve exclusions in proofs and distinguish numerical checks",()=>{
  checkAdvancedHour(deck,"p1","orig_trigonometry_identities",21,[
    36,[5,4],"-24/25",6,"5/8",[90,270],"9/25","9/4","~1/\\cos x~",5,3,[90,2],[45,225],
    "The original product has no value.","1/2,3/2",2,-2,"-4/3",2,"0°|180°|360°",
    "180°",2,[2,-1],"The two values are coordinates of a point on the unit circle.","-1/2",5,4,1,"576/625",[360,2]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(3,"-0.96")&&ok(6,"270","90")&&ok(13,"225","45")&&ok(15,"1.5","0.5")&&ok(29,"1152/1250"));
  assert(!ok(3,"24/25")&&!ok(5,"13/16")&&!ok(6,"90","90")&&!ok(11,"2")&&!ok(17,"2"));
  assert(!ok(23,"-1","2")&&!ok(27,"2")&&!ok(30,"0","2"));
});

test("Cross-check the geometry, both signs of common fractions and every omitted input",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  const missing=[[0,180,360],[180],[90],[45,225],[90,270],[90,270],[0,360]];
  for(const model of Object.keys(p1IdentitiesLabs) as P1IdentitiesModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1IdentitiesLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=identityTrial(model,[k,i,j,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      near(d.X*d.X+d.Y*d.Y,d.total);
      if(d.divide){
        assert.equal(d.slope===null,i?k%12===0:k%12===6);
        if(d.slope!==null)near(1+d.slope**2,1/(d.divisor*d.divisor));
      }
      if(d.holes){
        assert.deepEqual(d.missing,missing[i]);
        assert.equal(d.reduction.original===null,missing[i].includes(k*15));
      }
      if(d.merge){
        near(d.den,d.first*d.second);
        if(d.sum===null)near(Math.abs(d.u),1);
        else near(d.sum,1/(1+d.u)+(j?-1:1)/(1-d.u));
      }
    }
  }
  for(let i=0;i<missing.length;i++)for(let x=0;x<=360;x++){
    const v=reducedAt(i,x);
    if(v.original===null)assert(missing[i].includes(x));
    else near(v.original,v.simpler);
  }
  for(let i=0;i<6;i++){
    const trials=Array.from({length:361},(_,x)=>evaluateClaim(i,x));
    assert.equal(trials.every(t=>t.same),[0,2,4].includes(i));
    assert(trials.some(t=>t.same));
  }
});
