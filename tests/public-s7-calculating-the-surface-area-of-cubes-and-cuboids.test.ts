import test from "node:test";
import assert from "node:assert/strict";
import {netFacesDeck as deck} from "../src/lib/public-s7-calculating-the-surface-area-of-cubes-and-cuboids-deck";
import {checkLesson} from "./public-lesson-checks";
import {matchedFaces,paintOrder} from "../src/lib/public-s7-calculating-the-surface-area-of-cubes-and-cuboids-tools";
import {assessExpression} from "../src/lib/public-expression-check";

test("Stage 7 links nets, face areas, views and paint to whole tins",()=>{
  checkLesson(deck,[
    [6,3,12],"Two 7 by 3 rectangles|Two 7 by 4 rectangles|Two 4 by 3 rectangles",[36,20,45],[16,6,96],[120,60,36],"6*x^2","2*a^2+4*a*h",
    "Opposite faces have equal area.|Three edges meet at a vertex.|All faces are rectangles.",[15,174],[36,54,288],[7,2,118],[96,120,216],[60,348],[30,240],116,"It has exactly two square faces.",[7,294],
    [384,1536],[1300,0.13],[40,4,8],[62,124,7],[48,24],
    9,[25,20,4],[110,22,5],[2,2,230],[124,72],90,
    726,[56,172],[26,4]
  ],[1,8,18,23,29],[1,2,3,4,5,6,7,8,9,11,12,14,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31],3);
});

test("the net and the strip method agree with and without a lid",()=>{
  for(const w of [1,6,15])for(const d of [1,8,15])for(const h of [1,7,12])for(const open of [0,1]){
    const total=2*(w+d)*h+(2-open)*w*d;
    const faces=[0,1,2].map(i=>matchedFaces([w,d,h,i,open]));
    assert.equal(faces.reduce((sum,f)=>sum+f.selected,0),total);
    assert.equal(faces[0].total,total);
    for(const cover of [1,12,100]){
      const p=paintOrder([w,d,h,2,cover,1-open]);
      assert.equal(p.required,2*total);
      assert.ok(p.tins*cover>=p.required&&(p.tins-1)*cover<p.required);
    }
  }
});
test("cube and square-base expressions accept equivalent forms only",()=>{
  for(const [n,yes,no] of [[6,"x*x*6","x^3"],[7,"2*a*(a+2*h)","a*a+4*a*h"]] as const){
    assert.ok(assessExpression(deck.fullLesson[n-1],[yes]).correct);
    assert.ok(!assessExpression(deck.fullLesson[n-1],[no]).correct);
  }
});
