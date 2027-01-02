import assert from "node:assert/strict";
import test from "node:test";
import {p2TrapeziumRuleDeck as deck} from "../src/lib/public-p2-trapezium-rule-deck";
import {trapeziumTrial,p2TrapeziumRuleLabs,type P2TrapeziumRuleModel} from "../src/lib/public-p2-trapezium-rule-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P2 5.3 · stations, weights, rounding, direction and refinement",()=>{
  checkAdvancedHour(deck,"p2","trapezium-rule",21,[
    "3/2,7","1/2",55,9,10,"2,24",6,"3/5",6,23,"0.6970","1.2182","0.977","0.743","0.3837",
    "Overestimate","Underestimate","Overestimate","Overestimate","Exact","0.5|1.5|2.5|3.5",
    "19/2","29/2",4,"14,29/2","6,0","Cannot tell","93/4","Underestimate","1.1038"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"1.5","7")&&!ok(1,"7","1.5")&&!ok(2,"1")&&!ok(3,"11"));
  assert(!ok(5,"8")&&!ok(6,"1","20")&&!ok(7,"12")&&ok(8,"0.60"));
  assert(!ok(10,"22")&&!ok(11,"0.697")&&ok(11,"0.6970")&&!ok(12,"1.2181"));
  assert(!ok(13,"0.978")&&!ok(15,"0.3836")&&!ok(19,"Underestimate")&&!ok(22,"9.25"));
  assert(!ok(24,"1/4")&&!ok(25,"14.5","14")&&!ok(26,"0","6")&&!ok(28,"46.5"));
  assert(ok(30,"1.1038")&&!ok(30,"1.1039"));
});

test("9709 P2 5.3 · pairwise areas agree with weights, signed gaps and inserted nodes",()=>{
  const close=(u:number,v:number,tol=1e-10)=>assert(Math.abs(u-v)<tol,u+" vs "+v);
  for(const model of Object.keys(p2TrapeziumRuleLabs) as P2TrapeziumRuleModel[]){
    const lab=p2TrapeziumRuleLabs[model],[,lo,hi]=lab.fields[0];
    for(let p=lo;p<=hi;p++)for(let i=0;i<=lab.fields[1][2];i++)for(const j of [0,1]){
      const values=[p,i,j,2],d=trapeziumTrial(model,values);
      assert.equal(lab.result(values),d.report);
      katex.renderToString(d.expression,{strict:"error",throwOnError:true});
      assert.equal(d.points.length,d.n+1);
      close(d.points.at(-1)!.x,d.b);
      const pairwise=(m:number)=>{
        let total=0;
        for(let k=0;k<m;k++){
          const h=(d.b-d.a)/m,x=d.a+k*h;
          total+=h*(d.f(x)+d.f(x+h))/2;
        }
        return total;
      };
      close(d.estimate,pairwise(d.n));
      close(d.fine,pairwise(2*d.n));
      if(d.node){
        assert.deepEqual(d.points.map(q=>q.y),[1,3,4,2,5]);
        assert.equal(d.node.weight,p===0||p===4?1:2);
        assert.equal(d.estimate,i?6:12);
        continue;
      }
      const integral=pairwise(8192);
      close(d.exact!,integral,1e-7);
      const signed=d.estimate-integral;
      assert.equal(d.direction,Math.abs(signed)<1e-7?"Exact":signed>0?"Overestimate":"Underestimate");
      if(d.error){
        for(const [index,mid] of d.mid.entries()){
          const chord=(d.points[index].y+d.points[index+1].y)/2;
          close(chord-mid.y,[1,-1,0][i]*d.h**2/16);
        }
      }
      if(d.refine){
        close(d.estimate-d.exact!,4*(d.fine-d.exact!));
        if(i===2)close(d.estimate,6);
      }
    }
  }
});
