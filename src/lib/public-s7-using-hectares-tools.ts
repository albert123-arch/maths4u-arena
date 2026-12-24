import type {Activity} from "./public-activities";

export function landGrid([km,rows,extra]:number[]){
  const cells=10*rows+extra,edge=km?100:10;
  const metres=cells*edge*edge;
  return {cells,edge,metres,ha:metres/10000,km2:metres/1000000};
}

export function fieldSize([length,width,lanes]:number[]){
  const metres=length*width;
  return {metres,ha:metres/10000,km2:metres/1000000,strip:metres/lanes,boundary:2*(length+width)};
}

export type HectaresModel="s7LandGrid"|"s7LongField";
export const hectaresLabs:Record<HectaresModel,Activity>={
  s7LandGrid:{title:"From one hectare to one square kilometre",
    fields:[["Frame · hectare or square kilometre",0,1,1],["Complete rows",0,9,1],["More cells",0,10,1],["Show cell area",0,1,1]],
    guide:["The frame always has ten rows with ten cells in each row. Check the side label to find the size of a cell.",
      "Choose some full rows and extra cells. Estimate the shaded area in hectares before revealing a cell area.",
      "Switch frames without changing the pattern. How many times as large is the shaded land now? Explain using the cell sides."],
    result:v=>{const a=landGrid(v);return a.metres+" m² · "+a.ha+" ha · "+a.km2+" km²";}
  },
  s7LongField:{title:"Different shapes, equal land",
    fields:[["Field length (m)",10,1000,10],["Field width (m)",10,1000,10],["Equal strips",1,10,1],["Show strip area",0,1,1]],
    guide:["Choose a length and width. Find the area of the rectangle before deciding how to divide the land.",
      "Make a 200 m by 50 m field. Compare its area and boundary with a 100 m square. Can you make another hectare?",
      "Divide the field into equal strips. Use the strip area to check how many shares could be given to growers."],
    result:v=>{const f=fieldSize(v);return f.metres+" m² · "+f.ha+" ha · boundary "+f.boundary+" m";}
  }
};
export const isHectaresModel=(m:string):m is HectaresModel=>Object.hasOwn(hectaresLabs,m);
