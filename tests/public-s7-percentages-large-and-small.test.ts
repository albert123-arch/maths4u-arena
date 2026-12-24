import test from "node:test";
import assert from "node:assert/strict";
import {extremePercentsDeck as deck} from "../src/lib/public-s7-percentages-large-and-small-deck";
import {checkLesson} from "./public-lesson-checks";
import {zoomShare,boardShare,compareThirds} from "../src/lib/public-s7-percentages-large-and-small-tools";

test("Distinguish partial cells, additional grids, rounded thirds and a change of reference",()=>{
  checkLesson(deck,[
    [8,4,0.005],[7,0.007,14],[0.3,0.003,997],[25,40,200],[150,50],"The final width is 240% of the original|The increase is 140%|The change is 28 cm",[2000,20,10],[16,600,1384],[1.8,3.5,12.6],[0.004,14],[9,0.9,99.1],[0.006,6,10],[12,0.012,1.2],[1,8,7],
    [3.2,320,100],[6,9,1],[398,402,4],[0.6,6,180],[1,125,0.008],[0.017,1.7,68],[3,500,0.6],[23,2.3,46],"1/400,0.25,1995",[4,2,1,3],
    [45,9],[32,16,48],[60,2340],[7.5,0.75,4.5],"18 × 0.4|1800 ÷ 1000 × 4|9 − 1.8",[48,43.2,4756.8],[7,1.4,8.4],[28,828],[300,15,315],[20,16,4],[4,40,4000],
    [33.33,99.99,50],[66.67,200.01,0.01],"1/3 > 33.33%|33.33% = 0.3333|2/3 < 66.67%","0.33331","4/3,133.33,133.32",
    [110,1,10],[1,1,5],[75,175,350],[2,12,25],"1,62.5,5/8",[240,150,30],[1,24,25],[5,205,123],"1,1/2,150","2,1/4,225",[187.5,1875,125],
    [126,406],"The second distance is 160% of the first|The increase is 60% of the first|The first distance is 62.5% of the second","90 ÷ 120 × 100",[80,125],[20,25],[137.5,37.5],[3,7,490],[0.5,4],[200,360,225],[37.5,27.5,110],[280,70,25],[24,30,54],[100.5,201,1],[25,240,103.2],
    [120,200,80],[20,125,225],[40,360],[20,270],[12,2412,100.5],[230,430,215],[75,300,75],[96,112,16],[50,40,10],[175,75,135],
    [0.2,0.002,1.8],[810,125],[25,120,125]
  ],[1,15,25,36,41,52,66,76],[1,4,6,9,12,15,18,19,24,25,29,32,35,36,38,40,41,45,49,51,52,54,56,58,64,66,70,74,75,76,77,78],9);
});

test("Use one fixed scale on both sides of a whole and retain exact thirds",()=>{
  for(let n=0;n<=10;n++){
    const x=zoomShare([n,375]);
    assert.equal(x.amount,0.375*n);
    assert.equal(x.decimal,n/1000);
  }
  assert.equal(zoomShare([5,60]).fraction,"1/200");
  for(let p=0;p<=300;p++){
    const grid=boardShare([p,80]);
    assert.equal(grid.complete*100+grid.extra,p);
    assert.equal(grid.total,p*4/5);
    assert.equal(grid.difference,(p-100)*4/5);
  }
  for(let n=1;n<=6;n++){
    const rounded=Math.round(n*10000/3);
    assert.equal(compareThirds([n,rounded-1]).relation,">");
    assert.equal(compareThirds([n,rounded+1]).relation,"<");
    assert.equal(compareThirds([n,rounded]).relation,[ "=",">","<" ][n%3]);
    assert.equal(+compareThirds([n,rounded]).rounded,rounded/100);
  }
});
