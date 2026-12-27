import assert from "node:assert/strict";
import test from "node:test";
import {amVectorLinesDeck as deck} from "../src/lib/public-am-vector-lines-deck";
import {lineTrial,meetLines,clipRoute} from "../src/lib/public-am-vector-lines-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 13.3c · parallel directions, collinearity and actual crossings",()=>{
  checkAdditionalHour(deck,"vectors-lines",21,[
    -2,"~2\\mathbf i+4\\mathbf j~|~-\\mathbf i-2\\mathbf j~",0,-1,"No, the two multipliers disagree.",
    2,2,"A","Their directions agree, but all four points need not be collinear.","-2,1/2",
    [-5,4],[2,-1],"No, x and y require different values of t.","1/2,-1","The zero vector",
    [0,1],[2,1],[1,2],[-1,1],"3/2,1","The lines are parallel and distinct.",
    "Yes, it is the end of each segment.","Both full lines|Both forward rays","1/2","Only the first ray","Infinitely many","3/2",
    3,"1/4",[2,0]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(10,"-4/2","0.5")&&ok(20,"1.5","2/2")&&ok(29,"0.25"));
  for(const [n,...a] of [[1,2],[3,-1],[4,1],[6,.5],[7,3],[10,0,.5],[11,3,0],[12,1,2],[14,1,-1],[16,1,1],[17,1,2],
    [18,.5,.5],[19,1,1],[20,1,1.5],[24,2],[27,1],[28,-3],[29,4],[30,2,2]])assert(!ok(n,...a.map(String)));
});
test("Common multipliers work for negative and vertical directions, except zero vectors",()=>{
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(let k=-2;k<=2;k++){
    const d=lineTrial("amDirectionPair",[a,b,a*k,b*k,0,2]);
    if(!k||(!a&&!b))assert.match(d.report,/no direction/);
    else assert(d.report.includes("b = "+String(k).replace("-","−")+" times a"));
    const c=lineTrial("amCollinearCheck",[a,b,2*a,2*b,1,2]);
    if(a===-2&&b===-1)assert.match(c.report,/coincide/);
    else assert.equal(c.report.includes("C lies on"),(a+2)*(2*b+1)===(2*a+2)*(b+1));
  }
});
test("Every unique crossing satisfies both rules and both interval checks",()=>{
  const answers=[[1,1],[2,1],[.5,.5],[-1,1],[1.5,1],[],[],[2,2]];
  for(const [i,a] of answers.entries())for(const scope of [0,1,2]){
    const trial=lineTrial("amFinitePaths",[i+1,scope,2]);
    assert(trial.kind==="pair");
    const {meet,A,u,B,w}=trial;
    if(meet.kind!=="One crossing"){assert.equal(meet.kind,i===5?"Distinct parallel lines":"Same line");continue;}
    assert.deepEqual([meet.s,meet.t],a);
    for(const j of [0,1]){
      assert.equal(A[j]+meet.s*u[j],meet.point[j]);assert.equal(B[j]+meet.t*w[j],meet.point[j]);
    }
    assert.equal(trial.report.endsWith("Included"),scope===0||a.every(x=>x>=0&&(scope===1||x<=1)));
    const d=lineTrial("amTwoParameters",[i+1,2*a[0],2*a[1],1,2]);
    assert.match(d.report,/Markers meet/);
  }
  assert.equal(meetLines([0,1],[0,0],[2,3],[0,2]).kind,"Missing direction");
});
test("The guide stops at the correct edge on both vertical and sloping paths",()=>{
  for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)for(const m of [0,1,2]){
    const [p,q]=clipRoute([-2,-1],[x,y],10,m);
    for(const [a,b] of [p,q]){
      assert(Math.abs((a+2)*y-(b+1)*x)<1e-9);
      assert(Math.max(Math.abs(a),Math.abs(b))<=10+1e-8);
    }
    if(m)assert.deepEqual(p,[-2,-1]);
    if(m===2)assert.deepEqual(q,[x-2,y-1]);
  }
});
