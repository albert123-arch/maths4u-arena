import type {Model,PowerModel} from "./public-lesson";
import type {Limit} from "./public-number-tools";
import {primeList} from "./public-prime-tools";

export const isPowerModel=(model:Model):model is PowerModel=>Object.hasOwn(powerLabs,model);
export const powerLabs:Record<PowerModel,{title:string;fields:Limit[];guide:[string,string,string]}>={
  tiles:{title:"Grow a square",fields:[["Side length",1,15,1]],
    guide:["How many new tiles make the next square?","Tap a tile to choose the corner of a square. Count the new row and column. Count their shared corner once.","Why does a step of one in side length give a different change in area each time?"]},
  odds:{title:"Subtract odd numbers",fields:[["Start",1,225,1],["Steps",0,15,1]],
    guide:["Will you reach exactly zero?","Take away 1, then 3, then 5 and continue. Each coloured border records one subtraction. Stop before the remainder becomes negative.","Why does reaching zero after a particular number of steps give the square root?"]},
  mirror:{title:"Mirror squares",fields:[["Side",1,31,1]],
    guide:["Which square reads the same backwards?","Read the digits from both ends. Move from side 1 to side 31 and record the squares that match.","Why is 31 the last side you need for positive squares below 1000?"]},
  stack:{title:"Cube workshop",fields:[["Edge",1,10,1],["Layers",0,10,1],["Rotate",0,360,1]],
    guide:["What changes if you add one layer?","Drag the solid sideways to rotate. Move Layers to expose a slice. Fill the frame and compare it with the next size.","Why does doubling the edge multiply the volume by eight?"]},
  brackets:{title:"Where is the minus sign?",fields:[["Magnitude",1,12,1],["Exponent",2,5,1]],
    guide:["Are these two expressions equal?","Change the exponent by one. Compare a negative base with a minus sign outside the power.","How does pairing the minus signs explain the even and odd cases?"]},
  ratio:{title:"Powers of fractions",fields:[["Numerator",-12,12,1],["Denominator",1,100,1],["Exponent",2,3,1]],
    guide:["What must happen to the denominator?","Change the numerator and denominator separately. Try 3 over 4 and 6 over 8. Compare their powers.","Why does the fraction stay equivalent when you simplify before raising it to a power?"]},
  machine:{title:"Power and inverse",fields:[["Base",0,12,1],["Exponent",2,6,1]],
    guide:["Which root takes you back to the starting value?","Change the exponent and read the forward and reverse calculations. Try 0 and 1.","Why must the root index match the exponent? What changes for a negative starting value?"]},
  rootPacks:{title:"Group equal primes",fields:[["Number",2,1000,1],["Group size",2,5,1]],
    guide:["Can every prime copy join a complete group?","Use pairs for squares, triples for cubes and groups of four for fourth powers. Read one copy from each full group.","What is the smallest multiplier that would complete every unfinished group?"]},
  bounds:{title:"Locate a root",fields:[["Number",1,1000,1],["Root index",2,5,1],["Lower guess",0,32,1]],
    guide:["Which consecutive integers surround the root?","Change the lower guess. Raise it and its neighbour to the chosen power. Compare the target with both results.","Why must the root lie between the two guesses if the target lies between their powers?"]},
  order:{title:"Move the brackets",fields:[["First term",1,12,1],["Base",1,9,1],["Multiplier",1,8,1]],
    guide:["Which expression gives the larger result?","Change one value. Trace the terms included in each square before multiplying. Check both results.","Which part of each expression is affected by the exponent?"]}
};

export function powerFields(model:PowerModel,values:number[]):Limit[]{
  const fields=powerLabs[model].fields;
  if(model!=="stack"&&model!=="odds")return fields;
  const n=values[0];
  const max=Number.isInteger(n)&&n>=1&&n<=fields[0][2]?(model==="stack"?n:Math.floor(Math.sqrt(n))):fields[1][2];
  return [fields[0],[fields[1][0],0,max,1],...fields.slice(2)];
}
export function lowerRoot(n:number,p:number){
  // Correct rounding at perfect powers before making an integer comparison.
  let k=Math.floor(n**(1/p));
  if((k+1)**p<=n)k++;
  return k**p>n?k-1:k;
}
export function reducedPower(a:number,b:number,p:number){
  const gcd=(x:number,y:number):number=>y?gcd(y,x%y):x;
  const d=gcd(Math.abs(a),b);
  return [(a/d)**p,(b/d)**p];
}
export function packs(n:number,p:number){
  const list=primeList(n);
  return [...new Set(list)].map(prime=>{
    const count=list.filter(v=>v===prime).length;
    return {prime,count,missing:(p-count%p)%p};
  });
}
export const reverseDigits=(n:number)=>String(n).split("").reverse().join("");
export function powerResult(model:PowerModel,[a,b,c]:number[]){
  switch(model){
    case "tiles":return a+" × "+a+" = "+a*a+" tiles. The outer border adds "+(2*a-1)+".";
    case "odds":{
      const left=a-b*b;
      return left?(left<2*b+1?left+" left. The next odd number is too large, so "+a+" is not a square.":left+" left. Next subtract "+(2*b+1)+"."):
        "Zero after "+b+" steps. The square root of "+a+" is "+b+".";
    }
    case "mirror":return a*a+" reads "+reverseDigits(a*a)+" backwards. "+(String(a*a)===reverseDigits(a*a)?"It is a palindrome.":"The digits do not match.");
    case "stack":return a*a+" units per layer × "+b+" layers = "+a*a*b+" unit cubes. "+(a===b?"The frame is full.":a*a*(a-b)+" more fill the frame.");
    case "brackets":return "Negative base gives "+(-a)**b+". Minus outside gives "+(-(a**b))+". "+(b%2?"Both are negative.":"Only the second is negative.");
    case "ratio":{
      const [n,d]=reducedPower(a,b,c);
      return "In lowest terms · "+(d===1?n:n+"/"+d)+". The denominator is raised to the same power as the numerator.";
    }
    case "machine":return a+" raised to power "+b+" gives "+a**b+". The non-negative root of index "+b+" is "+a+".";
    case "rootPacks":{
      const m=packs(a,b).reduce((v,x)=>v*x.prime**x.missing,1);
      return (m===1?"All groups are complete.":"The smallest multiplier is "+m+".")+" "+lowerRoot(a*m,b)+" raised to power "+b+" gives "+a*m+".";
    }
    case "bounds":{
      const n=lowerRoot(a,b);
      return n**b===a?"The exact root is "+n+".":(c===n?"Correct interval. ":"The lower endpoint needs to be "+n+". ")+"The root is between "+n+" and "+(n+1)+".";
    }
    case "order":return "First expression · "+(a+b*b*c)+". Second expression · "+((a+b)**2*c)+". The brackets put both terms inside the square.";
  }
}
