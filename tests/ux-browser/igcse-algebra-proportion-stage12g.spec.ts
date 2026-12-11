import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix="igcse-0580-proportion-";
const route="/courses/maths4u-0580/topics/"+prefix;
const id=(number:string)=>"M4U-0580-PKG26-"+number;
const topics={
  "direct-linear":["prop-direct"],"inverse-linear":["prop-inverse"],
  "direct-powers":["prop-power"],"inverse-powers":["prop-invpower"],
  "square-root-proportion":["prop-sqrt"],"cube-root-proportion":["prop-cbrt"],
};

checkNumberChapter({
  prefix,topics,tableTopics:Object.keys(topics),labAttribute:"data-algebra-proportion-lab",
  explorerKind:"algebraProportionLab",classroomTopic:"square-root-proportion",examTopic:"direct-linear",examQuestion:id("01-Q005"),
  exercise:async(lab,name)=>{
    const table=lab.getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(3);
    await expect(lab.locator("[data-proportion-sample]")).toHaveCount(2);
    await expect(lab.getByRole("img",{name:/graph with x values 3 and 6 marked/})).toBeVisible();
    await lab.getByRole("slider",{name:"Input x",exact:true}).press("ArrowRight");
    await expect(lab.getByRole("img",{name:/graph with x values 4 and 8 marked/})).toBeVisible();
    const formula=lab.getByRole("status").locator("annotation").first();
    if(name==="prop-direct")await expect(formula).toHaveText("y=4x");
    if(name==="prop-inverse")await expect(formula).toHaveText(String.raw`y=\frac{4}{x}`);
    if(name==="prop-power" || name==="prop-invpower"){
      await lab.getByRole("combobox",{name:"Power"}).selectOption("3");
      await expect(formula).toHaveText(name==="prop-power"?"y=4x^{3}":String.raw`y=\frac{4}{x^{3}}`);
    }
    if(name==="prop-sqrt" || name==="prop-cbrt"){
      await lab.getByRole("combobox",{name:"Direction"}).selectOption("Inverse");
      await expect(lab.getByRole("img",{name:/Inverse proportion graph/})).toBeVisible();
      await expect(formula).toHaveText(name==="prop-sqrt"?String.raw`y=\frac{4}{\sqrt{x}}`:String.raw`y=\frac{4}{\sqrt[3]{x}}`);
    }
  },
});

test("practice checks inverse cube roots exactly and restores a guest answer",async({page})=>{
  await page.goto(route+"cube-root-proportion?paper=2&item="+id("06-Q001")+"#practice");
  const practice=page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("06-Q001"));
  const input=practice.getByRole("textbox");
  await input.fill("1/sqrt(x)");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Look again");
  await input.fill("y=1/cbrt(x)");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("y=1/cbrt(x)");
});

test("the Extended papers filter calculator questions and gate both complete Paper 4 tests",async({page})=>{
  const nav=page.getByRole("navigation",{name:"Direct and inverse proportion paper practice"});
  const assessments=page.locator('[data-chapter-test^="0580-proportion-test-"]');
  const calculatorId=id("01-Q002");
  const practice=page.locator("#practice [data-question-viewer]");
  await page.goto(route+"direct-linear?paper=1#practice");
  await expect(page).toHaveURL(/[?&]paper=2(?:[&#]|$)/);
  await expect(nav.getByRole("link",{name:/^Paper [1-4]$/})).toHaveCount(2);
  await expect(nav.getByRole("link",{name:"Paper 2"})).toHaveAttribute("aria-current","page");
  await page.goto(route+"direct-linear?paper=2&item="+calculatorId+"#practice");
  await expect(practice).not.toHaveAttribute("data-question-id",calculatorId);
  await expect(assessments).toHaveCount(0);

  await page.goto(route+"direct-linear?paper=3#practice");
  await expect(page).toHaveURL(/[?&]paper=4(?:[&#]|$)/);
  await expect(nav.getByRole("link",{name:"Paper 4"})).toHaveAttribute("aria-current","page");
  await page.goto(route+"direct-linear?paper=4&item="+calculatorId+"#practice");
  await expect(practice).toHaveAttribute("data-question-id",calculatorId);
  await expect(assessments).toHaveCount(2);
  await expect(page.getByText(/Allow 45 minutes for 36 marks/)).toHaveCount(2);
  for(const assessment of await assessments.all()){
    const items=assessment.locator(":scope > details");
    await expect(items).toHaveCount(12);
    await items.first().locator(":scope > summary").click();
    const solutions=assessment.getByText("Worked solution",{exact:true});
    await expect(solutions).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(solutions).toHaveCount(12);
    await expect(solutions.first()).toBeVisible();
  }
});
