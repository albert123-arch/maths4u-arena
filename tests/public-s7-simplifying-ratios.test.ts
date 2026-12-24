import test from "node:test";
import assert from "node:assert/strict";
import {simplifyRatiosDeck as deck} from "../src/lib/public-s7-simplifying-ratios-deck";
import {checkLesson} from "./public-lesson-checks";
import {packs,matched} from "../src/lib/public-s7-simplifying-ratios-tools";

test("Simplify labelled ratios, calibrate a plan and compare mixed quantities",()=>{
  checkLesson(deck,[
    [2,3,5],[3,2,6],[35,2,5],[8,3,4],"6 to 10|9 to 15|21 to 35","Matching first terms gives 6 to 21 and 6 to 11|The two mixes have different first shares",[60,240,540],[45,225,540],[1.5,9,21],[12,132,15],"The old ratio was 3 to 2|Each new ratio is 3 to 4|The area of each piece is half the original",
    [18,2,3],[5,2,5],[15,3,5],[800,1,200],[4,5,4,9],[8,2,5],[10,20],[1,1,2],
    [9,14],[8,12,2,3],[3,5,9],[1,14,25],[8,3,5],[15,24,5,8],[7,9,9],[6,7,2,3],[200,8,3],[1,4,1,5],[12,18,2,3],[5,8,13],[1400,1,4],[2,3,3,7],[3,5,1,2],[11,9,12],
    [16,9,15,40],[1,150,6],"The scale is 1 to 150|1 cm stands for 1.5 m|10 cm stands for 15 m",[5,45,80],[7,84],[3,5,25],[4,30,9],[400,32],[12,8,4],[8000,500,15],[3500,35,100],[200,10,100],[2,200,6],
    [3,2,2,5],"8 ml and 12 ml|14 ml and 21 ml|10 ml and 15 ml","A has a greater mint share|At 12 parts mint, A needs 21 water and B needs 24|B reduces to 1 to 2","Red to yellow, 2 to 5|Yellow to red, 15 to 6|Yellow to total, 5 to 7","Compare sugar in 60 total parts each|Compare flour for 10 parts sugar each|Compare the fractions 2/5 and 5/12",[2,3,30],[24,25,1],[45,40,5],[3,5,3,5],[2,3,5,7],
    [40,30,10],[45,42,3],[12,18,15,14],"With 60 matches, the first record gives 28 wins|With 60 matches, the second gives 27 wins|The first has the larger win share",[16,15,14,3],
    [3,2,3,5],[5,500,35],[30,33,3]
  ],[1,12,20,36,49,59,64],[1,4,5,7,11,12,14,16,19,20,23,27,30,34,36,37,38,41,44,48,49,51,53,55,58,59,61,62,63,64,65,66],7);
});

test("Largest pack counts and smallest batches under each comparison",()=>{
  for(let a=1;a<=36;a++)for(let b=1;b<=36;b++){
    let max=0;
    for(let n=1;n<=36;n++){
      const exact=Number.isInteger(a/n)&&Number.isInteger(b/n);
      assert.equal(packs([a,b,n]).valid,exact);
      if(exact)max=n;
    }
    assert.deepEqual(packs([a,b,max]),{each:max,valid:true,first:a/max,second:b/max});
  }
  for(const card of deck.fullLesson.filter(q=>q.model==="s7FairMix")){
    const [a,b,c,d]=card.seed;
    for(let mode=1;mode<=3;mode++){
      const {A,B,p,q,lead}=matched([a,b,c,d,mode]);
      const basis=([x,y]:number[])=>[x,y,x+y][mode-1];
      assert.equal(basis(A),basis(B));
      assert.equal(A[0]*b,A[1]*a);
      assert.equal(B[0]*d,B[1]*c);
      assert.ok(p>0&&q>0&&Number.isInteger(p)&&Number.isInteger(q));
      for(let k=1;k<p;k++)assert.ok(k*basis([a,b])%basis([c,d]));
      const diff=a/(a+b)-c/(c+d);
      assert.equal(lead[0],diff>0?"A":diff<0?"B":"E");
    }
  }
});
