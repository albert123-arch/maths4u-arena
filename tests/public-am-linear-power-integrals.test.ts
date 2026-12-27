import assert from "node:assert/strict";
import test from "node:test";
import {amLinearPowerIntegralsDeck as deck} from "../src/lib/public-am-linear-power-integrals-deck";
import {amLinearPowerIntegralsLabs,bracketFit,bracketGraph,bracketRule,innerTrial,multiplierTrial} from "../src/lib/public-am-linear-power-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-8)=>assert(Math.abs(x-y)<eps,x+" against "+y);
const numberOf=(s:string)=>{
  const [n,d=1]=s.split("/").map(Number);
  return n/d;
};
test("0606 14.12a · undo an inner factor, test the domain and recover a curve",()=>{
  checkAdditionalHour(deck,"int-linear-power",21,[
    [.125,4],"5,2/3","~-\\tfrac34(4x+3)^3+C~","3/5","1/18",[-3,-1],"~(1-2x)^4+C~",-5,[24,48],[2,-2],
    [-3,-.5],[2,-2],"~2\\ln(2-5x)+C~|~2\\ln\\lvert5x-2\\rvert+C~","-21/16","The value is not determined.",
    "2/9,3/2","~5\\sqrt{2x-1}+C,\\ x>1/2~",[-1,2.5],-4,[3,3],[-3,2],[3,30],-29,"10/3",7,"~3-2\\sqrt{5-2x}~",
    [3,2],[.375,6],[1,-.75],[-2,-2.5]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(1,"2/16","4")&&ok(2,"5","4/6")&&ok(14,"-42/32")&&ok(16,"4/18","6/4"));
  assert(!ok(2,"5","0.667")&&!ok(16,"2/9")&&!ok(24,"10/0"));
  for(const [n,...a] of [[1,.25,4],[2,5,2],[4,0],[5,1/6],[6,3,1],[8,5],[9,24,24],[10,-2,2],
    [11,3,-.5],[12,-2,-2],[14,21/16],[16,.5,1.5],[18,1,2.5],[19,4],[20,-3,3],[21,3,2],[22,4,31],[23,-25],
    [24,3.33],[25,8],[27,3,0],[28,1.5,6],[29,-1,-.75],[30,-2,-1.5]])assert(!ok(n,...a.map(String)));
});

test("Both factors invert differentiation, including flat and falling brackets",()=>{
  for(let i=1;i<=amLinearPowerIntegralsLabs.amBracketMatch.fields[1][2];i++){
    for(let k=-12;k<=12;k++){
      const d=multiplierTrial([k,i,2]);
      close(numberOf(d.trial)*d.a*numberOf(d.next),k);
      assert.equal(d.report.endsWith("match"),k===d.w);
      if(k===d.w)assert.equal(d.trial,d.coefficient);
    }
  }
  for(let i=1;i<=amLinearPowerIntegralsLabs.amSubstituteSlope.fields[1][2];i++){
    for(let k=-5;k<=5;k++){
      const d=innerTrial([k,i,2]);
      if(k)close(numberOf(d.coefficient)*(d.p+1)*k,d.w);
      else close(d.fn(2)!,2*d.w*d.b**d.p);
      for(const t of [-1,0,.75])close((d.fn(t+1e-5)!-d.fn(t-1e-5)!)/2e-5,d.slope(t)!,2e-5);
    }
  }
  assert.equal(bracketRule([-3,5,7,5,-9]).coefficient,"5/4");
  assert.equal(bracketRule([2,1,-2,2,9]).primitive,"\\frac{9}{2}\\ln|2x+1|");
});

test("Plots avoid missing inputs and preserve the derivative under vertical translation",()=>{
  for(const model of ["amInverseBracket","amRootBracket"] as const){
    for(let i=1;i<=amLinearPowerIntegralsLabs[model].fields[1][2];i++){
      for(let k=-4;k<=4;k++){
        const d=bracketGraph(model,[k,i,-2,2]);
        close(d.x,numberOf(d.input.replace("−","-")));
        close(d.u,Math.sign(d.a)*k/2);
        const missing=(d.u===0&&d.p<0)||(d.u<0&&d.q===2);
        assert.equal(d.height===null,missing);assert.equal(d.gradient===null,missing);
        if(missing)continue;
        const raised=bracketGraph(model,[k,i,1,2]);
        close(raised.height!-d.height!,3);close(raised.gradient!,d.gradient!);
        assert(Math.abs(d.height!)<=d.top+1e-8&&Math.abs(d.gradient!)<=d.bottom+1e-8);
        if(!d.u){assert.equal(!!d.note,d.q===2);continue;}
        close((d.fn(d.x+1e-6)!-d.fn(d.x-1e-6)!)/2e-6,d.gradient!,1e-5);
      }
    }
  }
  for(let i=1;i<=amLinearPowerIntegralsLabs.amFitBracket.fields[1][2];i++){
    for(let k=-6;k<=6;k++){
      const d=bracketFit([k,i,2]);
      close(d.height,d.fn(d.start));close(d.result,d.fn(d.end));
      assert.equal(d.k===d.need,d.height===d.y);
      for(let j=0;j<=32;j++){
        const t=d.left+j*(d.right-d.left)/32;
        assert(Math.abs(d.fn(t))<=d.limit);
        close((d.fn(t+1e-5)-d.fn(t-1e-5))/2e-5,d.slope(t)!,1e-6);
      }
    }
  }
});

test("Each question opens at the intended bracket, side or given point",()=>{
  const v=(n:number)=>deck.fullLesson[n-1].seed;
  const mult=(n:number)=>multiplierTrial(v(n));
  assert.deepEqual([1,2,3,4,5,28].map(n=>mult(n).coefficient),["1/8","2/3","-3/4","3/5","1/18","3/8"]);
  assert.equal(mult(2).trial,"1/3");
  const slope=(n:number)=>innerTrial(v(n));
  assert.deepEqual([6,7,8,9,10].map(n=>slope(n).coefficient),["-1","1","1/5","24","2"]);
  const inv=(n:number)=>bracketGraph("amInverseBracket",v(n));
  assert.deepEqual([11,12,13,14,15,29].map(n=>inv(n).coefficient),["-3","2","2","3/2","1/2","1"]);
  assert(inv(13).log&&inv(13).u<0);close(inv(14).fn(2.5)!-inv(14).fn(2)!,-21/16);close(inv(15).mid,.5);
  const root=(n:number)=>bracketGraph("amRootBracket",v(n));
  assert.deepEqual([16,17,18,19,20,21].map(n=>root(n).coefficient),["2/9","5","-1","-4","3","-3"]);
  close(root(20).fn(-1)!,3);close(root(20).fn(0)!,3);close(root(21).gradient!,2);
  for(const [n,c,y] of [[22,3,30],[23,-2,-29],[24,4,10/3],[25,-1,7],[26,3,-1],[27,2,3],[30,-2,-2.5]]){
    const d=bracketFit(v(n));
    close(d.need,c);close(d.result-d.k+c,y);
  }
});
