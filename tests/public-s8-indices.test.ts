import test from "node:test";
import assert from "node:assert/strict";
import {indexPatternsDeck as deck} from "../src/lib/public-s8-indices-deck";
import {checkLesson} from "./public-lesson-checks";
import {countCopies,swapPowers} from "../src/lib/public-s8-indices-tools";

test("Stage 8 indices and equal factors",()=>{
  checkLesson(deck,[
    [16,4,1],"Divide nine by nine",[1,49],[1,-1],[1,1],[5,729],
    [6,64],[5,243],[4,625],[2,49],[4,256],"3⁷",3,"The two bases are different",[3,8],[4,81],[3,64],[0,1],[3,512],[3,729],[4,1296],[3,343],
    [32,81],[25,64],[12,32],[4,18],[64,64],[7,128],[16,16],[8,9],[81,64],[1024,625],[729,216],[128,49],[125,243],[36,64],
    [4,16],[3,27],[1,4],[3,125],[0,1],[2,49],[2,64],[1,9],[4,10000],"Dividing a power by itself",[3,8],[4,81],[4,256],[2,25],[2,49],
    12,5,6,[5,6],[6,5],[4,4],[6,8],[6,9],[6,5],[4,0],[3,0],[8,12],[2,4],[3,125],[2,4],[2,16],[4,64],"There are n groups of m equal factors",
    [4,2],[3,6],[6,2],[6,6],
    [8,256],[1,3],[6,3],[0,1],
    4,[7,10],5
  ],[1,7,23,37,52,70,74,78],[1,2,4,6,7,10,12,14,17,22,23,26,29,32,36,37,41,45,46,48,51,52,54,56,60,64,67,69,70,72,73,74,76,77,78,79,80],4);
});

test("the three operations reproduce direct powers and preserve empty groups",()=>{
  for(let m=0;m<=6;m++)for(let n=0;n<=6;n++){
    for(const [op,value] of [2**m*2**n,2**m/2**n,(2**m)**n].entries()){
      const {answer}=countCopies([2,m,n,op]);
      const [a,b=1]=answer.split("/").map(Number);
      assert.equal(a/b,value);
    }
  }
  assert.deepEqual(swapPowers([2,4]),[16,16]);
  assert.deepEqual(swapPowers([2,5]),[32,25]);
});
