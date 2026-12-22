import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type SimultaneousModel="slCount"|"slTest"|"slGraph"|"slSub"|"slScale"|"slClear";
export type Pair=[number,number,number,number,number,number];
export type Row=[number,number,number];
// Each triple is one complete row ax + by = c. The lab uses the same rows as the question.
export const pairs:Pair[]=[
  [1,1,5,1,-1,1], // 1
  [-2,1,-1,1,1,5], // 2
  [2,1,1,1,-1,-4], // 3
  [1,1,3,1,-1,2], // 4
  [2,1,4,1,-1,1], // 5
  [1,0,-2,-1,1,3], // 6
  [0,1,2,2,1,-4], // 7
  [1,2,4,2,4,4], // 8
  [1,2,4,2,4,8], // 9
  [1,1,0,-3,1,-4], // 10
  [-1,1,2,3,1,10], // 11
  [-2,1,3,1,2,1], // 12
  [1,1,7,2,-3,4], // 13
  [3,1,-2,2,1,1], // 14
  [2,1,5,3,-2,4], // 15
  [-4,1,-1,3,2,20], // 16
  [1,1,6,5,2,15], // 17
  [2,1,-4,1,-3,12], // 18
  [-3,1,2,5,1,-2], // 19
  [1,1,4,3,-1,-6], // 20
  [3,1,11,3,-2,2], // 21
  [1,2,10,4,-2,0], // 22
  [5,3,7,5,1,9], // 23
  [2,5,19,-2,3,5], // 24
  [7,-2,-3,4,-2,0], // 25
  [4,3,5,-4,1,7], // 26
  [1,-4,8,3,-4,8], // 27
  [3,-5,8,7,5,2], // 28
  [1,2,11,3,-1,5], // 29
  [2,3,16,1,-2,-6], // 30
  [3,-1,13,2,2,6], // 31
  [2,1,1,-6,5,13], // 32
  [4,1,1,2,3,-7], // 33
  [1,-3,13,2,6,-10], // 34
  [3,-2,7,6,5,32], // 35
  [8,3,-1,-2,1,9], // 36
  [2,3,12,3,-2,5], // 37
  [3,-4,-2,5,2,14], // 38
  [4,3,5,7,-2,16], // 39
  [5,2,-1,3,5,7], // 40
  [2,-5,13,-3,4,-16], // 41
  [7,4,9,3,5,17], // 42
  [4,-3,-17,5,2,-4], // 43
  [5,6,4,-3,4,28], // 44
  [2,3,2,3,-2,1], // 45
  [3,2,5,4,-3,1], // 46
  [5,-2,7,3,4,-1], // 47
  [4,5,-3,6,-7,10], // 48
  [3,5,0,7,-2,8], // 49
  [5,3,18,2,5,11], // 50
  [6,-4,2,3,7,-8], // 51
  [4,6,3,-3,8,17], // 52
  [3,2,18,1,-1,1], // 53
  [2,-3,12,1,1,11], // 54
  [5,2,30,1,-2,0], // 55
  [3,-4,-6,2,1,7], // 56
  [3,2,7,2,-1,0], // 57
  [4,-3,5,1,2,4], // 58
  [5,2,4,3,-1,2], // 59
  [3,5,11,4,-1,1], // 60
  [1,1,18,2,5,57], // 61
  [2,3,19,4,1,23], // 62
  [1,1,31,1,-1,7], // 63
  [3,2,46,2,5,60], // 64
  [1,1,60,3,7,300], // 65
  [1,1,22,4,3,78], // 66
  [1,1,7,1,-1,3], // 67
  [3,-2,16,2,5,-2], // 68
  [1,1,16,2,5,53] // 69
];
export const denominators:number[][]=[[2,3,3,1],[3,2,2,1],[2,5,3,1],[4,3,-1,2],[2,3,7,6],[3,4,5,12],[2,5,2,5],[5,3,11,15]];
const fraction=(a:number,b:number)=>value(Math.sign(b)*a,Math.abs(b));
export function term(a:number,letter:string){
  return a===0?"":(a===1?"":a===-1?"-":String(a))+letter;
}
export function linear(a:number,b:number){
  return (term(a,"x")+(a&&b>0?"+":"")+term(b,"y"))||"0";
}
export const equation=([a,b,c]:number[])=>linear(a,b)+"="+c;
export function rows(i:number):[Row,Row]{
  const [a,b,c,d,e,f]=pairs[i-1];
  return [[a,b,c],[d,e,f]];
}
export function intersection(i:number){
  const [a,b,c,d,e,f]=pairs[i-1],den=a*e-b*d,n=c*e-b*f,m=a*f-c*d;
  if(!den)return {label:n||m?"Parallel · no solution":"Same line · infinitely many solutions"};
  return {x:n/den,y:m/den,label:"x = "+fraction(n,den)+" · y = "+fraction(m,den)};
}
export function segment([a,b,c]:Row){
  const points:number[][]=[];
  const add=(x:number,y:number)=>{
    if(Math.abs(x)<=6&&Math.abs(y)<=6&&!points.some(([u,v])=>u===x&&v===y))points.push([x,y]);
  };
  for(const z of [-6,6]){
    if(b)add(z,(c-a*z)/b);
    if(a)add((c-b*z)/a,z);
  }
  return points;
}
export const tally=([n,x]:number[])=>({x,y:n-x,score:2*x+5*(n-x)});
export const errors=([i,x,y,q]:number[])=>rows(i).map(([a,b,c])=>a*x+b*y-c*q);
export function combine([i,u,v,subtract]:number[]){
  const [a,b]=rows(i);
  return a.map((k,j)=>u*k+(subtract?-v:v)*b[j]);
}
export function replaceY([i,x]:number[]){
  const [a,,c,d,e,f]=pairs[i-1],y=c-a*x;
  return {y,trial:d*x+e*y,left:d-e*a,right:f-e*c};
}
export function clear([i,k]:number[]){
  const [x,y,n,d]=denominators[i-1],sign=Math.sign(pairs[51+i][1]);
  const entries=[value(k,x),value(sign*k,y),value(n*k,d)];
  return {entries,whole:entries.every(t=>!t.includes("/"))};
}
const flag=(label:string):Limit=>[label,0,1,1];
const system:Limit=["Pair",1,pairs.length,1];
const mult=(s:string):Limit=>[s,1,12,1];
export const simultaneousLabs:Record<SimultaneousModel,Activity>={
  slCount:{
    title:"Two kinds of token",fields:[["Tokens",1,20,1],["Two-point tokens",0,20,1],flag("Show points")],
    guide:["Every token is worth either two or five points. The total number of tokens stays fixed during a swap.","Swap a two for a five. Watch the score and compare it with your target.","Why do some whole-number scores have no possible allocation?"],
    result:v=>{const r=tally(v);return r.y<0?"Too many two-point tokens":r.x+" twos · "+r.y+" fives · "+r.score+" points";}
  },
  slTest:{
    title:"Check both conditions",fields:[system,["x numerator",-60,60,1],["y numerator",-60,60,1],["Denominator",1,20,1],flag("Show balances")],
    guide:["The trial pair may satisfy one row, both rows or neither. Both coordinates share a positive denominator.","Move either coordinate. Show the balances to compare each left side with its target.","If one row balances, what evidence is still missing?"],
    result:v=>{const [a,b]=errors(v);return !a&&!b?"Both rows balance":"Row 1 "+(a?"misses":"balances")+" · row 2 "+(b?"misses":"balances");}
  },
  slGraph:{
    title:"Meet on one grid",fields:[["Graph pair",1,10,1],["Trial x × 2",-12,12,1],["Trial y × 2",-12,12,1],flag("Reveal meeting"),flag("Table")],
    guide:["One square is one unit. The marker moves in half steps. The solid graph is row 1 and the dashed graph is row 2.","Plot three points per row, then move the trial marker. Reveal the exact meeting point or compare the two lines.","How can a grid reading be close to the solution but fail an exact check?"],
    result:v=>intersection(v[0]).label
  },
  slSub:{
    title:"Replace the same y",fields:[["Substitution pair",11,20,1],["Trial x",-10,10,1],flag("Show substitution")],
    guide:["The first row has coefficient 1 on y. Write y in terms of x and replace the entire y in row 2.","Try different inputs. Row 1 holds automatically. The second row has a target to reach.","Which sign changes when a negative multiplier acts on a bracket?"],
    result:v=>{const t=replaceY(v);return term(t.left,"x")+" = "+t.right+" · trial "+(t.trial===pairs[v[0]-1][5]?"works":"misses");}
  },
  slScale:{
    title:"Multiply complete rows",fields:[system,mult("First factor"),mult("Second factor"),flag("Subtract"),flag("Show result")],
    guide:["Apply each positive multiplier to all three entries in that row.","Choose factors, add or subtract the rows and look for a zero coefficient. Keep an original row to recover the other unknown.","What does it mean if both coefficients vanish?"],
    result:v=>{const [a,b,c]=combine(v);return equation([a,b,c])+" · "+(a&&b?"both variables remain":a?"y eliminated":b?"x eliminated":c?"contradiction":"identity");}
  },
  slClear:{
    title:"Clear every denominator",fields:[["Fraction pair",1,8,1],["Multiplier",1,60,1],flag("Show coefficients")],
    guide:["The lab focuses on the first equation of the pair. The same multiplier must reach every term.","Try a common multiple of the denominators. Check the right side as carefully as the coefficients.","Can two different positive multipliers both clear the fractions?"],
    result:v=>{const r=clear(v);return r.entries.join(" · ")+" · "+(r.whole?"whole entries":"fractions remain");}
  }
};
export const isSimultaneousModel=(m:string):m is SimultaneousModel=>Object.hasOwn(simultaneousLabs,m);
