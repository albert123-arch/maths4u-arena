import assert from "node:assert/strict";
import test from "node:test";
import {fp1PolarIntersectionsDeck as deck} from "../src/lib/public-fp1-polar-intersections-deck";
import {polarMeetTrial,fp1PolarIntersectionsLabs,type FP1PolarIntersectionsModel} from "../src/lib/public-fp1-polar-intersections-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 5.6 · Intersections of polar curves",()=>{
  checkAdvancedHour(deck,"fp1","fp1_polar_intersections",21,[
    "1/3",1,"0.723",2,2,[2,2],2,1,1,"3/4",
    [-2,2],1,2,12,0,[-2,2],4,0,1,3,
    2,2,3,"The second",-4,[-2,2],1,"25/2",2,"1/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"2/6")&&ok(3,"0.723")&&ok(28,"50/4"));
  assert(!ok(2,"2")&&!ok(3,"0.72")&&!ok(7,"1")&&!ok(8,"2")&&!ok(11,"2","-2")&&!ok(13,"3")&&!ok(23,"2")&&!ok(25,"4"));
});

test("9231 FP1 5.6 · check intersections against both loci including visits to the pole at different angles",()=>{
  for(const key of Object.keys(fp1PolarIntersectionsLabs) as FP1PolarIntersectionsModel[]){
    const lab=fp1PolarIntersectionsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polarMeetTrial>=polarMeetTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      for(const [u,v] of [p.focus,...p.holes??[],...p.marks??[],...[...p.tracks??[],...p.secondary??[],...p.guides??[],...p.regions??[]].flat()]){
        assert([u,v].every(Number.isFinite));
        assert(Math.abs(u)<=5.66*p.unit+1e-9&&Math.abs(v)<=5.3*p.unit+1e-9,[key,i,j,u,v].join(","));
      }
      const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
      if(key==="fp1PolarMatch"){
        for(const [u,v] of p.marks!.slice(0,2)){near(Math.hypot(u,v),2+j);near(u*u+v*v,4*u)}
        assert.equal(report.startsWith("Equal radii."),!j&&Math.abs(i)===4);
      }
      if(key==="fp1PolarSharedOrigin"){
        assert.equal(p.marks!.length,2-j);
        for(const [u,v] of p.marks!){near(u*u+v*v,4*u);near(u*u+v*v,4*v)}
        near(p.tracks![0].at(-1)![0],j?2-Math.sqrt(3):0);
      }
      if(key==="fp1PolarSecant"){
        const d=Math.abs(i-(j?0:2));
        assert.equal(p.marks!.length,d>2?0:d===2?1:2);
        for(const [u,v] of p.marks!){near(j?u:v,i);near(u*u+v*v,4*v)}
      }
      if(key==="fp1PolarTouch"){
        assert.equal(p.marks!.length,i===5?0:i===4?1:2);
        for(const [u,v] of p.marks!){near(Math.hypot(u,v),i);near(i,2*(1+(j?v:u)/i))}
      }
      if(key==="fp1PolarOrder"){
        const r=Math.hypot(x,y),h=Math.hypot(...p.marks![0]);
        near(r+h,4);assert.equal(report.startsWith("Equal radii."),Math.abs(r-h)<1e-8);
      }
    }
  }
});
