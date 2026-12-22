import test from "node:test";
import assert from "node:assert/strict";
import {pythagorasDeck as deck} from "../src/lib/public-pythagoras-deck";
import {checkLesson} from "./public-lesson-checks";
import {rightTest,pythagorasLabs as labs} from "../src/lib/public-pythagoras-tools";
import {assess} from "../src/lib/public-number-tools";
test("Pythagoras’ theorem keeps exact and rounded evidence separate",()=>{
  checkLesson(deck,[
    "BC","AB|AC","XY² = XZ² + YZ²","M","The included angle is 90°",
    [120,169],10,"The outer square is unchanged|The same four triangles are used",[144,12],"Area of the square on the hypotenuse in m²",
    17,25,29,"12.5","19.24","3.5","~\\sqrt{162}~|~9\\sqrt{2}~",[9,3],
    5,24,9,"13.23","7.9","The answer exceeds 17|The squared length should be 168","No such right triangle exists",48,
    "Right-angled triangle","Triangle without a right angle","No triangle","No triangle","12, 16, 20|9, 40, 41|20, 48, 52","F","No, the exact lengths can differ",
    15,[12,20],"12.04",21,
    16,21.5,4,"No, the diagonal is shorter than the strip",52,"50.0",[5,100],
    13,113,[14,10],[-14,10],"L",[25,25,50],541,
    26,12,"Yes, the two smaller squares add to the largest"
  ],[1,6,11,19,27,34,38,45,52],[1,3,5,6,8,10,11,14,17,19,22,25,27,30,33,35,37,38,41,44,45,48,50,52,53,54],8);
  assert.ok(!assess(deck.fullLesson[42],["50"]).correct);
  assert.ok(assess(deck.fullLesson[42],["50.0"]).correct);
  assert.match(labs.pyLeg.result([5,5]),/Impossible/);
  assert.match(labs.pyCable.result([5,96,7]),/√145/);
});
test("Triangle tests are independent of the side order and require positive area",()=>{
  for(let a=1;a<=65;a++)for(let b=a;b<=65;b++)for(let c=b;c<=65;c++){
    const sorted=rightTest([a,b,c]),turned=rightTest([c,a,b]);
    assert.deepEqual(turned,sorted);
    if(a+b<=c)assert.equal(turned.shape,"No triangle");
    else assert.equal(turned.shape,Math.abs(Math.hypot(a,b)-c)<1e-9?"Right-angled":Math.hypot(a,b)>c?"Acute-angled":"Obtuse-angled");
  }
});
test("Both dissections have identical uncovered area and turning preserves length",()=>{
  for(let a=1;a<=16;a++)for(let b=1;b<=16;b++){
    assert.equal((a+b)**2-4*a*b/2,a*a+b*b);
    assert.equal(labs.pyTiles.result([a,b,0]),labs.pyTiles.result([a,b,1]));
    if(a>=2&&b>=2&&a<=12&&b<=12)assert.equal(labs.pyTurn.result([a,b,0]),labs.pyTurn.result([a,b,217]));
  }
});
