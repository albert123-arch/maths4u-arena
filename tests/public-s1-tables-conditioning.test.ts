import assert from "node:assert/strict";
import test from "node:test";
import {s1TablesConditioningDeck as deck} from "../src/lib/public-s1-tables-conditioning-deck";
import {tablesConditioningTrial,s1TablesConditioningLabs,type S1TablesConditioningModel} from "../src/lib/public-s1-tables-conditioning-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 4.3 · two-way counts, reversed conditions and exact independence",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_prob_tables_conditioning",21,[
    [15,21,15],"3/5,3/4",6,[6,3],"0|11|13","2/5","3/10,3/25","1/4","5/8","It is not defined.",
    12,"11/60,1/5","1/3,1/3","65/14","The events are mutually exclusive.|The events are dependent.|The probability of A given B is zero.",
    "6/25,3/5","27/50",5,"-7/25","1/2,0",[6,21],3,[18,20],"7/2","2|4|5","6,1/2","8/11,4/7","1/3,1/4","3/8,17/40","4,4/21"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,".6",".75")&&ok(6,"6/15")&&ok(14,"195/42")&&ok(19,"-0.28")&&ok(24,"3.5"));
  assert(!ok(1,"15","15","21")&&!ok(2,"3/4","3/5")&&!ok(3,"14")&&!ok(4,"3","3"));
  assert(!ok(6,"6/50")&&!ok(7,"2/5","3/25")&&!ok(8,"1/2")&&!ok(9,"15/36"));
  assert(!ok(11,"30")&&!ok(12,"11/60","11/60")&&!ok(13,"1/3","10/48")&&!ok(14,"5"));
  assert(!ok(16,"6/25","2/5")&&!ok(17,"23/50")&&!ok(18,"25")&&!ok(19,"7/25")&&!ok(20,"1/2","1/5"));
  assert(!ok(21,"6","15")&&!ok(22,"12")&&!ok(23,"20","18")&&!ok(24,"4")&&!ok(26,"6","6/22")&&!ok(27,"4/7","8/11"));
  assert(!ok(28,"1/4","1/3")&&!ok(29,"3/8","23/40")&&!ok(30,"4","4/17"));
});

test("Check every margin, reconstruct both conditional rates and compare independent row proportions",()=>{
  const sum=(v:number[])=>v.reduce((a,b)=>a+b,0);
  for(const name of Object.keys(s1TablesConditioningLabs) as S1TablesConditioningModel[]){
    const {fields,result}=s1TablesConditioningLabs[name],[[,l,h],[,u,w],[,a,b]]=fields;
    for(let k=u;k<=w;k++)for(let c=a;c<=b;c++)for(let z=l;z<=h;z++){
      const v=[z,k,c,2],t=tablesConditioningTrial(name,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const [x,r,s,d]=t.cells;
      assert.equal(sum(t.cells),t.n);
      t.matrix.forEach((row,i)=>{
        assert.equal(row[0]+row[1],row[2]);
        assert.equal(t.matrix[0][i]+t.matrix[1][i],t.matrix[2][i]);
      });
      assert.equal(t.independent,x*d===r*s);
      if(!t.reverse)assert(t.possible&&t.cells.every(Number.isInteger));
      if(t.repair)assert.equal(t.selected,[t.n-d,d,t.a+t.b-2*z,t.a-z,t.b-z][c]);
      if(t.given){
        assert.equal(t.num,[x,x,s,s,r,x,d][z]);
        assert.equal(t.denom,[t.b,t.a,t.b,t.n-t.a,t.n-t.b,t.n,t.n-t.b][z]);
        assert.equal(t.report.includes("not defined"),k===3&&(z===0||z===2));
      }
      if(t.balance){
        assert.equal(t.independent,t.positive[0]*t.margins[1]===t.positive[1]*t.margins[0]);
        assert.equal(sum(t.positive),t.common);
        assert.equal(sum(t.margins),t.n);
      }
      if(t.reverse){
        assert.equal(t.a*10,t.n*z);
        assert.equal(5*x,t.a*k);
        assert.equal(5*x,t.b*c);
        assert.equal(t.possible,z*(5*c+5*k-k*c)<=50*c);
        assert.equal(t.report.includes("Impossible"),d<0);
      }
      if(t.missing){
        assert.equal(t.pair,t.x*d);
        assert.equal(t.target,r*s);
        assert.equal(t.independent,t.pair===t.target);
        assert.equal(t.required.includes("/"),t.target%c!==0);
      }
    }
  }
});
