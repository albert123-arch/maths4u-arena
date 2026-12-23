import test from "node:test";
import assert from "node:assert/strict";
import {digitShiftsDeck as deck} from "../src/lib/public-s7-digit-shifts-deck";
import {checkLesson} from "./public-lesson-checks";
import {assess} from "../src/lib/public-number-tools";
import {shiftDigits,divideSteps,unitPath,scaleWall} from "../src/lib/public-s7-digit-shifts-tools";

test("Stage 7 · positive powers of ten and the fixed decimal point",()=>{
  checkLesson(deck,[
    80,0.7,0.09,700,0.008,0.07,9000,60,5,0.001,
    360,4.3,8,0.7,4.3,0.006,50.2,12.5,[3.7,37],
    "56","129","8","14.3","0.6","10.0","3.13","18.20","0.09","2.4",
    100,10000,"There are five factors of 10",1000000,"Digits move two columns left",8.16,8.16,816,
    3,"100 × 100",7,"10",5,"10000",8,"The first is ten times the second",10000,100,10000000,3,[20.4,2040],
    7400,608000,960,10,"Kept the value at 6.4",3.7,700.5,13090,63000,
    10020,24000,507000,"Between 300 and 400","200.6","0.004 × 100|0.07 × 10","Every digit moves three places left",405,
    10,100,1000,4,5,1000,100,5,
    0.048,"Divide 32 by 100",0.083,640,0.7,"5200","10000","Every positive power of 10","310",
    0.63,[7.1,0.71],0.906,[2.04,0.204],0.008,[0.058,0.0058],0.00123,[1,0.1],
    0.00049,[0.0006,0.00006],0.000325,[0.0087,0.00087],0.04005,0.000082,0.000002,[0.00705,0.000705],
    84,1.7,204,3.25,765,0.006,4080,0.085,75000,0.0806,3000,0.0047,0.000095,
    3,"460 mm|46 cm|0.00046 km",206,4.09,"Divide by 10 twice",10000,
    720,5,28000
  ],[1,11,20,30,38,51,60,68,76,85,93,101,114,120],[1,5,16,19,25,29,32,34,37,38,43,55,59,60,66,71,74,79,82,88,91,96,100,106,110,113,114,115,120,121,122],6);
});

function compareExact(s:string,n:number,p:number){
  const [a,b=""]=s.split(".");
  assert.match(s,/^\d+(?:\.\d+)?$/);
  assert.equal(BigInt(a+b)*BigInt(10)**BigInt(Math.max(0,p)),BigInt(n)*BigInt(10)**BigInt(b.length+Math.max(0,-p)));
}

test("A change of column never rounds a digit or prints exponent notation",()=>{
  for(const d of [0,1,10,309,4020,9999])for(let p=0;p<=3;p++)for(let n=1;n<=6;n++){
    compareExact(shiftDigits([d,p,n,0]).finish,d,p-n);
    compareExact(shiftDigits([d,p,n,1]).finish,d,p+n);
    divideSteps([d,p,n]).forEach((s,i)=>compareExact(s,d,p+i));
    if(n<=3)scaleWall([d,p,n]).forEach((s,i)=>compareExact(s,d,p-i*n));
  }
  assert.equal(shiftDigits([4,3,6,1]).finish,"0.000000004");
  assert.equal(assess(deck.fullLesson[24],["10"]).correct,false);
});
test("All metric paths agree in millimetres",()=>{
  const factors=[1,10,1000,1000000];
  for(const d of [0,1,95,3200,9999])for(let p=0;p<=3;p++)for(let a=0;a<4;a++)for(let b=0;b<4;b++){
    const {converted,all}=unitPath([d,p,a,b]);
    assert.equal(converted,all[b]);
    compareExact(converted,d*factors[a],p+Math.log10(factors[b]));
  }
});
