import test from "node:test";
import assert from "node:assert/strict";
import {draftTrianglesDeck as deck} from "../src/lib/public-s8-constructions-deck";
import {checkLesson} from "./public-lesson-checks";
import {centreData,draftTip} from "../src/lib/public-s8-constructions-tools";

test("Stage 8 triangle construction, bisection and centres",()=>{
  checkLesson(deck,[
    [52,65],[52,41],"ASA","RHS",[77,45],[1,2],
    [43,90],43,[47,46],[63,31.5],
    "SAS",[78,46],53,[111,27],"The rays are parallel",[51,57],"It gets longer",[70,60],69,"Use a 39 mm arc centred at A",
    "BC",[54,90],[74,89],0,[90,100],"At B","Increase BC to 94 mm",2,
    52,198,[5,6],[102,12],"39°","C",46,[28,84],
    "Perpendicular bisectors of two sides",[6,0],"Intersect the interior angle bisectors",[7.5,4.5],"The length AB",[6.25,3],
    "ASA",38,48.5
  ],[1,7,11,21,29,37,43],[1,2,4,6,7,8,10,11,14,15,18,20,21,23,25,28,29,31,32,34,37,38,39,41,43,44,45],8);
});

test("SAS, ASA and RHS give the expected distances including obtuse and impossible cases",()=>{
  const close=(x:number,y:number)=>assert.ok(Math.abs(x-y)<1e-8);
  for(const angle of [32,60,90,114,148]){
    const [x,y]=draftTip("s8SAS",[68,45,angle])!;
    close(Math.hypot(x,y),45);
    close(Math.atan2(y,x)*180/Math.PI,angle);
  }
  for(const [a,b] of [[46,79],[110,40],[30,110]]){
    const [x,y]=draftTip("s8ASA",[70,a,b])!;
    close(Math.atan2(y,x)*180/Math.PI,a);
    close(Math.atan2(y,70-x)*180/Math.PI,b);
  }
  assert.deepEqual(draftTip("s8RHS",[54,90]),[0,72]);
  assert.equal(draftTip("s8RHS",[47,47]),null);
  assert.equal(draftTip("s8RHS",[50,49]),null);
  assert.equal(draftTip("s8ASA",[60,89,91]),null);
});

test("Both centres satisfy three equal distances for every grid setting",()=>{
  for(let x=2;x<=10;x++)for(let h=3;h<=12;h++){
    const {o,i,r,radius}=centreData([x,h]),p=[[0,0],[12,0],[x,h]];
    for(const [j,[a,b]] of p.entries()){
      const [c,d]=p[(j+1)%3];
      assert.ok(Math.abs(Math.hypot(a-o[0],b-o[1])-radius)<1e-8);
      const distance=Math.abs((c-a)*(i[1]-b)-(d-b)*(i[0]-a))/Math.hypot(c-a,d-b);
      assert.ok(Math.abs(distance-r)<1e-8);
    }
  }
});
