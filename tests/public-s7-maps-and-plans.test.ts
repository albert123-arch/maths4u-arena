import test from "node:test";
import assert from "node:assert/strict";
import {floorPlansDeck as deck} from "../src/lib/public-s7-maps-and-plans-deck";
import {checkLesson} from "./public-lesson-checks";
import {routeKey,spaceCheck} from "../src/lib/public-s7-maps-and-plans-tools";

test("Scale map routes, find a missing key and check two furniture orientations",()=>{
  checkLesson(deck,[
    [750,7500,7.5],[4000,120,5],[1600,160000,8],
    [-3,4,2,4],"Its horizontal sides have length 4|Its vertical sides have length 2|Its perimeter is 12 units",[-2,2,1,6],"The image of the corner is (−4, 2)|The two triangles are congruent|The corner moves 8 units across",[-1,3,-3,-1],
    "Slide it 6 cm|Turn it 180 degrees|Reflect it in a line",[150,1200,12],[64,3200,3.2],[75,15000,15],[2450,2.45],[360,240,600],[250,2300,2.3],[0.5,4,8],
    [9,90],[1800,6,60],[400,9,90],[5,2],[6,2.5,8.5],[3,9,15.5],[12,4.8,1200],[2700,2.7,2],[24,12,4],
    [9,6,30],[8,4,4,2],[60,60,10],[160,140,4,3.5],[120,60,2],[5,50,1],[8,6,3],[9,6.5,31],[10,60],[150,1.6,5.4,3],
    "A shows 50 m in 1 cm|B shows 200 m in 1 cm|A draws the same path four times as long as B","A 6 cm wall line becomes 12 cm|The real room stays the same size|The new scale is 1 to 50",[550,2200,1650],[16,6,10],[840,7,12000],
    "Measure the same wall on paper and in school|Convert the two lengths to matching units|Check the scale on another measured wall",[3,300,12],"2 cm and 5 m|8 cm and 20 m|12 cm and 30 m","1 cm represents 50 m|Scale 1 to 5000|2 cm represents 100 m",[400,12,8],"The first wall gives 3 m per cm|The second claim uses 4 m per cm|The first key predicts 12 m","The long side implies 5 m per cm|The short side implies 6 m per cm|A single uniform scale cannot explain this print",[1500,210,420],[2.5,17.5,0.5],
    [8,150,1.2],[3.6,1.8,120,110],[300,15,11]
  ],[1,4,9,17,26,36,41,50],[1,3,4,6,7,8,9,12,14,16,17,19,23,25,26,28,30,34,35,36,38,40,41,42,44,47,49,50,51,52],11);
});

test("Units agree across map and ground, and a change of drawing scale leaves real fit unchanged",()=>{
  for(let x=1;x<=200;x++)for(let y=0;y<=200;y++){
    const rate=(13*x+7*y)%5000+1;
    const route=routeKey([x/10,y/10,rate]);
    assert.ok(Math.abs(route.cm*route.den/100-route.metres)<1e-8);
    assert.ok(Math.abs(route.km*1000-route.metres)<1e-8);
  }
  for(const q of deck.fullLesson.filter(t=>t.model==="s7DeskSpace")){
    const [x,y,w,h]=q.seed;
    for(const turn of [0,1])for(let n=10;n<=200;n+=10){
      const r=spaceCheck([x,y,w,h,n,turn]),width=turn?h:w,depth=turn?w:h;
      assert.equal(r.fits,width<=x&&depth<=y);
      assert.deepEqual([r.dx,r.dy],[x-width,y-depth]);
      assert.deepEqual(r.plan.map(t=>{const [a,b=1]=t.split("/").map(Number);return a/b;}),[x/n,y/n,width/n,depth/n]);
    }
  }
});
