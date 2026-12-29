import assert from "node:assert/strict";
import test from "node:test";
import {fp1IntersectionsDeck as deck} from "../src/lib/public-fp1-line-plane-intersections-deck";
import {intersectionTrial,fp1IntersectionsLabs,type FP1IntersectionsModel} from "../src/lib/public-fp1-line-plane-intersections-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {dot,walk,length3} from "../src/lib/public-p3-space";

test("9231 FP1 6.5 · a meeting point, a whole line and two coincident planes",()=>{
  checkAdvancedHour(deck,"fp1","fp1_vectors_intersections",21,[
    2,[3,-2,3],-2,"1/2",0,"The whole line is in the plane",0,[-1,-2,1],2,[4,0],
    "Parallel and distinct",-4,-3,"Every point of either plane",0,
    [1,-1,1],[1,2,2],"x = 1 + s, y = 2 − s, z = 2 + s",[2,6,-1],-3,
    0,"Coincident","-1/2",[1,-1,0],[2,1,1],[-1,-1],[4,0,-2],
    "The plane contains the line",[3,5,-2],[-1,2,1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"2/4")&&ok(23,"-3/6"));
  assert(!ok(1,"4")&&!ok(2,"2","-2","2")&&!ok(3,"2")&&!ok(4,"1")&&!ok(5,"1")&&!ok(7,"1"));
  assert(!ok(8,"1","0","1")&&!ok(9,"-2")&&!ok(10,"0","4")&&!ok(12,"4")&&!ok(13,"3")&&!ok(15,"5"));
  assert(!ok(16,"-1","1","-1")&&!ok(17,"1","2","4")&&!ok(19,"2","4","-1")&&!ok(20,"3"));
  assert(!ok(21,"1")&&!ok(23,"1/2")&&!ok(24,"1","-1","0.5")&&!ok(25,"1","2","1")&&!ok(26,"1","1"));
  assert(!ok(27,"4","0","2")&&!ok(29,"3","5","2")&&!ok(30,"5","1","0"));
});

test("9231 FP1 6.5 · substitution and verification of a line of intersection for all steps",()=>{
  const near=(a:number,b=0)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(fp1IntersectionsLabs) as FP1IntersectionsModel[]){
    for(let k=-3;k<=3;k++)for(const i of [0,1]){
      const t=intersectionTrial(key,[0,k,i,2]),{n,d,m,e,u,p,scene,root,kind}=t;
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      for(let j=0;j<=12;j++)assert.equal(fp1IntersectionsLabs[key].result([j,k,i,2]),t.report);
      for(const [j,face] of scene.faces!.entries())for(const q of face)near(dot(j?m:n,q),j?e:d);
      if(key==="fp1PlanePierce"){
        assert.equal(root,i?-2:2);assert.equal(t.atPlane,root===k);
        near(dot(n,walk(t.a,u,root)),d);
      }else if(key==="fp1PlaneContain"){
        assert.equal(kind,i?"one point":k?"parallel and disjoint":"contained");
        if(i){near(root!,-k);near(p[2],1)}
        else near(dot(n,walk(t.a,u,7)),d+k);
      }else if(kind==="one line"){
        assert(length3(u)>0);
        for(const z of [-11,0,.5,7]){
          const q=walk(p,u,z);
          near(dot(n,q),d);near(dot(m,q),e);
        }
        if(key==="fp1PlanePencil"){assert(k!==0);near(p[2],i/k)}
      }else{
        assert.equal(kind,(key==="fp1CompareSheets"?k:i)?"parallel and distinct":"coincident");
        near(length3(u));assert.equal(scene.faces?.length,kind==="coincident"?1:2);
        if(key==="fp1PlanePencil")assert.equal(k,0);
      }
    }
  }
});
