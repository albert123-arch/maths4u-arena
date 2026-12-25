import test from "node:test";
import assert from "node:assert/strict";
import {prismSurfaces8Deck as deck} from "../src/lib/public-s8-calculating-the-surface-area-of-triangular-prisms-and-pyramids-deck";
import {checkLesson} from "./public-lesson-checks";
import {pyramidNet8,squarePyramid8,triangleNet8} from "../src/lib/public-s8-calculating-the-surface-area-of-triangular-prisms-and-pyramids-tools";
import {projectSolid} from "../src/lib/public-solid-view";

test("Stage 8 pairs rotatable prisms and pyramids with their labelled nets",()=>{
  checkLesson(deck,[
    3,12,108,120,330,
    60,270,120,360,24,264,120,408,
    204,72,136,
    5,15,80,360,25,
    7,14,"240 cm²",10,
    200,576,11
  ],[1,6,14,17,22,26],[1,2,3,4,6,7,10,11,13,14,15,16,17,18,20,21,22,23,24,25,26,27,28],3);
});

test("face groups match net areas and pyramid face heights exceed vertical heights",()=>{
  for(const [i,[a,b,c,h]] of [[3,4,5,4],[5,12,13,12],[8,15,17,15],[6,5,5,4],[8,5,5,3],[10,13,13,12],[12,10,10,8]].entries()){
    const groups=[0,1,2,3].map(m=>triangleNet8([i+1,14,1,30,m]).marked);
    assert.deepEqual(groups,[a*h,a*14,c*14,b*14]);
    assert.equal(triangleNet8([i+1,14,1,30,0]).total,groups.reduce((x,y)=>x+y));
  }
  for(let i=1;i<=6;i++){
    const v=[i,1.5],p=pyramidNet8(v),mesh=squarePyramid8(v);
    assert.equal(mesh.faces.length,5);
    assert.equal(p.total,p.base+4*p.one);
    assert.equal(p.vertical**2+(p.b/2)**2,p.s**2);
    assert.ok(p.s>p.vertical);
    assert.ok(projectSolid(mesh,28,-30).visible.some(face=>face.index===0));
  }
});
