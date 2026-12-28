import assert from "node:assert/strict";
import test from "node:test";
import {p1AccumulationDeck as deck} from "../src/lib/public-p1-accumulation-deck";
import {accumulationTrial,p1AccumulationLabs,type P1AccumulationModel} from "../src/lib/public-p1-accumulation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 8.5 · independent constants, cancelling parameters and net change",()=>{
  checkAdvancedHour(deck,"p1","orig_integration_accumulation",21,[
    [2,-3],[11,10],"~Ax~",[2,6],0,[-3,6],[4,5],"~f'(x)=4-2x~|~f(0)=1~|The stationary point is a maximum.",
    "The first derivative changes from negative to positive.",[0,5],[-2,1],2,[1,4],[7,3],0,
    3,-3,3,"Every real value of k.","No real k works.",[8,18],[3,17],8,[9,4],"~0<t<2~|~4<t<6~",6,[18,6],"9/2",[-3,0],[-3,12]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(5,"0")&&ok(11,"-4/2","1")&&ok(28,"4.5")&&ok(30,"-6/2","12"));
  assert(!ok(1,"-3","2")&&!ok(2,"10","11")&&!ok(4,"2","2")&&!ok(5,"6")&&!ok(6,"-3","4"));
  assert(!ok(7,"-4","5")&&!ok(10,"2","1")&&!ok(11,"2","1")&&!ok(12,"4")&&!ok(13,"4","1"));
  assert(!ok(14,"3","3")&&!ok(15,"2")&&!ok(16,"5")&&!ok(17,"3")&&!ok(18,"1.5"));
  assert(!ok(21,"8","8")&&!ok(22,"3","9")&&!ok(23,"-4")&&!ok(24,"9","-4")&&!ok(26,"3"));
  assert(!ok(27,"38/3","2")&&!ok(28,"9/4")&&!ok(29,"0","-2")&&!ok(30,"3","18"));
});

test("Check both integrations, every possible target and each signed rate segment",()=>{
  const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-6,a+" vs "+b);
  const slope=(f:(z:number)=>number,z:number)=>(f(z+1e-5)-f(z-1e-5))/2e-5;
  for(const model of Object.keys(p1AccumulationLabs) as P1AccumulationModel[]){
    const {fields,result}=p1AccumulationLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=accumulationTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.parameter){
        const val=(z:number)=>[2*z+4,26+2*z,13*z/3,12,2*z][k-1];
        near(t.total,val(n));
        if(k===4){
          assert.equal(t.solution,null);
          assert.equal(t.outcome,c===12?"Every k works":"No solution");
        }else near(val(t.solution!),c);
      }else if(t.rate){
        let gain=0,loss=0;
        const f=t.flux.rate;
        for(let j=0;j<n;j++){
          const v=(f(j/2)+4*f(j/2+.25)+f(j/2+.5))/12;
          if(v>0)gain+=v;else loss-=v;
        }
        near(t.increase,gain);
        near(t.loss,loss);
        near(t.level,c+gain-loss);
        near(slope(t.flux.F,t.x),f(t.x));
      }else{
        near(slope(t.height,t.x),t.slope(t.x));
        near(slope(t.slope,t.x),t.second(t.x));
        if(t.initial){near(t.slope(0),k-5);near(t.height(0),c)}
        else if(t.turn){near(t.slope(t.h),0);near(t.height(t.h),c)}
        else{near(t.height(t.l),t.y0);near(t.height(t.r),c)}
      }
    }
  }
});
