import assert from "node:assert/strict";
import test from "node:test";
import {fmConicalDeck as deck} from "../src/lib/public-fm-conical-pendulums-and-smooth-surfaces-deck";
import {pendulumTrial,fmConicalLabs,type FMConicalModel} from "../src/lib/public-fm-conical-pendulums-and-smooth-surfaces-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 3.3 · Conical pendulums and smooth surfaces",()=>{
  checkAdvancedHour(deck,"fm","fm_circular_conical",21,[
    "The horizontal projection of the string",3,"4/3",16,"No non-zero circular orbit","20,15",50,"5/2",60,1,
    5,"5/2",13,"The required drop exceeds the length","4,5/2","Towards the centre of the sphere",3,50,"160/3","5/2",
    "4/3","20,15",25,"40/9","1/2","24/5",16,"3,10/3",25,2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"8/6")&&ok(12,"2.5")&&ok(15,"4","2.5")&&ok(26,"4.8"));
  assert(!ok(2,"5")&&!ok(6,"15","20")&&!ok(13,"12")&&!ok(18,"30"));
  assert(!ok(21,"3/4")&&!ok(24,"40")&&!ok(28,"10/3","3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 3.3 · verify axial sections and resolve forces along an animated horizontal orbit",()=>{
  for(const key of Object.keys(fmConicalLabs) as FMConicalModel[]){
    const lab=fmConicalLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=pendulumTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(d.L**2,d.r**2+d.d**2);close(d.up,d.m*10);
      close(d.magnitude**2,d.inward**2+d.up**2);
      close(d.inward,d.m*d.speed**2/d.r);
      if(d.cone){
        close(-d.r*d.inward+d.d*d.up,0);
        close(d.speed**2,10*d.d);
      }else{
        close(d.r*d.up-d.d*d.inward,0);
        close(d.u*d.d,10);close(d.magnitude,d.m*d.u*d.L);
        if(d.bowl)close(d.L,5);
      }
      for(let frame=0;frame<=16;frame+=.125){
        const p=d.at(frame);
        close(Math.hypot(p.x,p.y),d.r);
        close(Math.hypot(p.x,p.y,d.d),d.L);
        close(p.ax*d.m,-p.x*d.inward/d.r);close(p.ay*d.m,-p.y*d.inward/d.r);
        close(p.angle,frame*Math.PI/8);
      }
    }
  }

});
