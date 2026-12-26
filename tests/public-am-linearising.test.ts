import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amLinearisingDeck as deck} from "../src/lib/public-am-linearising-deck";
import {axisData,type AmLinearisingModel} from "../src/lib/public-am-linearising-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9*Math.max(1,Math.abs(b)),a+" ≠ "+b);
const typeset=(tex:string)=>katex.renderToString(tex,{strict:"error",throwOnError:true});
const data=(n:number)=>{
  const {model,seed}=deck.fullLesson[n-1];
  return axisData(model as AmLinearisingModel,seed);
};

test("0606 7.4a · hour, log domains, exact answers, choice subsets, rounding and ordering",()=>{
  checkAdditionalHour(deck,"lines-make-model-linear",21,[
    3,"~\\ln5-2\\ln x~",[-1,4],"~(-1,\\lg5)~","~(1/2,4)~|~(2,16)~",[3,1],[-2,3],[1.5,-1],
    "~Y=-\\frac12X+\\ln7~","The gradient|The original x at the line intercept",2,[3,2],[-2,1],"~Y=(\\ln3)X+\\ln5~",
    [1,-1],"-0.70","~\\ln3~",[-6,4],[8,5],[0.5,-0.5],[0.5,6],
    "The line extends to (0, 1), but no finite x gives that point.",[4,7],[0,4],[2,-3],3,
    "~X=1/x,\\quad Y=\\sqrt[3]{y}~",[0.5,-2],"~-\\lg5~","-5,8,8/5"
  ]);
  const q=deck.fullLesson;
  for(const w of ["-0.7","-0.700","0.70","-0.69"])assert(!assess(q[15],[w]).correct);
  assert(!assess(q[25],["-3"]).correct);
  assert(!assess(q[29],["-5","8","5/8"]).correct);
  assert(assess(q[29],["-5","8","1.6"]).correct);
  near(data(1).m,3);
  near(data(2).c,Math.log(5));
  near(Math.log2(data(3).point.y!),4);
  near(data(4).point.y!,5);
  for(const [n,m,c] of [[6,3,1],[7,-2,3],[8,1.5,-1],[9,-0.5,Math.log(7)],[10,2,Math.log(4)],
    [12,3,2],[13,-2,1],[14,Math.log(3),Math.log(5)],[15,1,-1],[18,-6,4],[19,8,5],[22,-3,1],[25,2,-3],[27,-7,4],[30,-5,8]]){
    near(data(n).m,m);near(data(n).c,c);
  }
  near(data(11).rows[3].Y!-data(11).rows[2].Y!,2);
  assert.equal(data(16).m.toFixed(2),"-0.70");
  for(const r of data(17).rows)near(Math.log(9*2**r.x)-r.Y!,Math.log(3));
  near(Math.cbrt(data(20).point.y!),-0.5);
  near(data(21).point.y!**2,6);
  near(data(23).point.x**2,4);near(data(23).point.y!,7);
  const segment=data(24).curves[0];
  near(segment[0].X,0);near(segment.at(-1)!.X,4);
  near(data(26).point.y!,3);
  for(const r of data(27).rows)near(r.x**3*r.y!,(4*r.x-7)**3);
  for(const r of data(28).rows)near(Math.log2(r.y!),Math.log2(r.x)/2-2);
  for(const r of data(29).rows)near(Math.log10(r.y!),Math.log10(7)-r.x*Math.log10(5));
  near(-data(30).c/data(30).m,8/5);
});

test("0606 7.4a · powers keep the same slope across log bases, including half-powers and reciprocals",()=>{
  for(const a of [1,2,4,10,25])for(let n=-3;n<=3;n+=0.5)for(const inv of [0,1])for(let mode=0;mode<=4;mode++){
    const v=axisData("amPowerAxes",[a,n,mode,3,inv]);
    for(const tex of [v.formula,v.variables,v.line])typeset(tex);
    const log=mode===2?Math.log:mode===3?Math.log2:Math.log10;
    const A=inv?1/a:a;
    near(v.c,log(A));near(v.m,n);
    assert.equal(v.straight,mode>=1&&mode<=3);
    for(const p of [...v.rows,...v.curves[0]]){
      assert(p.x>0&&p.y!>0);
      near(p.y!,A*p.x**n);
      near(p.X,v.straight?log(p.x):p.x);near(p.Y!,mode?log(p.y!):p.y!);
      if(v.straight)near(p.Y!,n*p.X+log(A));
    }
    if(v.straight)near(v.rows[1].Y!,v.c);
  }
});

test("0606 7.4a · exponential plots take logs of the output alone for growth, decay and a constant",()=>{
  for(const a of [1,4,10,25])for(let b=1;b<=10;b++)for(const down of [0,1])for(const inv of [0,1])for(let mode=0;mode<4;mode++){
    const v=axisData("amExponentialAxes",[a,b,mode,1,down,inv]);
    for(const tex of [v.formula,v.variables,v.line])typeset(tex);
    const log=mode===2?Math.log:mode===3?Math.log2:Math.log10;
    const base=down?1/b:b,A=inv?1/a:a;
    near(v.c,log(A));near(v.m,log(base));
    assert.equal(v.straight,!!mode);
    for(const p of [...v.rows,...v.curves[0]]){
      near(p.X,p.x);near(p.y!,A*base**p.x);
      near(p.Y!,mode?log(A)+p.x*log(base):p.y!);
    }
    if(mode)for(let i=1;i<v.rows.length;i++)near(v.rows[i].Y!-v.rows[i-1].Y!,v.m);
  }
});

for(const model of ["amReciprocalAxes","amSquareAxes"] as const)test("0606 7.4a · "+model+" outer operations, signs, restricted domains and line extensions",()=>{
  const square=model==="amSquareAxes",size=square?5:9;
  for(let m=-size;m<=size;m++)for(let c=-10;c<=10;c++)for(let outer=0;outer<=2;outer++)for(let mode=0;mode<=2;mode++){
    const v=axisData(model,[m,c,outer,mode,2]);
    if(c%5===0&&mode===2)for(const tex of [v.formula,v.variables,v.line])typeset(tex);
    assert.equal(v.straight,mode===2||mode===1&&outer===0);
    assert.equal(v.curves.length===0,outer===2&&Math.max(m*(square?0:0.25)+c,m*(square?9:2)+c)<0);
    if(v.guide)near(v.guide.Y,m*v.guide.X+c);
    for(const p of [...v.rows,...v.curves.flat()]){
      const u=square?p.x**2:1/p.x,y=m*u+c;
      near(p.X,mode?u:p.x);
      if(y< -1e-10&&outer===2){assert(p.y===null&&p.Y===null);continue}
      assert(p.y!==null&&p.Y!==null);
      if(outer===2){assert(p.y>=0);near(p.y**2,y)}
      else if(outer===1)near(p.y,y**3);
      else near(p.y,y);
      if(v.straight)near(p.Y,m*p.X+c);
      else near(p.Y,p.y);
    }
    for(const curve of v.curves)assert(curve.every(p=>p.y!==null&&p.Y!==null));
    if(square&&mode){
      for(let i=0;i<=3;i++){
        assert.equal(v.rows[i].X,v.rows[6-i].X);
        assert.equal(v.rows[i].Y,v.rows[6-i].Y);
      }
    }
    assert.doesNotMatch(v.report,/NaN|undefined|Infinity/);
  }
});
