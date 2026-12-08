import {mathPattern} from './math-markup.mjs';

/** Display-only TeX rewriting for this chapter. No student expressions or keys
 * are evaluated or changed. Division retains its precedence and associativity. */
export function hookeTex(source:string):string {
  const s=source.replace(/\\(?:left|right|[Bb]igg?[lr]?)(?![A-Za-z])/g,'').replace(/\\[dt]frac(?![A-Za-z])/g,'\\frac').replace(/\\frac\s*([0-9])\s*([0-9])/g,'\\frac{$1}{$2}');
  let at=0,lastClose="";
  const space=()=>{while(/\s/.test(s[at]??'')&&at<s.length)at++;};
  function arg():string {space();if(s[at]==='{'){at++;const value=sequence('}');return value;}if(s[at]==='\\')return atom();return s[at++]??'';}
  function group(open:string,close:string):string {at+=open.length;const value=sequence(close),actual=lastClose;return open==='{'?'{'+value+'}':open==='\\{'?'\\left\\{'+value+'\\right\\}':'\\left'+open+value+'\\right'+actual;}
  function atom():string {
    space();let value='';
    if(s.startsWith('\\{',at))value=group('\\{','\\}');
    else if(s[at]==='{'||s[at]==='('||s[at]==='['||s[at]==='|'){const open=s[at];value=group(open,open==='{'?'}':open==='('?')':open==='['?']':'|');}
    else if(s[at]==='\\'){
      const command=/^\\(?:[a-zA-Z]+|.)/.exec(s.slice(at))?.[0]??'\\';at+=command.length;
      if(command==='\\frac')value='\\frac{'+arg()+'}{'+arg()+'}';
      else if(command==='\\sqrt'){space();let index='';if(s[at]==='['){at++;index='['+sequence(']')+']';}value='\\sqrt'+index+'{'+arg()+'}';}
      else if(['\\text','\\mathrm','\\operatorname'].includes(command)){
        space();if(s[at]==='{'){at++;let depth=1,raw='';while(at<s.length&&depth){const c=s[at++];if(c==='{')depth++;if(c==='}')depth--;if(depth)raw+=c;}const unit:Record<string,string>={'m/s^2':String.raw`m\,s^{-2}`,'m/s²':String.raw`m\,s^{-2}`,'m/s':String.raw`m\,s^{-1}`,'N/m':String.raw`N\,m^{-1}`,'rad/s':String.raw`rad\,s^{-1}`};value=command+'{'+(command==='\\mathrm'?(unit[raw]??raw):raw)+'}';}else value=command+'{'+arg()+'}';
      }else value=command+' ';
      if(['\\sin','\\cos','\\tan','\\arcsin','\\arccos','\\arctan','\\ln','\\log','\\exp','\\max','\\min'].includes(command)){
        space();if(s[at]==='^'){at++;value+='^{'+arg()+'}';}space();if(at<s.length&&!/^[+\-=/,;<>)}\]]/.test(s.slice(at)))value+=' '+atom();
      }
    }else{
      const match=/^(?:\d+(?:\.\d*)?|\.\d+|[a-zA-Z]+|[^\s])/.exec(s.slice(at));value=match?.[0]??'';at+=value.length;if(value==='*')value='\\cdot ';
    }
    space();while(s[at]==='_'||s[at]==='^'){const mark=s[at++];value+=mark+'{'+arg()+'}';space();}
    return value;
  }
  const trimGroup=(v:string)=>{
    for(const [prefix,suffix,open,close]of [['\\left(','\\right)', '(',')'],['\\left[','\\right]', '[',']'],['{','}','{','}']]){
      if(!v.startsWith(prefix)||!v.endsWith(suffix))continue;const plain=v.replace(/\\(?:left|right)/g,'');let depth=0,outer=true;
      for(let i=0;i<plain.length;i++){if(plain[i]===open)depth++;if(plain[i]===close)depth--;if(depth===0&&i<plain.length-1){outer=false;break;}}if(outer&&depth===0)return v.slice(prefix.length,-suffix.length);
    }
    return v;
  };
  function separator():string|undefined {
    const match=/^(?:[+\-=<>;,]|&(?:lt|gt|le|ge);|\\(?:leqslant|geqslant|leq?|geq?|lt|gt|neq?|approx|sim|equiv|implies|iff|notin|in|to|Rightarrow|Longrightarrow|pm|mp|quad|qquad)(?![A-Za-z]))/.exec(s.slice(at));return match?.[0];
  }
  function sequence(end=''):string {
    let out='',term='';
    while(at<s.length){space();if(end&&(s.startsWith(end,at)||[')',']'].includes(end)&&[')',']'].includes(s[at]))){lastClose=s.startsWith(end,at)?end:s[at];at+=lastClose.length;return out+term;}if(at>=s.length)break;
      if(s.startsWith('\\text{',at)){const text=atom();if(s[at]==='/')term+=text;else{out+=term+text;term='';}continue;}
      const split=separator();if(split){out+=term+split+(split.startsWith('\\')?' ':'');term='';at+=split.length;continue;}
      if(s[at]==='/'){
        at++;space();if(!term)throw Error('Missing fraction numerator: '+source);let sign='';if(s[at]==='+'||s[at]==='-')sign=s[at++];const denominator=sign+atom();if(!denominator)throw Error('Missing fraction denominator: '+source);term='\\frac{'+trimGroup(term)+'}{'+trimGroup(denominator)+'}';continue;
      }
      const start=at;const next=atom();if(at===start)throw Error('Unparsed Hooke formula: '+source);term+=next;
    }
    if(end)throw Error('Unclosed mathematical group: '+source);
    return out+term;
  }
  return sequence();
}

