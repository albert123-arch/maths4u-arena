import assert from "node:assert/strict";
import test from "node:test";
import {s2DensityMomentsDeck as deck} from "../src/lib/public-s2-density-mean-and-variance-deck";
import {momentTrial,s2DensityMomentsLabs,type S2DensityMomentsModel} from "../src/lib/public-s2-density-mean-and-variance-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 3.4 · Mean and variance from a density",()=>{
  checkAdvancedHour(deck,"s2","density-mean-and-variance",21,[
    "~\\int_0^1 3x^3\\,dx~","1/3","4/3",5,"The median","1/2","12/5","3/4,3/5",3,3,
    "1/12","1/20","3/20","0.236","-4/25",4,"1/3",6,"3/4",4,
    "-1/3","1/4","1/5","1/3","22/75","-1/2","Negative observations contribute to the mean","2/3","4/3","2/9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(3,"8/6")&&ok(8,"0.75","0.6"));
  assert(!ok(2,"2/3")&&!ok(15,"0.16")&&!ok(20,"-4"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 3.4 · check first and second moment integrals and squared loss",()=>{
  for(const key of Object.keys(s2DensityMomentsLabs) as S2DensityMomentsModel[]){
    const lab=s2DensityMomentsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=momentTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const integrate=(f:(x:number)=>number,a:number,b:number)=>{
        const step=(b-a)/400;
        let area=0;
        for(let h=0;h<=400;h++){
          area+=(h===0||h===400?1:h%2?4:2)*f(a+h*step);
        }
        return area*step/3;
      };
      for(let h=0;h<=16;h++){
        const t=momentTrial(key,[h,i,j,2]);
        const z=(x:number)=>t.kind==="scale"?t.a*x+t.b:x;
        const area=(g:(x:number)=>number)=>integrate(x=>g(x)*t.density(x),t.from,t.to);
        close(area(()=>1),1);
        close(area(z),t.mean);
        close(area(x=>z(x)**2),t.secondMoment);
        close(area(x=>(z(x)-t.mean)**2),t.variance);
        if(t.kind==="balance"){
          close(t.left,integrate(x=>(t.c-x)*t.density(x),t.from,t.c));
          close(t.right,integrate(x=>(x-t.c)*t.density(x),t.c,t.to));
          if(j)close(integrate(t.value,t.from,t.c)+integrate(t.value,t.c,t.to),t.left+t.right);
        }else if(t.kind==="scale"){
          close(t.series[h],t.mean);close(t.other[h],t.variance);
        }else{
          close(integrate(t.value,t.from,t.to),t.kind==="loss"?t.mse:
            t.kind==="power"?(j?t.secondMoment:t.mean):j?t.mean:1);
        }
      }
    }
  }

});
