import assert from "node:assert/strict";
import test from "node:test";
import {fmSphereImpactsDeck as deck} from "../src/lib/public-fm-oblique-sphere-impacts-deck";
import {spheresTrial,fmSphereImpactsLabs,type FMSphereImpactsModel} from "../src/lib/public-fm-oblique-sphere-impacts-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {contactScene,radius} from "../src/lib/public-fm-contact";

test("9231 FM 6.4 · Oblique Impacts of Two Smooth Spheres",()=>{
  checkAdvancedHour(deck,"fm","fm_momentum_spheres",21,[
    "The line joining the centres at contact",8,"-3,4","~-4,-1~",2,"-10,3","-7/4,-19/4","2,-4","1/2","0,6",
    "5,1","2,-7","-3/2,-9/2",90,"Both normal components exchange",13,"Negative tangent and positive normal","4/3",90,"-7/5,24/5",
    "Their centres separate through tangential motion","-7/5",24,5,1,"1/2","15,0",6,"0,-4",15
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"-14/8","-38/8")&&ok(9,"4/8")&&ok(26,"2/4"));
  assert(!ok(3,"4","-3")&&!ok(8,"-4","2")&&!ok(11,"2","1"));
  assert(!ok(15,"Both complete velocities exchange")&&!ok(18,"3/4")&&!ok(29,"-4","0"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 6.4 · verify two smooth spheres, contact axes and separate tangent velocities",()=>{
  for(const key of Object.keys(fmSphereImpactsLabs) as FMSphereImpactsModel[]){
    const lab=fmSphereImpactsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=spheresTrial(key,settings),{A,B,e}=d;
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert(d.approach>0&&e>=0&&e<=1);
      close(A.q.normal-(B?.q.normal??0),e*d.approach);
      close(A.p.mass*(A.q.normal-A.p.normal),d.impulse);
      if(B)close(B.p.mass*(B.p.normal-B.q.normal),d.impulse);
      close(d.loss,d.impulse*d.approach*(1-e)/2);
      for(const body of d.bodies){
        close(body.p.tangent,body.q.tangent);
        close(body.at(8)[0],0);
        close(Math.abs(body.at(8)[1]),radius);
      }
      for(const oblique of [false,true]){
        const scene=contactScene(d,oblique);
        for(let n=0;n<=16;n++){
          if(B)assert(Math.hypot(A.at(n)[0]-B.at(n)[0],A.at(n)[1]-B.at(n)[1])>=2*radius-1e-9);
          else assert(A.at(n)[1]>=radius-1e-9);
          for(const body of d.bodies){
            const [x,y]=scene.project(body.at(n)),r=radius*scene.scale;
            assert(x-r>=36&&x+r<=404&&y-r>=71&&y+r<=267);
          }
        }
      }
    }
  }
});
