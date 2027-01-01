import assert from "node:assert/strict";
import test from "node:test";
import {fmFlightTargetsDeck as deck} from "../src/lib/public-fm-targets-obstacles-and-inclined-planes-deck";
import {targetTrial,fmFlightTargetsLabs,type FMFlightTargetsModel} from "../src/lib/public-fm-targets-obstacles-and-inclined-planes-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 1.6 · Targets, obstacles and inclined planes",()=>{
  checkAdvancedHour(deck,"fm","fm_projectiles_constraints",21,[
    "It touches the edge",1,"6/5",12,6,"The heights at both edges","4/5,-4/5","4/5","1/5",30,
    18,-1,"13/5","There is a lower bound but no least allowed speed",360,"5/2","20,10","35/2",1125,0,
    "1,3","2",3,2,15,"3/2",0,"9/5","800/3","35,35/4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"1.2")&&ok(7,"0.8","-0.8")&&ok(13,"2.6")&&ok(30,"35","8.75"));
  assert(!ok(7,"-0.8","0.8")&&!ok(10,"10")&&!ok(12,"1")&&!ok(16,"0")&&!ok(21,"3","1")&&!ok(29,"266.67"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 1.6 · stop at a first physical contact and distinguish zero from positive gaps",()=>{
  for(const key of Object.keys(fmFlightTargetsLabs) as FMFlightTargetsModel[]){
    const lab=fmFlightTargetsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=targetTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      assert(d.finish>0&&d.finish<=d.d.duration+1e-9);
      for(let n=1;n<256;n++){
        const p=d.at(n/16);assert(p.y>0);
        if(d.incline||p.x>=d.left&&p.x<=d.right)assert(d.gap(p.x)>0);
        close(p.speed**2+20*p.y,d.d.start.speed**2+20*d.d.height);
      }
      if(d.incline){
        close(d.end.y,d.m*d.end.x);
        close(d.finish,(d.d.uy-d.m*d.d.ux)/5);
      }else if(d.hit){
        assert(d.end.x>=d.left-1e-9&&d.end.x<=d.right+1e-9);
        assert(d.end.y<=d.W+1e-8);
        if(d.roof)close(d.end.x,15+Math.sqrt(65));
      }else{
        close(d.end.y,0);assert(d.minGap>0&&d.end.x>d.right);
      }
      if(key==="fmFlightTargetsSpeed")close(d.minGap,26-5760/(i?400:320)-d.W);
      if(key==="fmFlightTargetsAngles")close(d.minGap,(i?15:10)-d.W);
    }
  }

});
