import test from "node:test";
import assert from "node:assert/strict";
import {lettersDeck as deck} from "../src/lib/public-letters-deck";
import {barValues,lettersLabs,machineValues,shareValues} from "../src/lib/public-letters-tools";
import {assessExpression} from "../src/lib/public-expression-check";
import {chapterStarts,publicLessonFor} from "../src/lib/public-lesson";
import {checkLesson} from "./public-lesson-checks";

test("2.1 route, prompts, notation, field bounds, timing and answers",()=>{
  assert.equal(deck.codes,"C2.1 / E2.1 · C1.7 / E1.7 · C2.5 / E2.5");
  checkLesson(deck,[
    "Counters in one bag",31,"2x+1","0|5|8","The total fee","7x+9","No, they can be equal",
    [8,6,16],"~5x~|~x+x+x+x+x~|~x\\times5~",-6,"m^3",[-9,0,9],[0,3],[2,4],"~x=1~|~x=-2~|~x=5~",
    "3ab","~ab~|~ba~|~a\\times b~","2(l+w)","5a^2","4p^2q",[18,36],6,
    "4x+7","4(x+7)","6x-9","14-3x","Subtract three, then multiply by eight",-6,8,"(x+6)^2","x^2+6",
    "(x+12)/5","x+20/4","x/6+2","(x-8)/4",[12,28,20],"(a+b)/2","(x-y)/2",
    3,25,"3n+1","~4+3(n-1)~|~2n+(n+1)~|~3n+1~","3(3n+1)",8,
    "15+4n",9,16,"5h+7","2a+4s",2,"3r-17",
    "~5x+7=47~",2,9,"15|23|31","Only the first","~4x+6~",
    "5(x-4)",[15,25],9
  ],[1,8,16,23,32,39,45,52,58],[1,6,8,14,16,20,23,29,32,36,39,43,45,50,52,56,58,59,60],11);
  assert.equal(publicLessonFor("igcse-0580-intro-algebra-letters")?.path,deck.path);
  assert.ok(chapterStarts.some(c=>c.section==="2.1"));
  assert.equal(publicLessonFor("igcse-0580-unknown"),undefined);
});

test("2.1 every expression accepts equivalent forms and rejects different models",()=>{
  const checks:[number,string,string][]=[
    [3,"x+1+x","x+2"],[6,"9+7*x","7(x+9)"],[11,"m*m*m","3m"],
    [16,"b*3*a","3a+b"],[18,"w+l+w+l","lw"],[19,"a*a*5","(5a)^2"],
    [20,"p*q*p*4","4pq^2"],[23,"7+4x","4(x+7)"],[24,"28+4*x","4x+7"],
    [25,"-9+6x","9-6x"],[26,"-3*x+14","3x-14"],[30,"x²+12x+36","x²+36"],
    [31,"6+x*x","(x+6)^2"],[32,"x/5+12/5","x+12/5"],[33,"5+x","(20+x)/4"],
    [34,"(x+12)/6","(x+2)/6"],[35,"x/4-2","x-2"],[37,"b/2+a/2","a+b/2"],
    [38,"(x-y)*0.5","(y-x)/2"],[41,"4+3(n-1)","4n"],[43,"9n+3","9n+1"],
    [45,"4*n+15","4(n+15)"],[48,"7+5*h","7h+5"],[49,"4s+2a","4a+2s"],
    [51,"-17+3r","17-3r"],[58,"5x-20","5x-4"]
  ];
  assert.deepEqual(checks.map(c=>c[0]),deck.fullLesson.filter(q=>q.format==="expression").map(q=>q.n));
  for(const [i,good,bad] of checks){
    const q=deck.fullLesson[i-1];
    assert.equal(assessExpression(q,[good]).correct,true,"Q"+i+" "+good);
    for(const wrong of [bad,"z","=","(x-x)/x+"+q.answer,"3/0","x^","0"+q.answer+"+123"]){
      assert.equal(assessExpression(q,[wrong]).correct,false,"Q"+i+" "+wrong);
    }
  }
});

test("2.1 hidden values, order, shares, frames and fixed charges",()=>{
  assert.deepEqual(barValues([2,2]),[4,4,4]);
  assert.deepEqual(machineValues([2,4,7]),[15,36,-1]);
  assert.deepEqual(shareValues([24,12,3]),[12,28,20]);
  assert.match(lettersLabs.bags.result([3,7,9]),/30 counters/);
  assert.match(lettersLabs.tileTrain.result([6,3]),/19.*57.*9/);
  assert.match(lettersLabs.equalPans.result([8,5,7,47]),/Balanced/);
  assert.match(lettersLabs.feeGraph.result([5,5,7]),/units 7.*units 32/);
});
