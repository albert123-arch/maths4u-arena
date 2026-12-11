import test from 'node:test';import assert from 'node:assert/strict';
import {checkExact,polynomialKey} from '../src/lib/exact-answer';import {matrixCells} from '../src/lib/matrix-answer';
import {contentPackageSchema} from '../src/lib/content-package-schema';import baseline from '../content/original/9231-fp1/vectors-v1.json';
test('three-variable planes preserve old polynomial keys and the independent exact pi coordinate',()=>{
 assert.deepEqual(polynomialKey('pi'),[[49,[[1,'1','1']]]]);
 assert.deepEqual(polynomialKey('z',['x','y','z']),[[343,[[1,'1','1']]]]);
 const f={key:'plane',label:'Plane equation',type:'equation',variables:['x','y','z'],expected:'x-7*y-5*z+9'};
 for(const v of ['x-7y-5z=-9','-2x+14y+10z=18','(x-7y-5z)/2=-9/2','sqrt(2)*(x-7y-5z)=-9sqrt(2)'])assert(checkExact(f,v),v);
 for(const v of ['x-7y+5z=-9','x-7y-5z=9','0=0','x-7y-5z+xyz=-9'])assert(!checkExact(f,v),v);
 assert.throws(()=>polynomialKey('z^7',['x','y','z']));
 assert.deepEqual(polynomialKey('w',['x','y','z','w']),[[2401,[[1,'1','1']]]]);
 assert.throws(()=>polynomialKey('v',['x','y','z','w','v']));
});
test('a geometric normal accepts nonzero parallel vectors, while a unit normal also enforces length one',()=>{
 const f={key:'normal',label:'Normal vector',type:'matrix',rows:3,columns:1,vectorMode:'direction' as const,expected:'2;-1;2'};
 for(const v of ['2;-1;2','(-4,2,-4)','1;-1/2;1','2pi;-pi;2pi'])assert(checkExact(f,v),v);
 for(const v of ['0;0;0','2;1;2','2;-1;3'])assert(!checkExact(f,v),v);
 const unit={...f,vectorMode:'unit' as const,expected:'2/3;-1/3;2/3'};
 assert(checkExact(unit,'(-2/3,1/3,-2/3)'));assert(checkExact(unit,unit.expected));assert(!checkExact(unit,f.expected));
 assert.deepEqual(matrixCells('(sqrt(2), -3/2, 4)',3,1),[['sqrt(2)'],['-3/2'],['4']]);
 assert.throws(()=>matrixCells('(1,2,3)',2,2));
});
test('three-dimensional points are ordered complete triples and schema metadata is opt-in',()=>{
 const f={key:'foot',label:'Foot (x, y, z)',type:'pairs',dimension:3,expected:'(1/2,2,-3)'};
 assert(checkExact(f,'(0.5,2,-3)'));assert(!checkExact(f,'(2,1/2,-3)'));assert.throws(()=>checkExact(f,'(1/2,2)'));
 const p=structuredClone(baseline);p.questions[0].fields=[f];assert(contentPackageSchema.safeParse(p).success);
 const bad=structuredClone(p);bad.questions[0].fields=[{...f,type:'number'}];assert(!contentPackageSchema.safeParse(bad).success);
});

test('complete affine line and plane answers accept equivalent anchors and independent bases',()=>{
 const line={key:'line',label:'Line vector form',type:'matrix',rows:3,columns:2,geometry:'line' as const,expected:'1,2;2,-1;3,1'};
 assert(checkExact(line,'7,-4;-1,2;6,-2'));assert(checkExact(line,line.expected));
 assert(!checkExact(line,'7,-4;0,2;6,-2'));assert(!checkExact(line,'1,0;2,0;3,0'));
 const plane={key:'plane',label:'Plane vector form',type:'matrix',rows:3,columns:3,geometry:'plane' as const,expected:'4,0,2;0,1,0;0,0,1'};
 assert(checkExact(plane,'6,2,4;3,0,2;1,1,2'));assert(checkExact(plane,plane.expected));
 assert(!checkExact(plane,'4,2,4;0,0,0;0,1,2'));assert(!checkExact(plane,'0,0,2;0,1,0;0,0,1'));
});
