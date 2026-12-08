import {chromium, expect, type Locator} from '@playwright/test';
import assert from 'node:assert/strict';
import {mkdirSync, writeFileSync} from 'node:fs';
import {localOnly} from './mechanics-owner-browser-route';
const base='http://127.0.0.1:3160', out='.local/diagram-zoom-20261208';
mkdirSync(out,{recursive:true});
const lessons=['fm_projectiles_flight_events','fm_equilibrium_moments','fm_circular_conical','fm_hooke_circular','fm_variable_nonlinear','fm_momentum_oblique'];
const browser=await chromium.launch({channel:'chrome',headless:true});
const results:unknown[]=[], errors:string[]=[];
async function measure(diagram:Locator){return diagram.evaluate(e=>{
 const image=e.querySelector('img, svg')!, viewport=e.querySelector('[role="region"]')!;
 const a=image.getBoundingClientRect(), b=viewport.getBoundingClientRect();
 return {width:a.width,left:a.left,viewportWidth:b.width,viewportLeft:b.left,scroll:viewport.scrollWidth,client:viewport.clientWidth,overflow:document.documentElement.scrollWidth-innerWidth};
});}
async function check(diagram:Locator){
 const slider=diagram.getByRole('slider',{name:'Diagram size',exact:true});
 await diagram.scrollIntoViewIfNeeded();
 await expect(slider).toHaveValue('100');
 const original=await measure(diagram); assert(original.width>0);
 await diagram.getByRole('button',{name:'Reduce diagram',exact:true}).click();
 await expect(slider).toHaveValue('75');
 assert(Math.abs((await measure(diagram)).width/original.width-.75)<.01,'Reduce must shrink actual artwork');
 await slider.press('Home'); await expect(slider).toHaveValue('25');
 const small=await measure(diagram);
 assert(Math.abs(small.width/original.width-.25)<.01,'25% artwork');
 assert(Math.abs(small.left-small.viewportLeft-(small.viewportWidth-small.width)/2)<2,'Small artwork centered');
 assert(small.scroll<=small.client+1,'Shrinking does not leave horizontal scroll');
 await expect(diagram.getByRole('button',{name:'Reduce diagram',exact:true})).toBeDisabled();
 await slider.press('End'); await expect(slider).toHaveValue('300');
 const large=await measure(diagram);
 assert(Math.abs(large.width/original.width-3)<.01,'300% must enlarge actual artwork');
 assert(Math.abs(large.left-large.viewportLeft)<2,'Enlargement starts at left edge');
 assert(large.scroll>large.client*2.9,'Scroll confined to artwork');
 assert(large.overflow<=1,'No document horizontal overflow');
 await expect(diagram.getByRole('button',{name:'Enlarge diagram',exact:true})).toBeDisabled();
 await diagram.getByRole('button',{name:'Fit diagram',exact:true}).click();
 await expect(slider).toHaveValue('100');
 assert(Math.abs((await measure(diagram)).width-original.width)<2,'Fit restores original width');
 return {original,small,large};
}
try {
 for(const width of [375,1280]) for(const view of ['', '?view=revision']){
  const ctx=await browser.newContext({viewport:{width,height:900}}); await localOnly(ctx,base);
  const page=await ctx.newPage();page.on('pageerror',e=>errors.push(e.message));
  for(const lesson of lessons){
   assert.equal((await page.goto(`${base}/courses/maths4u-9231-mechanics/topics/${lesson}${view}`,{timeout:180000}))?.status(),200);
   const diagram=page.locator('[data-diagram-zoom]').filter({has:page.locator('img')}).first();
   await expect(diagram.getByRole('button',{name:'Reduce diagram',exact:true})).toBeEnabled({timeout:60000});
   await diagram.scrollIntoViewIfNeeded(); await expect.poll(()=>diagram.locator("img").evaluate((x: HTMLImageElement)=>x.complete && x.naturalWidth>0)).toBe(true);
   const sample=await check(diagram);
   if(!view&&['fm_hooke_circular','fm_variable_nonlinear','fm_momentum_oblique'].includes(lesson)){
    const lab=page.locator('[data-hooke-explorer], [data-motion-explorer]').first();
    await check(lab.locator('[data-diagram-zoom]'));
   }
   assert.equal(await page.locator('.katex-error').count(),0);
   if(lesson===lessons[0]&&view) await diagram.screenshot({path:`${out}/projectiles-${width}.png`});
   if(width===1280&&view){await page.emulateMedia({media:'print'});await expect(diagram.getByRole('slider')).toBeHidden();await page.pdf({path:`${out}/${lesson}.pdf`,format:'A4',printBackground:true,preferCSSPageSize:true});await page.emulateMedia({media:'screen'});}
   results.push({lesson,width,view:view?'revision':'lesson',...sample});
   writeFileSync(`${out}/results.json`,JSON.stringify({results,errors},null,2));
   console.log(JSON.stringify({lesson,width,view,passed:true}));
  }
  await ctx.close();
 }
 assert.deepEqual(errors,[]); console.log(JSON.stringify({views:results.length,errors,passed:true}));
}finally{await browser.close();}


