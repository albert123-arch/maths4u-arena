import test from 'node:test';import assert from 'node:assert/strict';import{definitions,compute,render}from'../src/lib/hooke-explorers.mjs';
const near=(a,b)=>assert(Math.abs(a-b)<1e-8*Math.max(1,Math.abs(b)),`${a} != ${b}`);
test('nine native Hooke labs: all slider endpoint combinations stay finite and physical',()=>{assert.equal(definitions.length,9);for(const d of definitions){const defaults=Object.fromEntries(d.params.map(p=>[p[0],Array.isArray(p[2])?p[3]:p[5]]));for(let mask=0;mask<2**d.params.length;mask++){const p={...defaults};d.params.forEach((v,i)=>p[v[0]]=Array.isArray(v[2])?v[2][mask>>i&1?0:v[2].length-1]:v[mask>>i&1?2:3]);const s=compute(d.id,p),view=render(d.id,p);assert(!/NaN|Infinity/.test(JSON.stringify({s,view})),d.id);assert(Object.values(s).filter(v=>typeof v==='number').every(Number.isFinite),d.id);if('E'in s)assert(s.E>=-1e-8);if(d.id==='opposed'&&s.feasible){assert(s.y>0&&s.y<p.d);near(s.T1-s.T2,p.m*10);assert(s.T1>=0&&s.T2>=0);}if(d.id==='pendulum'){near(s.T*Math.cos(p.a*Math.PI/180),p.m*10);near(s.T*Math.sin(p.a*Math.PI/180),p.m*s.r*s.w*s.w);near(s.L,p.l+s.ex);}if(d.id==='disc'){near(s.T+s.F,p.m*p.r*p.w*p.w);assert(s.lo>=0&&s.hi>=s.lo);}if(d.id==='rough'){assert(s.s>=0&&s.s<=p.d+p.l+1e-8);if(s.mode==='taut stop'){near(p.k*p.d*p.d/2,p.k*s.xf*s.xf/2+s.D*s.s);assert(s.s<=p.d+1e-8);}if(s.mode==='slack stop')near(p.k*p.d*p.d/2,s.D*s.s);}}}});
test('native Hooke zero/slack/compression and first-event boundaries',()=>{
 let s=compute('models',{kind:'String',l:1,k:40,x:-.2});assert.equal(s.F,0);assert.equal(s.E,0);s=compute('models',{kind:'Spring',l:1,k:40,x:-.2});near(s.F,-8);near(s.E,.8);
 s=compute('midpoint',{b:3,l:2,y:4,k:5,m:2});near(s.L,5);near(s.T,15);near(s.up,24);near(s.E,45);
 s=compute('opposed',{d:2,l1:1,l2:1,k1:20,k2:20,m:2});assert(!s.feasible,'equilibrium at lower support is not between supports');
 s=compute('energy',{m:1,l:1.5,k:20,p:100});near(s.xm,(1+Math.sqrt(7))/2);near(s.v2,0);near(s.vmax,Math.sqrt(35));
 s=compute('rough',{m:2,l:1,k:30,d:.6,mu:.5,a:0});assert.equal(s.mode,'taut stop');near(s.s,8/15);assert.equal(s.next,'Can remain at rest');
 s=compute('rough',{m:4,l:1,k:50,d:.8,mu:.5,a:0});near(s.xf,0);near(s.s,.8);
 s=compute('rough',{m:1,l:3,k:40,d:1,mu:1/(5*Math.sqrt(3)),a:30});assert.equal(s.mode,'slack stop');near(s.s,10/3);assert.equal(s.next,'Returns downslope');
 s=compute('rough',{m:2,l:1,k:10,d:.1,mu:0,a:60});assert.equal(s.mode,'downhill tendency');
 s=compute('rough',{m:2,l:1,k:20,d:.5,mu:0,a:0});assert.equal(s.mode,'slack to anchor');
 s=compute('slack',{m:1,l:1,k:20,d:.4,p:100});near(s.end,1+(5+Math.sqrt(281))/10);near(s.v2,0);
 for(const w of[Math.sqrt(7/3),Math.sqrt(23/3)]){s=compute('disc',{l:1,k:30,m:2,r:1.5,mu:.4,w});assert(s.feasible);near(Math.abs(s.F),8);}
 s=compute('disc',{l:2,k:30,m:2,r:1,mu:.4,w:0});assert(s.feasible);assert.equal(s.lo,0);
});

test('force arrows retain their physical direction and rough-plane supports stay on canvas',()=>{
 for(const m of[.5,1,2,2.75,3])for(const d of[2,3.5,5]){const p={d,l1:.5,l2:1,k1:20,k2:30,m},s=compute('opposed',p),svg=render('opposed',p).svg;if(s.feasible){const line=svg.match(/<line[^>]*marker-end="url\(#wr\)"[^>]*>/)[0],y1=Number(line.match(/y1="([^"]+)"/)[1]),y2=Number(line.match(/y2="([^"]+)"/)[1]);assert(y2>y1,'weight must always point down');}}
 for(const a of[0,30,60]){const svg=render('rough',{m:2,l:1,k:30,d:.6,mu:.5,a}).svg;for(const line of svg.matchAll(/<line[^>]*>/g))for(const coordinate of line[0].matchAll(/y[12]="([^"]+)"/g))assert(Number(coordinate[1])>=0&&Number(coordinate[1])<=310,'incline at '+a+' degrees is clipped');}
});
