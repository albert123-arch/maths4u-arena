import type {Activity} from "./public-activities";
import {decimalString} from "./public-rounding-tools";
import {value} from "./public-fractions-tools";
export function lattice9([a,b,p,q]:number[]){
  const digits=(n:number)=>[Math.floor(n/10),n%10],x=digits(a),y=digits(b);
  const bands=[0,0,0,0];
  const cells=y.flatMap((m,j)=>x.map((n,i)=>{
    const [tens,ones]=digits(m*n),column=2-i-j;
    bands[column]+=ones;
    bands[column+1]+=tens;
    return {i,j,column,tens,ones};
  }));
  let carry=0;
  const steps=bands.map(total=>{
    const sum=total+carry,input=carry;
    carry=Math.floor(sum/10);
    return {sum,input,carry,digit:sum%10};
  });
  return {x,y,cells,steps,left:decimalString(a,p),right:decimalString(b,q),answer:decimalString(a*b,p+q)};
}
export function compareOps9([x,a,b]:number[]){
  const num=[x*a,x*b,x,x],den=[10000,10000,a,b];
  return num.map((n,i)=>({label:["A","B","C","D"][i],number:n/den[i],exact:value(n,den[i])}));
}
export function layout9([w,h,a,b,turned]:number[]){
  const width=turned?b:a,height=turned?a:b,across=Math.floor(w/width),down=Math.floor(h/height);
  return {width,height,across,down,count:across*down,unused:(w*h-across*down*width*height)/100};
}
export function tripCost9([km,rate,cents,estimate]:number[]){
  const r=estimate?10*Math.round(rate/10):rate,c=estimate?10*Math.round(cents/10):cents;
  const litres=km*r/1000,cost=km*r*c;
  const bill=Math.floor((cost+500)/1000);
  return {rate:r/10,price:c/100,litres,amount:decimalString(cost,5),rounded:(bill/100).toFixed(2)};
}
export type FurtherDecimal9Model="s9Lattice"|"s9OperationRace"|"s9MetalSheet"|"s9FuelBill";
export const furtherDecimal9Labs:Record<FurtherDecimal9Model,Activity>={
  s9Lattice:{
    title:"Read a lattice product",
    fields:[["Top digits",10,99,1],["Side digits",10,99,1],["Top decimal places",0,2,1],["Side decimal places",0,2,1],["Diagonal from the right",1,4,1],["Show answer",0,1,1]],
    guide:["Use the digits of each factor as a whole number for now. Read tens above each diagonal and units below.",
      "Start at the bottom right. Add the highlighted digits and any carry. Pass the tens into the next sum.",
      "Locate the decimal point using the original factors and check the result with an estimate."],
    result:v=>{const p=lattice9(v);return p.left+" × "+p.right+" = "+p.answer}
  },
  s9OperationRace:{
    title:"Same starting number, four operations",
    fields:[["Start in hundredths",1,999,1],["Factor P in hundredths",1,999,1],["Factor Q in hundredths",1,999,1],["Reveal order",0,1,1]],
    guide:["A and B multiply the start by P and Q respectively. C and D divide by P and Q. All inputs are positive.",
      "Compare each bar with the dashed line at the starting value. Put the four calculations in order before revealing the results.",
      "Move one factor through 1 while holding the second fixed. Make a prediction that applies to any positive starting number."],
    result:v=>compareOps9(v).map(t=>t.label+" = "+t.exact).join(" · ")
  },
  s9MetalSheet:{
    title:"Try both cutting directions",
    fields:[["Sheet width in tenths",10,100,1],["Sheet height in tenths",10,100,1],["Piece width in tenths",5,60,1],["Piece height in tenths",5,60,1],["Turn all pieces",0,1,1],["Show counts",0,1,1]],
    guide:["All dimensions use the same unit. Pack the rectangles in straight rows, all facing one way. Ignore the width of the cut.",
      "Compare the two orientations. Only whole pieces fit. Explain why unused strips can make an area quotient too optimistic.",
      "Try to find dimensions where the second arrangement leaves less material. Does one orientation always win?"],
    result:v=>{const p=layout9(v);return p.across+" × "+p.down+" = "+p.count+" · unused "+p.unused}
  },
  s9FuelBill:{
    title:"Refine a travel estimate",
    fields:[["Trip (km)",25,900,5],["Tenths of a litre per 100 km",10,200,1],["Price per litre (cents)",10,300,1],["Estimate first",0,1,1],["Show bill",0,1,1]],
    guide:["Read the consumption per 100 km. Predict the number of litres before working out a cost in dollars.",
      "Estimate with consumption rounded to the nearest litre per 100 km and price rounded to the nearest ten cents. Use the same distance.",
      "Switch to the quoted figures and keep full precision to the final cent. Decide whether an estimate is safe for a budget."],
    result:v=>{const p=tripCost9(v);return p.litres+" L · $"+p.rounded}
  }
};
export const isFurtherDecimal9Model=(m:string):m is FurtherDecimal9Model=>Object.hasOwn(furtherDecimal9Labs,m);
