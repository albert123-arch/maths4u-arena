import assert from "node:assert/strict";
import test from "node:test";
import {fmMotionStagesDeck as deck} from "../src/lib/public-fm-multistage-motion-and-exam-modelling-deck";
import {switchTrial,fmMotionStagesLabs,type FMMotionStagesModel} from "../src/lib/public-fm-multistage-motion-and-exam-modelling-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 5.8 · Multistage Motion and Exam Modelling",()=>{
  checkAdvancedHour(deck,"fm","fm_variable_multistage",21,[
    1,"5/2,9/2","1/2,37/8",7,"Position and velocity","20,10","40/3",20,"4,145/3",4,
    "8/3","104/9","5/3,76/9","184/9","~17~ m","4,4","-6,-18","1/3",2,"It grows without bound",
    "8/3,4","16/3",-8,"8,12","52/3",6,"Set velocity to zero and keep position fixed","13/2","55/3","4/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"2.5","4.5")&&ok(3,"0.5","4.625")&&ok(21,"16/6","4")&&ok(30,"8/6"));
  assert(!ok(1,"3")&&!ok(2,"4.5","2.5")&&!ok(9,"2","145/3")&&!ok(14,"12")&&!ok(17,"-18","-6")&&!ok(23,"8")&&!ok(26,"3"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 5.8 · check first events, force jumps and transferred states",()=>{
  for(const key of Object.keys(fmMotionStagesLabs) as FMMotionStagesModel[]){
    const lab=fmMotionStagesLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=switchTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      assert(d.duration>0&&d.mass>0);
      for(let h=0;h<=64;h++){
        const p=d.at(h/4);
        close(p.F,d.mass*p.a);
        assert(Number.isFinite(p.x+p.v+p.a));
        if(h===0||h===64||h===4*(d.event??-1))continue;
        const delta=1e-5;
        const left=d.read(p.t-delta),right=d.read(p.t+delta);
        assert(Math.abs((right.x-left.x)/(2*delta)-p.v)<1e-5);
        assert(Math.abs((right.v-left.v)/(2*delta)-p.a)<1e-5);
      }
      const p=d.at(d.event!),last=d.at(16),left=d.first(d.T);
      close(d.at(0).v,d.u);close(d.at(0).x,0);
      close(p.t,d.T);close(p.x,left.x);close(p.v,left.v);
      close(d.forceBefore,2*left.a);close(d.W,p.v);close(d.X,p.x);
      if(d.trigger){
        close(d.T,Math.min(d.timer,1));close(d.W-d.u,6*d.T-1.5*d.T*d.T);
        close(last.x,d.X+d.W*d.T);close(last.F,0);
      }
      if(d.flight){
        close(d.W,d.u+d.drive-10);close(p.F,-20);
        const top=d.read(d.T+d.W/10);close(top.v,0);close(top.x,d.X+d.W*d.W/20);
      }
      if(d.motor){
        close(d.W,6);close(12*d.T,36-d.u*d.u);
        close(d.X,(216-d.u**3)/18);
        close(last.x-d.X,2*(d.W-last.v)/d.k);assert(last.v>0);
      }
      if(d.fluid){
        close(d.W,d.u/2);close(d.X,d.u-d.W);close(p.F,-d.k*d.W*d.W);
        close(1/last.v-1/d.W,d.k*d.T/2);
      }
      if(d.brake){
        close(last.v,0);close(2*d.W,d.k*(last.t-d.T));
        close(d.k*(last.x-d.X),d.W**2);
      }
    }
  }

});
