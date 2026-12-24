import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export function routeKey([x,y,m]:number[]){
  const mm=Math.round(x*10)+Math.round(y*10);
  return {cm:mm/10,den:m*100,metres:mm*m/10,km:mm*m/10000};
}
export function spaceCheck([x,y,w,h,n,r]:number[]){
  const width=r?h:w,depth=r?w:h;
  return {width,depth,dx:x-width,dy:y-depth,fits:x>=width&&y>=depth,
    plan:[x,y,width,depth].map(l=>value(l,n))};
}
export type FloorPlansModel="s7RouteKey"|"s7DeskSpace";
export const floorPlansLabs:Record<FloorPlansModel,Activity>={
  s7RouteKey:{title:"Walk a route with a map key",
    fields:[["East (cm on map)",0.1,20,0.1],["North (cm on map)",0,20,0.1],["Metres per map cm",1,5000,1],["Show real lengths",0,1,1]],
    guide:["The route runs east from A to B and then north to C. The diagram adjusts to the route. Use its labelled map lengths.",
      "Predict the walking distance. Reveal the real lengths. For a single segment set north to zero. Change only the key and check the distance again.",
      "What must stay fixed for a longer map line to represent a longer real journey? How can you read the key backwards?"],
    result:v=>{const r=routeKey(v);return "Scale 1:"+r.den+" · "+r.cm+" cm → "+r.metres+" m = "+r.km+" km";}
  },
  s7DeskSpace:{title:"Will the furniture fit?",
    fields:[["Room width (cm)",100,900,10],["Room depth (cm)",100,900,10],["Item width (cm)",20,500,10],["Item depth (cm)",20,500,10],["Scale denominator",10,200,10],["Quarter turn",0,1,1]],
    guide:["View the room from above. The dashed outline marks the room. Both the item and the room are drawn to the same scale. Read measurements from the table.",
      "Align the item with the top left corner. Predict the spare space in each direction or the overhang. Try a quarter turn.",
      "Change the drawing scale. Does that change whether the furniture fits in the real room? Explain why comparing areas alone can mislead."],
    result:v=>{const r=spaceCheck(v);return (r.fits?"Fits":"Outside")+" · width gap "+r.dx+" cm · depth gap "+r.dy+" cm";}
  }
};
export const isFloorPlansModel=(m:string):m is FloorPlansModel=>Object.hasOwn(floorPlansLabs,m);
