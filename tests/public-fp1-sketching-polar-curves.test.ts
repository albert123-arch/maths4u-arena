import assert from "node:assert/strict";
import test from "node:test";
import {fp1PolarSketchesDeck as deck} from "../src/lib/public-fp1-sketching-polar-curves-deck";
import {polarSketchTrial,fp1PolarSketchesLabs,type FP1PolarSketchesModel} from "../src/lib/public-fp1-sketching-polar-curves-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 5.3 · Sketching polar curves",()=>{
  checkAdvancedHour(deck,"fp1","fp1_polar_sketches",21,[
    1,[-3,0],-4,"The radius approaches 5 but never reaches it",2,4,"In the y-axis",[-3,3],-1,1,
    "2/3",2,"~y=-\\sqrt3 x~",[1,5],"~\\pi~",4,-2,"It decreases throughout",2,[-4,4],
    4,2,"~+\\infty~",-2,"0.637","From below",7,"1/2","9/2",[0,-7]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(11,"4/6")&&ok(25,"0.637")&&ok(29,"18/4"));
  assert(!ok(2,"3","0")&&!ok(3,"4")&&!ok(10,"0")&&!ok(12,"1")&&!ok(17,"2")&&!ok(19,"3")&&!ok(24,"2")&&!ok(25,"0.636")&&!ok(30,"0","7"));
});

test("9231 FP1 5.3 · distinguish a limiting point, reflected ray, zero radius and infinite tail",()=>{
  for(const key of Object.keys(fp1PolarSketchesLabs) as FP1PolarSketchesModel[]){
    const lab=fp1PolarSketchesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polarSketchTrial>=polarSketchTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const r=Math.hypot(x,y),t=i*Math.PI/6;
      if(key==="fp1PolarWind"){
        assert.equal(p.holes!.length,1-j);assert(Math.abs(r-1-i/3)<1e-9);
        assert(Math.abs(p.secondary![0].at(-1)![0]-5)<1e-8);
      }
      if(key==="fp1PolarSymmetry"){
        const [a,b]=p.marks![0];
        assert(Math.abs(x-(j?-a:a))<1e-9&&Math.abs(y-(j?b:-b))<1e-9);
      }
      if(key==="fp1PolarAdmissible"){
        assert.equal(p.direction===null,!j&&Math.abs(i)===4);
        assert(Math.abs(r-(1+2*j+2*Math.cos(t)))<1e-9);
      }
      if(key==="fp1PolarDoubleTurn"){
        assert.equal(p.marks!.length,4);
        assert(Math.abs(r-(3+(j?-1:1)*Math.cos(2*t)))<1e-9);
      }
      if(key==="fp1PolarTail"){
        assert(Math.abs(r-(1+j)*i/Math.PI)<1e-8);
        for(const [a,b] of p.tracks![0]){
          assert(b>=0&&b<1+j);
          assert(Math.abs(Math.hypot(a,b)*Math.atan2(b,a)-(1+j))<1e-8);
        }
      }
    }
  }
});
