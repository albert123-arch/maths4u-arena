export type Control={label:string;min:number;max:number;step:number;initial:number};
export type Result={rule:string;figure:string;legend?:string[];results:[string,number|string][];note:string};
export const models:{name:string;description:string;controls:Control[];run:(...v:number[])=>Result}[];
export function compute(mode:number,values:number[]):Result;
