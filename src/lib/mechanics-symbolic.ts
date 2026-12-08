/** Bounded exact rational/radical algebra over declared physical parameters.
 * Positive parameters justify splitting square roots; trig calls remain named atoms.
 * No eval, executable calls, numerical sampling, or general symbolic code execution. */
type Q=[bigint,bigint];type P=Map<string,Q>;type R={n:P;d:P};
const Z=BigInt(0),O=BigInt(1),fail=():never=>{throw Error('Use a bounded exact expression in the stated parameters, sqrt(...), sin(...) or cos(...).');};
const gcd=(a:bigint,b:bigint):bigint=>b?gcd(b,a%b):a<Z?-a:a;
function rat(n:bigint,d=O):Q{if(!d||n.toString().length>90||d.toString().length>90)return fail();if(d<Z){n=-n;d=-d;}const g=gcd(n,d);return[n/g,d/g];}
const mulq=(a:Q,b:Q)=>rat(a[0]*b[0],a[1]*b[1]),addq=(a:Q,b:Q)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const one=():P=>new Map([['[]',[O,O]]]);const zero=():P=>new Map();
function term(atoms:Map<string,number>,q:Q):[string,Q]{for(const[a,e]of atoms){if(Math.abs(e)>24)return fail();if(a.startsWith('#')){const whole=Math.floor(e/2),prime=BigInt(a.slice(1));if(whole)q=mulq(q,whole>0?[prime**BigInt(whole),O]:[O,prime**BigInt(-whole)]);atoms.set(a,e-2*whole);}}return[JSON.stringify([...atoms].filter(([,e])=>e).sort(([a],[b])=>a.localeCompare(b))),q];}
function put(p:P,k:string,q:Q){const a=addq(p.get(k)??[Z,O],q);if(a[0])p.set(k,a);else p.delete(k);if(p.size>64)return fail();}
function add(a:P,b:P,negative=false):P{const p=new Map(a);for(const[k,q]of b)put(p,k,negative?[-q[0],q[1]]:q);return p;}
function mul(a:P,b:P):P{const p:P=new Map();for(const[ka,qa]of a)for(const[kb,qb]of b){const atoms=new Map<string,number>(JSON.parse(ka));for(const[v,e]of JSON.parse(kb)as[string,number][])atoms.set(v,(atoms.get(v)??0)+e);const[k,q]=term(atoms,mulq(qa,qb));put(p,k,q);}return p;}
function negate(p:P):P{return new Map([...p].map(([k,q])=>[k,[-q[0],q[1]]]));}
function squareRoot(a:R,positive:readonly string[]):R{
 if(a.n.size===0)return{n:zero(),d:one()};if(a.n.size!==1||a.d.size!==1)return fail();const[kn,qn]=[...a.n][0],[kd,qd]=[...a.d][0],coefficient=rat(qn[0]*qd[1],qn[1]*qd[0]);if(coefficient[0]<Z)return fail();
 const atoms=new Map<string,number>(JSON.parse(kn));for(const[v,e]of JSON.parse(kd)as[string,number][])atoms.set(v,(atoms.get(v)??0)-e);
 for(const[v,e]of atoms){if(!v.startsWith('#')&&!positive.includes(v))return fail();if(e%2)return fail();atoms.set(v,e/2);}
 for(const[n,sign]of [[coefficient[0],1],[coefficient[1],-1]]as const){if(n>BigInt(1000000))return fail();let value=Number(n);for(let prime=2;prime*prime<=value;prime++){let count=0;while(value%prime===0){count++;value/=prime;}if(count)atoms.set('#'+prime,(atoms.get('#'+prime)??0)+sign*count);}if(value>1)atoms.set('#'+value,(atoms.get('#'+value)??0)+sign);}
 const[k,q]=term(atoms,[O,O]);return{n:new Map([[k,q]]),d:one()};
}
function parse(raw:string,variables:readonly string[],positive:readonly string[]):R{
 if(raw.length>400||variables.length>8||new Set(variables).size!==variables.length||variables.some(v=>!/^(?:[a-z]|theta|phi|omega|mu)$/.test(v))||positive.some(v=>!variables.includes(v)))return fail();let s=raw.trim().replace(/[−–]/g,'-').replace(/[×·]/g,'*').replace(/²/g,'^2').replace(/³/g,'^3').replace(/π|\\pi\b/g,'pi').replace(/θ|\\theta\b/g,'theta').replace(/φ|\\phi\b/g,'phi').replace(/ω|\\omega\b/g,'omega').replace(/\\(?:left|right)/g,'').replace(/\\(?:cos|sin|sqrt|ln|log|exp)/g,m=>m.slice(1));
 for(let i=0;i<6;i++)s=s.replace(/\\[dt]?frac\{([^{}]+)\}\{([^{}]+)\}/g,'(($1)/($2))').replace(/sqrt\{([^{}]+)\}/g,'sqrt($1)').replace(/\^\{([^{}]+)\}/g,'^($1)');
 s=s.replace(/\s+/g,'').replace(/\*\*/g,'^');const words=['sqrt','sin','cos','ln','log','exp','pi',...variables].sort((a,b)=>b.length-a.length),tokenizer=new RegExp(words.join('|')+'|\\d+(?:\\.\\d*)?|\\.\\d+|[()+*/^\\-]','g'),tokens=s.match(tokenizer)??[];if(!s||tokens.join('')!==s||tokens.length>180)return fail();let at=0,depth=0,operations=0;
 const take=(t:string)=>tokens[at]===t?(at++,true):false;
 function combine(a:R,b:R,op:string):R{if(++operations>160)return fail();const r=op==='*'?{n:mul(a.n,b.n),d:mul(a.d,b.d)}:op==='/'?{n:mul(a.n,b.d),d:mul(a.d,b.n)}:{n:add(mul(a.n,b.d),mul(b.n,a.d),op==='-'),d:mul(a.d,b.d)};if(!r.d.size)return fail();return r;}
 function expr():R{let a=product();while(tokens[at]==='+'||tokens[at]==='-'){const op=tokens[at++];a=combine(a,product(),op);}return a;}
 function product():R{let a=unary();while(at<tokens.length){const t=tokens[at];if(t==='*'||t==='/'){at++;a=combine(a,unary(),t);}else if(t==='('||words.includes(t)||/^(?:\d|\.)/.test(t))a=combine(a,unary(),'*');else break;}return a;}
 function unary():R{if(take('+'))return unary();if(take('-')){const a=unary();return{n:negate(a.n),d:a.d};}let a=atom();if(take('^')){const brackets=take('('),negative=take('-');const n=tokens[at++],number=Number(n);if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(n??'')||number>6||!Number.isInteger(number*2))return fail();let denominator=Number.isInteger(number)?1:2,count=denominator===2?number*2:number;if(brackets&&take('/')){if(denominator!==1||tokens[at++]!=='2')return fail();denominator=2;count=number;}if(brackets&&!take(')'))return fail();if(denominator===2)a=squareRoot(a,positive);if(negative){if(!a.n.size)return fail();a={n:a.d,d:a.n};}const b=a;a={n:one(),d:one()};for(let i=0;i<count;i++)a=combine(a,b,'*');}return a;}
 function atom():R{if(++depth>20)return fail();let a:R;if(take('(')){a=expr();if(!take(')'))return fail();}else if(take('sqrt')){if(!take('('))return fail();a=squareRoot(expr(),positive);if(!take(')'))return fail();}else if(['cos','sin','ln','log','exp'].includes(tokens[at])){const fn=tokens[at++].replace('log','ln');if(!take('('))return fail();const value=expr();if(!take(')'))return fail();const ordered=(p:P)=>[...p].sort(([a],[b])=>a.localeCompare(b));const denominator=ordered(value.d),scale=denominator[0][1];const canonical=(p:P)=>ordered(p).map(([k,q])=>[k,...rat(q[0]*scale[1],q[1]*scale[0]).map(String)]);const key=fn+':'+JSON.stringify([canonical(value.n),canonical(value.d)]);a={n:new Map([[JSON.stringify([[key,2]]),[O,O]]]),d:one()};}else{const t=tokens[at++];if(variables.includes(t)||t==='pi')a={n:new Map([[JSON.stringify([[t,2]]),[O,O]]]),d:one()};else{if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(t??'')||t.length>16)return fail();const digits=(t.split('.')[1]??'').length,q=rat(BigInt(t.replace('.','')),BigInt(10)**BigInt(digits));a={n:q[0]?new Map([['[]',q]]):zero(),d:one()};}}depth--;return a;}
 const value=expr();if(at!==tokens.length)return fail();return value;
}
export function samePhysicalFormula(actual:string,expected:string,variables:readonly string[],positive:readonly string[]){const a=parse(actual,variables,positive),b=parse(expected,variables,positive);return add(mul(a.n,b.d),mul(b.n,a.d),true).size===0;}
