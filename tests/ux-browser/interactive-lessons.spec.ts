import {test,expect} from "@playwright/test";
import {books,lessonCount,libraryChapters} from "../../src/lib/interactive-lessons";
import {advancedLessons,sharedPure2} from "../../src/lib/public-advanced-lessons";
import {fits,localOnly} from "./public-lesson-checks";

for(const entry of sharedPure2)for(const width of [375,1280]){
  test("9709 P2 "+entry.section+" shared navigation and progress at "+width,async({browser,baseURL})=>{
    const ctx=await browser.newContext({baseURL,viewport:{width,height:840},hasTouch:width===375});
    await localOnly(ctx,baseURL);
    const page=await ctx.newPage(),errors:string[]=[];
    page.on("pageerror",e=>errors.push(e.message));
    const source=advancedLessons.find(l=>l.id===entry.id)!;
    const chapter=entry.section.split(".")[0],hash="#9709.p2/"+chapter;
    const theme=page.getByLabel("Colour theme"),back=page.getByRole("link",{name:/Interactive Lessons/});
    try{
      await page.goto("/lessons"+hash);
      const search=page.getByRole("searchbox",{name:"Search all lessons"});
      await search.fill(entry.name);
      const item=page.getByRole("link",{name:entry.section+" "+entry.name,exact:true});
      await expect(item).toHaveAttribute("href",entry.path+"#contents");
      await expect(page.locator('a[href="'+source.path+'#contents"]')).toHaveCount(0);
      if(width===375)await item.tap();else await item.click();
      await expect(back).toHaveAttribute("href","/lessons"+hash);
      await expect(page.locator("main")).toContainText("Pure Mathematics 2");
      await expect(page.getByRole("link",{name:entry.section+" "+entry.name,exact:true})).toHaveAttribute("aria-current","page");
      await theme.selectOption("Lake");
      await page.getByRole("button",{name:"Start lesson →",exact:true}).click();
      await expect(page.locator("article")).toContainText("9709 P2 · 2."+chapter);
      await page.getByRole("button",{name:"Start lesson →",exact:true}).click();
      await page.getByRole("button",{name:"Bookmark question",exact:true}).click();
      await page.keyboard.press("ArrowRight");
      await expect(page).toHaveURL(url=>url.hash.startsWith("#show/60/")&&url.hash!=="#show/60/1");
      const resume=new URL(page.url()).hash.split("/").at(-1);
      await page.reload();
      await expect(theme).toHaveValue("Lake");
      await fits(page);
      const p3=await ctx.newPage();
      await p3.goto(source.path+"#contents");
      await expect(p3.getByRole("link",{name:/Interactive Lessons/})).toHaveAttribute("href","/lessons#9709.p3/"+chapter);
      await expect(p3.getByLabel("Colour theme")).toHaveValue("Jade");
      await expect(p3.getByRole("button",{name:/Saved \(1\)/})).toBeVisible();
      await expect(p3.getByRole("button",{name:"Resume 60 min · Question "+resume,exact:false})).toBeVisible();
      await p3.getByLabel("Colour theme").selectOption("Night");
      await page.goto(entry.path+"#contents");
      await expect(theme).toHaveValue("Lake");
      await expect(page.getByRole("link",{name:"Practice",exact:true})).toHaveAttribute("href","/courses/maths4u-9709-p3/topics/"+source.topic+"#practice");
      await back.click();
      await expect(page).toHaveURL(url=>url.hash===hash);
      await expect(page.getByRole("heading",{name:"Pure Mathematics 2",exact:true})).toBeVisible();
      await fits(page);
      expect(errors).toEqual([]);
    }finally{await ctx.close();}
  });
}

