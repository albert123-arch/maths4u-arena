import assert from "node:assert/strict";
import test from "node:test";
import {p1BinomialDeck as deck} from "../src/lib/public-p1-binomial-deck";
import {binomialTrial,p1BinomialLabs,type P1BinomialModel} from "../src/lib/public-p1-binomial-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 6.6 · count bracket choices, track powers and keep all contributions",()=>{
  checkAdvancedHour(deck,"p1","orig_binomial_expansion_expansion",21,[
    15,35,1,56,"~p^4+4p^3q+6p^2q^2+4pq^3+q^4~",[16,-32,24],[27,54,36,8],-80,[-8,-6],[216,-216],
    [24,4],"~x^0~|~x^3~|~x^6~|~x^9~",-216,[12,2],"-5/4",10,6,11,-10,49,64,24,24,[31,32],
    "~-1~|~1~|~2~","1/8",[8,12],80,"1/16,3/2",16
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(15,"-1.25")&&ok(26,"0.125")&&ok(29,"0.0625","1.5"));
  assert(!ok(1,"30")&&!ok(6,"16","32","24")&&!ok(7,"8","36","54","27")&&!ok(8,"80")&&!ok(11,"24","2"));
  assert(!ok(13,"216")&&!ok(16,"6")&&!ok(18,"12")&&!ok(20,"48")&&!ok(21,"-64"));
  assert(!ok(24,"32","31")&&!ok(26,"-1/8")&&!ok(29,"1/2","12")&&!ok(30,"12"));
});

test("Multiply polynomials directly and enumerate the bracket selections independently",()=>{
  function expand(factors:number[],n:number){
    let row=[1];
    for(let i=0;i<n;i++){
      const next=Array(row.length+factors.length-1).fill(0);
      row.forEach((a,r)=>factors.forEach((b,s)=>{next[r+s]+=a*b}));
      row=next;
    }
    return row;
  }
  for(const model of Object.keys(p1BinomialLabs) as P1BinomialModel[]){
    const {fields,result}=p1BinomialLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=binomialTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      assert.deepEqual(t.row,expand([t.a,t.b],t.n));
      if(t.choose){
        const combos=Array.from({length:2**k},(_,i)=>i.toString(2).padStart(k,"0")).filter(s=>s.split("1").length-1===n);
        assert.equal(t.ways,combos.length);
        if(t.possible){
          assert.equal(t.pattern,combos[c?combos.length-1:0].replaceAll("0","a").replaceAll("1","b"));
          assert.equal(t.triangle[k][n],t.ways);
        }
      }
      if(t.sub){
        const exact=expand([t.a,t.b,t.b*t.c],t.n);
        assert.equal(t.total,exact[n]??0);
        const kept=t.row.slice(0,c?3:undefined).reduce((s,w,r)=>s+w*(expand([0,1,t.c],r)[n]??0),0);
        assert.equal(t.used,kept);
      }
      if(t.audit){
        const x=n/2;
        const exact=t.row.reduceRight((s,w)=>s*x**t.stride+w,0);
        assert(t.direct===exact);
        assert.equal(t.shown.filter((w,i)=>w!==t.row[i]).length,c);
        if(!c)assert(t.poly===exact);
      }
      if(t.degree||t.sign){
        const expanded=t.terms.reduce((s,p)=>s+p.coefficient*2**p.x*3**p.y,0);
        const direct=(t.a*2**t.p+t.b*(t.words?3:2)**t.q)**t.n;
        assert.equal(expanded,direct);
      }
    }
  }
});
