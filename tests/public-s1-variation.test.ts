import assert from "node:assert/strict";
import test from "node:test";
import {s1VariationDeck as deck} from "../src/lib/public-s1-variation-deck";
import {variationTrial,s1VariationLabs,type S1VariationModel} from "../src/lib/public-s1-variation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 3.1 · quartiles, consistency and squared distances in raw data",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_var_raw_moments",21,[
    [7,2,8],[0,4],[0,0],"Their centres agree when measured by the mean.|Each list has deviations from its own mean summing to zero.",
    [3,13],[7,4],[8,0],[2,9,7],10.75,"Interquartile range",[2,4,6],[3.5,11.5],[5,4],[11,0],12,
    [20,5],"40/7",2.5,0,[16,8],[4.5,5.25],40,"The summary is impossible.",36,[4.5,42],"4|5",3,[4,4,9],[20,5],[8,4,2]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(9,"43/4")&&ok(12,"7/2","23/2")&&ok(17,"80/14")&&ok(18,"5/2")&&ok(21,"9/2","21/4"));
  assert(!ok(1,"7","1","4")&&!ok(2,"2","4")&&!ok(3,"0","9")&&!ok(5,"13","3"));
  assert(!ok(6,"8","4")&&!ok(7,"8","8")&&!ok(8,"1","9","8")&&!ok(9,"2.25"));
  assert(!ok(11,"1","4","7")&&!ok(12,"4","9")&&!ok(13,"5","6")&&!ok(14,"11","11")&&!ok(15,"9"));
  assert(!ok(16,"20","20/3")&&!ok(17,"10")&&!ok(18,"6.25")&&!ok(19,"1")&&!ok(20,"4","2"));
  assert(!ok(21,"4.5","25.5")&&!ok(22,"40/7")&&!ok(24,"20")&&!ok(25,"4","44")&&!ok(27,"-3"));
  assert(!ok(28,"4","9","4")&&!ok(29,"56","14")&&!ok(30,"8","2","4"));
});

test("Check every split by position, the two variance formulae and the reference identity",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(s1VariationLabs) as S1VariationModel[]){
    const {fields,result}=s1VariationLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=variationTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const sorted=[...t.raw].sort((x,y)=>x-y);
      assert.deepEqual(t.values,sorted);
      const middle=(i:number)=>(sorted[Math.floor(i)]+sorted[Math.ceil(i)])/2;
      const pos=(Math.floor(t.n/2)-1)/2;
      assert.equal(t.q1,middle(pos));
      assert.equal(t.q2,middle((t.n-1)/2));
      assert.equal(t.q3,middle(t.n-1-pos));
      assert(t.range>=t.iqr&&t.iqr>=0);
      assert.equal(t.range,Math.max(...t.raw)-Math.min(...t.raw));
      near(t.sd*t.sd,t.squares/t.n-(t.sum/t.n)**2);
      near(t.trial,t.centred+t.penalty);
      near(t.distance(n),t.squares-2*n*t.sum+t.n*n*n);
      assert.equal(t.sd===0,t.range===0);
      if(t.same){
        near(t.mean,t.centre);
        near(t.sd,n);
        near(t.fixed.reduce((s,x)=>s+(x-t.mean)**2,0)/4,c*c);
      }
    }
  }
});
