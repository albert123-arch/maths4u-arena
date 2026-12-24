import test from "node:test";
import assert from "node:assert/strict";
import {chanceMarksDeck as deck} from "../src/lib/public-s7-the-probability-scale-deck";
import {checkLesson} from "./public-lesson-checks";
import {chanceOrder,chanceWord,dieTest,ticketCounts} from "../src/lib/public-s7-the-probability-scale-tools";

test("Order probabilities, distinguish trial frequencies and challenge forecasts",()=>{
  checkLesson(deck,[
    "6,2,1/3",[4,3,2],"1/2,1/2,1/6",
    "Agree that 2, 4 and 6 count as hits|Record every throw as a hit or a miss|Divide the hit count by all throws","5,5,1/2","26,7/20,35",[40,30,10],[18,40,0.45],
    [0,0.5,1],[30,80,0.5],"0|0.72|100%|1","1/12,1/4,3/4",[0.65,0.58,7],[40,55,15],"A star is certain|A plain ticket is impossible|The probability of a star is 1","A star is possible but less likely than plain|The star probability is 5/12|Plain has probability greater than one half",
    [2,1,3],[65,35,1],"The bus estimate exceeds an even chance|A six is the least likely of these three events|A star is certain","A win is rated more likely than a loss if draws are impossible|New team news could change the estimate|The fair coin has an even chance of heads","Very likely|Failure is possible|The probability is 99%","6 stars and 4 plain|9 stars and 1 plain|11 stars and 8 plain",
    [3,0.5,50],[0.6,0.68,0.7],[35,0.35,0],[24,25,27,3],[0.45,0.71,0.58],[0.4,0.8,0.2],[0.15,0.85,0.7],[10,0.6,0.4],
    "1 star and 3 plain|3 stars and 9 plain|4 stars and 12 plain","Add one star|Remove two plain tickets|Replace one plain ticket with a star","A gives a 40% chance of a star|B gives a 30% chance of a star|A is the better choice for a star","There is no ticket to choose|The expression 0 divided by 0 gives no probability|Adding one plain ticket makes a star impossible on a draw","Trade one plain ticket for a star|Add two stars|Remove two plain tickets","Rain was rated unlikely|Rain was possible|Many comparable forecasts would give better evidence about accuracy","Two thirds is slightly smaller|Two thirds rounds to 67% to the nearest whole percent|Multiplying both probabilities by 300 gives 200 and 201","1,1/2,1/2",[70,72,75,3],
    "9/20,0.45,45",[0.3,0.8,0.5],"A six is possible next|The next chance of six is 1/6|The last twelve rolls had a six frequency of zero"
  ],[1,4,9,17,23,31,40],[1,2,3,4,5,7,8,9,10,11,13,15,16,17,19,20,22,23,24,26,27,28,30,31,33,35,36,38,39,40,41,42],7);
});

test("Die overlap, tied arrows, endpoints and empty ticket bags",()=>{
  for(let n=0;n<=6;n++)for(const parity of [0,1]){
    const {A,B,both}=dieTest([n,parity]);
    assert.equal(A,6-n);
    assert.equal(B,3);
    assert.equal(both,(parity?[1,3,5]:[2,4,6]).filter(x=>x>n).length);
  }
  assert.equal(chanceOrder([0,100,50]),"A < C < B");
  assert.equal(chanceOrder([50,50,50]),"A = B = C");
  assert.equal(chanceOrder([60,20,60]),"B < A = C");
  assert.deepEqual([0,1,50,99,100].map(chanceWord),["impossible","unlikely","even chance","likely","certain"]);
  for(let a=0;a<=20;a++)for(let b=0;b<=20;b++){
    const {chance}=ticketCounts([a,b]);
    if(a+b===0)assert.equal(chance,"No tickets");
    else{
      const [n,d=1]=chance.split("/").map(Number);
      assert.equal(n*(a+b),a*d);
    }
  }
});
