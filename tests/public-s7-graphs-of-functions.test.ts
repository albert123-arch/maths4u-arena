import test from "node:test";
import assert from "node:assert/strict";
import {functionGraphsDeck as deck} from "../src/lib/public-s7-graphs-of-functions-deck";
import {checkLesson} from "./public-lesson-checks";
import {imageAt,linear,compareLines,windowSegment,functionGraphsLabs} from "../src/lib/public-s7-graphs-of-functions-tools";

test("Build a table of values and compare graph heights at equal inputs",()=>{
  checkLesson(deck,[
    [-4,-2,0,2,4],[-6,0,6,3],"(-2, -6)|(0, 0)|(4, 12)",[6,2,3],[0,8,16,3],"5t","Separate points at whole inputs|A point at (4, 12)|Zero cost at zero notebooks",
    [-5,-4,-1,4],"(-5, -2)|(-3, 0)|(2, 5)",[-1,3],[1,3],[6,2,0,-4],"It passes through the origin|Moving one unit right lowers y by three|The point (−2, 6) belongs",[-6,6,12],[8,4,2],"4 per square|5 per square",
    [6,9,1],[-1,0,1,2],"The y-axis crossing is (0, −2)|The x-axis crossing is (2, 0)|The graph rises from left to right",[12,2],[-12,2],[12,0],[-3,8],[-6,-7],[10,3],[-3,0,4],[10,8,20],
    [-15,15,3],"The point is (−4, 8)|It lies on y = −2x",[6,15,30],[0,24,40,6],"4x",[7,3,31.5],"The trebling line is higher|The vertical gap equals x|Both outputs increase when x increases",
    "The empty packet weighs 5 g|An extra gram of seeds adds 1 g to the total","They are parallel|The first is five units higher at every x|Both rise one unit per step right","y = x − 3","y = −4x|y = x|y = 0","A is higher at x = −2|B is higher at x = 1|They meet at zero","B falls three units for one step right|A is higher when x is positive","A rise of one per unit right|A constant difference between output and input","The origin belongs|The height at x = 1 equals m|Doubling x doubles y","c = 0 and m = 1","(2, −2)","B gives four credits at zero visits|Both give eight after four visits|A gives more after five visits",
    "A continuous segment from (0, 0) to (5, 10)","9x","(1, 6)|(4, 24)","x+5","The straight lines cross at x = 2.5|There is no whole-visit tie|A leads at three visits",[2,6,2],"It moves three units right|It moves six units up|The new point is (5, 10)",
    [8,0,-4,4],[2,-3],[3,6,4]
  ],[1,8,17,28,35,46,53],[1,3,4,6,7,8,10,12,14,16,17,19,21,24,27,28,29,32,34,35,36,39,41,43,45,46,49,50,51,53,54,55],4);
});

test("Clip each graph to its labelled scales and compare lines by exact crossings",()=>{
  for(const mode of [0,1])for(let k=-5;k<=5;k++)for(let step=1;step<=5;step++){
    const rule=linear(k,mode),[left,right]=windowSegment(rule,step);
    assert.ok(left>=-5&&right<=5&&left<=right);
    for(const x of [left,right])assert.ok(Math.abs(imageAt(rule,x))<=5*step);
    for(let x=-5;x<=5;x++)assert.equal(x>=left&&x<=right,Math.abs(mode?k*x:x+k)<=step*5);
  }
  assert.equal(compareLines(linear(3,1),linear(5,0)),"Meet at (5/2, 15/2)");
  assert.equal(compareLines(linear(-1,1),linear(-4,0)),"Meet at (2, -2)");
  assert.equal(compareLines(linear(-2,0),linear(3,0)),"Parallel lines");
  assert.equal(compareLines(linear(1,1),linear(0,0)),"Same line");
  assert.equal(functionGraphsLabs.s7GraphDomain.result([4,1.5,1]),"Input 1.5 · total 6");
  assert.match(functionGraphsLabs.s7GraphDomain.result([4,1.5,0]),/whole number/);
});
