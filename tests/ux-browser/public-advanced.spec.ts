import {expect,test} from "@playwright/test";
import {button,checkLesson,fits,localOnly} from "./public-lesson-checks";
import {p1SquareDeck} from "../../src/lib/public-p1-square-deck";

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
