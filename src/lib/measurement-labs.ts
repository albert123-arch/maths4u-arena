import { coreSectorAngles, mensurationModels } from "./igcse-mensuration-model";
import type { Experiment } from "./measurement-index";

type Setup = {
  label:string;
  options:readonly string[];
  headings:[string,string];
  spatial?:boolean;
  answer:0|1;
};

export const setups: Record<Experiment,Setup> = {
  metric:{label:"Read the 1.25 m cable in", options:["m","cm","mm"],headings:["Steps per m","Reading"],answer:0},
  units:{label:"One centimetre in each direction",options:["Edge","Face","Cube"],headings:["Power","Count"],spatial:true,answer:1},
  flat:{label:"Top edge (cm)",options:["4","6","8","10","12"],headings:["Mean (cm)","Area (cm²)"],answer:1},
  edges:{label:"Top edge position",options:["Upright","Shift 3 cm"],headings:["Rim (cm)","Area (cm²)"],answer:1},
  circles:{label:"Sector angle",options:coreSectorAngles.map(n=>n+"°"),headings:["Arc (cm)","Area (cm²)"],answer:0},
  sectors:{label:"Sector angle",options:[45,105,135,180,225,255,315].map(n=>n+"°"),headings:["Arc (cm)","Area (cm²)"],answer:1},
  notch:{label:"Position of the 5 × 4 cm cut",options:["Corner","Middle"],headings:["Rim (cm)","Area (cm²)"],answer:1},
  prisms:{label:"End shape",options:["Rectangle","Triangle"],headings:["End (cm²)","Volume (cm³)"],spatial:true,answer:0},
  "prism-surface":{label:"Prism length (cm)",options:["5","8","10","12"],headings:["Band (cm²)","Total (cm²)"],spatial:true,answer:1},
  spheres:{label:"Radius 6 cm",options:["Sphere","Dome","Solid half"],headings:["Skin (cm²)","Exposed (cm²)"],spatial:true,answer:1},
  solids:{label:"Radius 3 cm, cylinder height 8 cm",options:["Apart","Joined"],headings:["Area (cm²)","Volume (cm³)"],spatial:true,answer:0},
  frustum:{label:"Top radius (cm)",options:["2","4","5","6"],headings:["Tip (cm)","Volume (cm³)"],spatial:true,answer:1},
  pyramid:{label:"Square base side (cm)",options:["6","12"],headings:["Total (cm²)","Volume (cm³)"],spatial:true,answer:0},
};

export function initialCase(key:Experiment) {
  return key==="circles" ? setups.circles.options.indexOf("60°") : key==="sectors" ? 2 : 0;
}

export function sectorValues(key:"circles"|"sectors",i:number) {
  return {r:key==="circles"?6:8,theta:parseInt(setups[key].options[i],10)};
}

function multipleOfPi(n:number,d=1) {
  let a=n,b=d;
  while(b) [a,b]=[b,a%b];
  const top=(n/a===1?"":String(n/a))+"\\pi";
  return d===a ? top : "\\tfrac{"+top+"}{"+d/a+"}";
}

// Exact values for the display and the two saved observations. Rotation and
// unfolding never enter this calculation. Reject invalid controls at the boundary.
export function observation(key:Experiment,i:number,length=5) {
  const setup=setups[key];
  if(!Number.isInteger(i) || i<0 || i>=setup.options.length ||
    !Number.isInteger(length) || length<2 || length>12) throw new RangeError("Choose a listed case and a length from 2 to 12 cm.");
  const label=setup.options[i], n=Number(label);
  const row=(a:number|string,b:number|string)=>({name:key==="prisms"?label+" · "+length+" cm":label,a:String(a),b:String(b)});
  switch(key) {
    case "metric": {
      const factor=[1,100,1000][i];
      return row(factor,1.25*factor+"\\ \\mathrm{"+label+"}");
    }
    case "units": return row("10^{"+(i+1)+"}",mensurationModels.units.evaluate({power:i+1,factor:10}).results[1].amount);
    case "flat": {
      const [width,area]=mensurationModels.flat.evaluate({a:12,b:n,h:6}).results;
      return row(width.amount,area.amount);
    }
    case "edges": return row(2*(8+Math.hypot(i*3,4)),8*4);
    case "notch": {
      const [area,perimeter]=mensurationModels.notch.evaluate({W:16,H:12,w:5,h:4,mode:i}).results;
      return row(perimeter.amount,area.amount);
    }
    case "circles": case "sectors": {
      const {r,theta}=sectorValues(key,i);
      return row(multipleOfPi(2*r*theta,360),multipleOfPi(r*r*theta,360));
    }
    case "prisms": {
      const result=i ? mensurationModels.prisms.evaluate({a:6,h:4,L:length}) : mensurationModels.cuboid.evaluate({l:6,w:4,h:length});
      return row(result.results[0].amount,result.results.at(-1)!.amount);
    }
    case "prism-surface": return row(12*n,12*n+12);
    case "spheres": {
      const values=mensurationModels.spheres.evaluate({r:6,mode:i}).results;
      return row(multipleOfPi(values[1].amount),multipleOfPi(values.at(-1)!.amount));
    }
    case "solids": {
      const [,area]=mensurationModels.solids.evaluate({r:3,h:8,mode:i}).results;
      return row(multipleOfPi(area.amount),multipleOfPi(3*3*8+2*3**3/3));
    }
    case "frustum": {
      const [,tip]=mensurationModels.frustum.evaluate({R:8,r:n,h:6}).results;
      return row(tip.amount,multipleOfPi(2*(64+8*n+n*n)));
    }
    case "pyramid": {
      const height=n*2/3, slant=Math.hypot(n/2,height);
      return row(n*n+2*n*slant,n*n*height/3);
    }
  }
}
