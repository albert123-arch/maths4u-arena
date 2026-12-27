import assert from "node:assert/strict";
import test from "node:test";
import {amMotionIntegralsDeck as deck} from "../src/lib/public-am-motion-integrals-deck";
import {amMotionIntegralsLabs,recoveryTrial,recoverMotion} from "../src/lib/public-am-motion-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";
import {motionText} from "../src/lib/public-am-motion-derivatives-tools";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);
test("0606 14.14b · constants, later readings and directed changes",()=>{
  checkAdditionalHour(deck,"kinematic-integration",21,[
    [21,18],19,7,"Its position changes by −12 m.|It ends 3 m left of the origin.",[5,8.75],
    [-1,27],[-9,3],[-3,0],"~10-\\int_1^3(6t-5)\\,\\mathrm dt~","-31/8",[-4,4],[4,3],[6,1],[-4,-2],[14,3.5],
    [5,4],[10,-2],20,[6,1],[9,9],"Raising v(0) by 2 m/s raises s(3) by 6 m.|Raising s(0) by 2 m leaves v(3) unchanged.",
    [-6,-1],"The two endpoint velocities are equal.",[-9,3],[-9,4],[8,21],[6,9],[-8,-3],[14,12],[1.5,8.75]
  ]);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(ok(5,"5","70/8")&&ok(10,"-3.875")&&ok(15,"14","7/2")&&ok(30,"3/2","35/4"));
  assert(!ok(10,"-31/0")&&!ok(20,"9")&&!ok(5,"5","8.7"));
  for(const [n,...a] of [[1,18,21],[2,12],[3,9],[5,5,5],[6,9,27],[7,-1,3],[8,-3,-3],[10,31/8],
    [11,4,4],[12,3,4],[13,9,1],[14,4,2],[15,6,1.5],[16,5,2],[17,10,3],[18,18],[19,2,9],[20,9,13],
    [22,6,11],[24,9,21],[25,9,4],[26,24,21],[27,9,19],[28,0,5],[29,14,16],[30,2,8]])assert(!ok(n,...a.map(String)));
});

test("Every initial condition survives recovery and each adjustment has the correct effect on both graphs",()=>{
  const known=recoverMotion(2,6,[1,3],[2,5]);
  close(known.u,-2);close(known.c,-3);
  for(const model of Object.keys(amMotionIntegralsLabs) as (keyof typeof amMotionIntegralsLabs)[]){
    for(let i=1;i<=amMotionIntegralsLabs[model].fields[1][2];i++){
      for(let k=0;k<=12;k++)for(let stage=0;stage<=1;stage++)for(let trial=0;trial<=2;trial++){
        const d=recoveryTrial(model,[k,i,stage,trial,2]),t=k/2,h=.0001;
        const {s,v,a}=d.trial;
        close(d.given.v(d.velocity[0]),d.velocity[1]);close(d.given.s(d.position[0]),d.position[1]);
        close((s(t+h)-s(t-h))/(2*h),v(t),1e-6);close((v(t+h)-v(t-h))/(2*h),a(t),1e-6);
        close(d.v-d.given.v(t),trial===1?2:0);close(d.s-d.given.s(t),trial===1?2*t:trial===2?2:0);
        const area=(t-d.base)*(d.rate(d.base)+4*d.rate((d.base+t)/2)+d.rate(t))/6;
        close(d.delta,area);close(d.reference+d.delta,stage?d.s:d.v);
        close(d.standard(t),stage?d.given.s(t):d.given.v(t));
        for(const x of [d.v,d.s,d.delta,d.reference,d.c,d.u]){
          const [n,r=1]=motionText(x).replace("−","-").split("/").map(Number);
          close(n/r,x);
        }
      }
    }
  }
});

test("All thirty starting clock readings and signed changes match the questions",()=>{
  const data=(n:number)=>{
    const q=deck.fullLesson[n-1];
    return recoveryTrial(q.model as keyof typeof amMotionIntegralsLabs,q.seed);
  };
  for(const [i,[v,s]] of [
    [10,18],[1,19],[15,7],[-4,-3],[11.5,8.75],[11,27],[-2,3],[8,-3],[1,-4],[2.75,-31/8],
    [-4,35/2],[3,-2],[1,115/3],[-2,-19/6],[0,49/2],[5,4],[10,-2],[12,20],[6,1],[10,9],
    [9,19],[-8,-1],[-3,-9],[-6,3],[4,11/3],[26,21],[9,19],[-4,-3],[14,12],[0,35/4]
  ].entries()){
    const d=data(i+1);
    close(d.v,v);close(d.s,s);assert.equal(d.variation,0);
  }
  for(const [n,x] of [[1,21],[9,-14],[12,4],[22,-6],[23,0],[24,-9],[25,9],[26,24],[27,9]])close(data(n).delta,x);
  close(data(30).trial.a(1.5),-6);
});
