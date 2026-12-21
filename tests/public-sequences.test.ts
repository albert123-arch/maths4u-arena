import test from "node:test";
import assert from "node:assert/strict";
import {sequencesDeck as deck} from "../src/lib/public-sequences-deck";
import {checkLesson} from "./public-lesson-checks";
import {assessExpression} from "../src/lib/public-expression-check";
import {differences,locate,sequenceSeries,sequenceTerm} from "../src/lib/public-sequences-tools";

test("9.1 all five pattern strands and three exits",()=>{
  checkLesson(deck,[
    [26,31,36],[-2,-9,-16],6,[2,9],-5,"3/2,3/4",[-11,-7,-3],"A constant difference of −6",
    [54,162,486],"5,5/2,5/4",[-48,96,-192],3,"Multiply by −1",[-12,24],"10,5",-3,"It could be 18 by addition or 24 by doubling",
    [19,31,50],-1,[23,30],[36,49],[125,216],[21,28,36],"Add two to the previous difference",[-1,2,1],
    "4n+5","7n-5","22-5n",635,"5n + 7|12 + 5(n − 1)","6n-6","-3n-4","7n-3",498,
    19,"No, the required position is between 14 and 15","The equation gives position zero",11,12,[9,2],"7|73|106",11,33,"Every positive integer",
    "n^2+5","2n^2-3","20-n^2",8,"n^3+4","2n^3-1",1589,[3,-34],[4,50],144,
    "17/26","(n + 1)/(2n + 1)","11/12",448,"~9\\times3^{n-1}~|~3^{n+1}~","1/3",8,
    [8,12,4],"2n^2+3n+2","-n^2+6n+4",[6,1],"2n^3-2n+6",[82,117],
    "6n+5","2n^2-5n+5",[28,47],[2,4,8],5,9,[150,100],
    [13,3],"3n+1",[26,1],1,"2n+2",14,4,"2|19|31",1,
    28,"n(n + 1)/2|(n² + n)/2",180,"n^2+4n",17,"4n+4",20,3,
    [21,25,22],32,"7-6n","5n+19","2n+1","3n^2-6n+1","~4P_n~",[11,18,25],23,
    7,[3,5],[2,4],"(6, 1)|(5, 6)|(7, −4)",7,[4,4],12,7,[10,302],
    "15-4n",60,12
  ],[1,9,18,26,35,45,55,62,68,75,84,92,101,110],[1,4,11,17,18,23,26,28,39,49,55,59,65,72,75,79,89,92,96,102,110,111,112],9);
  for(const [n,expression,wrong] of [[28,"17-5*(n-1)","17-5*n"],[63,"(2n+1)(n+1)+1","(2n+1)(n+1)"],[97,"3(n-1)^2-2","3n^2-3"]] as const){
    assert.ok(assessExpression(deck.fullLesson[n-1],[expression]).correct);
    assert.ok(!assessExpression(deck.fullLesson[n-1],[wrong]).correct);
  }
});
test("Sequence models preserve signs, rational values and positive positions",()=>{
  assert.equal(sequenceTerm("sqWalk",[6,3,0,6],6).y,-192);
  assert.equal(sequenceTerm("sqWalk",[81,11,0,6],6).label,"1/3");
  assert.equal(sequenceTerm("sqPair",[-4,3,4],5).y,1);
  assert.equal(sequenceTerm("sqRatio",[2,0,2,2,11],11).label,"11/12");
  assert.equal(locate([8,3,122]),"No position");
  assert.equal(locate([4,15,15]),"No position");
  assert.equal(locate([-6,20,-46]),"Position 11");
  assert.equal(locate([0,-3,-3]),"Every positive position");
  assert.equal(locate([0,3,-3]),"No position");
});
test("Arithmetic and higher differences hold even in a window starting after term one",()=>{
  for(const power of [2,3])for(let a=-6;a<=8;a++){
    const row=sequenceSeries("sqDiff",[a,-7,9,power,18]);
    assert.equal(row[0].index,15);
    assert.ok(differences(row.map(t=>t.y))[power].every(t=>t===(power===2?2:6)*a));
  }
  for(let n=1;n<=8;n++){
    const figures=[4*n-(n-1),4*n-2*(n-1),Array.from({length:n},(_,i)=>i+1).reduce((a,b)=>a+b,0),n*n+3*n,(n+2)**2-n**2,2*(2*n+1)-1];
    figures.forEach((total,i)=>assert.equal(sequenceTerm("sqBuild",[i+1,3,n],n).y,total));
    assert.equal(sequenceTerm("sqMix",[3,1,3,0,n],n).y,2**n+3*n);
  }
});
