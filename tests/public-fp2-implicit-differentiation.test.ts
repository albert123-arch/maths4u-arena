import assert from "node:assert/strict";
import test from "node:test";
import {fp2ImplicitProductsDeck as deck} from "../src/lib/public-fp2-implicit-differentiation-deck";
import {implicitTrial,fp2ImplicitProductsLabs,type FP2ImplicitProductsModel} from "../src/lib/public-fp2-implicit-differentiation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP2 3.1 · Implicit differentiation and product rules",()=>{
  checkAdvancedHour(deck,"fp2","fp2_differentiation_implicit",21,[
    "~2yy'~",0,"1/2","~x=-4~","-4/9,4/9",-4,-1,"-4/3","-1/8","1/2",6,0,4,"-2/11",-2,
    "1/2","~x=0~",0,"1/3","-1/2",1,-2,-2,3,"~y=0~",[4,4],"-1/3",-1,"-1/2","-1/3"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"2/4")&&ok(5,"-8/18","8/18")&&ok(27,"-2/6"));
  assert(!ok(1,"~2y~")&&!ok(4,"~y=0~")&&!ok(9,"-1/4")&&!ok(13,"0")&&!ok(17,"~y=0~")&&!ok(23,"2"));
});

test("9231 FP2 3.1 · test every locus, implicit differential, vertical tangent and normal direction",()=>{
  for(const key of Object.keys(fp2ImplicitProductsLabs) as FP2ImplicitProductsModel[]){
    const lab=fp2ImplicitProductsLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof implicitTrial>=implicitTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      assert(p.kind==="tangentPlot");
      const {paths,tangent,normal,point:[x,y],velocity:[dx,dy]}=p;
      const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7,[key,i,j,a,b].join(","));
      assert(paths.length&&Math.abs(x)<=5&&Math.abs(y)<=5);
      assert(Math.hypot(dx,dy)>1e-9);
      for(const [a,b] of tangent)near((a-x)*dy,(b-y)*dx);
      for(const [a,b] of normal??[])near((a-x)*dx+(b-y)*dy,0);
      for(const path of paths){
        assert(path.length>10);assert(path.flat().every(Number.isFinite));
      }
      if(p.local){
        const [[a,b],,[c,d]]=[p.local[39],p.local[40],p.local[41]];
        near((d-b)/(c-a),dy/dx);
        near(p.local[40][0],x);near(p.local[40][1],y);
      }
      assert.equal(report.includes("Vertical."),dx===0);
      assert.equal(!!normal,key==="fp2ImplicitNormal"&&!!j);
      const F=(u:number,v:number)=>{
        if(key==="fp2ImplicitSquare")return u*u+(j?4:1)*v*v-16;
        if(key==="fp2ImplicitProduct")return u*v-4;
        if(key==="fp2ImplicitTilt")return u*u+u*v+v*v-12;
        if(key==="fp2ImplicitExp")return Math.exp(v)+(j?-1:1)*v-u-1;
        return v*v-4*u;
      };
      for(const [u,v] of paths.flat())near(F(u,v),0);
      near(F(x,y),0);
      const h=1e-5;
      near((F(x+h*dx,y+h*dy)-F(x-h*dx,y-h*dy))/(2*h),0);
    }
  }
});
