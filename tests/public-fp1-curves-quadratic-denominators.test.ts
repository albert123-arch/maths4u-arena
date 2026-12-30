import assert from "node:assert/strict";
import test from "node:test";
import {fp1RationalQuadraticDeck as deck} from "../src/lib/public-fp1-curves-quadratic-denominators-deck";
import {quadraticCurveTrial,fp1RationalQuadraticLabs,type FP1RationalQuadraticModel} from "../src/lib/public-fp1-curves-quadratic-denominators-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import {curvePieces} from "../src/lib/public-fp1-rational";
import katex from "katex";


test("9231 FP1 2.4 · Curves with quadratic denominators",()=>{
  checkAdvancedHour(deck,"fp1","fp1_rational_quadratic",21,[
    [2,3],1,-40,9,-1,-1,[-2,2],-1,"It decreases on every interval","Negative infinity",
    [8,8],-4,-4,2,"The line of height one with the origin input excluded",[-2,2],[3,1],-1,"1/2","Half-turn about the origin",
    [1,2],"9/4",2,"1/3",2,-1,"9/4",-3,1,[-1,-1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(19,"0.5")&&ok(22,"2.25")&&ok(24,"2/6"));
  assert(!ok(1,"3","2")&&!ok(4,"-9")&&!ok(7,"2","-2")&&!ok(8,"1")&&!ok(11,"-8","8")&&!ok(17,"1","3")&&!ok(23,"-2")&&!ok(30,"1","1"));
});

test("9231 FP1 2.4 · verify disconnected pieces, pole orders, crossings and stationary heights",()=>{
  for(const key of Object.keys(fp1RationalQuadraticLabs) as FP1RationalQuadraticModel[]){
    const lab=fp1RationalQuadraticLabs[key],[[,lo,hi,step],[,low,high,by]]=lab.fields;
    for(let i:number=lo;i<=hi;i+=step)for(let j:number=low;j<=high;j+=by){
      const trial:ReturnType<typeof quadraticCurveTrial>=quadraticCurveTrial(key,[i,j,2]),{panel:p,table,report}=trial;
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
      const poles=p.poles??[];
      const grad=(x:number)=>(p.at(x+.00001)!-p.at(x-.00001)!)/.00002;
      if(key==="fp1RatPoleCount"){
        assert.equal(poles.length,i>0?0:i===0?1:2);
        for(const a of poles)assert(Math.abs(a*a+i)<1e-9);
        assert.equal(pieces.length,poles.length+1);
        assert(Math.abs(p.at(3)!*(9+i)-(j?-3:3))<1e-9);
      }else if(key==="fp1RatMiddle"){
        assert.equal(pieces.length,3);
        assert(Math.abs(grad(0)+(j?i/4:0))<1e-7);
        assert.equal(grad(-1)>0,!j);assert(grad(1)<0);
      }else if(key==="fp1RatOrder"){
        assert.equal(pieces.length,2);
        assert.equal(p.at(i-.25),j?-8:32);
        assert.equal(p.at(i+.25),j?8:32);
      }else if(key==="fp1RatSmooth"){
        assert.equal(pieces.length,1);
        const h=j?-i:i;
        assert.equal(p.at(h),1);assert.equal(p.at(-h),-1);
        assert(grad(h-.1)>0&&grad(h+.1)<0);
        assert(grad(-h-.1)<0&&grad(-h+.1)>0);
      }else{
        if(Math.abs(i)===2){
          assert.deepEqual(poles,[-i]);assert.equal(p.holes?.[0][1],2+(j?-1:1)/(2*i));
        }else{
          assert.equal(p.at(i),2);assert.equal(poles.length,2);
          assert((p.at(i-.01)!-2)*(p.at(i+.01)!-2)<0);
        }
      }
    }
  }
});
