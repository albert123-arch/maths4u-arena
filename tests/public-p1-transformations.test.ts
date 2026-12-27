import assert from "node:assert/strict";
import test from "node:test";
import {p1TransformationsDeck as deck} from "../src/lib/public-p1-transformations-deck";
import {transformTrial,p1TransformationsLabs,type P1TransformationsModel} from "../src/lib/public-p1-transformations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 2.5 · graph changes, order, reciprocal scale factors, amplitude and period",()=>{
  checkAdvancedHour(deck,"p1","orig_functions_transformations",21,[
    [1,1],[-1,-1],[2,-3],"~f(x+2)+3~",[1,3],[3,2],[-2,1],-2,
    "The new minimum is (1, −2)|Both coordinates change sign|The two reflections give a half-turn","(1, 0)","~{-1}\\le x<2~",
    [-1,6],"Horizontal stretch of scale factor 2",2,[6,2],[.5,.5],[0,2],"~y=2f(x)-2~",[6,1],[.5,-3],
    "Reflect in the y-axis, move 3 right and 2 down","Domain ~{-4}\\le x\\le4~|Range ~1.5\\le y\\le3~|Horizontal scale factor 2",
    [120,2],[-1,3],30,720,"Minimum −1|Period 180°|A trough at 30°",[3,-1],-1,"~2\\cos(2(x-30^\\circ))+1~"
  ]);
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"3","1")&&ok(16,"1/2","0.5")&&ok(20,"1/2","-3")&&ok(26,"720"));
  assert(!ok(3,"-2","-3")&&!ok(15,"2","6")&&!ok(17,"2","0")&&!ok(23,"2","120")&&!ok(25,"60")&&!ok(26,"360"));
});

test("All point images lie on the transformed graph with correct signs, boundaries and periods",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-7,x+" vs "+y);
  for(const model of Object.keys(p1TransformationsLabs) as P1TransformationsModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1TransformationsLabs[model].fields;
    for(let t=l;t<=r;t++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=transformTrial(model,[t,i,j,2]),{x,y,X,Y}=d;
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      near(d.g(X),Y);near(d.b*(X-d.h),x);
      assert(Math.abs(X)<(d.wave?Math.max(360,d.period+90):9)&&Math.abs(Y)<=6);
      if(d.wave){
        const n=[.5,1,2,3][i-1],h=j>=3?30:0;
        near(X,90*t/n+h);near(d.period,[720,360,180,120][i-1]);
        near(Y,1+(j%2?2:-2)*(j>=3?Math.cos:Math.sin)(t*Math.PI/2));
        for(const z of [-111,17,93]){
          near(d.g(z),d.g(z+d.period));near(d.g(z)+d.g(z+d.period/2),2);
        }
      }else if(d.parabola){
        near(X,t+i);near(Y,(t-1)**2-2+j);
        near(d.g(1+i),-2+j);
      }else{
        near(y,[-1,2,1,0,1][t+2]);
        if(model==="p1GraphFlip"||d.restricted){
          near(X,i?-x:x);near(Y,j?-y:y);
          if(d.restricted){
            assert.equal(d.report.includes("Open endpoint"),x===-2);
            assert(d.report.includes(i?"-1 ≤ x < 2":"-2 < x ≤ 1"));
            assert(d.report.includes(j?"-2 ≤ y < 1":"-1 < y ≤ 2"));
          }
        }else if(model==="p1GraphScale"){
          near(X,x*[.5,1,2,3][i-1]);near(Y,y*[.5,1,2,3][j-1]);
        }else if(model==="p1GraphOrder"){
          near(X,i===2?x:j?(x+2)*2:2*x+2);
          near(Y,i===1?y:j?(y-1)*2:2*y-1);
        }else{
          near(X,[x/2+j,3*j-x,-2*x,2*x-j][i-1]);
          near(Y,[-2*y+j,y-2*j,y/2+2*j,-y][i-1]);
        }
        assert(X>=d.domain[0]&&X<=d.domain[1]&&Y>=d.range[0]&&Y<=d.range[1]);
      }
    }
  }
});
