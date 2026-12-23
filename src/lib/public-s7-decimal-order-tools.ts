import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {decimalString} from "./public-rounding-tools";

export function lineUp([a,p,b,q]:number[]){
  const places=Math.max(p,q),left=a*10**(places-p),right=b*10**(places-q);
  const label=(n:number)=>decimalString(n,places);
  const width=Math.max(label(left).length,label(right).length,label(left+right).length,label(left-right).length);
  const row=(n:number)=>label(n).padStart(width," ");
  const one=row(left),two=row(right),first=Array.from(one).findIndex((c,i)=>c!==two[i]);
  return {one,two,left,right,first,places,row,sign:left===right?"=":left<right?"<":">"};
}
export function replaceColumn([a,b,p,i,d]:number[]){
  const scale=10**i,base=a-Math.floor(a/scale)%10*scale;
  const trial=base+d*scale;
  const choices=Array.from({length:10},(_,n)=>base+n*scale);
  return {trial,choices,display:decimalString(trial,p),other:decimalString(b,p),sign:trial===b?"=":trial<b?"<":">"};
}
export function inGap([a,b,t]:number[]){
  const lo=Math.min(a,b),hi=Math.max(a,b);
  const min=Math.min(a,b,t),max=Math.max(a,b,t);
  const axis=(n:number)=>min===max?184:30+(n-min)*308/(max-min);
  return {lo,hi,axis,inside:lo<t&&t<hi,count:Math.max(0,hi-lo-1)};
}
export function equalLots([d,p,n]:number[]){
  return {unit:decimalString(d,p),amount:decimalString(d*n,p)};
}
const digits=(s:string):Limit=>[s+" digits",0,9999,1];
const dp=(s:string):Limit=>[s+" places",0,4,1];
const pair=[digits("A"),dp("A"),digits("B"),dp("B")];
const parts=(label:string):Limit=>[label+" in thousandths",0,9999,1];
export type DecimalOrderModel="s7DecCompare"|"s7DecTotal"|"s7DecLots"|"s7DigitTrial"|"s7DecGap";
export const decimalOrderLabs:Record<DecimalOrderModel,Activity>={
  s7DecCompare:{title:"The first different column",fields:[...pair,["Find the difference",0,1,1]],
    guide:["Read both values before aligning. Predict the larger one, or decide they are equal.","Write the same number of decimal places. Mark the first different column. Try writing a final zero on just one of two equal values.","Why can the number with more written digits have a smaller value?"],
    result:v=>{
      const {left,right,sign,places}=lineUp(v);
      return decimalString(left,places)+" "+sign+" "+decimalString(right,places);
    }},
  s7DecTotal:{title:"Align before combining",fields:[...pair,["Add (0) or subtract (1)",0,1,1],["Reveal result",0,1,1]],
    guide:["Estimate the result to the nearest whole number first.","Align the decimal points. Write zeros to complete missing places. Predict the result, then reveal the final row.","Why would lining up the last written digits sometimes give a different answer?"],
    result:v=>{
      const {left,right,places}=lineUp(v);
      return "Result · "+decimalString(v[4]?left-right:left+right,places);
    }},
  s7DecLots:{title:"Equal decimal shares",
    fields:[digits("One group"),dp("One group"),["Groups",1,12,1],["Hide one share",0,1,1]],
    guide:["Estimate the total from the number of groups or estimate one share by dividing.","Swap between looking for a total and looking for one share. Increase the number of groups by one.","What stays fixed when you add a group? Which division checks the multiplication?"],
    result:v=>equalLots(v).unit+" × "+v[2]+" = "+equalLots(v).amount},
  s7DigitTrial:{title:"Change a single digit",
    fields:[digits("A"),digits("B"),dp("Both"),["Column from right (start at 0)",0,3,1],["Trial digit",0,9,1]],
    guide:["Read the two cards. Which digit are you replacing in A?","Move through all ten digits in the selected column. Check which make A larger, which smaller and whether equality is possible.","Why might the comparison never change, even if you try every digit?"],
    result:v=>{
      const {display,sign,other}=replaceColumn(v);
      return display+" "+sign+" "+other;
    }},
  s7DecGap:{title:"Between two readings",
    fields:[parts("A"),parts("B"),parts("Trial")],
    guide:["Predict a number strictly between the two endpoints.","One step is one thousandth. Move the trial value through each endpoint. Observe the count of possible thousandth marks.","If no thousandth mark fits, could a decimal with more places still lie between different readings?"],
    result:v=>{
      const {inside,count}=inGap(v);
      return (inside?"Inside":"Outside")+" · "+count+" thousandth "+(count===1?"mark":"marks")+" strictly between";
    }}
};
export const isDecimalOrderModel=(m:string):m is DecimalOrderModel=>Object.hasOwn(decimalOrderLabs,m);
