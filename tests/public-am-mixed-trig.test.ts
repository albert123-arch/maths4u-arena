import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amMixedTrigDeck as deck} from "../src/lib/public-am-mixed-trig-deck";
import {amMixedTrigLabs,mixedProbe,mixedTrial,mixedTicks,ratioRoots,type AmMixedTrigModel} from "../src/lib/public-am-mixed-trig-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-7,a+" vs "+b);
const rad=(x:number)=>x*Math.PI/180;
test("0606 10.5b · quadratic roots, mixed equations, forbidden inputs and accuracy",()=>{
  checkAdditionalHour(deck,"trig-nonlinear-solutions",21,[
    [30,150,210,330],"1/3,1,5/3",[30,150],[1,2],"The left side is at least 1.",[120,240],
    [30,150,270],[0,120,240,360],[60,300],"1/6,5/6",[90,210,330],
    [45,135,225,315],"45.00,116.57,225.00,296.57",[45,90,225,270],"1/6,5/6,7/6,11/6",[-.5,1],
    [30,150],180,[60,120,240,300],0,"63.43,116.57,243.43,296.57","45°|135°|315°",
    [22.5,112.5],[10,70,130],"86.57,176.57","0,1/3,2/3",[45,105,165],
    [60,180,300],"1/2,3/2","7.71,67.71,127.71"
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(2,"1","10/6","2/6")&&ok(16,"1","-2/4")&&ok(23,"45/2","225/2"));
  assert(!ok(13,"45","116.57","225","296.57")&&!ok(25,"86.56","176.56")&&!ok(30,"7.71","67.71","127.7"));
  for(const [n,...values] of [[1,30,150],[3,30,150,2],[4,2,1],[8,0,120,240],[14,45,225],[16,2,-1],[17,0,180],[18,90],[19,60,240],[20,2],[24,60,240,420],[26,1/3,2/3,1],[29,0,1]]){
    assert(!ok(n,...values.map(String)));
  }
});

test("Verify all mixed cases in the original expressions and check exact domains",()=>{
  const formulas=new Set<string>();
  for(const model of Object.keys(amMixedTrigLabs) as AmMixedTrigModel[]){
    const lab=amMixedTrigLabs[model];
    function visit(v:number[]){
      if(v.length<lab.fields.length-3){
        const [,lo,hi]=lab.fields[v.length];
        for(let i=lo;i<=hi;i++)visit([...v,i]);
        return;
      }
      const d=mixedTrial(model,[...v,0,0,2]);
      formulas.add(d.rule);
      assert(!/NaN|Infinity|undefined/.test(d.report));
      assert.deepEqual(d.roots,[...new Set(d.roots)].sort((a,b)=>a-b));
      if(!d.mix)for(const t of d.values)close(d.a*t*t+d.b*t+d.c,0);
      for(const x of d.roots){
        assert(x>=0&&(x<d.end||d.right&&x===d.end));
        assert(!d.forbidden.includes(x));
        const arg=rad(d.k*x+d.h),s=Math.sin(arg),c=Math.cos(arg),t=v[0]?c:s;
        if(d.plane)close(d.a*t*t+d.b*t+d.c,0);
        if(d.overlay)close(d.a*(v[0]?s:c)**2,d.a+d.c+d.b*t);
        if(d.partner){
          const divisor=v[0]?s:c;
          close(d.a/divisor**2+d.b*t/divisor,d.a-d.c);
        }
        if(d.division)close((2*t*t+d.b*t)/t,0);
        if(d.both)close(s/c,[1,3,4,-1][v[1]]*c/s);
        if(d.mix)close(d.p*s+d.q*c,0);
        if(d.overlay||d.mix){
          const [l,r]=d.getPair(d.k*x+d.h);
          close(l,r);
        }
      }
      const minute=mixedTrial(model,[...v,0,1,2]);
      assert.deepEqual(minute.roots,d.roots);
      if(d.division)assert.deepEqual(d.rejected,[0]);
      if(d.both)assert.equal(d.forbidden.length,d.right?5:4);
    }
    visit([]);
  }
  for(const f of formulas)katex.renderToString(f,{strict:"error",throwOnError:true});
});

test("Seeded ratio plots and angle lists reproduce the question in the requested units",()=>{
  for(const q of deck.fullLesson){
    const d=mixedTrial(q.model as AmMixedTrigModel,q.seed);
    if(q.n===5||q.n===20){assert.equal(d.roots.length,0);continue}
    if(q.n===22){assert.deepEqual(d.roots,[45,135,225,315]);continue}
    const targets=q.answer.split(",");
    const results=q.n===4?[d.kept.length,d.roots.length]:q.n===16?d.kept:d.roots.map(x=>d.rad?x/180:x);
    assert.equal(results.length,targets.length,q.title);
    results.forEach((x,i)=>{
      if(q.format==="precision")assert.equal(x.toFixed(2),targets[i]);
      else{
        const [p,r="1"]=targets[i].split("/");
        close(x,Number(p)/Number(r));
      }
    });
  }
});

test("Double roots, out-of-range heights, zero cotangent and angle probes",()=>{
  assert.deepEqual(ratioRoots(4,-4,1),[.5]);
  for(const [lo,hi] of [[-1,9],[-.5,9],[-4,4],[-1,1],[-1.5,1.5]]){
    const ticks=mixedTicks(lo,hi);
    assert(ticks.includes(0));
    assert(ticks.every((y,i)=>y>=lo&&y<=hi&&(!i||164*(y-ticks[i-1])/(hi-lo)>=32)));
  }
  assert.deepEqual(ratioRoots(2,-5,2),[.5,2]);
  assert.deepEqual(ratioRoots(1,0,1),[]);
  assert.deepEqual(mixedTrial("amPartnerQuadratic",[1,5,0,0,0,2]).roots,[90,270]);
  assert.deepEqual(mixedTrial("amDomainHoles",[0,0,1,0,0,2]).forbidden,[0,180,360]);
  for(let i=-8;i<=8;i++)assert.equal(mixedProbe(220+20*i,true),i);
  for(let i=0;i<=24;i++)assert.equal(mixedProbe(52+14*i,false),i);
});
