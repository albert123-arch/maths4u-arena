import assert from "node:assert/strict";
import test from "node:test";
import {fmLaunchDataDeck as deck} from "../src/lib/public-fm-projectile-motion-and-components-deck";
import {launchTrial,fmLaunchDataLabs,type FMLaunchDataModel} from "../src/lib/public-fm-projectile-motion-and-components-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 1.1 · Projectile motion and components",()=>{
  checkAdvancedHour(deck,"fm","fm_projectiles_components",21,[
    "Weight alone","0,-10",2,"Assuming there is no horizontal force","45/4","8,6",8,16,"12,16","3/4",
    "45/4,5/4","-15/4","12,5",15,3,-4,"12,11","-31/2","59/4","The ball has already met the floor",
    15,"9,0","11/5","25,15","10,-10",-8,"0,-15","20,15","25/4","12,-9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"11.25")&&ok(11,"11.25","1.25")&&ok(12,"-3.75")&&ok(23,"2.2"));
  assert(!ok(2,"0","0")&&!ok(8,"12")&&!ok(11,"1.25","11.25")&&!ok(16,"4")&&!ok(22,"0","0")&&!ok(26,"8"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 1.1 · resolve launch velocity, change vertical origin and respect the flight interval",()=>{
  for(const key of Object.keys(fmLaunchDataLabs) as FMLaunchDataModel[]){
    const lab=fmLaunchDataLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=launchTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      for(let n=0;n<=128;n++){
        const p=d.at(n/8);
        assert(p.y>=-1e-8&&p.y<=d.high+1e-8);
        close(p.vx,d.ux);close(p.vy,d.uy-d.g*p.t);
        close(p.x,p.t*d.ux);close(p.dy,p.t*(p.vy+d.uy)/2);
        close(p.speed**2+2*d.g*p.y,d.start.speed**2+2*d.g*d.height);
        close(d.atX(p.x).y,p.y);
      }
      close(d.end.y,0);close(d.end.vy,-d.impact);close(d.peak.y,d.high);
      close(d.timesAt(d.high).length,1);close(d.timesAt(d.high)[0],d.apex);
      close(d.timesAt(0).at(-1)!,d.duration);
      assert(d.timesAt(-1).length===0&&d.timesAt(d.high+1).length===0);
      if(d.kind==="speed"){
        close(d.at(4).speed,d.at(12).speed);
        close(d.at(4).vy,-d.at(12).vy);
      }
      if(d.kind==="down")assert(d.peak.t===0&&d.start.vy<0);
    }
  }

});
