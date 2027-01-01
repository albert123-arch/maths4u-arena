import assert from "node:assert/strict";
import test from "node:test";
import {fmSlackDeck as deck} from "../src/lib/public-fm-complete-circles-turning-points-and-slackness-deck";
import {loopTrial,fmSlackLabs,type FMSlackModel} from "../src/lib/public-fm-complete-circles-turning-points-and-slackness-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 3.7 · Complete circles, turning points and slackness",()=>{
  checkAdvancedHour(deck,"fm","fm_circular_events",21,[
    "The value 0.5","1/2",5,2,"3/5","Tension reaches zero with positive speed",120,4,"18/5",3,
    "Non-negative tension around the circle",10,20,10,6,"A smooth wire through a bead",120,-5,10,"7/2",
    "Approaches the top without passing it in finite time","-2/3","2/5",1,9,30,"72/25","5/2",76,2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"0.5")&&ok(9,"3.6")&&ok(20,"3.5")&&ok(22,"-4/6"));
  assert(!ok(3,"0")&&!ok(8,"16")&&!ok(13,"0")&&!ok(15,"5")&&!ok(18,"5"));
  assert(!ok(27,"25/72")&&!ok(28,"-2.5")&&!ok(30,"4"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 3.7 · stop at the first physical event and distinguish isolated force zeros",()=>{
  for(const key of Object.keys(fmSlackLabs) as FMSlackModel[]){
    const lab=fmSlackLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=loopTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const {k,end,oneWay}=d;
      for(let step=0;step<=256;step++){
        const p=d.at(step/16);
        close(p.v2/20,k-2+2*p.co);close(p.Q/10,k-2+3*p.co);
        if(oneWay)assert(p.Q>=-1e-8);
        if(step<256)assert(p.v>0);
        if(d.approach)close(Math.tan(p.angle/2),Math.sinh(Math.sqrt(5)*p.time));
      }
      if(d.slow){
        close(end.v,0);close(end.co,1-k/2);
      }else if(d.free){
        close(end.Q,0);assert(end.v>0);close(end.co,(2-k)/3);
        assert(d.point(end.angle+.001).Q<0);
      }else if(d.approach){
        assert(end.angle<Math.PI&&end.v>0);close(d.point(Math.PI).v,0);
      }else{
        close(end.angle,Math.PI);assert(end.v>0);
        close(end.Q/10,k-5);
        if(d.limiting)assert(d.point(Math.PI-.01).Q>0);
      }
    }
  }

});
