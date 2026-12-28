import assert from "node:assert/strict";
import test from "node:test";
import {s1SuccessSequencesDeck as deck} from "../src/lib/public-s1-success-sequences-deck";
import {successSequencesTrial,s1SuccessSequencesLabs,type S1SuccessSequencesModel} from "../src/lib/public-s1-success-sequences-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

test("9709 S1 7.5 · final position, allocation, two clocks, finite sampling and races",()=>{
  checkAdvancedHour(deck,"s1","orig_9709_s1_bg_success_sequences",21,[
    "1/8","13/16","27/256,47/128","6,3/16","2/13","1/32","1/4","9/64",[4,8],"3/5",
    "3/32","11/64","21/64,11/21","3/7","4/35","1/5","1/2","4/27,3","5,7/3","3/20",
    "FF|SFS|FSF","1/2,5/2","3/32","5/32","2/5","19/8","3/4","5/32","19/35","27/32,5/32"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(1,"4/32")&&ok(3,"108/1024","376/1024")&&ok(13,"21/64","44/84")&&ok(20,".15")&&ok(26,"2.375"));
  assert(!ok(1,"10/32")&&!ok(2,"1/8")&&!ok(3,"27/256","27/256")&&!ok(4,"10","10/32")&&!ok(5,"1/8"));
  assert(!ok(6,"4/32")&&!ok(7,"9/64")&&!ok(8,"1/4")&&!ok(9,"4","5")&&!ok(10,"2/5"));
  assert(!ok(11,"1/8")&&!ok(12,"11/21")&&!ok(13,"21/64","11/64")&&!ok(14,"21/64")&&!ok(15,"3/64"));
  assert(!ok(16,"4/27")&&!ok(17,"1/5")&&!ok(18,"1/5","7/3")&&!ok(19,"6","3")&&!ok(20,"1/8"));
  assert(!ok(22,"1/2","3")&&!ok(23,"5/32")&&!ok(24,"3/32")&&!ok(25,"1/16")&&!ok(26,"5/2")&&!ok(27,"27/32"));
  assert(!ok(28,"20/64")&&!ok(29,"57/256")&&!ok(30,"9/16","1/16"));
});

test("Count marked positions and enumerate complete binary histories without extending a stopped race",()=>{
  const bits=(mask:number,n:number)=>Array.from({length:n},(_,i)=>(mask>>i)&1);
  const waits=(n:number,v:number)=>{
    const freq=Array<number>(n+1).fill(0);
    for(let i=0;i<4**n;i++){
      let time=0;
      while(time<n&&Math.floor(i/4**time)%4>=v)time++;
      freq[time]++;
    }
    return freq;
  };
  for(const key of Object.keys(s1SuccessSequencesLabs) as S1SuccessSequencesModel[]){
    const {fields,result}=s1SuccessSequencesLabs[key],[[,lo,hi],[,first,last],[,min,max]]=fields;
    for(let i=lo;i<=hi;i++)for(let j=first;j<=last;j++)for(let k=min;k<=max;k++){
      const v=[i,j,k,2],t=successSequencesTrial(key,v);
      assert.equal(result(v),t.report);
      katex.renderToString(t.formula,{strict:"error",throwOnError:true});
      if(t.finish||t.both){
        let on=0,by=0,one=0,ways=0;
        for(let h=0;h<2**t.time;h++){
          const seq=bits(h,t.time),success=seq.reduce((a,b)=>a+b);
          const w=seq.reduce((a,b)=>a*(b?t.a:4-t.a),1);
          if(success>=t.rank)by+=w;
          if(success===t.rank&&seq[t.time-1]){
            on+=w;ways++;
            if(seq.indexOf(1)===i-1)one+=w;
          }
        }
        assert.deepEqual([t.ways,t.on,t.by],[ways,on,by]);
        if(t.both)assert.equal(t.one,one);
      }else if(t.clocks){
        const f=waits(i,j),g=waits(i,k);
        let equal=0,inside=0;
        for(let x=0;x<i;x++)for(let y=0;y<i;y++){
          assert.equal(t.cells[x][y],f[x]*g[y]);
          inside+=f[x]*g[y];if(x===y)equal+=f[x]*g[y];
        }
        assert.deepEqual([t.equal,t.inside],[equal,inside]);
      }else if(t.bag){
        const freq=Array<number>(6).fill(0);
        for(let h=1;h<64;h++){
          const row=bits(h,6);
          if(row.reduce((a,b)=>a+b)===j)freq[row.indexOf(1)]++;
        }
        assert.deepEqual(t.slots,freq);
        const [num,den=1]=t.point.split("/").map(Number);
        let prob=1;
        for(let u=0;u<i-1;u++)prob*=Math.max(0,1-j/(k?6:6-u));
        prob*=j/(k?6:7-i);
        assert(Math.abs(prob-num/den)<1e-9);
      }else{
        const reached=new Map<string,number>();
        function race(a:number,b:number,path:string,w:number){
          if(a===2||b===2){reached.set(path,w);return;}
          race(a+1,b,path+"S",w*i/8);
          race(a,b+1,path+"F",w*(8-i)/8);
        }
        race(0,0,"",1);
        assert.equal(t.paths.length,reached.size);
        let selected=0;
        for(const [s,w] of reached){
          assert.equal(t.paths.find(r=>r.s===s)?.w,w*512);
          if((!j||s.endsWith(j===1?"S":"F"))&&(!k||k+1===s.length))selected+=w;
        }
        assert.equal(selected*512,t.selected);
        assert.equal(t.paths.reduce((n,x)=>n+x.w,0),512);
      }
    }
  }
});
