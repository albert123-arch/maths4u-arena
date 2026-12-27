import assert from "node:assert/strict";
import test from "node:test";
import {p1BinomialParametersDeck as deck} from "../src/lib/public-p1-binomial-parameters-deck";
import {parameterTrial,p1BinomialParametersLabs,type P1BinomialParametersModel} from "../src/lib/public-p1-binomial-parameters-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 P1 6.9 · retain zero, both signs, positive integer exponents and matched pairs",()=>{
  checkAdvancedHour(deck,"p1","orig_binomial_expansion_parameters",21,[
    -3,2,"2/3",3,[-1,-6],[-2,2],[-3,-240],[-2,2],1,"The equation is ~6k^2=-24~.|There is no real solution.",
    [0,2],2,[-4,0],"0,3/2",-1,9,[6,12],-15,0,1,"~(2,3)~|~(-2,-3)~",216,[-2,3],0,"~(-1,0)~|~(1,0)~",
    [-3,4],[-1,80],-3,[0,3],[8,24]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(3,"4/6")&&ok(11,"2","0")&&ok(14,"1.5","0")&&ok(29,"3","0"));
  assert(!ok(1,"3")&&!ok(3,"0.67")&&!ok(5,"-1","6")&&!ok(6,"2")&&!ok(7,"3","240")&&!ok(8,"2","2"));
  assert(!ok(9,"2")&&!ok(11,"2")&&!ok(12,"0")&&!ok(13,"-4")&&!ok(14,"0","1")&&!ok(15,"0"));
  assert(!ok(16,"-8")&&!ok(17,"12","6")&&!ok(18,"15")&&!ok(20,"0")&&!ok(22,"-216")&&!ok(23,"-2","-3"));
  assert(!ok(24,"2")&&!ok(26,"3","-4")&&!ok(27,"1","80")&&!ok(28,"3")&&!ok(29,"3")&&!ok(30,"-7","-21"));
});

test("Rebuild each original expression and test the exact admissible grid",()=>{
  const expand=(n:number,a:number,b:number,shift:number)=>{
    let row=[1];
    for(let i=0;i<n+(shift?1:0);i++){
      const x=i<n?a:1,y=i<n?b:shift;
      row=Array.from({length:row.length+1},(_,j)=>x*(row[j]??0)+y*(row[j-1]??0)||0);
    }
    return row;
  };
  for(const m of Object.keys(p1BinomialParametersLabs) as P1BinomialParametersModel[]){
    const {fields,result}=p1BinomialParametersLabs[m],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=parameterTrial(m,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      const row=expand(t.n,t.a,t.b,t.shift);
      assert.equal(t.actual,row[t.degree]??0);
      const candidates=t.table.filter(({v,w})=>{
        const a=t.pair?v:t.a,b=t.pair?w:t.integer?t.b:v;
        const trial=expand(t.integer?v:t.n,a,b,t.shift);
        if(t.pair)return trial[0]===t.constant&&trial[1]===t.linear;
        if(t.zero)return (!c||!!v)&&trial[2]===t.multiple*trial[1];
        if(t.sign&&c&&Math.sign(v)!==(c===1?1:-1))return false;
        return (trial[t.degree]??0)===t.expected;
      });
      assert.deepEqual(t.matches,candidates);
      assert.equal(t.match,candidates.some(p=>p.v===n&&p.w===c));
      if(t.integer)assert.equal(t.actual,n*(n-1)*t.b**2/2);
    }
  }
  assert.deepEqual(parameterTrial("p1KeepZero",[0,1,0,2]).matches.map(p=>p.v),[0,2]);
  assert.deepEqual(parameterTrial("p1KeepZero",[0,1,1,2]).matches.map(p=>p.v),[2]);
  assert.deepEqual(parameterTrial("p1PairAudit",[2,1,3,2]).matches.map(p=>[p.v,p.w]),[[-2,-3],[2,3]]);
  assert.equal(parameterTrial("p1ParameterFit",[2/3,3,0,2]).match,true);
  assert.equal(parameterTrial("p1KeepZero",[1.5,6,0,2]).match,true);
});
