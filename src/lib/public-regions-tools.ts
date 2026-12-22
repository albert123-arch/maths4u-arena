import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {holds,symbol} from "./public-inequalities-tools";

// ax + by compared with c. A positive direction means greater, then the inclusion flag.
export type Rule=[number,number,number,number,number];
export type Point=[number,number];
export type RegionsModel="rgAxis"|"rgSlant"|"rgRead"|"rgLayer"|"rgDots";
export const boundaries:Rule[]=[
  [1,0,2,1,1],[0,1,-1,0,0],[1,0,-3,0,0],[0,1,3,1,1],
  [1,1,4,0,1],[2,1,4,1,0],[-1,1,1,0,0],[-2,1,-2,1,1],
  [1,2,4,0,0],[1,-1,2,0,1],[-1,1,0,1,0],[2,3,6,1,1]
];
export const regions:Rule[][]=[
  [[1,0,0,1,1],[0,1,0,1,1],[1,1,4,0,1]],
  [[1,0,0,1,0],[0,1,0,1,1],[1,1,4,0,0]],
  [[1,0,1,1,1],[0,1,1,1,1],[2,1,7,0,1]],
  [[1,0,-1,1,1],[0,1,0,1,1],[1,2,5,0,1]],
  [[1,0,0,1,1],[-1,1,0,1,1],[1,1,4,0,1]],
  [[1,0,1,1,1],[0,1,0,1,0],[1,1,5,0,1]]
];
const term=(a:number,s:string)=>a?(a===1?"":a===-1?"−":String(a))+s:"";
export const ruleText=([a,b,c,g,t]:Rule)=>term(a,"x")+(a&&b>0?" + ":"")+term(b,"y")+" "+symbol(g,t)+" "+c;
export const allowed=([a,b,c,g,t]:Rule,x:number,y:number)=>holds(a*x+b*y,c,g,t);
export function chooseRule([i,,,closed,swap]:number[]):Rule{
  const [a,b,c,g]=boundaries[i-1];
  return [a,b,c,swap?1-g:g,closed];
}
export function boundary([a,b,c]:Rule){
  const points:Point[]=[];
  const add=(x:number,y:number)=>{
    if(Math.max(Math.abs(x),Math.abs(y))<=6&&!points.some(p=>p[0]===x&&p[1]===y))points.push([x,y]);
  };
  for(const k of [-6,6]){
    if(a)add((c-b*k)/a,k);
    if(b)add(k,(c-a*k)/b);
  }
  return points;
}
export function unwanted([a,b,c,g]:Rule){
  const square:Point[]=[[-6,-6],[6,-6],[6,6],[-6,6]],out:Point[]=[];
  const score=([x,y]:Point)=>(a*x+b*y-c)*(g?1:-1);
  square.forEach((p,i)=>{
    const q=square[(i+1)%4],u=score(p),v=score(q);
    if(u<=0)out.push(p);
    if(u*v<0){
      const k=u/(u-v);
      out.push([p[0]+k*(q[0]-p[0]),p[1]+k*(q[1]-p[1])]);
    }
  });
  return out;
}
export function lattice(i:number){
  const points:Point[]=[];
  for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++){
    if(regions[i-1].every(rule=>allowed(rule,x,y)))points.push([x,y]);
  }
  return points;
}
const mark:Limit[]=[["Trial x",-5,5,1],["Trial y",-5,5,1]];
const bit=(name:string):Limit=>[name,0,1,1];
const one=(min:number,max:number):Limit[]=>[["Boundary",min,max,1],...mark,bit("Solid"),bit("Other side")];
const many:Limit[]=[["Region",1,regions.length,1],...mark];
const verdict=(rules:Rule[],x:number,y:number)=>"("+x+", "+y+") "+(rules.every(r=>allowed(r,x,y))?"allowed":"excluded");
const result=(v:number[])=>{const r=chooseRule(v);return ruleText(r)+" · "+verdict([r],v[1],v[2]);};
export const regionsLabs:Record<RegionsModel,Activity>={
  rgAxis:{
    title:"Move across a boundary",fields:one(1,4),
    guide:["The coloured side is unwanted. The ring marks your trial point.","Move the ring across the line. Change whether the boundary is included without changing the shaded side.","Which coordinate is fixed along a vertical boundary?"],result
  },
  rgSlant:{
    title:"Test a sloping line",fields:one(5,12),
    guide:["Draw the equality first. Use a point off the line to identify the unwanted side.","Move the ring and compare the coordinates with the inequality. Switch the shading and the line style separately.","When does the origin fail to distinguish the two sides?"],result
  },
  rgRead:{
    title:"Recover the rule",fields:one(1,12),
    guide:["The unshaded side is wanted. A dashed boundary excludes every point on it.","Find two points on the boundary, then test a point in the clear part of the grid. Check the rule.","What remains unchanged when only the line style changes?"],result
  },
  rgLayer:{
    title:"Add one condition at a time",fields:[...many,["Conditions",1,3,1]],
    guide:["Each shaded area fails at least one active rule. The unshaded part must pass every active test.","Add the next condition or remove the last one. Try points on the edges and at their intersections.","Can adding another condition make the allowed region larger?"],
    result:([i,x,y,k])=>verdict(regions[i-1].slice(0,k),x,y)+" · "+k+" conditions"
  },
  rgDots:{
    title:"Count lattice points",fields:[...many,bit("Mark points"),bit("One column")],
    guide:["A lattice point has two integer coordinates. Count one vertical column at a time.","Mark all the points, then show only those with the trial x-coordinate. Check solid and dashed edges separately.","Which column loses the most points if an included edge is removed?"],
    result:([i,x,y])=>{const p=lattice(i);return p.length+" lattice points · "+p.filter(z=>z[0]===x).length+" at x = "+x+" · "+verdict(regions[i-1],x,y);}
  }
};
export const isRegionsModel=(m:string):m is RegionsModel=>Object.hasOwn(regionsLabs,m);
