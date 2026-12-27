import assert from "node:assert/strict";
import test from "node:test";
import {p1GpConditionsDeck as deck} from "../src/lib/public-p1-gp-conditions-deck";
import {gpCondition,p1GpConditionsLabs,type P1GpConditionsModel} from "../src/lib/public-p1-gp-conditions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 6.4 · distinguish false zero triples, opposite signs, holes and valid limits",()=>{
  checkAdvancedHour(deck,"p1","orig_series_trig_geometric",21,[
    "-3/2",0,"The square test holds but no real multiplier works.","Every real number",2,
    [-4,4],4,[2,8],-1,2,[30,150,210,330],"2/3,4/3",[45,135,225,315],90,[90,270],
    [45,135,225,315],[90,270],"~0^\\circ\\le\\theta<45^\\circ~",0,[0,180],
    "16/3,16",0,-6,"27/5","1/3,27",[6,0],"-27/2","~7,0,0~|~0,0,0~|~-12,-6,-3~",[30,150,210,330],"54/5"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(1,"-1.5")&&ok(6,"4","-4")&&ok(12,"4/3","2/3")&&ok(21,"16","16/3"));
  assert(!ok(2,"1")&&!ok(6,"4")&&!ok(7,"0")&&!ok(8,"8","2")&&!ok(9,"3"));
  assert(!ok(11,"30","150")&&!ok(14,"0")&&!ok(17,"0","180")&&!ok(20,"180","360"));
  assert(!ok(21,"16","16")&&!ok(23,"6")&&!ok(25,"27","1/3")&&!ok(26,"0","6")&&!ok(27,"27/2"));
});

test("Verify two consecutive products and the original domains at every model setting",()=>{
  const near=(x:number,y:number)=>Math.abs(x-y)<1e-8;
  for(const model of Object.keys(p1GpConditionsLabs) as P1GpConditionsModel[]){
    const {fields,result}=p1GpConditionsLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=gpCondition(model,v),p=t.trial;
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const valid=!t.domain||(k<=2?n%12!==6:n%12!==0);
      assert.equal(p.defined,valid);
      if(!valid){assert(!p.ok&&!p.gp&&!p.square);continue}
      const {a,b,z,r}=p;
      const possible=near(a,0)?near(b,0)&&near(z,0):near(b*b,a*z);
      assert.equal(p.gp,t.test?near(a*n/2,b)&&near(b*n/2,z):possible);
      if(p.gp){
        assert(near(a*r,b)&&near(b*r,z));
        assert.equal(p.converges,p.allZero||Math.abs(b)+1e-8<Math.abs(a));
      }
      if(t.param){
        const roots=[[-4,4],[4],[-1,2],[-1,3],[-2,2]];
        assert.equal(p.gp,roots[k-1].includes(n));
        assert.equal(p.ok,p.gp&&(!c||(c===1?r>0:Math.abs(b)<Math.abs(a))));
      }
      if(t.angle){
        const steps=[[2,10,14,22],[4,8,16,20],[3,9,15,21],[6],[6,18],[0,6,12]];
        assert.deepEqual(t.matches.map(m=>m.x),steps[k-1]);
      }
      if(t.domain)assert.equal(p.ok,p.gp&&(!c||Math.abs(b)+1e-8<Math.abs(a)));
      if(t.limit){
        let term=a,total=0;
        for(const s of t.sums){total+=term;assert(near(s,total));term*=r}
        if(!p.converges)assert.equal(t.bound,"none");
        else{
          const [u,v=1]=t.bound.split("/").map(Number);
          for(let i=0;i<120;i++){total+=term;term*=r}
          assert(near(u/v,total));
        }
      }
    }
  }
});
