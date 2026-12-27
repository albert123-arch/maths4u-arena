import assert from "node:assert/strict";
import test from "node:test";
import {p1ChordsDeck as deck} from "../src/lib/public-p1-chords-deck";
import {chordTrial,cutCircle,p1ChordsLabs,type P1ChordsModel} from "../src/lib/public-p1-chords-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 3.5 · secants, contact, symmetry and angles on a diameter",()=>{
  checkAdvancedHour(deck,"p1","orig_coordinate_geometry_line_circle",21,[
    [-4,4],[-2,6],"~(-5,1)~|~(-5,5)~",[2,-6],[4,-6],"~(-3,-1)~|~(1,3)~",[4,3],[-4,3],
    "~(5\\sqrt2/2,-5\\sqrt2/2)~",100,0,[-10,10],9,2,8,[-1,-1],[-1,1],[-4,2],72,
    [3,4],[-23,27],"~(-2,2)~",6,[-3,4],90,"The second intersection is already B.","1/2",[1,1],34,[-3,4]
  ]);
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4","-4")&&ok(8,"-4","3")&&ok(12,"10","-10")&&ok(21,"27","-23")&&ok(27,"0.5"));
  assert(!ok(1,"4","4")&&!ok(8,"3","-4")&&!ok(10,"4")&&!ok(13,"8")&&!ok(19,"18")&&!ok(27,"-1/2"));
});

test("Every position preserves incidence, exact discriminants and perpendicular chord geometry",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  assert.deepEqual(cutCircle([2,-1],25,[3,4],-23).points,[[-1,-5]]);
  assert.equal(cutCircle([0,0],25,[1,1],0).labels[1],"(\\frac{5\\sqrt{2}}{2},\\,\\frac{-5\\sqrt{2}}{2})");
  for(const model of Object.keys(p1ChordsLabs) as P1ChordsModel[]){
    const [[,l,r],[,s,t],[,u,v]]=p1ChordsLabs[model].fields;
    for(let k=l;k<=r;k++)for(let i=s;i<=t;i++)for(let j=u;j<=v;j++){
      const d=chordTrial(model,[k,i,j,2]);
      for(const form of [d.circle,d.line,d.polynomial,...d.labels])if(form)katex.renderToString(form,{throwOnError:true,strict:"error"});
      const {normal:[A,B],centre:[a,b],foot:[mx,my],points}=d;
      near(A*mx+B*my,d.d);near((mx-a)*B,(my-b)*A);
      const square=(mx-a)**2+(my-b)**2;
      assert.equal(points.length,Math.abs(square-d.r2)<1e-9?1:square<d.r2?2:0);
      assert.equal(points.length,d.labels.length);
      if(!d.tangent)near(d.linear**2-4*d.n*d.constant,4*d.w);
      else near(square,k*k);
      for(const [x,y] of points){
        near(A*x+B*y,d.d);near((x-a)**2+(y-b)**2,d.r2);
        if(!d.tangent){
          const z=B?x:y;
          near(d.n*z*z+d.linear*z+d.constant,0);
        }
      }
      if(points.length===2){
        const [[x,y],[h,f]]=points;
        near(x+h,2*mx);near(y+f,2*my);
        near((x-h)**2+(y-f)**2,4*(d.r2-square));
      }
      if(d.diameter){
        const [[x,y],[h,f]]=d.ends;
        near(x+h,2*a);near(y+f,2*b);assert(points.length);
        if(d.other){
          const [p,q]=d.other;
          near((p-x)*(p-h)+(q-y)*(q-f),0);
        }else if(points.length===2)near(square,0);
        else near(square,d.r2);
      }
    }
  }
});
