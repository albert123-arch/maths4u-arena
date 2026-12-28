import assert from "node:assert/strict";
import test from "node:test";
import {p1OptimisationDeck as deck} from "../src/lib/public-p1-optimisation-deck";
import {optimumTrial,p1OptimisationLabs,type P1OptimisationModel} from "../src/lib/public-p1-optimisation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 7.5 · feasible designs and the two conditions at a stationary point",()=>{
  checkAdvancedHour(deck,"p1","orig_differentiation_optimisation",21,[
    "~A=x(36-3x),\\ 0<x<12~",[6,18],144,144,[6,9,54],[5,70],
    "The minimum is 40.|There is no maximum.|The least upper bound is 70.",[40,70],"~40<A\\le72~",[54,72],
    [4,6],24,"~(8,4)~",26,"~mx=2y~|~x^2=2S/m~|The second derivative is positive.",
    [-1,0],[0,7],"~(2,0)~",12,"The graph is horizontal.|Every real input has zero gradient.|The only output is 3.",
    [-3,7],[-12,-13],[-2,28],"It rises on both sides of the stationary point.",[9,-14],32,
    "~(-1,3)~ and ~(1,-1)~",[4,48],[1,-1],[-12,19,35]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(16,"0","-1")&&ok(30,"-24/2","19","35"));
  assert(!ok(2,"18","6")&&!ok(3,"576")&&!ok(4,"72")&&!ok(5,"6","18","108")&&!ok(6,"6","72"));
  assert(!ok(8,"70","40")&&!ok(10,"54","70")&&!ok(11,"-4","-6")&&!ok(12,"3")&&!ok(14,"24"));
  assert(!ok(16,"-1")&&!ok(17,"-1","-1")&&!ok(19,"-6")&&!ok(21,"3","7")&&!ok(22,"-12","19"));
  assert(!ok(23,"2","-4")&&!ok(25,"9","4")&&!ok(26,"-32")&&!ok(28,"4","12"));
  assert(!ok(29,"3","3")&&!ok(30,"-12","19","-2"));
});

test("Check objective bounds, open domains and every transformed or recovered cubic",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-6,a+" vs "+b);
  for(const model of Object.keys(p1OptimisationLabs) as P1OptimisationModel[]){
    const {fields,result}=p1OptimisationLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=optimumTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      near((t.value(t.x+1e-5)-t.value(t.x-1e-5))/2e-5,t.gradient);
      if(t.fence){
        near(t.vertical*t.x+t.horizontal*t.other,t.budget);
        near(t.y,t.x*t.other);
        near(t.bound,t.budget**2/(4*t.horizontal*t.vertical));
        assert.equal(t.valid(t.x),n>0&&n<12);
        assert.equal(t.y===t.bound,n===6);
      }else if(t.limit){
        let top=-1;
        for(let i=0;i<=96;i++)if(t.valid(i/8))top=Math.max(top,t.value(i/8));
        near(t.bound,Math.max(...[t.low,t.high,6].filter(z=>z>=t.low&&z<=t.high).map(t.value)));
        assert.equal(t.attained,t.bound===top);
        assert.equal(t.valid(t.low),c%2===0);
        assert.equal(t.valid(t.high),c<2);
      }else if(t.cost){
        near(t.x*t.other,t.area);
        near(t.slope(t.where),0);
        near(t.price*t.where,2*t.area/t.where);
        near(t.y-t.bound,(Math.sqrt(t.price*t.x)-Math.sqrt(2*t.other))**2);
      }else if(t.map&&t.a===0){
        assert.equal(t.y,t.d);
        near(t.gradient,0);
      }else{
        if(t.map){
          near(t.value((-1-t.c)/t.b),2*t.a+t.d);
          near(t.value((1-t.c)/t.b),-2*t.a+t.d);
        }else{
          near(t.value(t.h),t.height);
          near(t.slope(t.h),0);
          near(t.value(-t.h)-t.height,4*t.h**3);
        }
        for(const z of t.stationary){
          near(t.slope(z),0);
          const y=t.value(z),l=t.value(z-.01),r=t.value(z+.01);
          assert.equal(t.kind(z),l>y&&r>y?"min":l<y&&r<y?"max":"neither");
        }
      }
    }
  }
});
