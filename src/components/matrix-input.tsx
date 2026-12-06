"use client";
import {useRef} from "react";
import {matrixCells,matrixText} from "@/lib/matrix-answer";
import {Input} from "./controls";
import styles from "./matrix-input.module.css";
export function MatrixInput({label,value,rows,columns,onChange,describedBy,invalid,disabled,readOnly,columnLabels}:{
 label:string;value:string;rows:number;columns:number;onChange:(value:string)=>void;describedBy:string;invalid?:boolean;disabled?:boolean;readOnly?:boolean;columnLabels?:string[];
}) {
 const inputs=useRef<(HTMLInputElement|null)[]>([]);
 let cells:string[][];
 try{cells=matrixCells(value,rows,columns,true);}catch{cells=Array.from({length:rows},()=>Array(columns).fill(""));}
 return <fieldset className={styles.matrix} aria-describedby={describedBy} disabled={disabled} data-matrix-answer>
  <legend>{label}</legend>
  <div className={styles.entries} style={{gridTemplateColumns:`repeat(${columns}, minmax(0, 1fr))`}}>
   {columnLabels?.map((title,j)=><span key={"column-"+j} className={styles.columnLabel}>{title}</span>)}
   {cells.flatMap((row,i)=>row.map((v,j)=><Input key={i+"-"+j} ref={el=>{inputs.current[i*columns+j]=el;}}
    aria-label={`${label}: row ${i+1}, column ${j+1}`} aria-describedby={describedBy} aria-invalid={invalid}
    data-matrix-row={i} data-matrix-column={j} type="text" value={v} maxLength={40} autoComplete="off" spellCheck={false} required readOnly={readOnly}
    onChange={e=>{const next=cells.map(row=>[...row]);next[i][j]=e.target.value;onChange(matrixText(next));}}
    onKeyDown={e=>{if(e.key!=="ArrowUp"&&e.key!=="ArrowDown")return;const next=(i+(e.key==="ArrowUp"?-1:1))*columns+j;if(next>=0&&next<rows*columns){e.preventDefault();inputs.current[next]?.focus();}}}
    onPaste={e=>{const raw=e.clipboardData.getData("text");if(!/[;\t\n&]|\\begin/.test(raw)&&!((rows===2||rows===3)&&columns===1&&raw.includes(",")))return;try{const pasted=matrixCells(raw,rows,columns);if(pasted.some(row=>row.some(v=>v.length>40)))return;e.preventDefault();onChange(matrixText(pasted));}catch{/* Keep a normal paste available for a single expression. */}}}
   />))}
  </div>
 </fieldset>;
}
