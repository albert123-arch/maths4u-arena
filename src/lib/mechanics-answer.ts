import {samePgfExpression} from './pgf-expression-answer';
import {samePhysicalFormula} from './mechanics-symbolic';
import {sameMotionFormula} from './general-motion-answer';
/** Opt-in physical answer descriptors. Historical assignments retain their grammar. */
import {polynomialKey} from "./exact-answer";
import {approximateConstantValue} from "./exact-expression-ast";
import type {MechanicsAnswer} from "./mechanics-answer-spec";
const invalid=():never=>{throw Error("Enter the requested value, coordinates, angle set or interval. Check the units and brackets.");};
function normal(raw:string){
 if(raw.length>400)return invalid();
 let s=raw.trim().replace(/⁻¹/g,"^-1").replace(/⁻²/g,"^-2").replace(/⁻³/g,"^-3").replace(/θ|\\theta\b/g,"theta").replace(/φ|\\phi\b/g,"phi").replace(/ω|\\omega\b/g,"omega").replace(/μ|\\mu\b/g,"mu").replace(/[−–]/g,"-").replace(/[×·]/g,"*").replace(/²/g,"^2").replace(/³/g,"^3").replace(/π|\\pi(?![a-z])/g,"pi").replace(/\\(?:left|right)/g,"").replace(/\\(?:cdot|times)/g,"*");
 for(let i=0;i<6;i++)s=s.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g,"(($1)/($2))").replace(/\\sqrt\{([^{}]+)\}/g,"sqrt($1)");
 return s.replace(/√\(([^()]*)\)/g,"sqrt($1)").replace(/√(\d+)/g,"sqrt($1)").replace(/\*\*/g,"^");
}
function resultOnly(raw:string){return normal(raw).replace(/^\s*[A-Za-z][A-Za-z0-9_]{0,15}(?:\([a-z]\))?(?:\^[23])?\s*=\s*/,"").trim();}
const unitKey=(s:string)=>s.toLowerCase().replace(/²/g,"2").replace(/³/g,"3").replace(/radians?|rad/g,"radian").replace(/\s|[{}\\^*·]/g,"").replace(/degrees?|deg|°/g,"degree").replace(/nm-1/g,"n/m").replace(/m2s-2/g,"m2/s2").replace(/ms-1/g,"m/s").replace(/ms-2/g,"m/s2").replace(/radians-1/g,"radian/s").replace(/radians-2/g,"radian/s2");
function physical(raw:string,unit:string){
 let s=resultOnly(raw);const direction=/\s+(above|below)(?:\s+the\s+horizontal)?$/i.exec(s);
 if(direction){if(unitKey(unit)!=="degree")return undefined;s=s.slice(0,direction.index).trim();if(s.startsWith("-"))return undefined;}
 const momentumUnit=/\s*(N\s*\*?\s*s|kg\s*\*?\s*(?:m\s*\/\s*s|m\s*\*?\s*s\^?-1))\s*$/i.exec(s);
 if(momentumUnit && unitKey(unit)==="ns")return s.slice(0,momentumUnit.index).trim();
 if(unit==="%" && s.endsWith("%"))return s.slice(0,-1).trim();
 if(["w","kw","kj"].includes(unitKey(unit))){
  const energyUnit=/\s*(kW|W|kJ|J)\s*$/i.exec(s);
  if(energyUnit)return unitKey(energyUnit[1])===unitKey(unit)?s.slice(0,energyUnit.index).trim():undefined;
 }
 const suffix=/\s*(degrees?|deg|°|rad(?:ian)?s?(?:\s*(?:\/\s*s(?:\^?2)?|s\^?-[12]))?|N\s*\/\s*kg|N\s*\/\s*m|N\s*m\^?-1|Hz|m\^?2\s*\/\s*s\^?2|m\^?2\s*s\^?-2|m\s*\/\s*s(?:\^?2)?|m\s*s\^?-?[12]|N\s*m|cm(?:\^?[23])?|mm(?:\^?[23])?|kg|N|J|m(?:\^?[23])?|s)\s*$/i.exec(s);
 if(suffix){if(unitKey(suffix[1])!==unitKey(unit))return undefined;s=s.slice(0,suffix.index).trim();}
 if(direction?.[1].toLowerCase()==="below")s="-("+s+")";
 return s;
}
function numeric(raw:string){
 let s=normal(raw).replace(/\s+/g,"");
 // Bounded inverse trigonometry for numerical degree answers; never evaluate code.
 for(let pass=0;pass<8 && /\b(?:asin|acos|atan)\(/.test(s);pass++){
  const calls=[...s.matchAll(/\b(asin|acos|atan)\(/g)],call=calls.at(-1)!;let end=call.index!+call[0].length,depth=1;const start=end;
  while(end<s.length&&depth){if(s[end]==='(')depth++;if(s[end]===')')depth--;end++;}if(depth)return invalid();
  const v=numeric(s.slice(start,end-1)),n=call[1]==='asin'?Math.asin(v):call[1]==='acos'?Math.acos(v):Math.atan(v);if(!Number.isFinite(n))return invalid();s=s.slice(0,call.index)+'('+n.toFixed(15)+')'+s.slice(end);
 }

 if(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d{1,3})?$/i.test(s)){const v=Number(s);if(!Number.isFinite(v))return invalid();return v;}
 try{return polynomialKey(s).reduce((sum,[power,terms])=>sum+Math.PI**Math.floor(power/49)*terms.reduce((n,[d,a,b])=>n+Number(a)/Number(b)*Math.sqrt(d),0),0);}
 catch{return approximateConstantValue(s);}
}
const close=(a:number,b:number)=>Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=2e-12*Math.max(1,Math.abs(a),Math.abs(b));
function rounded(target:number,raw:string,precision:"3sf"|"1dp"){
 const s=raw.replace(/\s+/g,"").replace(/^-\(([0-9.]+)\)$/,"-$1");const m=/^[+-]?(\d+(?:\.\d*)?|\.\d+)(?:e([+-]?\d{1,3}))?$/i.exec(s);if(!m)return false;
 const value=Number(s);if(!Number.isFinite(value))return false;if(close(target,value))return true;
 const magnitude=Math.abs(target);if(!magnitude)return value===0;
 const places=precision==="1dp"?Math.max(1,(m[1].split(".")[1]??"").length-Number(m[2]??0)):Math.max(3,m[1].replace(".","").replace(/^0+/,"").length);
 if(places>15)return false;const power=precision==="1dp"?-places:Math.floor(Math.log10(magnitude))-places+1;
 const coefficient=magnitude/10**power;const answer=Number(`${Math.sign(target)*Math.floor(coefficient+.5+coefficient*Number.EPSILON)}e${power}`);
 // A trailing zero is optional (45 and 45.0 denote the same degree angle).
 const minimumPower=precision==="1dp"?-1:Math.floor(Math.log10(magnitude))-2;
 const minimumCoefficient=magnitude/10**minimumPower;
 const minimum=Number(`${Math.sign(target)*Math.floor(minimumCoefficient+.5+minimumCoefficient*Number.EPSILON)}e${minimumPower}`);
 return close(value,answer)||close(value,minimum);
}
/** Convert bounded rational syntax to a numerator and denominator; compare exact
 * multivariate radical polynomials by cross multiplication, never sampling. */
export function sameMechanicsExpression(actual:string,expected:string,variables:string[]){
 type R={n:string;d:string};
 function parse(raw:string):R{
  const s=resultOnly(raw).replace(/\s+/g,"");const tokens=s.match(/sqrt|pi|\d+(?:\.\d*)?|\.\d+|[a-z]|[()+*/^\-]/g)??[];
  if(!s||tokens.join("")!==s||tokens.length>150||variables.length>3)return invalid();let at=0,depth=0,operations=0;
  const take=(t:string)=>tokens[at]===t?(at++,true):false;
  const product=(a:string,b:string)=>a==="0"||b==="0"?"0":a==="1"?b:b==="1"?a:`(${a})*(${b})`;
  function combine(a:R,b:R,op:string):R{if(++operations>100)return invalid();const r=op==="*"?{n:product(a.n,b.n),d:product(a.d,b.d)}:op==="/"?{n:product(a.n,b.d),d:product(a.d,b.n)}:a.d===b.d?{n:`(${a.n})${op}(${b.n})`,d:a.d}:{n:`(${product(a.n,b.d)})${op}(${product(b.n,a.d)})`,d:product(a.d,b.d)};if(r.n.length+r.d.length>18000)return invalid();return r;}
  function expr():R{let p=term();while(tokens[at]==="+"||tokens[at]==="-"){const op=tokens[at++];p=combine(p,term(),op);}return p;}
  function term():R{let p=unary();while(at<tokens.length){const t=tokens[at];if(t==="*"||t==="/"){at++;p=combine(p,unary(),t);}else if(t==="("||t==="sqrt"||t==="pi"||variables.includes(t)||/^(?:\d|\.)/.test(t))p=combine(p,unary(),"*");else break;}return p;}
  function unary():R{if(take("+"))return unary();if(take("-")){const p=unary();return{...p,n:`-(${p.n})`};}let p=atom();if(take("^")){const brackets=take("("),negative=take("-");const power=tokens[at++];if(!/^[0-6]$/.test(power??"")||brackets&&!take(")"))return invalid();if(negative)p={n:p.d,d:p.n};const base=p;p={n:"1",d:"1"};for(let i=0;i<Number(power);i++)p=combine(p,base,"*");}return p;}
  function atom():R{if(++depth>20)return invalid();let p:R;if(take("(")){p=expr();if(!take(")"))return invalid();}else if(take("sqrt")){if(!take("("))return invalid();const start=at;let nesting=1;while(at<tokens.length&&nesting){if(tokens[at]==="(")nesting++;if(tokens[at]===")")nesting--;if(nesting)at++;}if(nesting)return invalid();const arg=tokens.slice(start,at++).join("");polynomialKey("sqrt("+arg+")");p={n:"sqrt("+arg+")",d:"1"};}else{const t=tokens[at++];if(!variables.includes(t)&&t!=="pi"&&!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(t??""))return invalid();p={n:t,d:"1"};}depth--;return p;}
  const r=expr();if(at!==tokens.length||!polynomialKey(r.d,variables).length)return invalid();return r;
 }
 const a=parse(actual),b=parse(expected);
 return JSON.stringify(polynomialKey(`(${a.n})*(${b.d})`,variables))===JSON.stringify(polynomialKey(`(${b.n})*(${a.d})`,variables));
}
function items(raw:string, stripWrapper = true){
 let s=resultOnly(raw).trim();if(stripWrapper && ((s.startsWith("(")&&s.endsWith(")"))||(s.startsWith("{")&&s.endsWith("}"))))s=s.slice(1,-1);
 const result:string[]=[];let depth=0,start=0;for(let i=0;i<s.length;i++){if("([{".includes(s[i]))depth++;if(")]}".includes(s[i]))depth--;if(depth<0)return invalid();if(!depth&&",;".includes(s[i])){result.push(s.slice(start,i).trim());start=i+1;}}
 if(depth)return invalid();result.push(s.slice(start).trim());return result;
}
export function checkMechanicsAnswer(spec:MechanicsAnswer,raw:string):boolean{
 if(raw.length>400)return invalid();
 if(spec.kind==='classification'){const clean=(s:string)=>s.trim().toLowerCase().replace(/[−–-]/g,' ').replace(/[.!?]+$/,'').replace(/\s+/g,' ');return spec.accepted.some(a=>clean(a)===clean(raw));}
 if(spec.kind==='formula'){if(spec.variables.length===1&&/exp\(|\be\^/.test(spec.expected)){try{if(samePgfExpression(resultOnly(raw),spec.expected,spec.variables[0]))return true;}catch{}}try{if(samePhysicalFormula(resultOnly(raw),spec.expected,spec.variables,spec.positive))return true;}catch{}const value=physical(raw,spec.unit);return value!==undefined&&samePhysicalFormula(value,spec.expected,spec.variables,spec.positive);}
 if(spec.kind==="motionFormula"){const value=physical(raw,spec.unit);return value!==undefined&&sameMotionFormula(value,spec.expected,spec);}
 if(spec.kind==="scalar"||spec.kind==="symbolic"){
  const s=physical(raw,spec.unit);if(s===undefined||!s)return false;
  if(spec.kind==="symbolic")return sameMechanicsExpression(s,spec.expected,spec.variables);
  if(spec.precision==="exact")return sameMechanicsExpression(s,spec.expected,[]);
  const target=numeric(spec.expected),value=numeric(s);return close(value,target)||rounded(target,s,spec.precision);
 }
 if(spec.kind==="pair"||spec.kind==="set"){
  const commonUnit=spec.items[0].unit;const shared=spec.items.every(item=>item.unit===commonUnit);const text=shared?physical(raw,commonUnit):raw;if(text===undefined)return false;
  const values=items(text);if(values.length!==spec.items.length)return false;
  if(spec.kind==="pair")return spec.items.every((v,i)=>checkMechanicsAnswer(v,values[i]));
  const used=new Set<number>();return spec.items.every(v=>{const i=values.findIndex((a,k)=>!used.has(k)&&checkMechanicsAnswer(v,a));if(i<0)return false;used.add(i);return true;});
 }
 if (spec.kind === "intervalUnion") {
  const text = physical(raw, spec.intervals[0].lower.unit);
  if (text === undefined) return false;
  const values = text.split(/∪|\\cup\b|\\text\{\s*or\s*\}|\bor\b/i).map(value => value.trim());
  if (values.length !== spec.intervals.length) return false;
  const remaining = [...values];
  for (const interval of spec.intervals) {
   const index = remaining.findIndex(value => {
    try { return checkMechanicsAnswer(interval, value); }
    catch { return false; }
   });
   if (index < 0) return false;
   remaining.splice(index, 1);
  }
  return true;
 }
 if(spec.kind!=="interval")return invalid();
 const intervalText=physical(raw,spec.lower.unit);if(intervalText===undefined)return false;
 let s=resultOnly(intervalText).replace(/θ|\\theta/g,"theta").replace(/ω|\\omega/g,"omega").replace(/μ|\\mu/g,"mu").replace(/≤|\\leq?\b/g,"<=").replace(/≥|\\geq?\b/g,">=").replace(/\\infty\b/g,"inf").trim();let lo:string,hi:string,lc:boolean,hc:boolean;
 if(/^[[(]/.test(s)&&/[)\]]$/.test(s)){lc=s[0]==="[";hc=s.at(-1)==="]";s=s.slice(1,-1);const v=items(s, false);if(v.length!==2)return false;[lo,hi]=v;}
 else {const variable=spec.variable.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),match=new RegExp(`^(.+?)\\s*(<=|<)\\s*${variable}\\s*(<=|<)\\s*(.+)$`).exec(s);if(match){lo=match[1];hi=match[4];lc=match[2]==="<=";hc=match[3]==="<=";}else if(spec.upper.expected==='inf'){const left=new RegExp(`^(.+?)\\s*(<=|<)\\s*${variable}$`).exec(s),right=new RegExp(`^${variable}\\s*(>=|>)\\s*(.+)$`).exec(s);if(!left&&!right)return invalid();lo=left?left[1]:right![2];lc=left?left[2]==='<=':right![1]==='>=';hi='inf';hc=false;}else return invalid();}
 const endpoint=(bound:Extract<MechanicsAnswer,{kind:'scalar'}>,value:string)=>/^[+-]?inf$/.test(bound.expected)?value.replace(/∞|infinity/gi,'inf').replace(/^\+/,'').trim()===bound.expected:checkMechanicsAnswer(bound,value);
 return lc===spec.lowerInclusive&&hc===spec.upperInclusive&&endpoint(spec.lower,lo)&&endpoint(spec.upper,hi);
}
