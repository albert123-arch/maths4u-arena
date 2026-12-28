import assert from "node:assert/strict";
import test from "node:test";
import {p3NaturalLogsDeck as deck} from "../src/lib/public-p3-natural-logs-deck";
import {naturalLogsTrial,p3NaturalLogsLabs,type P3NaturalLogsModel} from "../src/lib/public-p3-natural-logs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P3 2.4 · inverse domains, exponential graphs, strict endpoints and time units",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_log_natural_logs",21,[
    "-3/4","5/2","(e, 1)","1/2|4","Domain x > 0, range all real",[0,1],"−1.5|−0.5","exp(−1.5x)","-1/2",0,
    0,"1.859","1 ≤ x < 2","1.368","-0.359",1,"x < 1","0.805","x ≥ −1/2",0,
    "6.931","4.621","44.93","12.75",4,"3.466","3.379",-1,[-1,0],7
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"-.75")&&ok(2,"2.5")&&ok(9,"-2/4")&&ok(18,".805")&&ok(29,"-1","0"));
  assert(!ok(1,".75")&&!ok(2,"2/5")&&!ok(6,"1","0")&&!ok(9,"-2")&&!ok(10,"1"));
  assert(!ok(11,"1")&&!ok(12,"1.86")&&!ok(14,".368")&&!ok(15,"0.359")&&!ok(16,"2")&&!ok(18,".804")&&!ok(20,"1"));
  assert(!ok(21,"6.93")&&!ok(22,"-4.621")&&!ok(23,"44.930")&&!ok(24,"12.00")&&!ok(25,"3")&&!ok(26,"3.465"));
  assert(!ok(27,"3.378")&&!ok(28,"1")&&!ok(29,"0","-1")&&!ok(30,"6"));
});

test("9709 P3 2.4 · verify graph coordinates, transformed inequalities and crossing times",()=>{
  const close=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9);
  for(const key of Object.keys(p3NaturalLogsLabs) as P3NaturalLogsModel[]){
    const {fields,result}=p3NaturalLogsLabs[key];
    function check(v:number[]){
      if(v.length<fields.length-1){
        const [,lo,hi,inc]=fields[v.length];
        for(let n=lo;n<=hi;n+=inc)check([...v,n]);
        return;
      }
      const t=naturalLogsTrial(key,[...v,2]);
      assert.equal(result([...v,2]),t.report);
      for(const tex of [t.expression,t.formula])katex.renderToString(tex,{strict:"error",throwOnError:true});
      if(t.inverse)close(Math.log(t.y!),t.x);
      else if(t.rate){
        close(t.curve(0)!,1);close(t.y!*t.curve(-t.x)!,1);
        assert.equal(t.y!>1,t.slope*t.x>0);
      }else if(t.clock){
        close(t.curve(0)!,t.t);close(t.curve(t.crossing)!,t.target);
        const changed=t.curve(Math.ceil(t.crossing))!/t.t;
        assert(t.slope>0?changed>=2:changed<=0.5);
      }else{
        assert.equal(t.valid,!t.log||t.m*t.x+t.b>0);
        if(t.y===null)assert(!t.accepted);
        else{
          const diff=t.y-t.target;
          assert.equal(t.accepted,[diff===0,diff<0,diff<=0,diff>0,diff>=0][t.op]);
        }
        close(t.curve(t.crossing)!,t.target);
        if(t.log)assert.equal(t.curve(t.edge),null);
      }
    }
    check([]);
  }
});
