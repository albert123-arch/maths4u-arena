import assert from "node:assert/strict";
import test from "node:test";
import {fp1RootsQuadraticDeck as deck} from "../src/lib/public-fp1-quadratic-roots-deck";
import {quadraticTrial,fp1RootsQuadraticLabs,type FP1RootsQuadraticModel} from "../src/lib/public-fp1-quadratic-roots-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FP1 1.1 · Quadratic equations",()=>{
  checkAdvancedHour(deck,"fp1","fp1_roots_coefficients",21,[
    [-2,3],[2,-8],-3,[-2,-12],-4,"-5/2","-3/2",3,"The roots are real and have opposite signs","7/4",
    3,[0,6],-7,[0,-4],[-5,-2],4,27,-15,[-8,8],2,
    0,8,[-4,13],-64,4,5,"A non-real conjugate pair","2/3",[-24,20],48
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"-2.5")&&ok(7,"-6/4")&&ok(10,"14/8")&&ok(28,"4/6"));
  assert(!ok(1,"3","-2")&&!ok(4,"-1","-6")&&!ok(6,"2.5")&&!ok(19,"8","-8")&&!ok(20,"1")&&!ok(24,"64"));
});

function read(x:string){
  const [p,q=1]=x.split("/").map(Number);
  return p/q;
}
test("9231 FP1 1.1 · compare plotted zeros with quadratic coefficients, including multiplicities and complex offsets",()=>{
  for(const key of Object.keys(fp1RootsQuadraticLabs) as FP1RootsQuadraticModel[]){
    const lab=fp1RootsQuadraticLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof quadraticTrial>=quadraticTrial(key,[i,j,2]),{panel:p,table,report}=trial;
      assert.equal(lab.result([i,j,2]),report);
      for(const tex of [trial.formula,trial.bridge])katex.renderToString(tex,{strict:"error",throwOnError:true});
      assert(table.rows.length>0);
      assert.equal(new Set(table.rows.map(r=>r[0])).size,table.rows.length);
      for(const r of table.rows){assert.equal(r.length,3);assert(r.every(Boolean))}
      if(p.kind==="plot"){
        assert.equal(p.actual.length,p.claim.length);assert(p.actual.length>=2);
        assert([...p.actual,...p.claim].every(Number.isFinite));assert(p.focus>=p.first&&p.focus<p.first+p.actual.length);
      }
      if(p.kind==="polynomial"){
        const [a,b,c]=p.coefficients,[r,t]=p.real;
        assert.equal(a,key==="fp1RootFactors"?1+j:1);
        for(const x of p.real)assert.equal(a*x*x+b*x+c,0);
        assert.equal(a*(r+t)+b,0);assert(a*r*t===c);
        assert.equal(b*b-4*a*c,a*a*(r-t)**2);
        assert.deepEqual(table.rows.map(row=>Number(row[2])),p.coefficients);
        if(key==="fp1RootFactors")assert.deepEqual(p.real,[-2,i]);
        else if(key==="fp1RootSeparation")assert.deepEqual(p.real,[(j?0:3)-i,(j?0:3)+i]);
        else assert.deepEqual(p.real,[2-i,2+i]);
      }else{
        assert(p.kind==="compare");
        if(key==="fp1RootSigns"){
          assert.equal(read(p.left[1])+(j?-i:i)/2,0);
          assert.equal(read(p.right[1]),-1.5);
          assert.equal(+table.rows[2][2],24+i*i);
        }else if(key==="fp1RootRatio"){
          const r:number=i*(2+j);assert.equal(p.match,i+r===12);
          assert.equal(+table.rows[i-1][2],i*r);assert.equal(+p.left[1],i+r);
        }else{
          assert.equal(key,"fp1RootConjugate");assert.equal(j,1);
          assert.equal(+table.rows[2][2],4+i*i);
          assert.equal(p.match,i===0);
          assert(report.includes("Discriminant = "+(-4*i*i)+"."));
        }
      }
    }
  }
});
