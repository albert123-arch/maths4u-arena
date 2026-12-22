import test from "node:test";
import assert from "node:assert/strict";
import {quadraticsDeck as deck} from "../src/lib/public-quadratics-deck";
import {checkLesson} from "./public-lesson-checks";
import {assessExpression} from "../src/lib/public-expression-check";
import {assess} from "../src/lib/public-number-tools";
import {boxValues,zeros,quadraticsLabs} from "../src/lib/public-quadratics-tools";

test("Six strands connect products to factors, zero products and contextual solutions",()=>{
  checkLesson(deck,[
    [2,7,14],"x²|6x|4x|24",-40,6,[-11,28],"x^2+13x+36","x^2-11x+18","x^2-3x-40","x^2+x-30","x^2-49","0",-6,
    "2x^2+17x+21","3x^2+2x-8","-2x^2-3x+20","6x^2+19x+15","12x^2+x-6","10x^2-11x+3","-6x^2+17x-5","8x^2-34x+21","4x^2-25","18x^2+21x-22",-13,-20,[-7,-31],-8,
    "13x+40",12,[0,-16],"(x − 3)(x − 4)",[3,24],0,16,"8x+28","Constant only",[7,23],9894,3,
    "x^2+11xy+24y^2","2x^2+7xy-15y^2","6x^2+13xy-5y^2","6x^2-20xy+14y^2","16x^2-9y^2","-2x^2+11xy-12y^2","12x^2+xy-20y^2",-2,[10,-28],-4,"x² − 25y²",
    "x^3+11x^2+34x+24","x^3+6x^2-x-30","x^3-x^2-16x+16","x^3-19x-30","x^3-12x+16","x^3+9x^2+27x+27","x^3-3x^2-28x","2x^3+5x^2-22x+15",-3,[0,-6],-3,
    "x^3+6x^2+11x+6",2240,7,"9x","2x^2+8x+6",4,
    "x^2+14x+49","x^2-16x+64","4x^2+12x+9","9x^2-30x+25","16x^2-8x+1","25x^2+60x+36","x^2-8xy+16y^2","4x^2+20xy+25y^2","9x^2-12xy+4y^2","25x^2-10xy+y^2","x² − 10x + 25|(5 − x)²|(x − 5)(x − 5)",-56,-9,[5,3],"8x-16",9409,
    "13x+29","2x^2+4x-18","13x+1","2x^2+32","16x+32","2x^2+22","-x-16","-11x-15","2x^2+4x-12",
    49,"10x-5",5,"(x + 3)(x − 3) − x²|(x + 2)² − x(x + 4)",1200,0,"12x+36",9,"5/2",
    [4,9],[-7,-4],[-4,9],[-10,3],[-8,7],"Both shifts are negative","(x+2)(x+5)","(x+3)(x+8)","(x+7)(x+12)","(x+4)(x+10)","(x+1)(x+13)","(x-2)(x-7)","(x-4)(x-9)","(x-5)(x-12)","(x-1)(x-11)","(x+6)(x+6)","(x-7)(x-7)","Coefficient of x",
    "(x+8)(x-5)","(x-8)(x+9)","(x+11)(x-4)","(x+15)(x-1)","(x-6)(x+2)","(x-12)(x+5)","(x-9)(x+7)","(x-14)(x+6)","(x-10)(x+9)","(x-11)(x+11)","x-3",1,-40,"x² + 4x + 3|x² + 4x − 12","x(x-13)",[3,8],"4x-4","x-4",[-16,16],7,
    [11,23],200,"(x-7)(x+7)","(2x-5)(2x+5)","(5x-3)(5x+3)","(7x-1)(7x+1)","(x-6y)(x+6y)","(3x-8y)(3x+8y)","(4x-7y)(4x+7y)","(5x-9y)(5x+9y)","9x² − 16y²",[36,-36],81,960,
    2,"2(3x-5)(3x+5)","x(x-8)(x+8)","3x(x-5)(x+5)","7x(x-2)(x+2)","2x(x-9)(x+9)","3(2x-3y)(2x+3y)","Split into (x − 6)(x + 6)","3(5-x)(5+x)",2,
    [-4,7],"−2|8",-6,[-7,0],[3,8],[-4,-5],[-7,3],[9,-9],5,[1.5,-4],
    [-7,5],[4,6],[-7,2],[0,5],[-5,1],[-9,5],"It excludes a valid zero solution",5,[7,8],[6,9],[-5,-24],
    "6x^2-7x-20","(x-9)(x+5)",[-4,6]
  ],[1,13,27,39,50,61,67,83,92,101,119,139,153,163,173,184],[1,9,14,23,29,40,48,50,57,61,67,79,85,95,100,101,109,120,135,139,147,154,163,170,175,181,184,185,186],12);
  const q=(n:number)=>deck.fullLesson[n-1];
  assert.ok(assessExpression(q(185),["(x+5)(x-9)"]).correct);
  assert.ok(!assessExpression(q(185),["x^2-4x-45"]).correct);
  assert.ok(!assessExpression(q(154),["2(9x^2-25)"]).correct);
  assert.ok(!assessExpression(q(67),["(x+7)^2"]).correct);
  assert.ok(assess(q(172),["-4","3/2"]).correct);
  assert.ok(!assess(q(176),["5"]).correct);
  assert.ok(assess(q(176),["5","0"]).correct);
  assert.ok(!assess(q(180),["-9"]).correct);
});
test("Every available cuboid is physical and both volume calculations agree",()=>{
  for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++)for(let c=-9;c<=9;c++)for(let x=10;x<=25;x++){
    const {sides,separate,expanded}=boxValues([a,b,c,x,0]);
    assert.ok(sides.every(n=>n>0));
    assert.equal(expanded,separate);
  }
});
test("Zeros, repeated roots and signed factor pair targets",()=>{
  for(let a=-9;a<=9;a++)for(let b=-9;b<=9;b++){
    const {roots,mid,low}=zeros([a,b,1]);
    assert.equal(roots.length,a===b?1:2);
    for(const n of roots)assert.ok((n+a)*(n+b)===0);
    assert.equal(low||0,(mid*mid+(a+b)*mid+a*b)||0);
    for(let t=-10;t<=10;t++)assert.ok(zeros([a,b,t]).y===t*t+(a+b)*t+a*b);
  }
  assert.match(quadraticsLabs.qaSign.result([-3,-4,-7,12]),/^Match/);
  assert.match(quadraticsLabs.qaSign.result([3,4,-7,12]),/^Try again/);
  assert.match(quadraticsLabs.qaSign.result([-5,-2,-7,12]),/^Try again/);
});
