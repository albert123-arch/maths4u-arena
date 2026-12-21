import test from "node:test";
import assert from "node:assert/strict";
import {fractionsDeck as deck} from "../src/lib/public-fractions-deck";
import {checkLesson} from "./public-lesson-checks";
import {align,area,bracket,cancelAcross,measure,stages,value} from "../src/lib/public-fractions-tools";
import {assess} from "../src/lib/public-number-tools";

test("5.2 all 89 answers, original full and timed routes, accessibility copy and formulae",()=>{
  checkLesson(deck,[
    36,7.5,36,"15/56","1/2","It stays the same","The result is smaller",5,
    "3/10","15/22","3/10","-3/8","5/6","The top and bottom are both halved",18,
    19,3,"7/5","18/5",[4,5],0,
    "4/7",36,"31/36","9/8","Above",8,"7/24","23/24",
    "1/3","-11/24","-13/12","23/24","11/24","17/12","31/36",
    "9/32","19/32","5/16",1,"7/15","3/8","1/6","5/12",
    6,4,"2/3","1/8","1/2","11/2","It is greater",
    "11/7","Multiply by 9/10","3/4","8/5","3/28","Only 3/7","No number times zero gives 4/9",
    10,"15/4","3/4",7,"1/12",7,4,
    126,21,22.5,204,18,13,"No",5,
    "1/5","2/5","11/20",75,120,"Final amount",10,
    6,"3/2","1/40",72,"2/3",5,
    "8/15",10,77
  ],[1,9,16,22,30,37,45,52,59,66,74,81,87],[1,4,9,13,17,20,22,26,31,35,37,40,45,49,52,56,59,63,66,70,74,78,83,86,87,88,89],9);
  assert.ok(assess(deck.fullLesson[30],["−11/24"]).correct);
  assert.ok(!assess(deck.fullLesson[30],["-22/48"]).correct);
  assert.ok(!assess(deck.fullLesson[30],["11/-24"]).correct);
});

test("products preserve signs, common units and bracket order",()=>{
  for(let b=1;b<=36;b++)for(let d=1;d<=36;d++)for(const a of [-36,-3,0,7,19]){
    const c=2-a;
    const {top:[p,q],bottom:[r,s]}=cancelAcross([a,b,c,d]);
    assert.equal(p*q*b*d,a*c*r*s);
    const {left,right,den}=align([a,b,c,d]);
    assert.equal(left*b,a*den);
    assert.equal(right*d,c*den);
    assert.equal(value(left-right,den),value(a*d-b*c,b*d));
  }
  assert.deepEqual(bracket([3,2,4,8,1]),{first:"3/4",result:"9/32"});
  assert.deepEqual(bracket([3,2,4,8,2]),{first:"3/32",result:"19/32"});
});

test("portion remainders use two distinct denominators",()=>{
  const {groups,rest,den,size}=measure([16,3,3,4]);
  assert.equal(groups,7);
  assert.equal(value(rest,den),"1/12");
  assert.equal(value(rest,size),"1/9");
  for(let b=1;b<=36;b++)for(let d=1;d<=36;d++){
    const m=measure([17,b,7,d]);
    assert.equal(m.groups,Math.floor(17*d/(7*b)));
    assert.equal(m.groups*m.size+m.rest,m.available);
    assert.ok(m.rest>=0&&m.rest<m.size);
  }
});

test("fractional regions and a changing reference whole",()=>{
  for(let a=1;a<=12;a++)for(let x=1;x<=12;x++)for(let y=1;y<=12;y++){
    const values=[a,x,3,y];
    const {first,next,left,total}=stages(values);
    assert.equal(first+next+left,total);
    assert.equal(next,area([x,a,3,y]).overlap);
    assert.equal(left,stages([3,y,a,x]).left);
  }
  assert.deepEqual(stages([1,5,1,3]),{b:6,d:4,first:4,next:5,left:15,total:24});
});
