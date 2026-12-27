import assert from "node:assert/strict";
import test from "node:test";
import {amMotionDistanceDeck as deck} from "../src/lib/public-am-motion-distance-deck";
import {amMotionDistanceLabs,journeyTrial,tripText,tripMotion} from "../src/lib/public-am-motion-distance-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);
function read(s:string){
  const [p,q=1]=s.replace("−","-").split("/").map(Number);
  return p/q;
}

test("0606 14.14c · travel, reversal windows and two different averages",()=>{
  checkAdditionalHour(deck,"kinematic-distance",21,[
    [12,7],[-10,10],"It returns to O at 4 s.|It travels 8 m.",[-4,-3],[9,-2],
    [1,4],"0,16/3",[2,1],[5,-4],[1,5],[0,18],[1.5,15],[2.5,37],[-4,5],[3,18],
    [4,12],"40/3,44/3",[-27,90],45,[14,32],"8/3",[0,4],"-1,5/3","5/4","−4 and 4",
    [4,4.25],1,[2,3],[30,50],[162,27]
  ]);
  const ok=(n:number,...a:string[])=>assess(deck.fullLesson[n-1],a).correct;
  assert(ok(7,"0","32/6")&&ok(13,"5/2","37")&&ok(23,"-1","10/6")&&ok(26,"4","17/4"));
  assert(!ok(17,"40/3")&&!ok(21,"8/0")&&!ok(23,"-1","1.67"));
  for(const [n,...a] of [[1,12,12],[2,10,10],[4,-9,1],[5,12,-2],[6,1,5],[7,1,16/3],[8,2,2],[9,1,-4],
    [10,5,1],[11,0,0],[12,-1.5,15],[13,2.5,12],[14,-4,4],[15,2,18],[16,4,4],[17,12,12],[18,-36,90],
    [19,18],[20,32,14],[21,-8/3],[22,4,0],[23,-1,1],[24,5/6],[26,4,4],[27,4],[28,2,0],[29,30,30],[30,54,9]])
    assert(!ok(n,...a.map(String)));
});

test("Sign changes are internal, distances are monotone and every leg matches numerical integration",()=>{
  const negative=tripMotion(["v","-1",-1,0,0,5,2,5]);
  assert.deepEqual(negative.turns,[]);close(negative.distance(5),3);close(negative.net(5),-3);
  for(const model of Object.keys(amMotionDistanceLabs) as (keyof typeof amMotionDistanceLabs)[]){
    for(let i=1;i<=amMotionDistanceLabs[model].fields[1][2];i++){
      let prev=0;
      for(let k=0;k<=12;k++){
        const d=journeyTrial(model,[k,i,0,2]),c=d.current;
        assert(c.area>=prev-1e-8&&c.area>=Math.abs(c.net)-1e-8);
        prev=c.area;close(d.net(d.t),c.net);close(d.position,d.s(d.start)+c.net);
        close(c.area-c.net,2*c.below);close(c.area+c.net,2*c.above);
        for(const r of d.zeros){
          close(d.v(r),0);
          assert.equal(d.turns.includes(r),r>d.start&&r<d.end&&d.v(r-.01)*d.v(r+.01)<0);
        }
        for(const r of d.turns)close(d.instant(Math.round(12*(r-d.start)/(d.end-d.start))),r);
        assert(d.hi>d.lo&&d.position>=d.lo-1e-8&&d.position<=d.hi+1e-8);
        for(const {left,right,change} of c.pieces){
          const h=(right-left)/60;
          let sum=0;
          for(let j=0;j<=60;j++){
            const x=left+h*j;
            assert(d.v(x)*Math.sign(change)>=-1e-8);
            sum+=d.speed(x)*(j===0||j===60?1:j%2?4:2);
          }
          close(sum*h/3,Math.abs(change));close(read(tripText(change)),change);
        }
        for(const y of [d.t,d.position,c.net,c.area])close(read(tripText(y)),y);
        if(k){
          for(const y of [c.net,c.area])close(read(tripText(y,d.elapsed)),y/d.elapsed);
        }else assert.equal(d.means,"Move the clock to find an average.");
      }
    }
  }
});

test("All thirty finish positions, directions and path lengths agree with the tasks",()=>{
  const data=(n:number)=>{
    const q=deck.fullLesson[n-1];
    return journeyTrial(q.model as keyof typeof amMotionDistanceLabs,q.seed);
  };
  for(const [i,[net,total]] of [
    [12,12],[-10,10],[0,8],[-8,10],[-9,9],[6,15],[16/3,16/3],[18,27],[-20/3,34/3],[18,46],
    [0,18],[12,15],[12,37],[-4,5],[0,18],[4,12],[12,44/3],[-36,90],[-18,45],[-18,46],[8/3,8/3],
    [0,16],[-6,10],[4,5],[-12,12],[16,17],[3,5],[3,3],[30,50],[54,162]
  ].entries()){
    const d=data(i+1);close(d.t,d.end);close(d.current.net,net);close(d.current.area,total);
  }
  assert.deepEqual(data(6).turns,[1,4]);assert.deepEqual(data(7).turns,[]);
  assert.deepEqual(data(8).zeros.map(x=>x+0),[0,3]);assert.deepEqual(data(9).turns,[5]);
  assert.deepEqual(data(30).turns,[1.5,4.5]);
  close(data(4).s(3),-4);close(data(18).position,-27);close(data(27).position,5);
});
