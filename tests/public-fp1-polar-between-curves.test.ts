import assert from "node:assert/strict";
import test from "node:test";
import {fp1PolarBetweenDeck as deck} from "../src/lib/public-fp1-polar-between-curves-deck";
import {polarBetweenTrial,fp1PolarBetweenLabs,type FP1PolarBetweenModel} from "../src/lib/public-fp1-polar-between-curves-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 5.8 · Areas between polar curves",()=>{
  checkAdvancedHour(deck,"fp1","fp1_polar_between",21,[
    "15/4","7/2",7,5,4,"2/3",1,"4/3,2",4,16,
    "~2~","1/4","1/2",[2,-4],"5.712",8,4,"1/6,5/6","8.566",12,
    1,3,2,[6,16],16,32,12,2,[8,16],[9,18]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"8/6","2")&&ok(18,"2/12","10/12")&&ok(19,"8.566"));
  assert(!ok(1,"9/4")&&!ok(7,"1/2")&&!ok(13,"-1/2")&&!ok(18,"5/6","1/6")&&!ok(19,"8.57")&&!ok(26,"16"));
});
function polygonArea(paths: Array<Array<[number,number]>>){
  return paths.reduce((total,points)=>total+Math.abs(points.reduce((sum,[x,y],k)=>{
    const [u,v]=points[(k+1)%points.length];
    return sum+x*v-y*u;
  },0))/2,0);
}

test("9231 FP1 5.8 · check the actual shaded regions by integrating along independent test rays",()=>{
  for(const key of Object.keys(fp1PolarBetweenLabs) as FP1PolarBetweenModel[]){
    const lab=fp1PolarBetweenLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polarBetweenTrial>=polarBetweenTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const pi=Math.PI,T=i*pi/12;
      assert.equal(p.regions!.length,1);
      const compare=(angle:number,lo:number,hi:number,outer:(z:number)=>number,inner:(z:number)=>number=()=>0)=>{
        assert(Math.abs(outer(angle)-Math.hypot(x,y))<1e-8);
        let sum=0;
        for(let m=0;m<2400;m++){
          const z=lo+(m+.5)*(hi-lo)/2400,R=outer(z),r=inner(z);
          assert(R+1e-8>=r&&r>=-1e-8);
          sum+=(R*R-r*r)/2;
        }
        const calc=sum*(hi-lo)/2400;
        assert(Math.abs(calc-polygonArea(p.regions!))<.003,[key,i,j,calc,polygonArea(p.regions!)].join(","));
        if(report.includes("Area ≈ "))assert(Math.abs(calc-parseFloat(report.split("Area ≈ ")[1]))<.00006);
        else assert(Math.abs(calc/(16*pi)-parseFloat(report.split("fraction ≈ ")[1]))<.00006);
      };
      if(key==="fp1PolarRing")compare(2*T,0,2*T,()=>4,()=>j?3:1);
      if(key==="fp1PolarCrescent"){
        const R=2*Math.sqrt(j+1),a=i*Math.acos(R/4)/6;
        compare(a,-a,a,z=>4*Math.cos(z),()=>R);
      }
      if(key==="fp1PolarLens")compare(T,0,T,z=>(j?2:4)*Math.min(Math.sin(z),Math.cos(z)));
      if(key==="fp1PolarChord"){
        const a=j*pi/2;
        for(const [u,v] of p.secondary![0])assert(Math.abs((j?v:u)-2)<1e-8);
        compare(a+T,a-T,a+T,()=>4,z=>2/(j?Math.sin(z):Math.cos(z)));
      }
      if(key==="fp1PolarEnvelope")compare(2*T,0,2*T,z=>(j?Math.max:Math.min)(2+2*Math.cos(z),2-2*Math.cos(z)));
    }
  }
});
