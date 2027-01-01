import assert from "node:assert/strict";
import test from "node:test";
import {s2InfiniteIntervalDeck as deck} from "../src/lib/public-s2-densities-on-an-infinite-interval-deck";
import {infiniteTrial,s2InfiniteIntervalLabs,type S2InfiniteIntervalModel} from "../src/lib/public-s2-densities-on-an-infinite-interval-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9709 S2 3.5 · Densities on an infinite interval",()=>{
  checkAdvancedHour(deck,"s2","densities-on-an-infinite-interval",21,[
    "~1-1/b~",2,8,7,"No, the integral grows without bound","1/9","5/36","7/8","1/8","1/4",
    2,10,2,"1.414",80,"3/2",3,"3/4","~2\\ln b~",3,
    3,"0.0498","0.6321","0.3181","1.386",4,"0.1353",3,3,2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(7,"10/72")&&ok(16,"1.5")&&ok(22,"0.0498"));
  assert(!ok(7,"1/36")&&!ok(15,"0.8")&&!ok(22,"0.049"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9709 S2 3.5 · check tail limits and partial moments by quadrature",()=>{
  for(const key of Object.keys(s2InfiniteIntervalLabs) as S2InfiniteIntervalModel[]){
    const lab=s2InfiniteIntervalLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=infiniteTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      const integrate=(f:(x:number)=>number,a:number,b:number)=>{
        const step=(b-a)/2000;
        let area=0;
        for(let h=0;h<=2000;h++){
          area+=(h===0||h===2000?1:h%2?4:2)*f(a+h*step);
        }
        return area*step/3;
      };
      for(let h=0;h<=16;h++){
        const t=infiniteTrial(key,[h,i,j,2]);
        const density=(x:number)=>t.value(x)/x**t.weight;
        const area=integrate(density,t.from,t.cut);
        close(area,t.left);
        close(1-area,t.right);
        close(integrate(density,t.cut,t.upper),t.interval);
        if(t.kind==="moment"){
          close(integrate(t.value,t.from,t.cut),t.partial);
          if(i&&j){
            assert.equal(t.whole,null);
            close(integrate(t.value,1,4),integrate(t.value,4,16));
          }else{
            assert(t.whole!==null);
            close(integrate(t.value,1,4)/(1-4**(t.weight-t.power)),t.whole);
          }
        }else if(t.kind==="percentile"){
          close(area,t.target);close(t.focus,j?1-area:area);
        }else if(t.kind==="decay"){
          close(t.right,Math.exp(-t.rate*t.cut));close(t.focus,j?1-area:area);
        }else if(t.kind==="tails")close(t.focus,t.interval);
        else close(t.focus,area);
        close(integrate(density,t.from,t.to)+t.tail(t.to),1);
      }
    }
  }

});
