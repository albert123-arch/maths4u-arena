"use client";
import {useId,useState} from 'react';
import katex from 'katex';
import {models as linearModels,compute as linearCompute} from '@/lib/linear-explorers.mjs';
import {models as momentumModels,compute as momentumCompute} from '@/lib/momentum-explorers.mjs';
import {hookeUnitLabel} from '@/lib/hooke-math-display';
import styles from './motion-explorer.module.css';
const linearFormulae=[
 [String.raw`v=u-bt^2`,String.raw`x=ut-\frac{bt^3}{3}`,String.raw`a=-2bt`],
 [String.raw`\frac{dv}{dt}=Ae^{-bt}`,String.raw`v=u+\frac{A}{b}(1-e^{-bt})`],
 [String.raw`v\frac{dv}{dx}=-kx`,String.raw`v^2=u^2-kx^2`],
 [String.raw`\frac{dv}{dt}=-c-bv`,String.raw`v=\left(u+\frac{c}{b}\right)e^{-bt}-\frac{c}{b}`],
 [String.raw`\frac{dv}{dt}=g\left(1-\frac{v^2}{V^2}\right)`,String.raw`\frac{v-V}{v+V}=q e^{-\frac{2gt}{V}}`],
 [String.raw`x_{\rm linear}=\frac{u}{b}(1-e^{-bt})`,String.raw`x_{\rm quadratic}=\frac{\ln(1+but)}{b}`,String.raw`v_{\rm power}^2=u^2+2pt,\quad p=\frac{P}{m}`],
 [String.raw`v^2=u^2+2Ax-Bx^2`,String.raw`a=A-Bx`],
 [String.raw`a=A-Bt\quad(t\le T)`,String.raw`v=v_T-g(t-T)\quad(t\ge T)`],
];
const linearDescriptions=['Observe a signed velocity with a quadratic time term and locate its first reversal.','An exponentially decaying forward acceleration gradually approaches zero.','A position-proportional restoring acceleration acts up to the first turning point.','Compare linear drag with drag plus constant opposing friction on the pre-stop branch.','Downward motion under gravity and quadratic drag approaches terminal speed from above or below.','Compare displacement under linear and quadratic drag, then evaluate constant power without resistance.','A linear position-dependent acceleration gives a quadratic squared-speed law.','A linearly decreasing upward acceleration acts until cutoff; thereafter only gravity acts.'];
const momentumFormulae=[
 [String.raw`m_Au_A+m_Bu_B=m_Av_A+m_Bv_B`,String.raw`v_B-v_A=e(u_A-u_B),\quad u_A>u_B`],
 [String.raw`k=\frac{m_B}{m_A}`,String.raw`\frac{v_A}{u}=\frac{1-ke}{1+k}`,String.raw`\frac{v_B}{u}=\frac{1+e}{1+k}`],
 [String.raw`v_n=-eu_n`,String.raw`v_t=u_t`],
 [String.raw`m_Au_{An}+m_Bu_{Bn}=m_Av_{An}+m_Bv_{Bn}`,String.raw`v_{Bn}-v_{An}=e(u_{An}-u_{Bn})`,String.raw`v_{At}=u_{At},\quad v_{Bt}=u_{Bt}`],
 [String.raw`\theta=\operatorname{atan2}(v_t,v_n)`,String.raw`\delta=|\theta_{\rm final}-\theta_{\rm initial}|`],
 [String.raw`t_{\rm wall}=\frac{D}{v_B}`,String.raw`d=D-v_At_{\rm wall}`,String.raw`\Delta t=\frac{d}{v_A-v_{B,\rm rebound}}`],
 [String.raw`\boldsymbol v=\boldsymbol u-(1+e)(\boldsymbol u\cdot\boldsymbol n)\boldsymbol n`,String.raw`|\boldsymbol n|=1,\quad\boldsymbol u\cdot\boldsymbol n>0`],
 [String.raw`v_y=ew`,String.raw`t_{\rm flight}=\frac{2v_y}{g}`,String.raw`R=u_xt_{\rm flight},\quad H=\frac{v_y^2}{2g}`],
];
const momentumDescriptions=['Sphere A approaches B from the left. Use signed velocities on one common axis.','A strikes a stationary sphere. Velocities are shown relative to the incident speed.','A sphere strikes a fixed smooth wall; the incident angle is measured from the surface.','Resolve both incident velocities normally and tangentially. The normal approach speed is positive.','Observe the quadrant of the outgoing velocity and its deflection from the incident direction.','Equal small spheres collide, then B rebounds from a wall. Radii are neglected.','Assume the two stated contacts occur in order. The second normal points towards the inclined wall.','A smooth floor changes the vertical component. Use the outgoing velocity for the subsequent flight.'];
function labelText(chapter:string,mode:number,value:string){
 const names:Record<string,string>={'Mass ratio k = mB/mA':'Mass ratio k','vA/u':'Relative velocity of A','vB/u':'Relative velocity of B','vA (m/s)':'Signed velocity of A (m s⁻¹)','vB (m/s)':'Signed velocity of B (m s⁻¹)','vAn (m/s)':'Normal velocity of A (m s⁻¹)','vBn (m/s)':'Normal velocity of B (m s⁻¹)','uA (m/s)':'Incident velocity of A (m s⁻¹)','uB (m/s)':'Incident velocity of B (m s⁻¹)','uAn (m/s)':'Incident normal velocity of A (m s⁻¹)','uAt (m/s)':'Incident tangent velocity of A (m s⁻¹)','uBt (m/s)':'Incident tangent velocity of B (m s⁻¹)','Initial horizontal component':'Initial horizontal velocity (m s⁻¹)','Initial downward component':'Initial downward velocity (m s⁻¹)'};
 if(chapter==='variable'){if(mode===0&&value==='Coefficient b')return 'Coefficient b (m s⁻³)';if(mode===1&&value==='Initial acceleration A')return 'Initial acceleration A (m s⁻²)';if((mode===1&&value==='Decay constant b')||(mode===3&&value==='Linear drag b'))return 'Decay rate b (s⁻¹)';if(mode===2&&value==='Coefficient k')return 'Coefficient k (s⁻²)';if(mode===3&&value==='Friction deceleration c')return 'Friction deceleration c (m s⁻²)';}
 return hookeUnitLabel(names[value]??value);
}
const fmt=(v:number|string)=>typeof v==='number'?Number(v.toPrecision(5)).toString():v;
export default function MotionExplorer({chapter,mode}:{chapter:'variable'|'momentum';mode:number}){
 const models=chapter==='variable'?linearModels:momentumModels,compute=chapter==='variable'?linearCompute:momentumCompute,formulae=chapter==='variable'?linearFormulae:momentumFormulae,descriptions=chapter==='variable'?linearDescriptions:momentumDescriptions;
 const definition=models[mode],initial=()=>definition.controls.map(c=>c.initial),[values,setValues]=useState(initial),[zoom,setZoom]=useState(false),id=useId();
 const result=compute(mode,values),prefix='motion-'+id.replace(/[^a-z0-9]/gi,'');
 const svg=result.figure.replace(/id="ar(\d)"/g,`id="${prefix}-ar$1"`).replace(/url\(#ar(\d)\)/g,`url(#${prefix}-ar$1)`).replace(/Signed velocity \/ u/g,'Relative signed velocity').replace(/m²\/s²/g,'m² s⁻²').replace(/m\/s²/g,'m s⁻²').replace(/m\/s/g,'m s⁻¹');
 return <section data-motion-explorer={chapter+'-'+mode} className={styles.lab} aria-label={definition.name}>
  <h3>{definition.name}</h3><p>{descriptions[mode]}</p>
  <div className={styles.formula}>{formulae[mode].map(tex=><div key={tex} dangerouslySetInnerHTML={{__html:katex.renderToString(tex,{displayMode:true,throwOnError:true,trust:false})}}/>)}</div>
  <div className={styles.controls}>{definition.controls.map((c,i)=><label key={c.label} htmlFor={id+i}>{labelText(chapter,mode,c.label)}<output htmlFor={id+i}>{fmt(values[i])}</output><input id={id+i} type="range" min={c.min} max={c.max} step={c.step} value={values[i]} onChange={e=>setValues(v=>v.map((x,j)=>j===i?Number(e.target.value):x))}/></label>)}</div>
  <div className={styles.diagramControls}><button type="button" onClick={()=>setZoom(!zoom)}>{zoom?'Fit diagram':'Enlarge diagram'}</button></div>
  <figure><div className={styles.diagramViewport} tabIndex={0} aria-label="Diagram; scroll horizontally when enlarged"><div style={{width:zoom?'200%':'100%'}} dangerouslySetInnerHTML={{__html:svg}}/></div><figcaption>{(result.legend??[]).map(x=>labelText(chapter,mode,x)).join('; ')}. {chapter==='variable'&&mode===4?'Retain the constant terminal-speed solution when separating variables.':chapter==='variable'&&mode===0?'Distance integrates absolute velocity; the sign of velocity determines direction.':chapter==='momentum'&&mode===1?'A reverses only when the mass ratio multiplied by restitution exceeds one; equality means rest.':chapter==='momentum'&&mode===2?'Zero restitution removes the normal rebound component; tangential motion remains.':result.note}</figcaption></figure>
  <dl className={styles.metrics} aria-live="polite">{result.results.map(([label,value])=><div key={label}><dt>{labelText(chapter,mode,label)}</dt><dd>{fmt(value)}</dd></div>)}</dl>
  <p>Numerical readouts use up to five significant figures. A rounded limiting value does not establish finite-time attainment.</p>
  <p>Where gravity acts, use <span dangerouslySetInnerHTML={{__html:katex.renderToString(String.raw`g=10\,\mathrm{m\,s^{-2}}`,{throwOnError:true,trust:false})}}/>.</p>
  <button type="button" onClick={()=>setValues(initial())}>Reset parameters</button>
 </section>;
}
