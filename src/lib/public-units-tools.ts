import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {turnField} from "./public-perimeter-tools";

export type UnitsModel="umChain"|"umStack"|"umZoom"|"umPour"|"umCost";
export const scales:[string,string,number,number][]=[
  ["cm","mm",1,1],["m","cm",2,1],["km","m",3,1],["m","mm",3,1],
  ["cm²","mm²",1,2],["m²","cm²",2,2],["km²","m²",3,2],
  ["cm³","mm³",1,3],["m³","cm³",2,3],["m³","mm³",3,3],
  ["kg","g",3,1],["g","mg",3,1],["t","kg",3,1],["L","ml",3,1],
  ["m³","L",3,1],["ha","m²",4,1],["km²","ha",2,1]
];
export function decimal(n:number,e:number){
  if(!n)return "0";
  if(e>=0)return String(n)+"0".repeat(e);
  const digits=String(n).padStart(1-e,"0");
  return (digits.slice(0,e)+"."+digits.slice(e)).replace(/0+$/,"").replace(/\.$/,"");
}
export function unitChange([pair,digits,e,reverse]:number[]){
  const [large,small,places,power]=scales[pair-1],p=places*power;
  const from=reverse?small:large,to=reverse?large:small;
  return {from,to,places,power,reverse,source:decimal(digits,e),answer:decimal(digits,e+(reverse?-p:p)),factor:decimal(1,p)};
}
export const closePairs:[string,string,string,number,number][]=[
  ["2.06 m","205 cm","mm",2060,2050],
  ["4.02 kg","4025 g","g",4020,4025],
  ["0.76 L","760 ml","ml",760,760],
  ["3.08 m²","30 900 cm²","cm²",30800,30900],
  ["0.025 m³","24 950 cm³","cm³",25000,24950],
  ["1.07 km","1090 m","m",1070,1090],
  ["1.9 t","1880 kg","kg",1900,1880],
  ["5.6 cm²","562 mm²","mm²",560,562]
];
export function closeScale([i,zoom]:number[]){
  const [a,b,unit,x,y]=closePairs[i-1];
  const lo=Math.min(x,y),hi=Math.max(x,y),gap=hi-lo,pad=Math.max(gap,5);
  const start=zoom?lo-pad:0,end=zoom?hi+pad:hi;
  return {a,b,unit,x,y,gap,start,end};
}
export function portion([stock,size]:number[]){
  return {full:Math.floor(stock/size),left:stock%size,extra:size-stock%size};
}
const dimension=(k:string):Limit=>[k,1,10,1];
export const unitsLabs:Record<UnitsModel,Activity>={
  umChain:{
    title:"Follow the conversion factor",fields:[["Pair",1,scales.length,1],["Digits",1,999,1],["Power of 10",-6,6,1],["Reverse",0,1,1]],
    guide:["Start with the displayed number. Read the source and target units before you calculate.","Change the pair. Compare a length factor with a square or cubic factor. Reverse direction with the same starting number.","Why can a length conversion require two or three copies of a factor?"],
    result:v=>{const u=unitChange(v);return u.source+" "+u.from+" = "+u.answer+" "+u.to;}
  },
  umStack:{
    title:"Build one layer at a time",fields:[dimension("Across"),dimension("Deep"),dimension("Layers"),["Edge in mm",1,10,1],turnField],
    guide:["Rotate the block. Count columns and rows on the top, then count layers on a side.","Add one layer. Keep the number of cubes fixed and change the edge of each small cube from 1 mm to 10 mm.","Which change multiplies the volume by a thousand?"],
    result:([w,d,h,s])=>"Layer "+w*d+" cubes · total "+w*d*h+" cubes · "+w*d*h*s**3+" mm³ = "+decimal(w*d*h*s**3,-3)+" cm³"
  },
  umZoom:{
    title:"Compare on the same scale",fields:[["Pair",1,closePairs.length,1],["Zoom",0,1,1],["Show readings",0,1,1]],
    guide:["Predict which mark is farther to the right, or whether they coincide.","Convert to the axis unit. Zoom in and read the new endpoints before comparing positions.","What difference would you miss by rounding too early?"],
    result:v=>{const {unit,x,y,gap}=closeScale(v);return x+" "+unit+(x===y?" = ":x>y?" > ":" < ")+y+" "+unit+" · gap "+gap+" "+unit;}
  },
  umPour:{
    title:"Fill complete servings",fields:[["Supply (ml)",50,5000,5],["Serving (ml)",50,1000,5],["Show divisions",0,1,1]],
    guide:["Convert the supply to millilitres first. A complete serving must reach the line.","Show the divisions. Change the supply until the last part exactly fills a serving.","Which remainder is available and how much more is needed for another serving?"],
    result:v=>{const {full,left,extra}=portion(v);return full+" full · "+left+" ml left · "+extra+" ml to next serving";}
  },
  umCost:{
    title:"Read a price from mass",fields:[["Price per kg",1,12,1],["Mass (g)",0,2000,25],["Mark price",0,1,1]],
    guide:["The horizontal scale shows grams. The quoted price is for one kilogram.","Move the mass. Predict the price and mark its height. Now double the price per kilogram.","When is a straight line through the origin a reasonable model for cost?"],
    result:([p,g])=>decimal(g,-3)+" kg · cost $"+decimal(p*g,-3)
  }
};
export const isUnitsModel=(m:string):m is UnitsModel=>Object.hasOwn(unitsLabs,m);
