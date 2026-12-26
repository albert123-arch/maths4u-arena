import assert from "node:assert/strict";
import test from "node:test";
import katex from "katex";
import {amDataModelsDeck as deck} from "../src/lib/public-am-data-models-deck";
import {amDataModelsLabs,dataFit,type AmDataModelsModel} from "../src/lib/public-am-data-models-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdditionalHour} from "./public-additional-qa";

const near=(a:number,b:number)=>assert(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),a+" ≠ "+b);
const models=Object.keys(amDataModelsLabs) as AmDataModelsModel[];
const bases=(model:AmDataModelsModel)=>model==="amGrowthFit"||model==="amPowerFit"?[0,1,2]:[0];
const fit=(n:number)=>{
  const q=deck.fullLesson[n-1];
  return dataFit(q.model as AmDataModelsModel,q.seed);
};

test("0606 7.4c · full hour, fitted readings, ordered answers, subsets and precision",()=>{
  checkAdditionalHour(deck,"lines-data-and-predictions",21,[
    "1/3,4",[6,2],"343/8","~y=(9-8/x)^3~",3,2,75,12,[-1,6],"25/4",250,
    "~\\ln y~ against x","28.28","33.94",8,[12,1.5],"69.9",[1,1],"~\\sqrt6~",17.5,
    "The line gives a negative square, so no real length is predicted.",1,"~\\log_2(5/4)~","2.16","8/3",
    "60.75","7 hours|10 hours",128,"3.58","-8,9,8/3"
  ]);
  for(const [n,w] of [[1,"3,4"],[3,"3.5"],[5,"1/3"],[7,"84"],[8,"0.321928"],[10,"2.5"],[13,"28.280"],
    [14,"33.9"],[15,"4"],[17,"69.90"],[20,"36"],[22,"2"],[24,"2"],[25,"3/8"],[26,"59.44"],[27,"7 hours"],
    [29,"3.59"],[30,"-8,9,3/8"]] as const)assert(!assess(deck.fullLesson[n-1],w.split(",")).correct);
  near(fit(1).rows[2].X,1/3);near(fit(1).rows[2].Y,4);
  for(const [n,m,c] of [[2,6,2],[4,-8,9],[6,2,Math.log2(3)],[9,-1,6],[12,Math.log(2),Math.log(5)],
    [16,Math.log(1.5),Math.log(12)],[18,1,1],[22,1,-1],[30,-8,9]]){
    near(fit(n).m!,m);near(fit(n).c!,c);
  }
  for(const [n,y] of [[3,343/8],[7,75],[11,250],[13,20*Math.sqrt(2)],[14,24*Math.sqrt(2)],[17,Math.sqrt(62.5*78.125)],
    [19,Math.sqrt(6)],[22,0],[26,60.75],[28,128]])near(fit(n).trial!.y,y);
  for(const [n,x] of [[5,3],[10,6.25],[15,8],[20,17.5],[25,8/3],[29,Math.log2(12)],[30,8/3]])near(fit(n).trial!.x,x);
  near(fit(8).rows[2].y-fit(8).trial!.y,12);
  near(fit(23).differences[2]!,Math.log2(5/4));near(fit(24).m!,Math.log2(20)/2);
  assert.equal(fit(21).trial,null);
  for(const n of [3,7,10,13,14,17,19,20,25,30])assert.equal(fit(n).location,"Interpolation");
  for(const n of [11,15,22,26,27,28,29])assert.equal(fit(n).location,"Extrapolation");
});

