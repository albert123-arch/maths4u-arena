import assert from "node:assert/strict";
import test from "node:test";
import {p1StationaryDeck as deck} from "../src/lib/public-p1-stationary-deck";
import {stationaryTrial,p1StationaryLabs,type P1StationaryModel} from "../src/lib/public-p1-stationary-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 7.3 · sign charts, complete stationary points and attainable bounds",()=>{
  checkAdvancedHour(deck,"p1","orig_differentiation_curve_behaviour",21,[
    [-1,1],"~-1<x<1~",[-12,24],"~-2~|~0~|~1~",0,[3,-1],[-1,11,2,-16],[6,2],[-2,0,2],0,
    [-18,18],"Local minimum at ~x=-2~.|Local maximum at ~x=0~.|Local minimum at ~x=2~.","A maximum",
    "The gradient is zero.|The derivative is positive on both sides.|There is no local extremum.",[-1,2],[-2,2],
    "~-2<x<0~|~0<x<2~",[2,4],[0,2],"Each branch is rising.|There are no stationary points.|Zero is excluded.",
    [3,12],"~[3,12)~",[7,16],"~[-1,3]~","~(3,7]~","~[-6,12)~",
    "The minimum is ~-16~.|Values approach 11.|There is no greatest value.",4,[1,3],"~[2,3)~"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(1,"1","-1")&&ok(9,"2","-2","0")&&ok(19,"2","0")&&ok(28,"8/2"));
  assert(!ok(1,"1")&&!ok(3,"-12","-24")&&!ok(6,"0","0")&&!ok(7,"2","-16","-1","11"));
  assert(!ok(8,"3","-1")&&!ok(9,"-2","2")&&!ok(11,"-18","-18")&&!ok(15,"1","2"));
  assert(!ok(16,"-2","0","2")&&!ok(18,"-2","-4")&&!ok(19,"1","2")&&!ok(21,"4","12")&&!ok(23,"7","7"));
  assert(!ok(28,"-4")&&!ok(29,"-3","-5"));
});

test("Classify with nearby values and check inclusion against the complete half-step grid",()=>{
  const diff=(f:(x:number)=>number,z:number)=>(f(z+1e-5)-f(z-1e-5))/2e-5;
  for(const model of Object.keys(p1StationaryLabs) as P1StationaryModel[]){
    const {fields,result}=p1StationaryLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=stationaryTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.valid){
        assert(Math.abs(diff(t.value,t.x)-t.m!)<1e-5);
        assert(Math.abs(diff(t.slope,t.x)-t.d2!)<1e-5);
        assert.equal(t.roots.includes(t.x),t.m===0);
        if(t.test&&t.m===0){
          const a=t.value(t.x-.04)-t.y!,b=t.value(t.x+.04)-t.y!;
          assert.equal(t.type,a*b<0?"Neither":a>0?"Minimum":"Maximum");
        }
      }else assert.equal(t.m,null);
      if(t.broken)assert(!t.allowed(t.h)&&!t.roots.includes(t.h));
      for(const {start,end,label} of t.runs){
        for(const x of [(2*start+end)/3,(start+2*end)/3]){
          const sign=diff(t.value,x);
          assert.equal(label,!t.allowed(x)?"":sign>0?"+":"−");
        }
      }
      if(t.range&&n===0){
        const values=Array.from({length:64*(t.hi-t.lo)+1},(_,i)=>t.lo+i/64).map(t.value);
        assert.equal(t.high,Math.max(...values));
        assert.equal(t.low,Math.min(...values));
        const inside=values.slice(c%2,values.length-(c>=2?1:0));
        assert.equal(t.attained(t.low),inside.includes(t.low));
        assert.equal(t.attained(t.high),inside.includes(t.high));
      }
    }
  }
  assert.equal(stationaryTrial("p1EndpointRange",[0,1,3,2]).interval,"[−1, 3]");
  assert.equal(stationaryTrial("p1EndpointRange",[0,5,3,2]).interval,"[−9, 16)");
  assert.equal(stationaryTrial("p1DomainBreak",[0,1,0,2]).valid,false);
});
