import test from "node:test";
import assert from "node:assert/strict";
import {intersectionsDeck as deck} from "../src/lib/public-curve-intersections-deck";
import {checkLesson} from "./public-lesson-checks";

test("Extended simultaneous equations keep coordinate pairs intact through all six sections",()=>{
  checkLesson(deck,[
    "(-1, 1)|(3, 9)",[-3,-2],[-1,4],[-1,1,4,6],
    [0,4,0],"(-2, 0)|(0, 2)|(2, 4)",[-2,0],[1,3],
    "−2 to −1|3 to 4","-1.2,-1.5","3.2,7.5",
    0,[3,4,4,3],"0.07",
    [2,4],0,
    [-3,2],2,[2,4,4,2]
  ],[1,5,9,12,15,17],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],2);
});

import {system,report} from "../src/lib/public-curve-intersections-tools";

test("Every marked point satisfies both rules including horizontal lines and one contact",()=>{
  for(const model of ["ixQuadratic","ixReciprocal"] as const){
    for(let id=1;id<=6;id++)for(let m=-4;m<=4;m++)for(let c=-9;c<=9;c++){
      const {points,curve,line,hyper}=system(model,[id,m,c,0,1]);
      if(hyper){
        assert.equal(curve(0),null);
        if(m===0)assert.equal(points.length,c===0?0:1);
      }
      if(points.length===2)assert.ok(points[0].x<points[1].x);
      for(const p of points){
        const u=curve(p.x);
        assert.ok(u!==null&&Math.abs(u-p.y)<1e-9);
        assert.equal(line(p.x),p.y);
      }
    }
  }
  assert.equal(report("ixQuadratic",[1,4,-4,2,1]),"(2, 4)");
  assert.equal(report("ixReciprocal",[1,-1,4,2,1]),"No intersections");
  assert.equal(report("ixReciprocal",[2,-1,7,2,1]),"(3, 4) and (4, 3)");
});
