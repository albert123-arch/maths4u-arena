import assert from "node:assert/strict";
import test from "node:test";
import {fp1ProjectionFeetDeck as deck} from "../src/lib/public-fp1-distances-and-projections-deck";
import {projectionTrial,fp1ProjectionFeetLabs,type FP1ProjectionFeetModel} from "../src/lib/public-fp1-distances-and-projections-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {dot,from,length3,midpoint} from "../src/lib/public-p3-space";
import {cross} from "../src/lib/public-fp1-space";

test("9231 FP1 6.7 · return the requested point, length, signed component or image",()=>{
  checkAdvancedHour(deck,"fp1","fp1_vectors_distances",21,[
    1,[2,2,1],5,-1,0,4,2,13,7,2,-1,[1,-1,2],1,"3/2,1/2,5","PH is parallel to the plane normal",
    2,"-4/3","4/3",3,[-3,3],[0,3,1],[2,1,1],0,1,7,[0,3,1],"PQ is not perpendicular to the plane",
    "7/2,7/2,1",4,[0,-3,0]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(14,"6/4","2/4","5")&&ok(17,"-8/6")&&ok(18,"8/6")&&ok(20,"3","-3")&&ok(28,"14/4","14/4","1"));
  assert(!ok(1,"3")&&!ok(2,"-2","1","0")&&!ok(3,"25")&&!ok(4,"1")&&!ok(5,"-1"));
  assert(!ok(6,"2")&&!ok(7,"4")&&!ok(8,"14")&&!ok(9,"3.5")&&!ok(10,"8")&&!ok(11,"1")&&!ok(12,"0","-3","0"));
  assert(!ok(13,"-1")&&!ok(14,"1/2","3/2","5")&&!ok(16,"2/3")&&!ok(17,"4/3")&&!ok(18,"-4/3"));
  assert(!ok(19,"7")&&!ok(20,"3")&&!ok(21,"2","1","1")&&!ok(22,"3","0","1")&&!ok(23,"3"));
  assert(!ok(24,"-1")&&!ok(25,"3.5")&&!ok(26,"2","2","1")&&!ok(28,"7/2","7/2","0")&&!ok(29,"-4")&&!ok(30,"1","-1","2"));
});

test("9231 FP1 6.7 · each foot meets membership and perpendicularity, reflections preserve the midpoint",()=>{
  const near=(x:number,y=0)=>assert(Math.abs(x-y)<1e-8);
  for(const key of Object.keys(fp1ProjectionFeetLabs) as FP1ProjectionFeetModel[]){
    for(let k=-3;k<=3;k++)for(const i of [0,1]){
      const t=projectionTrial(key,[0,k,i,2]),{p,q,a,u,foot,n,d,height}=t;
      const other=projectionTrial(key,[0,k,1-i,2]),ph=from(p,foot);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      for(let j=0;j<=12;j++)assert.equal(fp1ProjectionFeetLabs[key].result([j,k,i,2]),t.report);
      if(t.line||t.area){
        near(length3(cross(from(a,foot),u)));near(dot(ph,u));near(t.measure/t.base,height);
        near(height,other.height);
        if(t.line){
          near(height,Math.sqrt(5));
          near(length3(from(p,q))**2,height**2+length3(from(foot,q))**2);
          assert.equal(dot(from(p,q),u)===0,k===(i?-1:1));
        }
      }else{
        near(dot(foot,n),d);near(length3(cross(ph,n)));near(Math.abs(t.component),height);
        for(const point of t.scene.faces![0])near(dot(point,n),d);
        if(t.trace)assert.equal(dot(n,q)===d,k===(i?1:-1));
        if(t.gap){near(t.component,-other.component);near(height,2*Math.abs(k)/3)}
        if(t.mirror){
          near(length3(from(midpoint(p,q),foot)));near(length3(from(p,q)),2*height);
          assert.equal(t.scene.points.length,k===i?1:3);
        }else near(length3(from(foot,other.foot)));
      }
    }
  }
});
