import assert from "node:assert/strict";
import test from "node:test";
import {fp1PolarFamiliesDeck as deck} from "../src/lib/public-fp1-polar-circles-cardioids-petals-deck";
import {polarFamilyTrial,fp1PolarFamiliesLabs,type FP1PolarFamiliesModel} from "../src/lib/public-fp1-polar-circles-cardioids-petals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 5.4 · Circles, cardioids and petals",()=>{
  checkAdvancedHour(deck,"fp1","fp1_polar_families",21,[
    2,3,[0,-6],"5/6","~[0,\\pi]~",1,[0,4],[-5,5],"The y-axis",12,
    2,2,[2,4],"2/3",[6,3],4,"1/6","1/5","1/3","The first and last pieces join across the initial ray",
    0,4,4,5,"1/2",8,[-3,3],25,"1/2",5
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(4,"10/12")&&ok(14,"4/6")&&ok(17,"2/12"));
  assert(!ok(1,"4")&&!ok(3,"0","6")&&!ok(8,"5","-5")&&!ok(10,"6")&&!ok(13,"4","2")&&!ok(16,"8")&&!ok(21,"4")&&!ok(28,"100"));
});

test("9231 FP1 5.4 · test each circle, limiting radius, admissible petal and peak",()=>{
  for(const key of Object.keys(fp1PolarFamiliesLabs) as FP1PolarFamiliesModel[]){
    const lab=fp1PolarFamiliesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polarFamilyTrial>=polarFamilyTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7);
      if(key==="fp1PolarDiameter"){
        const [a,b]=p.marks![0];
        for(const [u,v] of p.tracks![0])near(Math.hypot(u-a,v-b),2);
        near(Math.hypot(x,y),j?2:4);
      }
      if(key==="fp1PolarCardioid")assert.equal(p.direction===null,i===(j?9:6));
      if(key==="fp1PolarThreshold"){
        assert.equal(p.guides!.length,i===1?2:i===2?1:0);
        near(Math.min(...p.tracks![0].map(([a,b])=>Math.hypot(a,b))),Math.max(0,i-2));
      }
      if(key==="fp1PolarPetals"||key==="fp1PolarAbsolute"){
        const petals=key==="fp1PolarPetals",n=petals?i:2;
        assert.equal(p.tracks!.length,petals?i:2+2*j);
        assert.equal(p.marks!.length,p.tracks!.length);
        for(const curve of p.tracks!){
          near(Math.hypot(...curve[0]),0);near(Math.hypot(...curve.at(-1)!),0);
          near(Math.hypot(...curve[50]),4);
          for(const [a,b] of curve.slice(1,-1)){
            const t=n*Math.atan2(b,a);
            near(Math.hypot(a,b),4*(petals?(j?Math.sin(t):Math.cos(t)):j?Math.abs(Math.sin(t)):Math.sin(t)));
          }
        }
      }
    }
  }
});
