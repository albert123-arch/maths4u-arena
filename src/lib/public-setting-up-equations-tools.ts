import type {Activity} from "./public-activities";

export type SettingUpModel="eqSides"|"eqSlice"|"eqCorners"|"eqCross";
export const diagonalCount=(n:number)=>n*(n-3)/2;
export const residual=([a,b,k,x]:number[])=>k*(x-a)*(x-b);
export const settingUpLabs:Record<SettingUpModel,Activity>={
  eqSides:{title:"Four lengths or one area?",fields:[["Short edge",1,30,1],["Extra length",0,20,1],["Show area",0,1,1]],
    guide:["Predict the change if both dimensions increase by one.","Switch between the boundary and the tiled face. Keep the difference fixed and try a new width.","How many extra rows and columns are added? Which square belongs to both?"],
    result:([x,d,face])=>face?"Area = "+x*(x+d)+" square units":"Perimeter = "+(4*x+2*d)+" units"},
  eqCorners:{title:"Count from each vertex",fields:[["Vertices",4,18,1],["Start at vertex",1,18,1],["All diagonals",0,1,1]],
    guide:["Exclude the chosen vertex and its two neighbours.","Move the starting point around the rim. Numbers wrap back to 1. Draw all diagonals, counting each pair of ends only once.","How many times would the same diagonal occur in a list from every vertex?"],
    result:([n,,all])=>all?diagonalCount(n)+" distinct diagonals":(n-3)+" from one vertex"},
  eqSlice:{title:"Turn the smaller rectangle",fields:[["Remaining width",1,6,1],["Cut width",1,10,1],["Turn remainder",0,1,1]],
    guide:["The original height is 6. The strip on the right is discarded.","Turn the piece on the left and compare long sides to short sides when the original width exceeds 6.","Which values give equal cross-products?"],
    result:([x,d])=>"Cross-products "+(x*(x+d))+" and 36 · "+(x*(x+d)===36?"similar":"different ratios")},
  eqCross:{title:"Where does the difference vanish?",fields:[["First zero",-18,18,1],["Second zero",-18,18,1],["Scale",1,6,1],["Probe",-18,18,.5],["Reflect",0,1,1]],
    guide:["The graph shows a difference from the required value.","Move the probe through each zero. Reflect the graph in the horizontal axis.","Which readings change sign? Which values of the variable are allowed in the problem?"],
    result:v=>"At "+v[3]+" the difference is "+(v[4]?-1:1)*residual(v)}
};
export const isSettingUpModel=(m:string):m is SettingUpModel=>Object.hasOwn(settingUpLabs,m);
