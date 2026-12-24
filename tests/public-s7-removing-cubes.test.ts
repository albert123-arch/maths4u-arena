import test from "node:test";
import assert from "node:assert/strict";
import {removingCubesDeck as deck} from "../src/lib/public-s7-removing-cubes-deck";
import {checkLesson} from "./public-lesson-checks";
import {carve} from "../src/lib/public-s7-removing-cubes-tools";

test("Stage 7 project tests six cube investigations and three exit predictions",()=>{
  checkLesson(deck,[
    [27,9,54],[3,3,54],
    [26,56],[58,9,8],
    "The volume falls by 2 cm³.|Eight faces become exposed.|The final area is 102 cm².",[150,152,154],
    [215,216],[63,16],[60,110]
  ],[1,3,5,7],[1,2,3,4,5,6,7,8,9],1);
});

test("count all cuts independently by lost faces and adjacent squares",()=>{
  for(let n=3;n<=6;n++)for(let k=0;k<6;k++){
    const r=carve([n,k]),removed=[0,1,1,1,2,n][k];
    const lost=[0,3,2,1,n===3?3:2,2][k];
    const joins=k===5?n-1:k===4?1:0;
    assert.equal(r.volume,n**3-removed);
    assert.equal(r.lost,lost);
    assert.equal(r.gained,6*removed-lost-2*joins);
    assert.equal(r.area,6*n*n+r.gained-r.lost);
    assert.deepEqual(r.views,[n*n,n*n,n*n-Number(k===5)]);
  }
});
