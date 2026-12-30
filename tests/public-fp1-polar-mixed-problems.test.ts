import assert from "node:assert/strict";
import test from "node:test";
import {fp1PolarMixedDeck as deck} from "../src/lib/public-fp1-polar-mixed-problems-deck";
import {polarMixedTrial,fp1PolarMixedLabs,type FP1PolarMixedModel} from "../src/lib/public-fp1-polar-mixed-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 5.10 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp1","fp1_polar_mixed",21,[
    [2,1],[3,3],"-1/2",-2,"5/2,4",[2,4],[4,-2],"2/3","128/27",2,
    "1/2","~x\\ge0~","1/6",2,16,"-4,4/3",8,"-4/3","-1/2","4/3,16/3",
    [-2,2],2,"1/4","3.215",16,2,"3/2",-2,22,"8/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"-2/4")&&ok(16,"-4","8/6")&&ok(20,"8/6","32/6"));
  assert(!ok(1,"1","2")&&!ok(5,"4","5/2")&&!ok(12,"~x>0~")&&!ok(15,"8")&&!ok(19,"1/2")&&!ok(22,"3")&&!ok(24,"3.21"));
});
function polygonArea(paths: Array<Array<[number,number]>>){
  return paths.reduce((total,points)=>total+Math.abs(points.reduce((sum,[x,y],k)=>{
    const [u,v]=points[(k+1)%points.length];
    return sum+x*v-y*u;
  },0))/2,0);
}

test("9231 FP1 5.10 · compare conics, extrema and loop equations with projections and region areas",()=>{
  for(const key of Object.keys(fp1PolarMixedLabs) as FP1PolarMixedModel[]){
    const lab=fp1PolarMixedLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polarMixedTrial>=polarMixedTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const near=(a:number,b:number,tol=1e-7)=>assert(Math.abs(a-b)<tol,[key,i,j,a,b].join(","));
      const t=i*Math.PI/6,k=j?-1:1;
      if(key==="fp1PolarOblique"){
        near((x-2)**2+(y-k)**2,5);
        const [[a,b],[c,d]]=p.guides![1];
        near((c-a)*(x-2)+(d-b)*(y-k),0);
        assert(y*k>=0&&x>=0);
      }
      if(key==="fp1PolarPeaks"){
        const top=Math.sqrt(128/27);
        assert(y<=top+1e-8);
        for(const [a,b] of p.marks!){
          near(b,j?top:0);
          near(Math.hypot(a,b),j?8/3:4);
        }
      }
      if(key==="fp1PolarTwin"){
        for(const [a,b] of [...p.tracks!,...p.secondary!].flat())near((a*a+b*b)**2,16*(a*a-b*b));
        near(polygonArea(p.regions!),4*(1+j)*(1+Math.sin(t)),.001);
        assert.equal(p.regions!.length,j+1);
      }
      if(key==="fp1PolarConic"){
        near(3*x*x+4*y*y+k*8*x,16);near(2*Math.hypot(x,y),4-k*x);
        near(p.marks![0][1]**2,16/3);near(p.marks![0][0],-4*k/3);
      }
      if(key==="fp1PolarExcess"){
        const [upper,lower]=p.regions!.map(r=>polygonArea([r])),a=j+1;
        near(upper+lower,4*a*(1-Math.cos(t)),.001);
        near(upper-lower,a*a*(t/2-Math.sin(2*t)/4),.001);
        near(upper,parseFloat(report.split("≈ ")[1]),.001);
        near(lower,parseFloat(report.split("≈ ")[2]),.001);
      }
    }
  }
});
