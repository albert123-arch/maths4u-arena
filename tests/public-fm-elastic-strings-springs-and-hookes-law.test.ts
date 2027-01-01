import assert from "node:assert/strict";
import test from "node:test";
import {fmHookeModelsDeck as deck} from "../src/lib/public-fm-elastic-strings-springs-and-hookes-law-deck";
import {hookeTrial,fmHookeModelsLabs,type FMHookeModelsModel} from "../src/lib/public-fm-elastic-strings-springs-and-hookes-law-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 4.1 · Elastic strings, springs and Hooke’s law",()=>{
  checkAdvancedHour(deck,"fm","fm_hooke_models",21,[
    "It hangs slack with no tension",200,"1/2","-9/16",50,"Stiffness in N/m",4,64,"3/8,11/8",1,
    "To the right",4,-16,-32,"15/16,17/16","Modulus of elasticity","20,10",20,"20,20","5/3",
    "Natural length of a string",48,2,"24,48",48,2,"2,36","4,0","4/5","3/2,42"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"0.5")&&ok(4,"-0.5625")&&ok(9,"0.375","1.375")&&ok(30,"1.5","42"));
  assert(!ok(4,"0.5625")&&!ok(9,"1.375","0.375")&&!ok(14,"32")&&!ok(24,"48","24")&&!ok(28,"4","4"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 4.1 · compare slack and compressed branches and recover the slope",()=>{
  for(const key of Object.keys(fmHookeModelsLabs) as FMHookeModelsModel[]){
    const lab=fmHookeModelsLabs[key];
    for(const i of [0,1])for(const j of [0,1])for(let step=0;step<=16;step++){
      const settings=[step,i,j,2],d=hookeTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(d.x,d.L-d.l);close(d.k*d.l,d.modulus);
      const low=d.read(4),high=d.read(16);
      close(low.force,0);close(low.L,d.l);
      close((high.force-low.force)/(high.L-low.L),d.k);
      if(!d.spring&&step<4){
        assert.equal(d.state,"Slack");close(d.force,0);
      }else{
        close(d.force,d.modulus*(d.L/d.l-1));
        if(step<4)assert(d.force<0&&d.state==="Thrust");
      }
      if(step>4)assert(d.force>0&&d.state==="Tension");
    }
  }

});
