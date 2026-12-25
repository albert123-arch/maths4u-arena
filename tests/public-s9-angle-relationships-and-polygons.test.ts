import test from "node:test";
import assert from "node:assert/strict";
import {angleChain9Deck as deck} from "../src/lib/public-s9-angle-relationships-and-polygons-deck";
import {checkLesson} from "./public-lesson-checks";
import {roof9,legs9} from "../src/lib/public-s9-angle-relationships-and-polygons-tools";

test("use angle relationships with marked sides and a covered result",()=>{
  checkLesson(deck,[
    67,108,138,"It cannot be determined from the information",
    39,98,96,142,38,
    24,88,43,
    143,115,"AB is parallel to CD"
  ],[1,5,10,13],[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],4);
});

test("Every labelled angle agrees with the directions in the SVG",()=>{
  function verify({points,names,values}:ReturnType<typeof legs9>){
    names.forEach((name,i)=>{
      const [p,q,r]=name.split("").map(s=>points["ABCDE".indexOf(s)]);
      const [a,b]=[p[0]-q[0],p[1]-q[1]],[c,d]=[r[0]-q[0],r[1]-q[1]];
      const angle=Math.atan2(Math.abs(a*d-b*c),a*c+b*d)*180/Math.PI;
      assert.ok(Math.abs(angle-values[i])<1e-7,name);
    });
  }
  for(let a=55;a<=80;a++)for(let z=15;z<=40;z++)verify(legs9([a,z]));
  for(let a=60;a<=100;a+=2)for(let b=60;b<=100;b+=2)for(let r=20;r<=50;r+=3){
    const shape=roof9([a,b,r]);verify(shape);
    assert.equal(shape.angles.reduce((s,n)=>s+n),540);
  }
});
