import { expect, test } from "@playwright/test";
import { checkNumberChapter } from "./igcse-number-chapter";

const prefix = "igcse-0580-bounds-";
const route = "/courses/maths4u-0580/topics/"+prefix;
checkNumberChapter({
  prefix, topics: { "single-measurements": ["rounding-window","precision-ladder"], "error-intervals": ["endpoint","method"],
    "sums-products": ["endpoint-ops","rect-bounds"], "quotients-decisions": ["quotient","fit"] },
  labAttribute: "data-limits-lab", explorerKind: "limitsLab",
  classroomTopic: "single-measurements", examTopic: "sums-products", examQuestion: "ig0580-new-ch10-v1-081",
  exercise: async (lab,name) => {
    const status = lab.locator('p[role="status"]');
    if (name==="endpoint" || name==="fit") {
      await lab.getByLabel("Your prediction").selectOption(name==="endpoint" ? "No" : "Yes");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
    } else if (name==="rounding-window") {
      await lab.getByLabel("Your prediction").fill("23.5; 24.5");
      await lab.getByRole("button",{name:"Check prediction"}).click();
      await expect(status).toContainText("Correct.");
      await expect(lab.getByRole("img",{name:/included.*excluded/})).toBeVisible();
    } else {
      await lab.getByRole("button",{name:"Show explanation"}).click();
      await expect(status).not.toBeEmpty();
    }
  },
});

test("Core paper selection opens shared bounds and excludes calculation labs",async ({page})=>{
  await page.goto(route+"quotients-decisions?paper=3");
  await expect(page).toHaveURL(/error-intervals\?paper=3/);
  await expect(page.locator('[data-limits-lab="endpoint"]')).toHaveCount(1);
  await expect(page.locator('[data-limits-lab="quotient"]')).toHaveCount(0);
  await page.goto(route+"quotients-decisions?paper=4");
  await expect(page.locator('[data-limits-lab="quotient"]')).toHaveCount(1);
  await expect(page.getByRole("navigation",{name:"Limits of accuracy paper practice"}).getByRole("link",{name:"Paper 4"}))
    .toHaveAttribute("aria-current","page");
});

test("Core non-calculator and Extended calculator tests gate their own solutions",async ({page})=>{
  for(const [name,routeKey,paperNumber,mode] of [
    ["A","error-intervals",1,"Core non-calculator"],["B","quotients-decisions",4,"Extended, calculator allowed"],
  ] as const) {
    await page.goto(route+routeKey+"?paper="+paperNumber);
    const id="0580-bounds-test-"+name;
    await expect(page.locator(`section[id="${id}"]`)).toContainText(mode);
    await expect(page.locator(`section[id="${id}"]`)).toContainText("Allow 40 minutes for 30 marks");
    const paper=page.locator(`[data-chapter-test="${id}"]`);
    await expect(paper.locator(":scope > details")).toHaveCount(10);
    await paper.locator(":scope > details > summary").first().click();
    await expect(paper.getByText("Worked solution",{exact:true})).toHaveCount(0);
    await paper.getByRole("button",{name:"I’ve finished the test"}).click();
    await expect(paper.getByText("Worked solution",{exact:true}).first()).toBeVisible();
  }
});
