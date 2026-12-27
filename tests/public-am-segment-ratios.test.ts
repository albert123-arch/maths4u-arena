import assert from "node:assert/strict";
import test from "node:test";
import {amSegmentRatiosDeck as deck} from "../src/lib/public-am-segment-ratios-deck";
import {segmentTrial} from "../src/lib/public-am-segment-ratios-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9);
test("0606 13.3b · divide a segment internally, extend it and compare joining arrows",()=>{
  checkAdditionalHour(deck,"vectors-ratios",21,[
    [-1,-1],"3/2,-1/2",[3,-4],[-2,1],"~\\mathbf a+\\mathbf b=\\mathbf 0~",
    "3/8",[1,0],"3/4","~(5\\mathbf a+2\\mathbf b)/7~","2,1/3",[3,1],
    [4,-2],[-5,4],"13/2,-4",-2,"No, only its horizontal coordinate agrees.",
    "Beyond A on the side away from B",[4,-3],"-1/2","3/2","~(3\\mathbf a+\\mathbf b)/4~|~(\\mathbf a+\\mathbf b)/2~",
    [-3,1],9,"1/4","~(3\\mathbf b-2\\mathbf a)/4~","3/4",[1,-2],[-2,3],[7,7],"-3/4"
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(10,"2","2/6")&&ok(19,"-0.5")&&ok(30,"-6/8"));
  for(const [n,...a] of [[1,-2,-2],[2,3,-1],[3,3,4],[4,-4,2],[6,.6],[7,1,1],[8,.25],[10,2,.33],[11,6,2],
    [12,2,-1],[13,-2,2],[14,6.5,4],[15,2],[18,5,-5],[19,.5],[20,.75],[22,3,-1],[23,3],[24,.75],[26,1.5],[27,-1,2],[28,1,-1],[29,6,9],[30,.75]])assert(!ok(n,...a.map(String)));
});
test("Internal ratios divide the journey into the requested numbers of equal steps",()=>{
  for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)for(let m=1;m<=5;m++)for(let n=1;n<=5;n++){
    const v=[x,-1,3,y,m,n,0,2],f=segmentTrial("amInternalParts",v),r=segmentTrial("amHiddenEndpoint",v);
    for(const d of [f,r])for(const i of [0,1]){
      near((d.P[i]-d.A[i])*n,(d.B[i]-d.P[i])*m);
      assert(Math.max(Math.abs(d.B[i]),Math.abs(d.P[i]))<=5*d.stride);
    }
    if(x===3&&y===-1)assert.match(f.report,/No unique division ratio/);
    if(n===m)assert.deepEqual(f.P,segmentTrial("amSegmentMid",[x,-1,3,y,0,2]).P);
  }
});
test("Directed quarter steps distinguish endpoints, extensions and the open segment",()=>{
  for(let k=-4;k<=8;k++){
    const d=segmentTrial("amExtendedRoute",[-1,2,3,-2,k,2]);
    assert.deepEqual(d.P,[k-1,2-k]);
    assert(d.report.endsWith(k<0?"Before A":!k?"At A":k<4?"Between A and B":k===4?"At B":"Beyond B"));
  }
});
test("The triangle experiment checks direction even at the limiting positions",()=>{
  for(let k=0;k<=4;k++)for(let l=0;l<=4;l++){
    const d=segmentTrial("amTriangleSection",[4,2,-2,4,k,l,0,2]);
    assert(d.S&&d.T);
    const dx=d.T[0]-d.S[0],dy=d.T[1]-d.S[1];
    assert.equal(dx*2+6*dy===0,k===l);
    assert.equal(d.report.includes("ST parallel"),k===l&&k>0&&k<4);
    if(k===l){near(dx,-6*k/4);near(dy,2*k/4);}
    assert.match(segmentTrial("amTriangleSection",[1,-2,2,-4,k,l,1,2]).report,/No triangle/);
  }
});
