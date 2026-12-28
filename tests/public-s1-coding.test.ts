import assert from "node:assert/strict";
import test from "node:test";
import {s1CodingDeck as deck} from "../src/lib/public-s1-coding-deck";
import {codingTrial,s1CodingLabs,type S1CodingModel} from "../src/lib/public-s1-coding-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 2.2 · inverse codes, negative scale and separate moment equations",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_ct_coding",21,[
    [80,16],38.5,-9,"Range|Standard deviation|Interquartile range",54,24,[18,18],[1290,64.5],[12,3],4,
    [15,6],[0,28],[21,27,36],[-2,2],-2,5,[8,164],13,"The totals cannot both be correct.",48.5,
    21,[3,9],[5,9],[8,1],6,"No real pair fits.",[-2,6],[20,12],[8,16],[4,12]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"77/2")&&ok(8,"1290","129/2")&&ok(14,"-4/2","2")&&ok(27,"-2","6"));
  assert(!ok(1,"20","4")&&!ok(2,"41.5")&&!ok(3,"-1")&&!ok(5,"49.2")&&!ok(6,"48")&&!ok(7,"18","6"));
  assert(!ok(8,"150","7.5")&&!ok(9,"12","-2")&&!ok(10,".25")&&!ok(11,"15","-6")&&!ok(12,"28","0"));
  assert(!ok(13,"36","27","21")&&!ok(14,"2")&&!ok(15,"2")&&!ok(16,"-5")&&!ok(17,"8","44")&&!ok(18,"6"));
  assert(!ok(20,"51.5")&&!ok(21,"42")&&!ok(22,"9","3")&&!ok(23,"7","7")&&!ok(24,"1","8")&&!ok(25,"12"));
  assert(!ok(27,"2","6")&&!ok(28,"20","36")&&!ok(29,"8","-16")&&!ok(30,"4","8"));
});

test("Invert all coded values and compare scaled moments, origin gaps and feasible pairs",()=>{
  const near=(u:number,w:number)=>assert(Math.abs(u-w)<1e-7);
  for(const model of Object.keys(s1CodingLabs) as S1CodingModel[]){
    const {fields,result}=s1CodingLabs[model],[[,l,h],,[,a,b]]=fields;
    for(let k=1;k<=3;k++)for(let c=a;c<=b;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=codingTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.pair){
        assert.equal(t.small+t.large,t.total);
        assert.equal(2*t.trial-t.total**2,(t.small-t.large)**2);
        assert.equal(t.hit,Math.abs(t.small-t.large)===2*c);
        assert.equal(t.verdict==="Both totals match",n===k+4-c);
      }else if(t.origins){
        assert.equal(t.sumA,t.sample.reduce((s,x)=>s+x-20,0));
        assert.equal(t.sumB,t.sample.reduce((s,x)=>s+x-20-c,0));
        assert.equal((t.sumA-t.sumB)/c,n);
      }else{
        assert.deepEqual(t.x.map(x=>(x-t.a)/t.b+0),t.u);
        near(t.X.sum,t.X.n*t.a+t.b*t.U.sum);
        near(t.X.variance,t.X.squares/t.X.n-t.X.mean**2);
        near(t.X.sd,Math.abs(t.b)*t.U.sd);
        near(t.X.variance,t.b**2*t.U.variance);
        assert.equal(Math.min(...t.x),t.a+t.b*(t.reverse?Math.max(...t.u):Math.min(...t.u)));
      }
    }
  }
});
