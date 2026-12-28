import assert from "node:assert/strict";
import test from "node:test";
import {p3ArgandLociDeck as deck} from "../src/lib/public-p3-argand-loci-deck";
import {locusTrial,p3ArgandLociLabs,type P3ArgandLociModel} from "../src/lib/public-p3-argand-loci-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 9.5 · circles, bisectors, rays, intersections and boundary points",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_cx_loci",21,[
    [-1,1],7,[2,-11],[-3,5],[-5,1],"Interior with a dashed boundary",3,1,"~4+\\mathrm i~|~-6-3\\mathrm i~",7,
    -1,2,"-1/2,5/2","~2x+y<0~",3,4,"No, the displacement has no argument",-6,"~5-4\\mathrm i~",4,
    1,7,8,[-4,2],[4,5],0,[-6,6],[-1,2],1,3
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"5","-3")&&ok(13,"-.5","2.5")&&ok(24,"2","-4")&&ok(27,"6","-6"));
  assert(!ok(1,"1","-1")&&!ok(2,"49")&&!ok(3,"2","1")&&!ok(4,"-3")&&!ok(5,"-5","5"));
  assert(!ok(7,"1")&&!ok(8,"4")&&!ok(10,"13")&&!ok(11,"1")&&!ok(12,"-2")&&!ok(13,"-2","5"));
  assert(!ok(15,"4")&&!ok(16,"3")&&!ok(18,"4")&&!ok(20,"-8")&&!ok(21,"3")&&!ok(22,"9"));
  assert(!ok(23,"4")&&!ok(24,"2","2")&&!ok(25,"-4","-3")&&!ok(26,"1")&&!ok(27,"6"));
  assert(!ok(28,"-7","2")&&!ok(29,"-1")&&!ok(30,"4"));
});

test("9709 P3 9.5 · check every point by independent line, distance and angle tests",()=>{
  for(const key of Object.keys(p3ArgandLociLabs) as P3ArgandLociModel[]){
    const lab=p3ArgandLociLabs[key];
    for(let n=0;n<=lab.fields[0][2];n++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[n,i,j,2],t=locusTrial(key,seed),{x,y,inside}=t;
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.equal(lab.result(seed),t.report);
      assert(Math.abs(x)<=4&&Math.abs(y)<=4);
      if(t.circle)assert.equal(inside,Math.hypot(x-(i?1:-1),y-1)===(j?3:2));
      if(t.disc){
        const signed=(i?1:-1)*(Math.hypot(x-1,y+1)-2);
        assert.equal(inside,j?signed>=0:signed>0);
      }
      if(t.bisect)assert.equal(inside,j?2*x+y<0:2*x+y===0);
      if(t.ray)assert.equal(inside,Math.hypot(x,y-1)>0&&Math.atan2(y-1,x)===(i?-1:1)*Math.PI/4);
      if(t.region)assert.equal(inside,(j?x>=0:x>0)&&(i?x<4:x<=4));
      assert(t.report.includes(inside?"Included":"Excluded"));
    }
  }
});
