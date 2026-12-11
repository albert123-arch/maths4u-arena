import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix="igcse-0580-practical-graphs-";
const route="/courses/maths4u-0580/topics/"+prefix;
const id=(number:string)=>"M4U-0580-PKG27-"+number;

checkNumberChapter({
  prefix,topics:{conversion:["conversion"],distance:["journey"],"straight-rates":["rates"],speed:["speed"],tangents:["tangent"]},
  labAttribute:"data-practical-graphs-lab",explorerKind:"practicalGraphsLab",classroomTopic:"tangents",
  examTopic:"conversion",examQuestion:id("01-Q003"),
  exercise:async(lab,name)=>{
    const result=lab.getByRole("status");
    await expect(lab.getByRole("img")).toBeVisible();
    await expect(lab.getByRole("table")).toBeVisible();
    if(name==="conversion"){
      await expect(result).toHaveText("4 input units = 20 output units");
      await lab.getByRole("combobox",{name:"Reading"}).selectOption("1");
      await expect(result).toHaveText("20 output units = 4 input units");
      await expect(lab.locator("[data-practical-guide]")).toBeVisible();
    }
    if(name==="journey"){
      await lab.getByRole("slider",{name:"Stop (min)",exact:true}).press("Home");
      await expect(result).toHaveText(/Total distance 24 km.*average speed 28.8 km\/h/);
      await expect(lab.getByRole("cell",{name:"No stop"})).toBeVisible();
    }
    if(name==="rates"){
      await expect(result).toHaveText("Intersection at 3 km.");
      const rate=lab.getByRole("slider",{name:"Plan A rate",exact:true});
      await rate.press("ArrowRight");
      await rate.press("ArrowRight");
      await expect(result).toHaveText("Equal gradients. The lines do not meet.");
      await expect(lab.locator("[data-practical-point]")).toHaveCount(0);
    }
    if(name==="speed"){
      await expect(result).toHaveText("Distance = 156 m");
      await expect(lab.locator("[data-practical-area]")).toBeVisible();
      await lab.getByRole("combobox",{name:"Show area"}).selectOption("0");
      await expect(lab.locator("[data-practical-area]")).toHaveCount(0);
      await lab.getByRole("slider",{name:"Cruise time (s)",exact:true}).press("Home");
      await expect(result).toHaveText("Distance = 60 m");
    }
    if(name==="tangent"){
      await expect(result).toHaveText(/12 m\/s.*14 m\/s/);
      await lab.getByRole("slider",{name:"Secant interval (s)",exact:true}).press("Home");
      await expect(result).toHaveText(/12 m\/s.*12.4 m\/s/);
      await expect(lab.locator("[data-practical-series]")).toHaveCount(3);
    }
  },
});

test("graph estimates grade at the tolerance boundary and restore guest work",async({page})=>{
  await page.goto(route+"tangents?paper=4&item="+id("05-Q001")+"#practice");
  const practice=page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("05-Q001"));
  const input=practice.getByRole("textbox");
  await expect(practice).toContainText("Enter your graph estimate as a number");
  await input.fill("13.81");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Use two well-separated points on the straight tangent");
  await input.fill("69/5");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("69/5");
});

test("paper navigation and chapter tests respect tier, calculator and solution gates",async({page})=>{
  const nav=page.getByRole("navigation",{name:"Practical graphs paper practice"});
  const tests=page.locator('[data-chapter-test^="0580-practical-graphs-test-"]');
  await page.goto(route+"tangents?paper=1#practice");
  await expect(page).toHaveURL(/distance\?paper=1/);
  await expect(nav.getByRole("link",{name:"Paper 1"})).toHaveAttribute("aria-current","page");
  await page.goto(route+"tangents?paper=2&item="+id("05-Q001")+"#practice");
  await expect(page.locator("#practice [data-question-viewer]")).not.toHaveAttribute("data-question-id",id("05-Q001"));
  for(const paper of [1,2,3,4]){
    await page.goto(route+"conversion?paper="+paper);
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(tests).toHaveCount(paper===4?2:1);
    if(paper!==1&&paper!==4)continue;
    const assessment=tests.nth(paper===4?1:0);
    const items=assessment.locator(":scope > details");
    await expect(items).toHaveCount(9);
    await items.nth(2).locator(":scope > summary").click();
    const picture=items.nth(2).getByRole("img",{name:/Blank grid/});
    await expect(picture).toBeVisible();
    await expect.poll(()=>picture.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
    const solutions=assessment.getByText("Worked solution",{exact:true});
    const drawing=items.nth(2).locator('img[src^="data:image/svg+xml;base64,"]');
    await expect(solutions).toHaveCount(0);
    await expect(drawing).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(solutions).toHaveCount(9);
    await items.nth(2).getByText("Worked solution",{exact:true}).click();
    await expect(drawing).toBeVisible();
    await expect.poll(()=>drawing.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
  }
});

test("a completed tangent drawing requires a worked-solution grant",async({page})=>{
  await page.goto(route+"tangents?paper=2&exam="+id("05-Q003")+"#challenge");
  const exam=page.locator("#challenge [data-question-viewer]");
  await expect(exam).toHaveAttribute("data-question-id",id("05-Q003"));
  const statement=exam.getByRole("img",{name:/Curve readings at whole seconds/});
  await expect(statement).toBeVisible();
  await expect.poll(()=>statement.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
  await expect(exam.locator(".support-solution")).toBeEmpty();
  await exam.getByRole("button",{name:"I’ve finished on paper"}).click();
  await exam.getByRole("button",{name:"Worked solution",exact:true}).click();
  const solution=exam.locator(".support-solution img");
  await expect(solution).toBeVisible();
  await expect.poll(()=>solution.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
  const granted=await solution.getAttribute("src");
  expect(granted).toMatch(/\?support=/);
  expect([403,404]).toContain((await page.request.get(granted!.split("?")[0])).status());
});
