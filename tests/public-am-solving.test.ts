import test from "node:test";
import assert from "node:assert/strict";
import katex from "katex";
import {amSolvingDeck as d} from "../src/lib/public-am-solving-deck";
import {exactPair,factorTrial,solveView} from "../src/lib/public-am-solving-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8,a+" versus "+b);
function substitute(a:number,b:number,c:number,x:number){
  close((a*x+b)*x+c,0);
}

test("0606 2.4 all exact responses and answer card combinations",()=>{
  checkAdditionalHour(d,"quadratics-simultaneous-quadratic-roots",21,[
    [-4,5/2],[0,4],[5,-7],"5/3,-1/2","-4/3,4/3",
    [3-5,3+5],"~x=-3\\pm2\\sqrt3~",[4-3,4+3],[-3,11],0,
    [5,25+84,6],"~x=\\frac{-3\\pm\\sqrt{65}}4~","3/5,-1",[(-7+5)/-4,(-7-5)/-4],12/8,"1,-4/3",
    [2,3,2],"~x=\\frac{-1\\pm\\sqrt2}{2}~",[-3,15,3],
    "~x=1\\pm\\sqrt{\\frac52}~|~x=\\frac{2\\pm\\sqrt{10}}2~",1,7-4,
    [3,-2],8,"~1+\\frac{3\\sqrt2}{2}~ seconds",-3,[(3+1)/2,(-2+1)/2],
    [-4,-1/2],[-3,2],"~2+\\sqrt2~"
  ]);
  for(const sign of [-1,1]){
    substitute(1,6,-3,-3+sign*2*Math.sqrt(3));
    substitute(2,6,-1,(-3+sign*Math.sqrt(11))/2);
    substitute(3,-5,-7,(5+sign*Math.sqrt(109))/6);
    substitute(2,3,-7,(-3+sign*Math.sqrt(65))/4);
    substitute(1,-4,-14,2+sign*3*Math.sqrt(2));
    substitute(4,4,-1,(-1+sign*Math.sqrt(2))/2);
    substitute(3,6,-2,(-3+sign*Math.sqrt(15))/3);
    substitute(2,-4,-3,1+sign*Math.sqrt(5/2));
    substitute(1,6,-11,-3+sign*2*Math.sqrt(5));
  }
  const time=1+3*Math.sqrt(2)/2;
  substitute(-2,4,7,time);
  assert(time>0&&2-time<0);
  assert(1+Math.sqrt(2)>2.414&&1-Math.sqrt(2)<2.414);
  assert(2+Math.sqrt(2)<4&&2-Math.sqrt(2)<1);
  for(const x of [2,-0.5])substitute(1,-1,-6,2*x-1);
  assert(!assess(d.fullLesson[3],["1.6667","-1/2"]).correct);
  assert(assess(d.fullLesson[3],["-2/4","10/6"]).correct);
  assert(!assess(d.fullLesson[3],["-2/4","10/0"]).correct);
  assert(!assess(d.fullLesson[25],["3"]).correct);
});

test("0606 2.4 all factor trials give the exact expanded value, including zero and repeated roots",()=>{
  for(let p=1;p<=5;p++)for(let r=1;r<=5;r++)for(let q=-12;q<=12;q++)for(let s=-12;s<=12;s++){
    for(const trial of [0,1,2]){
      const t=factorTrial([p,q,r,s,trial]);
      const x=trial===0?0:trial===1?-q/p:-s/r;
      close((t.a*x+t.b)*x+t.c,(p*x+q)*(r*x+s));
      assert.equal(t.output,trial?"0":String(q*s));
      assert.equal(t.pair.roots.length,q*r===s*p?1:2);
      if(trial)assert.equal(trial===1?t.left:t.right,"0");
    }
  }
});

function verify(a:number,b:number,c:number){
  const result=exactPair(a,b,c);
  const D=b*b-4*a*c;
  assert.equal(result.roots.length,1+Math.sign(D));
  for(const x of result.roots)substitute(a,b,c,x);
  if(D<0)return assert.equal(result.text,"No real roots");
  if(Number.isInteger(Math.sqrt(D))){
    const written=result.text.slice(4).split(" or ").map(v=>{
      const [n,d=1]=v.split("/").map(Number);
      return n/d;
    });
    assert.equal(written.length,result.roots.length);
    result.roots.sort((x,y)=>x-y).forEach((x,i)=>close(x,written[i]));
    return;
  }
  const match=/^x = \(?(-?\d+)?±(\d+)?√(\d+)(?:\)\/(\d+))?$/.exec(result.text);
  assert(match,result.text);
  const [,p="0",q="1",r,d="1"]=match;
  for(let s=2;s*s<=+r;s++)assert(+r%(s*s)!==0);
  for(let s=2;s<=+d;s++)assert(+p%s!==0||+q%s!==0||+d%s!==0);
  for(const sign of [-1,1])substitute(a,b,c,(+p+sign*Number(q)*Math.sqrt(+r))/Number(d));
}

test("0606 2.4 every formula setting simplifies both signs exactly and all square targets fit",()=>{
  for(let a=-6;a<=6;a++)if(a)for(let b=-20;b<=20;b++)for(let c=-48;c<=48;c++)verify(a,b,c);
  for(let h=-6;h<=6;h+=0.5)for(let k=-5;k<=25;k+=0.25){
    const t=solveView("amSplitSquare",[h,k,1]);
    assert.equal(t.h,h);
    assert.equal(t.xs.length,Math.sign(k)+1);
    assert(t.xs.every(x=>x>45&&x<405));
    assert(t.at>=38&&t.at<=199);
    verify(t.a,t.b,t.c);
    for(const x of t.pair.roots)close((x-h)**2,k);
  }
  assert.throws(()=>exactPair(0,3,2));
});

test("0606 2.4 model labels render exact negative, repeated, fractional and irrational solutions",()=>{
  for(const q of [d.intro,...d.fullLesson]){
    if(q.model!=="amExactPair"&&q.model!=="amSplitSquare")continue;
    const t=solveView(q.model,q.seed);
    for(const entry of [t.centre,t.equation,t.pair.tex])katex.renderToString(entry,{throwOnError:true,strict:"error"});
    assert(Number.isFinite(t.control)&&Number.isFinite(t.end));
  }
  assert.equal(exactPair(-2,4,7).text,"x = (2±3√2)/2");
  assert.equal(exactPair(3,6,-2).text,"x = (-3±√15)/3");
  assert.equal(exactPair(1,0,-8).text,"x = ±2√2");
  assert.equal(exactPair(4,-12,9).text,"x = 3/2");
});
