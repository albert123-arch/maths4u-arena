import test from "node:test";
import assert from "node:assert/strict";
import {organisingDeck as deck} from "../src/lib/public-organising-deck";
import {checkLesson} from "./public-lesson-checks";
import {classes,estimated,frequency,leaves,list,lookup,median,organisingLabs,sessions,slips,sorted,stems,tally,times,total,visitors} from "../src/lib/public-organising-tools";

test("4.2 full solutions, timed route and reader choices",()=>{
  checkLesson(deck,[
    [5,3,2],7,8,"C",19,"The frequency of every letter",
    "A is most frequent but has no majority",25,3,"40% of these club respondents chose A",0,
    6,14,"5/16",32,2,
    [4,8,4],6,3,"A time of 10 fits both classes",[4,4],
    "10 ≤ x < 20","No, the individual values are missing",15,0.375,
    "2 4 4 8",5,30,36,1,2,3.6,
    22.5,24,[14,21],32,2.4,24,
    "9 7 4 1 1",[36,31],[12,10],0.5,4,"B","B has a higher median and a greater range",
    [2,1,0],5,10,7,14,12,8,
    11,[11,9],15,14,"The grand totals agree, but individual cells still need checking",2,[6,8],"It remains 6",
    "5/7",50,15,"1/2","5/9","B has more yes votes but A has a higher yes rate",50,5,
    25,1,16,42,4.4,10.1,310,
    "20 ≤ x < 30",1.8,65
  ],[1,7,12,17,22,26,33,39,46,53,61,69,76],[1,4,7,10,12,15,17,20,22,24,26,31,33,36,39,44,46,51,54,59,61,67,69,74,76,77,78],10);
  const values=[
    tally(10),tally(20)[1],5+3,slips.length-1,100*5/20,8-5,100*(10/25-8/20),
    frequency(16)[2],list.length-frequency(16)[0],"5/16",total(list),frequency(16).indexOf(6),
    classes(10,0).map(g=>g.n),classes(10,1)[0].n,classes(5,1)[2].n,classes(5,0).slice(2,4).map(g=>g.n),
    estimated(10,0),estimated(10,0)-total(times)/16,leaves(stems[0])[1].length,30,3*10+6,12-4-5-2,2,36/10,
    median(stems[0]),36-12,[14,21],median(stems[2]),24/10,median([...stems[0],41]),
    [36,31],stems.slice(0,2).map(v=>v.length),median(stems[1])-median(stems[0]),(39-11)-(36-12),
    sessions(5)[0].slice(0,3),5,5+3+2,5+2,20-3-3,10+7-5,10-2,17-6,[18-7,22-13],26-11,46-21-(23-12),
    18-16,[7-1,7+1],"5/7",100*5/10,100*3/20,"1/2","5/9",100*(8+12)/(10+30),100*9/12-100*14/20,
    lookup([1,2,2]),26-25,32-16,24+18,440/100,(550+230*2)/100,1000-420-270,18/10,100*13/20
  ];
  assert.deepEqual(deck.fullLesson.filter(q=>!q.choices).map(q=>q.answer),values.map(String));
});
test("4.2 every original observation belongs to exactly one class and every leaf can be recovered",()=>{
  for(const width of [5,10,15])for(const right of [0,1]){
    const rows=classes(width,right);
    assert.deepEqual(rows.flatMap(r=>r.members),times);
    assert.equal(total(rows.map(r=>r.n)),16);
    for(const row of rows)for(const value of row.members){
      assert.equal(right?Math.ceil(value/width):Math.floor(value/width)+1,row.hi/width);
    }
  }
  assert.equal(estimated(10,1),13.125);
  for(const sample of stems)for(let n=1;n<=sample.length;n++){
    const part=sample.slice(0,n);
    const restored=leaves(part).flatMap((row,i)=>row.map(v=>10*(i+1)+v));
    assert.deepEqual(restored,sorted(part));
  }
  assert.deepEqual(leaves(stems[2])[1],[]);
  assert.deepEqual(leaves(stems[0])[1].reverse(),[9,7,4,1,1]);
  assert.match(organisingLabs.orgStem.result([4,12,1]),/median 2.25 · range 2.4/);
});
test("4.2 every transfer reconciles the tally, list and row and column totals",()=>{
  for(let n=1;n<=20;n++){
    assert.equal(total(tally(n)),n);
    assert.equal(total(frequency(n)),Math.min(n,16));
    const [a,b,t]=sessions(n);
    assert.equal(t[3],n);
    assert.equal(total(t.slice(0,3)),n);
    assert.equal(a[3]+b[3],n);
    const [i,j]=visitors[n-1];
    assert.equal(sessions(n-1)[i][j]+1,sessions(n)[i][j]);
  }
  assert.deepEqual(sessions(20),[[5,3,2,10],[2,3,5,10],[7,6,7,20]]);
});
