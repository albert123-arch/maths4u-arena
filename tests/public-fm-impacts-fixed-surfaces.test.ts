import assert from "node:assert/strict";
import test from "node:test";
import {fmFixedSurfaceDeck as deck} from "../src/lib/public-fm-impacts-fixed-surfaces-deck";
import {surfaceTrial,fmFixedSurfaceLabs,type FMFixedSurfaceModel} from "../src/lib/public-fm-impacts-fixed-surfaces-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {contactScene,radius} from "../src/lib/public-fm-contact";

test("9231 FM 6.3 · Direct and Oblique Impacts with Fixed Surfaces",()=>{
  checkAdvancedHour(deck,"fm","fm_momentum_surfaces",21,[
    -11,"15/2","Its velocity is zero","3/5","The wall supplies an external normal impulse","-5,6",10,"~(6,4)~","-2,-8",7,
    5,7,"2/3","3/5","It becomes smaller",7,"3/4","3/4","0,21","12,24",
    32,"7/25","3/5",24,"1/4","8 m/s",10,13,"2/7","12,12"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"30/4")&&ok(14,"6/10")&&ok(22,"28/100"));
  assert(!ok(1,"11")&&!ok(6,"5","6")&&!ok(8,"~(3,4)~"));
  assert(!ok(9,"6","8")&&!ok(19,"21","0")&&!ok(29,"7/2"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 6.3 · check tangent preservation and wall impulse in plan and 3D",()=>{
  for(const key of Object.keys(fmFixedSurfaceLabs) as FMFixedSurfaceModel[]){
    const lab=fmFixedSurfaceLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=surfaceTrial(key,settings),{A,B,e}=d;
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
