import assert from "node:assert/strict";
import test from "node:test";
import {fmReboundsDeck as deck} from "../src/lib/public-fm-multiple-surfaces-and-rebounds-deck";
import {reboundTrial,fmReboundsLabs,type FMReboundsModel} from "../src/lib/public-fm-multiple-surfaces-and-rebounds-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";


test("9231 FM 6.7 · Multiple Surfaces and Repeated Rebounds",()=>{
  checkAdvancedHour(deck,"fm","fm_momentum_walls",21,[
    "The wall x = 0","6,-5","2,12","6,2",87,"-2,3",5,"2/5",14,"They grow by a factor of 4/3",
    "~(-3/5,4/5)~",-6,"-4,2",-2,"3/2","2/3",1,"Only at each floor impact","75/2",126,
    3,3,"2/3",6,"3/4",20,"It diverges","6,2","3/5",2
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(2,"6","-5")&&ok(8,"0.4")&&ok(19,"37.5")&&ok(29,"9/15"));
  assert(!ok(3,"12","2")&&!ok(6,"2","3")&&!ok(12,"6")&&!ok(16,"4/9"));
  assert(!ok(23,"4/9")&&!ok(24,"4")&&!ok(30,"4"));
});

function close(a:number,b:number){
  assert(Math.abs(a-b)<1e-8,a+" differs from "+b);
}

test("9231 FM 6.7 · change contact axes and compare energy, height and flight duration",()=>{
  for(const key of Object.keys(fmReboundsLabs) as FMReboundsModel[]){
    const lab=fmReboundsLabs[key];
    for(const i of [0,1])for(const j of [0,1]){
      const settings=[0,i,j,2],d=reboundTrial(key,settings);
      assert.equal(lab.result(settings),d.report);
      katex.renderToString(d.formula,{strict:"error",throwOnError:true});
      for(const row of d.rows)assert.equal(row.length,d.columns.length);
      if(d.kind==="walls"){
        type P=readonly [number,number];
        const dot=(p:P,q:P)=>p[0]*q[0]+p[1]*q[1];
        const checkWall=(u:P,v:P,n:P,e:number)=>{
          assert(dot(u,n)<0);
          close(dot(v,n),-e*dot(u,n));
          close(v[0]*n[1]-v[1]*n[0],u[0]*n[1]-u[1]*n[0]);
        };
        checkWall(d.u,d.v,d.n,d.e);checkWall(d.v,d.w,d.N,d.k);
        close(d.loss,((1-d.e**2)*dot(d.u,d.n)**2+(1-d.k**2)*dot(d.v,d.N)**2)/2);
        close(d.at(4).pos[0],0);
        close(dot(d.at(12).pos,d.N),dot(d.other,d.N));
        assert(d.t2>d.t1&&d.t1>0);
        for(let n=0;n<=160;n++){
          const {pos}=d.at(n/10),[x,y]=d.map(pos);
          assert(x>32&&x<408&&y>=64&&y<=258);
          assert(pos[0]>=-1e-9&&dot(pos,d.N)>=dot(d.other,d.N)-1e-9);
        }
      }else{
        for(let n=1;n<=3;n++){
          close(d.at(4*n).y,0);
          close(d.at(4*n+2).y,d.h*d.e**(2*n));
          close(d.times[n+1]-d.times[n],2*d.drop*d.e**n);
        }
        close(d.total,d.times[4]+2*d.drop*d.e**4/(1-d.e));
        close(d.loss,d.m*d.g*d.h-d.at(16).energy);
        for(let n=0;n<=160;n++){
          const p=d.at(n/10);
          assert(p.y>=0&&p.y<=d.h);
          close(p.energy,d.m*(d.g*p.y+p.v*p.v/2));
        }
      }
    }
  }

});
