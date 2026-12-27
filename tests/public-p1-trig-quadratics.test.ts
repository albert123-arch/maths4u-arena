import assert from "node:assert/strict";
import test from "node:test";
import {p1TrigQuadraticsDeck as deck} from "../src/lib/public-p1-trig-quadratics-deck";
import {trigQuadratic,p1TrigQuadraticsLabs,type P1TrigQuadraticsModel} from "../src/lib/public-p1-trig-quadratics-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 5.5 · distinguish ratio values, counts, ordered coefficients and angle sets",()=>{
  checkAdvancedHour(deck,"p1","orig_trigonometry_quadratic_equations",21,[
    "-1/2",[30,150,270],2,[2,4],0,[60,120,240,300],"1/4,3/4,5/4,7/4",[90,270],
    "~\\tan^2 x=5/4~|~\\cos^2 x=1/4~","50.77",[1,-1],[60,300],[0,90,180],180,"160.53",[15,75,135],
    [45,75,135,165],-1,"-1/3,-1/6,1/6,1/3",6,[210,330],[60,300],0,
    "The numerator has two real roots.|The denominator excludes 90°.|The only solution is 270°.",
    [45,225],0,"~0^\\circ\\le x\\le180^\\circ~",[0,120,240],[30,150],[45,105,165]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(1,"-2/4")&&ok(2,"150","270","30")&&ok(19,"1/3","-1/6","-1/3","1/6"));
  assert(!ok(4,"4","2")&&!ok(6,"60","120")&&!ok(10,"50.770")&&!ok(11,"-1","1")&&!ok(15,"160.52"));
  assert(!ok(21,"30","150")&&!ok(22,"120","240")&&!ok(28,"120","240","360")&&!ok(30,"45","45","105"));
});

test("Find every level and every angle independently and check the original restriction",()=>{
  const near=(a:number,b:number)=>Math.abs(a-b)<1e-7;
  const degree=Math.PI/180;
  for(const model of Object.keys(p1TrigQuadraticsLabs) as P1TrigQuadraticsModel[]){
    const {fields,result}=p1TrigQuadraticsLabs[model],[[,min,max],[,a,b],[,c,e]]=fields;
    for(let s=min;s<=max;s++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const input=[s,i,j,2],d=trigQuadratic(model,input);
      assert.equal(result(input),d.report);
      assert.doesNotThrow(()=>katex.renderToString(d.tex,{throwOnError:true}));
      const disc=d.B*d.B-4*d.A*d.C;
      assert.equal(d.levels.length,disc<0?0:disc===0?1:2);
      const expected:number[]=[],blocked:number[]=[];
      for(const {t,possible,allowed,candidates} of d.levels){
        assert(near(d.A*t*t+d.B*t+d.C,0));
        if(d.mix)assert(near(d.p*(1-t*t)+d.q*t+d.v,0));
        if(d.roots)assert(near(t,s/2)||near(t,i/2));
        if(d.square)assert(near(t*t,s/4));
        if(d.scale)assert(d.fn===1?near(4*t*t,1):near(2*t*t+t,1));
        assert.equal(possible,d.fn===2||Math.abs(t)<=1);
        if(!possible){assert(!allowed&&!candidates.length);continue}
        const ok=!d.check||(j?near(t,s/2):!near(t,s/2));
        assert.equal(allowed,ok);
        const base=[Math.asin,Math.acos,Math.atan][d.fn](t)/degree;
        const offsets=d.fn===0?[base,180-base]:d.fn===1?[base,-base]:[base,base+180];
        const roots:number[]=[];
        for(let turn=-3;turn<=3;turn++)for(const r of offsets){
          const x=(360*turn+r-d.c)/d.b;
          if(x<d.lo-1e-7||x>=d.hi-1e-7||roots.some(y=>near(y,x)))continue;
          roots.push(x);
          const u=[Math.sin,Math.cos,Math.tan][d.fn]((d.b*x+d.c)*degree);
          assert(near(u,t));
          if(d.check&&ok)assert(near(j?u-d.k:(u*u-d.k*d.k)/(u-d.k),0));
        }
        assert.equal(candidates.length,roots.length);
        assert(roots.every(x=>candidates.some(y=>near(y,x))));
        (ok?expected:blocked).push(...roots);
      }
      for(const [actual,other] of [[d.answers,expected],[d.blocked,blocked]]){
        assert.equal(actual.length,other.length);
        other.sort((x,y)=>x-y);
        assert(actual.every((x,n)=>near(x,other[n])&&x>=d.lo&&x<d.hi));
      }
    }
  }
});
