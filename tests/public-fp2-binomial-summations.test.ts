import assert from "node:assert/strict";
import test from "node:test";
import {fp2BinomialSumsDeck as deck} from "../src/lib/public-fp2-binomial-summations-deck";
import {binomialTrial,fp2BinomialSumsLabs,type FP2BinomialSumsModel} from "../src/lib/public-fp2-binomial-summations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 5.9 · Binomial summations",()=>{
  checkAdvancedHour(deck,"fp2","fp2_complex_binomial",21,[
    "~(1+e^{i\\theta})^7~","-4,-4","-1,-8",14,"-11,-2","-1,1","-9/2,9/2",-1,0,"11/2",
    "~-(1-z)^6~","1/2","-4,4",0,"0,-1",512,-4,16,122,2,
    "12,11","0,-20",1024,24,"2,2",40,"-12,-6","-1/2,1/2",-14,"-8,8"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"-18/4","18/4")&&ok(10,"22/4")&&ok(28,"-4/8","3/6"));
  assert(!ok(3,"0","-8")&&!ok(4,"15")&&!ok(6,"1","1")&&!ok(12,"-1/2"));
  assert(!ok(16,"1024")&&!ok(19,"121")&&!ok(24,"-24")&&!ok(30,"-8","-8"));
});

test("9231 FP2 5.9 · compare all five term walks with independent binomial powers and filters",()=>{
  for(const key of Object.keys(fp2BinomialSumsLabs) as FP2BinomialSumsModel[]){
    const lab=fp2BinomialSumsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof binomialTrial>=binomialTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const phase=key.endsWith("Phase"),sign=key.endsWith("Sign"),filter=key.endsWith("Parity");
      const n=phase?3+j:i,t=phase?i*Math.PI/6:sign?Math.PI/3:Math.PI/2;
      same(start,[Math.cos(t),Math.sin(t)]);same(trail[0],[0,0]);same(trail.at(-1)!,result);
      function power(h:number,minus=false){
        let a=1,b=0;
        const x=1+(minus?-1:1)*Math.cos(t),y=(minus?-1:1)*Math.sin(t);
        for(let k=0;k<h;k++)[a,b]=[x*a-y*b,x*b+y*a];
        return [a,b];
      }
      const [a,b]=power(n),[u,v]=power(n,true);
      const mask=key.endsWith("Complete")&&j===1,weight=key.endsWith("Weight")&&j===1;
      if(filter)same(result,j?[(a-u)/2,(b-v)/2]:[(a+u)/2,(b+v)/2]);
      else if(weight){const [x,y]=power(n-1);same(result,[-n*y,n*x])}
      else if(sign&&j)same(result,[u,v]);
      else same(result,[a-Number(mask),b]);
      const fact=(m:number):number=>m<=1?1:m*fact(m-1);
      let h=0;
      for(let k=0;k<=n;k++){
        if((mask||weight)&&!k||filter&&k%2!==j)continue;
        const m=fact(n)/(fact(k)*fact(n-k))*(weight?k:1)*((sign&&j)?(-1)**k:1);
        same([trail[h+1][0]-trail[h][0],trail[h+1][1]-trail[h][1]],[m*Math.cos(t*k),m*Math.sin(t*k)]);
        h++;
      }
      assert.equal(h+1,trail.length);
    }
  }
});
