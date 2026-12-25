import type {Activity} from "./public-activities";

export function doubleLine9([x,y,input,reverse,fee]:number[]){
  const base=reverse?y:x,value=reverse?x:y,rate=value/base;
  const amount=input*rate+fee;
  const fmt=(n:number)=>Number(n.toFixed(4));
  return {base,value,amount,rate,fmt,report:"Rate "+fmt(rate)+" · output "+fmt(amount)+(fee?" · fixed addition, not proportional":" · direct proportion")};
}
export function packRate9([a,b,c,d]:number[]){
  const rateA=b/a,rateB=d/c;
  const cheaper=b*c===d*a?"Same unit cost":b*c<d*a?"A costs less per item":"B costs less per item";
  return {rateA,rateB,report:cheaper+" · "+Number(rateA.toFixed(2))+" and "+Number(rateB.toFixed(2))+" cents"};
}
export type DirectRate9Model="s9DoubleLine"|"s9PackRate";
export const directRate9Labs:Record<DirectRate9Model,Activity>={
  s9DoubleLine:{
    title:"Connect two scales",
    fields:[["Original first amount",1,2000,1],["Original second amount",1,4000,1],["Chosen input",1,5000,1],["Reverse the rate",0,1,1],["Fixed addition to output",0,50,1],["Show output",0,1,1]],
    guide:["The original amounts set a rate. The upper line measures input and the lower line output. The solid marker is the known input and the dashed marker is your new input.",
      "With no addition, reverse the rate to convert back. Check the labels on both lines. Values are shown to at most four decimal places.",
      "Try adding a fixed amount after scaling. Inspect the output at zero and test whether doubling the input still doubles the output."],
    result:v=>doubleLine9(v).report
  },
  s9PackRate:{
    title:"Compare the cost of one item",
    fields:[["A items",1,100,1],["A price in cents",1,5000,1],["B items",1,100,1],["B price in cents",1,5000,1],["Show cost per item",0,1,1]],
    guide:["First compare the prices of the two packs. Decide whether each contains the same number of items.",
      "Switch to unit prices. Each bar now shows the cost in cents for one item, rounded to at most two decimal places.",
      "Make the unit prices equal. Test whether the cheaper item always gives the lower bill when you must buy whole packs."],
    result:v=>packRate9(v).report
  }
};
export const isDirectRate9Model=(m:string):m is DirectRate9Model=>Object.hasOwn(directRate9Labs,m);
