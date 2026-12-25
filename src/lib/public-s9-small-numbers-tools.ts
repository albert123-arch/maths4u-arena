import type {Activity} from "./public-activities";
import {scientific,shiftPoint} from "./public-standard-tools";

export type SmallNumbers9Model="s9Microscope";
export function microscope9([a,m,b,n,z]:number[]){
  function projected(x:number,e:number){
    const mm=shiftPoint(x,e+z+3);
    return {mm,visible:Math.min(Number(mm),100),cropped:Number(mm)>100};
  }
  const ratio=scientific(BigInt(Math.round(a*100)),BigInt(Math.round(b*100)),m-n);
  return {a:projected(a,m),b:projected(b,n),ratio};
}
export const smallNumbers9Labs:Record<SmallNumbers9Model,Activity>={
  s9Microscope:{
    title:"Compare two samples through a microscope",
    fields:[["Length A coefficient",1,9.99,.01],["Power A in metres",-10,-1,1],["Length B coefficient",1,9.99,.01],["Power B in metres",-10,-1,1],["Power of magnification",0,9,1],["Show ratio",0,1,1]],
    guide:["Both samples start at the same mark. Predict which image is longer from the powers of ten and the coefficients.",
      "Increase the magnification by a factor of ten until a sample extends beyond 100 mm. Zoom out to see both ends. Read the full image lengths below.",
      "Reveal the ratio of the actual lengths. Explain why multiplying both by the same magnification preserves that ratio even when the screen clips an image."],
    result:v=>{const r=microscope9(v);return "Image A "+r.a.mm+" mm · B "+r.b.mm+" mm · A ÷ B "+(r.ratio.approx?"≈ ":"= ")+r.ratio.text}
  }
};
export const isSmallNumbers9Model=(m:string):m is SmallNumbers9Model=>Object.hasOwn(smallNumbers9Labs,m);
