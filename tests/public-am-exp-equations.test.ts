import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amExpEquationsDeck as deck} from "../src/lib/public-am-exp-equations-deck";
import {bases,candidateData,isolateData,matchData,rateData} from "../src/lib/public-am-exp-equations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-10*Math.max(1,Math.abs(b)),a+" ≠ "+b);
const typeset=(tex:string)=>katex.renderToString(tex,{strict:"error",throwOnError:true});
const none="No real solution";

test("0606 6.3 · all targets, precision, choices, working, timing and reader",()=>{
  checkAdditionalHour(deck,"logs-exp-equations",21,[
    "~3x-1=2(x+2)~",3,"1/3",none,"Every real number","~\\ln 19/\\ln 5~|~\\lg 19/\\lg 5~",
    Math.log2(29).toFixed(3),(-Math.log2(6)).toFixed(3),Math.log10(0.5).toFixed(4),none,2,
    ((1+Math.log(6))/2).toFixed(3),(Math.log(2.5)/2).toFixed(4),none,(Math.log(10/9)/(3*Math.log(5))).toFixed(4),
    Math.log(16/3).toFixed(3),2,(Math.log(7.5)/(Math.log(5)-Math.log(3))).toFixed(3),-2,none,4,
    [1,2],1,"~\\ln 2~",none,(2*Math.log(2)/Math.log(5)).toFixed(4),
    "~\\ln((5-\\sqrt5)/2)~|~\\ln((5+\\sqrt5)/2)~",6,(0.5-Math.log(2)).toFixed(3),[0,2]
  ]);
  const q=deck.fullLesson;
  assert(!assess(q[8],["-0.301"]).correct);
  assert(!assess(q[12],["0.4582"]).correct);
  assert(!assess(q[21],["2","4"]).correct);
  assert(!assess(q[29],["1","9"]).correct);
  for(const [n,x] of [[1,5],[2,3],[3,1/3],[28,6]])near(matchData(q[n-1].seed).x!,x);
  for(const n of [7,8,9,11,12,13,15,16,29]){
    const card=q[n-1],digits=card.answer.split(".")[1]?.length??0;
    assert.equal(isolateData(card.seed).x!.toFixed(digits),card.answer);
  }
  for(const [n,x] of [[17,2],[19,-2]])near(rateData(q[n-1].seed).x!,x);
  assert.equal(rateData(q[17].seed).x!.toFixed(3),"3.944");
  for(let n=0;n<=4;n++)assert.equal(3*5**n>17*3**n,n===4);
  for(const [i,expected] of [[22,[1,2]],[23,[1]],[24,[Math.log(2)]],[25,[]],[26,[Math.log(4)/Math.log(5)]],
    [27,[Math.log((5-Math.sqrt(5))/2),Math.log((5+Math.sqrt(5))/2)]],[30,[0,2]]] as const){
    const {good}=candidateData(q[i-1].seed);
    assert.equal(good.length,expected.length);
    good.forEach((v,j)=>near(v,expected[j]));
  }
});

test("0606 6.3 · every shared-base pair, including constant powers and identical lines",()=>{
  for(let b=2;b<=5;b++)for(let m=-4;m<=4;m++)for(let c=-6;c<=6;c++)for(let k=-3;k<=3;k++)for(let d=-4;d<=4;d++){
    const v=matchData([b,m,c,k,d]);
    if(d===-2&&c===0){typeset(v.tex);typeset(v.compare)}
    const gap=(t:number)=>m*t+c-k*(t+d);
    assert.equal(v.same,gap(1)===gap(0));
    assert.equal(v.all,gap(1)===0&&gap(0)===0);
    if(v.x===null)assert(v.same);
    else{
      assert(!v.same);
      near(gap(v.x),0);
      near(b**(m*v.x+c),(b**k)**(v.x+d));
    }
  }
});

test("0606 6.3 · solving after a shift tests positivity and constant equations before division",()=>{
  for(let i=0;i<bases.length;i++)for(const a of [1,4,8])for(let m=-4;m<=4;m++)for(const c of [-4,0,3,4]){
    for(const shift of [-10,-1,0,5,10])for(const target of [-10,-1,0,0.5,1,2,3.5,5,6,10,11,20,80]){
      const v=isolateData([i,a,m,c,shift,target]);
      if(target===0.5&&shift===-1)typeset(v.tex);
      assert.equal(v.exponent===null,target<=shift);
      assert.equal(v.all,m===0&&a*bases[i]**c+shift===target);
      if(v.x===null)assert(m===0||target<=shift);
      else{
        assert(m!==0&&target>shift);
        near(a*bases[i]**(m*v.x+c)+shift,target);
      }
    }
  }
});

test("0606 6.3 · compare trials exactly by raising both positive amounts to the fourth power",()=>{
  const starts=[1,2,3,7,15,24];
  for(const a of starts)for(const b of starts)for(let r=1;r<=8;r++)for(let s=1;s<=8;s++)for(let j=-24;j<=24;j++){
    const v=rateData([a,r,b,s,j/4]);
    const p=BigInt(Math.abs(j));
    const left=BigInt(a)**BigInt(4)*BigInt(j<0?s:r)**p;
    const right=BigInt(b)**BigInt(4)*BigInt(j<0?r:s)**p;
    assert.equal(v.match,left===right);
    if(!v.match)assert.equal(v.left>v.right,left>right);
    assert.equal(v.all,a===b&&r===s);
    assert.equal(v.x===null,r===s);
    if(v.x!==null)near(a*r**v.x,b*s**v.x);
    if(j===0&&a===1&&b===24)typeset(v.tex);
  }
});

test("0606 6.3 · intercepts, repeated roots, variants with zero and rejection of non-positive powers",()=>{
  for(let i=0;i<bases.length;i++)for(let p=-12;p<=12;p++)for(let q=-24;q<=24;q++){
    const v=candidateData([i,p,q]);
    if(i===0||p===0&&q===0)typeset(v.tex);
    const y=q-(p/2)**2;
    assert.equal(v.roots.length,y<0?2:y===0?1:0);
    if(v.roots.length===2){near(v.roots[0]+v.roots[1],-p);near(v.roots[0]*v.roots[1],q)}
    v.roots.forEach((t,j)=>{
      near(t*t+p*t+q,0);
      assert.equal(v.xs[j]===null,t<=0);
      if(t>0)near(bases[i]**v.xs[j]!,t);
    });
    for(const x of v.good)near(bases[i]**(2*x)+p*bases[i]**x+q,0);
  }
});
