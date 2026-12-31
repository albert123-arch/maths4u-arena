import assert from "node:assert/strict";
import test from "node:test";
import {fp2LinkedComplexDeck as deck} from "../src/lib/public-fp2-mixed-complex-problems-deck";
import {linkedTrial,fp2LinkedComplexLabs,type FP2LinkedComplexModel} from "../src/lib/public-fp2-mixed-complex-problems-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 5.10 · Mixed examination problems",()=>{
  checkAdvancedHour(deck,"fp2","fp2_complex_mixed",21,[
    "2,1/6","0,-1/8","1/2","-5/6,-1/6,1/2","3/4","1/2","-7/18",
    "Sine increases on this interval and the degree is three",6,"5/24",7,"-3,1",1,"-1/8",73,
    "5/4,-5/4","15/16,-15/16","1/128",1,"-1/2,0","1,-1/3","-1/2,-1/2","1,0","-8,0",-4,"-7,1",2,12,3,"-1/4,1/4"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"0","-2/16")&&ok(10,"10/48")&&ok(18,"2/256")&&ok(26,"-14/2","3/3"));
  assert(!ok(3,"1/8")&&!ok(4,"-1/6","1/2","7/6")&&!ok(7,"-7/6")&&!ok(14,"-1"));
  assert(!ok(19,"-1")&&!ok(24,"8","0")&&!ok(25,"-8")&&!ok(30,"1/4","-1/4"));
});

test("9231 FP2 5.10 · link branches to cubics, primitive pairs to real roots and each sum to its next part",()=>{
  for(const key of Object.keys(fp2LinkedComplexLabs) as FP2LinkedComplexModel[]){
    const lab=fp2LinkedComplexLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof linkedTrial>=linkedTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const cube=([a,b]:readonly number[])=>[a**3-3*a*b*b,3*a*a*b-b**3];
      if(key.endsWith("Branch")){
        same(start,[Math.sqrt(3),1]);same(result,trail[i]);same(trail[0],trail[3]);
        for(let k=0;k<3;k++){
          same(cube(trail[k]),[0,j?-.125:8]);
          near(Math.hypot(trail[k][0]-trail[k+1][0],trail[k][1]-trail[k+1][1])**2,j?.75:12);
        }
      }else if(key.endsWith("Triple")){
        same(start,trail[i-1]);same(result,cube(start));near(result[1],j?-.5:.5);
        for(const [x,y] of trail){assert(x>0);near(8*y**3-6*y,j?1:-1)}
        assert.equal(new Set(trail.map(z=>z[1])).size,3);
      }else if(key.endsWith("Ninth")){
        same(start,trail[i-1]);const [x,y]=start;
        same(result,j?[2*x,0]:[x,-y]);
        for(const z of trail){
          const [a,b]=cube(z);near(a,-.5);near(b*b,.75);same(cube([a,b]),[1,0]);
          const u=2*z[0];near(u**3-3*u+1,0);
        }
      }else if(key.endsWith("Series")){
        same(start,[1,-1]);same(trail[0],[0,0]);
        for(let h=0;h<=i;h++){
          const r=2**((1-h)/2),a=-(h+1)*Math.PI/4;
          same(trail[h],[1-r*Math.cos(a),-1-r*Math.sin(a)]);
        }
        same(result,j?[1-trail[i][0],-1-trail[i][1]]:trail[i]);
      }else{
        const [x,y]=start;near(x,.5);near(y,Math.sqrt(3)/2);same(result,trail[i-1]);
        for(let n=1;n<=i;n++){
          let re=0,im=0,c=1;
          for(let k=0;k<=n;k++){
            if(k)c=c*(n-k+1)/k;
            re+=(j?k:1)*c*(-1)**k*Math.cos(k*Math.PI/3);
            im+=(j?k:1)*c*(-1)**k*Math.sin(k*Math.PI/3);
          }
          same(trail[n-1],[re,im]);
        }
      }
    }
  }
});
