import assert from "node:assert/strict";
import test from "node:test";
import {p1DistancesDeck as deck} from "../src/lib/public-p1-distances-deck";
import {distanceTrial,rootForm,p1DistancesLabs,type P1DistancesModel} from "../src/lib/public-p1-distances-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 3.2 · exact squared lengths, reversed midpoints, equidistance and diameters",()=>{
  checkAdvancedHour(deck,"p1","orig_coordinate_geometry_distance_midpoint",21,[
    [4,3],5,41,"~2\\sqrt{13}~","5,-3/4",[.5,-.5],5,[2,-3],[-5,4],-3,[1,0],[-3,5],-2,1,0,
    "~1-2\\sqrt3~|~1+2\\sqrt3~",12,-1,-2,"~2x+y=0~",-2,"~(-3,1)~|~(2,1)~|~(5,1)~",[0,2],18,
    "~(0,5)~|~(0,-3)~|~(4,1)~","17/2","P is on the circle|~AP^2+BP^2=AB^2~|Angle APB is 90°",[-4,-7],[-5,3],"Inside the circle"
  ]);
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"5","-6/8")&&ok(6,"1/2","-1/2")&&ok(12,"5","-3")&&ok(26,"8.5")&&ok(29,"3","-5"));
  assert(!ok(1,"3","4")&&!ok(5,"5","3/4")&&!ok(12,"5","5")&&!ok(24,"36")&&!ok(26,"34"));
});

test("The distance models preserve midpoint, bisector and circle invariants at every slider setting",()=>{
  assert.equal(rootForm(72),"6\\sqrt{2}");assert.equal(rootForm(52),"2\\sqrt{13}");
  assert.equal(rootForm(25),"5");assert.equal(rootForm(0),"0");
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-8);
  for(const model of Object.keys(p1DistancesLabs) as P1DistancesModel[]){
    const [[,l,r],[,a,b],[,c,e]]=p1DistancesLabs[model].fields;
    for(let t=l;t<=r;t++)for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){
      const d=distanceTrial(model,[t,i,j,2]);
      katex.renderToString(d.tex,{throwOnError:true,strict:"error"});
      const [u,v]=d.a,[x,y]=d.b,[h,k]=d.m;
      assert.equal(h-u,x-h);assert.equal(k-v,y-k);
      assert.equal(d.square,4*((x-h)**2+(y-k)**2));
      if(d.reverse)assert.deepEqual(d.m,[t,j]);
      if(d.fixed){
        const gap=Math.abs(j+1);
        assert.equal(d.targets.length,gap===i?1:gap>i?0:2);
        for(const z of d.targets)near(Math.hypot(z-1,j+1),i);
        assert.equal(d.report.includes("Exact match"),d.targets.includes(t));
      }
      if(d.equal){
        const on=[t===-1,2*t+j===0,t+j===1,j===1][i-1];
        assert.equal(d.pa===d.pb,on);assert.equal(d.report.includes("Equal distances"),on);
      }
      if(d.circle){
        near(d.rad2,d.square/4);
        assert.equal(d.right,d.pa+d.pb===d.square&&d.pa>0&&d.pb>0);
        assert.equal(d.report.includes("Inside"),d.pa+d.pb<d.square);
        assert.equal(d.report.includes("On the circle"),(t-u)*(t-x)+(j-v)*(j-y)===0);
      }
    }
  }
});
