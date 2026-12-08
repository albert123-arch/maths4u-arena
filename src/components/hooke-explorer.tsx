"use client";
import {useId,useState} from 'react';
import katex from 'katex';
import {definitions,render,unitLabel,type Values} from '@/lib/hooke-explorers.mjs';
import styles from './hooke-explorer.module.css';

const formulae:Record<string,string[]>={
  models:[String.raw`x=L-l,\quad k=\frac{\lambda}{l}`,String.raw`T_{\rm string}=k\max(0,x),\quad E_{\rm spring}=\frac12kx^2`],
  load:[String.raw`e_0=\frac{(m+M)g}{k},\quad e_1=\frac{mg}{k}`,String.raw`a_{\rm up}=\frac{Mg}{m}`],
  opposed:[String.raw`T_1=k_1\max(0,y-l_1)`,String.raw`T_2=k_2\max(0,d-y-l_2),\quad T_1=mg+T_2`],
  midpoint:[String.raw`L=\sqrt{b^2+y^2},\quad T=k\max(0,L-l)`,String.raw`ma_{\rm down}=mg-\frac{2Ty}{L},\quad E_{\rm total}=k\max(0,L-l)^2`],
  energy:[String.raw`v^2=2gz-\frac{k}{m}\max(0,z-l)^2`,String.raw`x_{\rm speed\ max}=\frac{mg}{k},\quad v=0\ \text{at the first turn}`],
  rough:[String.raw`R=mg\cos\alpha,\quad D=mg\sin\alpha+\mu R`,String.raw`\frac12kd^2=\frac12k\max(0,d-s)^2+Ds+\frac12mv^2`],
  slack:[String.raw`L=|y|,\quad E=\frac12k\max(0,|y|-l)^2`,String.raw`\frac12mv^2=E_i+mg(y-y_i)-E`],
  pendulum:[String.raw`T\cos\theta=mg,\quad T\sin\theta=mr\omega^2`,String.raw`L=l+\frac{T}{k},\quad r=L\sin\theta`],
  disc:[String.raw`T=k\max(0,r-l),\quad F=mr\omega^2-T`,String.raw`|F|\leq\mu mg,\quad\omega\geq0`],
};
function Formulae({mode}:{mode:string}){return <div className={styles.formula}>{formulae[mode].flatMap(tex=>tex.split(String.raw`\quad`).map(part=>part.replace(/,\s*$/,''))).map(tex=><div key={tex} dangerouslySetInnerHTML={{__html:katex.renderToString(tex,{displayMode:true,throwOnError:true,trust:false,strict:'ignore'})}}/>)}</div>;}

export default function HookeExplorer({exploration}:{exploration:string}) {
  const definition=definitions.find(d=>d.id===exploration)!;
  const initial=()=>Object.fromEntries(definition.params.map(p=>[p[0],Array.isArray(p[2])?p[3]:p[5]])) as Values;
  const [values,setValues]=useState(initial),[zoom,setZoom]=useState(100),id=useId();
  const result=render(exploration,values);
  const prefix='hooke-'+id.replace(/[^a-zA-Z0-9]/g,'');
  const svg=result.svg.replace(/id="(ar|gr|wr)"/g,(_m,key:string)=>`id="${prefix}-${key}"`).replace(/url\(#(ar|gr|wr)\)/g,(_m,key:string)=>`url(#${prefix}-${key})`);
  return <section data-hooke-explorer={exploration} className={styles.lab} aria-label={definition.title}>
    <h3>{definition.title}</h3><p>{definition.goal}</p><Formulae mode={exploration}/>
    <div className={styles.controls}>{definition.params.map(p=><label key={p[0]} htmlFor={id+p[0]}>{p[1]}
      {Array.isArray(p[2])?<select id={id+p[0]} value={values[p[0]]} onChange={e=>setValues({...values,[p[0]]:e.target.value})}>{p[2].map(v=><option key={v}>{v}</option>)}</select>
      :<><output htmlFor={id+p[0]}>{values[p[0]]} {unitLabel(p[6]??'')}</output><input id={id+p[0]} type="range" min={p[2]} max={p[3]} step={p[4]} value={values[p[0]]} onChange={e=>setValues({...values,[p[0]]:Number(e.target.value)})}/></>}
    </label>)}</div>
    <div className={styles.diagramControls}><button type="button" onClick={()=>setZoom(zoom===100?200:100)}>{zoom===100?"Enlarge diagram":"Fit diagram"}</button><span>{zoom}%</span></div>
    <figure><div className={styles.diagramViewport} tabIndex={0} aria-label="Diagram; scroll horizontally when enlarged">
      {/* Only bundled numeric geometry supplies SVG; its text labels are escaped. */}
      <svg style={{width:zoom+"%"}} viewBox="0 0 640 310" role="img" aria-label={result.caption} dangerouslySetInnerHTML={{__html:svg}}/>
      </div><figcaption>{result.caption}</figcaption>
    </figure>
    <dl className={styles.metrics} aria-live="polite">{result.metrics.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <p>Use <span dangerouslySetInnerHTML={{__html:katex.renderToString(String.raw`g=10\,\mathrm{m\,s^{-2}}`,{throwOnError:true,trust:false})}}/>.</p>
    <p className={result.warn?styles.warning:undefined}>{result.note}</p>
    <button type="button" onClick={()=>setValues(initial())}>Reset parameters</button>
  </section>;
}
