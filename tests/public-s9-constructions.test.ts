import test from "node:test";
import assert from "node:assert/strict";
import {arcs9Deck as deck} from "../src/lib/public-s9-constructions-deck";
import {checkLesson} from "./public-lesson-checks";
import {ring9,compass9} from "../src/lib/public-s9-constructions-tools";

test("construct exact angles and characterise four regular polygons",()=>{
  checkLesson(deck,[
    36,60,2,30,15,
    "44",43,90,45,"The point is equally distant from A and C",
    6,186,120,"Square",45,135,"All interior angles are equal",1,
    90,"Put both marks the same distance from O","Equal radii large enough to cross away from O",32,"On the perpendicular bisector",2,"Its perpendicular bisector misses the proposed centre",
    75,120,135,"1/2",15,
    22.5,"Bisect the four right angles between perpendicular diameters",60
  ],[1,6,11,19,26,31],[1,2,4,5,6,8,9,11,13,14,15,18,19,20,22,24,26,27,29,31,32,33],6);
});

test("Each arc crosses at the prescribed distance and both rings are regular",()=>{
  const dist=(a:number[],b:number[])=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const equal=(a:number,b:number)=>assert.ok(Math.abs(a-b)<1e-8);
  for(let r=25;r<=50;r++)for(const mode of [1,2]){
    const {a,b,c,p,o,up,down,right,angle}=compass9([mode,r,5]);
    for(const u of [o,p])for(const v of [a,b])equal(dist(u,v),2*r);
    if(right)for(const u of [up,down])for(const v of [a,c])equal(dist(u,v),2.5*r);
    else equal(dist(a,b),2*r);
    equal(Math.atan2(o[1]-p[1],p[0]-o[0])*180/Math.PI,angle/2);
  }
  for(let r=20;r<=55;r++)for(let k=1;k<=4;k++){
    const {vertices,inner,n,centre,circle}=ring9([k,r,5]);
    for(const list of [vertices,inner])for(let i=0;i<n;i++){
      equal(dist(list[i],list[(i+1)%n]),dist(list[0],list[1]));
      equal(dist(centre,list[i]),list===vertices?circle:circle*Math.cos(Math.PI/n));
    }
  }
});
