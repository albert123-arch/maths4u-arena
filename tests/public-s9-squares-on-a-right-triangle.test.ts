import test from "node:test";
import assert from "node:assert/strict";
import {squaresOnRight9Deck as deck} from "../src/lib/public-s9-squares-on-a-right-triangle-deck";
import {checkLesson} from "./public-lesson-checks";
import {dissection9} from "../src/lib/public-s9-squares-on-a-right-triangle-tools";

test("Rearrange squares and discover the relation between their areas",()=>{
  checkLesson(deck,[
    [36,64],16,52,
    6,[169,13],
    "BC","The two leg squares have total area c².|Doubling both legs multiplies the area on c by four.",
    149,15,
    "~KM^2=KL^2+LM^2~",65,17
  ],[1,4,6,8,10],[1,2,3,4,5,6,7,8,9,10,11,12],4);
});

test("Four congruent cuts and the uncut square meet the frame at its corners and midpoints",()=>{
  for(let x=2;x<=20;x++)for(let y=2;y<=20;y++){
    const {a,b,shift:[u,v],points,centre,area}=dissection9(x,y);
    const size=(p:number[][])=>Math.abs(p.reduce((total,[x0,y0],i)=>{
      const [x1,y1]=p[(i+1)%p.length];return total+x0*y1-y0*x1;
    },0))/2;
    assert.equal(size(points),a*a/4);
    assert.equal(size(centre),b*b);
    assert.equal((u+v)**2+(v-u)**2,area);
    assert.equal(4*size(points)+size(centre),area);
    const moved=points.map(([p,q])=>[p+u,q+v]);
    assert.deepEqual(moved[2],centre[1]);
    assert.deepEqual(moved[1],[(u-v)/2,(v+u)/2]);
    assert.deepEqual(moved[3],[(u+v)/2,(v-u)/2]);
  }
});
