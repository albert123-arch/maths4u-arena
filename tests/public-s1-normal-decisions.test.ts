import assert from "node:assert/strict";
import test from "node:test";
import {s1NormalDecisionsDeck as deck} from "../src/lib/public-s1-normal-decisions-deck";
import {s1NormalDecisionsLabs,decisionTrial,type S1NormalDecisionsModel} from "../src/lib/public-s1-normal-decisions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

test("9709 S1 8.6 · reverse a batch, fit limits and test both sides of an integer decision",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_norm_mixed_inverse",21,[
    .9,.1,64.42,30,.81,"1.282",.92065,67,69,"The measured variable is continuous",
    .29522,"0.5033","0.4753",[.657,.6],.75,"It changes how likely each source is",
    "~1-0.8^n\\ge0.9~|~0.8^n\\le0.1~",11,14,22,19,"~(k-0.5-32)/4\\ge1.645~",40,24,26,
    "Reject the rule using the exact risk",72,66.41,.464,25
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"9/10")&&ok(14,".657","3/5")&&ok(15,"3/4")&&ok(29,"58/125"));
  assert(!ok(2,".095")&&!ok(5,"0.9")&&!ok(8,"66")&&!ok(12,"0.4753")&&!ok(14,".6",".657"));
  assert(!ok(18,"10")&&!ok(23,"39")&&!ok(24,"25")&&!ok(27,"73")&&!ok(30,"24"));
});

function cumulative(z:number){
  let v=.5;
  const h=z/1000;
  for(let i=0;i<1000;i++)v+=h*Math.exp(-.5*((i+.5)*h)**2)/Math.sqrt(2*Math.PI);
  return v;
}

test("Independent forward calculations recover every target and certify every threshold against its neighbour",()=>{
  const near=(x:number,y:number,tol=5e-7)=>assert(Math.abs(x-y)<tol,x+" vs "+y);
  for(const model of Object.keys(s1NormalDecisionsLabs) as S1NormalDecisionsModel[]){
    const fields=s1NormalDecisionsLabs[model].fields.slice(0,-1);
    function visit(args:number[]){
      if(args.length<fields.length){
        const [,lo,hi]=fields[args.length];
        for(let i=lo;i<=hi;i++)visit([...args,i]);
        return;
      }
      const d=decisionTrial(model,[...args,2]);
      if(d.kind==="inverse"){
        const left=cumulative(d.z);
        if(d.conditional){
          assert(d.z>d.given);
          near((1-left)/d.retained,d.target,2e-6);
        }else{
          near(d.anyHigh?1-left**d.index:left**d.index,d.target,2e-6);
          near((d.x-d.mean)/d.sd,d.z);
        }
      }else if(d.kind==="threshold"){
        const risk=(k:number)=>{
          const edge=k+(d.critical?(d.lower ? .5 : -.5):0);
          const left=cumulative((edge-d.mean)/d.sd);
          return d.lower?left:1-left**d.size;
        };
        assert(d.sd>0&&Math.abs(d.z)<=3.6);
        if(d.critical)assert(Math.min(d.n*d.p,d.n*(1-d.p))>5);
        near(risk(d.cutoff),d.probability,1e-6);
        assert(risk(d.best)<=d.target&&risk(d.best+(d.lower?1:-1))>d.target);
        assert(Math.abs(d.mean-d.best)<=d.high);
      }else if(d.kind==="mixture"){
        let allMiss=0;
        for(let mask=0;mask<2**d.n;mask++){
          let term=1;
          for(let bit=0;bit<d.n;bit++)term*=((mask>>bit)&1)?d.w*(1-d.a):(1-d.w)*(1-d.b);
          allMiss+=term;
        }
        near(1-allMiss,d.fresh);
        near(1-d.w*(1-d.a)**d.n-(1-d.w)*(1-d.b)**d.n,d.shared);
        assert(d.shared<=d.fresh+1e-12);
      }else{
        let sum=0;
        d.probabilities.forEach((v,n)=>{
          if(n)sum+=d.p*(1-d.p)**(n-1);
          near(sum,v);
        });
        assert(d.probabilities[d.first-1]<d.target&&d.probabilities[d.first]>=d.target);
      }
    }
    visit([]);
  }
});

test("The exact tail really does reverse the decision near the cap",()=>{
  let v=.8**100,total=0;
  for(let k=0;k<=100;k++){
    if(k>=25)total+=v;
    v*=((100-k)/(k+1))*.25;
  }
  const d=decisionTrial("s1CriticalCount",[5,7,0,2]);
  assert(d.kind==="threshold");
  assert.equal(total.toFixed(4),"0.1314");
  assert.equal(d.probability.toFixed(4),"0.1303");
  assert(total>d.target&&d.probability<d.target);
});
