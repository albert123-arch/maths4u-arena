import {expect,test} from "@playwright/test";
import {button,checkLesson,fits,localOnly} from "./public-lesson-checks";
import {p1SquareDeck} from "../../src/lib/public-p1-square-deck";
import {p1DiscriminantDeck} from "../../src/lib/public-p1-discriminant-deck";
import {p1InequalitiesDeck} from "../../src/lib/public-p1-inequalities-deck";
import {p1SimultaneousDeck} from "../../src/lib/public-p1-simultaneous-deck";
import {p1DisguisedDeck} from "../../src/lib/public-p1-disguised-deck";
import {s1NormalTablesDeck} from "../../src/lib/public-s1-normal-tables-deck";

test.beforeEach(async({context,baseURL})=>localOnly(context,baseURL));

checkLesson(p1SquareDeck,"Question 1 of 16",[
  [1,[6,1,2],/heights are -4 and -4\. Axis found/],
  [6,[2,2,2],/Trial constant 17\. Exact match/],
  [12,[4,1,2],/distance 2 the height is 5/],
  [17,[8,2,2],/Level 8: x = -1\./],
  [22,[0,2,2],/minimum is -16 and the maximum is 5/]
]);

test("9709 P1 1.2 touch aligns a chord, repairs a vertical error and moves a domain",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1SquareDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1SquareDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-square-report]");
  await visit(1);
  await touch(347.5);
  await expect(report).toContainText("Axis found");
  await tap("Next curve");
  await touch(113.75);
  await expect(report).toContainText("Axis found");
  await visit(8);
  await expect(report).toContainText("Trial constant 2.75");
  await touch(347.5);
  await expect(report).toContainText("Exact match");
  await visit(12);
  await tap("Find vertex");
  await expect(report).toContainText("distance 0 the height is -3");
  await visit(18);
  await tap("Find zeros");
  await expect(report).toContainText("x = -3 and x = 1");
  await touch(390);
  await expect(report).toContainText("no real intersection");
  await visit(22);
  await touch(50);
  await expect(report).toContainText("minimum is 33 and the maximum is 99");
  await expect(lab).toContainText("Vertex outside");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(s1NormalTablesDeck,"Question 1 of 12",[
  [1,[12,4,2],/P\(Z < 1\.24\) ≈ 0\.8925/],
  [6,[9,6,0,2],/P\(Z < -0\.96\) ≈ 0\.1685/],
  [12,[12,1,1,2],/P\(X > 54\) ≈ 0\.1151/],
  [17,[15,-5,2],/P\(-0\.5 < Z < 1\.5\) ≈ 0\.6247/],
  [23,[-10,20,2],/P\(Z < -1 or Z > 2\) ≈ 0\.1815/]
]);

