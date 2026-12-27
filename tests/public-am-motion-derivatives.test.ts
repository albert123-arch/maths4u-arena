import assert from "node:assert/strict";
import test from "node:test";
import {amMotionDerivativesDeck as deck} from "../src/lib/public-am-motion-derivatives-deck";
import {amMotionDerivativesLabs,travelTrial,motionText,straightMotion} from "../src/lib/public-am-motion-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number,eps=1e-8)=>assert(Math.abs(a-b)<eps,a+" against "+b);
const read=(v:number)=>{
  const [n,d=1]=motionText(v).replace("−","-").split("/").map(Number);
  return n/d;
};
test("0606 14.14a · signed rates, stops, reversals and intervals of increasing speed",()=>{
  checkAdditionalHour(deck,"kinematic-derivatives",21,[
    [-5,-3],"It is left of O.|It is moving towards O.",[-15,-5],[-2,-1],[2,-4],
    [-3,-4],[-5,6],[1.5,-13.5],[4,25],"The velocity is −5 m/s and the acceleration is 0 m/s².",
    [5,4],[-11,-2],[3,9],"It is moving left.|Its acceleration is −6 m/s².",[2.5,-11.5],
    [1,5],[15,11],"It is momentarily at rest and continues to the right.",[2,4],[3,5],[2,-4],
    "Moving left and gaining speed",[4,8],[3,5],[2,3],[0,3,6],[2,4],[9,-6],[1.5,0],[-24,18]
  ]);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(ok(8,"3/2","-27/2")&&ok(15,"5/2","-46/4")&&ok(26,"0","3","6")&&ok(29,"1.5","0"));
  assert(!ok(26,"0","6")&&!ok(16,"1")&&!ok(29,"3/0","0"));
  for(const [n,...a] of [[1,5,3],[3,15,5],[4,-1,-2],[5,2,0],[6,3,4],[7,5,6],[8,1.5,0],
    [9,4,0],[11,4,5],[12,11,-2],[13,3,-6],[15,2.5,11.5],[16,-1,-5],[17,2,4],[19,4,2],
    [20,-2,-5],[21,2,4],[23,-4,8],[24,1,5],[25,2,-3],[26,0,1.5,6],[27,4,6],[28,9,6],
    [29,1.5,1],[30,4,18]])assert(!ok(n,...a.map(String)),String(n));
});

test("Position, velocity, acceleration and unit-time chords on every track and graph",()=>{
  const simple=straightMotion([9,-2]);
  close(simple.s(3),3);close(simple.v(3),-2);close(simple.a(3),0);
  for(const model of Object.keys(amMotionDerivativesLabs) as (keyof typeof amMotionDerivativesLabs)[]){
    for(let i=1;i<=amMotionDerivativesLabs[model].fields[1][2];i++){
      for(let k=0;k<=12;k++)for(const chart of [0,1,2]){
        const d=travelTrial(model,[k,i,chart,2]),t=k/2,h=.0001;
        close(d.t,t);
        close((d.s(t+h)-d.s(t-h))/(2*h),d.velocity,1e-6);
        close((d.v(t+h)-d.v(t-h))/(2*h),d.acceleration,1e-6);
        close(d.speed,Math.abs(d.velocity));close(d.curve(t),[d.position,d.velocity,d.acceleration][chart]);
        assert(d.other>=0&&d.other<=6&&Math.abs(t-d.other)===1);
        if(chart<2){
          close(d.rate,chart?d.acceleration:d.velocity);
          const mid=(t+d.other)/2,rate=chart?d.a:d.v;
          close(d.average,(rate(t)+4*rate(mid)+rate(d.other))/6);
        }
        assert(d.hi>d.lo&&d.high>d.low);
        for(const x of d.samples){
          assert(d.lo<=d.curve(x)&&d.curve(x)<=d.hi);
          assert(d.low<=d.s(x)&&d.s(x)<=d.high);
        }
        if(d.source==="v")close(d.s(0),0);
        for(const y of [t,d.position,d.velocity,d.acceleration,d.average,d.speed])close(read(y),y);
        if(d.velocity&&d.acceleration){
          const growth=Math.abs(d.v(t+h))>Math.abs(d.v(t-h));
          assert.equal(d.trend,growth?"speed increasing":"speed decreasing");
        }
      }
    }
  }
});

test("All starting instants, actual stops and changes of direction agree with the questions",()=>{
  const data=(n:number)=>{
    const q=deck.fullLesson[n-1];
    return travelTrial(q.model as keyof typeof amMotionDerivativesLabs,q.seed);
  };
  for(const [i,[t,x,v,a]] of [
    [4,-5,-3,0],[3,-3,2,0],[4,-8,-5,0],[1,-2,-2,2],[2,0,-4,-2],
    [2,11,-3,-4],[3,-4,-5,6],[1.5,-5.5,-13.5,0],[4,25,0,-4],[1,1,-5,0],
    [3,-3,5,4],[2,-10,-11,-2],[3,45,9,-6],[2,6,-3,-6],[2.5,-55/3,-11.5,0],
    [1,7/3,0,-4],[2,15,0,-6],[3,9,0,0],[2,12,0,-6],[3,-13.5,0,5],[2,4,-3,0],
    [2,-2,-4,-3],[2,-17,-4,8],[4,20/3,3,-2],[2,-16,-3,0],[3,-9,-9,0],[3,27,-9,-6],
    [2,15,9,-6],[1.5,4.5,0,0],[4,-24,0,18]
  ].entries()){
    const d=data(i+1);
    close(d.t,t);close(d.position,x);close(d.velocity,v);close(d.acceleration,a);
  }
  close(data(4).average,-1);close(data(4).rate,-2);
  for(const [n,...stops] of [[9,4],[16,1,5],[17,2,4],[18,3],[19,2],[20,3],[21,1,3],[24,1,5],[29,1.5],[30,1,4]]){
    const d=data(n);
    for(const t of stops){
      close(d.v(t),0);assert.equal(d.v(t-.01)*d.v(t+.01)<0,n!==18&&n!==29);
    }
  }
  for(const t of [0,3,6])close(Math.abs(data(26).v(t)),9);
});
