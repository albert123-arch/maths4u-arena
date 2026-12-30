import assert from "node:assert/strict";
import test from "node:test";
import {fp1PolarExtremaDeck as deck} from "../src/lib/public-fp1-polar-distances-tangents-deck";
import {polarExtremaTrial,fp1PolarExtremaLabs,type FP1PolarExtremaModel} from "../src/lib/public-fp1-polar-distances-tangents-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 5.5 · Distances and tangents",()=>{
  checkAdvancedHour(deck,"fp1","fp1_polar_extrema",21,[
    1,[-2,2],"9/2",5,6,2,"1/4",3,2,[3,3],
    "1/2",1,1,"The x-axis","-1/2",2,4,1,-1,"~y=2~",
    4,"1/3","1/3",-1,16,"0.955","The rightmost point",6,"5/2",0
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"18/4")&&ok(22,"3/9")&&ok(26,"0.955"));
  assert(!ok(2,"2","-2")&&!ok(4,"-5")&&!ok(7,"1/2")&&!ok(9,"0")&&!ok(13,"-1")&&!ok(19,"1")&&!ok(24,"0")&&!ok(26,"0.956"));
});

test("9231 FP1 5.5 · compare distances, boundary heights, tangent directions and exact petal samples",()=>{
  for(const key of Object.keys(fp1PolarExtremaLabs) as FP1PolarExtremaModel[]){
    const lab=fp1PolarExtremaLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polarExtremaTrial>=polarExtremaTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      if(key==="fp1PolarDistance")near(Math.hypot(x,y),3+(j?-2:2)*Math.sin(i*Math.PI/6));
      if(key==="fp1PolarBoundary"){near(p.marks![0][1],j?Math.sqrt(3):2);assert(p.tracks![0].every(([,b])=>b<=p.marks![0][1]+1e-8))}
      if(key==="fp1PolarSlope"||key==="fp1PolarCusp"){
        const [[a,b],[c,d]]=p.secondary![0],u=c-a,v=d-b;
        if(key==="fp1PolarSlope"&&j){near(a,0);near(b,2)}
        else{near((a+c)/2,x);near((b+d)/2,y)}
        if(key==="fp1PolarSlope")near(j?u*(y-2)-v*x:u*x+v*(y-2),0);
        else if(Math.hypot(x,y)===0){near(v,0);assert(report.includes("Cusp."))}
        else{
          const t=i*Math.PI/12,s=j?-1:1;
          const dx=-Math.sin(t)-s*Math.sin(2*t),dy=Math.cos(t)+s*Math.cos(2*t);
          near(dx*v-dy*u,0);
        }
      }
      if(key==="fp1PolarPeak"){
        const h=j?0:1;
        near(p.marks![0][h],16/(3*Math.sqrt(3)));
        assert(p.tracks![0].every(a=>a[h]<=p.marks![0][h]+1e-8));
        if(i===(j?2:4))near(p.focus[h],p.marks![0][h]);
      }
    }
  }
});
