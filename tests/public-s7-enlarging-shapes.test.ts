import test from "node:test";
import assert from "node:assert/strict";
import {scaleShapesDeck as deck} from "../src/lib/public-s7-enlarging-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {compareFrame,fromCentre} from "../src/lib/public-s7-enlarging-shapes-tools";

test("Compare similar shapes, enlarge from a given centre and verify perimeters",()=>{
  checkLesson(deck,[
    [12,8,90],[5,5,15],[8,5,0],[4,12,9],[6,9,4],[-12,4,12],
    [1,2,7,2,1,6],[3,-2,7,-5],[-3,1,5,5],"The image measures 12 by 6|Corresponding angles stay equal|The two rectangles are similar","The width is correct|The height should be 6|The trial is two units too tall","Every vertex stays in place|The image is congruent to the object|Changing the centre still gives the same image",
    [12,0,0,8,-12,8],[12,-9,14,-4],[-6,3,3,3,-6,9],[9,6,5,1],[3,3,2,4],"(0, 0)|(9, 0)|(0, 6)","The horizontal step is correct|The vertical step must increase by one|The two edges have different directions","Each corresponding length is four times as long|Each corresponding angle stays equal|Every vertex lies on its ray from the centre",[5,1,10],
    [14,8,14,16],[7,4,22,10],[22,66,44],[26,20,104],[18,5,30,15],[28,112,8],[6,18,12,60],[7,21,84],[5,70,5],[15,66,4],
    "The required perimeter is 32|The proposed perimeter is 32|The corresponding sides use different factors","4 by 3|12 by 9|20 by 15","The chosen vertex stays fixed|The perimeter triples|The angle at the chosen vertex stays the same",
    [4,12,88],[-3,2,-8,8],[6,42,12,90]
  ],[1,7,13,22,32,35],[1,2,4,5,6,7,8,9,10,11,12,13,14,16,18,20,21,22,23,24,26,28,30,32,33,34,35,36,37],2);
});

test("All edge vectors use one factor, including sloping edges and a fixed vertex",()=>{
  for(const c of deck.fullLesson.filter(t=>t.model==="s7FromCentre")){
    const [x,y,u,v]=c.seed;
    for(let k=1;k<=6;k++)for(let s=0;s<4;s++){
      const {corners,image}=fromCentre([x,y,u,v,k,s]);
      corners.forEach(([a,b],i)=>{
        assert.deepEqual(image[i],[a*k+u*(1-k),b*k+v*(1-k)]);
        const j=(i+1)%corners.length;
        assert.equal(image[i][0]-image[j][0],(a-corners[j][0])*k);
        assert.equal(image[i][1]-image[j][1],(b-corners[j][1])*k);
      });
    }
  }
  for(let w=1;w<=15;w++)for(let h=1;h<=15;h++)for(let k=1;k<=8;k++)for(let e=0;e<=8;e++){
    const g=compareFrame([w,h,k,e]);
    assert.equal(g.perimeter,g.before*k+2*e);
    assert.equal(g.valid,g.width*h===g.height*w);
  }
});
