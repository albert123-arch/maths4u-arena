"use client";
import {useId,useState} from "react";
import Image from "next/image";
import styles from "./mechanics-figures.module.css";
const allowed=/^\/assets\/study\/9231-mechanics\/(?:projectiles|equilibrium)-v1\/(?:questions\/)?[a-z0-9]+(?:-[a-z0-9]+)*\.svg$/;
function Figure({html}:{html:string}){
 const [zoom,setZoom]=useState(100),id=useId();
 const src=/src="([^"]+)"/.exec(html)?.[1]??"",alt=/alt="([^"]*)"/.exec(html)?.[1]??"Mathematical diagram";
 const width=Number(/width="(\d+)"/.exec(html)?.[1]??700),height=Number(/height="(\d+)"/.exec(html)?.[1]??350),caption=/<figcaption>([\s\S]*?)<\/figcaption>/.exec(html)?.[1]??"";
 if(!allowed.test(src))return <div dangerouslySetInnerHTML={{__html:html}}/>;
 return <figure className={styles.figure}><div className={styles.controls}><label htmlFor={id}>Diagram size</label><input id={id} aria-label="Diagram size" type="range" min="100" max="300" step="25" value={zoom} onChange={e=>setZoom(Number(e.target.value))}/><button type="button" onClick={()=>setZoom(zoom===100?200:100)}>{zoom===100?"Enlarge diagram":"Fit diagram"}</button><output htmlFor={id}>{zoom}%</output></div><div className={styles.viewport} tabIndex={0} aria-label="Diagram; scroll horizontally when enlarged"><div className={styles.canvas} style={{width:zoom+"%"}}><Image src={src} alt={alt} width={width} height={height} unoptimized className={styles.image}/></div></div><figcaption dangerouslySetInnerHTML={{__html:caption}}/></figure>;
}
export function MechanicsFigures({html}:{html:string}){const segments=html.split(/(<img\b[^>]*>)/g);return <div className="math-content">{segments.map((part,i)=>part.startsWith("<img")?<Figure key={i} html={part}/>:<div key={i} dangerouslySetInnerHTML={{__html:part}}/>)}</div>;}
