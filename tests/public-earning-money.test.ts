import test from "node:test";
import assert from "node:assert/strict";
import {earningDeck as deck} from "../src/lib/public-earning-money-deck";
import {checkLesson} from "./public-lesson-checks";

test("17.1 ordered pay rates, 30 repeated contract comparisons and illustrative deductions",()=>{
  checkLesson(deck,[
    18,540,15,690,
    "86.40","$800",
    23,"54.40",107,84,208,75,99,"427.20",
    261,7,24,168,"133.20",179,"14.80",207,"99.60",173,
    120,
    2355,4.25,"21.60","91.80","595.80",
    480,900,90,750,7,2320,56,315,216,720,
    1152,22500,1725,19500,1350,27260,3640,3060,20736,36000,
    4,900,200,0,47,340,20,60,1168,52,
    19550,104,
    765,128,160,1440,1920,1472,2250,135,7,"2092.50","22.50",
    435,405,210,130,12,1800,25,210,
    30000,4000,38000,0,60,23050,2000,40000,12000,6300,"Only the last $12 000 takes the top rate",15,450,1550,
    "The pay used as the base","Use the same time period","The group mean increased","Income and the full band rules","The fee takes a larger share of $800",75,
    158,1230,600
  ],[1,5,7,15,25,26,31,41,51,61,63,74,82,96,102],[1,3,5,7,10,14,19,24,25,27,30,34,41,51,55,62,63,71,75,79,83,89,92,95,101,102,103,104],12);
});
import {bands,commissions,payroll,payslip,shifts,unitPay,weekly} from "../src/lib/public-earning-money-tools";

test("split time before rounding each pay line to cents",()=>{
  for(const cents of [800,960,1250,1675,2000])for(const premium of [25,50,100]){
    for(let m=0;m<=3600;m++){
      const s=shifts([m,35,cents,premium]);
      const regular=Math.min(m,2100),overtime=m-regular;
      assert.equal(s.pay,Math.floor((regular*cents+30)/60)+Math.floor((overtime*cents*(100+premium)+3000)/6000));
    }
  }
  assert.equal(shifts([2450,36,1650,50]).pay,71363);
  assert.equal(unitPay([50,76000,0]).total,3800000);
  assert.equal(commissions([1350,650,4,6,80]).total,17300);
});

test("consistent offers across three comparisons and exact net pay",()=>{
  const seed=(n:number)=>deck.fullLesson[n-1].seed;
  for(let n=31;n<=40;n++){
    assert.deepEqual(seed(n),seed(n+10));
    assert.deepEqual(seed(n).slice(0,4),seed(n+20).slice(0,4));
    assert.equal(payroll(seed(n)).year,[23040,22500,20700,39000,21600,27260,14560,36720,21168,36000][n-31]*100);
  }
  assert.equal(payslip([1800,10,4000]).net,158000);
  assert.equal(payslip([2000,9,2500]).net,179500);
  assert.equal(weekly(seed(74)).median,405);
  assert.ok(deck.hour.every(n=>n<96||n>100));
});

test("a boundary changes the rate only on the next dollar",()=>{
  for(const [free,width,lo,hi] of [[10000,20000,10,25],[12000,18000,15,30]]){
    let previous=0;
    for(let x=1;x<=50000;x++){
      const {first,second,last,lower,upper,tax,net}=bands([x,free,width,lo,hi]);
      assert.equal(first+second+last,x);
      assert.equal(net+lower+upper,x*100);
      assert.equal(tax-previous,x<=free?0:x<=free+width?lo:hi);
      previous=tax;
    }
  }
});
