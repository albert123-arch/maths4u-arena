import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amRecoveryDeck as deck} from "../src/lib/public-am-recovery-deck";
import {recoveryData,recoveryWindow,restorePoint,type AmRecoveryModel} from "../src/lib/public-am-recovery-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-9*Math.max(1,Math.abs(b)),a+" ≠ "+b);
const typeset=(tex:string)=>katex.renderToString(tex,{strict:"error",throwOnError:true});
const data=(n:number)=>{
  const {model,seed}=deck.fullLesson[n-1];
  return recoveryData(model as AmRecoveryModel,seed);
};
function number(value:string){
  const [n,d=1]=value.split("/").map(Number);
  return n/d;
}

test("0606 7.4b · complete hour, independent answers, exact branches and correct order",()=>{
  checkAdditionalHour(deck,"lines-recover-original-relation",21,[
    [1.5,4],"~y^2=5-2x^3~",[2,3],2,"No. The same X would have two different Y values.",[10,2],"~y=8/x^2~",
    "~y=\\sqrt{x}/e~",100,16,"~(1,e^2)~",[8,4],"100,1/10","~y=e^{(3-x)/2}~",32,[40,100000],
    "~y=-\\sqrt{2x^3+3}~",3,[-3,3],-1,2,"~-2~","~\\ln3~","~-3<x<3~",[-2,2],2,"~e^5~",
    "1/10,-2","~\\sqrt{2/3}~",[-2,1,4.5]
  ]);
  for(const [n,bad] of [[4,["1"]],[6,["1","2"]],[9,["2"]],[13,["2","-1"]],[18,["-3"]],[19,["3"]],[21,["8"]],
    [25,["2"]],[26,["8"]],[30,["-2","1","4.4"]]] as const)assert(!assess(deck.fullLesson[n-1],[...bad]).correct);
  for(const [n,m,c] of [[1,1.5,4],[2,-2,5],[3,2,3],[4,2,2],[6,2,1],[7,-2,3],[8,0.5,-1],[9,-1,2],[10,1.5,-2],
    [11,-1,2],[12,2,3],[13,-1,2],[14,-0.5,1.5],[15,0.5,2.5],[16,2,1],[17,2,3],[18,1,1],[19,-1,8],[20,2,2],
    [21,-2,16],[22,1,4],[23,2,1],[24,-1,9],[25,-2,9],[26,3,-1],[27,-2,2],[28,-2,-1],[29,3,-1],[30,-2,1]]){
    const d=data(n);
    near(number(d.m!),m);near(number(d.c!),c);
    assert(d.inputsOK);
    for(const tex of [d.variables,d.equation!,d.substitution!,d.solution!])typeset(tex);
  }
  assert.equal(data(5).m,null);
  near(data(9).trial[0][0],100);near(data(10).trial[0][1],16);
  near(data(15).trial[0][1],32);near(data(16).trial[0][1],100000);
  near(data(17).trial[0][1],-3);near(data(18).trial[0][1],3);
  assert.deepEqual(data(19).trial,[[-1,-3],[-1,3]]);
  near(data(20).trial[0][0],-1);near(data(21).trial[0][0],2);
  assert.equal(data(22).trial.length,0);near(data(23).trial[0][1],Math.log(3));
  assert.equal(data(24).trial.length,0);
  assert.deepEqual(data(25).trial,[[-2,0],[2,0]]);
  near(data(26).trial[0][1],2);near(data(27).trial[0][0],Math.exp(5));
  near(data(29).at(2/3),1);near(data(30).trial[0][1],-2);
});

