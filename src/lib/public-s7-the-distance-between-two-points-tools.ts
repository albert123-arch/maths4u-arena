import type {Activity} from "./public-activities";

export function alignedPoints([a,b,k,v]:number[]){
  const A=v?[k,a]:[a,k],B=v?[k,b]:[b,k];
  return {A,B,gap:Math.abs(b-a),step:b-a,across:a*b<0};
}
export function sixTiles([x,y,w,h]:number[]){
  return {corner:[x+3*w,y+2*h],P:[x+w,y+h],Q:[x+2*w,y+2*h],area:w*h};
}
export type PointDistancesModel="s7Aligned"|"s7SixTiles";
export const pointDistancesLabs:Record<PointDistancesModel,Activity>={
  s7Aligned:{title:"Which coordinate changes?",
    fields:[["A changing value",-30,30,.5],["B changing value",-30,30,.5],["Shared value",-20,20,.5],["Vertical segment",0,1,1],["Show ruler",0,1,1],["Show gap",0,1,1]],
    guide:["Read both ordered pairs. Which coordinate stays fixed? Find the distance without using a grid. The short sketch shows the order of the points.",
      "Reveal the ruler and see whether zero lies between the two values. Try moving B to the other side of A.",
      "Change the shared coordinate, then change the direction of the line. Explain why neither operation changes the length."],
    result:v=>{const g=alignedPoints(v);return "Change "+g.step+" · distance "+g.gap+(g.across?" · crosses zero":"");}
  },
  s7SixTiles:{title:"Six matching rectangles",
    fields:[["Left x",-12,12,1],["Bottom y",-12,12,1],["Tile width",1,12,1],["Tile height",1,12,1],["Reveal vertices",0,1,1]],
    guide:["Six congruent rectangles form three columns and two rows. Use the given outside corners to deduce the width and height of one tile.",
      "Predict P and Q. Start from the lower left corner and count whole widths and heights. Reveal the coordinates.",
      "Change the lower left corner only. Which coordinates change? Explain why the length of every tile edge stays the same."],
    result:v=>{const r=sixTiles(v);return "P ("+r.P.join(", ")+") · Q ("+r.Q.join(", ")+") · tile area "+r.area;}
  }
};
export const isPointDistancesModel=(m:string):m is PointDistancesModel=>Object.hasOwn(pointDistancesLabs,m);
