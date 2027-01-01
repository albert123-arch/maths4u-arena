import assert from "node:assert/strict";
import test from "node:test";
import {fmElasticSystemsDeck as deck} from "../src/lib/public-fm-multiple-elastic-elements-and-geometry-deck";
import {systemTrial,fmElasticSystemsLabs,type FMElasticSystemsModel} from "../src/lib/public-fm-multiple-elastic-elements-and-geometry-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 4.3 · Multiple elastic elements and geometry",()=>{
  checkAdvancedHour(deck,"fm","fm_hooke_systems",21,[
    "The two pull magnitudes","3/5,3/10",12,"6,12",30,"Only the right string",10,-10,"10/3",30,
    "The upper tension is greater","20,10",-10,"7/2","9/2,0","4,40",5,0,12,60,
    "-12,9",20,80,"-6,17","6,8","64/9","30,40","9/10,40/3",2,4
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"0.6","0.3")&&ok(14,"3.5")&&ok(15,"4.5","0")&&ok(28,"0.9","40/3"));
  assert(!ok(4,"9","9")&&!ok(8,"10")&&!ok(13,"10")&&!ok(16,"4","20")&&!ok(21,"12","9")&&!ok(24,"6","17"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 4.3 · check link forces and the active branch at every geometry",()=>{
  for(const key of Object.keys(fmElasticSystemsLabs) as FMElasticSystemsModel[]){
    const lab=fmElasticSystemsLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=systemTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(const p of [d.a,d.b]){
        close(Math.hypot(p.Fx,p.Fy),Math.abs(p.force));
        close(p.Fx*p.y-p.Fy*p.x,0);
        if(!p.spring&&p.L<=p.l)close(p.force,0);
        else close(p.force,p.k*(p.L-p.l));
      }
      if(d.pair){
        close(d.load,d.deformation*d.K);
        if(d.parallel){
          close(d.a.L,d.b.L);close(d.load,d.a.force+d.b.force);
        }else{
          close(d.a.force,d.load);close(d.b.force,d.load);
          close(d.a.L+d.b.L,2+d.deformation);
        }
      }else{
        close(d.a.Fx+d.b.Fx,d.rx);close(d.a.Fy+d.b.Fy,d.ry+d.weight);
        if(d.rail||d.top)close(d.a.L+d.b.L,6);
        if(d.middle){close(d.rx,0);close(d.ry,d.a.force*step/d.a.L);}
        if(!d.top&&!d.middle&&!d.rail&&step===8&&!i&&!j){close(d.rx,0);close(d.ry,25);}
      }
    }
  }

});
