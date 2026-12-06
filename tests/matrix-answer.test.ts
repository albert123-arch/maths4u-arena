import test from "node:test";import assert from "node:assert/strict";
import {matrixCells,matrixText} from "../src/lib/matrix-answer";import {checkExact} from "../src/lib/exact-answer";
import {contentPackages} from "../src/lib/content-package-content";
test("ordered matrices accept exact entries and whole-matrix paste but reject row and column permutation",()=>{
 const f={key:"matrix",label:"Matrix",type:"matrix",rows:2,columns:2,expected:"1/2,2;3,sqrt(2)"};
 assert(checkExact(f,"0.5,2;3,sqrt(8)/2"));assert(checkExact(f,"\\begin{pmatrix}1/2&2\\\\3&sqrt(2)\\end{pmatrix}"));
 assert(!checkExact(f,"3,sqrt(2);1/2,2"));assert(!checkExact(f,"2,1/2;sqrt(2),3"));
 assert.throws(()=>checkExact(f,"1,2,3;4,5,6"));assert.throws(()=>checkExact(f,"1,;3,4"));
 assert.equal(matrixText(matrixCells("1\t2\n3\t4",2,2)),"1,2;3,4");
 const nine={...f,rows:3,columns:3,expected:"1,0,0;0,1,0;0,0,1"};assert(checkExact(nine,nine.expected));
});
test("symbolic matrices compare rational entries while keeping shape",()=>{
 const f={key:"inverse",label:"Inverse",type:"matrix",rows:2,columns:2,variables:["k"],expected:"3/(3-2k),-k/(3-2k);-2/(3-2k),1/(3-2k)"};
 assert(checkExact(f,"-3/(2k-3),k/(2k-3);2/(2k-3),-1/(2k-3)"));
 assert(!checkExact(f,"3,-k;-2,1"));
});
test("a nonzero null-product question accepts any valid witness, not just the supplied example",()=>{
 const f={key:"witness",label:"Non-zero B",type:"matrix",rows:2,columns:2,expected:"-2,4;1,-2",left_zero:"2,4;1,2"};
 assert(checkExact(f,"-2,0;1,0"));assert(checkExact(f,"0,6;0,-3"));assert(checkExact(f,"2sqrt(2),0;-sqrt(2),0"));
 assert(!checkExact(f,"0,0;0,0"));assert(!checkExact(f,"1,0;0,1"));
 assert(contentPackages.length>20,"existing package descriptors still validate");
});

test("two- and three-dimensional vector tuples paste as full columns and reject incomplete tuples",()=>{
 assert.deepEqual(matrixCells("(3,-3)",2,1),[["3"],["-3"]]);
 assert.equal(matrixText(matrixCells("(-2,-2)",2,1)),"-2;-2");
 assert.deepEqual(matrixCells("(1,2,3)",3,1),[["1"],["2"],["3"]]);
 assert.throws(()=>matrixCells("(1,2,3)",2,1));
 assert.throws(()=>matrixCells("(1,)",2,1));
});
