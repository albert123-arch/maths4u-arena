import test from "node:test";
import assert from "node:assert/strict";
import {tenthsAndHundredthsDeck as deck} from "../src/lib/public-s8-multiplying-and-dividing-by-tenths-and-hundredths-deck";
import {checkLesson} from "./public-lesson-checks";
import {moveData,portionText} from "../src/lib/public-s8-multiplying-and-dividing-by-tenths-and-hundredths-tools";

test("Stage 8 tenths and hundredths in both directions",()=>{
  checkLesson(deck,[
    [6,4],[80,0.08],[0,0.03],[0.002,0.0007],[40.62,4062],[7,0.09],[18,180],[0.6,6],
    [2,4700],[8,0.009],[0,5.1],[8,3000],[5,0.046],[800,764],[0.4,4],
    [6,600],[0.08,800],[2.5,0.25],[42,420],[0.12,1200],[23.5,235],
    [9.4,0.94],[380,38],[60.9,6.09],[7.3,0.3],[0.75,0.075],[4.68,0.468],[7.2,7.2],[1.35,1350],[0.084,0.0084],[40.9,40],[0.0305,0.00305],[8.16,0.816],
    "Divide by 10",[0.482,482],[0.126,12.6],[24.5,220.5],[0.35,0.035],[0.208,208],[0.0504,0.504],[63,6.3],[0.36,0.324],[0.0107,10],
    [30,300],[6.4,64],[0.3,3],[19.9,20],[1.63,16.3],[0.75,7.5],[530,53],[609,609],"Multiply by 100",[120.4,1204],[0.026,0.26],[81,92],
    [473,47.3],[91.8,0.918],[27,0.06],[124,0.005],[38,0.006],[64.5,64],[408,0.4],[3.27,327],[90.5,905],[160.8,1.608],[78,1.3],[0.271,271],[48,0.48],
    [84.6,0.846],[5.3,0.53],[40.5,4.05],[0.1,0.01],[0.01,0.1],[730,0.73],[0.01,0.92],[0.01,103],[4.3,0.43],[6.7,67],[28,0.028],[6.1,6100],[100,0.01],[0.32,3.2],[0.96,0.0096],[0.014,10000],
    "0","2.3 ÷ 0.1",[702,720],"Multiply by 0.1","÷ 0.1 then × 0.1",-40,"Multiplying the quotient by 0.01 must return x",
    [0.0049,49],[18,0.04],31.4
  ],[1,9,16,22,34,44,56,69,85,92],[1,3,5,7,9,11,13,15,16,18,20,21,22,24,26,29,31,33,34,36,38,41,43,44,46,49,51,52,54,55,56,58,60,63,65,68,69,72,74,77,80,82,84,85,87,89,91,92,93,94],4);
});

test("scale changes retain every significant digit and reverse exactly",()=>{
  for(const n of [0,3,30,103,1234,10904,99999])for(let p=0;p<=5;p++){
    for(const [i,k] of [.1,.01,10,100].entries()){
      const r=moveData([n,p,i+1,(i+2)%4+1]);
      assert.equal(+r.end,n/10**p);
      assert.ok(Math.abs(+r.middle-n*k/10**p)<1e-9);
      assert.equal(r.net,0);
      assert.doesNotMatch(r.middle,/e/);
    }
  }
  assert.equal(portionText([5,0]),"0.05 ÷ 0.1 = 0.5");
  assert.equal(portionText([235,1]),"2.35 ÷ 0.01 = 235");
});
