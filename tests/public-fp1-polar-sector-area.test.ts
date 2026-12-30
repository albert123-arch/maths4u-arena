import assert from "node:assert/strict";
import test from "node:test";
import {fp1PolarSectorDeck as deck} from "../src/lib/public-fp1-polar-sector-area-deck";
import {polarSectorTrial,fp1PolarSectorLabs,type FP1PolarSectorModel} from "../src/lib/public-fp1-polar-sector-area-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 5.7 · Area of a polar sector",()=>{
  checkAdvancedHour(deck,"fp1","fp1_polar_areas",21,[
    1,"8/3","5/6","8/3",3,"5/4","4/3","1/3","14/3","13/6",
    2,[1,2],4,"~[0,\\pi]~",1,"1/2",1,"25/8",4,8,
    3,3,6,"3/2,4","0.712",16,5,12,1,"~[-\\pi/2,\\pi/2]~"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"10/12")&&ok(24,"6/4","4")&&ok(25,"0.712"));
  assert(!ok(1,"2")&&!ok(8,"-1/3")&&!ok(14,"[0,2]")&&!ok(19,"8")&&!ok(24,"4","3/2")&&!ok(25,"0.71")&&!ok(27,"-5"));
});
function polygonArea(paths: Array<Array<[number,number]>>){
  return paths.reduce((total,points)=>total+Math.abs(points.reduce((sum,[x,y],k)=>{
    const [u,v]=points[(k+1)%points.length];
    return sum+x*v-y*u;
  },0))/2,0);
}

test("9231 FP1 5.7 · compare sector polygons and midpoint errors with independent quadrature",()=>{
  for(const key of Object.keys(fp1PolarSectorLabs) as FP1PolarSectorModel[]){
    const lab=fp1PolarSectorLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polarSectorTrial>=polarSectorTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const area=polygonArea(p.regions!),R=Math.hypot(x,y);
      const near=(actual:number,target:number,tol=1e-8)=>assert(Math.abs(actual-target)<tol,[key,i,j,actual,target].join(","));
      const measure=(f:(z:number)=>number,hi:number)=>{
        let total=0;
        for(let k=0;k<2000;k++)total+=f((k+.5)*hi/2000)**2;
        near(R,f(hi));
        return total*hi/4000;
      };
      const T=i*Math.PI/12;
      if(key==="fp1SectorRays"){
        near(R,2*(j+1));near(area,R*R*T,.004);
        if(i===6)assert.equal(report,j?"Width = π. Area = 8π.":"Width = π. Area = 2π.");
      }
      if(key==="fp1SectorSlices"){
        assert.equal(p.regions!.length,i);
        const exact=measure(t=>(j+1)*t,2),loss=(j+1)**2/(3*i*i);
        near(exact-area,loss,.0001);
        near(Number(report.split("≈ ")[1].split(". ")[0]),area,.0001);
      }
      if(key==="fp1SectorCircle")near(area,measure(z=>4*(j?Math.sin(z):Math.cos(z)),T),.0003);
      if(key==="fp1SectorPetal"){
        assert.equal(p.regions!.length,j+1);
        near(area,(1+j)*measure(z=>4*Math.sin(2*z),T),.001);
      }
      if(key==="fp1SectorHeart"){
        const exact=measure(z=>2*(1+(j?-1:1)*Math.cos(z)),2*T);
        near(area,exact,.005);
        near(Number(report.split("≈ ")[1].split(". ")[0]),exact,.00006);
      }
    }
  }
});
