import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix="igcse-0580-inequalities-";
const route="/courses/maths4u-0580/topics/"+prefix;
const id=(number:string)=>"ig0580-new-ch24-v1-"+number;
const predictions:Record<string,string>={
  "ineq-ray":"x>=-2","ineq-integers":"5","ineq-flip":"x>-2","ineq-compound":"[-2,2)",
  "ineq-point":"yes","ineq-region":"yes","ineq-interpret":"<=",
};

checkNumberChapter({
  prefix, topics:{"one-sided-number-line":["ineq-ray"],"bounded-number-line":["ineq-integers"],
    "solving-linear":["ineq-flip"],"chained-inequalities":["ineq-compound"],
    "graph-one-boundary":["ineq-point","ineq-interpret"],"graph-regions":["ineq-region"]},
  labAttribute:"data-inequalities-lab",explorerKind:"inequalitiesLab",classroomTopic:"graph-one-boundary",
  examTopic:"graph-one-boundary",examQuestion:id("079"),
  exercise:async(lab,name)=>{
    const result=lab.locator('p[role="status"]');
    const input=lab.getByLabel("Your prediction");
    await expect(result).toHaveCount(0);
    await input.fill(name==="ineq-flip"?"x>=-2":"0/0");
    await input.press("Enter");
    await expect(result).toContainText("Try again.");
    await input.fill(predictions[name]);
    await lab.getByRole("button",{name:"Check prediction"}).click();
    await expect(result).toContainText("Correct.");
    await expect(lab.getByRole("table")).toBeVisible();
    if(name==="ineq-ray"){
      await expect(lab.locator('[data-endpoint="closed"]')).toHaveCount(1);
      await lab.getByRole("combobox",{name:"Endpoint",exact:true}).selectOption("open");
      await expect(input).toHaveValue("");
      await expect(lab.locator('[data-endpoint="open"]')).toHaveCount(1);
      await input.fill("x>-2");
      await input.press("Enter");
      await expect(result).toContainText("Correct.");
    }
    if(name==="ineq-point"){
      await expect(lab.locator('[data-boundary="inclusive"]')).toHaveCount(1);
      await lab.getByRole("combobox",{name:"Required side",exact:true}).selectOption(">");
      await expect(input).toHaveValue("");
      await expect(lab.locator('[data-boundary="strict"]')).toHaveAttribute("stroke-dasharray","6 4");
      await expect(lab.locator('[data-shaded-side="unwanted"]')).toHaveCount(1);
      await input.fill("no");
      await input.press("Enter");
      await expect(result).toContainText("Correct.");
    }
  },
});

test("number-line practice rejects a closed endpoint and restores a guest answer",async({page})=>{
  await page.goto(route+"bounded-number-line?paper=1&item="+id("047")+"#practice");
  const practice=page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("047"));
  const figure=practice.getByRole("img",{name:/Open circle at 1.*Filled circle at 6/});
  await expect(figure).toBeVisible();
  await expect.poll(()=>figure.evaluate((img:HTMLImageElement)=>img.naturalWidth)).toBeGreaterThan(0);
  const input=practice.getByRole("textbox");
  await input.fill("[1,6]");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Look again");
  await input.fill("1<x<=6");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("1<x<=6");
});

test("paper modes serve blank drawing figures and disclose completed figures with the solutions",async({page})=>{
  for(const paper of [1,2,3,4]){
    const core=paper%2===1, letter=core?"A":"B";
    await page.goto(route+(core?"graph-regions":"bounded-number-line")+"?paper="+paper);
    await expect(page).toHaveURL(new RegExp("bounded-number-line\\?paper="+paper+"(?:[&#]|$)"));
    const nav=page.getByRole("navigation",{name:"Inequalities paper practice"});
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(page.locator('[data-chapter-test^="0580-inequalities-test-"]')).toHaveCount(core?1:2);
    const testPaper=page.locator('[data-chapter-test="0580-inequalities-test-'+letter+'"]');
    await expect(testPaper.locator(":scope > details")).toHaveCount(10);
    const drawing=testPaper.locator("#"+id(core?"102":"117"));
    await drawing.locator(":scope > summary").click();
    await expect(drawing.getByRole("img",{name:/^Blank labelled/})).toBeVisible();
    await expect(testPaper.getByText("Worked solution",{exact:true})).toHaveCount(0);
    await expect(testPaper.locator('img[src^="data:"]')).toHaveCount(0);
    await testPaper.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(testPaper.getByText("Worked solution",{exact:true})).toHaveCount(10);
    await drawing.getByText("Worked solution",{exact:true}).click();
    const image=drawing.locator('img[src^="data:image/svg+xml;base64,"]');
    await expect(image).toBeVisible();
    await expect.poll(()=>image.evaluate((element:HTMLImageElement)=>element.naturalWidth)).toBeGreaterThan(0);
  }
});

test("an exam drawing's solution asset requires the standard worked-solution grant",async({page})=>{
  await page.goto(route+"graph-one-boundary?paper=2&exam="+id("079")+"#challenge");
  const exam=page.locator("#challenge [data-question-viewer]");
  await expect(exam).toHaveAttribute("data-question-id",id("079"));
  const statement=exam.getByRole("img",{name:"Blank labelled coordinate grid"});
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
