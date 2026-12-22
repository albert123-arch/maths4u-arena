import test from "node:test";
import assert from "node:assert/strict";
import {setsDeck as deck} from "../src/lib/public-sets-deck";
import {checkLesson} from "./public-lesson-checks";
import {checkShade,compareSets,counts,ruleSet,shaded,windowSet} from "../src/lib/public-sets-tools";
import {assess} from "../src/lib/public-number-tools";

test("9.3 five strands, 144 numbered checks and three exits",()=>{
  checkLesson(deck,[
    [1,3,5],4,"{2, 4, 6}|{6, 2, 4}",0,1,"A set has no repeated elements",4,[2,5],6,
    [4,8,12,16],[1,3,5,15],[2,3,5,7,11],[1,4,9,16],[1,8,27],6,4,[6,12,18],3,"Multiples of 5 in the universe",
    [-2,-1,0,1],[4,5,6,7],12,5,3,[1,8],0,[-2,-1,0,1],[1,2,3,4],[-2,-1,0,1,2],"−2 < x ≤ 2",
    "Positive primes below 20|Integers from 1 to 6","All positive multiples of 3",2,"Positive factors of 8|Powers of 2 from 2⁰ through 2³",[5,7,13],5,[0,1,4],[-4,4],10,2,
    "A only|Both|B only","A ∩ B","B only|Neither","(A ∩ B)′","(A ∪ B)′|A′ ∩ B′","B only|Both|Neither","Both|Neither","A and B only|A and C only|All three",
    3,"The overlap exceeds the size of B",12,[22,36],"8|15|23","A and B only",2,
    [3,4,6],[2,5],[1,3,5],[2,3,6],0,34,[12,14],"P|L|N|T",0,
    [1,2,3,6],[3,6],[1,4],[1,3,5],[2,4],[2,3,5,6],[2,4],[12,0],4,"A ∪ A|A ∩ ξ",
    "3 ∈ A|{3} ⊆ A|2 ∉ A",2,"A ⊆ B|B ⊈ A","No, 3 belongs to B but not A","∅ ⊆ A|A ⊆ A",[0,1],"A = B",4,4,1,
    [1,2,1,2],3,[2,3,5],"Both",[1,9],[13,12,24],8,18,[11,29],[0,31],
    8,12,43,[51,58],48,54,[30,18],16,18,42,60,
    "A and B only|All three","A ∩ B ∩ C′","(A ∪ B)′ ∩ C|A′ ∩ B′ ∩ C",10,16,19,30,10,4,"C only|A and C only|B and C only",
    [6,9,18],[6,12,18,24],[-2,1,4,7],[-1,0,3,8],[-8,-2],"Integers from 2 through 6 inclusive",[1,9,25],[3,9,15],[0,1,2,3],[5,6,7],
    "(1, 1)|(−2, −5)|(3, 5)",10,3,[-2,0],5,"(−1, 1)|(2, 4)",4,[1,3],"y = 5 − x",[-1,0,1],
    "Positive even integers below 12|Twice the integers 1 to 5 inclusive","Another member can always be obtained by adding 8",4,28,[-8,-6,-4],"n(A) = n(B)|A and B are different|n(A ∩ B) = 2",1,[4,16],"2 < x < 3|x² = −4|x < 0 and x > 1",
    [-4,-2,0],[2,3],15
  ],[1,10,20,31,41,49,56,65,75,85,95,106,116,126,136,145],[1,5,11,17,20,25,33,41,45,53,62,70,75,79,85,101,106,111,118,131,136,145,146,147],9);
  for(const card of deck.fullLesson.filter(q=>q.format==="set")){
    const values=card.answer.split(",");
    assert.ok(assess(card,values.reverse()).correct);
    if(values.length>1)assert.ok(!assess(card,values.map(()=>values[0])).correct);
  }
});
test("All masks are judged by their membership, including the centre and outside",()=>{
  const expected=[[14,8,5,2,1,7,13,9],[168,8,16,112,84,1,136,224]];
  for(const n of [2,3] as const)for(let i=1;i<=8;i++){
    assert.equal(shaded(n,i),expected[n-2][i-1]);
    for(let code=0;code<2**(2**n);code++){
      assert.equal(checkShade(n,[i,code]).startsWith("Correct"),code===expected[n-2][i-1]);
    }
  }
});
test("All six-element pairs obey De Morgan, and a failed inclusion has a witness",()=>{
  for(let a=0;a<64;a++)for(let b=0;b<64;b++){
    const {universe,left,right,result}=compareSets("seLists",[a,b,8]);
    assert.deepEqual(result,universe.filter(i=>!left.includes(i)||!right.includes(i)));
    assert.deepEqual(compareSets("seLists",[a,b,7]).result,universe.filter(i=>!left.includes(i)&&!right.includes(i)));
  }
  assert.deepEqual(compareSets("seCompare",[12,4,5]).outside,[2]);
  assert.deepEqual(windowSet([-2,2,0,1]),[-1,0,1,2]);
  assert.deepEqual(windowSet([5,1,1,1]),[]);
  assert.deepEqual(ruleSet([35,5,1]),[1,8,27]);
});
test("Pair totals include the centre. Impossible surveys retain their negative region",()=>{
  assert.deepEqual(counts([30,21,17,5]),[-3,16,12,5]);
  assert.deepEqual(counts([80,34,29,24,12,10,9,4]),[20,16,12,8,9,6,5,4]);
  assert.equal(counts([60,25,28,21,6,12,11,8])[3],-2);
});
