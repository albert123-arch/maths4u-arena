import test from "node:test";
import assert from "node:assert/strict";
import {circleAnglesDeck as deck} from "../src/lib/public-circle-angles-deck";
import {checkLesson} from "./public-lesson-checks";
import {arcPoints,cyclicPoints,similarPoints,alternatePoints} from "../src/lib/public-circle-angles-tools";
import type {XY} from "../src/lib/public-circles-tools";

test("19.4 distinguishes Core right angles and Extended angle arguments",()=>{
  checkLesson(deck,[
    "C is on the circle|Angle ACB is 90°|Angle ABC is 56°",[90,43],[45,45],[62,62],[90,54],[67,90],[36,54],[32,58],
    "PA = PB|Angle OAP equals angle OBP|Angle APO equals angle OPB",[29,61],[68,44],[49,49],
    [39,90],
    [62,62],[56,56,1.5],"Angle ADB is 138°|The intercepted arcs total 360°",[54,126],"The two rim angles are equal|The central angle on that arc is twice ACB",[28,28],[37,143],[106,53],[126,117],[71,71],[33,147],[46,134],[72,108],
    "A and C|B and D","Square|Rectangle","75° 100° 105° 80°|90° 90° 90° 90°",[112,75],[35,78,102],[97,83],"BAC and BDC|ABD and ACD","Each angle is 90°|The diagonals have equal lengths","Every simple quadrilateral has that sum|Opposite pairs need a separate check",
    [1.5,1.5],[0.4,2.5],[1.5,2.25],"BAX = CDX|ABX = DCX|AXB = DXC","DX / AX|CX / BX",[2,14],
    "AT is a tangent|AB is a chord|OA is a radius",[38,90],[61,29],"Alternate segment theorem|Radius perpendicular to tangent","TAB|ACB",[27,63],[56,56],[67,134],[55,70],[74,16],[48,48],[39,78],[27,126],[52,104],
    "OA and OB are radii of the same circle|Triangle OAB is isosceles","OAT is a right angle|AOB is twice ACB for the same arc|OA equals OB",[118,59,59],[16,55,110],
    [90,37],[63,109],[66,66]
  ],[1,9,13,14,27,36,42,56,60],[1,2,5,8,9,11,13,14,16,18,22,26,27,29,31,34,36,39,41,42,44,47,50,54,56,58,59,60,61,62],8);
});

const length=(a:XY,b:XY)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function measure(a:XY,b:XY,c:XY){
  const u=length(a,b),v=length(b,c);
  return Math.acos((u*u+v*v-length(a,c)**2)/(2*u*v))*180/Math.PI;
}
function near(a:number,b:number){assert.ok(Math.abs(a-b)<1e-7);}

test("measured angles intercept the right arcs, including opposite segments",()=>{
  for(let n=24;n<=78;n++)for(let pos=140;pos<=220;pos+=5)for(const side of [0,1]){
    const {a,b,c,d}=arcPoints([n,pos,side]);
    near(measure(a,c,b),n);
    near(measure(a,d,b),side?180-n:n);
  }
  for(let x=55;x<=125;x++)for(let y=55;y<=125;y++){
    const [a,b,c,d]=cyclicPoints([x,y]);
    near(measure(b,a,d),x);near(measure(a,b,c),y);
    near(measure(b,c,d),180-x);near(measure(a,d,c),180-y);
  }
});

test("the similarity scale applies to both arms, and alternate angles survive moving C",()=>{
  for(let u=4;u<=18;u++)for(let v=4;v<=18;v++){
    const {points:[a,b,c,d],meet:x}=similarPoints([u,v]);
    near(length(c,d)/length(a,b),v/u);
    near(length(x,d)/length(a,x),v/u);
    near(length(x,c)/length(b,x),v/u);
  }
  for(let i=22;i<=80;i++)for(let j=-40;j<=40;j++){
    const {a,b,c,t}=alternatePoints([i,j]);
    near(measure(t,a,b),i);near(measure(a,c,b),i);near(measure([0,0],a,t),90);
  }
});
