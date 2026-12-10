import {test,expect,request} from '@playwright/test';
import fs from 'node:fs/promises';
import pack from '../../content/original/9709-p1/trigonometry-v1.json';
import study from '../../content/original/9709-p1/trigonometry-study.json';

const base=process.env.ARENA_UX_BASE_URL ?? 'http://127.0.0.1:3109',out='.local/p1-trigonometry-20261108/screenshots';
test.beforeAll(async()=>{await fs.mkdir(out,{recursive:true});});
test('Trigonometry chapter and five lessons on desktop and mobile',async({page})=>{
  const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  expect((await page.goto(base+'/courses/'+pack.course.slug+'?chapter='+pack.chapter.id))?.status()).toBe(200);
  await expect(page.locator('a[href="/courses/'+pack.course.slug+'/topics/'+pack.lessons[0].id+'"]').first()).toBeVisible();
  for(const l of pack.lessons)for(const width of [1280,375]){
    await page.setViewportSize({width,height:900});await page.goto(base+'/courses/'+pack.course.slug+'/topics/'+l.id);
    await expect(page.getByRole('heading',{name:l.title,exact:true})).toBeVisible();
    await expect(page.getByRole('button',{name:'Check answer',exact:true})).toBeEnabled();
    await expect(page.locator('#examples li a')).toHaveCount(study[l.id as keyof typeof study].examples.length);
    await page.locator('#notes article[id^="worked-example-"]').first().getByRole('button',{name:'Show next step'}).click();
    await expect(page.locator('.katex-error')).toHaveCount(0);
    await expect(page.locator('#challenge [data-question-viewer] .square-question')).toHaveCount(1);
    for(const img of await page.locator('#notes img:visible, #examples img:visible').all()){
      await img.scrollIntoViewIfNeeded();
      await expect.poll(()=>img.evaluate((i:HTMLImageElement)=>i.complete&&i.naturalWidth>0)).toBe(true);
    }
    expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
    await page.screenshot({path:out+'/'+l.key+'-'+width+'.png',fullPage:true});
    if(l.key==='quadratics'&&width===375)await page.locator('#notes img').first().screenshot({path:out+'/cosine-levels-375.png'});
  }
  expect(errors).toEqual([]);
});

test('guest signs, fresh exact-ratio review and retained complete answers',async({page})=>{
  await page.goto(base+'/courses/'+pack.course.slug+'/topics/orig_trigonometry_ratios');
  const practice=page.locator('#practice');
  await practice.getByRole('textbox',{name:'Sine value',exact:true}).fill('1/2');
  await practice.getByRole('textbox',{name:'Cosine value',exact:true}).fill('-sqrt(2)/2');
  await practice.getByRole('textbox',{name:'Tangent value',exact:true}).fill('-sqrt(3)');
  await practice.getByRole('button',{name:'Check answer',exact:true}).click();await expect(practice.locator('.square-result')).toContainText('Look at the fields');
  await page.locator('#review').getByRole('button',{name:'Review with a fresh variant →',exact:true}).click();
  await expect(page).toHaveURL(/item=M4U-9709-P1-TR-CHECK-RATIOS-1-1/);
  await practice.getByRole('textbox',{name:'Sine value',exact:true}).fill('-sqrt(3)/2');
  await practice.getByRole('textbox',{name:'Cosine value',exact:true}).fill('sqrt(2)/2');
  await practice.getByRole('textbox',{name:'Tangent value',exact:true}).fill('1');
  await practice.getByRole('button',{name:'Check answer',exact:true}).click();await expect(practice.locator('.square-result')).toContainText('All final answers are correct');
  await page.reload();await expect(practice.getByRole('textbox',{name:'Sine value',exact:true})).toHaveValue('-sqrt(3)/2');
  await expect(page.locator('#review')).toContainText('No practice variants are due now.');
});

test('a complete transformed-angle set must retain both allowed endpoints',async({page})=>{
  await page.goto(base+'/courses/'+pack.course.slug+'/topics/orig_trigonometry_equations?item=M4U-9709-P1-TR-CHECK-EQUATIONS-2-0#practice');
  await page.getByRole('textbox',{name:'Transformed u-interval',exact:true}).fill('[-pi/3,5*pi/3]');
  const input=page.getByRole('textbox',{name:'All x-values (radians)',exact:true});await input.fill('{pi/3}');
  await page.getByRole('button',{name:'Check answer',exact:true}).click();await expect(page.locator('#practice .square-result')).toContainText('Look at the fields');
  await input.fill('{pi,0,pi/3}');await page.getByRole('button',{name:'Check answer',exact:true}).click();
  await expect(page.locator('#practice .square-result')).toContainText('All final answers are correct');
});

