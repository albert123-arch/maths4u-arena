import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix="igcse-0580-equations-";
const route="/courses/maths4u-0580/topics/"+prefix;
const id=(number:string)=>"ig0580-new-ch23-v1-"+number;
const predictions:Record<string,string>={
  "eq-context":"5x+3","eq-balance":"4","eq-formula":"(y+3)/5","eq-linear-system":"(2,1)",
  "eq-denom":"1","eq-factor":"3,-2","eq-square":"4,-2","eq-discriminant":"1","eq-nonlinear":"3,-2","eq-repeat":"7",
};

checkNumberChapter({
  prefix,topics:{model:["eq-context"],linear:["eq-balance"],formulae:["eq-formula"],"linear-simultaneous":["eq-linear-system"],
    fractional:["eq-denom"],quadratic:["eq-factor","eq-square","eq-discriminant"],nonlinear:["eq-nonlinear"],"advanced-formulae":["eq-repeat"]},
  labAttribute:"data-equations-lab",explorerKind:"equationsLab",classroomTopic:"nonlinear",examTopic:"nonlinear",examQuestion:id("080"),
  exercise:async(lab,name)=>{
    const result=lab.locator('p[role="status"]');
    const input=lab.getByLabel("Your prediction");
    await expect(result).toHaveCount(0);
    await input.fill(name==="eq-factor"?"-2":"0/0");
    await input.press("Enter");
    await expect(result).toContainText("Try again.");
    await input.fill(predictions[name]);
    await lab.getByRole("button",{name:"Check prediction"}).click();
    await expect(result).toContainText("Correct.");
    await expect(lab.getByRole("table")).toBeVisible();
    if(["eq-linear-system","eq-factor","eq-square","eq-nonlinear"].includes(name)){
      await expect(lab.getByRole("img",{name:/Graph.*equation|Graph of the quadratic/})).toBeVisible();
    }
    if(name==="eq-repeat"){
      const slider=lab.getByRole("slider",{name:"Second x coefficient",exact:true});
      await slider.press("Home");
      await slider.press("ArrowRight");
      await slider.press("ArrowRight");
      await expect(input).toHaveValue("");
      await input.fill("0");
      await input.press("Enter");
      await expect(result).toContainText("Correct.");
      await expect(lab.getByRole("rowheader",{name:"No unique value of x"})).toBeVisible();
    }
  },
});

test("fractional practice rejects excluded roots and restores the valid guest answer",async({page})=>{
  await page.goto(route+"fractional?paper=2&item="+id("055")+"#practice");
  const practice=page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("055"));
  const input=practice.getByRole("textbox");
  await input.fill("3, -4");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Look again");
  await input.fill("x=3");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("x=3");
});

test("all papers show their applicable tests and Core falls back from Extended routes",async({page})=>{
  for(const paper of [1,2,3,4]){
    const core=paper%2===1;
    await page.goto(route+(core?"nonlinear":"linear-simultaneous")+"?paper="+paper);
    await expect(page).toHaveURL(new RegExp("linear-simultaneous\\?paper="+paper+"(?:[&#]|$)"));
    const nav=page.getByRole("navigation",{name:"Equations and formulae paper practice"});
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(page.locator('[data-chapter-test^="0580-equations-test-"]')).toHaveCount(core?1:2);
    const assessment=page.locator('[data-chapter-test="0580-equations-test-'+(core?"A":"B")+'"]');
    const items=assessment.locator(":scope > details");
    await expect(items).toHaveCount(10);
    await items.first().locator(":scope > summary").click();
    const solutions=assessment.getByText("Worked solution",{exact:true});
    await expect(solutions).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(solutions).toHaveCount(10);
    await expect(solutions.first()).toBeVisible();
  }
  await page.goto(route+"advanced-formulae?paper=1");
  await expect(page).toHaveURL(/equations-formulae\?paper=1/);
  await expect(page.locator('[data-equations-lab="eq-repeat"]')).toHaveCount(0);
});
