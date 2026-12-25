import test from "node:test";
import assert from "node:assert/strict";
import {biggestCuboid8Deck as deck} from "../src/lib/public-s8-biggest-cuboid-deck";
import {checkLesson} from "./public-lesson-checks";
import {boxContest8,placeFaces8} from "../src/lib/public-s8-biggest-cuboid-tools";

test("Stage 8 project distinguishes a face area bound from an actual cutting plan",()=>{
  checkLesson(deck,[
    52,[12,24],
    10,4,
    [7,5,4],32,
    12,18,40,60,
    62,"No",5
  ],[1,3,5,7,11],[1,2,3,4,5,6,7,8,10,11,12,13],2);
});

test("each successful cutting plan is non-overlapping, has all six pieces and reaches the checked maxima",()=>{
  const maxima:number[]=[];
  for(let n=6;n<=10;n++){
    let best=0;
    for(let a=1;a<=n;a++)for(const row of boxContest8(n,a)){
      if(!row.fit)continue;
      const {b,c}=row,pieces=placeFaces8(n,a,b,c)!;
      const cells=new Set<number>();
      const face=(x:number,y:number)=>[Math.min(x,y),Math.max(x,y)].join("x");
      assert.deepEqual(pieces.map(p=>face(p.w,p.h)).sort(),[face(a,b),face(b,c),face(a,c)].flatMap(f=>[f,f]).sort());
      for(const {x,y,w,h} of pieces){
        assert.ok(x>=0&&y>=0&&x+w<=n&&y+h<=n);
        for(let i=0;i<w;i++)for(let j=0;j<h;j++)cells.add(n*(y+j)+x+i);
      }
      assert.equal(cells.size,2*(a*b+b*c+c*a));
      best=Math.max(best,a*b*c);
    }
    maxima.push(best);
  }
  assert.deepEqual(maxima,[12,18,32,40,60]);
  assert.equal(placeFaces8(8,3,3,3),null);
  assert.equal(placeFaces8(7,2,2,5),null);
  assert.equal(placeFaces8(10,4,4,4),null);
});
