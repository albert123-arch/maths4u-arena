import assert from "node:assert/strict";
import test from "node:test";
import {p1InequalitiesDeck as deck} from "../src/lib/public-p1-inequalities-deck";
import {p1InequalitiesLabs,signTrial,type P1InequalitiesModel} from "../src/lib/public-p1-inequalities-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

test("9709 P1 1.4 · exact zeros, interval signs and restricted inputs",()=>{
  checkAdvancedHour(deck,"p1","orig_quadratics_inequalities",21,[
    [-4,1.5],[-.5,1.5],"~x=-1\\pm2\\sqrt2~","~x=\\dfrac{-3\\pm\\sqrt{17}}4~",[-1,4],
    [-4,3],"~x\\le-1/2~ or ~x\\ge3~",[-1,4],"−2|0|3",1.5,"~x<-3~ or ~x>2~",
    "~2-\\sqrt3\\le x\\le2+\\sqrt3~",5,"~x<\\frac{1-\\sqrt7}3~ or ~x>\\frac{1+\\sqrt7}3~",[33,4],28,
    1.5,"All real x except −3","The minimum value is 3.|Every real x works.",0,"Every real x",
    [6,15],6,"~0\\le x<4~",[2,6],[1,2],5,[-2,1.5],[2,3,4],[1,-1]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"3/2","-4")&&ok(2,"-1/2","3/2")&&ok(28,"-2","3/2")&&ok(29,"4","2","3"));
  assert(!ok(5,"4")&&!ok(17,"3/0")&&!ok(23,"7")&&!ok(28,"1.5","-2")&&!ok(29,"2","2","4"));
});

test("Every interval and endpoint agrees with direct substitution in all five relations",()=>{
  for(const model of Object.keys(p1InequalitiesLabs) as P1InequalitiesModel[]){
    const lab=p1InequalitiesLabs[model];
    for(let card=1;card<=lab.fields[1][2];card++){
      for(let op=0;op<5;op++){
        const d=signTrial(model,[0,card,op,0,0]);
        const allowed=(n:number)=>[n===0,n<0,n<=0,n>0,n>=0][op];
        const poly=(x:number)=>d.a*x*x+d.b*x+d.c;
        assert.equal(d.roots.length,d.D<0?0:d.D===0?1:2);
        for(const r of d.roots){
          assert(Math.abs(r)<7&&Math.abs(poly(r))<1e-9);
          assert.equal(d.accepts(r),allowed(0));
        }
        for(let i=-108;i<=108;i++){
          const x=i/16;
          assert.equal(d.accepts(x),allowed(poly(x)));
          if(poly(x)!==0)assert.equal(d.intervals.find(({l,r})=>l<x&&x<r)?.on,allowed(poly(x)));
        }
        assert.deepEqual(d.kept,d.integers.filter(x=>allowed(poly(x))));
        for(let x=-6;x<=6;x++){
          const trial=signTrial(model,[x,card,op,1,0]);
          assert.equal(trial.on,d.kept.includes(x));
          assert.equal(trial.report,lab.result([x,card,op,1,2]));
        }
      }
    }
  }
});

test("Surd endpoints remain exact, with the correct order for negative leading coefficients",()=>{
  assert.deepEqual(signTrial("p1Surds",[0,3,3,0,0]).labels,["(1 − √7)/3","(1 + √7)/3"]);
  assert.deepEqual(signTrial("p1Surds",[0,4,4,0,0]).labels,["(−1 − √33)/4","(−1 + √33)/4"]);
  assert.deepEqual(signTrial("p1Zeros",[0,3,0,0,0]).labels,["−1 − 2√2","−1 + 2√2"]);
  assert.equal(signTrial("p1Touches",[0,7,2,0,0]).real,"x = −1");
  assert.equal(signTrial("p1Touches",[0,7,3,0,0]).real,"All real x except −1");
  assert.equal(signTrial("p1Touches",[0,7,4,0,0]).real,"All real x");
});
