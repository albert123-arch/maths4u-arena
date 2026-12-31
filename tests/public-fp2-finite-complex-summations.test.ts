import assert from "node:assert/strict";
import test from "node:test";
import {fp2FiniteComplexSumsDeck as deck} from "../src/lib/public-fp2-finite-complex-summations-deck";
import {finiteTrial,fp2FiniteComplexSumsLabs,type FP2FiniteComplexSumsModel} from "../src/lib/public-fp2-finite-complex-summations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 5.7 · Finite complex summations",()=>{
  checkAdvancedHour(deck,"fp2","fp2_complex_sums",21,[
    "~1,e^{i\\theta},e^{2i\\theta},e^{3i\\theta}~","4,9","0,0","-1,0","-1,1","7,4","3,5",4,"-1,1","1,1",
    "3,10","18,2","0,0",2,"10,7",1,"0,8",4,"~T=0~ if ~z\\ne1~, otherwise ~T=na~",9,
    "3/4","3/4,3/8","13/16,-3/8","9,7","13,-6","-3/16,3/8","51/64","1,0",-7,"-3/16,1/8"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(22,"6/8","6/16")&&ok(27,"102/128")&&ok(30,"-6/32","2/16"));
  assert(!ok(2,"4","8")&&!ok(9,"1","1")&&!ok(11,"3","9")&&!ok(14,"0"));
  assert(!ok(17,"8","0")&&!ok(23,"13/16","3/8")&&!ok(28,"0","-1")&&!ok(29,"7"));
});

test("9231 FP2 5.7 · compare all partial sums with polar terms and the signed middle-angle formula",()=>{
  for(const key of Object.keys(fp2FiniteComplexSumsLabs) as FP2FiniteComplexSumsModel[]){
    const lab=fp2FiniteComplexSumsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof finiteTrial>=finiteTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const pi=Math.PI;
      const [a,d,r]=key.endsWith("Shift")?[j*pi/3,pi/3,1]:
        key.endsWith("Phase")?[0,(j+1)*pi/6,1]:
        key.endsWith("Odd")?[(1-j)*pi/4,pi/2,1]:
        key.endsWith("Equal")?[pi/2,(1-j)*pi,1]:[0,(1-2*j)*pi/2,.5];
      const vector=(h:number,m:number)=>[m*Math.cos(h),m*Math.sin(h)];
      same(start,vector(a,1));same(trail[0],[0,0]);same(result,trail[i]);assert.equal(trail.length,i+1);
      for(let k=0;k<i;k++){
        same([trail[k+1][0]-trail[k][0],trail[k+1][1]-trail[k][1]],vector(a+k*d,r**k));
        if(r===1){
          const D=d===0?k+1:Math.sin((k+1)*d/2)/Math.sin(d/2);
          same(trail[k+1],vector(a+k*d/2,D));
        }else{
          const [x,y]=trail[k+1],b=(1-2*j)/2,[u,v]=vector((k+1)*d,r**(k+1));
          same([x-b*(-y),y-b*x],[1-u,-v]);
        }
      }
    }
  }
});
