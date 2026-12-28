import assert from "node:assert/strict";
import test from "node:test";
import {s1FrequencySynthesisDeck as deck} from "../src/lib/public-s1-frequency-synthesis-deck";
import {frequencySynthesisTrial,s1FrequencySynthesisLabs,type S1FrequencySynthesisModel} from "../src/lib/public-s1-frequency-synthesis-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 3.5 · exact and grouped spread, upper tails, hidden variation and missing frequencies",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_var_frequency_synthesis",21,[
    [40,236],"9/2",8,"43/8,351/64","The sum increases by 30.|The square-sum increases by 180.",
    [8,12,20],10,[5120,28],5.29,"20/3,170/9",5,[15,10],"40/3",70,"27/40",[8,16],[20,16],3,
    "The class counts stay fixed.|The mean remains 8.|The actual SD rises to 7.",[12,27],
    [36,200],[12,80],4,[4,8],[3,9],"No real pair is possible.",7,[28,16],[5,7],
    "The midpoint mean is 8.|The midpoint SD is 4."
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"4.5")&&ok(4,"5.375","5.484375")&&ok(13,"80/6")&&ok(15,"0.675"));
  assert(!ok(1,"40","672")&&!ok(2,"36")&&!ok(3,"12")&&!ok(4,"5","9/2"));
  assert(!ok(6,"2","2","2")&&!ok(7,"8")&&!ok(8,"5120","128")&&!ok(9,"5.3")&&!ok(9,"5.290"));
  assert(!ok(10,"10","28")&&!ok(11,"10")&&!ok(12,"30","20")&&!ok(13,"5")&&!ok(14,"28"));
  assert(!ok(15,"31/40")&&!ok(16,"8","4")&&!ok(17,"16","16")&&!ok(18,"15")&&!ok(20,"12","12"));
  assert(!ok(21,"36","38")&&!ok(22,"12","40")&&!ok(23,"16")&&!ok(24,"5","7"));
  assert(!ok(25,"6","18")&&!ok(27,"5")&&!ok(28,"28","4")&&!ok(29,"4","8"));
});

test("Reconstruct areas, invert the cumulative graph, test possible raw lists and enumerate unknowns",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8);
  for(const model of Object.keys(s1FrequencySynthesisLabs) as S1FrequencySynthesisModel[]){
    const {fields,result}=s1FrequencySynthesisLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let step=l;step<=h;step++){
      const v=[step,k,c,2],t=frequencySynthesisTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.exact||t.area){
        const counts=t.exact?[2,step,2+c]:t.density.map((d,i)=>d*(t.edges[i+1]-t.edges[i]));
        const sum=(p:number)=>counts.reduce((s,n,i)=>s+n*t.xs[i]**p,0);
        near(sum(0),t.totals.n);
        near(sum(1),t.totals.sum);
        near(sum(2),t.totals.squares);
        near(sum(2)/sum(0)-(sum(1)/sum(0))**2,t.totals.variance);
      }
      if(t.tail){
        const count=t.density.reduce((s,d,i)=>s+d*Math.min(t.width[i],Math.max(0,t.value-t.edges[i])),0);
        near(t.totals.n,40);
        near(c?40-count:count,step);
        assert(t.part>=0&&t.part<=1);
      }
      if(t.hidden){
        assert.equal(t.actual.filter(x=>x<8).length,2*k);
        assert(t.actual.every(x=>x>=0&&x<16));
        const p=k/4;
        near(t.mid.variance,p*(1-p)*64);
        near(t.raw.variance,c===0?t.mid.variance+step**2:p*(1-p)*(8+(c===1?-2:2)*step)**2);
      }
      if(t.missing){
        near(t.attempt.sum,24+12*c);
        near(t.target.squares,120+c*(72+2*k*k));
        near(t.gap,2*c*((6-step)**2-k*k));
        assert.equal(t.gap===0,step===6-k);
      }
    }
  }
});
