import type {Activity} from "./public-activities";

export type LettersModel="bags"|"symbolBars"|"areaProduct"|"wordMachine"|"shareBar"|"tileTrain"|"feeGraph"|"equalPans"|"squareScope"|"factorChain"|"tickets";
export const barValues=([x,k]:number[])=>[k*x,k+x,x*x];
export const machineValues=([x,k,b]:number[])=>[k*x+b,k*(x+b),b-k*x];
export function shareValues([x,b,k]:number[]){
  return [(x+b)/k,x+b/k,x/k+b];
}
const short=(value:number)=>String(Math.round(value*10000)/10000);
export const lettersLabs:Record<LettersModel,Activity>={
  bags:{
    title:"Bags and loose counters",fields:[["Per bag",1,12,1],["Bags",1,8,1],["Loose",0,12,1]],
    guide:["Which number could a letter stand for?","Keep the number of bags fixed. Open a bag, change the number in each bag and predict the new total. Then add one loose counter.","Why does one more counter in every bag change the total by more than one when there are several bags?"],
    result:([x,k,b])=>k+" × "+x+" + "+b+" = "+(k*x+b)+" counters."
  },
  symbolBars:{
    title:"Compare three meanings",fields:[["Value of x",-8,10,1],["Multiplier k",1,8,1]],
    guide:["Can multiplying, adding and squaring give the same number?","Set k to 2. Try x equal to 0, 1, 2, 3 and −2. Compare kx, k + x and x².","Why does a match at one input fail to prove two rules are identical?"],
    result:v=>{
      const [a,b,c]=barValues(v);
      return "Product "+a+" · Sum "+b+" · Square "+c+". "+(a===b&&b===c?"All three agree here. Try another input.":"Compare the endpoints.");
    }
  },
  areaProduct:{
    title:"Two changing lengths",fields:[["Width a",1,12,1],["Height b",1,10,1],["Copies",1,5,1]],
    guide:["Which letters multiply to give the area?","Change one side at a time. Compare the product with the distance around a single rectangle. Try several identical copies.","What changes if you exchange the side lengths?"],
    result:([a,b,k])=>"One area "+a*b+" · Total area "+a*b*k+" · One perimeter "+(2*(a+b))+"."
  },
  wordMachine:{
    title:"Follow the instructions",fields:[["Input",-12,12,1],["Multiply by",1,9,1],["Add",-20,20,1]],
    guide:["Which instruction acts on the input first?","Trace both routes. Try exchanging the order of adding and multiplying. Finally subtract the product from the fixed number.","How do brackets record the order of the instructions?"],
    result:v=>{
      const [a,b,c]=machineValues(v);
      return "Multiply then add "+a+" · Add then multiply "+b+" · Fixed number minus product "+c+".";
    }
  },
  shareBar:{
    title:"What gets shared?",fields:[["Starting amount",0,60,1],["Added amount",-36,36,1],["Shares",1,9,1]],
    guide:["Does everyone share the extra amount?","Compare sharing the combined amount, sharing only the extra and sharing only the start. Use three shares and vary the two amounts. A negative extra models an amount removed.","Which wording tells you that a whole sum belongs above the fraction bar?"],
    result:v=>{
      const [a,b,c]=shareValues(v);
      return "Combined then shared ≈ "+short(a)+" · Only extra shared ≈ "+short(b)+" · Only start shared ≈ "+short(c)+".";
    }
  },
  squareScope:{
    title:"Where is the square?",fields:[["Input",0,12,1],["Add",0,10,1]],
    guide:["Does the whole sum belong inside the square?","Compare a square with a longer side to a small square with loose units added. Build both displays with the same input.","Why can squaring after adding give more than adding after squaring?"],
    result:([x,b])=>"Square the sum "+(x+b)**2+" · Add after squaring "+(x*x+b)+"."
  },
  factorChain:{
    title:"Repeated factors",fields:[["Repeated value",1,9,1],["Exponent",1,4,1],["Other value",1,9,1],["Copies",1,6,1]],
    guide:["Which value is repeated?","Adjust the exponent to change the number of repeated factors. Choose one for any extra factor you do not need.","What is the difference between changing the number of copies and changing the exponent?"],
    result:([x,p,b,k])=>"Repeated product "+x**p+" · One group "+x**p*b+" · Total "+k*x**p*b+"."
  },
  tickets:{
    title:"Two ticket prices",fields:[["Adult price",1,20,1],["Student price",1,20,1],["Adults",1,6,1],["Students",1,6,1]],
    guide:["Which letters are prices and which numbers count people?","Change just the adult price by one. Reset, then change just the student price by one.","How do the two changes reveal the coefficient of each price?"],
    result:([a,b,n,m])=>"Adults "+a*n+" · Students "+b*m+" · Total "+(a*n+b*m)+"."
  },
  tileTrain:{
    title:"A growing row of frames",fields:[["Frames",1,10,1],["Rows",1,4,1]],
    guide:["What is shared when the next square frame is added?","Add a square to a row of connected frames. Each line segment is one stick. Count the first vertical stick separately. Make additional rows that do not touch.","Why does the number of sticks for each row have a fixed term?"],
    result:([n,r])=>"Sticks per row "+(3*n+1)+" · All rows "+r*(3*n+1)+" · One more frame per row adds "+3*r+"."
  },
  feeGraph:{
    title:"A fixed fee and a rate",fields:[["Units",0,12,1],["Rate",1,10,1],["Fixed fee",0,20,1]],
    guide:["What remains when no units are used?","Move the marked point along the graph. Change the fee, then change the rate. Compare the first point and the gap between successive points.","What do the coefficient and the added number each control?"],
    result:([x,k,b])=>"At zero units "+b+" · At "+x+" units "+(k*x+b)+" · Increase per unit "+k+"."
  },
  equalPans:{
    title:"Test a possible value",fields:[["Value of x",0,16,1],["Boxes",1,6,1],["Extra",0,15,1],["Target",0,100,1]],
    guide:["What does the equals sign require?","Adjust the value in every box at once. Compare the totals and find a balance. Try a target that cannot be reached with whole numbers.","How does checking both sides distinguish an equation from an expression?"],
    result:([x,k,b,t])=>"Left "+(k*x+b)+" · Right "+t+" · "+(k*x+b===t?"Balanced.":(k*x+b>t?"Left":"Right")+" exceeds the other side by "+Math.abs(k*x+b-t)+".")
  }
};
export const isLettersModel=(m:string):m is LettersModel=>Object.hasOwn(lettersLabs,m);
