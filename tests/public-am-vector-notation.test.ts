import assert from "node:assert/strict";
import test from "node:test";
import {amVectorNotationDeck as deck} from "../src/lib/public-am-vector-notation-deck";
import {traceTrip,unitText} from "../src/lib/public-am-vector-notation-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 13.1 · signs, order, equal displacements and simultaneous conditions",()=>{
  checkAdditionalHour(deck,"vectors-components",21,[
    [3,-2],"~\\overrightarrow{PQ}~",[5,1],[0,-4],"~4\\mathbf j-2\\mathbf i~|Two west and four north",
    [6,2],[3,-5],"~-4\\mathbf i~",[0,0],"Only the bottom entry",
    [1,1],[1,-2],[1,-1],[-3,2],[1,1],
    [4,-3],"~(5,-3)~ to ~(3,1)~",[-4,2],"Equal lengths|Equal horizontal changes",[3,2],
    [5,-2],-3,"No real t works.",3,"~3\\mathbf i~|~4\\mathbf j-\\mathbf i~|~\\mathbf i+2\\mathbf j~","-1/2",[3,2],
    [-5,2],[2,-1],"No value of t reaches the target."
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(26,"-0.5")&&ok(1,"9/3","-6/3"));
  for(const [n,...a] of [[1,3,2],[6,-2,2],[7,-3,5],[9,3,-2],[13,-1,1],[15,2,-2],[18,-4,4],
    [20,9,-6],[21,3,-1],[22,1],[24,-1],[26,0],[27,3,-2],[28,5,-2],[29,-4,-5]])assert(!ok(n,...a.map(String)));
});

test("Every pair of endpoints reverses both entries and a closed trip has no direction",()=>{
  for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++)for(let d=-5;d<=5;d++){
    const f=traceTrip("amReverseTrip",[a,b,c,d,0,0,2]),r=traceTrip("amReverseTrip",[a,b,c,d,1,0,2]);
    assert.equal(f.zero,a===c&&b===d);
    assert.equal(f.delta[0]+a,c);assert.equal(f.delta[1]+b,d);
    assert.equal(f.delta[0]+r.delta[0],0);assert.equal(f.delta[1]+r.delta[1],0);
  }
  assert.deepEqual([[0,0],[1,0],[0,-1],[-1,2],[3,-1]].map(([x,y])=>unitText([x,y])),["0","i","−j","−i + 2j","3i − j"]);
});
test("Carry an arrow and reproduce its changes at the origin",()=>{
  for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++){
    for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
      const t=traceTrip("amCarryArrow",[a,b,x,y,0,2]);
      assert.deepEqual(t.delta,[x,y]);assert.deepEqual(t.B,[a+x,b+y]);
    }
    assert(traceTrip("amMatchRoute",[x,y,x,y,0,2]).same);
    assert(!traceTrip("amMatchRoute",[x,y,x+1,y,0,2]).same);
  }
});
test("The parameter must satisfy both equations at once",()=>{
  for(let t=-3;t<=5;t++)for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++){
    const d=traceTrip("amRouteParameter",[t,x,y,2]);
    assert.equal(d.delta[0]+d.delta[1],3);
    assert.equal(d.same,t===x-2&&t===1-y);
  }
});
