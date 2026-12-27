import assert from "node:assert/strict";
import test from "node:test";
import {p1SeriesModelsDeck as deck} from "../src/lib/public-p1-series-models-deck";
import {modelTrial,p1SeriesModelsLabs,type P1SeriesModelsModel} from "../src/lib/public-p1-series-models-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";

import katex from "katex";

test("9709 P1 6.5 · align time origins, deposit schedules, stopping instants and linked progressions",()=>{
  checkAdvancedHour(deck,"p1","orig_series_applications",21,[
    [120,125],"145.8","38896.2",[1120,6160],5,3,[4,1600],"1222.5",35,
    "B pays more in year four, but A has paid more in total.",331,"381.25","62.025",500,
    "Both schedules give 360.|The growth multiplier is 1.",20,"380/9",40,"3/4",6,[-2,2],"6,3/2",
    [-6,24],[-3,5],[-2,6],0,1,"33.1","11.76",[-2,16]
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert.equal(deck.groups.at(-1)?.start,deck.hour.at(-3));
  assert(ok(8,"2445/2")&&ok(17,"760/18")&&ok(19,"0.75")&&ok(21,"2","-2")&&ok(22,"6","1.5"));
  assert(!ok(1,"125","120")&&!ok(2,"162")&&!ok(3,"40841.01")&&!ok(6,"4")&&!ok(7,"1600","4"));
  assert(!ok(11,"364.1")&&!ok(13,"862.025")&&!ok(13,"62.03")&&!ok(16,"22")&&!ok(17,"42.222"));
  assert(!ok(20,"5")&&!ok(21,"2")&&!ok(23,"6","24")&&!ok(24,"-3","-3")&&!ok(30,"6","16"));
});

test("Replay the time steps, contributions and vertical legs and verify all edited triples",()=>{
  const near=(x:number,y:number)=>assert(Math.abs(x-y)<1e-7);
  for(const model of Object.keys(p1SeriesModelsLabs) as P1SeriesModelsModel[]){
    const {fields,result}=p1SeriesModelsLabs[model],[[,l,h],[,min,max],[,first,last]]=fields;
    for(let k=min;k<=max;k++)for(let c=first;c<=last;c++)for(let n=l;n<=h;n++){
      const v=[n,k,c,2],t=modelTrial(model,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.compare){
        let a=t.a,b=t.b,u=0,w=0,first:number|undefined;
        for(const p of t.points){
          u+=a;w+=b;
          near(p.left,c?u:a);near(p.right,c?w:b);
          assert.equal(p.valid,a>=0);
          if(a>=0&&(c?w-u:b-a)>1e-7)first??=p.j;
          a+=t.d;b*=t.r;
        }
        assert.equal(t.firstLead,first);
      }
      if(t.pay){
        let balance=0;
        for(let i=0;i<n;i++){
          if(c)balance+=t.amount;
          balance*=1+t.rate/100;
          if(!c)balance+=t.amount;
          assert.equal(t.deposits[i].periods,n-i-1+c);
        }
        near(t.balance,balance);near(t.deposits.reduce((s,p)=>s+p.future,0),balance);
      }
      if(t.path){
        let value=t.height,travel=value;
        for(let i=1;i<=n;i++){
          value*=t.rebound;
          near(value,t.peaks[i-1]);
          travel+=value;
          if(i!==n||!c)travel+=value;
        }
        near(t.distance,travel);
        if(c)travel+=value;
        for(let i=0;i<150;i++){value*=t.rebound;travel+=2*value}
        near(t.full,travel);
      }
      if(t.link){
        const [a,b,z]=t.trial.revised;
        assert.equal(t.trial.original[2]-t.trial.original[1],n);
        assert.equal(t.trial.revised[t.place],t.trial.original[t.place]+t.extra);
        const r=b/a;
        assert.equal(t.trial.gp,Math.abs(b*r-z)<1e-8);
        assert.equal(t.hits.includes(n),t.trial.gp&&(!c||(c===1?n>0:Math.abs(r)<1)));
      }
    }
  }
});
