// Local acceptance harness. Run from the Arena root against an isolated test database only.
import{localOnly}from"./mechanics-owner-browser-route";
/** Explicitly local native browser QA; no authenticated account or production URL. */
import assert from'node:assert/strict';import{readFileSync,writeFileSync,mkdirSync} from 'node:fs';import{chromium,expect}from'@playwright/test';
const chapter=process.argv[2]??'variable';const base='http://127.0.0.1:3160',out='.local/linear-momentum-20261208';mkdirSync(out+'/screens',{recursive:true});
const edition=JSON.parse(readFileSync(`content/original/9231-mechanics/${chapter}-learning-v2.json`,'utf8')),study=JSON.parse(readFileSync(`content/original/9231-mechanics/${chapter}-study-v2.json`,'utf8'));
const browser=await chromium.launch({channel:'chrome',headless:true});const errors:string[]=[],views:{accepted:number;[key:string]:unknown}[]=[];
try{
 for(const width of[1280,375])for(const theme of['light','dark']as const){
  const ctx=await browser.newContext({baseURL:base,viewport:{width,height:900},colorScheme:theme});await localOnly(ctx,base);const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));
  for(const lesson of edition.lessons){const raw=study[lesson.id],path='/courses/maths4u-9231-mechanics/topics/'+lesson.id;
   const response=await page.goto(base+path,{waitUntil:'domcontentloaded',timeout:180000});assert.equal(response?.status(),200,lesson.id);await page.locator('[data-study-check] input').first().waitFor({state:'attached',timeout:30000});await page.locator('[data-study-check]').first().scrollIntoViewIfNeeded();await expect(page.locator('[data-study-check]').first().getByRole('button',{name:'Hint',exact:true})).toBeEnabled({timeout:30000});
   const checks=[...raw.sections.flatMap((s:{blocks:{kind:string}[]})=>s.blocks),...raw.extraPractice??[]].filter((b:{kind:string;id:string})=>b.kind==='check'&&b.id.startsWith(chapter==='variable'?'lm9231-':'mo9231-')).slice(0,3);if(raw.extraPractice?.length)await page.getByText(/^Extra practice from this lesson/).click();let accepted=0;
   for(const c of checks){const form=page.locator(`[data-study-check="${c.id}"]`);await form.scrollIntoViewIfNeeded();await form.getByRole('button',{name:'Hint',exact:true}).click();await form.getByRole('button',{name:'Worked solution',exact:true}).click();await form.getByText('Compare every step with your own working. Then try a fresh practice question without help.',{exact:true}).waitFor({state:'visible',timeout:30000});
    for(const f of c.fields){if(f.type==='choice')await form.locator(`input[type="radio"][name$="-${f.key}"][value="${f.expected}"]`).check();else await form.locator(`input[id$="-${f.key}"]`).fill(Array.isArray(f.expected)?f.expected.join(';'):f.expected);}
    await form.getByRole('button',{name:'Check',exact:true}).click();await form.locator('[data-status="correct"]').waitFor({state:'visible',timeout:30000});accepted++;
   }
   for(let i=0;i<Math.min(raw.examples.length,4);i++){const e=page.locator('#worked-example-'+(i+1));for(let k=0;k<15;k++){const all=e.getByRole('button',{name:'Show all steps',exact:true});if(await all.count()){await all.click();break;}const next=e.getByRole('button',{name:/^Show (?:first|next) step$/});if(!await next.count())break;await next.click();}}
   await page.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'));await page.waitForFunction(()=>[...document.images].every(i=>i.complete));const state=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,katexErrors:document.querySelectorAll('.katex-error').length,failed:document.body.innerText.includes('could not be loaded'),badImages:[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src),duplicateIds:[...document.querySelectorAll('[id]')].map(e=>e.id).filter((id,i,all)=>all.indexOf(id)!==i),badOpenControls:[...document.querySelectorAll('[aria-controls][aria-expanded="true"]')].filter(e=>!document.getElementById(e.getAttribute('aria-controls')!)).map(e=>e.getAttribute('aria-controls'))}));
   assert(state.overflow<=1,JSON.stringify({lesson:lesson.id,...state}));assert.equal(state.katexErrors,0,lesson.id);assert(!state.failed,lesson.id);assert.deepEqual(state.badImages,[]);assert.deepEqual(state.duplicateIds,[]);assert.deepEqual(state.badOpenControls,[]);
   if(width===375&&theme==='dark'||width===1280&&theme==='light')await page.screenshot({path:`${out}/screens/${lesson.id}-${width}-${theme}.png`,fullPage:true});
   views.push({lesson:lesson.id,width,theme,accepted,...state});writeFileSync(`${out}/${chapter}-native-browser.json`,JSON.stringify({views,errors},null,2));console.log(JSON.stringify({lesson:lesson.id,width,theme,accepted}));
  }
  await ctx.close();
 }
 assert.deepEqual(errors,[]);
 const ctx=await browser.newContext({baseURL:base});await localOnly(ctx,base);const page=await ctx.newPage(),prints=[];
 for(const lesson of edition.lessons){const path=base+'/courses/maths4u-9231-mechanics/topics/'+lesson.id+'?view=revision';assert.equal((await page.goto(path,{timeout:180000}))?.status(),200);await page.locator('.katex-error').count().then(n=>assert.equal(n,0));await page.evaluate(()=>document.fonts.ready);await page.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'));await page.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));await page.pdf({path:`${out}/${lesson.id}-a4.pdf`,format:'A4',printBackground:true,preferCSSPageSize:true});prints.push(lesson.id);}
 await ctx.close();writeFileSync(`${out}/${chapter}-native-browser.json`,JSON.stringify({views,prints,errors},null,2));console.log(JSON.stringify({views:views.length,checks:views.reduce((n:number,v:{accepted:number})=>n+v.accepted,0),prints:prints.length,errors}));
}finally{await browser.close();}
