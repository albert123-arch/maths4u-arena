import assert from "node:assert/strict";
import test from "node:test";
import {amMotionGraphsDeck as deck} from "../src/lib/public-am-motion-graphs-deck";
import {amMotionGraphsLabs,motionGraph,chartNames} from "../src/lib/public-am-motion-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number,eps=1e-8)=>assert(Math.abs(a-b)<eps,a+" against "+b);
test("0606 14.15 · sketch the five time graphs and connect ordinates, areas and gradients",()=>{
  checkAdditionalHour(deck,"kinematic-graphs",21,[
    [-4,3],[3,13],[2,5],"A horizontal tangent at 2 s|Rising on both sides of 2 s",[1,5],
    [-6,3],"A horizontal line at −2 m/s",[2,-3],[-2,-6],[1,3],[2,6],[4,2],[3,1],
    "The speed graph is a smooth parabola.|The particle moves left on both sides of 1 s.",9,
    [2,8],[4,8],[1,4],[13.5,9],"It rises on both sides of a horizontal tangent.",[2,12],
    [6,4],[2,12],6,"Acceleration stays at −2 m/s².|Speed rises after 3.5 s.",[3,-3],[2,1],[1,-8],
    [4.5,5],[13.5,90]
  ]);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(ok(19,"27/2","9")&&ok(29,"9/2","5")&&ok(30,"54/4","90"));
  assert(!ok(19,"27/0","9")&&!ok(30,"13.5"));
  for(const [n,...a] of [[1,3,-4],[2,3,9],[3,5,2],[5,1,3],[6,2,3],[8,2,3],[9,-2,6],[10,0,4],
    [11,2,-6],[12,4,-2],[13,3,-1],[15,0],[16,-2,-8],[17,4,0],[18,-1,4],[19,13.5,-9],[21,2,0],
    [22,4,6],[23,2,0],[24,8],[26,3,0],[27,2,2],[28,1,8],[29,0,5],[30,-13.5,36]])assert(!ok(n,...a.map(String)));
});

test("All 150 charts align at every clock step and preserve continuous motion and exact turning points",()=>{
  assert.deepEqual(chartNames,["Displacement","Velocity","Speed","Distance","Acceleration"]);
  for(const model of Object.keys(amMotionGraphsLabs) as (keyof typeof amMotionGraphsLabs)[]){
    for(let i=1;i<=amMotionGraphsLabs[model].fields[1][2];i++){
      for(let graph=0;graph<5;graph++){
        const d=motionGraph(model,[0,i,graph,2]);
        assert(d.ticks.length>=2&&d.ticks.length<=7&&d.ticks.includes(0));
        for(const t of d.dots)assert(d.curve(t)>=d.lo-1e-8&&d.curve(t)<=d.hi+1e-8);
        for(const t of d.turns)assert(d.dots.some(x=>Math.abs(t-x)<1e-9));
        for(let k=0;k<=12;k++){
          const p=motionGraph(model,[k,i,graph,1]),t=p.t,h=1e-5;
          close(p.reading,[d.s(t),d.v(t),Math.abs(d.v(t)),d.distance(t),d.a(t)][graph]);
          close((p.s(t+h)-p.s(t-h))/(2*h),p.v(t),1e-6);
          close((p.v(t+h)-p.v(t-h))/(2*h),p.a(t),1e-6);
          if(k===0)close(p.distance(t),0);
          else{
            const l=p.instant(k-1),mid=(t+l)/2;
            close(p.distance(t)-p.distance(l),(t-l)*(p.speed(l)+4*p.speed(mid)+p.speed(t))/6);
            close(p.v(t)-p.v(l),(t-l)*(p.a(l)+p.a(t))/2);
            close(p.s(t)-p.s(l),(t-l)*(p.v(l)+4*p.v(mid)+p.v(t))/6);
          }
        }
      }
    }
  }
});

test("Each question opens with the correct axis, instant and ordinate",()=>{
  for(const [j,[t,y]] of [
    [0,-4],[3,13],[2,-9],[2,3],[1,1],[3,0],[2,-2],[2,-3],[6,-7],[2,-1],
    [2,0],[5,2],[3,1],[1,0],[6,3],[4,8],[2,4],[2,2],[3,13.5],[1,1],[4,12],
    [2,6],[2,0],[4,8],[5,-2],[3,0],[2,0],[1,-8],[3,3],[3.5,0]
  ].entries()){
    const q=deck.fullLesson[j],d=motionGraph(q.model as keyof typeof amMotionGraphsLabs,q.seed);
    assert.equal(d.graph,j<15?Math.floor(j/5):j<21?3:j<27?4:[0,2,4][j-27]);
    close(d.t,t);close(d.reading,y);
  }
  const d=motionGraph("amSketchAcceleration",[7,7,0,2]);
  assert.deepEqual(d.turns,[2,5]);
  for(const [time,position,dist] of [[0,2,0],[2,54,52],[5,27,79],[6,38,90]]){
    close(d.s(time),position);close(d.distance(time),dist);
  }
  close(d.speed(3.5),13.5);
});
