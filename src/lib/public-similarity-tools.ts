import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type SimilarityModel="shapeHinge"|"shapeLength"|"shapeTiles"|"shapeRing"|"shapeBoxes"|"shapeStack"|"shapeRecover"|"shapeTip";
const units=(name:string):Limit=>[name,1,12,1];
const pair:Limit[]=[units("A units"),units("B units")];
const turn:Limit=["Turn",0,359,1];
export function scaleFactors(a:number,b:number){
  return [1,2,3].map(n=>value(b**n,a**n));
}
export function coneFractions(top:number,lower:number){
  const whole=top+lower;
  return [value(top,whole),value(top**3,whole**3),value(whole**3-top**3,whole**3)];
}
export const similarityLabs:Record<SimilarityModel,Activity>={
  shapeHinge:{
    title:"Hinged frames",fields:[["Angle A",45,90,1],["Angle P",45,90,1],["Size (%)",65,145,1],turn],
    guide:["Trace A to P and B to Q as you turn the second rhombus.","Match the angles. Then move only one hinge, keeping the sides fixed.","Why do equal side ratios alone fail to guarantee similarity here?"],
    result:([a,b,k])=>a===b?"Similar · length factor "+value(k,100):"Different angles · the frames are not similar"
  },
  shapeLength:{
    title:"Two matching lengths",fields:[...pair,["Other length in A",1,48,1]],
    guide:["Compare B to A along the first pair of bars.","Change B. The second pair of bars uses the same multiplier.","Can you choose B so the new length is three quarters of the original?"],
    result:([a,b,c])=>"B ÷ A = "+value(b,a)+" · other length in B = "+value(b*c,a)
  },
  shapeTiles:{
    title:"Tile two squares",fields:[...pair,["Grid",0,1,1]],
    guide:["Count units across each square, then count the rows.","Try 2 and 3. Compare the numbers of tiles before and after doubling both sides.","How do you undo the change in area to recover a length ratio?"],
    result:([a,b])=>a*a+" to "+b*b+" tiles · length × "+value(b,a)+" · area × "+value(b*b,a*a)
  },
  shapeRing:{
    title:"The border around a disc",fields:[units("Inner radius"),units("Border width")],
    guide:["Compare the inner radius with the whole radius.","Make the width equal to the inner radius. Estimate the coloured border as a fraction of the whole disc.","Why is the border area found by subtracting squares?"],
    result:([a,w])=>"Inner fraction "+value(a*a,(a+w)**2)+" · border fraction "+value(w*(2*a+w),(a+w)**2)
  },
  shapeBoxes:{
    title:"Scale a parcel",fields:[...pair,turn,["Change height only",0,1,1]],
    guide:["Compare the top faces and the heights. Both boxes turn together.","Stretch only the height of B. Its base stays the same.","Which volume rule still works when the two boxes cease to be similar?"],
    result:([a,b,,stretch])=>"Base area × "+value(b*b,a*a)+" · height × "+value(b*(1+stretch),a)+" · volume × "+value(b**3*(1+stretch),a**3)+(stretch?" · not similar":" · similar")
  },
  shapeStack:{
    title:"Build the cube in layers",fields:[["Side",1,8,1],["Remove top layers",0,8,1],turn],
    guide:["Build a square layer of unit cubes and turn the model.","Remove one layer at a time. Stop when the base is empty.","How many times must you use the side length to count the full cube?"],
    result:([n,removed])=>n*n+" per layer · "+Math.max(0,n-removed)*n*n+" cubes left · "+n**3+" when full"
  },
  shapeRecover:{
    title:"From a ratio to a solid",fields:[...pair,["Given power",2,3,1],turn],
    guide:["Start with a surface area ratio (2) or a volume ratio (3).","Use the same root on both terms, then predict the other ratio.","Why must the two solids be similar before you can work backwards?"],
    result:([a,b])=>{
      const [k,s,v]=scaleFactors(a,b);
      return "Length × "+k+" · surface area × "+s+" · volume × "+v;
    }
  },
  shapeTip:{
    title:"Cut parallel to the base",fields:[units("Tip height"),units("Lower height"),turn,["Show tip",0,1,1]],
    guide:["The small cone and the original cone share a vertex.","Slide the cut by changing the two heights. Hide the tip to see the frustum.","Which two volumes must you subtract? Is the frustum similar to the cone?"],
    result:([top,lower])=>{
      const [k,tip,rest]=coneFractions(top,lower);
      return "Height fraction "+k+" · tip volume fraction "+tip+" · frustum fraction "+rest;
    }
  }
};
export const isSimilarityModel=(m:string):m is SimilarityModel=>Object.hasOwn(similarityLabs,m);
