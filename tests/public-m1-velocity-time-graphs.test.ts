import assert from "node:assert/strict";
import test from "node:test";
import {m1VelocityGraphsDeck as deck} from "../src/lib/public-m1-velocity-time-graphs-deck";
import {velocityTrial,m1VelocityGraphsLabs,graphFeedback,type M1VelocityGraphsModel} from "../src/lib/public-m1-velocity-time-graphs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 M1 2.2 · gradients, rectangular and triangular areas, reversals and stages",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_kin_velocity_graphs",21,[
    -1,3,3,"Negative acceleration and increasing speed",4,18,[-30,30],-7,"34/5",[0,-20],
    32,63,-48,13,0,[0,16],[-16,20],8,10,"3/2,41/10",24,[-6,18],[0,36],12,14,"16/3",[14,26],[-2,12],[12,20],5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"6.8")&&ok(20,"1.5","4.1")&&ok(26,"32/6"));
  assert(!ok(1,"1")&&!ok(2,"2")&&!ok(3,"-3")&&!ok(5,"8")&&!ok(6,"9")&&!ok(7,"30","30"));
  assert(!ok(8,"-18")&&!ok(9,"7")&&!ok(10,"-4","-20")&&!ok(11,"48")&&!ok(12,"126")&&!ok(13,"48"));
  assert(!ok(14,"9")&&!ok(15,"4")&&!ok(16,"16","16")&&!ok(17,"16","20")&&!ok(18,"6")&&!ok(19,"5"));
  assert(!ok(20,"4.1","1.5")&&!ok(21,"36")&&!ok(22,"-6","30")&&!ok(23,"9","36")&&!ok(24,"15"));
  assert(!ok(25,"7")&&!ok(26,"4/3")&&!ok(27,"14","14")&&!ok(28,"-2","-12")&&!ok(29,"12","12")&&!ok(30,"2.5"));
});

test("9709 M1 2.2 · integrate every shaded graph independently and test all five-point sketches",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(m1VelocityGraphsLabs) as M1VelocityGraphsModel[]){
    const lab=m1VelocityGraphsLabs[key];
    for(let n=0;n<=8;n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],d=velocityTrial(key,seed),v=d.trace;
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),d.report);
      let displacement=0,distance=0;
      for(let k=0;k<n*40;k++){
        const step=v((k+.5)/40)/40;
        displacement+=step;distance+=Math.abs(step);
      }
      near(d.position,displacement);near(d.distance,distance);
      assert(d.position>=d.left&&d.position<=d.right);
      let previous=0;
      for(const area of d.areas){
        near(area.from,previous);assert(v(area.from)*v(area.to)>=0);previous=area.to;
      }
      near(previous,n);
      const left=n>0?(v(n)-v(n-.5))*2:null,right=n<8?(v(n+.5)-v(n))*2:null;
      assert.equal(d.acceleration,left!==null&&right!==null&&left!==right?null:left??right);
    }
  }
  const target=[0,6,6,-3,0];
  for(let k=0;k<3125;k++){
    const points=target.map((_,n)=>3*(Math.floor(k/5**n)%5-2));
    const index=points.findIndex((p,n)=>p!==target[n]);
    assert(graphFeedback(points).includes(index<0?"All five points match":"at "+index*2+" s."));
  }
});
