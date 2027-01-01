import assert from "node:assert/strict";
import test from "node:test";
import {fmSlackStagesDeck as deck} from "../src/lib/public-fm-slack-strings-and-multistage-motion-deck";
import {slackTrial,fmSlackStagesLabs,type FMSlackStagesModel} from "../src/lib/public-fm-slack-strings-and-multistage-motion-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 4.7 · Slack strings and multistage motion",()=>{
  checkAdvancedHour(deck,"fm","fm_hooke_stages",21,[
    "The velocity is continuous","3/2",15,25,"1,3",14,"28/5",12,"21/20,19/20",1,
    "11/4,3/4",16,6,"2/3",-8,"At 2 m below the fixed point","7/2",70,20,25,
    "0,1","25/4","2/5","5/4",16,"21/4","25/4","6/25","3,-16",4
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"1.05","0.95")&&ok(11,"2.75","0.75")&&ok(26,"5.25")&&ok(28,"0.24"));
  assert(!ok(5,"3","1")&&!ok(9,"0.95","1.05")&&!ok(11,"-2.75","0.75")&&!ok(15,"8")&&!ok(29,"3","16"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 4.7 · match velocity and force at slack boundaries and reject later roots",()=>{
  for(const key of Object.keys(fmSlackStagesLabs) as FMSlackStagesModel[]){
    const lab=fmSlackStagesLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=slackTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      close(d.U(d.initial),d.U(d.turn));assert(d.sign*d.at(16).acc<0);
      for(const [n] of d.knots.slice(1,-1)){
        const p=d.at(n);
        close(p.force,0);close(p.speed**2,d.speed2);
        assert(Math.abs(d.at(n-1e-6).speed-d.at(n+1e-6).speed)<1e-4);
      }
      for(let n=0;n<=128;n++){
        const p=d.at(n/8);close(p.speed**2/2+p.V,d.H);
        close(p.A,d.k*Math.max(0,Math.abs(p.y)-d.l));
        if(d.twin){assert(p.y>0&&p.y<6);close(p.B,d.other*Math.max(0,2-p.y));}
        if(n>0&&n<128)assert(p.speed>0);
        if(d.rise)assert(p.y>0);
        if(d.through&&p.y<0)assert(p.force>=0);
      }
    }
  }

});
