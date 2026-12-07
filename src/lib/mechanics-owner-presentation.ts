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


/** Feedback scoped to this new edition; legacy questions keep their recorded grammar. */
export function circularOwnerFeedback(q:{id:string;family_uid:string},field:{mechanics?:{kind:string;precision?:string}}){
 if(!/^cm9231-(?:mc|short|written)-\d{3}$/.test(q.id))return undefined;
 const family=q.family_uid,method=/rpm|period|inverse-radius|compare-orbits/.test(family)?'Convert revolutions to radians, distinguish period from frequency and use the actual orbit radius.':/bank/.test(family)?'Resolve vertically and inward with down-bank friction positive. Check both friction inequalities and each endpoint.':/counterweight|disc|cylinder|linked/.test(family)?'Draw each real force separately and use the required signed friction within its bound. Connected masses need separate equations.':/conical|bowl|surface/.test(family)?'Reconstruct the horizontal orbit radius and resolve the actual normal or string force vertically and inward.':/strings|ring/.test(family)?'Resolve the two tensions separately and reject any string configuration requiring a negative tension.':/slack|turning|limiting|rod|complete-circle/.test(family)?'Compare energy and the signed radial-force condition; identify the first reachable event and treat equality for the stated constraint.':/contact|hemisphere|exterior|joined|endpoint/.test(family)?'Use the correct surface normal and compare zero reaction with geometric endpoints and the energy condition.':/flight|height|projectile|landing/.test(family)?'Derive the release state, keep signed tangent components and check the next contact before using the projectile result.':/peg|impact|measured/.test(family)?'Separate the stages, rebuild the radius or initial state and check all force and energy conditions.':'Use energy for speed, then resolve the real forces with an explicitly stated inward direction.';
 const spec=field.mechanics;return method+(spec?.kind==='scalar'?(spec.precision==='1dp'?' Give the degree angle to one decimal place.':spec.precision==='exact'?' Keep the final answer exact.':' Give an exact value or a correctly rounded value to three significant figures.'):spec?.kind==='interval'?' Keep the complete interval and its open or closed endpoints.':'');
}
