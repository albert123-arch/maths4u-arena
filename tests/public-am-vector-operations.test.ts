import assert from "node:assert/strict";
import test from "node:test";
import {amVectorOperationsDeck as deck} from "../src/lib/public-am-vector-operations-deck";
import {vectorWork} from "../src/lib/public-am-vector-operations-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

test("0606 13.3a · vector operations and resultant lengths",()=>{
  checkAdditionalHour(deck,"vectors-components",21,[
    "Displacement|Velocity",[8,0],[7,5],"In the same direction",[7,3],
    [2,1],"~\\overrightarrow{AC}~",[3,-2],3,5,
    [3,-1],"~\\overrightarrow{AB}~",[-2,1],"The two differences have equal length.|Their sum is zero.",5,
    [6,-4],"3/2,-9/2","15/2","-1/2","The zero vector with no direction",
    [7,-8],3,[3,-1],[2,-1],"No, every sum has opposite components.",16,[-2,2],
    2,[4,-5],[3,-2]
  ]);
  const ok=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(ok(17,"1.5","-4.5")&&ok(19,"-0.5")&&ok(27,"2","-2"));
  for(const [n,...a] of [[2,0,8],[3,5,7],[5,7,-3],[6,2,-1],[8,3,2],[9,-3],[10,7],[11,1,-5],[13,2,-1],[15,25],
    [16,-6,4],[17,3,-9],[18,-7.5],[19,.5],[21,-1,-4],[22,-3],[23,6,-2],[24,1,-2],[26,20],[27,2],[28,5],[29,0,-7],[30,2,-3]])assert(!ok(n,...a.map(String)));
});
test("Two legs measure a distance that bounds the resultant, with equality for forward motion",()=>{
  for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(const turn of [0,1]){
    const d=vectorWork("amMeasureTrip",[a,b,turn,2]);
    const walked=Math.abs(a)+Math.abs(b);
    assert(d.square<=walked**2);
    assert.equal(d.square===walked**2,a*b===0||(!turn&&a*b>0));
    assert(d.report.startsWith("Distance "+walked+" ·"));
  }
});
test("Swapping legs and joining tips preserve the intended result",()=>{
  for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)for(const order of [0,1]){
    const v=[x,y,a,b,order,0,2],sum=vectorWork("amHeadToTail",v),diff=vectorWork("amTakeAwayVector",v);
    assert.deepEqual(sum.mid,order?[a,b]:[x,y]);
    assert.deepEqual(sum.tip,[x+a,y+b]);assert.deepEqual(diff.total,[x-a,y-b]);
    assert.equal(diff.tip[0]-diff.start[0],x-a);assert.equal(diff.tip[1]-diff.start[1],y-b);
    assert.equal(sum.square+diff.square,2*(x*x+y*y+a*a+b*b));
  }
});
test("Half steps change the length by the absolute scale factor",()=>{
  for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)for(let k=-6;k<=6;k++){
    const d=vectorWork("amSignedScale",[x,y,k,2]);
    assert.equal(d.square,k*k*(x*x+y*y)/4);
    assert.equal(d.tip[0],x*k/2);assert.equal(d.tip[1],y*k/2);
  }
});
test("Signed weights are applied before addition, including complete cancellation",()=>{
  for(let m=-3;m<=3;m++)for(let n=-3;n<=3;n++)for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++){
    const d=vectorWork("amResultantTarget",[a,b,b,a,m,n,0,2]);
    assert.equal(d.total[0],a*m+b*n);assert.equal(d.total[1],b*m+a*n);
    assert(Math.max(...d.tip.map(Math.abs),...d.mid.map(Math.abs))<=5*d.stride);
  }
});
