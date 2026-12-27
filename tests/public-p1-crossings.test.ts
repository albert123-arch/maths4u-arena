import assert from "node:assert/strict";
import test from "node:test";
import {p1CrossingsDeck as deck} from "../src/lib/public-p1-crossings-deck";
import {crossingTrial,p1CrossingsLabs,type P1CrossingsModel} from "../src/lib/public-p1-crossings-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 3.6 · intersection regimes, tangent gradients, prescribed roots and segments",()=>{
  checkAdvancedHour(deck,"p1","orig_coordinate_geometry_straight_lines",21,[
    -6,[3,4],[-1,3],"~-1<x<4~","1/2",1,"Two intersections for ~k>1~.|No intersection for ~k<1~.|Contact at ~(2,3)~ for ~k=1~.",
    "~k<4~","3/4",1,[5,9],[-2,6],"~m<-2~ or ~m>6~",-6,"~-2<m<6~",0,0,[4,-4],5,[-2,8],"~y=2x(x+2)~",4,
    1,"~(0,1)~|~(3,4)~",0,0,"~-\\sqrt2~",4,7,[1,-2]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"3","-1")&&ok(5,"0.5")&&ok(9,"6/8")&&ok(12,"6","-2")&&ok(29,"7"));
  assert(!ok(1,"6")&&!ok(2,"3","0")&&!ok(11,"9","5")&&!ok(20,"8","-2")&&!ok(29,"9"));
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
});

test("All graph controls agree with signed gaps, both graphs, tangent thresholds and segment endpoints",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(p1CrossingsLabs) as P1CrossingsModel[]){
    const [[,l,r],[,s,t],[,u,v]]=p1CrossingsLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=s;i<=t;i++)for(let j=u;j<=v;j++){
      const d=crossingTrial(model,[k,i,j,2]);
      for(const text of [d.curveTex,d.lineTex,d.gapTex,...d.solutions.map(p=>p.tex)])
        katex.renderToString(text,{throwOnError:true,strict:"error"});
      const n=d.level===0?1:d.level*d.a>0?0:2;
      assert.equal(d.solutions.length,n);
      near(d.level,d.gap(d.centre));
      for(const x of [d.focus,-2,0,2,d.centre+1]){
        near(d.gap(x),d.curve(x)-d.line(x));
        near(d.gap(x),d.a*(x-d.centre)**2+d.level);
        if(d.secant)near(d.gap(x),d.a*(x-d.fixed)*(x-k));
      }
      for(const p of d.solutions){
        near(p.y,d.line(p.x));near(p.y,d.curve(p.x));
        assert(Math.abs(p.x)<d.edge&&Math.abs(d.difference?d.gap(p.x):p.y)<d.high);
      }
      if(d.secant)assert.equal(n,k===d.fixed?1:2);
      if(d.move){
        const threshold=[4,16,3,-4][i-1];
        assert.equal(n,k===threshold?1:(k-threshold)*d.a>0?2:0);
      }
      if(d.pivot){
        const delta=[(k-2)**2-16,(k+2)**2-16,(k-2)**2-16,k*k,k*k+4][i-1];
        assert.equal(d.D,delta);
      }
      if(d.restrict){
        const full=[[-1,4],[0,3],[-1,3],[2],[-Math.SQRT2,Math.SQRT2]][i-1];
        assert.equal(d.active,full.filter(x=>x>=d.left&&(j===1?x<=k:x<k)).length);
      }
    }
  }
});
