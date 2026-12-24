import test from "node:test";
import assert from "node:assert/strict";
import {slideShapesDeck as deck} from "../src/lib/public-s7-translating-2d-shapes-deck";
import {checkLesson} from "./public-lesson-checks";
import {slideChain,repairedSlide} from "../src/lib/public-s7-translating-2d-shapes-tools";

test("Translate, restore and combine moves on points, segments and shapes",()=>{
  checkLesson(deck,[
    [3,7],[-5,-4],[-3,-5,-3,2],[2,-2,6,-2,2,0],[-8,1,3,9],[-6,3,-3,5,10],
    [2,6,1],[2,1,2],[1,1,5,1],"Lengths of corresponding sides|Sizes of corresponding angles|Direction of the base from A to B","From (4, −3) to (2, 2)|From (0, 0) to (−2, 5)|From (−5, 1) to (−7, 6)",[5,4,5,-1],
    "(-1, -1)|(-1, 1)|(-4, 1)","Five right then three down|Three down then five right|Seven right then two left and three down",[-5,6,-3,4],"The third vertex also needs checking|The direction of each corresponding side matters|A different move for the third vertex rules out a translation",
    [-3,5],[8,-9,5,-3],[7,1,3,3],[-2,1,5,7],[0,-6,2,-5],[-3,1,1,1,-3,3],[6,-6,-3,1],
    "Three right and four down|Four down followed by three right|Five right, two left and four down","The direct translation is 2 right and 5 up|Doing the second translation first gives the same final image|All corresponding side lengths stay equal","Add the signed horizontal changes|Add the signed vertical changes|Check the combined move on another vertex",[3,1,-2,-5,2,-8],[-6,3,-2,8],
    [-2,-5],[9,2],[-2,-5,1,-4]
  ],[1,7,13,17,24,29],[1,2,4,5,6,7,8,10,11,12,13,14,15,16,17,18,20,22,23,24,25,26,27,28,29,30,31],4);
});

test("Both orders agree with the direct slide, and only the chosen corner changes",()=>{
  for(const {seed,model} of deck.fullLesson){
    if(model==="s7SlideChain"){
      const [x,y,a,b,c,d]=seed;
      for(const type of [0,1,2]){
        const {start,middle,end}=slideChain([x,y,a,b,c,d,2,type]);
        assert.deepEqual(end,start.map(([u,w])=>[u+a+c,w+b+d]));
        assert.deepEqual(middle,start.map(([u,w])=>[u+a,w+b]));
        assert.deepEqual(slideChain([x,y,c,d,a,b,2,type]).end,end);
      }
    }
    if(model==="s7RepairSlide"){
      const [x,y,a,b]=seed;
      for(let i=1;i<=3;i++)for(let e=-3;e<=3;e++){
        const {original,trial}=repairedSlide([x,y,a,b,i,e]);
        assert.deepEqual(trial,original.map(([u,w],j)=>[u+a+(i===j+1?e:0),w+b]));
      }
    }
  }
});