const units:Record<string,string>={
  'm/s^2':String.raw`\mathrm{m\,s^{-2}}`,'m/s²':String.raw`\mathrm{m\,s^{-2}}`,
  'm/s':String.raw`\mathrm{m\,s^{-1}}`,'N/m':String.raw`\mathrm{N\,m^{-1}}`,
  'rad/s':String.raw`\mathrm{rad\,s^{-1}}`,'m^2/s^2':String.raw`\mathrm{m^2\,s^{-2}}`,
};
export function hookeUnitLabel(value:string){return value.replace(/W\/kg|m²\/s²|m\^2\/s\^2|m\/s\^2|m\/s²|rad\/s|N\/m|m\/s/g,u=>({'W/kg':'W kg⁻¹','m²/s²':'m² s⁻²','m/s^2':'m s⁻²','m/s²':'m s⁻²','m/s':'m s⁻¹','N/m':'N m⁻¹','rad/s':'rad s⁻¹','m^2/s^2':'m² s⁻²'}[u]??u));}

export function hookeHtml(value:string):string {
  value=value.replace(/<p>(\([a-z]\))\s*<p>([\s\S]*?)<\/p><\/p>/g,'<p>$1 $2</p>');
  value=value.replace(/\bg\s*=\s*10\s*m(?:\s*s⁻²|\/s(?:\^?2|²))(?![a-zA-Z0-9])/g,String.raw`\(g=10\,\mathrm{m\,s^{-2}}\)`);
  const held:string[]=[];
  let html=value.replace(mathPattern,(full:string,inline:string|undefined,display:string|undefined,double:string|undefined,single:string|undefined)=>{
    const formatted=hookeTex(inline??display??double??single??'');const tex=(inline!==undefined||single!==undefined)&&formatted.includes('\\frac')&&!formatted.includes('\\displaystyle')?'\\displaystyle '+formatted:formatted;held.push(inline!==undefined?'\\('+tex+'\\)':display!==undefined?'\\['+tex+'\\]':double!==undefined?'$$'+tex+'$$':'$'+tex+'$');return 'HOOKEDISPLAYTOKEN'+(held.length-1)+'END';
  });
  html=html.split(/(<[^>]*>)/g).map(part=>part.startsWith('<')?part:part.replace(/(?<![\w/])(-?\d+)\s*\/\s*(\d+)(?![\w/])/g,(_m,n:string,d:string)=>'\\(\\frac{'+n+'}{'+d+'}\\)').replace(/\b(?:m\^2\/s\^2|m\/s\^2|m\/s²|rad\/s|N\/m|m\/s)\b/g,u=>'\\('+units[u]+'\\)')).join('');
  return html.replace(/HOOKEDISPLAYTOKEN(\d+)END/g,(_m,index:string)=>held[Number(index)]);
}

const cache=new WeakMap<object,unknown>();
export function hookePresentation<T>(value:T):T {
  function walk(current:unknown,key=''):unknown {
    if(['expected','mechanics','id','uid','family_uid','href','src','path','verification','storage','api'].includes(key))return current;
    if(typeof current==='string'){if(['label','unit','alt'].includes(key))return hookeUnitLabel(current);return ['prompt_html','answer_html','solution_html','hint_html','description_html','question','solution','prompt','hint','html','intro','definition','body','checks','examTip','before','ideas','method','caption','marking','feedback','message'].includes(key)?hookeHtml(current):current;}
    if(Array.isArray(current))return current.map(item=>walk(item,key));
    if(current&&typeof current==='object')return Object.fromEntries(Object.entries(current).map(([k,v])=>[k,walk(v,key==='options'?'html':k)]));
    return current;
  }
  if(value&&typeof value==='object'){const previous=cache.get(value);if(previous)return previous as T;const presented=walk(value)as T;cache.set(value,presented);return presented;}
  return walk(value)as T;
}

/** Public, already-rendered DTOs: adjust unit labels only, never HTML or keys. */
export function hookeInputLabels<T>(value:T):T {
  function walk(v:unknown,key=''):unknown {if(typeof v==='string')return ['unit','label'].includes(key)?hookeUnitLabel(v):v;if(Array.isArray(v))return v.map(x=>walk(x));if(v&&typeof v==='object')return Object.fromEntries(Object.entries(v).map(([k,x])=>[k,walk(x,k)]));return v;}
  return walk(value)as T;
}
