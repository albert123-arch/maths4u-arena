import type {Activity} from "./public-activities";

export function productBricks([a,b,c]:number[]){
  return [a,b,c,a*b,b*c,a*b*b*c].map(n=>n||0);
}
export function integerEstimate([a,b,divide,nearA,nearB]:number[]){
  const calc=(x:number,y:number)=>divide?(y?x/y:null):x*y;
  return {exact:calc(a,b),estimate:calc(nearA,nearB)};
}
export const showNumber=(x:number|null)=>x===null?"no unique quotient":String(Number(x.toFixed(3)));
export type SignedOperationsModel="s8SignGrid"|"s8Bricks"|"s8Estimate"|"s8Inverse";
export const signedOperationsLabs:Record<SignedOperationsModel,Activity>={
  s8SignGrid:{title:"Follow one product through zero",
    fields:[["Row factor",-15,15,1],["Column factor",-15,15,1],["Reveal centre",0,1,1]],
    guide:["Read across the central row. The column heading increases by one at each step. Predict the missing product using the change between neighbours.",
      "Change the column until you pass zero. Reverse just the row factor. Which products change sign?",
      "Explain why keeping the same step size on both sides of zero forces a negative times a negative to be positive."],
    result:([a,b])=>"Centre "+a*b+" · step across "+a+" · step down "+b},
  s8Bricks:{title:"Multiply neighbouring bricks",
    fields:[["Left",-12,12,1],["Middle",-12,12,1],["Right",-12,12,1],["Cover brick (0 for none)",0,6,1]],
    guide:["Each brick is the product of the two immediately below. Read the bottom row from left to right.",
      "Cover the middle brick and work backwards from a product. Check it against the second product. If a known factor is zero, try the other side.",
      "Change only the sign of the middle brick. Explain why the top stays fixed. Test a zero in the base."],
    result:v=>{const [,,,l,r,t]=productBricks(v);return "Middle row "+l+", "+r+" · top "+t;}},
  s8Estimate:{title:"Compare a quick estimate with the result",
    fields:[["First number",-999,999,1],["Second number",-99,99,1],["Divide",0,1,1],["Friendly first number",-1000,1000,1],["Friendly second number",-100,100,1],["Reveal results",0,1,1]],
    guide:["Choose nearby numbers that are easy to multiply or divide. Keep the signs. For division, choose a first number that divides exactly by the second.",
      "Reveal both calculations. The bars use the same scale and grow away from zero. Values are shown to at most three decimal places.",
      "Can you reduce the gap by changing one friendly number? Explain why a divisor of zero has no result."],
    result:v=>{const {estimate,exact}=integerEstimate(v);return "Estimate "+showNumber(estimate)+" · actual "+showNumber(exact);}},
  s8Inverse:{title:"A product read three ways",
    fields:[["First factor",-99,99,1],["Second factor",-99,99,1],["Cover (0 for none)",0,3,1]],
    guide:["Multiply the two bottom numbers. Divide the top number by a non-zero bottom number to recover the other factor.",
      "Cover one factor. Decide its sign first and check your answer by multiplication. Switch to the other factor.",
      "Try a zero in one corner. Which division still works? Explain why division by zero cannot recover a unique factor."],
    result:([a,b])=>"Product "+a*b+" · divide by "+b+" → "+(b?a:"no unique quotient")+" · divide by "+a+" → "+(a?b:"no unique quotient")}
};
export const isSignedOperationsModel=(m:string):m is SignedOperationsModel=>Object.hasOwn(signedOperationsLabs,m);
