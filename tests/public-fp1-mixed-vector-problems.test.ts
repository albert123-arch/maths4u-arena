import assert from "node:assert/strict";
import test from "node:test";
import {fp1MixedVectorsDeck as deck} from "../src/lib/public-fp1-mixed-vector-problems-deck";
import {mixedTrial,fp1MixedVectorsLabs,type FP1MixedVectorsModel} from "../src/lib/public-fp1-mixed-vector-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {dot,from,length3,type V} from "../src/lib/public-p3-space";

test("9231 FP1 6.10 · check membership, choose an appropriate distance and handle a zero coefficient",()=>{
  checkAdvancedHour(deck,"fp1","fp1_vectors_parameters",21,[
    [4,0,-4],8,1,"5/2,1,3/2","5/4",[1,-1,1],"1/2,3/2,3/2",-1,"No point","2/3",
    0,"Parallel and disjoint","-1,1/2,3","4/9","Every negative p",
    [1,-2],[-1,-1,1],[-2,-1],[-1,-1,3],3,0,[-2,2,0],"1/2","9/2",[0,0,0],
    "The lines are skew",-1,[2,1,2],"r = 2k + λ(i + j − k)",1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"10/4","1","6/4")&&ok(5,"10/8")&&ok(7,"2/4","6/4","6/4")&&ok(10,"4/6")&&ok(13,"-1","2/4","3"));
  assert(ok(14,"8/18")&&ok(23,"2/4")&&ok(24,"18/4"));
  assert(!ok(1,"1","0","-1")&&!ok(2,"32")&&!ok(3,"4")&&!ok(4,"2","1","2")&&!ok(5,"3/4"));
  assert(!ok(6,"-1","1","-1")&&!ok(7,"1","1","2")&&!ok(8,"1")&&!ok(10,"4/9")&&!ok(11,"1"));
  assert(!ok(13,"1","-1/2","3")&&!ok(14,"4/3")&&!ok(16,"-2","1")&&!ok(17,"1","1","-1"));
  assert(!ok(18,"0","0")&&!ok(19,"0","0","2")&&!ok(20,"9")&&!ok(21,"1")&&!ok(22,"2","-2","0"));
  assert(!ok(23,"9/2")&&!ok(24,"1/2")&&!ok(25,"0","0","2")&&!ok(27,"1")&&!ok(28,"5/2","1","3/2")&&!ok(30,"0"));
});

test("9231 FP1 6.10 · independently check each diagram including all exceptional cases",()=>{
  const near=(x:number,y=0)=>assert(Math.abs(x-y)<1e-8);
  for(const key of Object.keys(fp1MixedVectorsLabs) as FP1MixedVectorsModel[]){
    const lab=fp1MixedVectorsLabs[key];
    for(let k=-3;k<=3;k++)for(let h=lab.fields[2][1];h<=lab.fields[2][2];h++){
      const {scene,report,formula}=mixedTrial(key,[0,k,h,2]);
      const pts:Record<string,V>=Object.fromEntries(scene.points);
      katex.renderToString(formula,{strict:"error",throwOnError:true});
      for(let j=0;j<=12;j++)assert.equal(lab.result([j,k,h,2]),report);
      if(key==="fp1SurveyPanel"){
        const q=pts.H??pts.P;
        near(q[0]-q[2],1);near(length3(from(q,pts.P))**2,(k-2)**2/2);
        assert(report.includes(h?"5.6569":"2.8284"));
      }else if(key==="fp1ThreeSheets"){
        if(!h){
          const [x,y,z]=pts.P;near(x+y,2);near(y+z,3);near(x+z,k);
        }else assert.equal(report,k===-1?"All three share the entire line.":"No common point.");
      }else if(key==="fp1InspectionBeam"){
        if(k){
          near(dot(pts.P,[1,2,2]),6);near(pts.P[0],-2*h/k);near(pts.P[1],h/k);
        }else assert(report.includes(h?"Parallel and disjoint":"Line contained"));
      }else if(key==="fp1BridgeStrut"){
        const d=from(pts.P,pts.Q);
        near(pts.P[0],k);near(pts.Q[1],2+h);
        const right=dot(d,[1,0,1])===0&&dot(d,[0,1,1])===0;
        assert.equal(right,k===1&&h===-2);
        assert.equal(report.includes("PQ · u = 0, PQ · v = 0."),right);
        assert(length3(d)+1e-9>=Math.sqrt(3));
      }else{
        const p=pts.P,q=pts.Q??p;
        near(p[0],p[1]);near(p[2]);near(q[1]-q[0],h);near(q[2],2+k*(q[0]-1));
        near(length3(from(p,q))**2,(k?0:4)+h/2);
        assert(report.includes(!k?"parallel":h?"skew":"intersecting"));
      }
    }
  }
});
