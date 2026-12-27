import assert from "node:assert/strict";
import test from "node:test";
import {amMixedIntegralsDeck as deck} from "../src/lib/public-am-mixed-integrals-deck";
import {amMixedIntegralsLabs,constantTrial,mixedAnchor,mixedDomain,repairIntegral,splitIntegral} from "../src/lib/public-am-mixed-integrals-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(x:number,y:number,eps=1e-7)=>assert(Math.abs(x-y)<eps,x+" against "+y);
const derivative=(f:(x:number)=>number,x:number)=>(f(x+1e-5)-f(x-1e-5))/2e-5;

test("0606 14.12d · mixed antiderivatives on a common interval",()=>{
  checkAdditionalHour(deck,"int-mixed",21,[
    [2,2],"~\\sin(3x)-2x^4+C~",[1,-5],[3,-2],[2,-2],"The value at 2 is not determined.",[-2,-.5],[-2,1],
    "The integrand is real at 1/2.|On ~x>1/2~ a family is ~(2x-1)^{3/2}+\\sin x+C~.",[1,.75],2,
    "Both derivatives equal 3 at zero.|The corrected cosine coefficient is −4.",1,[2,-4],"~\\cos(4x)+2\\tan x+C~",
    [1,2],-1,"(1, 2)|(4, −1)",[7,0],[-3,2],1,"~e^3~",[2,2],[1/64,3],[28,2],4,"19/4",[2,-1],1,[2,4]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(10,"1","6/8")&&ok(24,"2/128","3")&&ok(27,"38/8"));
  assert(!ok(27,"19/0")&&!ok(24,"1/64")&&!ok(21,"1.01"));
  for(const [n,...a] of [[1,2,4],[3,1,5],[4,3,2],[5,2,2],[7,2,-.5],[8,2,1],[10,2,3],[11,6],[13,2],[14,-2,-4],
    [16,2,1],[17,1],[19,7,7],[20,-3,4],[21,2],[23,1,2],[24,.25,3],[25,27,2],[26,3],[27,4],[28,2,1],[29,-1],[30,1,4]])
    assert(!ok(n,...a.map(String)));
});

test("Signed contributions, common domains and full derivative repairs",()=>{
  for(let i=1;i<=amMixedIntegralsLabs.amIntegralSplit.fields[1][2];i++){
    for(let k=-4;k<=4;k++){
      const d=splitIntegral([k,i,0,2]);
      close(derivative(d.base,d.x),d.total);
      close(splitIntegral([k,i,1,2]).total,d.left);
      close(splitIntegral([k,i,2,2]).total,d.right);
      assert(Math.abs(d.total)<=d.limit);
    }
  }
  for(let i=1;i<=amMixedIntegralsLabs.amMixedDomain.fields[1][2];i++){
    for(let k=-4;k<=4;k++)for(let c=-2;c<=2;c++){
      const d=mixedDomain([k,i,c,2]);
      const valid=i===4?k>=0:i===5?k>0:k!==0;
      assert.equal(d.height!==null,valid);assert.equal(d.gradient!==null,valid);
      if(!valid)continue;
      close(d.height!,d.base(d.x)+c);
      if(k)close(derivative(d.base,d.x),d.gradient!,2e-6);
    }
  }
  for(let i=1;i<=amMixedIntegralsLabs.amIntegralRepair.fields[1][2];i++){
    let matches=0;
    for(let k=-5;k<=5;k++){
      const d=repairIntegral([k,i,2]);
      let match=true;
      for(const t of [-.9,-.25,0,.45,.8]){
        close(derivative(d.fn,t),d.slope(t),1e-6);
        if(Math.abs(d.goal(t)-d.slope(t))>1e-6)match=false;
      }
      assert.equal(match,d.w===k);assert.equal(match,d.report.includes("all gradients match"));
      if(match)matches++;
    }
    assert.equal(matches,1);
  }
});

test("Transferring a constant leaves the whole curve fixed, and a given point fixes one total",()=>{
  for(let i=1;i<=amMixedIntegralsLabs.amCombineConstants.fields[2][2];i++){
    for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++){
      const d=constantTrial([a,b,i,2]);
      for(const t of [-1,-.5,0,.7,1]){
        close(derivative(d.fn,t),d.slope(t));
        if(a<4&&b>-4)close(d.fn(t),constantTrial([a+1,b-1,i,2]).fn(t));
      }
    }
  }
  for(let i=1;i<=amMixedIntegralsLabs.amMixedCondition.fields[1][2];i++){
    let count=0;
    for(let k=-5;k<=5;k++){
      const d=mixedAnchor([k,i,2]);
      if(d.height===d.y)count++;
      assert.equal(d.height===d.y,k===d.need);
      for(let j=0;j<=32;j++){
        const t=d.end*j/32;
        close(derivative(d.fn,t),d.slope(t),1e-6);
        assert(Math.abs(d.fn(t))<=d.limit);
      }
    }
    assert.equal(count,1);
  }
});

test("All starting positions correspond to the stated expressions and exact heights",()=>{
  const v=(n:number)=>deck.fullLesson[n-1].seed;
  const split=(n:number)=>splitIntegral(v(n));
  close(split(1).total,4);close(split(2).total,3*Math.cos(1.5)-1);close(split(3).total,5*Math.sin(.5));
  close(split(4).total,-2);close(split(5).total,-2-2/Math.cos(.5)**2);
  for(const [n,mid] of [[6,1],[7,-.5],[8,-1],[9,.5],[10,-.25],[28,2/3]])close(mixedDomain(v(n)).mid,mid);
  assert.deepEqual([11,12,13,14,15,29].map(n=>repairIntegral(v(n)).w),[2,-4,1,2,2,1]);
  const trial=repairIntegral(v(12));close(trial.slope(0),trial.goal(0));close(trial.goal(Math.PI/4)-trial.slope(Math.PI/4),16);
  assert.deepEqual([16,17,18,19,20,21].map(n=>constantTrial(v(n)).c),[1,2,3,3,-3,0]);
  for(const [n,c,y] of [[22,-2,Math.exp(3)],[23,1,2+2*Math.log(2)],[24,2,Math.PI**3/64+3],
    [25,1,28+2*Math.exp(-2)],[26,3,4],[27,-1,19/4],[30,4,Math.exp(2)+Math.log(4)+4]]){
    const d=mixedAnchor(v(n));
    close(d.need,c);close(d.result-d.k+c,y);
  }
});
