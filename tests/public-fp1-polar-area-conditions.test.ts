import assert from "node:assert/strict";
import test from "node:test";
import {fp1PolarConditionsDeck as deck} from "../src/lib/public-fp1-polar-area-conditions-deck";
import {polarConditionTrial,fp1PolarConditionsLabs,type FP1PolarConditionsModel} from "../src/lib/public-fp1-polar-area-conditions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 5.9 · Advanced area problems",()=>{
  checkAdvancedHour(deck,"fp1","fp1_polar_advanced_areas",21,[
    "1/8","1.587",2,"6/5",14,2,3,"3/5",4,"The crossing angle changes with a",
    1,2,"0.330","1/4",[2,-1],[3,2],"2/3","8/3","2/3",2,
    "3/2","~\\ln((2+u)/(2-u))~","3/2","3.296",2,"1/2","~a>1~",1,[4,-8],15
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(5,"28/2")&&ok(13,"0.330")&&ok(19,"4/6"));
  assert(!ok(1,"1/2")&&!ok(2,"1.59")&&!ok(6,"-2")&&!ok(13,"0.33")&&!ok(16,"2","3")&&!ok(19,"1/3")&&!ok(27,"~a>0~"));
});
function polygonArea(paths: Array<Array<[number,number]>>){
  return paths.reduce((total,points)=>total+Math.abs(points.reduce((sum,[x,y],k)=>{
    const [u,v]=points[(k+1)%points.length];
    return sum+x*v-y*u;
  },0))/2,0);
}

test("9231 FP1 5.9 · integrate sampled radii and verify the shaded totals, scale choices and bisectors",()=>{
  for(const key of Object.keys(fp1PolarConditionsLabs) as FP1PolarConditionsModel[]){
    const lab=fp1PolarConditionsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polarConditionTrial>=polarConditionTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const pi=Math.PI,cos=Math.cos,sin=Math.sin,fifth=i/5,angle=i*pi/6;
      const testArea=(T:number,square:(t:number)=>number)=>{
        const total=(h:number)=>Array.from({length:2400},(_,n)=>square(h*(n+.5)/2400)).reduce((a,b)=>a+b,0)*h/4800;
        const exact=total(T),measured=polygonArea(p.regions!);
        assert(Math.abs(exact-measured)<.001,[key,i,j,exact,measured].join(","));
        assert(Math.abs(exact-parseFloat(report.split(/(?:Area|Shaded) ≈ /)[1]))<.00006);
        return total;
      };
      if(key==="fp1PolarBisect"){
        const a=testArea(fifth,z=>j?2*z:z*z),[u,v]=p.marks![0];
        assert(Math.abs(2*a(Math.atan2(v,u))-a(2))<1e-6);
      }
      if(key==="fp1PolarTargetScale"){
        testArea(pi,t=>i*i*(1+cos(t))**(1+j)/4);
        assert.equal(report.startsWith("Target reached."),i===4+2*j);
        assert(Math.abs(x*x+y*y-i*i*2**(j-1))<1e-8);
      }
      if(key==="fp1PolarExponential")testArea(fifth,z=>2*z*Math.exp(j?-z:z));
      if(key==="fp1PolarVariable")testArea(angle,z=>8*sin(z)/(2+(j?-1:1)*cos(z))**2);
      if(key==="fp1PolarPartial"){
        const total=testArea(angle,z=>12*sin(z)/((2+j)**2-cos(z)**2));
        assert(Math.abs(2*total(pi/2)-total(pi))<1e-6);
      }
    }
  }
});
