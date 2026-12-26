import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amLogLawsDeck as d} from "../src/lib/public-am-log-laws-deck";
import {collectLogs,equationCheck,indexWalk,lawCases} from "../src/lib/public-am-log-laws-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-9*Math.max(1,Math.abs(y)),x+" ≠ "+y);
const typeset=(tex:string)=>katex.renderToString(tex,{throwOnError:true,strict:"error"});

test("0606 6.2a · 30 independent answers, counterexamples, signed coefficients and input checks",()=>{
  const failures=[[2,2],[1,3],[2,4],[3,3]].filter(([u,v])=>u*v!==u+v).map(([u,v])=>"~("+u+","+v+")~").join("|");
  checkAdditionalHour(d,"logs-log-laws",21,[
    2+3,3,"~\\ln 30~",failures,Math.log10(4*25),
    -1-2,2,-1,"~\\ln 4~",0,
    3*(-2),1,-6,"~\\tfrac12\\log_3 x-2\\log_3 y~","Only the first is defined.",
    [2,3,-2],"~\\ln(x^2/\\sqrt y)~","~\\lg(1000x^2/y)~","~\\log_4(y^2/\\sqrt x)~",Math.log10(4*25/100),
    1-3,"~\\ln(x^2y)~|~\\ln x+\\ln(xy)~",
    2,3,12,"~5~",0,
    -1,"~\\ln(e^2x/y^3)~",7
  ]);
  // Q21 deliberately plots the incorrect combination to compare with the original mixed bases.
  assert.equal(indexWalk(d.fullLesson[20].seed).result,-1);
  assert.equal(d.fullLesson[20].answer,"-2");
});

test("0606 6.2a · products, quotients and powers agree with direct evaluation at all exponent settings",()=>{
  for(let b=2;b<=10;b++)for(let p=-3;p<=3;p++)for(let q=-3;q<=3;q+=0.5)for(const op of [0,1,2]){
    const u=b**p,v=b**q;
    const t=indexWalk([b,p,q,op]);
    near(b**t.result,[u*v,u/v,u**q][op]);
    typeset(t.tex);
  }
});

test("0606 6.2a · true laws survive counterexamples, wrong shortcuts can agree by accident",()=>{
  for(const b of [2,3,10])for(const e of [0,1])for(const mode of [0,1]){
    for(const u of [0.5,1,2,3,4,9,75,99.5,100])for(const v of [0.5,1,2,3,4,25,99.5,100]){
      const t=lawCases([b,e,u,v,mode]);
      near(t.actual,t.combined);
      near(t.base**t.combined,mode?u/v:u*v);
      if(t.guess!==null){
        near(t.base**t.guess,mode?u-v:u+v);
        assert.equal(Math.abs(t.guess-t.combined)<1e-10,t.joined===t.shortcut);
      }else assert(mode===1&&u<=v);
      if(u===99.5&&v===100)[t.tex,t.correct,t.wrong].forEach(typeset);
    }
  }
  for(const [u,v,mode] of [[2,2,0],[4,2,1]]){
    const t=lawCases([2,0,u,v,mode]);
    assert.equal(t.guess,t.combined);
    assert.match(t.report,/different pair/);
  }
});

test("0606 6.2a · the single log keeps signed powers, zero coefficients and the chosen base",()=>{
  for(const [b,e] of [[3,0],[10,0],[10,1]])for(let c=-3;c<=3;c++)for(let p=-3;p<=3;p+=0.5)for(let q=-3;q<=3;q+=0.5){
    const t=collectLogs([b,e,c,p,q]);
    const base=e?Math.E:b;
    const input=[base,2.5,0.25];
    const log=(v:number)=>Math.log(v)/Math.log(base);
    const products=[1,-1].map(sign=>t.terms.reduce((v,term,i)=>v*input[i]**Math.max(0,sign*term.n),1));
    near(log(products[0]/products[1]),c+p*log(2.5)+q*log(0.25));
    assert.equal(t.bottom==="1",Math.min(c,p,q)>=0);
    assert.equal(t.top==="1",Math.max(c,p,q)<=0);
    if(c===0||p===0||q===0){typeset(t.tex);typeset(t.single);}
  }
  assert.equal(collectLogs([10,1,2,1,-3]).single,"\\ln\\left(\\frac{e^{2}\\,x}{y^{3}}\\right)");
  assert.equal(collectLogs([10,0,0,0,0]).tex,"0");
});

test("0606 6.2a · combined equations retain the original domain and reject extra roots",()=>{
  const cases:[number,number[],number[]][]=[[15,[3],[-3]],[23,[2],[-4]],[24,[3],[]],[25,[12],[-8]],[26,[5],[-1]],[27,[],[-6]],[30,[7],[]]];
  for(const [n,expected,extraneous] of cases){
    const seed=d.fullLesson[n-1].seed.slice(0,5);
    const roots=[],rejected=[];
    for(let x=-9;x<=12;x+=0.5){
      const t=equationCheck([...seed,x]);
      if(t.answer)roots.push(x);
      if(t.matches&&!t.valid)rejected.push(x);
    }
    assert.deepEqual(roots,expected);
    assert.deepEqual(rejected,extraneous);
  }
  for(const base of [2,3,10])for(const s of [-6,-1,0,3,6])for(const t of [-6,-2,0,1,6]){
    for(const sub of [0,1])for(let n=-2;n<=4;n++)for(let x=-9;x<=12;x+=0.5){
      const view=equationCheck([base,s,t,sub,n,x]);
      const lhs=Math.log(x+s)+(sub?-1:1)*Math.log(x+t);
      const valid=x>-s&&x>-t;
      assert.equal(view.valid,valid);
      assert.equal(view.answer,valid&&Math.abs(lhs/Math.log(base)-n)<1e-10);
      assert.equal(view.combined===null,Boolean(sub&&x===-t));
      if(x===0)typeset(view.tex);
    }
  }
});
