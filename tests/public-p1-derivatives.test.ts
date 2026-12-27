import assert from "node:assert/strict";
import test from "node:test";
import {p1DerivativesDeck as deck} from "../src/lib/public-p1-derivatives-deck";
import {derivativeTrial,p1DerivativesLabs,type P1DerivativesModel} from "../src/lib/public-p1-derivatives-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 7.1 · separate chord gradients, derivatives and real domain restrictions",()=>{
  checkAdvancedHour(deck,"p1","orig_differentiation_derivatives",21,[
    6,[-0.1,4.9],[0.71,1.31],6,"Every non-zero step gives gradient ~-3~.|The derivative at 2 is ~-3~.",
    "~6x^2-6x+4~",[19,16,18],-10,[2,8],[-6,9],"3/2","12,3/2","3/4",[12,-1],"317/8",
    96,[-54,54],"4/27","0,2/3",[9,1],"~f(1)=0~.|The derivative exists for ~x>1~.",[-2,2],"~-3<x<3~",[-1,1],
    "-1/16",0,[1,0],[2.71,3],"-3/2","0,-2/9"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(2,"-1/10","49/10")&&ok(11,"1.5")&&ok(15,"39.625")&&ok(22,"2","-2")&&ok(29,"-1.5"));
  assert(!ok(1,"5")&&!ok(2,"0.1","4.9")&&!ok(3,"1.31","0.71")&&!ok(7,"19","16","256")&&!ok(8,"2"));
  assert(!ok(10,"9","9")&&!ok(11,"12")&&!ok(13,"-3/4")&&!ok(14,"12","1")&&!ok(16,"32")&&!ok(17,"54","54"));
  assert(!ok(18,"-2/27")&&!ok(20,"9","0.5")&&!ok(22,"2")&&!ok(24,"0","0")&&!ok(25,"1/16")&&!ok(28,"3","2.71"));
  assert(!ok(29,"-3/4")&&!ok(30,"0","2/9"));
});

test("Verify all chord and gradient readings by direct differences and domain checks",()=>{
  const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-5*(1+Math.abs(b)),a+" vs "+b);
  const diff=(f:(x:number)=>number,x:number)=>(f(x+1e-5)-f(x-1e-5))/2e-5;
  for(const model of Object.keys(p1DerivativesLabs) as P1DerivativesModel[]){
    const {fields,result}=p1DerivativesLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let x=l;x<=h;x++){
      const v=[x,k,c,2],t=derivativeTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.kind==="graph"){
        close(diff(t.line.value,t.x),t.slope);
        if(t.chord)close(t.secant,(t.line.value(t.x+t.h)-t.y)/t.h);
        else assert.equal(t.slope,c?t.next:t.m);
      }else if(t.kind==="power"){
        assert.equal(t.y===null,(x<0&&t.q===2)||(x===0&&t.p<0));
        if(t.m!==null){
          if(x===0)close(t.m,0);
          else close(t.m,diff(z=>t.gain*(z<0&&t.p%2!==0?-1:1)*Math.abs(z)**(t.p/t.q),x));
        }
      }else{
        const p=t.read(x);
        assert.equal(p.y===null,(t.u<0&&t.q===2)||(t.u===0&&t.p<0));
        if(p.m!==null)close(p.m,diff(z=>t.read(z).y!,x));
        if(!t.domain&&c)assert.equal(t.proposed,t.outer);
      }
    }
  }
  assert.match(derivativeTrial("p1FiniteSlope",[0,4,0,2]).report,/Corner/);
  assert.match(derivativeTrial("p1FiniteSlope",[0,6,0,2]).report,/Gradient 0. Finite/);
  assert.match(derivativeTrial("p1FiniteSlope",[3,3,0,2]).report,/No finite two-sided/);
  assert.match(derivativeTrial("p1RationalSlope",[-8,5,0,2]).report,/Value 12. Gradient −1/);
});
