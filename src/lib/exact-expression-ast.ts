/** Bounded arithmetic syntax for exact constants; never evaluates source code. */
export type ConstantAst =
 | {kind:"number";value:string} | {kind:"name";value:"pi"|"e"}
 | {kind:"negative";value:ConstantAst}
 | {kind:"call";name:"sqrt"|"ln"|"exp";argument:ConstantAst}
 | {kind:"binary";op:"+"|"-"|"*"|"/"|"^";left:ConstantAst;right:ConstantAst};
const invalid=():never=>{throw Error("Use an exact expression with brackets, pi, e^(...), exp(...), ln(...) and square roots.");};
export function constantAst(raw:string):ConstantAst {
 if(raw.length>400)return invalid();
 let s=raw.trim().replace(/[−–]/g,"-").replace(/[×·]/g,"*").replace(/÷/g,"/").replace(/π|\\pi(?![a-z])/g,"pi").replace(/²/g,"^2").replace(/³/g,"^3")
  .replace(/\\(?:left|right)/g,"").replace(/\\(?:times|cdot)/g,"*").replace(/\\(?:mathrm|operatorname)\{(e|exp|ln|log)\}/g,"$1");
 for(let i=0;i<6;i++)s=s.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g,"(($1)/($2))").replace(/\\sqrt\{([^{}]+)\}/g,"sqrt($1)").replace(/\^\{([^{}]+)\}/g,"^($1)");
 s=s.replace(/√\(([^()]*)\)/g,"sqrt($1)").replace(/√(\d+)/g,"sqrt($1)").replace(/\\(?:ln|log)/g,"ln").replace(/\\exp/g,"exp").replace(/\blog(?=\s*\()/g,"ln").replace(/\s+/g,"").replace(/\*\*/g,"^")
  .replace(/ln(pi|\d+(?:\.\d+)?)/g,"ln($1)");
 if(/\d[eE][+-]?\d/.test(s))return invalid();
 const tokens=s.match(/sqrt|exp|ln|pi|e|\d+(?:\.\d*)?|\.\d+|[()+*/^\-]/g)??[];
 if(!s||tokens.join("")!==s||tokens.length>160)return invalid();
 let at=0,depth=0;
 const take=(t:string)=>tokens[at]===t?(at++,true):false;
 function expression():ConstantAst {let v=term();while(tokens[at]==="+"||tokens[at]==="-"){const op=tokens[at++] as "+"|"-";v={kind:"binary",op,left:v,right:term()};}return v;}
 function term():ConstantAst {
  let v=unary();
  while(at<tokens.length){const t=tokens[at];
   if(t==="*"||t==="/"){at++;v={kind:"binary",op:t,left:v,right:unary()};}
   else if(t==="("||["e","pi","sqrt","exp","ln"].includes(t)||/^(?:\d|\.)/.test(t))v={kind:"binary",op:"*",left:v,right:unary()};
   else break;
  }return v;
 }
 function unary():ConstantAst {
  if(take("+"))return unary();if(take("-"))return {kind:"negative",value:unary()};
  let v=atom();if(take("^"))v={kind:"binary",op:"^",left:v,right:unary()};return v;
 }
 function atom():ConstantAst {
  if(++depth>18)return invalid();let v:ConstantAst;
  if(take("(")){v=expression();if(!take(")"))return invalid();}
  else if(["sqrt","ln","exp"].includes(tokens[at])){const name=tokens[at++] as "sqrt"|"ln"|"exp";if(!take("("))return invalid();const argument=expression();if(!take(")"))return invalid();v={kind:"call",name,argument};}
  else if(tokens[at]==="e"||tokens[at]==="pi")v={kind:"name",value:tokens[at++] as "pi"|"e"};
  else {const value=tokens[at++];if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(value??"")||(value.split(".")[1]?.length??0)>15)return invalid();v={kind:"number",value};}
  depth--;return v;
 }
 const result=expression();if(at!==tokens.length)return invalid();return result;
}
export function constantAstText(n:ConstantAst):string {
 if(n.kind==="number"||n.kind==="name")return n.value;
 if(n.kind==="negative")return "(-"+constantAstText(n.value)+")";
 if(n.kind==="call")return n.name+"("+constantAstText(n.argument)+")";
 return "("+constantAstText(n.left)+n.op+constantAstText(n.right)+")";
}
