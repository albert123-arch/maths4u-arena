import test from "node:test";
import assert from "node:assert/strict";
import {similarityDeck as deck} from "../src/lib/public-similarity-deck";
import {checkLesson} from "./public-lesson-checks";

import {coneFractions,scaleFactors,similarityLabs as labs} from "../src/lib/public-similarity-tools";
import {publicLessonsFor} from "../src/lib/public-lesson";
test("Similar shapes, scaling in three dimensions and recovering ratios",()=>{
  checkLesson(deck,[
    "Their angles rule out similarity",112,"30 by 20|18 by 27","TP",[103,81],"Equal corresponding angles|One ratio for all matching sides","The length factors are 1.5 and 1.8","Two squares|Two regular hexagons",
    17.5,"6/11",27.5,2.85,6.3,[24,16],112,5.1,90,150,
    9,0.16,81,"It is multiplied by 2.25",69,27.75,75,92,"There is an extra 1% from the corner","7/16",
    2.25,20,42,20,"No, their proportions differ",14,2,[27,75],6.4,
    4,7500,600,"Area of a lid|Total inside surface area",10.8,64,21,"Base areas stay fixed while wall areas double",
    [25,125],144,270,843.75,250,"3/4",72.8,[6.25,15.625],16,40,
    "Cube root of 64",24,14,216,192,[150,294],36,135,
    "Tip cone and original cone",90,585,"98/125",10,[750,48],
    39,648,"26/27"
  ],[1,9,19,29,38,46,56,64,70],[1,3,6,9,12,15,18,19,21,25,29,33,36,38,41,45,46,48,52,55,56,59,62,64,66,69,70,71,72],8);
  assert.deepEqual(publicLessonsFor("geometry-similar-lengths").map(d=>d.section),["11.2","11.3","19.4","21.7","23.1"]);
  assert.match(labs.shapeHinge.result([53,54,120,270]),/not similar/);
  assert.match(labs.shapeBoxes.result([4,4,212,1]),/Base area × 1 · height × 2 · volume × 2 · not similar/);
  assert.match(labs.shapeStack.result([3,7,50]),/0 cubes left/);
});

test("All positive scale pairs and cuts preserve the length, area and volume relationships",()=>{
  function read(s:string){const [n,d=1]=s.split("/").map(Number);return n/d;}
  for(let a=1;a<=12;a++)for(let b=1;b<=12;b++){
    const [k,s,v]=scaleFactors(a,b).map(read);
    const [h,removed,kept]=coneFractions(a,b).map(read);
    assert.equal(k*a,b);
    assert.ok(Math.abs(s*a*a-b*b)<1e-10);
    assert.ok(Math.abs(v*a*a*a-b*b*b)<1e-10);
    assert.ok(Math.abs((a+b)*h-a)<1e-10);
    assert.ok(Math.abs(removed-h*h*h)<1e-12);
    assert.ok(Math.abs(removed+kept-1)<1e-12);
  }
});
