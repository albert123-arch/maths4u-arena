import assert from "node:assert/strict";
import test from "node:test";
import {p1CirclesDeck as deck} from "../src/lib/public-p1-circles-deck";
import {circleTrial,circleForms,p1CirclesLabs,type P1CirclesModel} from "../src/lib/public-p1-circles-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 3.4 · expanding, recovering and using circle equations",()=>{
  checkAdvancedHour(deck,"p1","orig_coordinate_geometry_circles",21,[
    [3,-2],"~(x+1)^2+(y+3)^2=16~",[-2,4],9,"Inside","~(1,4)~|~(-4,-1)~",[-2,-5],[-4,4],
    "~\\sqrt{10}~",[6,-4],8,5,"~x^2+y^2-2x+4y-4=0~|~2x^2+2y^2-4x+8y=8~",5,[-3,2],6,
    "Only ~(-2,1)~",3,12,1,[-2,3],13,"Inside","-4/3","~3x+4y=26~|~y-2=-\\frac34(x-6)~",-4,
    "50/3,25/2",[-1,2,3],10,-4
  ]);
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"4","-4")&&ok(24,"-8/6")&&ok(27,"100/6","12.5")&&ok(28,"-1","2","3"));
  assert(!ok(1,"-3","2")&&!ok(8,"4","4")&&!ok(19,"13")&&!ok(27,"25/2","50/3")&&!ok(28,"-1","2","9"));
});

test("Circle models preserve both forms, point symmetry, chord constraints and tangent incidence",()=>{
  assert.equal(circleForms([0,0],25).expanded,"x^2+y^2-25=0");
  assert.equal(circleForms([1,-2],9).standard,"(x-1)^2+(y+2)^2=9");
  assert.equal(circleForms([-3,4],25).expanded,"x^2+y^2+6x-8y=0");
  for(const model of Object.keys(p1CirclesLabs) as P1CirclesModel[]){
    const [[,l,r],[,s,t],[,u,v]]=p1CirclesLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=s;i<=t;i++)for(let j=u;j<=v;j++){
      const d=circleTrial(model,[k,i,j,2]);
      for(const form of [d.standard,d.expanded,d.tangent])if(form)katex.renderToString(form,{throwOnError:true,strict:"error"});
      const [a,b]=d.centre,[x,y]=d.point;
      const f=(x:number,y:number)=>x*x+y*y-2*a*x-2*b*y+d.c;
      assert.equal(f(x,y),d.distance-d.r2);
      assert.equal(f(a,b)+d.r2,0);
      assert(d.span>=Math.max(Math.abs(a),Math.abs(b))+Math.sqrt(Math.max(0,d.r2)));
      if(d.recover){
        assert(a===-i&&b===-j&&d.c===k);
        assert.equal(d.kind,k>i*i+j*j?"No real points":k===i*i+j*j?"One point":"Circle");
      }else assert(d.r2>0);
      if(d.probe){
        assert.equal(d.opposite!==null,f(x,y)===0);
        if(d.opposite){
          const [h,q]=d.opposite;
          assert.equal(f(h,q),0);assert.equal((h-x)**2+(q-y)**2,4*d.r2);
        }
      }
      if(d.chord){
        assert.equal(f(...d.chord[0]),0);assert.equal(f(...d.chord[1])===0,j===0);
      }
      if(d.line){
        const [m,n,c]=d.line;
        assert.equal(f(x,y),0);assert.equal(m*x+n*y+c,0);
        assert(m*(y-b)===n*(x-a));
        for(const step of [-3,-1,1,4])assert(f(x+n*step,y-m*step)>0);
        assert.equal(n===0,k===0||k===6);assert.equal(m===0,k===3||k===9);
      }
    }
  }
});
