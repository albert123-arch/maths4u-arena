import assert from "node:assert/strict";
import test from "node:test";
import {amCompositeFunctionsDeck as deck} from "../src/lib/public-am-composite-functions-deck";
import {chainInput,compositeTrial} from "../src/lib/public-am-composite-functions-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 1.7 · nested expressions, restrictions and equal functions",()=>{
  checkAdditionalHour(deck,"functions-composites",21,[
    [3,12],13,[0,10],"~fg(x)=9-2x~",[1,-1],
    [4,4,-2],"~2x^2-5~",-6,[0,4],-2,0,
    2,"~x\\leq3/2~",[-2,1],"−2|0|1",2,
    [1,2],"The first output is 1, which g cannot accept.","~x-1,\\ x\\ne1~","It equals x for every non-zero input.",[-1,0,1],0,
    [1,5],-2,[-2,3],"~cb+d=ad+b~",0,
    [4,-4,3],"1/2,2",[-1,0]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(9,"4","0")&&ok(21,"1","-1","0")&&ok(29,"0.5","2")&&ok(30,"0","-1"));
  for(const [n,...a] of [[1,12,3],[2,12],[3,10,0],[5,-1,1],[6,4,0,-2],[8,6],[9,4],[10,2],[11,1],[12,1],
    [14,1,-2],[16,-2],[17,1],[21,-1,1],[22,1],[23,5,1],[24,2],[25,-2,-3],[27,1],[28,4,4,3],[29,2,.5],[30,-1]]){
    assert(!ok(n,...a.map(String)));
  }
});

const slopes=[-2,-1,1,2];
test("Expansion and all agreement decisions use the correct order",()=>{
  const verify=(d:ReturnType<typeof compositeTrial>)=>{
    assert(d.kind==="compare");
    const calc=([a,b,c]:number[],x:number)=>a*x*x+b*x+c;
    for(const x of [-4,-1,0,1,4]){
      assert.equal(calc(d.gf,x)+0,d.q(d.p(x))+0);
      assert.equal(calc(d.fg,x)+0,d.p(d.q(x))+0);
    }
    assert.equal(d.same,[-1,0,1].every(x=>d.q(d.p(x))===d.p(d.q(x))));
    assert.equal(d.firstValue+0,(d.back?d.q(d.x):d.p(d.x))+0);
  };
  for(let x=-4;x<=4;x++)for(const order of [0,1]){
    assert.equal(chainInput(220+41*x),x);
    for(let n=0;n<5;n++)verify(compositeTrial("amOrderChain",[n,x,order,0]));
    for(let i=0;i<4;i++)for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){
      verify(compositeTrial("amExpandChain",[i,j,k,x,order,2]));
      for(let c=0;c<4;c++){
        const d=compositeTrial("amCommuting",[i,j,c,k,x,order,2]);
        verify(d);
        assert(d.kind==="compare");
        assert.equal(d.same,slopes[c]*j+k===slopes[i]*k+j);
        assert.equal(d.gfValue-d.fgValue+0,d.constants+0);
      }
    }
  }
});

test("An affine image must satisfy the entire radical condition including the endpoint",()=>{
  for(const [i,a] of slopes.entries())for(let b=-3;b<=3;b++)for(let k=-2;k<=2;k++)for(const back of [0,1]){
    for(let x=-4;x<=4;x++){
      const d=compositeTrial("amRootDomain",[i,b,k,x,back,2]);
      assert(d.kind==="gate");
      const rad=back?x-k:a*x+b-k;
      assert.equal(d.valid(x),rad>=0);
      assert.equal(d.valid(d.bound),true);
      assert.equal(d.valid(d.bound-.1),!back&&a<0);
      assert.equal(d.valid(d.bound+.1),!!back||a>0);
      if(rad<0)assert.equal(d.answer,"no value");
      else if(Number.isInteger(Math.sqrt(rad)))assert.equal(Number(d.answer.replace("−","-"))+0,(back?a*Math.sqrt(rad)+b:Math.sqrt(rad))+0);
      else assert(d.answer.includes("√"+rad));
    }
  }
});

test("The inner reciprocal gap survives every simplification",()=>{
  for(const h of [-1,0,1])for(const k of [-1,0,1])for(const back of [0,1])for(let x=-4;x<=4;x++){
    const d=compositeTrial("amChainHole",[h,k,x,back,2]);
    assert(d.kind==="gate");
    const mid=1/(x-(back?k:h)),result=1/(mid-(back?h:k));
    const good=Number.isFinite(mid)&&Number.isFinite(result);
    assert.equal(d.valid(x),good);
    assert.equal(d.blocked,!Number.isFinite(mid));
    if(!good)assert.equal(d.answer,"no value");
    else{
      const [n,q=1]=d.answer.replace("−","-").split("/").map(Number);
      assert(Math.abs(n/q-result)<1e-9);
    }
  }
});
