import assert from "node:assert/strict";
import test from "node:test";
import {fmTrajectoryDeck as deck} from "../src/lib/public-fm-cartesian-equation-of-a-trajectory-deck";
import {cartesianTrial,fmTrajectoryLabs,type FMTrajectoryModel} from "../src/lib/public-fm-cartesian-equation-of-a-trajectory-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 1.3 · Cartesian equation of a trajectory",()=>{
  checkAdvancedHour(deck,"fm","fm_projectiles_trajectories",21,[
    "~t=x/10~","1/20","16/5",9,"The horizontal speed is zero","3/4","1/45","1/4",35,"1/50",
    10,"65/4,5/4","-1/2,-1/20",5,10,"10,5",325,"1/2,1/80","9/4","The quadratic coefficient is positive",
    20,31,"15,45/4","3/4","1/50",1,20,"3/4,-1/80","10,-15",10
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"0.05")&&ok(12,"16.25","1.25")&&ok(18,"0.5","0.0125")&&ok(28,"0.75","-0.0125"));
  assert(!ok(2,"-1/20")&&!ok(13,"-0.5","0.05")&&!ok(15,"-20")&&!ok(23,"11.25","15")&&!ok(29,"10","15"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 1.3 · compare the eliminated trajectory with flight data and reflect level-ground positions",()=>{
  for(const key of Object.keys(fmTrajectoryLabs) as FMTrajectoryModel[]){
    const lab=fmTrajectoryLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=cartesianTrial(key,settings);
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
      close(d.ux,Math.sqrt(5/d.C));close(d.uy,d.A*d.ux);
      for(let n=0;n<=64;n++){
        const p=d.at(n/4);
        close(d.Y(p.x),p.y);close(d.line(p.x)-d.drop(p.x),p.y);close(d.drop(p.x),5*p.t*p.t);
        if(d.height===0){
          close(d.Y(d.end.x-p.x),p.y);
          close(d.high,d.C*d.end.x**2/4);
        }
      }
    }
  }

});
