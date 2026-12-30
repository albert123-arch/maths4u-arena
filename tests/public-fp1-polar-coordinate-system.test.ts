import assert from "node:assert/strict";
import test from "node:test";
import {fp1PolarCoordinatesDeck as deck} from "../src/lib/public-fp1-polar-coordinate-system-deck";
import {polarCoordinatesTrial,fp1PolarCoordinatesLabs,type FP1PolarCoordinatesModel} from "../src/lib/public-fp1-polar-coordinate-system-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {angleText,bearing,cartesian} from "../src/lib/public-fp1-polar";
import katex from "katex";


test("9231 FP1 5.1 · The polar coordinate system",()=>{
  checkAdvancedHour(deck,"fp1","fp1_polar_coordinates",21,[
    7,"IV",[0,6],0,1,-2,-5,3,[5,-5],7,
    5,"3/4","-3/4","-0.927","3/2","11/6","-5/6",1,3,"~(3,-4\\pi/3)~",
    2,6,4,"5/8",5,"-1/4","M is the pole and has no unique angle",[-3,3],"-1/4",8
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(12,"6/8")&&ok(17,"-10/12")&&ok(14,"-0.927"));
  assert(!ok(3,"6","0")&&!ok(9,"-5","5")&&!ok(13,"1/4")&&!ok(14,"-0.93")&&!ok(18,"-1")&&!ok(22,"2")&&!ok(29,"7/4"));
});
test("Non-negative radii and angle conventions at the axes",()=>{
  assert.throws(()=>cartesian(-1,0),RangeError);
  assert.equal(bearing([0,0]),null);assert.equal(bearing([-1,-0]),Math.PI);
  assert.equal(bearing([0,-3],true),1.5*Math.PI);
  assert.equal(angleText(-6,8),"-3π/4");assert.equal(angleText(0),"0");
  for(let i=-24;i<=24;i++)for(const r of [0,1,3,5]){
    const p=cartesian(r,i*Math.PI/12),theta=bearing(p,true);
    if(!r){assert.equal(theta,null);continue}
    assert(theta!==null&&theta>=0&&theta<2*Math.PI);
    assert(Math.abs(theta-((i%24+24)%24)*Math.PI/12)<1e-9);
  }
});
test("9231 FP1 5.1 · check the directed radius, projections, quadrants and interval endpoints",()=>{
  for(const key of Object.keys(fp1PolarCoordinatesLabs) as FP1PolarCoordinatesModel[]){
    const lab=fp1PolarCoordinatesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polarCoordinatesTrial>=polarCoordinatesTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="polar");
      assert(p.unit>0);
      const [x,y]=p.focus;
      if(p.direction!==null){
        const r=Math.hypot(x,y);
        assert(Math.abs(r*Math.cos(p.direction)-x)<1e-8);
        assert(Math.abs(r*Math.sin(p.direction)-y)<1e-8);
      }
      for(const [u,v] of [p.focus,...p.marks??[],...[...p.tracks??[],...p.secondary??[],...p.guides??[],...p.regions??[]].flat()]){
        assert([u,v].every(Number.isFinite));
        assert(Math.abs(u)<=5.66*p.unit+1e-9&&Math.abs(v)<=5.3*p.unit+1e-9,[key,i,j,u,v].join(","));
      }
      const r=Math.hypot(x,y);
      if(key==="fp1PolarTurn"){
        assert.equal(p.direction===null,!!j);assert(Math.abs(r-(j?0:4))<1e-10);
      }
      if(key==="fp1PolarProject"){
        assert(p.projections);assert(Math.abs(r-(j?2:4))<1e-10);assert(Math.abs(p.direction!-i*Math.PI/12)<1e-10);
      }
      if(key==="fp1PolarRecover"){assert.equal(x,j?3:-3);assert.equal(y,i);assert(p.direction!> -Math.PI&&p.direction!<=Math.PI)}
      if(key==="fp1PolarWindow"){
        assert(Math.abs(p.direction!-((j&&i>6?i-12:i)*Math.PI/6))<1e-10);
        assert(Math.abs(x-3*Math.cos(i*Math.PI/6))<1e-10);
      }
      if(key==="fp1PolarOpposite"){
        const [a,b]=p.marks![0];
        assert(Math.abs(Math.hypot(x-a,y-b)-(j?6:2))<1e-10);
      }
    }
  }
});
