import assert from "node:assert/strict";
import test from "node:test";
import {fmAdvancedObliqueDeck as deck} from "../src/lib/public-fm-advanced-oblique-impacts-deck";
import {advancedTrial,fmAdvancedObliqueLabs,type FMAdvancedObliqueModel} from "../src/lib/public-fm-advanced-oblique-impacts-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {contactScene,radius} from "../src/lib/public-fm-contact";

test("9231 FM 6.5 · Advanced Oblique Impact Problems",()=>{
  checkAdvancedHour(deck,"fm","fm_momentum_oblique",21,[
    "~16-100e=0~","25/64","No, the turn is always acute","1/4",6,"9/25","1/2","8/25","~4/5~","3/2",
    "~(8e,-8e)~","1/2","1/2","Always greater than 90 degrees",180,-100,"1/4",68,2,"25/12",
    "2/5","~e>3/4~","5/3","It keeps its sign","1/3,2/3","2/3","-8,1","9/25","2/5","1/4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"50/128")&&ok(7,"0.5")&&ok(25,"2/6","4/6"));
  assert(!ok(5,"-6")&&!ok(8,"8/9")&&!ok(12,"-1/2")&&!ok(19,"4"));
  assert(!ok(22,"~e\\ge3/4~")&&!ok(25,"2/3","1/3")&&!ok(26,"1/3")&&!ok(30,"3/4"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 6.5 · test angle constraints, energy partition and threshold experiments",()=>{
  for(const key of Object.keys(fmAdvancedObliqueLabs) as FMAdvancedObliqueModel[]){
    const lab=fmAdvancedObliqueLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=advancedTrial(key,settings),{A,B,e}=d;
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
