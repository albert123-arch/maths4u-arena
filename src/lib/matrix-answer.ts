/** Ordered matrix syntax shared by the grid and exact checker. */
export function matrixCells(raw: string,rows: number,columns: number,allowBlank=false): string[][] {
  if(!Number.isInteger(rows)||!Number.isInteger(columns)||rows<1||rows>3||columns<1||columns>3||raw.length>400)throw Error("Use the stated matrix order (at most 3 by 3).");
  let s=raw.trim().replace(/\\(?:left|right)/g,"");
  s=s.replace(/^\\begin\{(?:p|b|B|v|V)?matrix\}/,"").replace(/\\end\{(?:p|b|B|v|V)?matrix\}$/ ,"");
  if(!s&&allowBlank)return Array.from({length:rows},()=>Array(columns).fill(""));
  if((rows===2||rows===3)&&columns===1&&!/[;\n\r\t&]/.test(s)) {
    const tuple=s.replace(/^[([]/,'').replace(/[)\]]$/,'').split(',').map(v=>v.trim());
    if(tuple.length===rows&&tuple.every(v=>allowBlank||v))return tuple.map(v=>[v]);
  }
  const values=s.split(/;|\\\\|\r?\n/).map(row=>row.trim().split(/,|&|\t/).map(cell=>cell.trim()));
  if(values.length!==rows||values.some(row=>row.length!==columns||row.some(cell=>!allowBlank&&!cell)))throw Error("Complete every entry of the "+rows+" by "+columns+" matrix.");
  return values;
}
export function matrixText(values: readonly (readonly string[])[]) {return values.map(row=>row.join(",")).join(";");}
