import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amBinomialDeck as deck} from "../src/lib/public-am-binomial-deck";
import {binomialExperiment,binomialRow,pascalRow,type AmBinomialModel} from "../src/lib/public-am-binomial-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const card=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return binomialExperiment(q.model as AmBinomialModel,q.seed);
};
// Expand by ordinary multiplication, independently of combinations.
function multiply(n:number,a:number,b:number){
  let row=[1];
  for(let k=1;k<=n;k++){
    const out=Array(k+1).fill(0) as number[];
    row.forEach((v,i)=>{out[i]+=a*v;out[i+1]+=b*v;});
    row=out;
  }
  return row;
}

test("0606 12.1 · full expansions, signed factors, choices, timed route and formulae",()=>{
  checkAdditionalHour(deck,"series-pascal-binomial",21,[
    2,[4,6,4],"1, 5, 10, 10, 5, 1",[15,20,35],[1,70,1],[3,2,10],"babba|abbab",15,[1,1],[6,15,20],
    [1,4,4],[27,27,9,1],[9,25],[32,24,8],[6,4,9,216],[1,-6,9],[1,-6,12,-8],"~-8+12x-6x^2+x^3~",
    "2|4|6",[-8,-32],[2,4,15],"~5x^4y~|~10x^2y^3~",[8,-36,54,-27],216,[1,-8,24,-32,16],
    "~-1~|~1~|~2~",[1,3125],[9,56],[27,-27,9,-1],[1,65,-32]
  ]);
  const good=(n:number,...s:string[])=>assess(deck.fullLesson[n-1],s).correct;
  assert(good(1,"4/2")&&!good(1,"1")&&!good(4,"20","15","35")&&!good(6,"2","3","10"));
  assert(!good(7,"abbab")&&!good(11,"1","4","2")&&!good(13,"3","19")&&!good(15,"6","4","3","72"));
  assert(!good(16,"1","-6","-9")&&!good(19,"2","4")&&!good(20,"8","32")&&!good(21,"4","2","15"));
  assert(!good(23,"8","-36","-54","-27")&&!good(24,"36")&&!good(25,"1","8","24","32","16"));
  assert(!good(27,"3125","1")&&!good(28,"8","56")&&!good(29,"27","27","9","1")&&!good(30,"65","1","32"));
  for(const q of deck.fullLesson){
    const d=card(q.n);
    assert(d.valid);
    for(const tex of [d.formula,...d.reason])katex.renderToString(tex,{throwOnError:true,strict:"error"});
  }
  assert.equal(deck.groups.at(-1)!.start,28);
  assert.equal(deck.groups.at(-1)!.start,deck.hour.at(-3));
  assert.equal(card(6).path,"baaba");
  for(const n of [11,12,16,17,23,25,29])assert.equal(card(n).coeff.join(","),deck.fullLesson[n-1].answer);
  assert.deepEqual([card(30).direct,card(30).expanded,card(30).coeff[1]],[1,65,-32]);
});

test("0606 12.1 · Pascal parent sums, edge entries and row growth agree with bracket multiplication",()=>{
  for(let n=1;n<=8;n++){
    const row=multiply(n,1,1),last=multiply(n-1,1,1);
    assert.deepEqual(pascalRow(n),row);
    for(let r=0;r<=8;r++){
      const d=binomialExperiment("amPascalBuild",[n,r,2]);
      assert.equal(d.valid,r<=n);
      if(!d.valid){assert.deepEqual(d.parents,[]);continue;}
      assert.deepEqual(d.parents,[last[r-1]??0,last[r]??0]);
      assert.equal(d.ways,row[r]);
      assert.equal(d.parents[0]+d.parents[1],d.ways);
    }
  }
});

test("0606 12.1 · every letter pattern appears exactly once before the cycle repeats",()=>{
  for(let n=1;n<=6;n++){
    const all=Array.from({length:2**n},(_,i)=>i.toString(2).padStart(n,"0").replaceAll("0","a").replaceAll("1","b"));
    for(let r=0;r<=6;r++){
      const list=all.filter(s=>s.split("b").length===r+1);
      for(let offset=0;offset<20;offset++){
        const d=binomialExperiment("amPickFactors",[n,r,offset,2]);
        assert.equal(d.ways,list.length);
        assert.equal(d.path,list.length?list[offset%list.length]:"");
      }
    }
  }
});

test("0606 12.1 · all sign patterns and powered multipliers agree with polynomial convolution",()=>{
  for(let n=1;n<=6;n++)for(let u=1;u<=3;u++)for(let v=1;v<=3;v++)for(const [i,[a,b]] of [[u,v],[u,-v],[-u,v],[-u,-v]].entries()){
    const row=multiply(n,a,b),d=binomialExperiment("amSignRows",[n,u,v,i,2]);
    assert.deepEqual(d.coeff,row);
    assert.deepEqual(binomialRow(n,a,b),row);
    for(let r=0;r<=6;r++){
      const entry=binomialExperiment("amPowerTrack",[n,u,v,i,r,2]);
      assert.equal(entry.value,row[r]??0);
      if(!entry.valid){assert.equal(entry.weightsAt.length,0);continue;}
      assert.equal(entry.weightsAt.reduce((x,y)=>x*y,1),row[r]);
      assert.equal(entry.weightsAt[2],b**r);
    }
  }
});

test("0606 12.1 · every two-variable term retains total degree and exact signs",()=>{
  for(let n=1;n<=6;n++)for(let m=0;m<=3;m++)for(let a=1;a<=3;a++)for(let b=1;b<=3;b++){
    const terms=Array.from({length:n+1},(_,r)=>binomialExperiment("amTwoLetters",[n,a,b,m,r,2]));
    for(const t of terms)assert.equal(t.left+t.r,n);
    for(const [x,y] of [[1,0],[0,1],[-2,3],[3,-1],[1,1]]){
      const sum=terms.reduce((s,t)=>s+t.value*x**t.left*y**t.r,0);
      assert.equal(sum,(terms[0].a*x+terms[0].b*y)**n);
    }
  }
});

test("0606 12.1 · flipping the nonzero linear term is detected at every nonzero input",()=>{
  for(let n=1;n<=5;n++)for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let m=0;m<=3;m++){
    for(let x=-2;x<=2;x++)for(const flip of [0,1]){
      const d=binomialExperiment("amValueTest",[n,a,b,m,x,flip,2]);
      const expected=multiply(n,d.a,d.b);
      if(flip)expected[1]*=-1;
      assert.deepEqual(d.shown,expected);
      assert.equal(d.expanded,expected.reduceRight((s,c)=>s*x+c,0));
      assert.equal(d.expanded===d.direct,!x||!flip);
    }
  }
});
