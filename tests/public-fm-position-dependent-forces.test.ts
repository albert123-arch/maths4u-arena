import assert from "node:assert/strict";
import test from "node:test";
import {fmPositionForcesDeck as deck} from "../src/lib/public-fm-position-dependent-forces-deck";
import {positionTrial,fmPositionForcesLabs,type FMPositionForcesModel} from "../src/lib/public-fm-position-dependent-forces-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 5.3 · Position-dependent Forces",()=>{
  checkAdvancedHour(deck,"fm","fm_variable_position",21,[
    "Change of kinetic energy",15,19,"2,24",2,"~16/x~",-4,8,1,12,
    4,4,2,0,"1/2",-9,2,"20,-8",-6,-8,
    "3,-12,9",1,"An interval of negative squared speed blocks the route","2,13",3,16,0,-2,"4/3",-2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"2","24")&&ok(15,"0.5")&&ok(18,"20","-8")&&ok(21,"3","-12","9"));
  assert(!ok(7,"4")&&!ok(18,"20","8")&&!ok(19,"6")&&!ok(21,"9","-12","3")&&!ok(22,"3")&&!ok(30,"2"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 5.3 · test signed work, forbidden intervals and the return velocity",()=>{
  for(const key of Object.keys(fmPositionForcesLabs) as FMPositionForcesModel[]){
    const lab=fmPositionForcesLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=positionTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const p=d.p,x=p.x,h=1e-5;
      close(d.W(d.start),0);close(d.u**2+p.work,p.energy);
      assert(Math.abs((d.W(x+h)-d.W(x-h))/(2*h)-d.F(x))<1e-6);
      if(d.turn!==null){
        close(d.u**2+d.W(d.turn),0);
        assert(d.F(d.turn)<0);
      }
      if(p.possible){
        assert(p.velocity!==null);
        close(p.velocity**2,p.energy);
        assert(d.reverse?p.velocity<=0:p.velocity>=0);
      }else assert.equal(p.velocity,null);
      if(d.kind==="barrier"&&!i&&step===16)assert(!p.possible&&p.energy>0);
    }
  }

});
