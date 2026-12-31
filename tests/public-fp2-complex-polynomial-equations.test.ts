import assert from "node:assert/strict";
import test from "node:test";
import {fp2PolynomialAnglesDeck as deck} from "../src/lib/public-fp2-complex-polynomial-equations-deck";
import {polynomialTrial,fp2PolynomialAnglesLabs,type FP2PolynomialAnglesModel} from "../src/lib/public-fp2-complex-polynomial-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP2 5.4 · Solving polynomial equations",()=>{
  checkAdvancedHour(deck,"fp2","fp2_complex_polynomials",21,[
    "-2/3",3,2,"1/8","A cubic has at most three distinct roots",5,16,"1/5,2/5",5,"5/4",
    "1/3","-3,1,5",1,4,3,"8,-8",3,"1/8,3/8",8,"~-1<x<1~",
    "10,5","5,2",2,"1,-2/5",5,90,"40,-24","-1,1/2","4,-2",1
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"-4/6")&&ok(8,"2/10","4/10")&&ok(24,"2/2","-4/10"));
  assert(!ok(3,"8")&&!ok(4,"-1/8")&&!ok(7,"5")&&!ok(9,"4")&&!ok(12,"5","1","-3"));
  assert(!ok(16,"-8","8")&&!ok(22,"5","-2")&&!ok(29,"4","2"));
});

test("9231 FP2 5.4 · certify each root and the trigonometric condition with no extra or missing candidates",()=>{
  for(const key of Object.keys(fp2PolynomialAnglesLabs) as FP2PolynomialAnglesModel[]){
    const lab=fp2PolynomialAnglesLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof polynomialTrial>=polynomialTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="rational");
      assert((p.xStep??1)>0&&(p.yStep??1)>0);
      const pieces=curvePieces(p,p.at);
      assert(pieces.length>0);
      const breaks=[...(p.poles??[]),...(p.holes??[]).map(([x])=>x),...(p.breaks??[])];
      for(const x of breaks)assert.equal(p.at(x),null);
      for(const part of pieces){
        assert(part.every(([x,y],h)=>Number.isFinite(x)&&Number.isFinite(y)&&(!h||part[h-1][0]<x)));
        assert(!breaks.some(x=>x>=part[0][0]&&x<=part.at(-1)![0]));
      }
      for(const [x,y] of p.points??[]){
        const v=p.at(x);assert(v!==null);
        assert(Math.abs(v-y)<1e-7||Math.abs((p.second?.(x)??NaN)-y)<1e-7);
      }
      const roots=p.points!.map(v=>v[0]),{PI,cos,sin,tan}=Math;
      const near=(a:number,b:number,tol=1e-7)=>assert(Math.abs(a-b)<tol,[key,i,j,a,b].join(","));
      assert.equal(roots.length,key.endsWith("Deduce")?2:key.endsWith("Fifth")||key.endsWith("Reciprocal")?4:3);
      assert.equal(roots.length,new Set(roots.map(x=>x.toFixed(6))).size);
      near(roots[i-1],p.probe!);
      assert(report.endsWith("Polynomial value 0."));
      roots.forEach((x,k)=>{
        const row=table.rows[k],parts=row[1].split("π/"),a=Number(parts[0])*PI/Number(parts[1]);
        near(+row[2],x,.000051);
        if(key.endsWith("Cosine")){near(x,cos(a));near(cos(3*a),j ? -0.5 : 0.5)}
        else if(key.endsWith("Fifth")){near(x,j?sin(a):cos(a));near(j?sin(5*a):cos(5*a),0);assert(Math.abs(x)>.5)}
        else if(key.endsWith("Tangent")){near(x,tan(a));near(tan(3*a),j?-1:1);assert(Math.abs(1-3*x*x)>1e-6)}
        else if(key.endsWith("Reciprocal")){near(x*(j?sin(a):cos(a)),1);near(cos(4*a),0);assert(Math.abs(x)>1)}
        else{near(j?1/x:x,tan(a)**2);near(tan(5*a),0)}
      });
    }
  }
});
