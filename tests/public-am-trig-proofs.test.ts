import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amTrigProofsDeck as deck} from "../src/lib/public-am-trig-proofs-deck";
import {amTrigProofsLabs,proofCards,proofTrial,proofAngle,proofReasons,type AmTrigProofsModel} from "../src/lib/public-am-trig-proofs-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const close=(a:number,b:number)=>assert(Math.abs(a-b)<1e-10*Math.max(1,Math.abs(a),Math.abs(b)),a+" vs "+b);
test("0606 10.6 · steps and reasons, original restrictions and required values",()=>{
  checkAdditionalHour(deck,"trig-identity-proofs",21,[
    "The equality holds at 45°.",[1,0],"~\\cos x\\ne0~","0°|90°|180°|270°",3,
    "~\\sin^2x+\\cos^2x~",5,"~1-\\cos^2x=\\sin^2x~","~\\cos x\\cot x~",3,
    "~\\sin x\\cos x~",6,[2,2],"If ~c=-1~, then ~s=0~, which is excluded.",2,[2,2],
    "~1-\\cos x~",[90,2],1,9,"~\\cos x\\ne-1~",
    "Use ~s^2+c^2=1~.","~\\sin^2x~","~\\operatorname{cosec}x+1~",1,-.5,2,
    [90,270],16,6
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(26,"-4/8")&&ok(28,"270","90")&&ok(30,"12/2"));
  for(const [n,...z] of [[2,0,1],[5,10],[7,1],[10,0],[12,12],[13,1,2],[15,-2],[16,2,1],[18,90,0],[19,0],[20,3],[25,2],[26,.5],[27,1],[28,0,180],[29,4],[30,3]]){
    assert(!ok(n,...z.map(String)));
  }
});

test("All proof lines render, the domain comes from the original sides and a counterexample is real",()=>{
  const holes=[
    [[],[],[90,270],[0,90,180,270,360]],
    [[0,180,360],[90,270],[90,270],[0,180,360]],
    [[0,90,180,270,360],[0,180,360],[90,270],[90,270]],
    [[180],[90],[90,270],[0,180,360]],
    [[90,270],[90,270],[0,90,180,270,360],[0,180,360]]
  ];
  for(const [i,key] of (Object.keys(amTrigProofsLabs) as AmTrigProofsModel[]).entries()){
    for(const [j,proof] of proofCards[key].entries()){
      assert.equal(proof.steps.length,4);
      for(const [tex,reason] of proof.steps){
        katex.renderToString(tex,{throwOnError:true,strict:"error"});
        assert(reason.length>4);
      }
      for(let x=0;x<=360;x++){
        const input=key==="amProofReview"?[j,x,4,j,2]:[j,x,4,2];
        const d=proofTrial(key,input);
        assert.deepEqual(d.blocked,holes[i][j]);
        assert.equal(d.valid,!holes[i][j].includes(x));
        assert.equal(Boolean(d.sides),d.valid);
        assert(!/NaN|Infinity|undefined/.test(d.report));
        if(d.sides){
          if(i===0&&j===1)assert.equal(d.reading,x%90===45?"Equal at this angle":"Counterexample");
          else close(d.sides[0],d.sides[1]);
        }
      }
    }
  }
});

test("The line controls and reason cards identify a unique legal step",()=>{
  assert.equal(new Set(proofReasons).size,4);
  for(let i=0;i<=24;i++)assert.equal(proofAngle(52+14*i),i*15);
  for(let card=0;card<4;card++)for(let step=1;step<=4;step++)for(let answer=0;answer<4;answer++){
    const d=proofTrial("amProofReview",[card,30,step,answer,2]);
    assert.equal(d.lines.length,step);
    assert.equal(d.response.startsWith("Correct"),card===answer);
    assert.equal(d.reason,proofReasons[card]);
  }
  assert.equal(proofTrial("amConjugatePath",[0,180,4,2]).sides,null);
  assert.equal(proofTrial("amClaimCheck",[1,45,1,2]).answer,"False claim · test 0°");
});

test("0606 10.6 · independently evaluate coefficients at off-grid angles",()=>{
  for(let i=1;i<180;i++){
    const a=i*.037,s=Math.sin(a),c=Math.cos(a);
    close(7*s*s+7*c*c-4,3);
    close(5*c+5*s*(s/c),5/c);
    close(3*c+3*s*s/c,3/c);
    close(6*s/c+6*c/s,6/(s*c));
    close((1+c)**2+s*s,2+2*c);
    close((1-s)/c+c/(1-s),2/c);
    close((1+c)**2-s*s,2*c+2*c*c);
    close((3/s-3*c/s)*(3/s+3*c/s),9);
    close((4/c+4*s/c)*(4/c-4*s/c),16);
    close(3/(1+s)+3/(1-s)-6,6*(s/c)**2);
    close(c*c/s+s,1/s);
    close(1/(1-c)+1/(1+c),2/(s*s));
  }
});
