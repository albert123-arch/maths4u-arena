import type {Activity} from "./public-activities";

export type LineProject8Model="s8LineCard"|"s8LineSort";
export const lineCards8=[[3,1],[-2,5],[0,-4],[3,-4],[-2,1],[0,5],[-2,-4],[0,1],[3,5]] as const;
export const rates8=[-2,0,3],starts8=[-4,1,5],names8="ABCDEFGHI";
export function lineCard8(n:number){
  const [m,c]=lineCards8[n-1],row=rates8.indexOf(m),column=starts8.indexOf(c);
  return {name:names8[n-1],m,c,row,column,slot:3*row+column+1};
}
export function lineAt8(slot:number){
  return lineCards8.findIndex((_,i)=>lineCard8(i+1).slot===slot)+1;
}
export function sortFeedback8([n,slot]:number[]){
  const {row,column,name}=lineCard8(n),r=row===Math.floor((slot-1)/3),c=column===(slot-1)%3;
  return name+" · "+(r&&c?"both properties match":r?"gradient matches, change column":c?"intercept matches, change row":"check both row and column");
}
export const lineProject8Labs:Record<LineProject8Model,Activity>={
  s8LineCard:{
    title:"Identify the mystery graph",
    fields:[["Card (1 A to 9 I)",1,9,1],["Second input",1,3,1],["Reveal the intercept",0,1,1]],
    guide:["Read two points. Divide the vertical change by the horizontal change. Record the gradient and intercept without opening the answer.",
      "Choose a more distant second input. Test whether your gradient changes. Reveal the intercept and try a second card.",
      "Find two parallel cards and two with the same starting height. Explain which pair can meet."],
    result:([n])=>{const {name,m,c}=lineCard8(n);return name+" · gradient "+m+" · y-intercept "+c}
  },
  s8LineSort:{
    title:"Sort nine cards by two properties",
    fields:[["Card (1 A to 9 I)",1,9,1],["Trial cell (1 to 9)",1,9,1],["Reveal solved layout",0,1,1]],
    guide:["Copy a blank three-by-three table. Rows give gradients and columns give y-intercepts. Read the two points for a chosen card.",
      "Select a cell and check the model. Record each successful placement on paper, then select another letter. Reveal the completed table to compare.",
      "Which entries in a row must be parallel? Why is there exactly one card in each cell?"],
    result:sortFeedback8
  }
};
export const isLineProject8Model=(m:string):m is LineProject8Model=>Object.hasOwn(lineProject8Labs,m);
