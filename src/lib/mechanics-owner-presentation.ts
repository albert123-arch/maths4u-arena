// Server-side presentation only. Canonical question/task versions stay byte-for-byte unchanged.
import projectiles from '../../content/original/9231-mechanics/projectiles-presentation-v1.json';
import equilibrium from '../../content/original/9231-mechanics/equilibrium-presentation-v1.json';
type Replacement={original:string;html:string};
type PresentedQuestion={id:string;answer_html:string;solution_html:string;parts?:{marking_criteria:{description_html:string}[]}[]};
const replacements:Record<string,Replacement[]>={...projectiles,...equilibrium};
export function mechanicsOwnerQuestion(id:string){return /^(?:prj9231|eqb9231|cm9231)-(?:mc|short|written)-\d{3}$/.test(id);}
export function mechanicsOwnerPresentation<T extends PresentedQuestion>(q:T):T{
 const entries=replacements[q.id];if(!entries)return q;
 const replace=(html:string,inline=false)=>entries.reduce((value,r)=>value.replaceAll(inline?r.original.replace(/^<p>|<\/p>$/g,''):r.original,inline?r.html.replace(/^<p>|<\/p>$/g,''):r.html),html);
 return {...q,answer_html:replace(q.answer_html),solution_html:replace(q.solution_html),...(q.parts&&{parts:q.parts.map(p=>({...p,marking_criteria:p.marking_criteria.map(c=>({...c,description_html:replace(c.description_html,true)}))}))})};
}