test("0606 7.4b · exact gradients and intercepts, half-step readings, coincident and vertical pairs",()=>{
  const coords=[-8,-7,-1,0,3,8],levels=[-10,-3,0,4,11,12];
  for(const x of coords)for(const y of levels)for(const u of coords)for(const v of levels)for(const t of [-8,-3.5,0,2.5,8]){
    const d=recoveryData("amCubeRecovery",[x,y,u,v,t,2]);
    if(x===u){
      assert(!d.solution&&!d.equation&&!d.trial.length&&d.testY===null);
      assert.match(d.report,y===v?/coincide/:/Vertical/);
      assert.equal(recoveryWindow(d,-10,10),null);continue;
    }
    const m=number(d.m!),c=number(d.c!);
    near(m*x+c,y);near(m*u+c,v);
    near(number(d.testExact!),m*t+c);
    near(Math.log(d.trial[0][0]),t);near(d.trial[0][1]**3,m*t+c);
    if(t===0){typeset(d.substitution!);typeset(d.solution!)}
  }
});

test("0606 7.4b · log plots recover both readings and the same trial as the original expression",()=>{
  for(const model of ["amPowerRecovery","amGrowthRecovery"] as const)for(const [k,b] of [10,Math.E,2].entries()){
    for(const x of [-6,-5,-1,0,5,6])for(const u of [-6,-5,-1,0,5,6])if(x!==u){
      for(const y of [-10,0,2,12])for(const v of [-10,0,2,12])for(const t of [-6,-0.5,0,6]){
        const d=recoveryData(model,[x,y,u,v,t,k,2]),log=(a:number)=>Math.log(a)/Math.log(b);
        for(const [input,output,p,q] of [[...d.pOriginal[0],x,y],[...d.qOriginal[0],u,v],[...d.trial[0],t,d.testY!]]){
          assert(Number.isFinite(input)&&Number.isFinite(output)&&output>0);
          near(model==="amPowerRecovery"?log(input):input,p);near(log(output),q);
        }
        const [r,s]=d.trial[0],m=number(d.m!),c=number(d.c!);
        const formula=b**c*(model==="amPowerRecovery"?r**m:(b**m)**r);
        near(formula/s,1);
        if(!t&&x===-5){typeset(d.variables);typeset(d.solution!)}
      }
    }
  }
});

test("0606 7.4b · squares, signed cube roots and strict exponential limits",()=>{
  for(let a=-20;a<=20;a++)for(let b=-20;b<=20;b++){
    const X=a/2,Y=b/2;
    for(const k of [0,1,2]){
      const points=restorePoint("amSquareRecovery",X,Y,k);
      assert.equal(points.length,Y<0?0:Y===0||k?1:2);
      for(const [x,y] of points){
        near(x**3,X);near(y*y,Y);
        if(k===1)assert(y>=0);if(k===2)assert(y<=0);
      }
    }
    const pairs=restorePoint("amExpRecovery",X,Y,0);
    assert.equal(pairs.length,X<0||Y<=0?0:X===0?1:2);
    for(const [x,y] of pairs){near(x*x,X);near(Math.exp(2*y),Y)}
    const [[x,y]]=restorePoint("amCubeRecovery",X,Y,0);
    near(Math.log(x),X);near(y**3,Y);
  }
});

test("0606 7.4b · the solid line contains exactly the allowed part of a transformed relation",()=>{
  for(const model of ["amSquareRecovery","amExpRecovery"] as const){
    const exp=model==="amExpRecovery";
    for(const a of [-8,-1,0,2,8])for(const b of [-8,-1,0,2,8])if(a!==b){
      for(let y=-10;y<=12;y+=2)for(let v=-10;v<=12;v+=2){
        const d=recoveryData(model,[a,y,b,v,0,0,1]),span=recoveryWindow(d,-11,11);
        if(span)for(const p of span){
          assert(p.y>=0&&(!exp||p.x>=0));near(d.at(p.x),p.y);
          assert.equal(p.open,exp&&p.y===0);
        }
        for(let X=-10;X<=10;X+=0.5){
          const Y=d.at(X);
          const inside=!!span&&(X>span[0].x||X===span[0].x&&!span[0].open)&&(X<span[1].x||X===span[1].x&&!span[1].open);
          assert.equal(inside,exp?X>=0&&Y>0:Y>=0);
        }
      }
    }
  }
});