test("9709 S1 8.2 touch traces a table cell, equal areas, changing scales and vanishing strips",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(s1NormalTablesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(s1NormalTablesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-table-report]"),shade=svg.locator("[data-area]");
  await visit(1);
  await touch(220);
  await tap("0.04");
  await expect(lab.getByRole("table").locator("mark")).toHaveText("0.8925");
  await visit(7);
  await expect(report).toContainText("0.2061");
  await tap("Reflect");
  await expect(report).toContainText("Z < -0.82");
  await tap("Switch side");
  await expect(report).toContainText("0.7939");
  await visit(12);
  await touch(305);
  await expect(report).toContainText("X < 54");
  await tap("Change scale");
  await expect(report).toContainText("P(X < 94) ≈ 0.8849");
  await visit(17);
  await touch(322);
  await expect(shade).toHaveCount(0);
  await tap("Move right");
  await expect(shade).toHaveCount(1);
  await visit(23);
  await tap("Equal distances");
  await expect(shade).toHaveCount(2);
  await expect(report).toContainText("0.1096");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1DisguisedDeck,"Question 1 of 16",[
  [1,[0,1,2],/Trial only\. 1 matching input\. 4 distinct solutions/],
  [6,[-3,2,2],/Impossible level\. 0 matching inputs/],
  [12,[-8,2,2],/Valid level\. 1 matching input\. 3 distinct solutions/],
  [17,[1,1,2],/Valid level\. 2 matching inputs\. 4 distinct solutions/],
  [23,[0,3,2],/Trial only\. 0 matching inputs\. 4 distinct solutions/]
]);

test("9709 P1 1.6 touch scans a level and checks impossible, repeated and endpoint cases",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1DisguisedDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1DisguisedDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const points=svg.locator("[data-input]"),report=lab.locator("[data-input-report]");
  await visit(1);
  await touch(50);
  await expect(points).toHaveCount(0);
  await tap("Root 2");
  await expect(points).toHaveCount(2);
  await visit(7);
  await expect(report).toContainText("Impossible level");
  await expect(report).toContainText("1 distinct solution in total");
  await expect(svg.locator('text[y="396"]')).toHaveText(["-3","4"]);
  await tap("Root 2");
  await expect(points).toHaveCount(1);
  await visit(13);
  await expect(points).toHaveCount(1);
  await tap("Root 2");
  await expect(points).toHaveCount(2);
  await visit(30);
  await tap("Root 2");
  await expect(points).toHaveCount(1);
  await expect(lab.getByRole("table")).toContainText("60°, 300°");
  await visit(23);
  await touch(220);
  await expect(points).toHaveCount(0);
  await touch(390);
  await expect(points).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1SimultaneousDeck,"Question 1 of 14",[
  [1,[2,1,1,2],/D = 25\. Two real pairs/],
  [6,[-1,1,0,2],/D = 9\. Two real pairs/],
  [11,[6,5,0,2],/D = 0\. One pair\. Tangent/],
  [17,[4,2,1,2],/D = 0\. One pair\. Tangent/],
  [23,[5,6,0,2],/D = -20\. No real pairs/]
]);

test("9709 P1 1.5 touch follows the same pairs through substitution and moves a line past contact",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1SimultaneousDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1SimultaneousDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const dots=svg.locator("[data-meeting]"),report=lab.locator("[data-pair-report]");
  await visit(1);
  await expect(dots).toHaveCount(2);
  await tap("After substitution");
  await expect(dots).toHaveCount(2);
  await visit(7);
  await tap("Both equations");
  await expect(dots).toHaveCount(2);
  await visit(13);
  await touch(390);
  await expect(dots).toHaveCount(1);
  await tap("After substitution");
  await expect(report).toContainText("Tangent");
  await visit(17);
  await touch(220);
  await expect(dots).toHaveCount(0);
  await visit(23);
  await touch(220-340/12);
  await expect(dots).toHaveCount(1);
  await touch(50);
  await expect(dots).toHaveCount(0);
  await touch(390);
  await expect(dots).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1InequalitiesDeck,"Question 1 of 15",[
  [1,[2,1,0,0,2],/x = −4 or x = 3\/2/],
  [6,[-4,1,2,0,2],/−4 ≤ x ≤ 3\. At x = -4, f\(x\) = 0\. Included/],
  [12,[0,1,2,0,2],/2 − √3 ≤ x ≤ 2 \+ √3/],
  [17,[1,1,2,0,2],/x = 3\/2\. At x = 1/],
  [22,[-3,2,4,1,2],/−4, −3, 1, 2, 3, 4\./]
]);

test("9709 P1 1.4 touch changes endpoint inclusion and tests integers against exact zeros",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1InequalitiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1InequalitiesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-sign-report]");
  await visit(1);
  await touch(50+340/6);
  await expect(report).toContainText("f(x) = 0. Included.");
  await visit(6);
  await touch(305);
  await expect(report).toContainText("f(x) = 0. Excluded.");
  await tap("Choose ≤");
  await expect(report).toContainText("f(x) = 0. Included.");
  await visit(12);
  await tap("Integers");
  await expect(report).toContainText("1, 2, 3.");
  await visit(17);
  await tap("Choose <");
  await expect(report).toContainText("No real solution.");
  await tap("Choose ≥");
  await expect(report).toContainText("All real x.");
  await visit(23);
  await tap("Integers");
  await touch(390);
  await expect(report).toContainText("f(x) = 85. Excluded.");
  await tap("Real line");
  await expect(report).toContainText("f(x) = 85. Included.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkLesson(p1DiscriminantDeck,"Question 1 of 15",[
  [1,[2,1,0,2],/D = 0\. One repeated root at x = 1/],
  [6,[0,1,1,2],/D = 16\. Two distinct real roots/],
  [11,[-2,1,1,2],/D = -20\. No real roots/],
  [17,[4,1,0,2],/D = 0\. One repeated root at x = 1/],
  [23,[0,1,1,2],/Linear equation\. One solution/]
]);

test("9709 P1 1.3 touch tests a claim, finds a tangent and inspects holes in the D graph",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(p1DiscriminantDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(p1DiscriminantDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-disc-report]");
  await visit(1);
  await tap("D against t");
  await touch(262.5);
  await expect(report).toContainText("One repeated root at x = 1");
  await visit(7);
  await touch(50);
  await expect(report).toContainText("Two distinct real roots");
  await touch(220);
  await expect(report).toContainText("No real roots");
  await visit(11);
  await touch(156.25);
  await expect(report).toContainText("One repeated root at x = 3");
  await visit(17);
  await touch(305);
  await expect(report).toContainText("One repeated root at x = 1");
  await tap("D against t");
  await tap("Curve and line");
  await expect(report).toContainText("D = 0.");
  await visit(25);
  await expect(lab).toContainText("The squared term vanishes");
  await tap("Next family");
  await touch(198.75);
  await expect(report).toContainText("Non-zero constant");
  await tap("Next family");
  await touch(241.25);
  await tap("Equation");
  await expect(report).toContainText("Every real input is a solution");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});
