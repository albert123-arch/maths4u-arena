import assert from "node:assert/strict";
import test from "node:test";
import {fp1SkewDistanceDeck as deck} from "../src/lib/public-fp1-skew-line-distance-deck";
import {skewTrial,fp1SkewDistanceLabs,type FP1SkewDistanceModel} from "../src/lib/public-fp1-skew-line-distance-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {dot,from,length3} from "../src/lib/public-p3-space";
import {cross} from "../src/lib/public-fp1-space";

test("9231 FP1 6.8 · distinguish projected distance, join length and squared separation",()=>{
  checkAdvancedHour(deck,"fp1","fp1_vectors_skew",21,[
    "Skew",1,3,[3,1],"The directions are not parallel",[2,-2,1],"-2/3,2/3,-1/3",-3,
    "Use a point on one line and its distance to the other",17,4,"16/3",3,"5/2",[2,1,1],
    [-1,-4,0],3,14,"PQ has zero dot product with both u and v",12,
    3,13,0,[-3,-1],5,[-2,2],"The lines intersect",[-2,1],"27/2",5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"-4/6","4/6","-2/6")&&ok(12,"32/6")&&ok(14,"10/4")&&ok(24,"-1","-3")&&ok(26,"2","-2")&&ok(29,"81/6"));
  assert(!ok(2,"0")&&!ok(3,"-3")&&!ok(4,"1","3")&&!ok(6,"-2","2","-1")&&!ok(7,"-2","2","-1")&&!ok(8,"3"));
  assert(!ok(10,"153")&&!ok(11,"-4")&&!ok(12,"4/3")&&!ok(13,"9")&&!ok(14,"-5/2")&&!ok(15,"1","2","1"));
  assert(!ok(16,"1","4","0")&&!ok(17,"-3")&&!ok(18,"17")&&!ok(20,"8")&&!ok(21,"-3")&&!ok(22,"5")&&!ok(23,"1"));
  assert(!ok(24,"-1")&&!ok(25,"25")&&!ok(26,"2","2")&&!ok(28,"1","-2")&&!ok(29,"9/6")&&!ok(30,"7"));
});

test("9231 FP1 6.8 · simultaneous perpendicular feet verify the projected gap for every moving join",()=>{
  const near=(x:number,y=0)=>assert(Math.abs(x-y)<1e-8);
  for(const key of Object.keys(fp1SkewDistanceLabs) as FP1SkewDistanceModel[]){
    const lab=fp1SkewDistanceLabs[key];
    for(let k=-3;k<=3;k++)for(let j=lab.fields[2][1];j<=lab.fields[2][2];j++){
      const d=skewTrial(key,[0,k,j,2]),{p,q,u,v,n,height,left,right,product}=d;
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(let turn=0;turn<=12;turn++)assert.equal(lab.result([turn,k,j,2]),d.report);
      near(dot(u,n));near(dot(v,n));
      near(length3(cross(from(left,p),u)));near(length3(cross(from(right,q),v)));
      const segment=from(p,q);
      near(dot(segment,u));near(dot(segment,v));near(length3(segment),height);
      if(d.normal)assert.deepEqual(n,j?cross(v,u):cross(u,v));
      if(d.moving){
        near(product,3);near(height,Math.sqrt(3));
        near(length3(from(left,right))**2,3+2*k*k+2*j*j-2*j*k);
      }
      if(d.parallel){near(length3(n));near(height,Math.hypot(k,2*j))}
      if(key==="fp1SkewLift")near(height,Math.abs(k));
      if(key==="fp1ObliqueGap"){
        near(height,Math.abs(k+2)/Math.sqrt(3));assert.equal(d.pair.kind,k===-2?"intersecting":"skew");
      }
    }
  }
});
