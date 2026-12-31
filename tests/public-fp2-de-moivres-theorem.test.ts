import assert from "node:assert/strict";
import test from "node:test";
import {fp2DeMoivreDeck as deck} from "../src/lib/public-fp2-de-moivres-theorem-deck";
import {moivreTrial,fp2DeMoivreLabs,type FP2DeMoivreModel} from "../src/lib/public-fp2-de-moivres-theorem-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 5.1 · De Moivre's theorem",()=>{
  checkAdvancedHour(deck,"fp2","fp2_complex_powers",21,[
    "3,3/4",1,"5/6","2,3/4","3,-3","0,12","-5/12","3,5/6","0,4","~\\tfrac12e^{i\\pi/5}~",
    "The identity holds at a fixed positive integer k","~-\\sin(k\\theta)\\sin\\theta~","-3/4","-64,0",
    "Verify the base and general induction step for arbitrary angles","1/5,-2/3","0,-1/8","~0^{-2}~","-1/4,0",1,
    "-1,0","0,-1",12,5,"1/2,1/2","The modulus grows as two to the power n","1/2,-2/3","64,0","0,1","-64,0"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"6/2","6/8")&&ok(16,"2/10","-4/6")&&ok(27,"2/4","-4/6"));
  assert(!ok(2,"-1")&&!ok(3,"17/6")&&!ok(7,"19/12")&&!ok(8,"3","-7/6")&&!ok(14,"12","0"));
  assert(!ok(17,"0","1/8")&&!ok(19,"-4","0")&&!ok(23,"6")&&!ok(29,"0","-1")&&!ok(30,"0","-64"));
});
function mul([a,b]:readonly number[],[c,d]:readonly number[]){return [a*c-b*d,b*c+a*d]}
function intPower(z:readonly number[],n:number){
  let q=[1,0];for(let i=0;i<Math.abs(n);i++)q=mul(q,z);
  const [a,b]=q,m=a*a+b*b;
  return n<0?[a/m,-b/m]:q;
}
test("9231 FP2 5.1 · rebuild every power using rectangular multiplication and test the principal branch",()=>{
  for(const key of Object.keys(fp2DeMoivreLabs) as FP2DeMoivreModel[]){
    const lab=fp2DeMoivreLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof moivreTrial>=moivreTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="argandPlot");
      const {start,result,extent,trail,rings}=p;
      const near=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,[key,i,j,x,y].join(","));
      const same=([x,y]:readonly number[],[a,b]:readonly number[])=>{near(x,a);near(y,b)};
      for(const z of [start,result,...trail])assert(Math.hypot(...z)<=extent+1e-8);
      assert(rings.every(r=>r>=0&&r<=extent));
      for(const [k,z] of [start,result].entries()){
        const row=table.rows[k];near(+row[1],Math.hypot(...z),.000051);
        if(Math.hypot(...z)<1e-12)assert.equal(row[2],"No angle");
        else{
          const theta=Number(row[2])*Math.PI;
          const m=Math.hypot(...z);
          near(z[0]/m,Math.cos(theta),.00016);near(z[1]/m,Math.sin(theta),.00016);
          assert(+row[2]>=-1&&+row[2]<=1);
          if(z[0]<0&&Math.abs(z[1])<1e-12)near(+row[2],1);
        }
      }
      const angle=(n:number,r:number)=>[r*Math.cos(n),r*Math.sin(n)];
      if(key.endsWith("Argument")){
        same(start,angle(i*Math.PI/4,3));same(result,[start[0],j?-start[1]:start[1]]);
      }else if(key.endsWith("Product")){
        same(start,angle(i*Math.PI/6,2));
        const w=[3/4,3*Math.sqrt(3)/4];
        if(j)same(mul(result,w),start);else same(mul(start,w),result);
      }else if(key.endsWith("Step")){
        const z=angle(j?Math.PI/4:Math.PI/6,1);
        same(start,intPower(z,i));same(result,mul(start,z));
        assert.equal(trail.length,i+2);trail.forEach((v,k)=>same(v,intPower(z,k)));
      }else if(key.endsWith("Radius")){
        const r=j?1:1.5;
        same(start,[r/2,r*Math.sqrt(3)/2]);
        same(result,intPower(start,i));same(mul(result,intPower(start,-i)),[1,0]);
      }else{
        const z=[0,j?-1:1];same(start,z);same(result,intPower(z,i));
        trail.forEach((v,k)=>same(v,intPower(z,k)));
      }
    }
  }
});