for(const width of [375,1280]){
  test.describe("Public lessons directory at "+width,()=>{
    test.use({viewport:{width,height:850},hasTouch:width===375});

    test("rapid Start lesson presses reach question one even before the cover paints",async({page,context,baseURL})=>{
      await localOnly(context,baseURL);
      const lesson="/lessons/0862/stage-7/identifying-the-symmetry-of-2d-shapes";
      const launch=page.getByRole("button",{name:"Start lesson →",exact:true});
      const close=page.getByRole("button",{name:"Close lesson",exact:true});
      await page.goto(lesson+"#contents");
      // Confirm the book is interactive, then exercise the ordinary single press.
      await page.getByRole("button",{name:/Browse chapters/}).click();
      await page.getByRole("button",{name:/Back to top/}).click();
      if(width===375)await launch.tap();else await launch.click();
      await expect(page).toHaveURL(lesson+"#show/60");
      await expect(page.getByRole("heading",{name:"Lesson objective"})).toBeVisible();
      await close.click();
      await expect(page).toHaveURL(lesson+"#contents");
      // Deliver both activations to the same button, without a paint between them.
      await launch.evaluate(button=>{
        if(!(button instanceof HTMLButtonElement))throw Error("Expected the book's start button");
        button.click();
        button.click();
      });
      await expect(page).toHaveURL(lesson+"#show/60/1",{timeout:5000});
      await expect(page.getByRole("button",{name:"Next →",exact:true})).toBeVisible();
      await fits(page);
      await close.click();
      await expect(page.getByRole("button",{name:/Resume 60 min · Question 1 /})).toBeVisible();
    });

    test("Year 7 can find symmetry, start or practise without passing the chapter list",async({page,context,baseURL})=>{
      await localOnly(context,baseURL);
      const errors:string[]=[];
      page.on("pageerror",error=>errors.push(error.message));
      await page.setViewportSize({width,height:812});
      const title="Identifying the symmetry of 2D shapes";
      const symmetry="/lessons/0862/stage-7/identifying-the-symmetry-of-2d-shapes";
      const practice="/courses/maths4u-0862-stage-7/topics/lower-0862-s7-polygons-symmetry#practice";
      await page.goto("/lessons/0862/stage-7#contents");
      const launch=page.getByRole("button",{name:"Start lesson →",exact:true});
      const direct=page.getByRole("link",{name:"Practice",exact:true});
      await expect(launch).toBeInViewport();
      await expect(direct).toBeInViewport();
      await page.getByRole("button",{name:/Browse chapters/}).click();
      await expect(page.getByRole("heading",{name:"Chapters",exact:true})).toBeInViewport();
      await page.getByRole("button",{name:/Back to top/}).click();
      await expect(launch).toBeInViewport();
      const finder=page.getByRole("searchbox",{name:"Search lessons and questions"});
      await finder.fill("Year 7 symmetry");
      await expect(page.getByRole("link",{name:"Practice · 8.1 "+title})).toHaveAttribute("href",practice);
      await page.getByRole("link",{name:"8.1 "+title,exact:true}).click();
      await expect(page).toHaveURL(symmetry+"#contents");
      await expect(launch).toBeInViewport();
      await expect(direct).toBeInViewport();
      await expect(direct).toHaveAttribute("href",practice);
      await launch.click();
      await launch.click();
      await expect(page).toHaveURL(symmetry+"#show/60/1");
      await page.getByRole("button",{name:"Close lesson"}).click();
      await page.getByRole("link",{name:"Interactive Lessons"}).click();
      const resume=page.getByRole("link",{name:/Resume · Question 1/});
      await expect(resume).toHaveAttribute("href",symmetry+"#show/60/1");
      await resume.click();
      await expect(page).toHaveURL(symmetry+"#show/60/1");
      await page.goto("/lessons#0862.s7/8");
      await page.getByRole("searchbox",{name:"Search all lessons"}).fill("Year 7 8.1");
      await expect(page.getByRole("status")).toHaveText("1 lesson found");
      await fits(page);
      await page.getByRole("link",{name:"Practice · 8.1 "+title}).click();
      await expect(page).toHaveURL(practice);
      await expect(page.locator('a[href="#practice"][aria-current="location"]').first()).toBeVisible();
      await expect(page.getByText("Question 1 of 24",{exact:true}).first()).toBeInViewport();
      await expect(page.getByRole("button",{name:"Check answer",exact:true}).first()).toBeInViewport();
      await fits(page);
      expect(errors).toEqual([]);
    });

    test("lesson exits keep the current question and separate Home from the book",async({page,context,baseURL})=>{
      await localOnly(context,baseURL);
      const url="/lessons/9231/fp1/vector-fundamentals";
      await page.goto(url+"#show/60/16");
      const home=page.getByRole("link",{name:"Home",exact:true});
      const close=page.getByRole("button",{name:"Close lesson",exact:true});
      const answer=page.getByRole("textbox",{name:"Your answer",exact:true});
      await expect(home).toHaveAttribute("href","/");
      await expect(close).toBeInViewport();
      await expect(home).toBeInViewport();
      await fits(page);
      await answer.fill("3");
      await page.getByRole("button",{name:"Bookmark question",exact:true}).click();
      await page.getByLabel("Colour theme").selectOption("Night");
      if(width===1280)await page.getByRole("button",{name:"Full screen",exact:true}).click();
      await close.click();
      await expect(page).toHaveURL(url+"#contents");
      await expect.poll(()=>page.evaluate(()=>!!document.fullscreenElement)).toBe(false);
      await expect(home).toBeInViewport();
      await expect(page.getByRole("link",{name:"Interactive Lessons",exact:true})).toHaveAttribute("href","/lessons#9231.fp1/6");
      await fits(page);
      page.once("dialog",dialog=>dialog.dismiss());
      await page.getByRole("link",{name:"Practice",exact:true}).click();
      await expect(page).toHaveURL(url+"#contents");
      await page.getByRole("button",{name:/Resume 60 min · Question 16/}).click();
      await expect(answer).toHaveValue("3");
      await expect(page.getByLabel("Colour theme")).toHaveValue("Night");
      page.once("dialog",dialog=>dialog.dismiss());
      await home.click();
      await expect(answer).toHaveValue("3");
      page.once("dialog",dialog=>dialog.accept());
      await home.click();
      await expect(page).toHaveURL("/");
      await expect(page.locator(".discovery-hero")).toBeVisible();
      await page.goto(url+"#contents");
      await expect(page.getByRole("button",{name:"Saved (1)"})).toBeVisible();
      await page.getByRole("button",{name:/Resume 60 min · Question 16/}).click();
      await page.getByRole("button",{name:"Chapter and lesson menu"}).click();
      await page.getByRole("dialog").getByRole("link",{name:"Interactive Lessons"}).click();
      await expect(page).toHaveURL("/lessons#9231.fp1/6");
      await expect(page.getByRole("heading",{name:"Interactive Lessons",level:1})).toBeVisible();
    });

    test("open from Home, change stage and chapter, present, then return to the same book",async({page})=>{
      const errors:string[]=[];
      page.on("pageerror",error=>errors.push(error.message));
      await page.goto("/");
      const hero=page.locator(".discovery-hero");
      const entry=hero.getByRole("link",{name:"Interactive Lessons",exact:true});
      await expect(entry).toBeInViewport();
      await expect(hero.locator('a[href="/practice"] + a')).toHaveAttribute("href","/lessons");
      if(width===375)await entry.tap();else await entry.click();
      await expect(page.getByRole("heading",{name:"Interactive Lessons",level:1})).toBeVisible();
      await expect(page.locator("main")).toContainText(lessonCount+" lessons");
      await expect(page.locator('[href*="/presentations"]')).toHaveCount(0);
      if(width===375)await page.getByLabel("Course",{exact:true}).selectOption("0862.s9");
      else await page.getByRole("button",{name:/0862 Stage 9/}).click();
      const chapter=page.getByLabel("Chapter",{exact:true});
      await expect(chapter.locator("option")).toHaveCount(30);
      await chapter.selectOption("28");
      await page.getByRole("button",{name:"Next chapter"}).click();
      await expect(page.getByRole("button",{name:"Next chapter"})).toBeDisabled();
      await page.getByLabel("Colour theme").selectOption("Lake");
      await page.reload();
      await expect(chapter).toHaveValue("29");
      await expect(page.getByLabel("Colour theme")).toHaveValue("Lake");
      const review=page.getByRole("link",{name:"30.R Section 3 review",exact:true});
      await expect(review).toBeVisible();
      expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
      await review.click();
      await expect(page.getByRole("heading",{level:1,name:"Lessons"})).toBeVisible();
      await expect(page.getByLabel("Colour theme")).toHaveValue("Lake");
      await page.getByRole("link",{name:/Interactive Lessons/}).click();
      await expect(chapter).toHaveValue("29");
      await page.getByRole("link",{name:"Start Section 3 review · 60 min"}).click();
      await expect(page).toHaveURL(/section-3-review#show\/60$/);
      await expect(page.getByRole("article")).toContainText("Section 3 review");
      await page.getByRole("button",{name:"Start lesson →"}).click();
      await expect(page.getByRole("heading",{level:1})).toHaveText("Build the fourth stage");
      await expect(page.locator("[data-lab] svg").first()).toBeVisible();
      expect(errors).toEqual([]);
    });

    test("find lessons across books and follow the actual 0580 and 9709 presentation anchors",async({page})=>{
      await page.goto("/lessons");
      const search=page.getByRole("searchbox",{name:"Search all lessons"});
      await search.fill("nothing-here-test");
      await expect(page.getByRole("status")).toContainText("No lessons found");
      await page.getByRole("button",{name:"Clear search"}).click();
      await expect(search).toBeFocused();
      await search.fill("Stage 8 1.1");
      await expect(page.getByRole("status")).toHaveText("1 lesson found");
      await expect(page.locator('ol a[href*="/stage-8"]')).toHaveCount(2);
      await search.fill("0580 different types");
      await page.getByRole("link",{name:"Start Different types of numbers · 60 min"}).click();
      await expect(page).toHaveURL(/0580#different-types-of-numbers\/60$/);
      await expect(page.getByRole("article")).toContainText("Different types of numbers");
      for(const pilot of books.filter(b=>b.store==="9709.p1"||b.store==="9709.s1")){
        await page.goto("/lessons");
        await search.fill("9709 "+pilot.label);
        const item=pilot.chapters.flatMap(chapter=>chapter.lessons).find(lesson=>lesson.start.includes("#present-"))!;
        await page.getByRole("link",{name:"Start "+item.name+" · 60 min",exact:true}).click();
        await expect(page.locator("dialog[open]")).toBeVisible();
        await expect(page.getByRole("dialog").getByRole("button",{name:"Next",exact:true})).toBeVisible();
        await page.keyboard.press("Escape");
      }
      await page.goto("/lessons");
      await search.fill("9709 P3 1.1");
      await page.getByRole("link",{name:"Start Modulus and its graph · 60 min",exact:true}).click();
      await expect(page).toHaveURL(/9709\/p3\/modulus-and-its-graph#show\/60$/);
      await expect(page.getByRole("article")).toContainText("Modulus and its graph");
      await page.goto("/lessons");
      await search.fill("9709 M1 1.1");
      await page.getByRole("link",{name:"Start Force diagrams, models and Newton's third law · 60 min",exact:true}).click();
      await expect(page).toHaveURL(/9709\/m1\/force-diagrams#show\/60$/);
      await expect(page.getByRole("article")).toContainText("Force diagrams, models and Newton's third law");
      await page.goto("/lessons");
      await search.fill("9231 FP1 6.1");
      await page.getByRole("link",{name:"Start Vector fundamentals and scalar product · 60 min",exact:true}).click();
      await expect(page).toHaveURL(/9231\/fp1\/vector-fundamentals#show\/60$/);
      await expect(page.getByRole("article")).toContainText("Vector fundamentals and scalar product");
      await page.goto("/lessons");
      await search.fill("9231 FP2 1.1");
      await page.getByRole("link",{name:"Start Exponential definitions and exact values · 60 min",exact:true}).click();
      await expect(page).toHaveURL(/9231\/fp2\/exponential-definitions#show\/60$/);
      await expect(page.getByRole("article")).toContainText("Exponential definitions and exact values");
      await page.goto("/lessons");
      await search.fill("9231 FS 1.1");
      await page.getByRole("link",{name:"Start Continuous random variables and probability density · 60 min",exact:true}).click();
      await expect(page).toHaveURL(/9231\/fs\/probability-density#show\/60$/);
      await expect(page.getByRole("article")).toContainText("Continuous random variables and probability density");
    });
  });
}

test("no JavaScript still exposes each public lesson as a reading link",async({browser,baseURL})=>{
  const page=await browser.newPage({baseURL,javaScriptEnabled:false});
  try{
    await page.goto("/lessons");
    await expect(page.getByRole("heading",{name:"Interactive Lessons"})).toBeVisible();
    const links=await page.locator("noscript details a").evaluateAll(as=>as.map(a=>a.getAttribute("href")));
    expect(links).toEqual(libraryChapters.flatMap(g=>g.chapter.lessons.map(l=>l.contents)));
    await page.locator("noscript details summary").first().click();
    await page.locator("noscript details a").first().click();
    await expect(page.locator("noscript details").first()).toBeVisible();
  }finally{await page.close();}
});