test("0606 7.4c · all original calibration tables against independent models in each log base",()=>{
  const laws:Record<AmDataModelsModel,((x:number)=>number)[]>={
    amPowerFit:[x=>3*x*x,x=>64/x,x=>4*Math.sqrt(x),x=>2*x**3],
    amGrowthFit:[x=>5*2**x,x=>96/Math.sqrt(2**x),x=>12*1.5**x,x=>40*1.25**(x/2)],
    amSquareFit:[x=>Math.sqrt(1+x),x=>Math.sqrt(16-x),x=>Math.sqrt(2*x+1),x=>Math.sqrt(x-1)],
    amReciprocalFit:[x=>(2+6/x)**3,x=>(9-8/x)**3,x=>(6/x-1)**3,x=>(1+8/x)**3]
  };
  for(const model of models)for(const base of bases(model))for(let set=1;set<=4;set++){
    const law=laws[model][set-1];
    for(let x=0;x<=amDataModelsLabs[model].fields[5][2];x+=0.5){
      const d=dataFit(model,[set,1,4,2,0,x,4,0,base]);
      if(!x)katex.renderToString(d.variables,{strict:"error",throwOnError:true});
      for(const r of d.rows)near(r.y,law(r.x));
      assert.deepEqual(d.differences,[0,0,0,0]);
      if((model==="amPowerFit"&&x===0)||!Number.isFinite(law(x))){assert.equal(d.trial,null);continue}
      near(d.trial!.y,law(x));
      assert.equal(d.location,d.rows.some(p=>p.x===x)?"Recorded input":x<d.first.x||x>d.second.x?"Extrapolation":"Interpolation");
    }
  }
});

test("0606 7.4c · every reading adjustment and row pair, including repeated rows and flat fits",()=>{
  for(const model of models)for(const base of bases(model))for(let set=1;set<=4;set++){
    const original=dataFit(model,[set,1,4,2,0,3,6,0,base]);
    for(let a=1;a<=4;a++)for(let b=1;b<=4;b++)for(let k=-50;k<=50;k+=5){
      const d=dataFit(model,[set,a,b,2,k,3,6,0,base]);
      near(d.rows[2].y,original.rows[2].y*(1+k/100));
      for(const i of [0,1,3])assert.deepEqual(d.rows[i],original.rows[i]);
      if(a===b){assert.equal(d.m,null);assert.equal(d.trial,null);assert.match(d.message,/different rows/);continue}
      near(d.first.Y,d.m!*d.first.X+d.c!);near(d.second.Y,d.m!*d.second.X+d.c!);
      if(a!==3&&b!==3){near(d.m!,original.m!);near(d.c!,original.c!)}
      for(const [i,p] of d.rows.entries())near(d.differences[i]!,p.Y-d.m!*p.X-d.c!);
      assert.doesNotMatch(d.report,/NaN|Infinity|undefined/);
    }
  }
});

test("0606 7.4c · inverse predictions round-trip under all transformations",()=>{
  for(const model of models)for(const base of bases(model))for(let set=1;set<=4;set++){
    const [,min,max]=amDataModelsLabs[model].fields[6];
    for(const [a,b] of [[1,4],[2,3],[4,3]])for(const offset of [-50,-25,0,25,35,50]){
      for(const y of [min,0,1,3,6,8,10,max]){
        const d=dataFit(model,[set,a,b,2,offset,3,y,1,base]);
        assert.doesNotMatch(d.report,/NaN|Infinity|undefined/);
        if(!d.trial)continue;
        const p=d.trial;
        assert(Number.isFinite(p.x)&&p.x>=0);
        const returned=dataFit(model,[set,a,b,2,offset,p.x,y,0,base]);
        near(returned.trial!.y,y);near(returned.trial!.X,p.X);
      }
    }
  }
});

test("0606 7.4c · inverse boundary conditions and non-unique inputs",()=>{
  assert.match(dataFit("amReciprocalFit",[1,1,4,2,0,3,8,1]).report,/finite positive/);
  assert.match(dataFit("amPowerFit",[2,3,4,2,-50,4,8,1,0]).report,/Every allowed/);
  assert.match(dataFit("amPowerFit",[2,3,4,2,-50,4,6,1,0]).report,/misses/);
  assert.match(dataFit("amGrowthFit",[1,1,4,2,0,3,1,1,0]).report,/below zero/);
  assert.match(dataFit("amGrowthFit",[1,1,4,2,0,3,0,1,0]).report,/positive/);
  assert.match(dataFit("amSquareFit",[2,1,4,2,0,3,-1,1]).report,/non-negative/);
  assert.equal(dataFit("amSquareFit",[2,1,4,2,0,0,0,1]).trial!.x,16);
  assert.equal(dataFit("amSquareFit",[2,1,4,2,0,16,0,0]).trial!.y,0);
});
