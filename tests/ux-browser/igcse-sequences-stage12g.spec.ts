import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix="igcse-0580-sequences-";
const route="/courses/maths4u-0580/topics/"+prefix;
const id=(number:string)=>"M4U-0580-PKG25-"+number;
const topics={patterns:["pattern"],"linear-nth":["linear"],"simple-powers":["simple"],"higher-differences":["differences"],
  exponential:["exponential"],"combined-sequences":["combined"]};

checkNumberChapter({
  prefix,topics,tableTopics:Object.keys(topics),
  labAttribute:"data-sequences-lab",explorerKind:"sequencesLab",classroomTopic:"exponential",examTopic:"linear-nth",examQuestion:id("02-Q004"),
  exercise:async(lab,name)=>{
    const table=lab.getByRole("table");
    await expect(table.getByRole("row")).toHaveCount(8);
    if(name==="pattern"){
      await expect(lab.getByRole("img",{name:/Figure has 13 tiles/})).toBeVisible();
      await lab.getByRole("slider",{name:"Figure",exact:true}).press("ArrowRight");
      await expect(lab.getByRole("img",{name:/Figure has 16 tiles/})).toBeVisible();
      await expect(lab.locator("svg rect")).toHaveCount(16);
    }
    if(name==="linear"){
      await expect(lab.locator("svg circle")).toHaveCount(7);
      await lab.getByRole("slider",{name:"Position n",exact:true}).press("ArrowRight");
      await expect(lab.getByRole("img",{name:/position 5 is 17/})).toBeVisible();
      await expect(table.getByRole("rowheader",{name:"5",exact:true})).toHaveAttribute("aria-current","true");
    }
    if(name==="simple"){
      await lab.getByRole("combobox",{name:"Power",exact:true}).selectOption("Cube");
      await expect(table.getByRole("columnheader",{name:"Cube"})).toBeVisible();
      await expect(table.getByRole("row").nth(3).getByRole("cell").last()).toHaveText("30");
    }
    if(name==="differences"){
      await lab.getByRole("combobox",{name:"Degree",exact:true}).selectOption("Cubic");
      await expect(table.getByRole("columnheader",{name:"Third"})).toBeVisible();
      await expect(table.getByRole("row").nth(4).getByRole("cell").last()).toHaveText("12");
    }
    if(name==="exponential"){
      await lab.getByRole("combobox",{name:"Multiplier",exact:true}).selectOption("-2");
      await expect(table.getByRole("row").nth(2).getByRole("cell").nth(1)).toHaveText("-6");
      await expect(table.getByRole("row").nth(2).getByRole("cell").last()).toHaveText("-2");
    }
    if(name==="combined"){
      await lab.getByRole("combobox",{name:"Operation",exact:true}).selectOption("Difference of adjacent terms");
      await expect(table.getByRole("columnheader",{name:"Next V"})).toBeVisible();
      await expect(table.getByRole("row").nth(2).getByRole("cell").last()).toHaveText("10");
    }
  },
});

test("practice checks an alternating rule exactly and restores a guest answer",async({page})=>{
  await page.goto(route+"exponential?paper=2&item="+id("05-Q011")+"#practice");
  const practice=page.locator("#practice [data-question-viewer]");
  await expect(practice).toHaveAttribute("data-question-id",id("05-Q011"));
  const input=practice.getByRole("textbox");
  await input.fill("6*2^(n-1)");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("Enter an exact rule in n");
  await input.fill("6*(-2)^(n-1)");
  await practice.getByRole("button",{name:"Check answer"}).click();
  await expect(practice).toContainText("All final answers are correct");
  await page.reload();
  await expect(input).toHaveValue("6*(-2)^(n-1)");
});

test("all papers show their applicable tests and Core falls back from Extended lessons",async({page})=>{
  for(const paper of [1,2,3,4]){
    const core=paper%2===1;
    await page.goto(route+(core?"combined-sequences":"linear-nth")+"?paper="+paper);
    await expect(page).toHaveURL(new RegExp("linear-nth\\?paper="+paper+"(?:[&#]|$)"));
    const nav=page.getByRole("navigation",{name:"Sequences paper practice"});
    await expect(nav.getByRole("link",{name:"Paper "+paper})).toHaveAttribute("aria-current","page");
    await expect(page.locator('[data-chapter-test^="0580-sequences-test-"]')).toHaveCount(core?1:2);
    const assessment=page.locator('[data-chapter-test="0580-sequences-test-'+(core?"A":"B")+'"]');
    const items=assessment.locator(":scope > details");
    await expect(items).toHaveCount(12);
    await expect(page.getByText(new RegExp("Allow 40 minutes for "+(core?27:29)+" marks"))).toBeVisible();
    await items.first().locator(":scope > summary").click();
    const solutions=assessment.getByText("Worked solution",{exact:true});
    await expect(solutions).toHaveCount(0);
    await assessment.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(solutions).toHaveCount(12);
    await expect(solutions.first()).toBeVisible();
  }
  await page.goto(route+"exponential?paper=1");
  await expect(page).toHaveURL(/sequences-patterns\?paper=1/);
  await expect(page.locator('[data-sequences-lab="exponential"]')).toHaveCount(0);
});
