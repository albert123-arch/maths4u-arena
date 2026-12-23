import test from "node:test";
import assert from "node:assert/strict";
import {functionNotationDeck as deck} from "../src/lib/public-functions-and-function-notation-deck";
import {checkLesson} from "./public-lesson-checks";
import {chain,display,imageOf,windowImage} from "../src/lib/public-functions-and-function-notation-tools";

test("Evaluate exact arguments and distinguish image, composition and inverse",()=>{
  checkLesson(deck,[
    1,[8,6,1],[-1,3],[5,15],-17,8,11,-7,"1 → 4, 1 → 5, 2 → 7",
    11,8,14,[3,11],-4,[-4,7],9.5,[-2,4],
    19,19,3,-19,-27,24,17,-22,14,-7,5,5,-2,
    "1/4","9/4",-22,-4,0,"11/2","-1/8",-29,3,"11/3",5,"-4/3",-1,
    "-1/5",2,-6,6,-1,6,4,-10,13,-11,-2,4,"3/2",[-5,11],
    -5,[11,4],-3,[-6,2],"7t+13","3+2t","t^2-8t+11",
    10,"2t+1",6,7,-6,-8,"x^2-3x+5",[-2,7],
    [7,48],[3,9],[-1,0],[3,9],[3,8],[-1,1],"~gf(x)~","~(2x+3)^2-1~","~2x^2+1~","~4x+9~","Multiply by 5 then subtract 4",
    [-2,-8],[16,-12],[0,5],"Equal only at zero","~x+3~",
    [-3,-22],[4,2],[-3,-6],[-1,-1],"5,1/5","1/2,1/2",[3,3],[4,2],"-5,9/5",
    "~9x^2-12x+8~","~3x^2+10~","~9x-8~","1",[7,53],[13,37],[10,-3],
    [-4,-1],"6,7/3","−2","0","3,5/3","5/4,-15/4","−2 and 2","~3x~, except at 0","None",[5,-3],
    [7,4],[2,-3],"(x+11)/5","~x-9~","~x/4-3~","~(7-x)/2~","~x/2+8~","~6x-5~","~11-x~","~(5x+4)/3~","~-x/3-1~",
    "Both −3 and 3 map to 9","~x\\ge0~","~-\\sqrt{x}~","~x\\ge6~","~\\sqrt{x+7}~","~y\\le0~","(7, −2)","~\\sqrt{8-x}~",[3,27],
    [3,-5],[-13,-5],[10,-4],[-3,9],"Yes","No","No","Yes","No","Yes","No","Yes","Yes","No",
    "5","It equals t for every t ≥ 0","−4","5","3","No, many inputs give 6","(4, 4)","f","2","−2","Inputs −1 and 1 have the same image","It has no inverse function on the full domain",
    [3,6],[-1,5],[29,-4],14,"~f(x)=8-x~","1/3,3",2,4,[-5,-16],[-1,3],
    [11,-47],-2,[-4,12]
  ],[1,10,18,31,44,58,65,73,84,89,98,105,115,126,135,149,161,171],[1,9,15,21,39,47,57,59,64,71,73,74,87,91,96,98,104,107,112,115,125,127,130,142,149,166,170,171,172,173],9);
});

test("The inner function acts first and denominator restrictions survive composition",()=>{
  assert.deepEqual(chain([2,3,1,-1,1,2,0]).steps,["2","7","48"]);
  assert.deepEqual(chain([2,3,1,-1,1,2,1]).steps,["2","3","9"]);
  assert.deepEqual(chain([1,3,5,0,3,0,1]).steps,["0","outside domain","outside domain"]);
  assert.equal(display(imageOf(4,1,2,3,[-3,2])),"-6");
  assert.equal(display(imageOf(8,0,-2,2,[-3,2])),"-29");
  assert.equal(display(imageOf(1,2,0,3,[-2,1])),"outside domain");
});
test("Signed intervals include the vertex exactly when the permitted inputs reach it",()=>{
  for(let l=-9;l<=9;l++)for(let r=l;r<=9;r++)for(let h=-6;h<=6;h++){
    const {min,max}=windowImage([h,3,r,l]);
    const values=Array.from({length:r-l+1},(_,i)=>(l+i-h)**2+3);
    assert.equal(min,Math.min(...values));
    assert.equal(max,Math.max(...values));
  }
});
