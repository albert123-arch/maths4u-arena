import assert from "node:assert/strict";
import test from "node:test";
import {fp1PlaneEquationsDeck as deck} from "../src/lib/public-fp1-equations-of-planes-deck";
import {planeTrial,fp1PlaneEquationsLabs,type FP1PlaneEquationsModel} from "../src/lib/public-fp1-equations-of-planes-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {dot,from,length3} from "../src/lib/public-p3-space";

test("9231 FP1 6.4 · point constants, independent directions and conversion between plane equations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_vectors_planes",21,[
    4,[4,-3,2],-6,"−4x + 2y − 4z = −8",-1,
    1,7,2,-2,"Five units along positive y",[3,0,1],[-2,1],[-1,1,5],[1,-1,1],4,
    [1,-1,1],2,1,"Infinitely many",[-1,-1],
    -1,[0,0,4],[1,0,-2],"j + k","3/2",6,[-1,-4],-14,7,[3,2,1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(25,"6/4")&&ok(11,"3","0","1"));
  assert(!ok(1,"0")&&!ok(2,"4","3","2")&&!ok(3,"6")&&!ok(5,"1")&&!ok(6,"-1")&&!ok(7,"5"));
  assert(!ok(8,"-2")&&!ok(9,"-0.5")&&!ok(11,"3","2","1")&&!ok(12,"1","-2")&&!ok(13,"2","0","-1"));
  assert(!ok(14,"-1","1","-1")&&!ok(15,"2")&&!ok(16,"-1","1","-1")&&!ok(17,"0")&&!ok(18,"0"));
  assert(!ok(20,"1","1")&&!ok(21,"1")&&!ok(22,"4","0","0")&&!ok(23,"1","0","2"));
  assert(!ok(25,"-3/2")&&!ok(26,"4")&&!ok(27,"-4","-1")&&!ok(28,"7")&&!ok(29,"3")&&!ok(30,"1","2","3"));
});

test("9231 FP1 6.4 · every shaded patch has the correct normal and collinear points never produce a plane",()=>{
  const near=(a:number,b=0)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(fp1PlaneEquationsLabs) as FP1PlaneEquationsModel[]){
    const lab=fp1PlaneEquationsLabs[key];
    for(let k=-3;k<=3;k++)for(let h=lab.fields[2][1];h<=lab.fields[2][2];h++){
      const trial=planeTrial(key,[0,k,h,2]),{a,b,c,n,d,unique,scene,p,value}=trial;
      katex.renderToString(trial.formula,{strict:"error",throwOnError:true});
      for(let i=0;i<=12;i++)assert.equal(lab.result([i,k,h,2]),trial.report);
      assert.equal(unique,key!=="fp1PlaneCorners"||!!k||!!h);
      assert.equal(scene.faces?.length??0,unique?1:0);
      for(const face of scene.faces??[])for(const q of face)near(dot(n,q),d);
      if(key==="fp1PlaneConstant"){
        near(d,(2+2*k)*(h?-1:1));
        const other=planeTrial(key,[9,k,1-h,2]);
        near(d,-other.d);near(length3(from(a,other.a)));
      }else if(key==="fp1PlanePoint"){
        assert.equal(value===d,k===1+2*h);
        for(const [name,q] of scene.points)if(name==="H")near(dot(n,q),d);
      }else{
        near(dot(n,b),d);near(dot(n,c),d);near(dot(n,a),d);near(value,d);
        if(key==="fp1PlaneSpan")assert.deepEqual(p,[1+k,-1+k+h,2+h]);
        if(key==="fp1PlaneFree")assert.deepEqual(p,[k,h,4-2*k+h]);
        if(key==="fp1PlaneCorners"){
          near(n[0],k);near(n[1],-k);near(n[2],h);
          assert.equal(scene.points.some(([name])=>name==="N"),unique);
        }
      }
    }
  }
});
