import assert from "node:assert/strict";
import test from "node:test";
import {p1StraightsDeck as deck} from "../src/lib/public-p1-straights-deck";
import {lineForms,ratio,straightTrial,p1StraightsLabs,type P1StraightsModel} from "../src/lib/public-p1-straights-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 3.1 · determine a line, choose a form, find intercepts and simultaneous solutions",()=>{
  checkAdvancedHour(deck,"p1","orig_coordinate_geometry_straight_lines",21,[
    [6,-4],"-2/3",4,"Its equation is ~x=-2~|It has no finite gradient","Infinitely many",
    "~y-1=-2(x+3)~",-7,9,[-1,-1],3,4,"2/3,2","~y=3-3x/2~|~6x+4y=12~|~y-3=-3x/2~",[-2,-1],
    "~(-3,0)~|~(0,2)~|~(3,4)~","All real values",[3,2],-3,1,9,"No x-intercept and y-intercept −3",
    "~2x-3y-6=0~",[1,1],[.75,.5],0,"Every point on ~x+y=2~",[1,2],2,2.5,[2,0]
  ]);
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"-4/6")&&ok(12,"4/6","2")&&ok(24,"3/4","1/2")&&ok(29,"5/2"));
  assert(!ok(2,"-0.6667")&&!ok(2,"-2/0")&&!ok(12,"2","2/3")&&!ok(18,"3")&&!ok(24,"1/2","3/4")&&!ok(30,"0","2"));
});

test("Each displayed point satisfies its equations and degenerate cases keep exact distinctions",()=>{
  assert.equal(ratio(0,-3),"0");
  assert.equal(ratio(6,-9),"-2/3");
  assert.throws(()=>ratio(1,0));
  assert.deepEqual(lineForms([2,-3,6],[3,4]),{general:"2x-3y+6=0",explicit:"y=(2/3)x+2",slope:"2/3",point:"y-4=(2/3)(x-3)"});
  for(const model of Object.keys(p1StraightsLabs) as P1StraightsModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1StraightsLabs[model].fields;
    for(let t=l;t<=r;t++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=straightTrial(model,[t,i,j,2]);
      for(const tex of [d.tex,d.extra])if(tex)katex.renderToString(tex,{throwOnError:true,strict:"error"});
      for(const [x,y] of d.points){
        assert(Math.max(Math.abs(x),Math.abs(y))<=d.span);
        for(const [u,v,w] of d.lines)assert(Math.abs(u*x+v*y+w)<1e-9);
      }
      if(model==="p1TwoPoints"){
        const [x,y]=[[-2,1],[1,-2],[0,0]][i-1];
        assert.equal(d.lines.length,Number(t!==x||y!==j));
        if(t===x)assert.equal(d.tex,y===j?"":"x="+x);
      }else if(model==="p1PivotLine"){
        const [u,v,w]=d.lines[0];assert(-u/v===i&&-w/v===j-i*t);
      }else if(model==="p1ThreeForms"){
        assert.equal(d.points.length,i===4?1:2);
        if(i===4)assert(d.caption.endsWith(t===2?"Every y":"No point"));
      }else if(model==="p1AxisCuts"){
        assert.equal(d.points.length,Number(i!==0)+Number(j!==0));
        for(const [x,y] of d.points){assert(!x||!y);assert(Math.abs(i*x+j*y+t)<1e-9)}
        if(!i&&!j)assert.equal(d.lines.length,0);
      }else{
        const m=[2,-1,null,0,-2][i-1],k=[-1,2,0,3,4][i-1];
        if(m===j)assert.equal(d.report,k===t?"Coincident.":"Parallel and distinct.");
        else assert.equal(d.points.length,1);
      }
    }
  }
});
