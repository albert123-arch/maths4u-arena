export type Parameter = [string,string,number,number,number,number,string] | [string,string,string[],string];
export type Values = Record<string,number|string>;
export const definitions: {id:string;title:string;goal:string;params:Parameter[]}[];
export function compute(id:string,p:Values):Record<string,number|string|boolean>;
export function render(id:string,p:Values):{svg:string;metrics:[string,string][];note:string;caption:string;warn:boolean};

export function unitLabel(unit:string):string;
