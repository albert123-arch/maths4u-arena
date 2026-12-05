/** Presentation of the new owner Matrix edition only; archive layouts stay unchanged. */
export function splitIndependentMatrixDisplays(html: string) {
  return html.replace(/\\\[([\s\S]*?)\\\]/g,(whole,tex:string)=>{
    const parts=tex.split(/(?<=\\end\{pmatrix\})\s*,?\s*\\q(?:quad|uad)\s*(?=(?:[-+]?\d*\s*)?(?:[A-Za-z][^=]{0,35}|\\operatorname\{[^}]+\}[^=]{0,20})=)/);
    return parts.length===1?whole:parts.map(part=>"\\["+part.trim()+"\\]").join("\n");
  });
}
export function matrixStudyPresentation<T>(source:T):T {
  function visit(value:unknown,key?:string):unknown {
    if(key==="expected"||key==="left_zero")return value;
    if(typeof value==="string")return splitIndependentMatrixDisplays(value);
    if(Array.isArray(value))return value.map(v=>visit(v,key));
    if(value&&typeof value==="object")return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,visit(v,k)]));
    return value;
  }
  return visit(source) as T;
}
