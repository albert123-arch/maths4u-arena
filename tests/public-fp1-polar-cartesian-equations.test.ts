import assert from "node:assert/strict";
import test from "node:test";
import {fp1PolarEquationsDeck as deck} from "../src/lib/public-fp1-polar-cartesian-equations-deck";
import {polarEquationTrial,fp1PolarEquationsLabs,type FP1PolarEquationsModel} from "../src/lib/public-fp1-polar-cartesian-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 5.2 · Polar and Cartesian equations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_polar_equations",21,[
    2,6,4,"~r\\sin\\theta=-3~",0,2,[0,5],-8,0,[3,4,5],
    "~x^2-y^2~",[-2,2],13,0,[2,1],2,-14,3,-2,5,
    [2,2],2,"1/2",0,[-3,3],"5/2","~x\\ge0~",[4,-3],6,[-4,4]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(26,"10/4")&&ok(23,"3/6"));
  assert(!ok(3,"2")&&!ok(6,"4")&&!ok(8,"8")&&!ok(10,"4","3","5")&&!ok(13,"-13")&&!ok(16,"4")&&!ok(25,"3","-3")&&!ok(29,"-6"));
});

test("9231 FP1 5.2 · test each plotted locus and retain its angular restriction",()=>{
  for(const key of Object.keys(fp1PolarEquationsLabs) as FP1PolarEquationsModel[]){
    const lab=fp1PolarEquationsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polarEquationTrial>=polarEquationTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      for(const [a,b] of [p.focus,...p.tracks!.flat()]){
        const near=(v:number,w:number)=>assert(Math.abs(v-w)<1e-8);
        if(key==="fp1PolarLine")near(j?b:a,2);
        if(key==="fp1PolarCircle")near(a*a+b*b,4*(j?b:a));
        if(key==="fp1PolarDifference")near(a*a-b*b,4);
        if(key==="fp1PolarProduct")near(a*b,j?-2:2);
        if(key==="fp1PolarArc"){near(a*a+b*b,4*a);assert(a>=(j?0:2)-1e-8&&b>=-1e-8)}
      }
      if(key==="fp1PolarDifference")assert.equal(x<0,!!j);
      if(key==="fp1PolarProduct")assert.deepEqual(p.marks![0],[-x,-y]);
      if(key==="fp1PolarArc")assert.equal(p.direction===null,!!j&&i===6);
    }
  }
});
