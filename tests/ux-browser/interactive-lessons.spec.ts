import {test,expect} from "@playwright/test";
import {books,lessonCount,libraryChapters} from "../../src/lib/interactive-lessons";

for(const width of [375,1280]){
  test.describe("Public lessons directory at "+width,()=>{
    test.use({viewport:{width,height:850},hasTouch:width===375});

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