test('written parts, all three fresh variants, SVG and solutions on mobile',async({page})=>{
  await page.setViewportSize({width:375,height:900});
  const asset=pack.assets.find(a=>a.role==='SOLUTION'&&pack.questions.some(q=>q.id===a.question_uid&&q.variant_index===0))!;
  const q=pack.questions.find(q=>q.id===asset.question_uid)!,l=pack.lessons.find(l=>l.key===q.lesson)!;
  await page.goto(base+'/courses/'+pack.course.slug+'/topics/'+l.id+'?item='+q.id+'#practice');
  const practice=page.locator('#practice');
  await expect(practice.locator('.square-question ol.parts > li')).toHaveCount(q.parts.length);
  await expect(practice.locator('.square-question .square-marks')).toHaveCount(q.parts.length);
  expect([403,404]).toContain((await page.request.get(base+'/api/files/'+asset.file_id)).status());
  await expect(practice.getByRole('button',{name:'Worked solution',exact:true})).toBeDisabled();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(376);
  await page.screenshot({path:out+'/written-question-375.png',fullPage:true});
  await practice.getByRole('button',{name:'I’ve finished on paper',exact:true}).click();
  await practice.getByRole('button',{name:'Worked solution',exact:true}).click();
  await expect(practice.locator('.question-support .katex').first()).toBeVisible();
  const solutionFigure=practice.locator('.question-support img').first();await expect(solutionFigure).toBeVisible();
  await expect.poll(()=>solutionFigure.evaluate((i:HTMLImageElement)=>i.complete&&i.naturalWidth>0)).toBe(true);
  expect(await solutionFigure.getAttribute('src')).toContain('support=');
  await page.screenshot({path:out+'/written-solution-375.png',fullPage:true});
  await expect(page.locator('.katex-error')).toHaveCount(0);
  for(let v=1;v<=3;v++){
    await practice.getByRole('button',{name:'Try a fresh version of this question →',exact:true}).click();
    await expect(page).toHaveURL(new RegExp('item='+pack.questions.find(r=>r.family_uid===q.family_uid&&r.variant_index===v)!.id));
  }
  const statement=pack.assets.find(a=>a.role==='STATEMENT')!,sq=pack.questions.find(q=>q.id===statement.question_uid)!,sl=pack.lessons.find(l=>l.key===sq.lesson)!;
  await page.goto(base+'/courses/'+pack.course.slug+'/topics/'+sl.id+'?item='+sq.id+'#practice');
  const image=practice.locator('.square-question img').first();await expect(image).toBeVisible();
  await expect.poll(()=>image.evaluate((i:HTMLImageElement)=>i.complete&&i.naturalWidth>0)).toBe(true);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(376);

});

test('teacher has immediate answers, solution, marking guidance and full mixed MCQ preview',async({browser})=>{
  const accountsFile=process.env.ARENA_UX_ACCOUNTS_FILE;
  expect(new URL(base).hostname).toBe('127.0.0.1');
  const account=accountsFile
    ? JSON.parse(await fs.readFile(accountsFile,'utf8')).teacher
    : {username:'qa_c1_teacher',password:JSON.parse(await fs.readFile('.local/c1-20261106/fixture.json','utf8')).password};
  const api=await request.newContext({baseURL:base,extraHTTPHeaders:{Origin:base}});
  expect((await api.post('/api/auth/login',{data:account})).status()).toBe(200);
  const ctx=await browser.newContext({baseURL:base,storageState:await api.storageState()}),page=await ctx.newPage();
  await page.goto('/courses/'+pack.course.slug+'/topics/orig_trigonometry_ratios');
  const preview=page.locator('#practice').getByRole('region',{name:'Read-only teacher question preview'});
  await expect(preview).toBeVisible();
  await preview.getByRole('tab',{name:'Worked solution',exact:true}).click();
  await expect(preview.getByRole('tabpanel',{name:'Worked solution',exact:true}).locator('.katex')).not.toHaveCount(0);
  await preview.getByRole('tab',{name:'Marking guidance',exact:true}).click();
  await expect(preview.getByRole('region',{name:'Marking guidance table'})).toBeVisible();
  await page.goto('/courses/'+pack.course.slug+'/topics/orig_trigonometry_ratios?item=M4U-9709-P1-TR-CHECK-RATIOS-4-0#practice');
  await expect(page.locator('#practice .teacher-task-preview .full-question-options > li')).toHaveCount(3);
  const written=pack.questions.find(q=>q.collection==='exam'&&q.variant_index===0)!,lesson=pack.lessons.find(l=>l.key===written.lesson)!;
  await page.goto('/courses/'+pack.course.slug+'/topics/'+lesson.id+'?item='+written.id+'#practice');
  await preview.getByRole('tab',{name:'Worked solution',exact:true}).click();
  const image=preview.getByRole('tabpanel',{name:'Worked solution',exact:true}).locator('img').first();await expect(image).toBeVisible();
  await expect.poll(()=>image.evaluate((i:HTMLImageElement)=>i.complete&&i.naturalWidth>0)).toBe(true);
  await page.getByRole('link',{name:'Question bank and saved work',exact:true}).click();
  await expect(page).toHaveURL(/view=legacy/);await expect(page.locator('.square-lesson')).toHaveCount(0);
  await ctx.close();await api.dispose();
});
