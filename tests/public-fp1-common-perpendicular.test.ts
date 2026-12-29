import assert from "node:assert/strict";
import test from "node:test";
import {fp1CommonPerpendicularDeck as deck} from "../src/lib/public-fp1-common-perpendicular-deck";
import {perpendicularTrial,fp1CommonPerpendicularLabs,type FP1CommonPerpendicularModel} from "../src/lib/public-fp1-common-perpendicular-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {linePair,cross} from "../src/lib/public-fp1-space";
import {dot,from,length3} from "../src/lib/public-p3-space";

test("9231 FP1 6.9 · require the two feet and an equation through both points",()=>{
  checkAdvancedHour(deck,"fp1","fp1_vectors_common_perpendicular",21,[
    [2,1,1],[3,-2,4],"(2 − s)i + (t − 1)j + 3k",[2,1],3,
    3,"4 + 2t − s = 0",[0,3],[2,-1],[3,0,1],
    "2/3,-2/3","5/3,2/3,0","3,-2/3,4/3","16/3",[0,0],
    "r = 2i + j + λ(i − j + k)",[5,-2,3],-1,"1/2",[1,-1],
    8,"Infinitely many",[0,-2],"It misses both feet",[0,0,1],3,1,[5,2],"r = 5i + 2j + λk",3
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(11,"4/6","-4/6")&&ok(12,"10/6","4/6","0")&&ok(13,"3","-4/6","8/6")&&ok(14,"32/6")&&ok(19,"2/4"));
  assert(!ok(1,"1","1","1")&&!ok(2,"3","2","4")&&!ok(4,"1","2")&&!ok(5,"9")&&!ok(6,"0")&&!ok(8,"3","0"));
  assert(!ok(9,"-1","2")&&!ok(10,"2","1","0")&&!ok(11,"-2/3","2/3")&&!ok(12,"2/3","2/3","0"));
  assert(!ok(13,"3","2/3","4/3")&&!ok(14,"4/3")&&!ok(15,"0")&&!ok(17,"1","-1","1"));
  assert(!ok(18,"1")&&!ok(19,"2")&&!ok(20,"-1","1")&&!ok(21,"4")&&!ok(23,"-2","0")&&!ok(25,"0","0","0"));
  assert(!ok(26,"0")&&!ok(27,"-1")&&!ok(28,"2","5")&&!ok(30,"9"));
});

test("9231 FP1 6.9 · compare both independent controls with the exact feet and the extended line",()=>{
  const near=(a:number,b=0)=>assert(Math.abs(a-b)<1e-8);
  for(const key of Object.keys(fp1CommonPerpendicularLabs) as FP1CommonPerpendicularModel[]){
    const lab=fp1CommonPerpendicularLabs[key];
    let matches=0;
    for(let k=-3;k<=3;k++)for(let h=lab.fields[2][1];h<=lab.fields[2][2];h++){
      const trial=perpendicularTrial(key,[0,k,h,2]),{a,b,u,v,p,q,join,nearest}=trial;
      const pair=linePair(a,u,b,v);
      katex.renderToString(trial.formula,{strict:"error",throwOnError:true});
      for(let j=0;j<=12;j++)assert.equal(lab.result([j,k,h,2]),trial.report);
      near(length3(cross(from(a,p),u)));near(length3(cross(from(b,q),v)));
      if(pair.p){
        assert.equal(nearest,Math.abs(trial.s-pair.s)<1e-9&&Math.abs(trial.t-pair.t)<1e-9);
        assert(length3(join)+1e-9>=length3(from(pair.p,pair.q)));
      }else{
        assert(trial.sliding&&nearest);near(length3(join)**2,8);
      }
      if(nearest){matches++;near(dot(join,u));near(dot(join,v))}
      if(trial.extend){
        assert(nearest);near(length3(cross(from(p,trial.x),join)));
        near(length3(from(trial.x,q)),Math.abs((h?-k:k)-1)*Math.sqrt(3));
      }
      if(key==="fp1FractionFeet"&&nearest){near(trial.s,2/3);near(trial.t,-2/3);near(dot(join,join),16/3)}
    }
    assert.equal(matches,key==="fp1CompleteNormal"?14:key==="fp1SlidingFeet"?8:1);
  }
});
