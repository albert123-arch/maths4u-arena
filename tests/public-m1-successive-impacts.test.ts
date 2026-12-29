import assert from "node:assert/strict";
import test from "node:test";
import {m1SuccessiveImpactsDeck as deck} from "../src/lib/public-m1-successive-impacts-deck";
import {chainTrial,m1SuccessiveImpactsLabs,type M1SuccessiveImpactsModel} from "../src/lib/public-m1-successive-impacts-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";


test("9709 M1 3.5 · carry velocities and gaps between distinct impacts",()=>{
  checkAdvancedHour(deck,"m1","orig_9709_m1_mom_successive",21,[
    6,4,2,[4,3],8,3,"3/2",7,[6,24],"The gap grows by 1 m each second",3,"3/2,1/2",0,3,[6,7],
    4,8,[3,9],[4,6],1,6,[8,16],"A changes velocity without contact",[4,6],3,[10,4],
    "It cannot occur while these velocities persist",[8,8],[2,4],6
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"1.5")&&ok(12,"1.5","0.5")&&ok(30,"12/2"));
  assert(!ok(1,"8")&&!ok(2,"6")&&!ok(3,"0")&&!ok(4,"4","4")&&!ok(5,"7"));
  assert(!ok(6,"2")&&!ok(7,"3")&&!ok(8,"4")&&!ok(9,"6","12")&&!ok(11,"6")&&!ok(12,"2","0"));
  assert(!ok(13,"3")&&!ok(14,"5")&&!ok(15,"3","4")&&!ok(16,"6")&&!ok(17,"0")&&!ok(18,"3","3"));
  assert(!ok(19,"6","4")&&!ok(20,"-1")&&!ok(21,"10")&&!ok(22,"8","20")&&!ok(24,"4","4"));
  assert(!ok(25,"9")&&!ok(26,"8","4")&&!ok(28,"8","0")&&!ok(29,"2","7")&&!ok(30,"4"));
});

test("9709 M1 3.5 · check both isolated impacts, all gaps and the animation between frames",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7);
  for(const key of Object.keys(m1SuccessiveImpactsLabs) as M1SuccessiveImpactsModel[]){
    for(const i of [0,1])for(const j of [0,1]){
      const values=[0,i,j,2],d=chainTrial(key,values);
      const {u,c,m,M,N,a,b,v,w,wait,T}=d;
      assert.equal(m1SuccessiveImpactsLabs[key].result(values),d.report);
      near(m*u,m*a+M*b);
      near(M*b+N*c,M*v+N*w);
      assert(0<b-a&&b-a<=u&&b>c&&v<=w&&w-v<=b-c);
      near(T*b,d.gap+T*c);
      assert.equal(wait!==null,a>v);
      if(wait!==null)near((a-v)*wait,(b-a)*T);
      assert.equal(d.speed[0],u);assert.equal(d.speed[2],c);
      for(let n=0;n<=160;n++){
        const q=chainTrial(key,[n/10,i,j,2]);
        near(q.frameAt(q.t),n/10);
        near(q.momentum.reduce((x,y)=>x+y),m*u+N*c);
        const [left,middle,right]=q.centres;
        assert(left>=44&&right<=396&&middle-left>=44-1e-7&&right-middle>=44-1e-7);
        assert(q.A<=q.B+1e-7&&q.B<=q.C+1e-7);
        if(n===40||n===160&&wait!==null)near(q.A,q.B);
        if(n===100||n>100&&key==="m1JoinSecond")near(q.B,q.C);
        if(n>40&&n<160)assert(q.A<q.B);
        if(n<100)assert(q.B<q.C);
      }
    }
  }
});
