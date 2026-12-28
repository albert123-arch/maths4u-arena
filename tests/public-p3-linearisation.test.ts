import assert from "node:assert/strict";
import test from "node:test";
import {p3LinearisationDeck as deck} from "../src/lib/public-p3-linearisation-deck";
import {linearisationTrial,p3LinearisationLabs,type P3LinearisationModel} from "../src/lib/public-p3-linearisation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 2.5 · transformed axes, coefficients, rates and predictions",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_log_linearisation",21,[
    "log s","log P",[-2,3],"(0.2, 4)|(1, 0.1)",-2,"10,3/2","1,1/10",25,27,100,
    "10,1/10","1.778",4,"1/1000","1/4","-3/4",54,"2.718","-6/5","4.394",
    [10,2],[10,100],"0.368",50,"10,1/2","3/2",10,"2/3","1/100,10",50
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(6,"10","1.5")&&ok(7,"1",".1")&&ok(14,".001")&&ok(19,"-1.20")&&ok(25,"10",".5"));
  assert(!ok(3,"3","-2")&&!ok(5,"2")&&!ok(6,"1","1.5")&&!ok(7,"0","-1")&&!ok(8,"400"));
  assert(!ok(9,"13.5")&&!ok(10,"2")&&!ok(11,"1","-1")&&!ok(12,"1.78")&&!ok(13,"0")&&!ok(14,"-3"));
  assert(!ok(15,"4")&&!ok(16,".75")&&!ok(17,"1/8")&&!ok(18,"2.72")&&!ok(19,"-.02")&&!ok(20,"4.395"));
  assert(!ok(21,"10","100")&&!ok(22,"10","2")&&!ok(23,"-1")&&!ok(24,"25")&&!ok(25,"1/10","2"));
  assert(!ok(26,"14")&&!ok(27,"9.09")&&!ok(28,"54")&&!ok(29,"10",".01")&&!ok(30,"32"));
});

test("9709 P3 2.5 · recover the line from original scale observations for all model settings",()=>{
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9*Math.max(1,Math.abs(y)));
  for(const key of Object.keys(p3LinearisationLabs) as P3LinearisationModel[]){
    const {fields,result}=p3LinearisationLabs[key];
    function check(values:number[]){
      if(values.length<fields.length-1){
        const [,lo,hi,inc]=fields[values.length];
        for(let i=lo;i<=hi;i+=inc)check([...values,i]);
        return;
      }
      const t=linearisationTrial(key,[...values,2]);
      assert.equal(result([...values,2]),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const F=(x:number)=>t.law?t.A*x**t.m:t.ln?t.A*Math.exp(t.m*x):t.A*t.b**x;
      const log=t.ln?Math.log:Math.log10;
      assert(t.y>0&&(!t.law||t.x>0));
      close(F(t.x),t.y);
      close(log(F(t.law?1:0)),t.c);
      close(log(F(t.law?10*t.x:t.x+1))-log(t.y),t.m);
      if(t.axes){
        const chord=t.c+t.m*(t.axis(.5)-t.axis(0))/(t.axis(1)-t.axis(0));
        assert.equal(Math.abs(chord-t.line(.5))>1e-6,t.raw);
      }
      if(t.fit){
        close(log(F(t.input(t.u))),t.p);
        close(log(F(t.input(t.v))),t.q);
      }
    }
    check([]);
  }
});
