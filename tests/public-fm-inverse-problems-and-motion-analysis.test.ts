import assert from "node:assert/strict";
import test from "node:test";
import {fmInverseMotionDeck as deck} from "../src/lib/public-fm-inverse-problems-and-motion-analysis-deck";
import {inverseTrial,fmInverseMotionLabs,type FMInverseMotionModel} from "../src/lib/public-fm-inverse-problems-and-motion-analysis-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 5.7 · Inverse Problems and Motion Analysis",()=>{
  checkAdvancedHour(deck,"fm","fm_variable_inverse",21,[
    0,"6,6","6,3","13/4","Total impulse from 0 to 2 s",4,1,2,5,"7 m/s",
    "1,3",5,"2,9",16,"34/3",-1,2,0,12,"~C>8~",1,"1/2,12",3,11,
    "~6-x=6/(1+t)>0~","12,1","9",2,"5,2","12,3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"3.25")&&ok(15,"68/6")&&ok(22,"0.5","12")&&ok(30,"12","3"));
  assert(!ok(3,"3","6")&&!ok(11,"3","1")&&!ok(12,"-5")&&!ok(15,"20/3")&&!ok(16,"1")&&!ok(29,"2","5"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 5.7 · verify inverse fits, turns and upper bounds",()=>{
  for(const key of Object.keys(fmInverseMotionLabs) as FMInverseMotionModel[]){
    const lab=fmInverseMotionLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=inverseTrial(key,settings);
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
      const p=d.read(d.T);
      close(d.at(0).v,d.u);close(d.at(0).x,0);
      if(d.fit){
        const B=3*((p.x-2*d.u)-(p.v-d.u));
        close(B,d.B);close(p.v-d.u+B,d.A);
      }else if(d.gate){
        close(p.x,d.X);close(p.v,d.w);
        close(d.mass*(d.u-p.v)/p.x,d.mass*d.rate);
      }else if(d.peak){
        close(p.v,0);assert(d.read(d.T-.01).v>0&&d.read(d.T+.01).v<0);
        const q=d.read((d.u-1)/2);close(q.a,0);
        const top=Math.max(q.v,Math.abs(d.at(16).v));
        for(let s=0;s<100;s++)assert(Math.abs(d.read(s*d.duration/100).v)<=top+1e-9);
        assert(d.report.includes("Maximum speed = "+top+" m/s"));
      }else if(d.impulse){
        close(p.v,d.u-d.A/2);
        if(d.turn){close(d.read(d.turn).v,0);assert(d.read(d.turn+.01).v<0)}
        else {assert(d.A<=d.u&&d.at(16).v>0)}
      }else {
        close(d.u/p.x-1/d.T,d.rate);
        for(let n=0;n<=16;n++){
          const a=d.at(n);close(d.X-a.x,d.X/(1+d.rate*a.t));assert(a.x<d.X);
        }
      }
    }
  }

});
