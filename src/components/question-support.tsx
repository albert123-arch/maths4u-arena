"use client";
/* eslint-disable react-hooks/set-state-in-effect -- Restore the existing browser's help and self-assessment draft. */
import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Button, Input, Select } from "./controls";
import { useView } from "./view-state";
import { ErrorNotice, MaterialAsset, MathContent, useLocale } from "./ui";
import { markingCodes, selfMarkTotal, type MarkingRow, type SupportAccess, type SupportContent, type SupportKind } from "@/lib/question-support-model";
import { firstStoredValue } from "@/lib/square-device-progress";

const meanings: Record<string, [string, string]> = { B: ["Независимый балл", "Independent mark"], M: ["Балл за метод", "Method mark"], A: ["Точность после верного метода", "Accuracy after M"], FT: ["Продолжение с предыдущим результатом", "Follow through"] };
function InfoTip({ label, children, text }: { label: string; children: ReactNode; text: string }) {
  const id=useId(),root=useRef<HTMLSpanElement>(null),button=useRef<HTMLButtonElement>(null),bubble=useRef<HTMLSpanElement>(null);
  const [open,setOpen]=useState(false),[pinned,setPinned]=useState(false),[position,setPosition]=useState({left:16,top:0});
  useLayoutEffect(()=>{if(!open||!button.current||!bubble.current)return;const b=button.current.getBoundingClientRect(),tip=bubble.current.getBoundingClientRect();setPosition({left:Math.max(16,Math.min(innerWidth-tip.width-16,b.left)),top:b.bottom+8+tip.height<innerHeight?b.bottom+8:Math.max(8,b.top-tip.height-8)});},[open]);
  useEffect(()=>{if(!open)return;const close=(e:PointerEvent)=>{if(!root.current?.contains(e.target as Node)){setOpen(false);setPinned(false);}};document.addEventListener('pointerdown',close);return()=>document.removeEventListener('pointerdown',close);},[open]);
  return <span className="support-tip" ref={root} onPointerEnter={e=>{if(e.pointerType!=='touch')setOpen(true);}} onPointerLeave={()=>{if(!pinned&&document.activeElement!==button.current)setOpen(false);}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null)){setOpen(false);setPinned(false);}}} onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();setOpen(false);setPinned(false);button.current?.focus({preventScroll:true});}}}>
    <Button ref={button} variant="text" type="button" aria-label={label} aria-describedby={open?id:undefined} aria-expanded={open} onFocus={()=>setOpen(true)} onClick={()=>{setPinned(!pinned);setOpen(!pinned);}}>{children}</Button>
    {open&&<span className="support-tip-text" ref={bubble} role="tooltip" id={id} style={position}>{text}</span>}
  </span>;
}
function Guidance({ data, manual, values, change }: { data: SupportContent; manual: boolean; values: Record<string,number>; change:(values:Record<string,number>,points:number)=>void }) {
  const {t}=useLocale(),rows=data.rows??[],hasGuidance=rows.some(r=>r.guidance),total=data.total??0;
  const explain=(code:string)=>markingCodes([{code} as MarkingRow]).map(c=>c+' — '+t(...meanings[c])).join(' · ');
  const tips=markingCodes(rows).map(c=>c+' — '+t(...meanings[c])).join(' · ')+(manual?' '+t('Ваши баллы — самооценка. Они хранятся отдельно и не являются автоматической проверкой или оценкой учителя.','Your marks are self-assessed, stored separately from automatic checks and teacher grades.'): '');
  const points=rows.length?selfMarkTotal(rows,values):values.total??0;
  return <><div className="marking-heading"><h4>{t('Критерии оценивания','Marking guidance')}</h4><InfoTip label={t('О кодах оценивания','About marking codes')} text={tips||t('Критерии для сравнения с вашей работой.','Compare the guidance with your working.')}><span aria-hidden="true">ⓘ</span></InfoTip></div>
    {rows.length?<table className="marking-table"><thead><tr><th scope="col">{t('Часть','Part')}</th><th scope="col">{t('Ответ / решение','Answer / working')}</th><th scope="col">{t('Балл','Mark')}</th>{hasGuidance&&<th scope="col">{t('Пояснение','Guidance')}</th>}{manual&&<th scope="col">{t('Ваши баллы','Your marks')}</th>}</tr></thead><tbody>{rows.map((r,i)=><tr key={r.id}><th scope="row" className="marking-part">{r.part?'('+r.part+')':'—'}</th><td className="marking-working"><MathContent html={r.html}/></td><td className="marking-code"><InfoTip label={r.code} text={explain(r.code)||r.code}>{r.code}</InfoTip><span className="sr-only">{r.marks} {t('баллов','marks')}</span></td>{hasGuidance&&<td className="marking-extra"><MathContent html={r.guidance??''}/></td>}{manual&&<td className="marking-self"><label><span className="marking-mobile-label">{t('Ваши баллы','Your marks')}</span>{r.marks===1?<Input type="checkbox" aria-label={t('Ваши баллы','Your marks')+' · '+r.part+' · '+r.code+' · '+i} checked={values[r.id]===1} onChange={e=>{const next={...values,[r.id]:e.target.checked?1:0};change(next,selfMarkTotal(rows,next));}}/>:<Select aria-label={t('Ваши баллы','Your marks')+' · '+r.part+' · '+r.code+' · '+i} value={values[r.id]??0} onChange={e=>{const next={...values,[r.id]:Number(e.target.value)};change(next,selfMarkTotal(rows,next));}}>{Array.from({length:r.marks+1},(_,n)=><option key={n}>{n}</option>)}</Select>}</label></td>}</tr>)}</tbody><tfoot><tr><th scope="row" colSpan={2}>{t('Итого','Total')}</th><td>{total}</td>{hasGuidance&&<td/>}{manual&&<td className="marking-score">{points} / {total}</td>}</tr></tfoot></table>:<>{!data.html&&!data.assets?.length&&<p>{t('Критерии для этой задачи не предоставлены.','No marking guidance was supplied for this question.')}</p>}<MathContent html={data.html??''}/>{data.assets?.map(a=><MaterialAsset key={a.id} asset={a}/>)}{manual&&<label>{t('Ваши баллы','Your marks')}<Select aria-label={t('Ваши баллы','Your marks')} value={points} onChange={e=>change({total:Number(e.target.value)},Number(e.target.value))}>{Array.from({length:total+1},(_,n)=><option key={n}>{n}</option>)}</Select><span className="marking-score">{points} / {total}</span></label>}</>}
  </>;
}
type Draft={access?:SupportAccess;marks:Record<string,number>;points?:number;helpUsed?:boolean};
export function QuestionSupport({ storageKey, compatibleStorageKeys=[], manual, maximum, enabled=true, attempted=false, request, onHelp, onPaperFinished, onPaperAttempt, onSelfMark, assess }: { storageKey:string|null;compatibleStorageKeys?:string[];manual:boolean;maximum:number;enabled?:boolean;attempted?:boolean;request:(kind:SupportKind,access?:SupportAccess)=>Promise<SupportContent>;onHelp?:()=>void;onPaperFinished?:()=>void;onPaperAttempt?:()=>void;onSelfMark?:(points:number)=>void;assess?:(points:number)=>Promise<unknown> }) {
  const lens=useView();
  const {t}=useLocale(),id=useId(),[draft,setDraft]=useState<Draft>({marks:{}}),[ready,setReady]=useState(false),[panels,setPanels]=useState<Partial<Record<SupportKind,SupportContent>>>({}),[open,setOpen]=useState<Partial<Record<SupportKind,boolean>>>({}),[busy,setBusy]=useState(false),[error,setError]=useState<unknown>(null),[saved,setSaved]=useState(false),queue=useRef(Promise.resolve());
  const pendingFocus=useRef<HTMLElement|null>(null);
  useLayoutEffect(()=>{if(!busy&&pendingFocus.current){const button=pendingFocus.current;pendingFocus.current=null;if(button.isConnected&&(document.activeElement===document.body||document.activeElement===button))button.focus({preventScroll:true});}});
  useEffect(()=>{setOpen({});setPanels({});setDraft({marks:{}});try{const d=lens||storageKey===null?null:JSON.parse(firstStoredValue(localStorage,[storageKey,...compatibleStorageKeys])??'null');if(d&&typeof d.marks==='object'){setDraft(d);if(d.access==='paper')onPaperFinished?.();}}catch(e){setError(e);}setReady(true);},[storageKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const access=draft.access??(attempted?'attempt':undefined);
  function store(next:Draft){setDraft(next);if(lens||storageKey===null)return;try{localStorage.setItem(storageKey,JSON.stringify(next));}catch(e){setError(e);}}
  const labels={hint:t('Подсказка','Hint'),solution:t('Разобранное решение','Worked solution'),guidance:t('Критерии оценивания','Marking guidance')};
  async function reveal(kind:SupportKind){if(open[kind]){setOpen(o=>({...o,[kind]:false}));return;}pendingFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;setError(null);setBusy(true);if(kind!=='guidance'||access!=='paper'){onHelp?.();store({...draft,helpUsed:true});}try{const data=await request(kind,access);setPanels(p=>({...p,[kind]:data}));setOpen(o=>({...o,[kind]:true}));}catch(e){setError(e);}finally{setBusy(false);}}
  function score(marks:Record<string,number>,points:number){store({...draft,marks,points});onSelfMark?.(points);setSaved(!assess&&storageKey!==null);if(assess){queue.current=queue.current.catch(()=>{}).then(async()=>{try{await assess(points);setSaved(true);}catch(e){setError(e);}});}}
  return <section className="question-support"><div className="support-actions">{(['hint','solution','guidance'] as const).map(kind=><Button key={kind} type="button" disabled={!enabled||!ready||busy||(kind!=='hint'&&!access)} aria-expanded={!!open[kind]} aria-controls={id+'-'+kind} onClick={()=>void reveal(kind)}>{labels[kind]}</Button>)}</div>
    {draft.access!=='paper'&&(draft.access!=='stuck'||manual)&&<div className="support-unlock">{draft.access!=='stuck'&&<Button type="button" variant="text" disabled={!enabled||!ready||busy} onClick={()=>store({...draft,access:'stuck'})}>{t('Я не знаю, как решить','I’m stuck')}</Button>}{manual&&<Button type="button" disabled={!enabled||!ready||busy} onClick={()=>{store({...draft,access:'paper'});onPaperFinished?.();onPaperAttempt?.();}}>{t('Я закончил на бумаге','I’ve finished on paper')}</Button>}</div>}
    <ErrorNotice error={error}/>
    {(['hint','solution','guidance'] as const).map(kind=>{
      const content = open[kind] ? panels[kind] : undefined;
      return <section id={id+'-'+kind} className={'support-panel support-'+kind} aria-label={labels[kind]} key={kind} hidden={!content}>
        {content && (kind==='guidance'
          ? <Guidance data={content} manual={manual} values={draft.marks} change={score}/>
          : <><h4>{labels[kind]}</h4>
              {!content.html&&!content.assets?.length&&<p>{kind==='hint'?t('Подсказка для этой задачи не предоставлена.','No hint was supplied for this question.'):t('Решение для этой задачи не предоставлено.','No worked solution was supplied for this question.')}</p>}
              <MathContent html={content.html??''}/>{content.assets?.map(a=><MaterialAsset key={a.id} asset={a}/>)}
            </>)}
      </section>;
    })}
    {draft.points!==undefined&&<p className="support-saved" role="status">{t('Самооценка','Self-assessed')}: {draft.points} / {maximum}{saved?' · '+t('Сохранено','Saved'):''}</p>}
  </section>;
}
