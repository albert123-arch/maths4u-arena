import assert from "node:assert/strict";
import test from "node:test";
import {p3LineRelationshipsDeck as deck} from "../src/lib/public-p3-line-relationships-deck";
import {relationshipTrial,p3LineRelationshipsLabs,type P3LineRelationshipsModel} from "../src/lib/public-p3-line-relationships-tools";
import {assess} from "../src/lib/public-number-tools";
import {checkAdvancedHour} from "./public-additional-qa";
import katex from "katex";

import {from,walk} from "../src/lib/public-p3-space";

test("9709 P3 7.4 · compare starts, independent parameters, third coordinates and extended edges",()=>{
  checkAdvancedHour(deck,"p3","orig_9709_p3_vec_line_relationships",21,[
    -2,1,"Parallel and distinct","Coincident",5,[1,-1],[3,4,5],"-1/2","20/3",2,[2,3],"Skew",4,"Skew",-1,
    "x and y",[3,6,3],"Skew","5/3,1/3",6,[4,0,0],"Skew","Parallel and distinct",[2,4,5],"Skew","3/2","Skew","Coincident",[2,3,3],"Skew"
  ]);
  const ok=(n:number,...v:string[])=>assess(deck.fullLesson[n-1],v).correct;
  assert(ok(8,"-.5")&&ok(9,"40/6")&&ok(19,"10/6","2/6")&&ok(26,"1.5"));
  assert(!ok(1,"2")&&!ok(2,"-1")&&!ok(5,"-2")&&!ok(6,"-1","1")&&!ok(7,"2","1","5"));
  assert(!ok(8,"-2")&&!ok(9,"6.67")&&!ok(10,"1")&&!ok(11,"3","2")&&!ok(13,"-4")&&!ok(15,"1"));
  assert(!ok(17,"3","3","6")&&!ok(19,"1/3","5/3")&&!ok(20,"2")&&!ok(21,"0","3","0"));
  assert(!ok(24,"4","3","5")&&!ok(26,"2/3")&&!ok(29,"-1","-2","3"));
});

test("9709 P3 7.4 · independent coplanarity test and both candidate points through every camera turn",()=>{
  const determinant=([x,y,z]:number[],[a,b,c]:number[],[p,q,r]:number[])=>
    x*(b*r-c*q)-y*(a*r-c*p)+z*(a*q-b*p);
  for(const key of Object.keys(p3LineRelationshipsLabs) as P3LineRelationshipsModel[]){
    for(let k=0;k<=12;k++)for(const i of [0,1])for(const j of [0,1]){
      const seed=[k,i,j,2],t=relationshipTrial(key,seed),{a,b,d,e,match}=t,h=from(a,b);
      assert.equal(p3LineRelationshipsLabs[key].result(seed),t.report);
      for(const tex of [t.first,t.second])katex.renderToString(tex,{strict:"error",throwOnError:true});
      const along=(v:number[])=>v.every((x,n)=>x*d[0]===v[0]*d[n]);
      assert.equal(t.kind,along(e)?(along(h)?"Coincident":"Parallel and distinct"):
        determinant(d,e,h)===0?"Intersecting":"Skew");
      if(match.p&&match.q){
        assert.deepEqual(walk(a,d,match.s),match.p);
        assert.deepEqual(walk(b,e,match.t),match.q);
        const different=match.p.flatMap((x,n)=>x===match.q[n]?[]:[n]);
        assert.deepEqual(different,t.kind==="Intersecting"?[]:[key==="p3CoordinatePair"?1:2]);
      }else assert(along(e));
      if(key==="p3CommonPoint"){
        assert.equal(match.s,1);
        assert.equal(match.t,(i?1:-1)/(j?2:1));
        assert.deepEqual(match.p,[3,1,2]);
      }
      if(key==="p3CuboidLines"){
        assert.equal(t.scene.faces?.length,2);
        assert.equal(t.kind,i?"Parallel and distinct":j?"Skew":"Intersecting");
      }
    }
  }
});
