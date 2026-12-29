import assert from "node:assert/strict";
import test from "node:test";
import {m1DirectCollisionsDeck as deck} from "../src/lib/public-m1-direct-collisions-deck";
import {directTrial,m1DirectCollisionsLabs,type M1DirectCollisionsModel} from "../src/lib/public-m1-direct-collisions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import type {ImpactState} from "../src/lib/public-m1-impact";

test("9709 M1 3.2 · direct impacts, rebounds, mass and relative motion",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_mom_direct",21,[
    6,"10/3",3,2,"The signed total momentum of the pair","10/3","0,4/3",[-6,6],-5,-2,8,1,-3,6,7,
    2,4,"1/3","2/5",600,[-2,4],"9/5,27/5",[4,7],[-2,2],"The total final momentum","3/2",4,"11/3",2,[2,4]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"20/6")&&ok(7,"0","8/6")&&ok(19,"0.4")&&ok(22,"1.8","5.4")&&ok(26,"1.5"));
  assert(!ok(1,"3")&&!ok(2,"4")&&!ok(3,"0.3")&&!ok(4,"6")&&!ok(6,"2/3"));
  assert(!ok(7,"0","0")&&!ok(8,"6","6")&&!ok(9,"5")&&!ok(10,"2")&&!ok(11,"12"));
  assert(!ok(12,"3")&&!ok(13,"3")&&!ok(14,"-6")&&!ok(15,"13")&&!ok(16,"3"));
  assert(!ok(17,"3")&&!ok(18,"3")&&!ok(19,"5/2")&&!ok(20,"0.6")&&!ok(21,"2","4"));
  assert(!ok(22,"-1.8","5.4")&&!ok(23,"7","4")&&!ok(24,"2","2")&&!ok(26,"-1.5"));
  assert(!ok(27,"2")&&!ok(28,"5/3")&&!ok(29,"10/3")&&!ok(30,"-2","4"));
});

function close(a:number,b:number){assert(Math.abs(a-b)<1e-8)}

function checkTrack(d:ImpactState){
  const {m,M,u,U,v,V,frame}=d;
  assert(m>0&&M>0&&u>U&&v<=V);
  close(m*(u-v),M*(V-U));
  close(d.before,d.after);close(d.before,frame.total);
  assert(m*v*v+M*V*V<=m*u*u+M*U*U+1e-8);
  assert(frame.xA>=54-1e-8&&frame.xB<=386+1e-8&&frame.xB-frame.xA>=44-1e-8);
  if(d.probe===8){close(frame.xA,198);close(frame.xB,242)}
  if(d.probe<8)assert(frame.xB-frame.xA>44);
  katex.renderToString(d.formula,{strict:"error",throwOnError:true});
}

test("9709 M1 3.2 · verify approach, separation, conserved momentum and geometry for every frame",()=>{
  for(const key of Object.keys(m1DirectCollisionsLabs) as M1DirectCollisionsModel[]){
    for(let n=0;n<=16;n++)for(const i of [0,1])for(const j of [0,1]){
      const values=[n,i,j,2],d=directTrial(key,values);
      checkTrack(d);
      assert.equal(m1DirectCollisionsLabs[key].result(values),d.report);
      assert(d.v<d.V);
      if(key==="m1HitRest")close(d.U,0);
      if(key==="m1Oncoming")assert(d.v<0&&d.U<0&&d.V>0);
      if(key==="m1CatchUp")close((d.after-d.M*d.U)/d.m,d.u);
      if(key==="m1MassFromImpact")close(d.m*(d.u-d.v)/(d.V-d.U),d.M);
      if(key==="m1SpeedRatio")close(d.V/-d.v,j?3:2);
    }
  }
});
