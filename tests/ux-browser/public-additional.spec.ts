import {expect,test,type BrowserContext,type Locator,type Page} from "@playwright/test";
import {chapterOf,lessonBook,readingLinks,type Deck} from "../../src/lib/public-lesson";
import {amTurningDeck} from "../../src/lib/public-am-turning-deck";
import {amRangeDeck} from "../../src/lib/public-am-range-deck";
import {amDiscriminantDeck} from "../../src/lib/public-am-discriminant-deck";
import {amTangencyDeck} from "../../src/lib/public-am-tangency-deck";
import {amSolvingDeck} from "../../src/lib/public-am-solving-deck";
import {amInequalitiesDeck} from "../../src/lib/public-am-inequalities-deck";
import {amExponentialDeck} from "../../src/lib/public-am-exponential-deck";
import {amLogarithmsDeck} from "../../src/lib/public-am-logarithms-deck";
import {amLogGraphsDeck} from "../../src/lib/public-am-log-graphs-deck";
import {amLogLawsDeck} from "../../src/lib/public-am-log-laws-deck";
import {amChangeBaseDeck} from "../../src/lib/public-am-change-base-deck";
import {amExpEquationsDeck} from "../../src/lib/public-am-exp-equations-deck";
import {amStraightLinesDeck} from "../../src/lib/public-am-straight-lines-deck";
import {amParallelsDeck} from "../../src/lib/public-am-parallels-deck";
import {amMidpointsDeck} from "../../src/lib/public-am-midpoints-deck";
import {amPolygonsDeck} from "../../src/lib/public-am-polygons-deck";
import {amLinearisingDeck} from "../../src/lib/public-am-linearising-deck";
import {amRecoveryDeck} from "../../src/lib/public-am-recovery-deck";
import {amDataModelsDeck} from "../../src/lib/public-am-data-models-deck";
import {amLinearModulusDeck} from "../../src/lib/public-am-linear-modulus-deck";
import {amQuadraticModulusDeck} from "../../src/lib/public-am-quadratic-modulus-deck";
import {amLinearBandsDeck} from "../../src/lib/public-am-linear-bands-deck";
import {amQuadraticBandsDeck} from "../../src/lib/public-am-quadratic-bands-deck";
import {amSubstitutionDeck} from "../../src/lib/public-am-substitution-deck";
import {amCubicGraphsDeck} from "../../src/lib/public-am-cubic-graphs-deck";
import {amCubicInequalitiesDeck} from "../../src/lib/public-am-cubic-inequalities-deck";
import {amPolynomialRootsDeck} from "../../src/lib/public-am-polynomial-roots-deck";
import {amKnownFactorsDeck} from "../../src/lib/public-am-known-factors-deck";
import {amRemaindersDeck} from "../../src/lib/public-am-remainders-deck";
import {amLongDivisionDeck} from "../../src/lib/public-am-long-division-deck";
import {amSyntheticDeck} from "../../src/lib/public-am-synthetic-deck";
import {amSolveCubicsDeck} from "../../src/lib/public-am-solve-cubics-deck";
import {amLineSystemsDeck} from "../../src/lib/public-am-line-systems-deck";
import {amProductSystemsDeck} from "../../src/lib/public-am-product-systems-deck";
import {amCountOrderDeck} from "../../src/lib/public-am-count-order-deck";
import {amFactorialsDeck} from "../../src/lib/public-am-factorials-deck";
import {amCombinationsDeck} from "../../src/lib/public-am-combinations-deck";
import {amArrangementsDeck} from "../../src/lib/public-am-arrangements-deck";
import {amRestrictedOrdersDeck} from "../../src/lib/public-am-restricted-orders-deck";
import {amGroupQuotasDeck} from "../../src/lib/public-am-group-quotas-deck";
import {amCountEquationsDeck} from "../../src/lib/public-am-count-equations-deck";
import {amBinomialDeck} from "../../src/lib/public-am-binomial-deck";
import {amTargetCoefficientsDeck} from "../../src/lib/public-am-target-coefficients-deck";
import {amGeneralTermDeck} from "../../src/lib/public-am-general-term-deck";
import {amRecogniseProgressionsDeck} from "../../src/lib/public-am-recognise-progressions-deck";
import {amArithmeticTermsDeck} from "../../src/lib/public-am-arithmetic-terms-deck";
import {amArithmeticSumsDeck} from "../../src/lib/public-am-arithmetic-sums-deck";
import {amGeometricTermsDeck} from "../../src/lib/public-am-geometric-terms-deck";
import {amGeometricSumsDeck} from "../../src/lib/public-am-geometric-sums-deck";
import {amInfiniteSeriesDeck} from "../../src/lib/public-am-infinite-series-deck";
import {amRadiansDeck} from "../../src/lib/public-am-radians-deck";
import {amArcLengthsDeck} from "../../src/lib/public-am-arc-lengths-deck";
import {amSectorAreasDeck} from "../../src/lib/public-am-sector-areas-deck";
import {amChordsAndSegmentsDeck} from "../../src/lib/public-am-chords-and-segments-deck";
import {amCompoundCircularDeck} from "../../src/lib/public-am-compound-circular-deck";
import {amMixedCircularDeck} from "../../src/lib/public-am-mixed-circular-deck";
import {amCircleEquationsDeck} from "../../src/lib/public-am-circle-equations-deck";
import {amCircleConditionsDeck} from "../../src/lib/public-am-circle-conditions-deck";
import {amLineCircleDeck} from "../../src/lib/public-am-line-circle-deck";
import {amCircleTangentsDeck} from "../../src/lib/public-am-circle-tangents-deck";
import {amTwoCirclesDeck} from "../../src/lib/public-am-two-circles-deck";
import {amUnitCircleDeck} from "../../src/lib/public-am-unit-circle-deck";
import {amReciprocalTrigDeck} from "../../src/lib/public-am-reciprocal-trig-deck";
import {amAmplitudePeriodDeck} from "../../src/lib/public-am-amplitude-period-deck";
import {amScaledWavesDeck} from "../../src/lib/public-am-scaled-waves-deck";
import {amTangentGraphsDeck} from "../../src/lib/public-am-tangent-graphs-deck";
import {amTrigIdentitiesDeck} from "../../src/lib/public-am-trig-identities-deck";
import {amIntervalTrigDeck} from "../../src/lib/public-am-interval-trig-deck";
import {amMixedTrigDeck} from "../../src/lib/public-am-mixed-trig-deck";
import {amTrigProofsDeck} from "../../src/lib/public-am-trig-proofs-deck";
import {amMappingFunctionsDeck} from "../../src/lib/public-am-mapping-functions-deck";
import {amFunctionRangesDeck} from "../../src/lib/public-am-function-ranges-deck";
import {amFunctionNotationDeck} from "../../src/lib/public-am-function-notation-deck";
import {amModulusGraphsDeck} from "../../src/lib/public-am-modulus-graphs-deck";
import {amModulusWavesDeck} from "../../src/lib/public-am-modulus-waves-deck";
import {amInverseExistenceDeck} from "../../src/lib/public-am-inverse-existence-deck";
import {amInverseRulesDeck} from "../../src/lib/public-am-inverse-rules-deck";
import {amInverseBranchesDeck} from "../../src/lib/public-am-inverse-branches-deck";
import {amCompositeFunctionsDeck} from "../../src/lib/public-am-composite-functions-deck";
import {amInverseGraphsDeck} from "../../src/lib/public-am-inverse-graphs-deck";
import {amChallengingFunctionsDeck} from "../../src/lib/public-am-challenging-functions-deck";
import {amVectorNotationDeck} from "../../src/lib/public-am-vector-notation-deck";
import {amUnitVectorsDeck} from "../../src/lib/public-am-unit-vectors-deck";
import {amVectorOperationsDeck} from "../../src/lib/public-am-vector-operations-deck";
import {amSegmentRatiosDeck} from "../../src/lib/public-am-segment-ratios-deck";
import {amVectorLinesDeck} from "../../src/lib/public-am-vector-lines-deck";
import {amVelocityBearingsDeck} from "../../src/lib/public-am-velocity-bearings-deck";
import {amVelocityCompositionDeck} from "../../src/lib/public-am-velocity-composition-deck";
import {amDerivedFunctionDeck} from "../../src/lib/public-am-derived-function-deck";
import {amDerivativeNotationDeck} from "../../src/lib/public-am-derivative-notation-deck";
import {amPowerDerivativesDeck} from "../../src/lib/public-am-power-derivatives-deck";
import {amChainPowersDeck} from "../../src/lib/public-am-chain-powers-deck";
import {amTrigDerivativesDeck} from "../../src/lib/public-am-trig-derivatives-deck";
import {amExponentialDerivativesDeck} from "../../src/lib/public-am-exponential-derivatives-deck";
import {amLogDerivativesDeck} from "../../src/lib/public-am-log-derivatives-deck";
import {amProductRuleDeck} from "../../src/lib/public-am-product-rule-deck";
import {amQuotientRuleDeck} from "../../src/lib/public-am-quotient-rule-deck";
import {amTangentNormalsDeck} from "../../src/lib/public-am-tangent-normals-deck";
import {amStationaryPointsDeck} from "../../src/lib/public-am-stationary-points-deck";
import {amConnectedRatesDeck} from "../../src/lib/public-am-connected-rates-deck";
import {amSmallIncrementsDeck} from "../../src/lib/public-am-small-increments-deck";
import {amPracticalOptimisationDeck} from "../../src/lib/public-am-practical-optimisation-deck";
import {amDerivativeTestsDeck} from "../../src/lib/public-am-derivative-tests-deck";
import {amReverseDifferentiationDeck} from "../../src/lib/public-am-reverse-differentiation-deck";
import {amIntegratingPowersDeck} from "../../src/lib/public-am-integrating-powers-deck";
import {amLogIntegralsDeck} from "../../src/lib/public-am-log-integrals-deck";
import {amLinearPowerIntegralsDeck} from "../../src/lib/public-am-linear-power-integrals-deck";
import {amTrigIntegralsDeck} from "../../src/lib/public-am-trig-integrals-deck";
import {amExponentialIntegralsDeck} from "../../src/lib/public-am-exponential-integrals-deck";
import {amMixedIntegralsDeck} from "../../src/lib/public-am-mixed-integrals-deck";
import {amDefiniteIntegralsDeck} from "../../src/lib/public-am-definite-integrals-deck";
import {amSuppliedIntegralsDeck} from "../../src/lib/public-am-supplied-integrals-deck";
import {amAxisAreasDeck} from "../../src/lib/public-am-axis-areas-deck";
import {amBetweenCurvesDeck} from "../../src/lib/public-am-between-curves-deck";
import {amMotionDerivativesDeck} from "../../src/lib/public-am-motion-derivatives-deck";
import {amMotionIntegralsDeck} from "../../src/lib/public-am-motion-integrals-deck";
import {amMotionDistanceDeck} from "../../src/lib/public-am-motion-distance-deck";
import {amMotionGraphsDeck} from "../../src/lib/public-am-motion-graphs-deck";

async function localOnly(context:BrowserContext,baseURL:string|undefined){
  if(!baseURL)throw new Error("Set the Arena preview URL");
  const host=new URL(baseURL).origin;
  await context.route("**/*",route=>{
    const request=route.request(),url=new URL(request.url());
    return url.origin===host&&["GET","HEAD"].includes(request.method())&&!url.pathname.startsWith("/api/presentations")
      ?route.continue():route.abort();
  });
}
test.beforeEach(async({context,baseURL})=>localOnly(context,baseURL));

const button=(area:Page|Locator,name:string)=>area.getByRole("button",{name,exact:true});
async function fits(page:Page){
  const wide=await page.evaluate(()=>[document.documentElement,...document.querySelectorAll("main,article,aside,form,[data-lab]")]
    .filter(node=>node.scrollWidth>node.clientWidth+2).map(node=>node.tagName+" "+node.scrollWidth+"/"+node.clientWidth));
  expect(wide).toEqual([]);
  await expect(page.locator(".katex-error")).toHaveCount(0);
}

function checkAdditional(deck:Deck,practiceTitle:string,edits:[number,number[],RegExp][]){
  if(!("programme" in deck))throw new Error("Additional Mathematics lesson expected");
  const {section,path,fullLesson,hour,groups,name,reader}=deck;
  const title="0606 "+section+" ",book=lessonBook(deck);
  const entry=book.course[0].path,chapter=chapterOf(section);
  for(const width of [375,1280])test(title+"full lesson, checks and models at "+width,async({page})=>{
    test.setTimeout(250000);
    const errors:string[]=[];
    page.on("pageerror",e=>errors.push(e.message));
    page.on("request",req=>{
      const url=new URL(req.url());
      if(url.origin===new URL(page.url()).origin&&(req.method()==="POST"||url.pathname.includes("/api/presentations")))errors.push(url.pathname);
    });
    await page.setViewportSize({width,height:840});
    await page.goto(path+"#show/full/1");
    const article=page.locator("article"),lab=page.locator("[data-lab]");
    await expect(article.getByRole("heading",{level:1})).toHaveText(fullLesson[0].title);
    if(width===375)await page.getByLabel("Colour theme").selectOption("Night");
    for(const q of fullLesson){
      await expect(article.getByRole("heading",{level:1})).toHaveText(q.title);
      await expect(lab).toHaveAttribute("data-lab",q.model);
      const check=button(article,"Check");
      await check.click();
      await expect(article.locator("[data-correct=false]")).toHaveCount(1);
      if(q.choices){
        const answers=article.getByRole("group",{name:"Answer cards"}).getByRole("button");
        for(const opt of q.answer.split("|"))await answers.nth(q.choices.indexOf(opt)).click();
      }else{
        const inputs=article.getByRole("textbox");
        const vals=q.answer.split(",");
        for(const [i,v] of vals.entries())await inputs.nth(i).fill(v);
      }
      await check.click();
      await expect(article.locator("[data-correct=true]")).toHaveCount(1);
      if(q.n<groups.at(-1)!.start)await article.locator("summary").first().click();
      await expect(lab.getByRole("img").first()).toBeVisible();
      await button(lab,"Check model").click();
      await expect(button(lab,"Hide result")).toBeVisible();
      await button(page,"All").click();
      await expect(article.locator("[data-working] p")).toHaveCount(q.steps.length);
      await fits(page);
      if(q.n<fullLesson.length)await button(page,"Next →").click();
    }
    await button(page,"Finish →").click();
    await expect(page.getByRole("dialog")).toContainText(fullLesson.length+" correct from "+fullLesson.length+" attempted");
    if(deck.homework.includes("~"))await expect(page.getByRole("dialog").locator(".katex").first()).toBeVisible();
    expect(errors).toEqual([]);
  });

  test(title+"from Interactive Lessons to the reader, Practice and A4",async({page})=>{
    await page.goto("/lessons#0606/"+chapter);
    const link=page.getByRole("link",{name:section+" "+name,exact:true});
    await expect(link).toHaveAttribute("href",path+"#contents");
    await link.click();
    await expect(page.getByLabel("Colour theme")).toBeVisible();
    await page.goto(reader+"#notes");
    await expect(page.getByRole("link",{name:name+" · Start 60 min lesson →",exact:true})).toHaveAttribute("href",path+"#show/60");
    await expect(page.locator("#practice h3").first()).toHaveText(practiceTitle);
    await page.goto(reader+"?view=revision");
    await expect(page.locator("article").first()).toBeVisible();
    const pdf=await page.pdf({format:"A4",preferCSSPageSize:true});
    expect(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
  });

  test(title+"all worked solutions without JavaScript",async({browser,baseURL})=>{
    const ctx=await browser.newContext({baseURL,javaScriptEnabled:false,viewport:{width:375,height:840}});
    await localOnly(ctx,baseURL);
    const page=await ctx.newPage();
    await page.goto(path);
    await expect(page.getByRole("heading",{level:1,name,exact:true})).toBeVisible();
    const worked=page.locator("main details");
    await expect(worked).toHaveCount(fullLesson.length);
    for(const q of fullLesson){
      const solution=worked.nth(q.n-1);
      await solution.locator("summary").click();
      await expect(solution.locator("p")).toHaveCount(q.steps.length);
      await expect(solution.locator("p").last()).toBeVisible();
    }
    await fits(page);
    await ctx.close();
  });

  test(title+"book, independent theme, saved position and timed route",async({page})=>{
    await page.goto(entry);
    await page.evaluate(()=>localStorage.setItem("arena.public.0580.theme","Night"));
    await page.getByLabel("Colour theme").selectOption("Linen");
    const nav=page.getByRole("navigation",{name:"Chapters"});
    await nav.getByRole("link",{name:chapter+" · "+book.chapters[chapter],exact:true}).click();
    const item=page.getByRole("link",{name:section+" "+name,exact:true});
    await item.click();
    await expect(item).toHaveAttribute("aria-current","page");
    await expect(page.getByLabel("Colour theme")).toHaveValue("Linen");
    await expect(page.locator("main")).toContainText("0606");
    await expect(page.locator("main")).not.toContainText("0580");
    for(const [i,g] of groups.entries()){
      await page.getByRole("combobox",{name:"Section",exact:true}).selectOption(String(i));
      await expect(page.getByRole("link",{name:"Practice",exact:true})).toHaveAttribute("href",readingLinks(deck,g).reader+"#practice");
    }
    await button(page,"Start lesson →").click();
    await expect(page.locator("article")).toContainText(hour.length+" selected · "+fullLesson.length+" total");
    if(deck.hook.includes("~"))await expect(page.locator("article .katex").first()).toBeVisible();
    await button(page,"60 min plan").click();
    await expect(page.getByRole("dialog")).toContainText((60-groups.at(-1)!.min)+"–60");
    if(groups.some(g=>g.aim.includes("~")))await expect(page.getByRole("dialog").locator(".katex").first()).toBeVisible();
    await button(page,"Close").click();
    for(const n of hour){
      await button(page,n===hour[0]?"Start lesson →":"Next →").click();
      await expect(page.getByRole("heading",{level:1})).toHaveText(fullLesson[n-1].title);
      if(n===hour[1])await button(page,"Bookmark question").click();
    }
    await button(page,"Finish →").click();
    await button(page.getByRole("dialog"),"Retry exit").click();
    const exit=groups.at(-1)!.start;
    await expect(page).toHaveURL(new RegExp(path+"#show/60/"+exit+"$"));
    await page.goto(path+"#contents");
    await page.reload();
    await expect(page.getByText("Resume 60 min · Question "+exit,{exact:false})).toBeVisible();
    await button(page,"Saved (1)").click();
    await expect(button(page,"Bookmark question "+hour[1])).toHaveAttribute("aria-pressed","true");
    expect(await page.evaluate(()=>localStorage.getItem("arena.public.0580.theme"))).toBe("Night");
  });

  test(title+"touchscreen, lab instructions, edits and reset",async({browser,baseURL})=>{
    const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:1366,height:768}});
    await localOnly(ctx,baseURL);
    const page=await ctx.newPage(),lab=page.locator("[data-lab]");
    for(const [n,values,expected] of edits){
      const q=fullLesson[n-1];
      await page.goto(path+"#show/full/"+n);
      await expect(lab).toHaveAttribute("data-lab",q.model);
      await expect(lab.getByRole("img").first()).toHaveAccessibleName(/.+/);
      await button(lab,"Lab guide").tap();
      await expect(page.getByRole("dialog")).toContainText("Explain");
      await button(page,"Close").tap();
      if(q.model==="amPair"||q.model==="amBounds"){
        const direction=lab.getByRole("slider").nth(3);
        await button(lab,"Turn over").tap();
        await expect(direction).toHaveValue(String(1-q.seed[3]));
        await button(lab,"Reset").tap();
      }
      await button(lab,"Edit").tap();
      const fields=lab.getByRole("spinbutton");
      await expect(fields).toHaveCount(values.length);
      for(const [i,v] of values.entries())await fields.nth(i).fill(String(v));
      await button(lab,"Apply").tap();
      await button(lab,"Check model").tap();
      await expect(lab).toContainText(expected);
      await button(lab,"Reset").tap();
      for(const [i,v] of q.seed.entries())await expect(lab.getByRole("slider").nth(i)).toHaveValue(String(v));
      await fits(page);
    }
    await ctx.close();
  });
}

checkAdditional(amTurningDeck,"Complete the square and interpret the turning point",[
  [1,[4,10,1],/Net area · 196/],
  [4,[1,-10,7,5],/both give −18/],
  [8,[1,3,2,1,2],/Maximum 3 at x = 1.+height is -5/],
  [22,[4,1,1,0,3,2],/minimum is 1 and the maximum is 10/],
  [26,[4,16,1,1,2,0.5],/minimum is 9.75 and the maximum is 13.75/]
]);

checkAdditional(amRangeDeck,"Compare the vertex and endpoints on a closed interval",[
  [1,[-1,-8,2,0,1],/Crosses at x = -3 and 1/],
  [17,[2,1,1,0,2,2,1,1],/range \[1, 5\)/],
  [19,[-1,-2,3,0,0,1,0,0],/range \[-2, 10\]/],
  [24,[0,9,1,1,0,2,1],/give \{5, 8, 9\}/]
]);

test("0606 2.2 touch controls reveal intercepts, retain a shared height and separate integer stops",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:824}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amRangeDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amRangeDeck.fullLesson[n-1].title);
  };
  await visit(3);
  await button(lab,"Show intercepts").tap();
  await expect(lab).toContainText("Crosses at x = -1 and 3");
  await button(lab,"Turn over").tap();
  await expect(lab).toContainText("No x-intercept");
  await visit(17);
  const graph=lab.getByRole("img").first();
  await expect(graph).toHaveAccessibleName(/range \[1, 5\]/);
  await button(lab,"Exclude left end").tap();
  await expect(graph).toHaveAccessibleName(/range \[1, 5\)/);
  await button(lab,"Include right end").tap();
  await expect(graph).toHaveAccessibleName(/range \[1, 5\]/);
  await visit(24);
  const marks=graph.locator("[data-reading]");
  await expect(marks).toHaveCount(4);
  const heights=await marks.evaluateAll(items=>items.map(el=>{
    const box=el.getBoundingClientRect();
    return {value:el.getAttribute("data-reading"),top:box.top,bottom:box.bottom};
  }));
  expect(heights.map(h=>h.value)).toEqual(["2","3","6","11"]);
  expect(heights.slice(1).every((h,i)=>h.bottom<heights[i].top)).toBe(true);
  await visit(25);
  await button(lab,"Integer inputs").tap();
  await expect(graph).toHaveAccessibleName(/give \{5, 8, 9\}/);
  await expect(lab.locator("tbody tr")).toHaveCount(5);
  await button(lab,"All real inputs").tap();
  await expect(graph).toHaveAccessibleName(/range \[5, 9\]/);
  await fits(page);
  await ctx.close();
});

checkAdditional(amDiscriminantDeck,"Use the discriminant to distinguish root cases",[
  [1,[2,-5,3],/D = 1\. Two distinct real roots/],
  [12,[0,5,6.25],/D = 0\. Two equal real roots/],
  [21,[0,-6,3],/Linear equation\. One solution\. x = 0\.5/],
  [23,[1,2,-2,-3],/D = 108\. Two distinct real roots/]
]);

test("0606 2.3a touch experiments merge, separate and preserve zeros",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:824}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),roots=lab.locator("[data-root]");
  const visit=async(n:number)=>{
    await page.goto(amDiscriminantDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amDiscriminantDeck.fullLesson[n-1].title);
  };
  await visit(1);
  await expect(roots).toHaveCount(2);
  await button(lab,"Reflect in y-axis").tap();
  await expect(roots.first()).toHaveAttribute("data-root","-5");
  await expect(roots.last()).toHaveAttribute("data-root","-1");
  await visit(11);
  await button(lab,"Zoom at the x-axis").tap();
  await expect(roots).toHaveCount(2);
  await button(lab,"Restore scale").tap();
  await visit(20);
  await button(lab,"Move to contact").tap();
  await expect(roots).toHaveCount(1);
  await expect(roots.first()).toHaveAttribute("data-root","-2.5");
  await button(lab,"Raise by 1").tap();
  await expect(roots).toHaveCount(0);
  await button(lab,"Lower by 1").tap();
  await button(lab,"Lower by 1").tap();
  await expect(roots).toHaveCount(2);
  await visit(24);
  await expect(roots).toHaveCount(2);
  const coords=()=>roots.evaluateAll(ns=>ns.map(node=>node.getAttribute("cx")));
  const before=await coords();
  await button(lab,"× 2").tap();
  expect(await coords()).toEqual(before);
  await button(lab,"× 0").tap();
  await expect(lab).toContainText("Every real input is a solution.");
  await expect(roots).toHaveCount(0);
  await fits(page);
  await ctx.close();
});

checkAdditional(amTangencyDeck,"Find a tangent in a family of parallel lines",[
  [2,[0,-1,4,2,2,1,1],/D = 1\. Two intersections\. x = 1 and 2/],
  [11,[0,1,2,4,-0.25,0],/D = 0\. Tangent at \(1.5, 5.75\)\. Tangent when k = -0.25/],
  [18,[0,0,0,-4,0,-4,0],/Tangent at \(−2, 4\)/],
  [24,[0,4,1,-4,-7,2,0],/D = 0\. Tangent at \(−2, 1\)/]
]);

test("0606 2.3b the line and its difference share inputs on a touchscreen",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),dots=lab.locator("[data-meet]");
  const visit=async(n:number)=>{
    await page.goto(amTangencyDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amTangencyDeck.fullLesson[n-1].title);
  };
  await visit(2);
  await expect(dots).toHaveCount(2);
  const positions=()=>dots.evaluateAll(ns=>ns.map(n=>[n.getAttribute("cx"),n.getAttribute("cy")]));
  const plotted=await positions();
  await button(lab,"Show difference").tap();
  expect(await positions()).toEqual(plotted.map(([x])=>[x,"134"]));
  await button(lab,"Show both graphs").tap();
  expect(await positions()).toEqual(plotted);
  await visit(14);
  await button(lab,"Move to tangency").tap();
  await expect(dots).toHaveCount(1);
  await expect(lab.getByRole("slider",{name:"Line intercept k"})).toHaveValue("-0.25");
  await button(lab,"Raise line").tap();
  await expect(dots).toHaveCount(2);
  await button(lab,"Lower line").tap();
  await button(lab,"Lower line").tap();
  await expect(dots).toHaveCount(0);
  await visit(21);
  await expect(lab).toContainText("Pivot (1, 0) · line intercept -2");
  await button(lab,"Increase gradient").tap();
  await button(lab,"Increase gradient").tap();
  await expect(lab).toContainText("Pivot (1, 0) · line intercept -4");
  await expect(dots).toHaveCount(1);
  await expect(dots.first()).toHaveAttribute("data-meet","2");
  await fits(page);
  await ctx.close();
});

checkAdditional(amSolvingDeck,"Use a suitable method to solve a quadratic",[
  [1,[3,-5,2,1,1],/x = -1\/2 or 5\/3\. At x = 5\/3 the product is 0/],
  [7,[-1.5,2.75,1],/x = \(-3±√11\)\/2/],
  [14,[2,1,7,-3,1],/D = 25\. x = 1\/2 or 3/],
  [25,[2,1,4,7,1],/D = 72\. x = \(2±3√2\)\/2/]
]);

test("0606 2.4 touch checks of the zero product, both signs and calculator view",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amSolvingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amSolvingDeck.fullLesson[n-1].title);
  };
  await visit(4);
  await button(lab,"First root").tap();
  await expect(lab.locator("caption")).toHaveText("Substitute x = 5/3");
  await expect(lab.locator("td")).toHaveText(["0","13/3","0"]);
  await button(lab,"Second root").tap();
  await expect(lab.locator("td")).toHaveText(["-13/2","0","0"]);
  await button(lab,"Test zero").tap();
  await expect(lab.locator("td")).toHaveText(["-5","1","-5"]);
  await visit(10);
  const dots=lab.locator("svg[role=img] circle");
  await expect(dots).toHaveCount(0);
  await button(lab,"Target 0").tap();
  await expect(dots).toHaveCount(1);
  await button(lab,"Target 4").tap();
  await expect(dots).toHaveCount(2);
  await button(lab,"Target −1").tap();
  await expect(dots).toHaveCount(0);
  await visit(19);
  await button(lab,"Exact roots").tap();
  await expect(lab.locator("annotation").last()).toContainText("\\sqrt{15}");
  await button(lab,"Calculator view").tap();
  await expect(lab).toContainText("−2.29099 and 0.29099");
  await button(lab,"Hide roots").tap();
  await expect(lab).not.toContainText("decimal places");
  await fits(page);
  await ctx.close();
});

checkAdditional(amInequalitiesDeck,"Use two zeros to solve a quadratic inequality",[
  [4,[-4,3,1,0,1,0],/−4 ≤ x ≤ 3/],
  [17,[2,5,1,0,1,0],/2 − √5 ≤ x ≤ 2 \+ √5/],
  [25,[1,5,1,1,3,3,3],/\{1, 2, 3, 4, 5\}\. 5 integer solutions/]
]);

test("0606 2.5 changing endpoints, touching and filtering by touch",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amInequalitiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amInequalitiesDeck.fullLesson[n-1].title);
  };
  await visit(4);
  await expect(lab.locator("[data-inclusive=false]")).toHaveCount(2);
  await button(lab,"Choose ≤").tap();
  await expect(lab.locator("[data-inclusive=true]")).toHaveCount(2);
  await expect(lab.locator("td")).toHaveText(["0","-12","Yes"]);
  await button(lab,"Turn over").tap();
  await expect(lab.locator("td")).toHaveText(["0","12","No"]);
  await visit(17);
  const boundaries=lab.locator("[data-boundary]");
  await expect(boundaries).toHaveCount(1);
  await button(lab,"Target -1").tap();
  await expect(boundaries).toHaveCount(0);
  await button(lab,"Target 4").tap();
  await expect(boundaries).toHaveCount(2);
  await button(lab,"Target 0").tap();
  await button(lab,"Choose ≤").tap();
  await expect(boundaries).toHaveAttribute("data-inclusive","true");
  await expect(lab.getByRole("img")).toHaveAccessibleName(/x = 2\. At x = 2/);
  await visit(25);
  const allowed=lab.locator("[data-integer][data-allowed=true]");
  await expect(allowed).toHaveText(["2","3","4"]);
  await button(lab,"Choose ≥").tap();
  await expect(allowed).toHaveText(["1","2","3","4","5"]);
  await fits(page);
  await ctx.close();
});

checkAdditional(amExponentialDeck,"Read the asymptote and intercepts of an exponential graph",[
  [2,[1,2,1],/Base e\. At x = 2, y ≈ 7\.38906/],
  [9,[0,4],/h = 0\.01, chord gradient ≈ 0\.693153/],
  [13,[2,1,2,1,5,3],/Asymptote y = 5\. Intercept \(0, 3\)\. Increasing with y < 5/]
]);

test("0606 6.1a touch compares bases, zooms towards a tangent and tests a missing height",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amExponentialDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amExponentialDeck.fullLesson[n-1].title);
  };
  await visit(4);
  await expect(lab.locator("[data-base]")).toHaveCount(4);
  await button(lab,"One curve").tap();
  await expect(lab.locator("[data-base]")).toHaveCount(1);
  await button(lab,"Base ½").tap();
  await expect(lab.locator("td strong")).toHaveText("2");
  await button(lab,"Compare all").tap();
  await expect(lab.locator("[data-base]")).toHaveCount(4);
  await visit(7);
  await expect(lab.locator("td").last()).toHaveText("0.707107");
  await button(lab,"Base e").tap();
  await expect(lab.locator("td").last()).toHaveText("1.042191");
  await button(lab,"h = 0.01").tap();
  await expect(lab.locator("td").last()).toHaveText("1.000017");
  await button(lab,"Base ½").tap();
  await expect(lab.locator("td").last()).toHaveText("-0.693153");
  await visit(22);
  const crossing=lab.locator("[data-crossing]");
  await expect(crossing).toHaveCount(1);
  const right=Number(await crossing.getAttribute("cx"));
  expect(right).toBeGreaterThan(225);
  await button(lab,"Reverse n").tap();
  expect(Number(await crossing.getAttribute("cx"))).toBeCloseTo(450-right);
  await button(lab,"Test asymptote").tap();
  await expect(crossing).toHaveCount(0);
  await button(lab,"Test zero").tap();
  await expect(crossing).toHaveCount(1);
  await button(lab,"Reverse k").tap();
  await expect(crossing).toHaveCount(0);
  await fits(page);
  await ctx.close();
});

checkAdditional(amLogarithmsDeck,"Read a logarithm as a power",[
  [2,[3,1,0,-3,1],/logarithm of 1\/27 to base 9 is −3\/2/],
  [13,[0.5,4],/Both conditions hold\. The logarithm is approximately −2/],
  [20,[-1,1],/Stop\. The first input to ln must be positive/],
  [26,[0,1],/Reflected point \(1, 0\)/]
]);

test("0606 6.1b touch switches notation, tests the domain and reflects the exact input",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amLogarithmsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLogarithmsDeck.fullLesson[n-1].title);
  };
  await visit(7);
  const middle=lab.locator("[data-power-step='1'] text");
  await expect(middle).toHaveText(["3/2","27"]);
  await button(lab,"Read as a logarithm").tap();
  await expect(lab.locator("annotation")).toContainText("\\log_{9}");
  await button(lab,"Step left").tap();
  await expect(middle).toHaveText(["1","9"]);
  await button(lab,"Flip base").tap();
  await expect(middle).toHaveText(["1","1/9"]);
  await visit(12);
  await button(lab,"Base 1").tap();
  await expect(lab.locator("[data-valid=false]")).toHaveCount(2);
  await button(lab,"Base 0.5").tap();
  await button(lab,"Argument 4").tap();
  await expect(lab.locator("[data-valid=true]")).toHaveCount(2);
  await visit(25);
  const nodes=lab.locator("[data-step]");
  await expect(nodes).toHaveText(["−1","Undefined","—"]);
  await button(lab,"Reverse order").tap();
  await expect(nodes).toHaveText(["−1","0.36788","−1"]);
  await button(lab,"Try 0").tap();
  await expect(nodes).toHaveText(["0","1","0"]);
  await visit(26);
  const pair=lab.locator("[data-pair]");
  await expect(pair).toHaveCount(1);
  await button(lab,"Show reflection").tap();
  await expect(pair).toHaveCount(2);
  const [log,exp]=await pair.evaluateAll(ns=>ns.map(n=>[Number(n.getAttribute("cx")),Number(n.getAttribute("cy"))]));
  expect(log[0]+exp[1]).toBeCloseTo(358);
  expect(log[1]+exp[0]).toBeCloseTo(358);
  await button(lab,"Set t = 0").tap();
  await expect(lab.locator("td")).toHaveText(["0","1","1","0"]);
  await fits(page);
  await ctx.close();
});

checkAdditional(amLogGraphsDeck,"Locate the boundary and intercept of a logarithmic curve",[
  [6,[3,1,4,1,0,2],/Domain x < 4\/3.*Trial input excluded/],
  [15,[2,1,4,3,1,-1,1],/Marked point ≈ \(1\.8161, 3\)/],
  [20,[1,1,3,2,0,-2],/Marked point ≈ \(2\.6321, −2\)/]
]);

test("0606 6.1c touch experiments distinguish an excluded boundary from a zero",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amLogGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLogGraphsDeck.fullLesson[n-1].title);
  };
  await visit(5);
  await expect(lab.locator("[data-excluded]")).toHaveAttribute("data-excluded","2");
  await expect(lab.locator("td")).toHaveText(["2","0","Undefined"]);
  await expect(lab.locator("[data-asymptote]")).toHaveAttribute("data-asymptote","2");
  await expect(lab.locator("[data-zero]")).toHaveAttribute("data-zero","3");
  await visit(7);
  await button(lab,"Test zero").tap();
  await expect(lab.locator("td")).toHaveText(["0","4","1.3863"]);
  await button(lab,"Reverse k").tap();
  await expect(lab.locator("td")).toHaveText(["0","4","−1.3863"]);
  await button(lab,"Reverse a").tap();
  await expect(lab.locator("[data-zero]")).toHaveAttribute("data-zero","-1");
  await visit(15);
  await button(lab,"Hide original").tap();
  await expect(lab.locator("[data-original]")).toHaveCount(0);
  await button(lab,"Original height 0").tap();
  await expect(lab.locator("td")).toHaveText(["1","0","1","0"]);
  await button(lab,"Show original").tap();
  await expect(lab.locator("[data-original]")).toHaveCount(1);
  await visit(20);
  const trace=lab.locator("[data-trial]");
  await button(lab,"Height 0").tap();
  await expect(trace).toHaveAttribute("data-trial","0");
  await button(lab,"Height -1").tap();
  expect(Number(await trace.getAttribute("data-trial"))).toBeCloseTo((Math.exp(-1)-1)/2);
  await fits(page);
  await ctx.close();
});

checkAdditional(amLogLawsDeck,"Use the quotient law before evaluating",[
  [1,[2,3,-1.5,2],/Resulting exponent −4\.5/],
  [4,[2,0,4,2,1],/shortcut also agrees/],
  [16,[10,1,2,1,-3],/Powers of e, x and y respectively are 2, 1, −3/],
  [26,[2,-1,-3,0,3,5],/Both positive\. The equation holds/]
]);

test("0606 6.2a touch compares shortcuts, moves powers and rejects invalid equation roots",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amLogLawsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLogLawsDeck.fullLesson[n-1].title);
  };
  await visit(1);
  const index=lab.locator("[data-result]");
  await expect(index).toHaveAttribute("data-result","5");
  await button(lab,"Quotient").tap();
  await expect(index).toHaveAttribute("data-result","-1");
  await button(lab,"Power").tap();
  await button(lab,"Reverse q").tap();
  await expect(index).toHaveAttribute("data-result","-6");
  await visit(4);
  const values=lab.locator("tbody tr td:last-child");
  await expect(values).toHaveText(["2","2","2"]);
  await button(lab,"Subtract logs").tap();
  await expect(values).toHaveText(["0","0","Undefined"]);
  await button(lab,"Use natural logs").tap();
  await expect(lab.locator("annotation").first()).toContainText("\\ln");
  await visit(16);
  const bottom=lab.locator("[data-side='-1']");
  await expect(bottom.locator("[data-factor=y]")).toHaveCount(1);
  await button(lab,"Reverse y term").tap();
  await expect(bottom).toHaveText("1");
  await button(lab,"Reverse constant").tap();
  await expect(bottom.locator("[data-factor='10']")).toHaveCount(1);
  await visit(26);
  await expect(lab.locator("[data-solution=false]")).toContainText("Target met");
  await button(lab,"Try boundary").tap();
  await expect(lab.locator("[data-allowed=false]")).toHaveCount(1);
  await button(lab,"One step inside").tap();
  await expect(lab.locator("[data-allowed=true]")).toHaveCount(1);
  await expect(lab.locator("td")).toHaveText(["3","1","3","8"]);
  await fits(page);
  await ctx.close();
});

checkAdditional(amChangeBaseDeck,"Choose a shared base to compare two logarithms",[
  [1,[2,11,0,2],/Full inputs give 3\.459432\. Rounding first gives 3\.478261/],
  [12,[3,-2,3,0],/Exact logarithm −3\/2/],
  [18,[2,5,8,0],/Product ≈ 3\. Direct logarithm ≈ 3/],
  [22,[3,2,1,1,2],/One solution\. w ≈ 2, x ≈ 9\. Trial matches/]
]);

test("0606 6.2b touch changes calculator keys, exchanges powers and tests a cancelled coefficient",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amChangeBaseDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amChangeBaseDeck.fullLesson[n-1].title);
  };
  await visit(7);
  const full=lab.locator("tr").last().locator("td").first();
  await expect(full).toHaveText("3.459432");
  await button(lab,"Base ½").tap();
  await expect(full).toHaveText("3.459432");
  for(const marker of await lab.locator("[data-log]").all())expect(Number(await marker.getAttribute("cx"))).toBeLessThan(285);
  await button(lab,"lg").tap();
  await expect(full).toHaveText("3.459432");
  await visit(12);
  const dot=lab.locator("[data-exponents]");
  await expect(dot).toHaveAttribute("data-exponents","2,3");
  await button(lab,"Swap powers").tap();
  await expect(dot).toHaveAttribute("data-exponents","3,2");
  await button(lab,"Invert base").tap();
  await expect(lab).toContainText("slope −2/3");
  await button(lab,"Invert argument").tap();
  await expect(dot).toHaveAttribute("data-exponents","-3,-2");
  await visit(18);
  await button(lab,"Return to a").tap();
  await expect(lab.locator("td").last()).toHaveText("1");
  await button(lab,"Reverse second").tap();
  await expect(lab.locator("[data-direction]")).toHaveAttribute("data-direction","back");
  await button(lab,"Reverse second").tap();
  await button(lab,"Try b = 1").tap();
  await expect(lab.locator("td").nth(2)).toHaveText("Invalid");
  await visit(26);
  await expect(lab).toContainText("Lines coincide");
  await expect(lab.locator("[data-solved=true]")).toHaveCount(1);
  await button(lab,"Subtract terms").tap();
  await expect(lab.locator("[data-match]")).toHaveAttribute("data-match","0");
  await button(lab,"Test w = 0").tap();
  await expect(lab.locator("td")).toHaveText(["0","1","0"]);
  await fits(page);
  await ctx.close();
});

checkAdditional(amExpEquationsDeck,"Solve by rewriting two powers in one base",[
  [1,[3,1,3,3,-1],/One crossing\. x ≈ 3\. The common exponent is about 6/],
  [12,[4,5,-2,0,1,3],/Required power value ≈ 0\.4.*Solution x ≈ 0\.45814537/],
  [17,[18,6,2,2,-2],/meet at x ≈ −2\. The trial gives equality/],
  [22,[2,-10,9],/Two solutions\. x ≈ 0 or 2/]
]);

test("0606 6.3 touch checks crossings, the positive gate, an overtaking round and inadmissible roots",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amExpEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amExpEquationsDeck.fullLesson[n-1].title);
  };
  await visit(1);
  await expect(lab.locator("[data-crossing]")).toHaveAttribute("data-crossing","5");
  await button(lab,"Match slopes").tap();
  await expect(lab).toContainText("Parallel lines");
  await expect(lab.locator("[data-crossing]")).toHaveCount(0);
  await button(lab,"Reverse k").tap();
  await expect(lab.locator("[data-crossing]")).toHaveAttribute("data-crossing","-0.75");
  await visit(12);
  await button(lab,"T = d").tap();
  await expect(lab.locator("[data-positive]")).toHaveAttribute("data-positive","false");
  await expect(lab.locator("td").last()).toHaveText("None");
  await button(lab,"T = d + 1").tap();
  await button(lab,"Base 3").tap();
  await expect(lab.locator("td").last()).toHaveText("0");
  await visit(21);
  await expect(lab.locator("td")).toHaveText(["3","375","459"]);
  await button(lab,"Add one").tap();
  await expect(lab.locator("td")).toHaveText(["4","1875","1377"]);
  await button(lab,"Match rates").tap();
  await button(lab,"Match starts").tap();
  await expect(lab.locator("[data-equal]")).toHaveAttribute("data-equal","true");
  await visit(22);
  await expect(lab.locator("[data-accepted=true]")).toHaveCount(2);
  await button(lab,"Base ½").tap();
  await expect(lab.locator("td")).toHaveText(["2","−1","4","−2"]);
  await button(lab,"Reflect roots").tap();
  await expect(lab.locator("[data-accepted=false]")).toHaveCount(2);
  await button(lab,"Set q = 0").tap();
  await expect(lab.locator("td")).toHaveText(["−6","Reject","0","Reject"]);
  await fits(page);
  await ctx.close();
});

checkAdditional(amStraightLinesDeck,"Find an equation of a straight line",[
  [1,[4,-3,-6,3,6],/Gradient 4\/3.*gives -6, so it lies on the line/],
  [7,[-4,6,2,-3,1],/Run -6, rise 9\. Gradient -3\/2\. Vertical intercept 0/],
  [17,[45,-6,8,0],/Trial after emptying.*Target reached at t = 15\/2 min/],
  [22,[2,-1,-5,1,3,-1],/Intersection \(-16\/7, 3\/7\)/]
]);

test("0606 7.1 touch tests a point, reverses a run, stops the pump and moves an intersection",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amStraightLinesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amStraightLinesDeck.fullLesson[n-1].title);
  };
  await visit(1);
  const dot=lab.locator("[data-fits]");
  await expect(dot).toHaveAttribute("data-fits","true");
  await button(lab,"Test x = 0").tap();
  await expect(dot).toHaveAttribute("data-fits","false");
  await button(lab,"Test y = 0").tap();
  await button(lab,"Set C = 0").tap();
  await button(lab,"Make vertical").tap();
  await expect(dot).toHaveAttribute("data-fits","true");
  await expect(lab.locator("td")).toHaveText(["Vertical","0","Whole axis"]);
  await visit(7);
  await button(lab,"Reverse points").tap();
  await expect(lab.locator("[data-step]")).toHaveAttribute("data-step","-8,-12");
  await button(lab,"Match x").tap();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/Vertical line/);
  await button(lab,"Match y").tap();
  await expect(lab).toContainText("One distinct point");
  await visit(19);
  await expect(lab.locator("[data-time]")).toHaveAttribute("data-time","7.5");
  await expect(lab).toContainText("emptied before 9 min");
  await button(lab,"Reverse pump").tap();
  await expect(lab.locator("[data-volume]")).toHaveAttribute("data-volume","99");
  await expect(lab.locator("[data-time]")).toHaveCount(0);
  await button(lab,"At 12 min").tap();
  await expect(lab.locator("[data-volume]")).toHaveAttribute("data-volume","117");
  await visit(22);
  const meet=lab.locator("[data-meeting]");
  await expect(meet).toHaveAttribute("data-meeting","(3, 5)");
  await button(lab,"First vertical").tap();
  await expect(meet).toHaveAttribute("data-meeting","(1/2, 15/2)");
  await button(lab,"Second horizontal").tap();
  await button(lab,"Second constant +1").tap();
  await expect(meet).toHaveAttribute("data-meeting","(1/2, 9)");
  await button(lab,"Edit").tap();
  const controls=lab.getByRole("spinbutton");
  for(const [i,v] of [-5,-4,-12,-1,-1,-12].entries())await controls.nth(i).fill(String(v));
  await button(lab,"Apply").tap();
  await expect(meet).toHaveAttribute("data-meeting","(-36, 48)");
  const visible=await meet.evaluate(marker=>{
    const box=(marker as SVGGraphicsElement).getBBox();
    const clip=marker.closest("svg")!.querySelector<SVGRectElement>("clipPath rect")!.getBBox();
    return box.x>=clip.x&&box.y>=clip.y&&box.x+box.width<=clip.x+clip.width&&box.y+box.height<=clip.y+clip.height;
  });
  expect(visible).toBe(true);
  await button(lab,"Edit").tap();
  for(const [i,v] of [-5,-4,12,-4,-3,-12].entries())await controls.nth(i).fill(String(v));
  await button(lab,"Apply").tap();
  await expect(meet).toHaveAttribute("data-meeting","(84, -108)");
  await expect(lab.locator("svg text").filter({hasText:"-120"})).toHaveCount(1);
  const leftMargin=await lab.getByRole("img").evaluate(svg=>Math.min(
    ...Array.from(svg.querySelectorAll("text"),t=>t.getBoundingClientRect().left-svg.getBoundingClientRect().left)));
  expect(leftMargin).toBeGreaterThan(0);
  await fits(page);
  await ctx.close();
});

checkAdditional(amParallelsDeck,"Find and use a parallel line",[
  [1,[3,4,6,4,-3,1,0],/Perpendicular lines\. Gradient product -1/],
  [6,[5,-3,1],/New run 3, new rise 5\. Gradient 5\/3\. A right angle/],
  [11,[4,1,5,4,-2,1],/Perpendicular through \(4, -2\)\. Gradient 1\/4\. Vertical intercept -3/],
  [21,[-4,-2,0,6,2,-2],/Perpendicular bisector\. PA squared = 40, PB squared = 40/]
]);

test("0606 7.2 touch compares equations, turns a step, anchors a line and slides a perpendicular",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amParallelsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amParallelsDeck.fullLesson[n-1].title);
  };
  await visit(1);
  const result=lab.locator("[data-relation]"),angle=lab.locator("[data-right]");
  await expect(result).toHaveAttribute("data-relation","Distinct parallel lines");
  await button(lab,"Both through O").tap();
  await expect(result).toHaveAttribute("data-relation","Same line");
  await button(lab,"Turn second 90°").tap();
  await expect(angle).toHaveCount(1);
  await expect(result).toHaveAttribute("data-relation","Perpendicular lines");
  await visit(6);
  await button(lab,"180°").tap();
  await expect(angle).toHaveCount(0);
  await expect(lab.locator("tbody tr").last().locator("td")).toHaveText(["-4","-3","3/4"]);
  await button(lab,"270°").tap();
  await expect(angle).toHaveCount(1);
  await expect(lab.locator("tbody tr").last().locator("td")).toHaveText(["3","-4","-4/3"]);
  await visit(13);
  await expect(lab).toContainText("The two lines coincide");
  await button(lab,"Perpendicular").tap();
  await expect(lab).toContainText("Foot of perpendicular (3, -5)");
  await button(lab,"P on y-axis").tap();
  await expect(lab.locator("[data-anchor]")).toHaveAttribute("data-anchor","0,-5");
  await expect(angle).toHaveCount(1);
  await visit(21);
  await expect(lab.locator("td")).toHaveText(["25","65"]);
  await button(lab,"Midpoint").tap();
  await expect(lab).toContainText("F (2, 1) · P (0, 5)");
  await expect(lab.locator("td")).toHaveText(["40","40"]);
  await button(lab,"Reflect P in AB").tap();
  await expect(lab).toContainText("F (2, 1) · P (4, -3)");
  await expect(lab.locator("[data-equal]")).toHaveAttribute("data-equal","true");
  await button(lab,"Quarter point").tap();
  await expect(lab.locator("[data-equal]")).toHaveAttribute("data-equal","false");
  await fits(page);
  await ctx.close();
});

checkAdditional(amMidpointsDeck,"Find a distance from two points",[
  [1,[-3,-2,1,6,1,1],/Signed changes \(4, 8\)\. AB squared = 80\. Midpoint \(-1, 2\)/],
  [7,[2,-1,-1.5,2.5,2],/Required endpoint \(-5, 6\).*It matches M/],
  [11,[3,4,6,0,-6],/y = -2\. One point\. The line touches the circle/],
  [22,[-5,0,1,2,-3,4,0,1],/Squared distances from C are 20 and 20\. The bisector is a symmetry axis/]
]);

test("0606 7.3a touch checks midpoint recovery, both circle cuts and the reflected vertex",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amMidpointsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amMidpointsDeck.fullLesson[n-1].title);
  };
  await visit(1);
  await button(lab,"Swap corner").tap();
  await expect(lab.locator("[data-square]")).toHaveAttribute("data-square","100");
  await button(lab,"Mark midpoint").tap();
  await expect(lab).toContainText("Midpoint (0, 2)");
  await button(lab,"Match heights").tap();
  await expect(lab.locator("[data-square]")).toHaveAttribute("data-square","64");
  await visit(7);
  await button(lab,"2 steps").tap();
  await expect(lab.locator("td")).toHaveText(["(9, -4)","(2, 1)"]);
  await expect(lab.locator("[data-match]")).toHaveAttribute("data-match","true");
  await button(lab,"3 steps").tap();
  await expect(lab.locator("[data-match]")).toHaveAttribute("data-match","false");
  await visit(11);
  const hits=lab.locator("[data-hit]");
  await expect(hits).toHaveCount(2);
  await button(lab,"Touch circle").tap();
  await expect(hits).toHaveCount(1);
  await button(lab,"Outside circle").tap();
  await expect(hits).toHaveCount(0);
  await button(lab,"Through centre").tap();
  await button(lab,"Vertical line").tap();
  await expect(hits).toHaveCount(2);
  await expect(lab).toContainText("x = 2");
  await visit(22);
  await expect(lab.locator("[data-axis]")).toHaveAttribute("data-axis","true");
  await button(lab,"Show reflection").tap();
  await expect(lab.locator("[data-image]")).toHaveAttribute("data-image","C");
  await button(lab,"Base BC").tap();
  await expect(lab.locator("[data-image]")).toHaveAttribute("data-image","A");
  await expect(lab.locator("[data-axis]")).toHaveAttribute("data-axis","false");
  await visit(26);
  await expect(lab).toContainText("Collinear points · no triangle");
  await expect(lab.locator("[data-axis]")).toHaveAttribute("data-axis","false");
  await fits(page);
  await ctx.close();
});

checkAdditional(amPolygonsDeck,"Find an intercept and use it in an area",[
  [1,[-4,5,10],/Intercepts -5\/2 and 2\. Area 5\/2 square units/],
  [11,[-2,-3,2,-1,0,3,2,1,2],/Square\. Constructed D \(-4, 1\)\. Midpoints AC \(-1, 0\) and BD \(-1, 0\)/],
  [18,[1,2,9,5,-6,8,1],/Perpendicular height 6\. Area 42\./],
  [22,[4,4,6,-3,3],/Grid area 36\. Actual area 324 m²\. Full boundary 90 m/]
]);

test("0606 7.3b touch checks reflections, a constructed vertex, sliding sides and a changed scale",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amPolygonsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amPolygonsDeck.fullLesson[n-1].title);
  };
  const area=lab.locator("[data-area]");
  await visit(1);
  await button(lab,"Reflect in y-axis").tap();
  await expect(lab).toContainText("x-intercept -6");
  await expect(area).toHaveAttribute("data-area","27");
  await button(lab,"Reflect in x-axis").tap();
  await expect(lab).toContainText("y-intercept -9");
  await button(lab,"Set constant to zero").tap();
  await expect(area).toHaveCount(0);
  await expect(lab).toContainText("No triangle");
  await visit(7);
  await expect(lab.locator("caption")).toHaveText("Not a parallelogram");
  await button(lab,"Complete ABCD").tap();
  await expect(lab.locator("caption")).toHaveText("Parallelogram");
  await expect(lab).toContainText("D (0, -4)");
  await button(lab,"Sides").tap();
  await expect(lab.locator("tbody tr")).toHaveCount(4);
  await button(lab,"Diagonals").tap();
  await expect(lab.locator("tbody tr")).toHaveCount(2);
  await visit(18);
  await expect(area).toHaveAttribute("data-area","32");
  await button(lab,"Align starts").tap();
  await button(lab,"Vertical bases").tap();
  await expect(area).toHaveAttribute("data-area","32");
  await button(lab,"Match lengths").tap();
  await expect(area).toHaveAttribute("data-area","40");
  await button(lab,"Triangle").tap();
  await expect(area).toHaveAttribute("data-area","20");
  await visit(30);
  await button(lab,"Reflect peak or notch").tap();
  await expect(lab).toContainText("Actual area 540 m². Full boundary 90 m.");
  await button(lab,"Use unit scale").tap();
  await expect(lab).toContainText("Actual area 60 m². Full boundary 30 m.");
  await button(lab,"Flatten edge").tap();
  await expect(lab).toContainText("Actual area 48 m². Full boundary 28 m.");
  await fits(page);
  await ctx.close();
});

checkAdditional(amLinearisingDeck,"Linearise a reciprocal model",[
  [3,[8,-2,3,4,0],/Gradient -2\. Line intercept 3\. Plotted point \(2, -1\)/],
  [12,[4,8,3,1,1,0],/Gradient -3\. Line intercept 2\. Plotted point \(-1, 5\)/],
  [20,[-5,8,2,2,1],/Gradient -5\. Line intercept 8\. Selected x has no real y/],
  [23,[2,-3,1,2,2],/Gradient 2\. Line intercept -3\. Plotted point \(4, 5\)/]
]);

test("0606 7.4a touch follows a row through log changes, restricted roots and opposite inputs",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amLinearisingDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLinearisingDeck.fullLesson[n-1].title);
  };
  const plot=lab.locator("[data-plot]"),dot=lab.locator("[data-row]");
  const row=(n:number)=>lab.locator("tbody tr").nth(n-1);
  await visit(3);
  await button(lab,"lg y only").tap();
  await expect(plot).toHaveAttribute("data-plot","relation");
  await button(lab,"Base 2").tap();
  await expect(plot).toHaveAttribute("data-plot","line");
  await expect(row(1).locator("td")).toHaveText(["16","-1","4"]);
  await button(lab,"Use reciprocal of A").tap();
  await expect(row(1).locator("td")).toHaveText(["1","-1","0"]);
  await visit(12);
  await button(lab,"Use reciprocal of b").tap();
  await expect(row(3).locator("td")).toHaveText(["0.5","1","-1"]);
  await row(1).getByRole("button").tap();
  await expect(dot).toHaveAttribute("data-row","1");
  await expect(row(1).locator("td")).toHaveText(["32","-1","5"]);
  await visit(20);
  await button(lab,"Both axes").tap();
  await expect(lab.locator("[data-extension]")).toHaveAttribute("data-extension","2");
  await expect(row(3).locator("td")).toHaveText(["-0.125","0.5","-0.5"]);
  await button(lab,"Square root").tap();
  await expect(dot).toHaveCount(0);
  await expect(lab).toContainText("No real y at x = 2");
  await button(lab,"Cube").tap();
  await expect(dot).toHaveCount(1);
  await visit(24);
  const centre=await dot.getAttribute("cx");
  await button(lab,"Opposite input").tap();
  await expect(dot).toHaveAttribute("data-row","2");
  await expect(dot).toHaveAttribute("cx",centre!);
  await button(lab,"Original").tap();
  await expect(dot).not.toHaveAttribute("cx",centre!);
  await row(7).getByRole("button").tap();
  await expect(dot).toHaveCount(0);
  await expect(row(7).locator("td")).toHaveText(["—","3","—"]);
  await fits(page);
  await ctx.close();
});

checkAdditional(amRecoveryDeck,"Undo a vertical transformation",[
  [1,[1,5,5,-1,0,2],/Gradient -3\/2\. Intercept 13\/2\. At X = 0, Y = 13\/2\. One original pair/],
  [6,[0,3,3,-3,1,2,2],/Gradient -2\. Intercept 3\. At X = 1, Y = 1\. One original pair/],
  [12,[-2,6,2,2,0,0,2],/Gradient -1\. Intercept 4\. At X = 0, Y = 4\. One original pair/],
  [19,[-1,3,1,7,0,0,2],/Gradient 2\. Intercept 5\. At X = 0, Y = 5\. Two original pairs/],
  [24,[1,8,4,5,9,2],/Gradient -1\. Intercept 9\. At X = 9, Y = 0\. No original pair/]
]);

test("0606 7.4b touch restores log bases, sign branches and both sides of a strict endpoint",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amRecoveryDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amRecoveryDeck.fullLesson[n-1].title);
  };
  const trial=lab.locator("tbody tr").last().locator("td");
  const count=lab.locator("[data-pairs]");
  await visit(1);
  await button(lab,"Substitute axes").tap();
  await expect(lab).toContainText("Gradient 3/2 · intercept 4");
  await button(lab,"Recover y").tap();
  await button(lab,"Test P").tap();
  await expect(lab).toContainText("Test X = -2 · Y = 1");
  await button(lab,"Test Q").tap();
  await expect(lab).toContainText("Test X = 4 · Y = 10");
  await visit(5);
  await expect(lab).toContainText("Vertical line. No finite gradient.");
  await expect(count).toHaveCount(0);
  await visit(6);
  await button(lab,"Recover y").tap();
  await expect(trial).toHaveText("(1, 10)");
  await button(lab,"Base 2").tap();
  await expect(trial).toHaveText("(1, 2)");
  await visit(12);
  await button(lab,"Recover y").tap();
  await expect(trial).toHaveText("(0, 8)");
  await visit(19);
  await button(lab,"Recover y").tap();
  await expect(count).toHaveAttribute("data-pairs","2");
  await button(lab,"Non-positive y").tap();
  await expect(trial).toHaveText("(-1, -3)");
  await button(lab,"Non-negative y").tap();
  await expect(trial).toHaveText("(-1, 3)");
  await visit(24);
  await button(lab,"Recover y").tap();
  await expect(lab.locator("[data-excluded]")).toHaveCount(1);
  await expect(trial).toHaveText("None");
  await button(lab,"Test Q").tap();
  await expect(count).toHaveAttribute("data-pairs","2");
  await button(lab,"Test intercept").tap();
  await expect(count).toHaveAttribute("data-pairs","1");
  await fits(page);
  await ctx.close();
});

checkAdditional(amDataModelsDeck,"Fit and use a line in transformed coordinates",[
  [1,[2,1,4,2,0,2,216,1],/Gradient -8\. Intercept 9\. Interpolation\. Estimated x = 2\.66667/],
  [6,[3,1,4,2,0,3,10,1,0],/Gradient 0\.5\. Intercept 2\. Interpolation\. Estimated x = 6\.25/],
  [12,[2,1,4,2,0,3,6,1,0],/Extrapolation\. Estimated x = 8/],
  [18,[2,1,4,2,0,18,0,0],/The fitted square is negative\. No real output/]
]);

test("0606 7.4c touch links original data, fitted pairs, changed observations and inverse estimates",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amDataModelsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amDataModelsDeck.fullLesson[n-1].title);
  };
  const row=(n:number)=>lab.locator("tbody tr").nth(n-1);
  const trial=lab.locator("[data-trial]");
  await visit(1);
  await expect(row(3).locator("td")).toHaveText(["3","64"]);
  await button(lab,"Transform").tap();
  await expect(row(3).locator("td")).toHaveText(["3","64","0.333333","4"]);
  await button(lab,"Fit line").tap();
  await expect(trial).toHaveAttribute("data-trial","Recorded input");
  await button(lab,"Estimate x").tap();
  await expect(lab).toContainText("Estimated x = 3.");
  await visit(7);
  await button(lab,"Fit line").tap();
  await expect(trial).toHaveAttribute("data-trial","Interpolation");
  await expect(lab).toContainText("Estimated y = 75.");
  await button(lab,"Base 2").tap();
  await button(lab,"Raise row 3 by 25%").tap();
  await expect(lab.locator("[data-gap]")).toHaveAttribute("data-gap","3");
  await expect(lab).toContainText("observed Y minus fitted Y = 0.321928");
  await row(3).getByRole("button").tap();
  await expect(lab).toContainText("Gradient 2.16096");
  await expect(lab.locator("[data-gap]")).toHaveCount(2);
  await button(lab,"Restore row 3").tap();
  await expect(lab.locator("[data-gap]")).toHaveCount(0);
  await row(1).getByRole("button").tap();
  await expect(lab).toContainText("Choose two different rows.");
  await expect(lab.locator("[data-fit]")).toHaveCount(0);
  await visit(15);
  await button(lab,"Fit line").tap();
  await expect(trial).toHaveAttribute("data-trial","Extrapolation");
  await button(lab,"Base e").tap();
  await expect(lab).toContainText("Estimated x = 8.");
  await visit(21);
  await button(lab,"Fit line").tap();
  await expect(trial).toHaveCount(0);
  await expect(lab).toContainText("No real output.");
  await button(lab,"Estimate x").tap();
  await expect(lab).toContainText("Estimated x = 15.");
  await fits(page);
  await ctx.close();
});

checkAdditional(amLinearModulusDeck,"Solve a modulus equation and check its candidates",[
  [1,[-3,4,2.5,1],/At x = 2.5, the line gives -3.5 and the modulus gives 3.5. Vertex at \(4\/3, 0\)/],
  [6,[3,1,7,1],/x = -8\/3 or x = 2\./],
  [11,[1,3,2,0,2],/x = 3\. Reject any candidate with a negative right side/],
  [17,[2,-3,-2,3,2],/Every real x\./]
]);

test("0606 4.1a touch reveals reflected points, candidate signs, shared arms and opposite values",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amLinearModulusDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLinearModulusDeck.fullLesson[n-1].title);
  };
  const dots=lab.locator("[data-solution]");
  await visit(1);
  const value=lab.locator("tbody tr").nth(1).locator("td").last();
  await expect(value).toHaveText("?");
  await button(lab,"Reflect").tap();
  await expect(value).toHaveText("8");
  await expect(lab.locator("[data-reflection]")).toHaveCount(3);
  await button(lab,"Modulus only").tap();
  await expect(lab.locator("[data-reflection]")).toHaveCount(0);
  await expect(lab).toContainText("Vertex at (5/3, 0)");
  await visit(6);
  await button(lab,"Mark solutions").tap();
  await expect(dots).toHaveCount(2);
  await button(lab,"At zero").tap();
  await expect(dots).toHaveAttribute("data-solution","2/3");
  await button(lab,"Below zero").tap();
  await expect(lab).toContainText("No real solution.");
  await expect(dots).toHaveCount(0);
  await button(lab,"Above zero").tap();
  await expect(dots).toHaveCount(2);
  await visit(13);
  await button(lab,"Sign cases").tap();
  await expect(lab.locator("[data-rejected]")).toHaveAttribute("data-rejected","2");
  await expect(dots).toHaveAttribute("data-solution","4");
  await expect(lab).toContainText("V = -1 · Reject");
  await visit(21);
  await button(lab,"Sign cases").tap();
  await expect(dots).toHaveCount(2);
  await expect(lab).toContainText("V = -1 · Keep");
  await button(lab,"Reverse slope").tap();
  await button(lab,"Negate constant").tap();
  await expect(lab).toContainText("x = 2 or x = 4.");
  await visit(22);
  await button(lab,"Mark solutions").tap();
  await expect(lab.locator("[data-shared]")).toHaveCount(1);
  await expect(lab).toContainText("x ≥ 2.");
  await button(lab,"Through origin").tap();
  await expect(lab.locator("[data-shared]")).toHaveCount(0);
  await expect(dots).toHaveAttribute("data-solution","1");
  await fits(page);
  await ctx.close();
});

checkAdditional(amQuadraticModulusDeck,"Use both signed levels of a quadratic modulus",[
  [1,[2,1,3,0,2.5,1],/At x = 2.5, q = -5 and .q. = 5. Turning point of q at \(3\/4, 9\/8\)/],
  [6,[2,0,-8,3,5,2],/q = 5 gives 2\. q = -5 gives 1\. In total · 3 distinct solutions/],
  [17,[1,1,0,-4,2,1],/q = 2 gives 0\. q = -2 gives 0\. In total · 0 distinct solutions/],
  [23,[1,0,0,-5,4,1,3,2],/In the interval · 2 distinct solutions/]
]);

test("0606 4.1b touch folds arcs, counts tangent roots and tests both endpoints",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amQuadraticModulusDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amQuadraticModulusDeck.fullLesson[n-1].title);
  };
  const dots=lab.locator("[data-root]"),cuts=lab.locator("[data-level]");
  await visit(1);
  await expect(lab.locator("tbody tr").nth(1).locator("td").last()).toHaveText("?");
  await button(lab,"Reflect").tap();
  await expect(lab.locator("[data-reflection]")).toHaveCount(3);
  await expect(lab.locator("tbody tr").nth(1).locator("td").last()).toHaveText("8");
  await button(lab,"Modulus only").tap();
  await expect(lab.locator("[data-curve=original]")).toHaveCount(0);
  await expect(lab.locator("[data-curve=folded]")).toHaveCount(1);
  await visit(6);
  await expect(cuts).toHaveCount(2);
  await button(lab,"Fold graph").tap();
  await expect(cuts).toHaveCount(1);
  await expect(dots).toHaveCount(4);
  await button(lab,"Exact roots").tap();
  await expect(lab).toContainText("q = -6 · discriminant 16");
  await visit(10);
  await expect(cuts).toHaveCount(1);
  await visit(15);
  await expect(lab).toContainText("A modulus cannot be negative.");
  await button(lab,"Exact roots").tap();
  await expect(dots).toHaveCount(0);
  await visit(21);
  await button(lab,"Exact roots").tap();
  await expect(dots).toHaveCount(4);
  await button(lab,"At turn").tap();
  await expect(lab).toContainText("Repeated root");
  await expect(dots).toHaveCount(3);
  await button(lab,"Above turn").tap();
  await expect(dots).toHaveCount(2);
  await button(lab,"Zero").tap();
  await expect(lab).toContainText("q = 0 · discriminant 40");
  await visit(23);
  await button(lab,"Mark roots").tap();
  await expect(dots).toHaveCount(3);
  await expect(lab.locator("[data-outside]")).toHaveAttribute("data-outside","-3");
  await button(lab,"Exact roots").tap();
  await expect(lab).toContainText("In the interval · 3 distinct solutions.");
  await fits(page);
  await ctx.close();
});

checkAdditional(amLinearBandsDeck,"Read the crossings and choose the inequality regions",[
  [1,[2,3,-1,10,0,2,2],/-4\/3 ≤ x ≤ 2\. At x = 2, included/],
  [11,[2,1,1,6,1,5,2],/Integers from -5 to 5 · -5, 3, 4, 5/],
  [16,[1,-2,3,-4,1,1,2],/x < 3\/2\. At x = 1, included/],
  [22,[2,1,1,3,-4,0,1,2],/x ≤ 2\/5 or x ≥ 6\. At x = 1, excluded/]
]);

test("0606 4.2a touch changes closed intervals to open rays, tests integer limits and shared arms",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amLinearBandsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLinearBandsDeck.fullLesson[n-1].title);
  };
  const shade=button(lab,"Shade x"),above=button(lab,"Greater than"),below=button(lab,"At most");
  const bands=lab.locator("[data-band]"),edges=lab.locator("[data-edge]");
  await visit(1);
  await button(lab,"Meetings").tap();
  await expect(lab).toContainText("Equal heights · x = -1 or x = 5.");
  await shade.tap();
  await expect(bands).toHaveCount(1);
  await expect(lab.locator("[data-closed=true]")).toHaveCount(2);
  await above.tap();
  await expect(lab.locator("[data-closed=false]")).toHaveCount(2);
  await expect(bands).toHaveCount(2);
  await expect(lab).toContainText("x < -1 or x > 5");
  await visit(4);
  await shade.tap();
  await expect(edges).toHaveAttribute("data-edge","2/3");
  await below.tap();
  await expect(lab).toContainText("x = 2/3");
  await expect(bands).toHaveCount(0);
  await expect(edges).toHaveAttribute("data-closed","true");
  await visit(12);
  await shade.tap();
  await expect(lab.locator("[data-kept=true]")).toHaveCount(4);
  await expect(lab).toContainText("4 accepted · -5, 3, 4, 5");
  await below.tap();
  await expect(lab.locator("[data-kept=true]")).toHaveCount(7);
  await visit(19);
  await shade.tap();
  await expect(lab).toContainText("x ≤ -3");
  await above.tap();
  await expect(lab).toContainText("x > -3");
  await visit(26);
  await shade.tap();
  await expect(lab).toContainText("All real x");
  await above.tap();
  await expect(lab).toContainText("No real x");
  await expect(bands).toHaveCount(0);
  await fits(page);
  await ctx.close();
});

checkAdditional(amQuadraticBandsDeck,"Use both signed levels of a quadratic modulus",[
  [1,[1,0,0,-5,4,0,1,2],/-3 ≤ x ≤ -1 or 1 ≤ x ≤ 3\. At x = 1, included/],
  [6,[1,0,0,-4,4,1,2],/x < -2√2 or x > 2√2\. 3 distinct equality points/],
  [16,[2,1,-1,-4,4,0,-1,2],/x = -1\. At x = -1, included/],
  [22,[1,0,-4,-1,4,1,6,1,2],/Integer solutions in range · 2, 6/]
]);

test("0606 4.2b touch compares both views, joins closed intervals at a turn and switches sampling domain",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  await page.goto(amQuadraticBandsDeck.reader+"#notes");
  for(const deck of [amQuadraticModulusDeck,amQuadraticBandsDeck]){
    await expect(page.getByRole("link",{name:deck.name+" · Start 60 min lesson →",exact:true})).toHaveAttribute("href",deck.path+"#show/60");
  }
  const visit=async(n:number)=>{
    await page.goto(amQuadraticBandsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amQuadraticBandsDeck.fullLesson[n-1].title);
  };
  const shade=button(lab,"Shade x"),above=button(lab,"Greater than"),below=button(lab,"At most");
  const bands=lab.locator("[data-band]"),edges=lab.locator("[data-edge]");
  await visit(1);
  await expect(lab.locator("[data-strip]")).toHaveCount(1);
  await expect(lab.locator("[data-height]")).toHaveCount(2);
  await button(lab,"Fold graph").tap();
  await expect(lab.locator("[data-height]")).toHaveCount(1);
  await expect(lab.locator("[data-equality]")).toHaveCount(4);
  await shade.tap();
  await expect(bands).toHaveCount(2);
  await expect(lab.locator("[data-closed=true]")).toHaveCount(4);
  await above.tap();
  await expect(lab.locator("[data-closed=false]")).toHaveCount(4);
  await expect(bands).toHaveCount(3);
  await visit(6);
  await shade.tap();
  await expect(lab.locator("tbody tr")).toHaveCount(5);
  await expect(lab.locator("tbody tr td:last-child")).toHaveText(["Reject","Keep","Reject","Keep","Reject"]);
  await visit(16);
  await shade.tap();
  await expect(edges).toHaveCount(3);
  await expect(lab).toContainText("At x = 0, included");
  await button(lab,"Below turn").tap();
  await expect(edges).toHaveCount(4);
  await button(lab,"Above turn").tap();
  await expect(edges).toHaveCount(2);
  await button(lab,"At turn").tap();
  await above.tap();
  await expect(lab).toContainText("At x = 0, excluded");
  await expect(bands).toHaveCount(2);
  await visit(19);
  await shade.tap();
  await expect(bands).toHaveCount(0);
  await expect(edges).toHaveCount(2);
  await visit(25);
  await shade.tap();
  await expect(lab.locator("[data-pass=true]")).toHaveCount(2);
  await button(lab,"Both signs").tap();
  await expect(lab.locator("[data-pass=true]")).toHaveCount(7);
  await button(lab,"From zero").tap();
  await below.tap();
  await expect(lab).toContainText("Integer solutions in range · 0, 1, 3, 4, 5");
  await fits(page);
  await ctx.close();
});

checkAdditional(amSubstitutionDeck,"Identify and reverse a quadratic substitution",[
  [1,[1,-5,4,0,2],/2 distinct u values\. 0 rejected\. 4 real solutions for x/],
  [6,[1,-4,0,2,2],/2 distinct u values\. 0 rejected\. 3 real solutions for x/],
  [11,[1,1,-6,2,2],/2 distinct u values\. 1 rejected\. 2 real solutions for x/],
  [17,[1,-4,4,3,5,2],/1 distinct u value\. 0 rejected\. 1 real solution for x/],
  [22,[1,-4,0,1,2],/2 distinct u values\. 1 rejected\. 1 real solution for x/]
]);

test("0606 4.3 touch changes the inverse, sign restrictions, centre, log base and reciprocal",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amSubstitutionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amSubstitutionDeck.fullLesson[n-1].title);
  };
  const recover=button(lab,"Recover x"),xs=lab.locator("[data-inverse]");
  await visit(5);
  await button(lab,"Find u").tap();
  await expect(lab.locator("[data-kept]")).toHaveCount(2);
  await expect(xs).toHaveCount(0);
  await recover.tap();
  await expect(xs).toHaveText(["Values -1 and 1","Values -2 and 2"]);
  await button(lab,"Square root").tap();
  await expect(xs).toHaveText(["Values 1","Values 16"]);
  await button(lab,"Exponential").tap();
  await expect(xs.first()).toHaveText("Values 0");
  await visit(8);
  await recover.tap();
  await button(lab,"Centre 2").tap();
  await expect(xs).toHaveText(["Values 2","Values 0 and 4"]);
  await visit(13);
  await recover.tap();
  await expect(xs).toHaveText(["Values -27","Values 8"]);
  await button(lab,"Square root").tap();
  await expect(lab.locator("[data-rejected]")).toHaveAttribute("data-rejected","-3");
  await expect(xs).toHaveText("Values 4");
  await button(lab,"Two thirds").tap();
  await expect(xs).toHaveAttribute("data-inverse","2");
  await visit(17);
  await recover.tap();
  await expect(xs).toHaveText(["Values 0.125","Values 4"]);
  await button(lab,"Base 10").tap();
  await expect(xs).toHaveText(["Values 0.001","Values 100"]);
  await visit(22);
  await recover.tap();
  await expect(xs).toHaveText(["Values 1","Values 2"]);
  await button(lab,"Set c to zero").tap();
  await expect(lab.locator("[data-rejected]")).toHaveAttribute("data-rejected","0");
  await expect(xs).toHaveCount(1);
  await visit(27);
  await recover.tap();
  await expect(lab).toContainText("Discriminant -3 · no real roots");
  await expect(xs).toHaveCount(0);
  await fits(page);
  await ctx.close();
});

checkAdditional(amCubicGraphsDeck,"Sketch a factored cubic and its key features",[
  [1,[-2,0.5,3,2,0,1,2],/x-intercepts at -2, 0\.5, 3\. y-intercept 6\. Left end down/],
  [11,[2,2,2,1,1,-1,2],/x-intercepts at 2\. y-intercept 8\. Left end up/],
  [16,[-1,-1,3,3,0,-2,1],/x-intercepts at -1, 3\. y-intercept -9\. Left end down/],
  [22,[1,2,3,4,0,0.5,2],/x-intercepts at 1, 2, 3\. y-intercept 24\. Both ends rise/]
]);

test("0606 4.4 touch merges roots, recovers scale, compares folds and plots a level",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amCubicGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amCubicGraphsDeck.fullLesson[n-1].title);
  };
  const dots=lab.locator("[data-zero]"),contacts=lab.locator("[data-contact]"),point=lab.locator("[data-test-height]");
  await visit(1);
  await button(lab,"Label axes").tap();
  await expect(dots).toHaveCount(3);
  await expect(lab).toContainText("y-intercept (0, -12)");
  await button(lab,"First root at zero").tap();
  await expect(lab).toContainText("y-intercept (0, 0)");
  await visit(15);
  await button(lab,"Count factors").tap();
  await button(lab,"Match second to first").tap();
  await expect(contacts).toHaveText(["Touches","Crosses"]);
  await button(lab,"Match third to first").tap();
  await button(lab,"Near the roots").tap();
  await expect(dots).toHaveCount(1);
  await expect(contacts).toHaveText("Flat crossing");
  await visit(17);
  await button(lab,"Compare with k = 1").tap();
  await button(lab,"Scale 2").tap();
  await button(lab,"Reverse sign").tap();
  await expect(point).toHaveAttribute("data-test-height","-24");
  await expect(lab.locator("[data-reference]")).toHaveCount(1);
  await visit(22);
  await expect(point).toHaveAttribute("data-test-height","-8");
  await button(lab,"Reflect").tap();
  await expect(point).toHaveAttribute("data-test-height","8");
  await expect(lab.locator("[data-reference]")).toHaveCount(1);
  await button(lab,"Modulus only").tap();
  await expect(lab.locator("[data-reference]")).toHaveCount(0);
  await button(lab,"Reverse sign").tap();
  await expect(point).toHaveAttribute("data-test-height","8");
  await visit(24);
  await button(lab,"Modulus only").tap();
  await expect(contacts).toHaveText(["Corner","Smooth touch"]);
  await visit(27);
  await button(lab,"Compare y = 2").tap();
  await expect(lab.locator('[data-curve="modulus"]')).toHaveCount(1);
  await expect(lab.locator('[data-level="2"]')).toHaveCount(1);
  await fits(page);
  await ctx.close();
});

checkAdditional(amCubicInequalitiesDeck,"Read a cubic inequality at a nonzero level",[
  [1,[-2,0,3,0,0,3,0,2],/x ≤ -2 or 0 ≤ x ≤ 3\. At x = 0, included/],
  [6,[-4,0,1,0,12,3,2],/x ≤ -3 or -2 ≤ x ≤ 2\. 3 distinct meetings/],
  [12,[-2,1,1,0,0,1,1,2],/x = -1 or x ≥ 2\. 2 distinct meetings/],
  [17,[-2,-1,3,0,-12,1,1,2],/x ≤ -3 or 1 ≤ x ≤ 2\. 3 distinct meetings/],
  [22,[-2,1,1,0,4,1,3,2],/Integers in range · -1, 2, 3/]
]);

test("0606 4.5 touch compares levels, snaps to tangencies, reverses a scale and keeps integers",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amCubicInequalitiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amCubicInequalitiesDeck.fullLesson[n-1].title);
  };
  const shade=button(lab,"Shade x"),solution=lab.locator("[data-solution]"),line=lab.locator("[data-level]");
  await visit(2);
  await shade.tap();
  await expect(lab.locator("[data-closed=true]")).toHaveCount(3);
  await button(lab,"Below").tap();
  await expect(lab.locator("[data-closed=false]")).toHaveCount(3);
  await expect(lab).toContainText("At x = 0, excluded");
  await visit(6);
  await button(lab,"Mark meetings").tap();
  await expect(lab.locator("[data-meeting]")).toHaveCount(3);
  await expect(solution).toHaveCount(0);
  await shade.tap();
  await expect(solution).toHaveText("-2 ≤ x ≤ -1 or x ≥ 3");
  await expect(lab.locator("tbody tr")).toHaveCount(4);
  await button(lab,"Raise line").tap();
  await expect(line).toHaveAttribute("data-level","13");
  await button(lab,"Set y = 0").tap();
  await expect(solution).toHaveText("-3 ≤ x ≤ 1 or x ≥ 2");
  await visit(12);
  await button(lab,"Left tangent").tap();
  await shade.tap();
  await expect(solution).toHaveText("x = -1 or x ≥ 2");
  await button(lab,"Above").tap();
  await expect(solution).toHaveText("x > 2");
  await button(lab,"At most").tap();
  await expect(solution).toHaveText("x ≤ 2");
  await button(lab,"Right tangent").tap();
  await expect(solution).toHaveText("x ≤ -2 or x = 1");
  await button(lab,"Manual height").tap();
  await expect(line).toHaveAttribute("data-level","4");
  await visit(17);
  await shade.tap();
  await expect(solution).toHaveText("-2 < x < -1 or x > 3");
  await button(lab,"Subtract 2f(x)").tap();
  await expect(solution).toHaveText("x < -2 or -1 < x < 3");
  await visit(25);
  await shade.tap();
  await expect(solution).toHaveText("-1.861 < x < -0.254 or x > 2.115");
  await visit(27);
  await shade.tap();
  await expect(lab.locator("[data-keep=true]")).toHaveCount(3);
  await expect(lab).toContainText("Integers in range · -1, 3, 4");
  await fits(page);
  await ctx.close();
});

checkAdditional(amPolynomialRootsDeck,"Combine polynomial terms accurately",[
  [1,[2,0,-1,4,4],/Degree 1 · leading coefficient -1/],
  [6,[4,1,-2,3,4,1,-2,-4,1,2],/Coefficients 0, 0, 0, 7\. Degree 0/],
  [11,[-2,0.5,2,0,2],/Roots -2, 0\.5\. Coefficients 2, 3, -2/],
  [16,[-1,0,1,2,1,2],/Roots -1, 0, 1\. Coefficients -2, 0, 2, 0/],
  [22,[2,3,-10,4,0.5,2],/f\(0\.5\) = 0\. x-0\.5 is a factor/]
]);

test("0606 3.1a touch compares powers, signed columns, root products and factor tests",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amPolynomialRootsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amPolynomialRootsDeck.fullLesson[n-1].title);
  };
  await visit(2);
  await expect(lab.locator("[data-degree]")).toHaveText("Degree 2 · leading coefficient -5.");
  await button(lab,"Reciprocal").tap();
  await expect(lab).toContainText("exponent −1");
  await button(lab,"Fourth power").tap();
  await expect(lab.locator("[data-column]").first()).toHaveAttribute("data-column","2");
  await visit(7);
  await button(lab,"Line up").tap();
  await expect(lab.locator("tbody tr").last().locator("td")).toHaveText(["-1","-2","6","-3"]);
  await button(lab,"Combine").tap();
  await expect(lab.locator("[data-total]")).toHaveAttribute("data-total","1,-5,7,-7");
  await button(lab,"Add Q").tap();
  await expect(lab.locator("[data-total]")).toHaveAttribute("data-total","3,-1,-5,-1");
  await visit(14);
  await button(lab,"Expand").tap();
  const expanded=lab.locator("[data-expanded]");
  await expect(expanded).toHaveAttribute("data-expanded","2,5,-3");
  await button(lab,"Match roots 1 and 2").tap();
  await expect(lab.locator("[data-zero]")).toHaveCount(1);
  await expect(expanded).toHaveAttribute("data-expanded","2,-2,0.5");
  await visit(16);
  await button(lab,"First two factors").tap();
  await expect(expanded).toHaveCount(0);
  await button(lab,"Expand").tap();
  await expect(expanded).toHaveAttribute("data-expanded","1,0,-7,-6");
  await button(lab,"Third root at zero").tap();
  await button(lab,"Reverse sign").tap();
  await expect(expanded).toHaveAttribute("data-expanded","-1,2,3,0");
  await visit(26);
  await button(lab,"Evaluate terms").tap();
  await expect(lab.locator("[data-column]").first()).toHaveAttribute("data-column","8");
  await button(lab,"Add terms").tap();
  await expect(lab.locator("[data-test]")).toHaveAttribute("data-test","0");
  await button(lab,"Opposite input").tap();
  await expect(lab.locator("[data-test]")).toHaveAttribute("data-test","-8");
  await button(lab,"Test zero").tap();
  await expect(lab.locator("[data-test]")).toHaveAttribute("data-test","8");
  await fits(page);
  await ctx.close();
});

checkAdditional(amKnownFactorsDeck,"Use a known factor to determine an unknown coefficient",[
  [1,[3,2,-3,-2,3,2,2],/Root of the bracket -2\/3\. P\(-2\/3\) = 0\. Factor confirmed/],
  [6,[2,1,-3,-2,6,2],/Root -2\. k = 6\. P\(-2\) at k = 6 is 0/],
  [11,[1,2,-3,2,0,3,2],/Root 0\. No real k/],
  [17,[3,1,-4,0,3,-2,0,2],/Root 2\/3\. k = 4\/3\. P\(2\/3\) at k = 0 is -4\/3/],
  [22,[2,-1,-2,0,-10,2],/p = -10, q = 0/]
]);

test("0606 3.1b touch checks the input, solves for k, identifies missing constraints and meets two lines",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amKnownFactorsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amKnownFactorsDeck.fullLesson[n-1].title);
  };
  const solve=button(lab,"Find k"),result=lab.locator("[data-result]");
  await visit(4);
  await button(lab,"Mark root").tap();
  await expect(lab.locator("[data-bracket-root]")).toHaveAttribute("data-bracket-root","-2/3");
  await button(lab,"Test factor").tap();
  await expect(lab.locator("[data-probe]")).toHaveAttribute("data-probe","0");
  await button(lab,"Reverse offset").tap();
  await expect(lab).toContainText("factor rejected");
  await visit(6);
  await solve.tap();
  await expect(result).toHaveAttribute("data-result","-4");
  await button(lab,"Use root zero").tap();
  await expect(result).toHaveAttribute("data-result","0");
  await visit(13);
  await button(lab,"Equation").tap();
  await expect(lab.locator("[data-equation]")).toHaveAttribute("data-equation","8k-6=0");
  await solve.tap();
  await expect(result).toHaveAttribute("data-result","3/4");
  await button(lab,"Try the solution").tap();
  await expect(lab.locator("[data-height]")).toHaveAttribute("data-height","0");
  await visit(15);
  await solve.tap();
  await expect(result).toHaveAttribute("data-result","Every real k");
  await button(lab,"k").tap();
  await expect(result).toHaveAttribute("data-result","0");
  await visit(17);
  await solve.tap();
  await expect(result).toHaveAttribute("data-result","-10");
  await button(lab,"Reverse offset").tap();
  await expect(result).toHaveAttribute("data-result","9");
  await visit(22);
  await button(lab,"Equations").tap();
  await expect(lab.locator("[data-pair]")).toHaveCount(0);
  await button(lab,"Solve pair").tap();
  await expect(lab.locator("[data-pair]")).toHaveAttribute("data-pair","-5,6");
  await button(lab,"Repeat first test").tap();
  await expect(lab.locator("[data-pair]")).toHaveCount(0);
  await expect(lab).toContainText("Infinitely many pairs");
  await fits(page);
  await ctx.close();
});

checkAdditional(amMotionGraphsDeck,"Link scale sketches of the motion",[
  [1,[6,2,0,2],/Displacement 13 m at 3 s/],
  [6,[6,3,1,2],/Velocity −3 m\/s at 2 s/],
  [11,[6,3,2,2],/Speed 1 m\/s at 3 s/],
  [16,[12,6,3,2],/Distance 12 m at 4 s/],
  [22,[7,7,4,2],/Acceleration 0 m\/s² at 7\/2 s/]
]);

test("0606 14.15 touch draws a sketch, compares it with the exact curve and reads the five graphs",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amMotionGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amMotionGraphsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-motion-report]"),ink=svg.locator("[data-motion-ink]");
  await visit(2);
  await tap("Sketch");
  await expect(svg.locator("[data-motion-exact]")).toHaveCount(0);
  await svg.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
  const box=await svg.boundingBox(),cdp=await ctx.newCDPSession(page);
  const stroke=[[67,215],[145,144],[220,93],[295,144],[380,215]];
  for(const [j,[x,y]] of stroke.entries()){
    await cdp.send("Input.dispatchTouchEvent",{type:j?"touchMove":"touchStart",
      touchPoints:[{x:box!.x+x*box!.width/440,y:box!.y+y*box!.height/402}]});
  }
  await cdp.send("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});await cdp.detach();
  await expect(svg.locator("polyline[data-motion-ink]")).toHaveCount(1);
  await tap("Compare");
  await expect(svg.locator("[data-motion-exact]")).toHaveCount(1);
  await expect(ink).toHaveCount(1);
  await tap("Sketch");
  await touch(220);
  await lab.getByRole("spinbutton",{name:"Height (m)"}).fill("13");
  await tap("Mark point");
  await expect(ink).toHaveCount(2);
  await tap("Undo stroke");
  await expect(ink).toHaveCount(1);
  await tap("Clear sketch");
  await expect(ink).toHaveCount(0);
  await visit(30);
  await tap("Speed");
  await expect(report).toHaveText("Speed 27/2 m/s at 7/2 s");
  await tap("Velocity");
  await expect(report).toHaveText("Velocity −27/2 m/s at 7/2 s");
  await tap("Displacement");
  await touch(390);
  await expect(report).toHaveText("Displacement 38 m at 6 s");
  await tap("Distance");
  await expect(report).toHaveText("Distance 90 m at 6 s");
  await tap("Acceleration");
  await expect(report).toHaveText("Acceleration 30 m/s² at 6 s");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amMotionDistanceDeck,"Separate total distance and signed displacement",[
  [1,[12,2,1,2],/Change −10 m · distance 10 m · position −2 m/],
  [6,[12,2,0,2],/Change 16\/3 m · distance 16\/3 m/],
  [11,[12,3,1,2],/Change 12 m · distance 37 m/],
  [16,[12,4,2,2],/Change −18 m · distance 45 m/],
  [22,[12,7,0,2],/Change 54 m · distance 162 m · position 56 m/]
]);

test("0606 14.14c touch follows the track, tests a pause, reflects a return and compares both averages",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amMotionDistanceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amMotionDistanceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-trip-report]");
  await visit(4);
  await tap("Turn 1");
  await expect(report).toContainText("position −4 m");
  await tap("End time");
  await expect(svg.locator("[data-trip-leg]")).toHaveCount(2);
  await visit(7);
  await expect(svg.locator("[data-trip-zero]")).toHaveCount(1);
  await expect(button(lab,"Turn 1")).toHaveCount(0);
  await visit(13);
  const before=await report.textContent();
  await tap("Speed");
  await expect(report).toHaveText(before!);
  await expect(svg.locator("[data-trip-shade]")).toHaveCount(2);
  await visit(16);
  await tap("Turn 2");
  await expect(report).toContainText("Change 0 m · distance 8 m");
  await tap("End time");
  await expect(svg.locator("[data-trip-leg]")).toHaveCount(3);
  await visit(22);
  await touch(50);
  await expect(lab.locator("[data-trip-mean]")).toContainText("Move the clock");
  await touch(220);
  await expect(report).toContainText("Change 8 m · distance 8 m");
  await tap("End time");
  await expect(lab.locator("[data-trip-mean]")).toHaveText("Mean velocity 0 m/s · mean speed 4 m/s");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amMotionIntegralsDeck,"Recover initial conditions in a motion model",[
  [1,[6,1,1,2,2],/v = 10 m\/s · s = 20 m · change 21 m/],
  [6,[2,4,1,0,2],/s = −4 m · change −14 m/],
  [11,[7,5,0,0,2],/v = 0 m\/s · s = 49\/2 m · change −6 m\/s/],
  [16,[3,8,1,0,2],/s = 35\/4 m · change 3\/4 m/],
  [22,[8,6,0,0,2],/v = 9 m\/s · s = 19 m · change 6 m\/s/]
]);

test("0606 14.14b touch changes a constant, reverses limits and checks the two integrals",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amMotionIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amMotionIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-recovery-report]");
  await visit(6);
  await tap("Reference time");
  await expect(report).toContainText("s = 9 m · change 0 m");
  await touch(50);
  await expect(report).toContainText("s = −1 m · change −10 m");
  await visit(21);
  await tap("Raise v(0) by 2");
  await expect(report).toContainText("v = 11 m/s · s = 25 m");
  await expect(svg.locator("[data-recovery-before]")).toHaveCount(1);
  await tap("Raise s(0) by 2");
  await expect(report).toContainText("v = 9 m/s · s = 21 m");
  await tap("Given values");
  await expect(report).toContainText("v = 9 m/s · s = 19 m");
  await expect(svg.locator("[data-recovery-before]")).toHaveCount(0);
  await visit(27);
  await tap("Find velocity");
  await expect(report).toContainText("change 6 m/s");
  await tap("Find position");
  await expect(report).toContainText("change 9 m");
  await touch(220);
  await expect(report).toContainText("v = 3 m/s");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amMotionDerivativesDeck,"Find motion from a position function",[
  [1,[6,2,0,2],/s = −3 m · v = 2 m\/s · a = 0 m\/s²/],
  [6,[3,3,1,2],/v = −27\/2 m\/s · a = 0 m\/s²/],
  [11,[4,2,2,2],/v = −11 m\/s · a = −2 m\/s²/],
  [16,[3,7,1,2],/s = 9\/2 m · v = 0 m\/s · a = 0 m\/s²/],
  [22,[6,6,1,2],/v = −9 m\/s · a = −6 m\/s²/]
]);

test("0606 14.14a touch compares tangent and chord then distinguishes a reversal from a pause",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amMotionDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amMotionDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-travel-report]"),arrow=lab.locator("[data-travel-arrow]");
  await visit(4);
  await expect(lab.locator("[data-travel-rates]")).toContainText("gradient is −2 m/s");
  await expect(lab.locator("[data-travel-rates]")).toContainText("average rate −1 m/s");
  await tap("Velocity");
  await expect(lab.locator("[data-travel-rates]")).toContainText("gradient is 2 m/s²");
  await tap("Acceleration");
  await expect(svg.locator("[data-travel-tangent]")).toHaveCount(0);
  await visit(17);
  await expect(arrow).toHaveCount(0);
  await tap("Back 0.5 s");
  await expect(arrow).toHaveAttribute("data-travel-arrow","1");
  await tap("Ahead 0.5 s");
  await tap("Ahead 0.5 s");
  await expect(arrow).toHaveAttribute("data-travel-arrow","-1");
  await visit(18);
  await expect(arrow).toHaveCount(0);
  await tap("Back 0.5 s");
  await expect(arrow).toHaveAttribute("data-travel-arrow","1");
  await touch(220);
  await expect(report).toContainText("v = 0 m/s");
  await tap("Ahead 0.5 s");
  await expect(arrow).toHaveAttribute("data-travel-arrow","1");
  await visit(24);
  await expect(lab.locator("[data-travel-speed]")).toHaveText("Speed 3 m/s · speed decreasing");
  await touch(220);
  await expect(report).toContainText("v = 4 m/s · a = 0 m/s²");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amBetweenCurvesDeck,"Find the area between two graphs",[
  [1,[6,4,0,0,2],/x = 2 · touch · height 0/],
  [6,[12,3,0,0,2],/f − g · signed −125\/6 · area 125\/6/],
  [11,[12,5,1,1,2],/g − f · signed 1\/12 · area 1\/12/],
  [16,[12,6,1,0,2],/f − g · signed 32\/3 · area 34\/3/],
  [22,[12,7,0,1,2],/g − f · signed −32\/3 · area 71\/6/]
]);

test("0606 14.13d touch probes a strip and compares opposite orders on each side of a crossing",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amBetweenCurvesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amBetweenCurvesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-gap-report]");
  await visit(1);
  await touch(135);
  await expect(report).toContainText("x = −1 · crossing · height 0");
  await touch(220);
  await expect(report).toContainText("x = 1 · g higher · height 4");
  await visit(8);
  await tap("Swap rules");
  await expect(report).toHaveText("g − f · signed 125/6 · area 125/6");
  await visit(14);
  await tap("Show gap");
  await expect(svg).toContainText("Graph of f − g");
  await expect(report).toContainText("area 4");
  await tap("Restore curves");
  await expect(report).toContainText("area 4");
  await visit(16);
  await tap("Crossing at 2");
  await expect(report).toContainText("signed −10/3 · area 10/3");
  await tap("Full interval");
  await expect(report).toContainText("signed −3/2 · area 31/6");
  await visit(23);
  await expect(lab.locator("[data-gap-meeting]")).toHaveCount(3);
  await tap("Crossing at 1");
  await expect(report).toContainText("area 5/12");
  await tap("Full interval");
  await expect(lab.locator("[data-gap-parts]")).toContainText("5/12, −8/3");
  await expect(report).toContainText("area 37/12");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amAxisAreasDeck,"Use a signed integral to find geometric area",[
  [1,[4,2,0,2],/x = −1 · touch · internal sign changes 0/],
  [6,[8,2,1,2],/Above 0 · below 32\/3 · signed −32\/3 · area 32\/3/],
  [11,[8,3,0,2],/Above 4\/3 · below 2\/3 · signed 2\/3 · area 2/],
  [16,[8,2,0,2],/Above 14\/3 · below 32\/3 · signed −6 · area 46\/3/],
  [22,[8,1,1,2],/Above 2 · below 2 · signed 0 · area 4/]
]);

test("0606 14.13c touch identifies roots, reflects a lobe and tracks both accumulating totals",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amAxisAreasDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amAxisAreasDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const report=lab.locator("[data-axis-report]");
  await visit(3);
  await expect(report).toContainText("touch");
  await touch(135);
  await expect(report).toContainText("x = 0 · crossing");
  await visit(7);
  const text=await report.textContent();
  await tap("Reflect below");
  await expect(lab.locator("[data-axis-original]")).toHaveCount(1);
  await expect(report).toHaveText(text!);
  await visit(13);
  await touch(220);
  await expect(report).toContainText("signed −2/3 · area 2/3");
  await tap("Full interval");
  await expect(report).toContainText("signed 2/3 · area 2");
  await visit(16);
  await expect(lab.locator("[data-axis-totals]")).toHaveCount(1);
  await touch(220);
  await expect(report).toContainText("signed 1/4 · area 1/4");
  await tap("Full interval");
  await expect(report).toContainText("signed 0 · area 1/2");
  await visit(22);
  await touch(220);
  await expect(report).toContainText("signed 2 · area 2");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amSuppliedIntegralsDeck,"Recognise a stated derivative in reverse",[
  [1,[1,1,2],/A = 1\/6 · trial multiplier 1 · need 1 · match/],
  [6,[4,3,2],/End −3 · start −5 · integral 2/],
  [11,[4,2,2],/Product change 1.5708 · subtract 1 · integral 0.5708/],
  [16,[4,1,0,2],/Trial 4 · target 4 · match here only/],
  [21,[2,1,0,2],/Interior break · subtraction invalid/]
]);

test("0606 14.13b touch scales a clue, checks a root and disproves a match at one input",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amSuppliedIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amSuppliedIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const proof=lab.locator("[data-proof-result]");
  await visit(3);
  await tap("Reverse sign");
  await expect(lab.locator("[data-given-scale]")).toContainText("need 4 · match");
  await visit(9);
  await expect(lab.locator("[data-root-result]")).toContainText("Zero denominator");
  await touch(390);
  await expect(lab.locator("[data-root-result]")).toHaveText("Outside the real domain");
  await visit(11);
  await tap("Next product");
  await expect(lab.locator("[data-product-result]")).toContainText("integral 0.5708");
  await visit(16);
  await expect(proof).toContainText("match here only");
  await touch(220);
  await expect(proof).toContainText("mismatch");
  await tap("Test repair");
  await expect(proof).toContainText("identity verified");
  await visit(21);
  await expect(lab.locator("[data-supplied-result]")).toContainText("Interior break");
  await tap("Equal limits");
  await tap("Raise C");
  await expect(lab.locator("[data-supplied-result]")).toContainText("integral 0");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amDefiniteIntegralsDeck,"Evaluate and compare definite integrals",[
  [1,[4,1,1,2],/Right sum 30 · above · lower 14 · upper 30 · gap 16/],
  [6,[2,3,0,2],/End 4 · start −2 · integral 6/],
  [11,[-1,3,2,2],/From 3 to −1 · integral −12 · reversed/],
  [16,[3,3,2],/First 3 · second 1 · total 4/],
  [21,[2,2,2],/Break inside · do not subtract endpoints/]
]);

test("0606 14.13a touch refines a bound, moves an endpoint and tests for an interior break",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amDefiniteIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amDefiniteIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const strips=lab.locator("[data-strip-result]");
  await visit(1);
  await tap("Double strips");
  await tap("Right");
  await expect(strips).toContainText("Right sum 30");
  await tap("Double strips");
  await expect(lab.locator("[data-strip]")).toHaveCount(8);
  await expect(strips).toContainText("gap 8");
  await tap("Left");
  await expect(strips).toContainText("Left sum 35/2");
  await visit(8);
  await tap("Raise C");
  await expect(lab.locator("[data-height-result]")).toHaveText("End 5 · start −1 · integral 6");
  await visit(12);
  await tap("Equal limits");
  await expect(lab.locator("[data-direction-result]")).toContainText("integral 0 · equal limits");
  await visit(18);
  await touch(220);
  await expect(lab.locator("[data-split-result]")).toHaveText("First 0 · second 4 · total 4");
  await visit(26);
  await touch(305);
  await expect(lab.locator("[data-exact-result]")).toContainText("Excluded endpoint");
  await touch(390);
  await expect(lab.locator("[data-exact-result]")).toContainText("Break inside");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amMixedIntegralsDeck,"Combine two reverse derivative rules",[
  [1,[0,4,0,2],/First −6 · second 4 · gradient −2/],
  [6,[0,2,0,2],/Zero denominator/],
  [11,[-4,2,2],/K = −4 · all gradients match/],
  [16,[1,2,3,2],/A \+ B = 3 · F\(0\) = 5 · gradient at 0 = 7/],
  [22,[-1,6,2],/point reached · new height 4.75/]
]);

test("0606 14.12d touch isolates contributions, repairs a misleading match and transfers a constant",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amMixedIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amMixedIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const combined=lab.locator("[data-mixed-constants]");
  await visit(4);
  await tap("First only");
  await expect(lab.locator("[data-mixed-split]")).toContainText("gradient −6");
  await tap("Both terms");
  await expect(lab.locator("[data-mixed-split]")).toContainText("gradient −2");
  await visit(9);
  await tap("Other side");
  await expect(lab.locator("[data-mixed-domain]")).toHaveText("Outside the real domain");
  await tap("Test marker");
  await expect(lab.locator("[data-mixed-domain]")).toContainText("Boundary");
  await visit(12);
  await expect(lab.locator("[data-mixed-repair]")).toContainText("only at some inputs");
  await touch(84);
  await expect(lab.locator("[data-mixed-repair]")).toContainText("all gradients match");
  await visit(16);
  const before=await combined.textContent();
  await tap("Increase A");
  await expect(combined).toContainText("A + B = 2");
  await tap("Decrease B");
  await expect(combined).toHaveText(before!);
  await visit(27);
  await tap("Fit point");
  await expect(lab.locator("[data-mixed-fit]")).toContainText("point reached · new height 4.75");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amExponentialIntegralsDeck,"Compare consecutive intervals of an exponential model",[
  [1,[-7,3,2],/A = −7\/2 · derivative multiplier −7 · target −7 · match/],
  [6,[0,1,2,2],/F = −1 · gradient 6 · C = 2/],
  [11,[3,1,2],/First height 5 · target 5 · point reached · new height 7/],
  [16,[-1,4,2],/First change 4 · second 4\/3 · ratio 1\/3/],
  [22,[0,6,3,2],/F = 5 · gradient 0 · C = 3/]
]);

test("0606 14.12c touch checks exponential signs, fitted heights and consecutive changes",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amExponentialIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amExponentialIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const graph=lab.locator("[data-exp-graph]");
  await visit(3);
  await tap("Reverse sign");
  await expect(lab.locator("[data-exp-match]")).toContainText("target −7 · match");
  await visit(6);
  await tap("Raise curve");
  await expect(graph).toHaveText("F = −2 · gradient 6 · C = 1");
  await visit(11);
  await tap("Fit point");
  await expect(lab.locator("[data-exponential-fit]")).toContainText("point reached · new height 7");
  await visit(16);
  await touch(220+340/6);
  await expect(lab.locator("[data-exp-steps]")).toHaveText("First change 6 · second 12 · ratio 2");
  await tap("Next rate");
  await expect(lab.locator("[data-exp-steps]")).toHaveText("First change 1 · second 1/2 · ratio 1/2");
  await visit(27);
  await touch(50);
  await tap("Set exponent to zero");
  await expect(graph).toHaveText("F = 5 · gradient 0 · C = 3");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amTrigIntegralsDeck,"Integrate a trigonometric expression in radians",[
  [1,[6,1,2,2],/F = 2 · gradient 1 · C = 2/],
  [6,[3,2,0,2],/F = 0 · gradient −8 · C = 0/],
  [11,[3,2,1,2],/Excluded x = π\/4 · cosine is zero/],
  [16,[-3,2,1,2],/target \(2, 3\) · match/],
  [22,[3,1,2],/point reached · F\(π\/2\) = 5/]
]);

test("0606 14.12b touch separates height and slope, detects missing angles and matches coefficients",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amTrigIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amTrigIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const integral=lab.locator("[data-wave-integral]");
  await visit(1);
  await tap("Raise curve");
  await expect(integral).toHaveText("F = 1 · gradient 1 · C = 1");
  await tap("Test zero");
  await expect(integral).toContainText("F = 0 · gradient 0");
  await visit(7);
  await expect(integral).toContainText("gradient −8");
  await visit(12);
  await expect(integral).toContainText("Excluded x = π/4");
  await touch(220);
  await expect(integral).toContainText("F = 0 · gradient 6");
  await visit(16);
  await touch(118);
  await tap("More sine");
  await tap("More sine");
  await expect(lab.locator("[data-wave-pair]")).toContainText("target (2, 3) · match");
  await visit(22);
  await touch(322);
  await expect(lab.locator("[data-wave-height]")).toContainText("point reached · F(π/2) = 5");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amLinearPowerIntegralsDeck,"Reverse the chain factor in a bracket power",[
  [1,[1,1,2],/Trial 1\/8 · derivative multiplier 1 · target 1 · match/],
  [6,[-3,1,2],/Inner derivative −3 · new exponent 3 · coefficient −1/],
  [11,[2,1,1,2],/F = −2 · gradient 6 · C = 1/],
  [16,[-2,1,0,2],/Outside the real domain/],
  [22,[3,1,2],/Trial height 4 · target 4 · point reached · new height 30/]
]);

test("0606 14.12a touch changes both factors, tests the domain and fixes a curve",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amLinearPowerIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLinearPowerIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const graph=lab.locator("[data-bracket-graph]");
  await visit(3);
  await tap("Reverse sign");
  await expect(lab.locator("[data-bracket-match]")).toContainText("target −9 · match");
  await visit(6);
  await tap("Flip slope");
  await expect(lab.locator("[data-slope-change]")).toContainText("Inner derivative 3 · new exponent 3 · coefficient 1");
  await tap("Zero slope");
  await expect(lab.locator("[data-slope-change]")).toContainText("Constant integrand 144");
  await visit(11);
  await tap("Test bracket zero");
  await expect(graph).toHaveText("Zero denominator");
  await visit(16);
  await tap("Other side");
  await expect(graph).toHaveText("Outside the real domain");
  await touch(220);
  await expect(graph).toContainText("Endpoint");
  await visit(20);
  await tap("Other side");
  await expect(graph).toContainText("F = 3 · gradient 8");
  await visit(22);
  await touch(305);
  await expect(lab.locator("[data-bracket-fit]")).toContainText("point reached · new height 30");
  await tap("Next condition");
  await tap("Fit point");
  await expect(lab.locator("[data-bracket-fit]")).toContainText("point reached · new height −29");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amLogIntegralsDeck,"Integrate a reciprocal on a continuous branch",[
  [1,[-2,4,1,2],/F = 4 · gradient −1 · C = 4/],
  [6,[-8,3,2],/Coefficient −4 · derivative numerator 8 · target 8 · match/],
  [12,[4,2,0,2],/An endpoint is excluded/],
  [17,[5,4,2],/Trial height 5 · target 5 · point reached/],
  [22,[2,4,0,2],/F = 1 · gradient −1/]
]);

test("0606 14.11b touch moves independent branches and rejects a gap inside an interval",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amLogIntegralsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLogIntegralsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const graph=lab.locator("[data-log-graph]"),interval=lab.locator("[data-log-interval]");
  await visit(1);
  await tap("Raise right");
  await expect(graph).toContainText("F = 0 · gradient −1 · C = 0");
  await tap("Raise left");
  await expect(graph).toContainText("F = 1 · gradient −1 · C = 1");
  await tap("Test the gap");
  await expect(graph).toContainText("Excluded input");
  await visit(8);
  await tap("Reverse sign");
  await expect(lab.locator("[data-log-factor]")).toContainText("target 8 · match");
  await visit(13);
  await expect(interval).toContainText("Different intervals");
  await tap("Test the gap");
  await expect(interval).toHaveText("An endpoint is excluded");
  await touch(254);
  await expect(interval).toContainText("Same interval · change −1.38629");
  await tap("Start here");
  await expect(interval).toHaveText("Same interval · change 0");
  await visit(17);
  await touch(220+4*340/12);
  await expect(lab.locator("[data-log-fit]")).toContainText("point reached");
  await visit(24);
  await tap("Test the gap");
  await expect(graph).toHaveText("Excluded input · denominator zero");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amIntegratingPowersDeck,"Simplify and integrate powers",[
  [1,[-2,6,2],/New exponent −1 · coefficient −6/],
  [6,[2,1,1,2],/F = 5 · integrand 7/],
  [11,[-4,2,0,2],/F = 1 · integrand 1/],
  [16,[-1,5,0,2],/F = 6 · integrand −8/],
  [22,[0,1,0,2],/Input 0 is excluded/]
]);

test("0606 14.11a touch exposes the exception, moves a constant and checks real domains",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amIntegratingPowersDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amIntegratingPowersDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  await visit(1);
  const index=lab.locator("[data-index-result]"),sum=lab.locator("[data-sum-result]");
  await tap("Try −1");
  await expect(index).toContainText("division by zero");
  await tap("Try −2");
  await tap("Flip coefficient");
  await expect(index).toContainText("coefficient 6");
  await visit(6);
  await expect(sum).toContainText("F = 4 · integrand 7");
  await tap("Raise constant");
  await expect(sum).toContainText("F = 5 · integrand 7");
  await visit(16);
  await touch(177.5);
  await expect(sum).toContainText("Outside the real domain");
  await tap("Test zero");
  await expect(sum).toContainText("Endpoint");
  await tap("Next expression");
  await expect(sum).toHaveText("Input 0 is excluded");
  await visit(22);
  await expect(sum).toHaveText("Input 0 is excluded");
  await expect(lab.locator("[data-gap]")).toHaveCount(2);
  await expect(lab.locator("[data-excluded]")).toHaveCount(2);
  await tap("Next expression");
  await expect(sum).toContainText("F = 0 · integrand 0");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amReverseDifferentiationDeck,"Recover a curve from its gradient",[
  [1,[-3,7,2],/derivative coefficient −6 · target −6 · match/],
  [6,[2,1,5,2],/Height 3 · gradient −1 · constant 5/],
  [11,[7,1,2],/Height 5 · target 5 · point reached/],
  [17,[4,1,0,2],/Start 4 · end −2 · change −6/],
  [23,[3,2,-6,2],/Gradient −1 · height −1 · both conditions met/]
]);

test("0606 14.10 touch matches the reverse factor, preserves changes and meets both conditions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amReverseDifferentiationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amReverseDifferentiationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-recovery-check]");
  await visit(2);
  await tap("Flip sign");
  await expect(lab.locator("[data-undo-check]")).toContainText("target −6 · match");
  await visit(7);
  await expect(out).toContainText("Height 0 · gradient 6");
  const graph=lab.locator("[data-panel='Gradient F′'] [data-trace]");
  const path=await graph.getAttribute("d");
  await tap("Raise curve");
  await expect(out).toContainText("Height 1 · gradient 6");
  expect(await graph.getAttribute("d")).toBe(path);
  await visit(11);
  await tap("Fit point");
  await expect(out).toContainText("Height 5 · target 5 · point reached");
  await visit(17);
  await tap("Lower curve");
  await expect(out).toContainText("Start 6 · end 0 · change −6");
  await visit(23);
  await touch(152);
  await expect(out).toContainText("Gradient 1 · height 0");
  for(let i=0;i<4;i++)await tap("Raise curve");
  await expect(out).toContainText("Gradient 1 · height 4 · both conditions met");
  for(const [selector,attribute] of [["Curve F","data-height-target"],["Gradient F′","data-rate-target"]]){
    const target=lab.locator("["+attribute+"]"),dot=lab.locator("[data-panel='"+selector+"'] [data-reading]");
    for(const key of ["cx","cy"])expect(Number(await target.getAttribute(key))).toBeCloseTo(Number(await dot.getAttribute(key)),5);
  }
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amDerivativeTestsDeck,"Find a stationary point in an exponential product",[
  [1,[0,2,1,2],/f′ changes − to \+ · local minimum/],
  [9,[-1,3,2,2],/f″\(c\) = 32 · second test minimum/],
  [12,[1,1,1,2],/local minimum · f″\(c\) = 0 · second test inconclusive/],
  [19,[0,4,2,2],/f″\(c\) = −1 · second test maximum/],
  [22,[0,7,1,2],/f″\(c\) = 4 · second test minimum/]
]);

test("0606 14.9 touch compares labelled sign rows and switches tests at a flat turn",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amDerivativeTestsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amDerivativeTestsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-turn-check]"),table=lab.locator("table[data-signs]");
  const signs=table.locator("tbody tr").first().locator("td");
  await visit(1);
  await expect(table.locator("tbody th")).toHaveText(["Sign of f′","Function f"]);
  await expect(signs).toHaveText(["+","0","−"]);
  await tap("Next point");
  await expect(signs).toHaveText(["−","0","+"]);
  await touch(220);
  await expect(out).toContainText("At c = 1 · f(c) = 0");
  await visit(11);
  const probe=lab.locator("[data-probe-values]");
  await expect(probe).toContainText("f′ = 0 · f″ = 0");
  await tap("Show gradient");
  await tap("Test left");
  await expect(probe).toContainText("f′ = −0.0625");
  await tap("Test right");
  await expect(probe).toContainText("f′ = 0.0625");
  await tap("At c");
  await tap("Next point");
  await expect(out).toContainText("local maximum · f″(c) = 0 · second test inconclusive");
  await expect(signs).toHaveText(["+","0","−"]);
  await visit(25);
  await tap("Next point");
  await expect(out).toContainText("f(c) = −1 · f′ changes − to +");
  await tap("Show gradient");
  await expect(lab.locator("[data-panel='Gradient f′']")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amPracticalOptimisationDeck,"Optimise a geometric model within its physical domain",[
  [1,[6,5,2],/Maximum 50 m² at x = 5 m/],
  [8,[3,6,2,2],/Minimum 48 credits at x = 3 m/],
  [11,[4,4,1,1,2],/Maximum 1024 cm³ at x = 4 cm/],
  [17,[4,2,2,2],/Minimum 24π cm² at x = 2 cm/],
  [22,[6,6,4,2],/Maximum 23 × £100 at x = 4 t/]
]);

test("0606 14.8 touch folds and turns a tray, rotates a can and enforces a cap",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amPracticalOptimisationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amPracticalOptimisationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-design-check]");
  await visit(8);
  await tap("Restore price");
  await expect(out).toContainText("Minimum 32 credits at x = 8 m");
  await tap("Raise price");
  await tap("Go to optimum");
  await expect(out).toContainText("Current 64 credits · gradient 0");
  await visit(11);
  await expect(lab.locator("[data-cuts] rect")).toHaveCount(6);
  await tap("Fold tray");
  const box=lab.locator("[data-container]");
  await expect(box).toHaveAttribute("data-container","tray");
  await expect(box.locator("polygon")).toHaveCount(5);
  for(const n of [11,17]){
    if(n===17)await visit(17);
    const prior=await box.innerHTML(),report=await out.innerText();
    await tap("Turn right");
    await expect(box).toHaveAttribute("data-turn","60");
    expect(await box.innerHTML()).not.toBe(prior);
    expect(await out.innerText()).toBe(report);
    await tap("Turn left");
    await expect(box).toHaveAttribute("data-turn","30");
  }
  await touch(135);
  await expect(out).toContainText("Current 54π cm² · gradient 0");
  await visit(23);
  await expect(out).toContainText("Outside range");
  await tap("Upper endpoint");
  await expect(out).toContainText("Current 51 × £100");
  await tap("Cap at 4");
  await expect(out).toContainText("Maximum 39 × £100 at x = 4 t");
  await tap("Lift cap");
  await tap("Go to maximum");
  await expect(out).toContainText("Current 55 × £100 · gradient 0");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amSmallIncrementsDeck,"Use a tangent to estimate a small change",[
  [1,[-3,5,2],/Linear change −0.3 · estimate 24.7/],
  [6,[6,6,2],/estimate 6.005/],
  [11,[-8,4,2],/estimate 0.255/],
  [16,[6,5,2],/estimate 0.05235988/],
  [22,[4,3,3,2],/estimated change 2%/]
]);

test("0606 14.7b touch halves a step, converts degrees and changes powers",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amSmallIncrementsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amSmallIncrementsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-increment-check]");
  await visit(4);
  await expect(out).toContainText("actual minus estimate 0.0064");
  await tap("Halve step");
  await expect(out).toContainText("actual minus estimate 0.0016");
  await tap("Reverse step");
  await expect(out).toContainText("Linear change −0.16");
  await touch(220);
  await expect(out).toContainText("0 (exact)");
  await tap("Try four ticks");
  await expect(out).toContainText("Linear change 0.16");
  await visit(15);
  await expect(out).toContainText("estimate 1.1");
  await touch(390);
  await expect(out).toContainText("estimate 0.9");
  await visit(19);
  await tap("Next function");
  await expect(lab).toContainText("Target input 2.5°");
  await touch(322);
  await expect(out).toContainText("estimate 0.05235988");
  await visit(22);
  await expect(out).toContainText("estimated change 6%");
  await tap("Next power");
  await expect(out).toContainText("estimated change −3%");
  await tap("Next power");
  await expect(out).toContainText("estimated change 1.5%");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amConnectedRatesDeck,"Connect a geometric measurement to time",[
  [1,[6,2,-8,2],/Factor −3 · output rate 6/],
  [6,[3,2,4,2],/No finite input rate works/],
  [11,[6,3,-2,2],/output rate −6π cm²\/s/],
  [16,[4,4,4,6,2],/output rate 4π cm³\/s/],
  [23,[8,3,2],/output rate −1 m\/s/]
]);

test("0606 14.7a touch changes a rate sign, turns four solids and slides the ladder",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amConnectedRatesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amConnectedRatesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-connected-check]");
  await visit(1);
  await tap("Reverse rate");
  await expect(out).toContainText("output rate −10.5");
  await visit(10);
  await expect(out).toContainText("cannot be determined");
  await tap("Set positive rate");
  await expect(out).toContainText("No finite input rate");
  await visit(13);
  await tap("Next measure");
  await expect(out).toContainText("output rate −π cm/s");
  await visit(16);
  for(let i=1;i<=4;i++){
    const solid=lab.locator("[data-solid]"),mark=solid.locator("polyline");
    await expect(solid).toHaveAttribute("data-solid",String(i));
    const prior=await solid.innerHTML(),rate=await out.innerText();
    await tap("Turn right");
    await expect(solid).toHaveAttribute("data-turn","60");
    expect(await solid.innerHTML()).not.toBe(prior);
    expect(await out.innerText()).toBe(rate);
    await expect(mark).toHaveCount(1);
    await tap("Turn left");
    await expect(solid).toHaveAttribute("data-turn","30");
    if(i<4)await tap("Next solid");
  }
  await visit(23);
  await tap("Try 4 m");
  await expect(out).toContainText("output rate −1.33333333 m/s");
  await touch(262.5);
  await expect(out).toContainText("output rate −0.75 m/s");
  await tap("Reverse rate");
  await expect(out).toContainText("output rate 0.75 m/s");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amStationaryPointsDeck,"Locate and justify the nature of stationary points",[
  [1,[4,-4,3,2],/Height −1 · gradient 0 · stationary/],
  [6,[-2,2,2],/Height 12 · gradient 0 · stationary/],
  [15,[2,3,2],/Excluded input/],
  [24,[6,2,2],/Height −1 · gradient 0 · stationary/],
  [20,[0,5,2],/Height 1 · gradient 0 · stationary/]
]);

test("0606 14.6 touch visits every zero, rejects a hole and tracks the open radian interval",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amStationaryPointsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amStationaryPointsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-stationary-check]");
  await visit(1);
  await tap("Go to point");
  await expect(out).toContainText("Height −1 · gradient 0");
  await tap("Change constant");
  await expect(out).toContainText("Height 0 · gradient 0");
  await visit(6);
  await tap("Next point");
  await expect(out).toContainText("Height −1 · gradient 0");
  await tap("Next point");
  await expect(out).toContainText("Height 3 · gradient 0");
  await visit(12);
  await expect(lab.locator("[data-stationary]")).toHaveCount(3);
  await tap("Next curve");
  await expect(lab.locator("[data-stationary]")).toHaveCount(0);
  await visit(17);
  await expect(lab.locator("[data-open]")).toHaveCount(2);
  await expect(lab.locator("[data-tangent]")).toHaveCount(0);
  await tap("Try zero");
  await expect(out).toContainText("gradient −2");
  await visit(21);
  await tap("Go to point");
  await expect(out).toContainText("gradient 0 · stationary");
  await visit(25);
  await touch(390);
  await expect(out).toContainText("Excluded input");
  await tap("Next point");
  await expect(out).toContainText("Height −1 · gradient 0");
  await expect(lab.locator("[data-stationary]")).toHaveCount(3);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amTangentNormalsDeck,"Equations of tangent and normal",[
  [1,[2,2,0,0,2],/Tangent gradient 1 · intercept 1/],
  [6,[-2,4,1,1,2],/normal gradient 0.5 · intercept 2.5/],
  [11,[3,2,2,0,2],/vertical normal x = 1.5/],
  [16,[-1,1,-3,1,0,2],/target matched/],
  [21,[3,3,1,0,2],/vertical normal x = π\/4/],
  [24,[-2,4,1,0,2],/normal gradient 4 · intercept 4.5/]
]);

test("0606 14.5 touch turns lines, zooms, tests vertical normals and finds both contacts",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amTangentNormalsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amTangentNormalsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-contact-check]");
  await visit(1);
  const trace=lab.locator("[data-curve]"),marker=lab.locator("[data-right-angle]");
  const before=await trace.getAttribute("d");
  await tap("Show both");
  await expect(marker).toHaveCount(1);
  await tap("Zoom in");
  await expect(trace).not.toHaveAttribute("d",before!);
  await expect(out).toContainText("Tangent gradient 2 · intercept −1");
  await tap("Normal only");
  await expect(lab.locator("[data-tangent]")).toHaveCount(0);
  await visit(6);
  await tap("Opposite input");
  await expect(out).toContainText("normal gradient 0.5");
  await visit(11);
  await expect(out).toContainText("vertical normal x = 1");
  await expect(lab.locator("[data-normal]")).toHaveAttribute("d","M220 -33L220 367");
  await visit(17);
  await expect(out).toContainText("different gradients");
  await touch(50);
  await expect(out).toContainText("target matched");
  await touch(390);
  await expect(out).toContainText("target matched");
  await visit(23);
  await expect(out).toContainText("vertical normal x = π/4");
  await visit(26);
  await expect(out).toContainText("vertical normal x = −1");
  await tap("Next curve");
  await expect(out).toContainText("normal gradient 4");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amQuotientRuleDeck,"Use the quotient rule and keep its domain",[
  [1,[-2,2,-1,3,2],/Numerator −4 · denominator squared 4 · gradient −1/],
  [6,[4,3,1,1,1,2],/Numerator 4 · denominator squared 1 · gradient 4/],
  [11,[2,1,2],/Zero denominator/],
  [18,[6,3,2],/gradient 0.25/],
  [23,[2,5,2],/Zero denominator/]
]);

test("0606 14.4b touch checks signed rates, holes, vertical gaps and logarithm restrictions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amQuotientRuleDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amQuotientRuleDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-quotient-rate]");
  await visit(1);
  await tap("Reverse bottom rate");
  await expect(out).toContainText("gradient 2.5");
  await tap("Zero denominator");
  await expect(lab.locator("[data-contribution]")).toHaveCount(0);
  await touch(305);
  await expect(lab.locator("[data-contribution]")).toHaveCount(3);
  await visit(6);
  await tap("Find gap");
  await expect(out).toContainText("Zero denominator");
  await tap("Reverse bottom slope");
  await expect(out).toContainText("gradient 1");
  await visit(11);
  await expect(lab.locator("[data-hole]")).toHaveCount(1);
  await tap("Test open circle");
  await expect(lab.locator("[data-tangent]")).toHaveCount(0);
  await tap("Next quotient");
  await tap("Test open circle");
  await expect(out).toContainText("Zero denominator");
  await visit(15);
  await expect(lab.locator("[data-gap]")).toHaveCount(2);
  await expect(lab.locator("[data-hole]")).toHaveCount(1);
  await visit(18);
  await touch(390);
  await expect(out).toContainText("Zero denominator");
  await visit(27);
  await tap("Try zero");
  await expect(out).toContainText("Outside the domain");
  await touch(390);
  await expect(lab.locator("[data-tangent]")).toHaveCount(1);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amProductRuleDeck,"Differentiate two changing factors",[
  [1,[5,3,4,1,2,2],/total 10 · average 10.02 · corner per step 0.02/],
  [6,[3,3,2,-2,2],/Contributions 6 and −6 · total 0/],
  [11,[2,6,2],/Contributions 2 and 0.5 · total 2.5/],
  [17,[6,5,2],/Outside the domain/],
  [22,[2,4,2],/Contributions 0 and 1 · total 1/]
]);

test("0606 14.4a touch shrinks the corner, cancels rates and handles excluded inputs",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amProductRuleDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amProductRuleDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-product-rate]");
  await visit(1);
  const corner=lab.locator("[data-corner]");
  await expect(corner).toHaveAttribute("width","36");
  await tap("Shrink step");
  await expect(corner).toHaveAttribute("width","18");
  await expect(out).toContainText("total 11 · average 12");
  await tap("Fix height");
  await expect(corner).toHaveAttribute("height","0");
  await expect(out).toContainText("total 6 · average 6");
  await visit(6);
  await tap("Reverse first rate");
  await expect(out).toContainText("total 22");
  await tap("Zero first value");
  await expect(out).toContainText("total 12");
  await expect(lab.locator("table tbody td")).toHaveCount(4);
  await visit(11);
  await tap("Next product");
  await expect(out).toContainText("total 6");
  await visit(17);
  await expect(out).toContainText("total 0");
  await touch(220);
  await expect(out).toContainText("total 1");
  await visit(21);
  await expect(lab.locator("[data-rates]")).toHaveCount(0);
  await tap("Try zero");
  await expect(lab.locator("[data-contribution]")).toHaveCount(3);
  await visit(25);
  await tap("Try zero");
  await expect(out).toContainText("Outside the domain");
  await expect(lab.locator("[data-tangent]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amLogDerivativesDeck,"Differentiate a logarithm on its correct domain",[
  [1,[2,4,0,2],/Height 0 · gradient 1 · chord 0.99503309/],
  [6,[2,2,1,1,2],/Height 0 · gradient −2/],
  [11,[0,3,2,1,2],/Argument 0 · no real logarithm or tangent/],
  [18,[-4,2,2],/gradient −1 · argument 4 · inner rate −4/],
  [24,[4,2,-1,2],/gradient 0/]
]);

test("0606 14.3e touch tests a boundary, disjoint intervals and an unchanged gradient",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amLogDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLogDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-log-rate]");
  await visit(1);
  await tap("Shrink step");
  await expect(out).toContainText("chord 0.97580328");
  await tap("Flip step");
  await expect(out).toContainText("chord 1.02586589");
  await tap("Try two");
  await expect(out).toContainText("gradient 0.5");
  await visit(6);
  await tap("Next inside scale");
  await expect(out).toContainText("Height 4.15888308 · gradient 1.5");
  await visit(13);
  await expect(out).toContainText("gradient −1");
  await tap("Reverse inside");
  await expect(out).toContainText("Argument −2 · no real logarithm");
  await expect(lab.locator("[data-reading]")).toHaveCount(0);
  await tap("Other side");
  await expect(out).toContainText("gradient 1");
  await tap("On boundary");
  await expect(lab.locator("[data-tangent]")).toHaveCount(0);
  await visit(21);
  await expect(lab.locator("[data-gap]")).toHaveCount(4);
  await expect(lab.locator("[data-excluded]")).toHaveCount(1);
  await touch(50);
  await expect(out).toContainText("gradient −0.75");
  await touch(390);
  await expect(out).toContainText("gradient 0.75");
  await tap("Next argument");
  await expect(lab.locator("[data-excluded]")).toHaveCount(0);
  await expect(lab.locator("[data-gap]")).toHaveCount(2);
  await visit(24);
  await tap("Try one");
  await tap("Balance at one");
  await expect(out).toContainText("gradient 0");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amExponentialDerivativesDeck,"Differentiate an exponential model",[
  [1,[8,4,1,2],/Height 2 · gradient 2 · chord 1.99900033/],
  [6,[0,4,-4,2],/Height 0 · gradient 4/],
  [11,[0,-3,-2,1,2],/Height −3 · gradient 6 · exponent 0 · inner rate −2/],
  [18,[-8,2,2],/Height 1 · gradient 2/],
  [24,[0,-2,3,2],/Height −2 · gradient 1/]
]);

test("0606 14.3d touch checks both chord directions, a vertical shift and changing rates",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amExponentialDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amExponentialDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-exp-rate]");
  await visit(1);
  await tap("Shrink step");
  await expect(out).toContainText("chord 1.02542193");
  await tap("Flip step");
  await expect(out).toContainText("chord 0.97541151");
  await tap("Swap ends");
  await expect(out).toContainText("Height 2 · gradient 2");
  await visit(6);
  await expect(out).toContainText("Height 2 · gradient −3");
  await tap("Remove lift");
  await expect(out).toContainText("Height −3 · gradient −3");
  await visit(11);
  await tap("Flip rate");
  await expect(out).toContainText("Height 1 · gradient −3");
  await visit(18);
  await tap("Next curve");
  await expect(out).toContainText("Height 1 · gradient 2");
  await touch(390);
  await expect(out).toContainText("Height 1 · gradient −2");
  await visit(24);
  await tap("Centre");
  await tap("Balance at zero");
  await expect(out).toContainText("Height 2 · gradient 0");
  await expect(lab.locator("[data-reading]")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amTrigDerivativesDeck,"Differentiate a trigonometric function in radians",[
  [1,[0,4,0,2],/Chord 0.99998333 .* gradient 1 at x = 0/],
  [6,[6,-3,2],/Height 0 · gradient 3/],
  [11,[6,2],/Undefined at x = π\/2/],
  [16,[0,8,2],/Height 1 · gradient −2/],
  [23,[0,2,-5,2],/Height −5 · gradient 2/]
]);

test("0606 14.3c touch follows the sine chord, mirrored cosine and tangent gaps in both panels",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amTrigDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amTrigDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-trig-rate]");
  await visit(1);
  await tap("Shrink step");
  await expect(out).toContainText("Chord 0.99958339");
  await tap("Quarter turn");
  await expect(out).toContainText("Height 1 · gradient 0");
  await tap("Flip step");
  await expect(out).toContainText("Chord 0.02499479");
  await visit(6);
  await tap("Reverse multiplier");
  await expect(out).toContainText("gradient 1");
  await visit(11);
  await expect(lab.locator("[data-gap]")).toHaveCount(4);
  await touch(305);
  await expect(out).toContainText("Undefined");
  await expect(lab.locator("[data-reading]")).toHaveCount(0);
  await expect(lab.locator("[data-tangent]")).toHaveCount(0);
  await touch(220);
  await expect(lab.locator("[data-reading]")).toHaveCount(2);
  await visit(20);
  await expect(lab.locator("[data-gap]")).toHaveCount(8);
  await tap("Next curve");
  await expect(lab.locator("[data-gap]")).toHaveCount(0);
  await visit(23);
  await tap("Quarter turn");
  await expect(out).toContainText("gradient 5");
  await tap("Reverse cosine");
  await expect(out).toContainText("gradient −5");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amChainPowersDeck,"Differentiate an outer power with an inner function",[
  [1,[1,3,2,2,2],/Inner rate 3 · outer rate 10 · gradient 30/],
  [6,[-1,3,2,2],/Inner rate −2 · outer rate 8 · gradient −16/],
  [11,[0,6,1,2],/Corner of the absolute value graph/],
  [17,[1,2,2,2],/Inner rate −2 .* gradient 0.14814815/],
  [22,[1,4,-4,3,2],/Same value here/]
]);

test("0606 14.3b touch compares inner rates, an absolute value boundary and accidental agreement",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amChainPowersDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amChainPowersDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-chain-report]");
  await visit(1);
  await tap("Reverse slope");
  await expect(out).toContainText("u = 1 · Inner rate −2 · outer rate 3 · gradient −6");
  await touch(220);
  await expect(out).toContainText("gradient −54");
  await visit(6);
  await touch(220);
  await expect(lab.locator("[data-inner]")).toContainText("Height 2 · slope −2");
  await expect(out).toContainText("gradient −8");
  await visit(16);
  await expect(out).toContainText("Corner");
  await tap("Next outer rule");
  await expect(out).toContainText("Gradient 0 from the two sides");
  await tap("Next outer rule");
  await expect(out).toContainText("Zero denominator");
  await visit(20);
  await expect(out).toContainText("Zero denominator");
  await tap("Next inner rule");
  await expect(out).toContainText("u = 28");
  await visit(23);
  const marks=lab.locator("[data-rate]");
  await expect(out).toContainText("Same value here");
  expect(await marks.first().getAttribute("cx")).toEqual(await marks.last().getAttribute("cx"));
  await tap("Next input");
  await expect(out).toContainText("gradient 192 · Different values");
  expect(await marks.first().getAttribute("cx")).not.toEqual(await marks.last().getAttribute("cx"));
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amPowerDerivativesDeck,"Find and interpret a gradient function",[
  [1,[-2,3,4,2],/Gradient −96 at x = −2/],
  [6,[2,1,-2,3,6,2],/Contributions 12, −8, 3, 0 · total gradient 7/],
  [11,[0,4,2,2],/Outside the domain at x = 0/],
  [16,[-8,3,5,2],/Gradient 0.25 at x = −8/],
  [23,[-1,-5,4,20,2],/target 20 · Matched/]
]);

test("0606 14.3a touch checks gradients across branches, endpoints and a missing coefficient",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amPowerDerivativesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amPowerDerivativesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-power-rule]");
  await visit(1);
  await touch(50);
  await expect(out).toContainText("Gradient 5 at x = 1");
  await tap("Next power");
  await expect(out).toContainText("Gradient 10 at x = 1");
  await visit(6);
  await tap("Change constant");
  await expect(out).toContainText("total gradient 7");
  await visit(11);
  await expect(lab.locator("[data-branch]")).toHaveCount(2);
  await touch(220);
  await expect(out).toContainText("Outside the domain");
  await expect(lab.locator("[data-input]")).toHaveCount(0);
  await expect(lab.locator("[data-tangent]")).toHaveCount(0);
  await visit(16);
  await expect(lab.locator("[data-branch]")).toHaveCount(1);
  await tap("Reflect input");
  await expect(out).toContainText("Outside the domain");
  await touch(220);
  await expect(out).toContainText("Endpoint");
  await visit(19);
  await expect(lab.locator("[data-branch]")).toHaveCount(2);
  await expect(out).toContainText("Gradient 0.25");
  await touch(220);
  await expect(out).toContainText("No finite gradient");
  await visit(23);
  await touch(305);
  await expect(out).toContainText("Matched");
  expect(await lab.locator("[data-target]").getAttribute("cx")).toEqual(await lab.locator("[data-gradient]").getAttribute("cx"));
  await visit(27);
  await expect(out).toContainText("No solution");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amDerivativeNotationDeck,"Differentiate twice without confusing the two functions",[
  [1,[2,1,3,2],/Step −0.5 · change in y −2.25 · ratio 4.5 · derivative 5/],
  [6,[1,5,3,2],/Gap 0.1 · left 2.71 · right 3.31 · derivative 3/],
  [11,[2,6,2,1,2],/d²y\/dx² = 6x · value 12 at x = 2/],
  [16,[2,5,8,2],/ratio 12.3 · second derivative 12/],
  [22,[2,4,2],/Second derivative −2 · squared first derivative 16/]
]);

test("0606 14.2 touch distinguishes derivatives, finite ratios and squared values",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amDerivativeNotationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amDerivativeNotationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-notation]");
  await visit(1);
  await expect(lab.locator("[data-increments]")).toHaveCount(1);
  await tap("Flip step");
  await expect(out).toContainText("Step 0.5 · change in y 2.75");
  await touch(50);
  await expect(out).toContainText("ratio 3 · derivative 5");
  await visit(6);
  await tap("Shrink gap");
  await expect(out).toContainText("left 3.95 · right 4.05");
  await expect(lab.getByRole("row")).toHaveCount(4);
  await touch(390);
  await expect(lab.locator("tbody tr").last()).toContainText("4.0025");
  await visit(11);
  await tap("Use d notation");
  await expect(out).toContainText("dy/dx = 2x+1 · value −3");
  await tap("Differentiate");
  await expect(out).toContainText("d²y/dx² = 2");
  await tap("Use primes");
  await expect(out).toContainText("f″ = 2");
  await tap("Original curve");
  await touch(390);
  await expect(out).toContainText("value 12 at x = 3");
  await visit(16);
  await tap("Flip step");
  await expect(out).toContainText("change in gradient −4 · ratio 4");
  await visit(22);
  await touch(220);
  await expect(out).toContainText("Second derivative −2 · squared first derivative 0");
  await expect(lab.locator('[data-point="0"]')).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amDerivedFunctionDeck,"Find and interpret a gradient function",[
  [1,[2,2,1,2],/Step −0.5 · rise −1.75 · chord 3.5/],
  [6,[-1,4,2],/Left −2.1 · right −1.9/],
  [11,[3,5,2],/tangent gradient 20 · gradient function 8x−4/],
  [17,[1,-1,3,-2,2],/tangent gradient 1 · gradient function −2x\+3/],
  [23,[0,3,0,0,2],/chord 0.0625 .*tangent gradient 0/]
]);

test("0606 14.1 touch approaches from either side and follows a gradient between two panels",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amDerivedFunctionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amDerivedFunctionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const out=lab.locator("[data-chords]");
  await visit(1);
  await tap("Move closer");
  await expect(out).toContainText("chord 5");
  await tap("Switch side");
  await expect(out).toContainText("chord 3");
  await touch(390);
  await expect(out).toContainText("chord 3.99");
  await visit(6);
  await touch(50);
  await expect(out).toContainText("Left 2 · right 6");
  await visit(11);
  await touch(50);
  await expect(out).toContainText("tangent gradient −6");
  const pair=lab.locator('[data-point="0"]');
  await expect(pair).toHaveCount(2);
  expect(await pair.first().getAttribute("cx")).toEqual(await pair.last().getAttribute("cx"));
  await tap("Next curve");
  await expect(out).toContainText("tangent gradient −8");
  await visit(17);
  await tap("Lowest shift");
  await expect(out).toContainText("P (−2, 0) · tangent gradient −4");
  await visit(25);
  await tap("Switch side");
  await expect(out).toContainText("chord 0.0625");
  await touch(390);
  await expect(out).toContainText("chord 0.0001");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amVelocityCompositionDeck,"Combine engine and current velocities",[
  [1,[0,4,3,0,0,2],/Ground 3i \+ 4j · ground speed 5 · Bearing 037°/],
  [6,[0,4,-3,0,0,2],/Boat 3i \+ 4j/],
  [11,[5,3,1,2],/Boat \(−3, 4\) · north speed 4/],
  [17,[8,3,4,2,2],/first arrival 0.5 h · east shift 1.5 km · At the bank/],
  [22,[6,3,2],/Meet at 1.5 h · \(2, 1.5\)/]
]);

test("0606 13.4b touch switches frames and compares arrival times",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amVelocityCompositionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amVelocityCompositionDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const result=lab.locator("[data-drift]");
  await visit(1);
  await touch(220);
  await expect(result).toContainText("Ground 3i + 5j");
  await visit(6);
  await tap("Drag north");
  await touch(390);
  await expect(result).toContainText("Boat 4i − 3j");
  await visit(11);
  await tap("Point north");
  await expect(result).toContainText("Ground (3, 5)");
  await tap("Cancel drift");
  await touch(291);
  await expect(result).toContainText("No northward progress");
  await touch(390);
  await expect(result).toContainText("Flow too fast to cancel");
  await expect(lab.locator("[data-ground]")).toHaveCount(0);
  await visit(17);
  await tap("Advance 15 min");
  await expect(result).toContainText("At the bank");
  await visit(22);
  await touch(220);
  await expect(result).toContainText("Meet at 2 h");
  const markers=lab.locator("[data-traveller]");
  for(const field of ["cx","cy"])expect(await markers.first().getAttribute(field)).toEqual(await markers.last().getAttribute(field));
  await tap("Next pair");
  await expect(result).toContainText("No common time");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amVelocityBearingsDeck,"Combine engine and current velocities",[
  [1,[3,2],/Bearing 045° · Direction NE · return 225°/],
  [6,[10,2,2],/E 8.66, N 5 m\/s/],
  [11,[10,2,2],/E 5, N 8.66 m\/s/],
  [17,[-5,-12,0,2],/Speed 13 m\/s · Bearing 203°/],
  [23,[-4,6,6,2],/After 90 min · E −6, N 9 km/]
]);

test("0606 13.4a touch compares reference axes and advances the journey clock",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amVelocityBearingsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amVelocityBearingsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const result=lab.locator("[data-course]");
  await visit(1);
  await tap("Reverse journey");
  await expect(result).toContainText("Bearing 180°");
  await visit(6);
  await tap("Reverse journey");
  await expect(result).toContainText("E −6, N −10.39");
  await visit(11);
  await expect(lab.locator("[data-turn]")).toHaveCount(1);
  await touch(50);
  await expect(result).toContainText("E 0, N 14");
  await visit(17);
  await touch(220);
  await expect(result).toContainText("Bearing 000°");
  await tap("Drag north");
  await touch(220);
  await expect(result).toContainText("No bearing");
  await visit(23);
  await tap("Advance 15 min");
  await expect(result).toContainText("After 45 min · E −4.5, N 6 km");
  await expect(lab.locator("[data-time]")).toHaveCount(8);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amVectorLinesDeck,"Compare corresponding components",[
  [1,[2,-1,-4,2,0,2],/Parallel · b = −2 times a/],
  [6,[-2,3,-2,1,1,2],/multiplier 1\/2/],
  [11,[-1,2,2,-1,-2,2],/P \(−5, 4\)/],
  [16,[2,4,2,1,2],/s = 2, t = 1 · Markers meet/],
  [22,[4,1,2],/Outside the paths/]
]);

test("0606 13.3c touch tests independent steps and clips a meeting to both paths",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amVectorLinesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amVectorLinesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const result=lab.locator("[data-lines]");
  await visit(1);
  await touch(220);
  await expect(result).toContainText("Different directions");
  await visit(6);
  await tap("Drag y");
  await touch(220);
  await expect(result).toContainText("off AB");
  await visit(11);
  await tap("Next step");
  await expect(result).toContainText("P (−3, 3)");
  await visit(16);
  await touch(254);
  await tap("Drag t");
  await touch(254);
  await expect(result).toContainText("Markers meet");
  await visit(23);
  await tap("Show rays");
  await expect(result).toContainText("Included");
  await tap("Show segments");
  await expect(result).toContainText("Outside the paths");
  await expect(lab.locator('[data-path="2"]')).toHaveCount(2);
  await tap("Next pair");
  await expect(result).toContainText("Included");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amSegmentRatiosDeck,"Locate a point at a given ratio",[
  [1,[-2,1,4,-4,0,2],/P \(1, −3\/2\)/],
  [6,[-2,3,3,-2,2,3,0,2],/P \(0, 1\)/],
  [12,[-1,1,2,-1,2,3,1,2],/B \(13\/2, −4\)/],
  [17,[0,-2,4,0,-2,2],/P \(−2, −3\) · Before A/],
  [22,[2,4,1,-1,3,3,0,2],/ST parallel to AB · factor 3\/4/]
]);

test("0606 13.3b touch checks internal division and a joining segment",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amSegmentRatiosDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amSegmentRatiosDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const result=lab.locator("[data-division-result]");
  await visit(1);
  await touch(390);
  await expect(result).toContainText("P (0, −1)");
  await visit(6);
  await expect(lab.locator("[data-division]")).toHaveCount(7);
  await tap("Drag PB");
  await touch(220);
  await expect(result).toContainText("P (0, 0)");
  await visit(12);
  await touch(50);
  await expect(result).toContainText("B (2, −1)");
  await visit(17);
  await tap("Next quarter");
  await expect(result).toContainText("At A");
  await touch(390);
  await expect(result).toContainText("Beyond B");
  await visit(22);
  await tap("Drag OT");
  await touch(305);
  await expect(result).toContainText("ST is not parallel");
  await tap("Drag OS");
  await touch(305);
  await expect(result).toContainText("factor 3/4");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amVectorOperationsDeck,"End position minus start position",[
  [1,[-5,3,0,2],/Distance 8 · displacement −2i · length 2/],
  [6,[2,1,-2,3,1,0,2],/a \+ b = 4j · length 4/],
  [11,[3,-2,-1,1,1,1,2],/a − b = 4i − 3j · length 5/],
  [16,[4,3,-3,2],/ka = −6i − 4.5j · length 15\/2/],
  [21,[2,1,1,-1,3,1,0,2],/3a \+ b = 7i \+ 2j · length √53/]
]);

test("0606 13.3a touch compares routes and checks weighted arrows",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amVectorOperationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amVectorOperationsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const result=lab.locator("[data-resultant]");
  await visit(1);
  await tap("Use one line");
  await expect(result).toContainText("length 7");
  await touch(118);
  await expect(result).toContainText("displacement 0");
  await visit(6);
  await tap("Swap order");
  await expect(result).toContainText("2i + j");
  await visit(11);
  await tap("Join heads");
  await expect(result).toContainText("3i − j");
  await tap("Drag y");
  await touch(50);
  await expect(result).toContainText("a − b = 3i ·");
  await visit(16);
  await tap("Negate multiplier");
  await expect(result).toContainText("−6i + 4j");
  await visit(21);
  await tap("Drag b multiplier");
  await touch(220);
  await expect(result).toContainText("3i − 6j");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amUnitVectorsDeck,"Measure the length of an arrow",[
  [1,[-2,1,2,2,1,2],/O → P = 4i \+ j/],
  [6,[-2,-4,0,2],/Length √20/],
  [11,[0,0,1,0,2],/No direction/],
  [17,[4,-3,5,1,2],/Opposite · \(−4, 3\) · length 5/],
  [22,[-5,12,13,0,2],/Squared length 1 · Unit vector/]
]);

test("0606 13.2 touch checks similarity, magnification and a missing direction",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amUnitVectorsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amUnitVectorsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const result=lab.locator("[data-unit]");
  await visit(1);
  await touch(50);
  await expect(result).toContainText("O → P = j");
  await visit(6);
  await touch(220);
  await expect(result).toContainText("Length 4");
  await visit(11);
  await tap("Magnify circle");
  await expect(lab.locator("[data-unit-circle]")).toHaveAttribute("r","96");
  await expect(result).toContainText("3/5, −4/5");
  await visit(16);
  await expect(lab.locator("[data-normal]")).toHaveCount(0);
  await expect(result).toContainText("No direction");
  await visit(17);
  await tap("Reverse target");
  await touch(390);
  await expect(result).toContainText("(−4, −3)");
  await visit(22);
  await tap("Next denominator");
  await expect(result).toContainText("Too short");
  await visit(30);
  await touch(155);
  await expect(result).toContainText("Unit vector");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amVectorNotationDeck,"End position minus start position",[
  [1,[-3,0,0,2],/−3i · Horizontal/],
  [6,[5,-4,0,2,1,0,2],/5i − 6j/],
  [11,[2,0,-3,2,1,2],/−3i \+ 2j/],
  [16,[4,-1,4,-1,0,2],/Both components match/],
  [21,[3,5,-3,2],/Different displacements/]
]);

test("0606 13.1 touch reverses, slides and matches two arrows",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amVectorNotationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amVectorNotationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:368*box!.height/402}});
  };
  const result=lab.locator("[data-trip]");
  await visit(1);
  await expect(lab.locator("[data-column] text")).toHaveText(["3","−2"]);
  await tap("Drag y");
  await touch(254);
  await expect(result).toContainText("3i + j");
  await visit(6);
  await tap("Reverse arrow");
  await expect(result).toContainText("−6i − 2j");
  await visit(9);
  await expect(lab.locator("[data-null-arrow]")).toHaveCount(1);
  await visit(11);
  await touch(390);
  await expect(result).toContainText("(2, 2) → (5, 1) · 3i − j");
  await visit(16);
  await touch(118);
  await expect(result).toContainText("Both components match");
  await visit(21);
  await tap("Next t");
  await expect(result).toContainText("Different displacements");
  await touch(305);
  await expect(result).toContainText("Both components match");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amChallengingFunctionsDeck,"Choose the correct order of a composition",[
  [1,[1,2,0,0,2],/Domain x ≤ −1 or x ≥ 3.+excluded/],
  [6,[3,-1,-2,-1,-2,1,2],/Outside the domain of g.+Both identities hold/],
  [11,[0,0,1,1,3,1,2],/2 → −1 → no value.+Outside the domain of f/],
  [16,[2,1,0,4,0,0,2],/150° → 2 → 30°.+Fails as an inverse/],
  [22,[0,1,3,2],/3 → −1\/2 → 2\/3 → 3.+Exclude 0 and 1/]
]);

test("0606 1.X touch checks each restriction before reversing a chain",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amChallengingFunctionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amChallengingFunctionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-challenge]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await expect(lab.locator("[data-radical]")).toHaveCount(2);
  await expect(lab.locator("[data-on-curve]")).toHaveCount(0);
  await tap("Reverse difference");
  await expect(lab.locator("[data-radical]")).toHaveCount(1);
  await touch(254,254);
  await expect(result).toContainText("y = 2");
  await visit(6);
  await tap("Next final shift");
  await expect(result).toContainText("Both identities hold");
  await touch(277,282);
  await expect(result).toContainText("Outside the domain of g");
  await tap("Swap order");
  await expect(result).toContainText("gf(2) = 2");
  await visit(11);
  await tap("Swap order");
  await touch(118,282);
  await expect(result).toContainText("Need x ≥ 1");
  await touch(390,282);
  await expect(result).toContainText("Outside the domain of f");
  await tap("Other return");
  await expect(result).toContainText("Input recovered");
  await visit(16);
  await expect(lab.locator("[data-angle]")).toHaveAttribute("data-angle","150");
  await tap("Other return");
  await tap("Radians");
  await expect(result).toContainText("π/6 → 2 → π/6");
  await visit(22);
  await expect(result).toContainText("Blocked at step 1");
  await tap("Next chain");
  await touch(348,282);
  await expect(lab.locator("[data-value]")).toHaveText(["3","−1/2","2/3","3"]);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amInverseGraphsDeck,"Use the diagonal reflection of an inverse",[
  [1,[3,-2,65,2],/Reflection matched.+Midpoint \(0.5, 0.5\)/],
  [6,[1,1,0,1,2],/Open .+Inverse inputs \[0, 4\)/],
  [11,[1,-1,0,0,1,1,2],/Vertex image \(−1, 1\)/],
  [17,[1,4,1,2],/2π\/3, −1\/2.+−1\/2, 2π\/3/],
  [23,[1,1,0,1,2],/Fixed input 1\/3/]
]);

test("0606 1.8 touch reflects a pair, transfers open endpoints and isolates a fixed point",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amInverseGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amInverseGraphsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-mirror]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await touch(167,105);
  await expect(lab.locator("[data-trial]")).toHaveAttribute("data-trial","hit");
  await tap("Left");
  await expect(result).toContainText("Move the trial point");
  await tap("Right");
  await expect(result).toContainText("Reflection matched");
  await visit(6);
  await tap("Next endpoints");
  await expect(lab.locator("[data-end=open]")).toHaveCount(2);
  await visit(11);
  await touch(299,160);
  await expect(result).toContainText("(3, 3) → (3, 3)");
  await tap("Other branch");
  await expect(result).toContainText("(−1, 3) → (3, −1)");
  await visit(17);
  await tap("Inverse");
  await expect(lab.locator("[data-curve]")).toHaveCount(1);
  await touch(184,184);
  await expect(result).toContainText("(0, 0) → (0, 0)");
  await tap("Next interval");
  await expect(result).toContainText("(π/2, 0) → (0, π/2)");
  await visit(23);
  await expect(lab.locator("[data-fixed]")).toHaveCount(1);
  await tap("Next slope");
  await tap("Next slope");
  await expect(result).toContainText("No fixed point");
  await expect(lab.locator("[data-fixed]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amCompositeFunctionsDeck,"Choose the correct order of a composition",[
  [1,[2,-3,0,2],/gf\(−3\) = 0.+fg\(−3\) = 10/],
  [6,[3,1,-3,1,1,2],/gf\(1\) = 6.+fg\(1\) = −3/],
  [12,[0,1,-2,2,0,2],/domain x ≤ 3\/2.+Second rule blocked/],
  [17,[-1,1,-1,0,2],/x ≠ −1, x ≠ 0.+First rule blocked/],
  [23,[3,1,1,-2,1,1,2],/Same rule for all x.+Equal functions/]
]);

test("0606 1.7 touch compares both orders, domain gates and matching lines",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amCompositeFunctionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amCompositeFunctionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-composite]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await expect(lab.locator("[data-chain=fg] [data-step]")).toHaveText(["2","3","12"]);
  await tap("Swap order");
  await expect(result).toContainText("fg(x)");
  await visit(6);
  await expect(lab.locator("[data-solid]")).toHaveAttribute("data-solid","gf");
  await tap("Swap order");
  await expect(lab.locator("[data-solid]")).toHaveAttribute("data-solid","fg");
  await expect(lab.locator("[data-orders] tbody tr")).toHaveCount(2);
  await visit(12);
  await touch(261,254);
  await expect(result).toContainText("Second rule blocked");
  await tap("Swap order");
  await expect(result).toContainText("Both rules accept");
  await visit(17);
  await expect(lab.locator("[data-hole]")).toHaveCount(2);
  await expect(result).toContainText("Second rule blocked");
  await touch(261,255);
  await expect(result).toContainText("First rule blocked");
  await tap("Change gap in g");
  await tap("Change gap in g");
  await expect(lab.locator("[data-hole]")).toHaveCount(1);
  await visit(25);
  await expect(result).toContainText("Same rule for all x");
  await tap("Reverse first slope");
  await expect(result).toContainText("Different values");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amInverseBranchesDeck,"Invert a quadratic on a single branch",[
  [1,[2,1,3,1,2],/f⁻¹\(3\) = 2 − √\(3\)/],
  [6,[-1,1,1,1,-3,1,2],/x ≤ −1.+f⁻¹\(−3\) = −3/],
  [12,[0,1,0,1,0,2,-3,1,2],/−3 < x ≤ 1.+excluded/],
  [17,[2,1,1,1,-2,1,2],/f⁻¹\(0\) = −3/],
  [23,[1,0,1,0,1,2,1,2],/g\(f\(−1\)\) = 3.+Wrong branch/]
]);

test("0606 1.6b touch selects a branch, follows open endpoints and tests a false inverse",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amInverseBranchesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amInverseBranchesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-branch-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await expect(result).toContainText("f⁻¹(4) = 0");
  await tap("Other branch");
  await expect(result).toContainText("f⁻¹(4) = −4");
  await tap("Inverse");
  await expect(lab.locator("[data-trace]")).toHaveCount(1);
  await visit(6);
  await tap("Reverse opening");
  await expect(result).toContainText("excluded");
  await touch(242,170);
  await expect(result).toContainText("f⁻¹(1) = 2");
  await visit(12);
  await expect(lab.locator("[data-branch-cap=closed]")).toHaveCount(4);
  await tap("Next endpoints");
  await expect(lab.locator("[data-branch-cap=open]")).toHaveCount(2);
  await touch(242,170);
  await expect(lab.locator("[data-returned]")).toHaveCount(0);
  await visit(17);
  await expect(result).toContainText("f⁻¹(3) = 6");
  await tap("Change root sign");
  await expect(result).toContainText("excluded");
  await visit(23);
  await touch(220,170);
  await expect(result).toContainText("Only the vertex agrees");
  await touch(308,170);
  await expect(result).toContainText("Wrong branch");
  await tap("Switch candidate");
  await expect(result).toContainText("Branch confirmed");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amInverseRulesDeck,"Find and use an inverse function",[
  [1,[2,3,-2,1,2],/f⁻¹\(−2\) = −5\/4/],
  [6,[3,4,3,3,2],/f⁻¹\(3\) = −5\/2/],
  [12,[2,-1,2,2,1,2],/x ≠ 2 · y ≠ −1.+excluded input/],
  [17,[3,2,1,-2,1,2],/x ≠ 1 · y ≠ 2.+y = 8\/3/],
  [23,[1,1,0,0,1,2],/This input alone works.+Wrong candidate/]
]);

test("0606 1.6a touch undoes a rule, tests both gaps and rejects a single matching input",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amInverseRulesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amInverseRulesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-rule-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await expect(result).toContainText("f⁻¹(4) = 2");
  await tap("Forward machine");
  await touch(304,273);
  await expect(result).toContainText("f(2) = 4");
  await visit(6);
  await expect(lab.locator("[data-algebra] tr")).toHaveCount(4);
  await tap("Next denominator");
  await expect(lab.locator("[data-stage]")).toHaveText(["2","4","2","2/3"]);
  await visit(13);
  await expect(lab.locator("[data-branch]")).toHaveCount(2);
  await expect(lab.locator("[data-probe]")).toHaveCount(0);
  await tap("Show inverse");
  await expect(lab.locator("[data-gap]")).toHaveAttribute("data-gap","-2");
  await expect(lab.locator("[data-probe]")).toHaveCount(1);
  await tap("Test the gap");
  await expect(result).toContainText("excluded input");
  await visit(17);
  await tap("Show inverse");
  await expect(result).toContainText("y = 4");
  await touch(286,160);
  await expect(lab.locator("[data-probe]")).toHaveCount(0);
  await visit(23);
  await expect(result).toContainText("This input alone works");
  await tap("Swap order");
  await expect(result).toContainText("Fails at this input");
  await tap("Next candidate");
  await tap("Next candidate");
  await expect(result).toContainText("Inverse confirmed");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amInverseExistenceDeck,"Invert a quadratic on a single branch",[
  [1,[0,1,3,1,2],/Output 3 from 3.+Inverse exists/],
  [6,[5,1,2],/all inputs.+No inverse/],
  [11,[1,-1,1,2,2],/y = 3.+−3, 1.+No inverse/],
  [16,[1,2,0,4,2],/x values −1.+Inverse exists/],
  [22,[1,2,1,1,2],/π\/3.+Inverse exists.+decreasing/]
]);

test("0606 1.5 touch reverses arrows, sweeps a level and restricts each side",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amInverseExistenceDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amInverseExistenceDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-existence]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await expect(lab.locator("[data-return=true]")).toHaveCount(2);
  await tap("Omit input 1");
  await expect(result).toContainText("Inverse exists");
  await touch(356,287);
  await expect(result).toContainText("outside the range");
  await visit(6);
  await touch(226,215);
  await expect(lab.locator("[data-meeting]")).toHaveCount(1);
  await expect(result).toContainText("No inverse");
  await visit(11);
  await touch(310,130);
  await expect(result).toContainText("x values 0, 2");
  await tap("Use modulus");
  await touch(58,130);
  await expect(result).toContainText("y = 3");
  await visit(16);
  await tap("Remove left");
  await expect(result).toContainText("Inverse exists");
  await tap("Remove right");
  await expect(result).toContainText("one allowed input");
  await visit(22);
  await expect(lab.locator("[data-meeting]")).toHaveCount(3);
  await tap("Next interval");
  await tap("Radians");
  await expect(result).toContainText("Inverse exists");
  await tap("Use cosine");
  await expect(result).toContainText("No inverse");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amModulusWavesDeck,"Sketch the modulus of a graph",[
  [1,[1,0,-2.5,1,2],/−2 · Corner.+1 · Smooth touch.+Sharp corners · 1/],
  [6,[2,2,2,1,2],/Known point \(0, 4\).+Both graphs match/],
  [11,[1,3,2,90,1,1,2],/Period π\/2.+range 0 to 3/],
  [17,[0,-1,270,0,1,2],/f\(x\) = −3.+Period 360°.+30°, 150°/],
  [22,[1,1,2,3,0,2],/Both graphs match.+Period 60°.+30°, 90°/]
]);

test("0606 1.4b touch changes cubic contacts, folded periods and trial parameters",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amModulusWavesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amModulusWavesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-wave-fold]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await expect(lab.locator("[data-contact]")).toHaveCount(3);
  await touch(298,160);
  await expect(lab.locator("[data-move]")).toHaveCount(1);
  await tap("Next cubic");
  await expect(result).toContainText("Smooth touch");
  await tap("Modulus only");
  await expect(lab.locator("[data-signed]")).toHaveCount(0);
  await visit(6);
  await touch(346,354);
  await expect(result).toContainText("Both graphs match");
  await tap("Reverse sign");
  await expect(result).toContainText("Both graphs match");
  await visit(11);
  await tap("Next multiplier");
  await tap("Radians");
  await expect(result).toContainText("Period π/2");
  await touch(181,165);
  await expect(result).toContainText("x = 3π/4");
  await visit(17);
  await expect(result).toContainText("Period 360°");
  await tap("Clear shift");
  await expect(result).toContainText("Period 180°");
  await visit(22);
  await tap("Next multiplier");
  await touch(346,354);
  await expect(lab.locator("[data-scale]")).toHaveAttribute("data-scale","3");
  await expect(result).toContainText("Both graphs match");
  await tap("Use cosine");
  await expect(result).toContainText("Compare peaks and zeros");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amModulusGraphsDeck,"Sketch the modulus of a graph",[
  [1,[2,1,1,2],/Zeros at −2, 2.+f\(x\) = −3.+Reflect this point/],
  [6,[4,-3,0,1,2],/Zero at 3\/2.+1 corner/],
  [11,[-2,2,3,3,1,2],/Corner at x = −2.+Trial height 6.+Match/],
  [16,[0,2,1,1,1,2],/Zero at 0.+0 corners/],
  [22,[1,2,3,2,0,2],/Zeros at −1 and 3.+Trial height 8.+Try again/]
]);

test("0606 1.4a touch follows folds, signs and two recovered equations",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amModulusGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amModulusGraphsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-modulus-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await expect(lab.locator("[data-reflected]")).toHaveCount(1);
  await touch(261,177);
  await expect(result).toContainText("On the axis");
  await tap("Modulus only");
  await expect(lab.locator("[data-inner]")).toHaveCount(0);
  await expect(lab.locator("[data-fold]")).toHaveCount(1);
  await visit(6);
  await tap("Reverse gradient");
  await expect(result).toContainText("Zero at −3/2");
  await visit(11);
  await touch(340,93);
  await expect(result).toContainText("Trial height 6. Match.");
  await tap("Reverse inner sign");
  await expect(result).toContainText("Trial height 6. Match.");
  await visit(16);
  await expect(lab.locator("[data-zero]")).toHaveCount(2);
  await tap("Next vertex");
  await tap("Next vertex");
  await expect(lab.locator("[data-zero]")).toHaveCount(1);
  await expect(result).toContainText("0 corners");
  await tap("Next vertex");
  await expect(result).toContainText("No real zeros");
  await visit(22);
  await touch(220,146);
  await expect(lab.locator("[data-trial-height]")).toHaveAttribute("data-trial-height","8");
  await tap("Next magnitude");
  await expect(result).toContainText("Trial height 12. Match.");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amFunctionNotationDeck,"Read a mapping and explain its type",[
  [1,[3,-1,2],/f\(−1\).+−1\/2/],
  [7,[2,3,2],/f\(2\) = 0.+g\(0\) = 2.+gf\(2\) = 2/],
  [12,[-1,1,2,1,2],/Coefficient of x is −3.+Constant 3/],
  [17,[1,2,1,1,2],/No real inputs/],
  [22,[3,1,3,2],/1\/f\(1\).+no value/]
]);

test("0606 1.3 touch follows two table rows, a negated bracket and an inverse",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amFunctionNotationDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amFunctionNotationDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-notation-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(4);
  await touch(262,280);
  await expect(result).toContainText("no value");
  await tap("Next rule");
  await expect(result).toContainText("√(4) · 2");
  await visit(9);
  await expect(lab.locator("[data-lookup] tbody td")).toHaveCount(10);
  await touch(380,280);
  await expect(result).toContainText("fg(2) = 1");
  await tap("Next operation");
  await expect(result).toContainText("gf(2) = 2");
  await visit(12);
  await expect(lab.locator("[data-expansion] tbody tr")).toHaveCount(3);
  await expect(lab.locator("[data-expansion] tbody tr").first().locator("td")).toHaveText(["1","4","4"]);
  await tap("Negate x");
  await expect(result).toContainText("Coefficient of x is −2. Constant 3");
  await touch(220,280);
  await expect(result).toContainText("Coefficient of x is 2. Constant 3");
  await visit(17);
  await touch(220,184);
  await expect(lab.locator("[data-input-point]")).toHaveCount(1);
  await touch(220,211);
  await expect(lab.locator("[data-input-point]")).toHaveCount(0);
  await visit(22);
  await expect(result).toContainText("f(7) · 15");
  await tap("Next notation");
  await expect(result).toContainText("(7)² · 49");
  await tap("Next notation");
  await expect(result).toContainText("2t = 2 · 1");
  await tap("Next notation");
  await expect(result).toContainText("1/(7) · 1/7");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amFunctionRangesDeck,"Find all allowed inputs and outputs",[
  [1,[0,-3,1,1,0,2],/Domain −2 < x < 2.+Range y = −3/],
  [6,[1,2,1,1,2,2],/Domain x ≤ 1.+Range y ≤ 2.+no output/],
  [12,[2,-1,3,3,2],/Domain x ≠ 2.+Range y ≠ −1.+x ≈ 2.5/],
  [17,[0,1,0,1,2,2],/Range 1 ≤ y ≤ 5/],
  [22,[3,1,3,2],/Domain −3 < x < 3.+Range y ≥ 1.+no output/]
]);

test("0606 1.2 touch opens limits, tests a missing height and checks the root divisor",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amFunctionRangesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amFunctionRangesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-range-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await tap("Open left end");
  await expect(result).toContainText("Range −3 < y ≤ 5");
  await tap("Reverse slope");
  await expect(result).toContainText("Range −3 ≤ y < 5");
  await visit(6);
  await touch(213,167);
  await expect(result).toContainText("no output");
  await tap("Reflect horizontally");
  await expect(lab.locator("[data-output]")).toHaveCount(1);
  await tap("Subtract the root");
  await expect(result).toContainText("Range y ≤ 1");
  await visit(14);
  await expect(lab.locator("[data-branch]")).toHaveCount(2);
  await tap("Test missing height");
  await expect(result).toContainText("no input");
  await touch(178,167);
  await expect(result).toContainText("y = 0 · x = 4");
  await visit(19);
  await expect(lab.locator('[data-strip="range"] [data-cap="out"]')).toHaveCount(0);
  await tap("Open right end");
  await expect(result).toContainText("Range 1 ≤ y < 5");
  await visit(22);
  await expect(result).toContainText("Range 0 ≤ y ≤ 4");
  await tap("Divide by the root");
  await expect(result).toContainText("no output");
  await touch(213,180);
  await expect(result).toContainText("x = 0 · y = 1");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amMappingFunctionsDeck,"Read a mapping and explain its type",[
  [1,[1,2,3,4,3,1,1,2],/Not a function.+Split at 3/],
  [6,[1,3,4,2],/Many-one function.+Range \{0, 1, 3\}/],
  [12,[4,1,1,2],/whole segment.+Many-one function/],
  [17,[0,2,3,1,2],/One-one function.+Input 4 → 2/],
  [22,[1,3,0,2,1,2],/g\(3\) = -1.+Blocked at f/]
]);

test("0606 1.1 touch edits arrows, plots the same pairs, reverses and traces both orders",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amMappingFunctionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amMappingFunctionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-mapping-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(2);
  await expect(result).toContainText("Missing at 3");
  await touch(86,221);await touch(354,221);
  await expect(result).toContainText("One-one function");
  await tap("Add second arrow");
  await expect(result).toContainText("Split at 3");
  await expect(lab.locator("[data-arrow]")).toHaveCount(5);
  await tap("Plot pairs");
  await expect(lab.locator("[data-pair]")).toHaveCount(5);
  await tap("Remove second arrow");
  await expect(result).toContainText("One-one function");
  await visit(7);
  await touch(86,287);
  await expect(result).toContainText("Input 2 → 4");
  await visit(12);
  await expect(lab.locator("[data-match]")).toHaveCount(2);
  await touch(166,190);
  await expect(lab.locator("[data-match]")).toHaveCount(1);
  await tap("Horizontal scan");
  await touch(180,149);
  await expect(result).toContainText("y = 2 · 1 intersection");
  await visit(17);
  await tap("Reverse arrows");
  await expect(result).toContainText("Split at 4");
  await tap("Next domain");await tap("Next domain");
  await expect(result).toContainText("One-one function");
  await visit(27);
  await touch(292,272);
  await expect(result).toContainText("Blocked at f");
  await tap("Swap order");
  await expect(result).toContainText("gf(3) = 3");
  await tap("Swap order");
  await touch(328,272);
  await expect(result).toContainText("fg(4) = 1");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amTrigProofsDeck,"Recognise a constant trigonometric expression",[
  [1,[1,0,4,2],/Counterexample.+False claim/],
  [6,[0,180,3,2],/Outside the original domain.+denominator is zero/],
  [11,[3,30,4,2],/Left ≈ 2.667 · right ≈ 2.667/],
  [17,[2,60,4,2],/Equal at this angle.+Left ≈ 1 · right ≈ 1/],
  [22,[2,45,3,2,2],/Correct reason for line 3/]
]);

test("0606 10.6 touch challenges a claim, reveals justified lines and keeps exclusions",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amTrigProofsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amTrigProofsDeck.fullLesson[n-1].title);
  };
  const result=lab.locator("[data-proof-result]"),svg=lab.locator("svg[role=img]").first();
  const table=lab.locator("[data-proof-table]"),rows=table.locator("tbody tr");
  const touch=async(x:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:250*box!.height/402}});
  };
  await visit(1);
  await expect(svg).toContainText("Equal at this angle");
  await touch(52);
  await expect(svg).toContainText("Counterexample");
  await tap("Show all lines");
  await tap("Explain");
  await expect(rows).toHaveCount(4);
  await expect(rows.last()).toContainText("right side is 1");
  await visit(6);
  await expect(rows).toHaveCount(2);
  await tap("Next line");
  await expect(rows).toHaveCount(3);
  await tap("Explain");
  await expect(rows.last()).toContainText("Use one denominator");
  await visit(11);
  await touch(136);
  await tap("Check values");
  await expect(result).toContainText("Outside the original domain");
  await visit(17);
  await touch(220);
  await expect(lab.locator("[data-hole]")).toHaveCount(1);
  await expect(svg).toContainText("A denominator is zero");
  await visit(22);
  await tap("Explain");
  await expect(rows.nth(2)).toContainText("Choose below");
  await tap("Check values");
  await expect(result).toContainText("Reconsider line 3");
  await tap("Use the unit circle.");
  await expect(result).toContainText("Correct reason for line 3");
  await tap("Next proof");
  await tap("Cancel a non-zero factor.");
  await expect(result).toContainText("Correct reason for line 3");
  await tap("Show all lines");
  await expect(rows).toHaveCount(4);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amMixedTrigDeck,"A squared equation has two signs",[
  [1,[0,2,0,2,0,2],/Reject 2.+2 solutions · x values 30°, 150°/],
  [7,[1,5,1,0,0,2],/4 solutions · x values 0°, 120°, 240°, 360°/],
  [12,[1,5,0,6,0,2],/2 solutions · x values 90°, 270°/],
  [17,[2,3,0,0,0,2],/t values none.+0 solutions/],
  [23,[4,3,1,0,0,0,2],/u values 60°, 240°, 420°.+3 solutions · x values 10°, 70°, 130°/]
]);

test("0606 10.5b touch separates ratio roots, legal angles and a shifted boundary",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amMixedTrigDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amMixedTrigDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-mixed-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(3);
  await touch(380,150);
  await expect(svg).toContainText("t = 2 · P(t) = 0");
  await expect(result).toContainText("Reject 2");
  await tap("Next equation");
  await expect(lab.locator("[data-mixed-root]")).toHaveCount(1);
  await expect(result).toContainText("2 solutions");
  await visit(8);
  await tap("Exclude right end");
  await expect(lab.locator("[data-open]")).toHaveCount(1);
  await expect(result).toContainText("3 solutions · x values 0°, 120°, 240°");
  await visit(12);
  await touch(220,87);
  await expect(svg).toContainText("90° · outside domain");
  await tap("Switch ratio");
  await expect(svg).toContainText("90° · allowed, misses target");
  await visit(17);
  await expect(lab.locator("[data-candidate]")).toHaveCount(4);
  await expect(lab.locator("[data-blocked]")).toHaveCount(2);
  await touch(220,255);
  await expect(svg).toContainText("180° · outside domain");
  await visit(26);
  await tap("Include right end");
  await expect(result).toContainText("4 solutions · x values 0, π/3, 2π/3, π");
  await tap("Next multiplier");
  await expect(result).toContainText("2 solutions · x values 0, π");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amIntervalTrigDeck,"Find every solution in the domain",[
  [1,[9,0,2],/1 solution · x = 90°/],
  [6,[9,0,1,0,2],/1 solution · x = 360°/],
  [11,[4,4,1,0,2],/5 solutions · x = −360°, −180°, 0°, 180°, 360°/],
  [17,[2,3,0,2],/cos x = 0.+2 solutions · x = 90°, 270°/],
  [23,[1,5,3,-1,1,0,2],/u values 60°, 300°, 420°.+3 solutions · x = 30°, 110°, 150°/]
]);

test("0606 10.5a touch follows an open end, a zero target and a shifted last root",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amIntervalTrigDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amIntervalTrigDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-interval-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:box!.width/2,y:y*box!.height/402}});
  };
  await visit(1);
  await tap("Compare 0.5 and 0.6");
  await expect(result).toContainText("≈36.87°, ≈143.13°");
  await touch(281);
  await expect(result).toContainText("1 solution · x = 270°");
  await visit(6);
  await tap("Exclude left end");
  await expect(result).toContainText("1 solution · x = 360°");
  await tap("Exclude right end");
  await expect(lab.locator("[data-rejected]")).toHaveCount(2);
  await expect(result).toContainText("0 solutions");
  await visit(11);
  await expect(lab.locator("[data-pole]")).toHaveCount(2);
  await touch(176);
  await expect(result).toContainText("−180°, 0°, 180°");
  await tap("Use radians");
  await expect(result).toContainText("−π, 0, π");
  await visit(17);
  await tap("Set target to zero");
  await expect(result).toContainText("0 solutions");
  await tap("Next function");
  await expect(result).toContainText("0 solutions");
  await tap("Next function");
  await expect(result).toContainText("90°, 270°");
  await visit(25);
  await tap("Exclude right end");
  await expect(lab.locator("[data-rejected]")).toHaveCount(1);
  await expect(result).toContainText("2 solutions · x = 60°, 100°");
  await tap("Next shift");
  await expect(result).toContainText("3 solutions · x = 0°, 80°, 120°");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amTrigIdentitiesDeck,"Read an exact trigonometric value",[
  [1,[90,2],/Sine squared ≈ 1.+Cosine squared ≈ 0/],
  [6,[5,1,0,2],/Cannot divide by zero/],
  [12,[2,-1,4,0,2],/Coefficient 3.+Constant -4.+sin A ≠ 0/],
  [17,[1,4,1,1,2],/2 solutions.+≈0.644, ≈2.50/],
  [22,[0,1,1,1,0,2],/3 lost · 2 left.+Lost at 0°, 180°, 360°/]
]);

test("0606 10.4 touch preserves squares, rejects zero division and restores lost roots",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amTrigIdentitiesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amTrigIdentitiesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-identity-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await tap("Reflect in x-axis");
  await expect(result).toContainText("Unit circle · 210°");
  await expect(result).toContainText("Sine squared ≈ 0.25");
  await touch(220,56);
  await expect(lab.locator("[data-angle]")).toHaveAttribute("data-angle","90");
  await visit(9);
  await expect(result).toContainText("Cannot divide by zero");
  await tap("Divide by sin²");
  await expect(result).toContainText("cosec² = 1. cot² = 0");
  await tap("Swap legs");
  await expect(result).toContainText("Cannot divide by zero");
  await visit(12);
  await tap("Keep the other ratio");
  await expect(result).toContainText("Coefficient -1. Constant 3");
  await visit(17);
  await touch(200,179);
  await expect(result).toContainText("45°, 135°");
  await tap("Next interval");
  await expect(lab.locator("[data-solution]")).toHaveCount(4);
  await visit(22);
  await expect(lab.locator("[data-open]")).toHaveCount(1);
  await tap("Try division");
  await expect(lab.locator("[data-lost]")).toHaveCount(2);
  await tap("Include right end");
  await expect(lab.locator("[data-lost]")).toHaveCount(3);
  await tap("Restore factor");
  await expect(lab.locator("[data-solution]")).toHaveCount(5);
  await expect(lab.locator("[data-lost]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amTangentGraphsDeck,"Label the vertical asymptotes",[
  [1,[3,0,2,1,2],/Asymptote · no height.+x = −π\/6, π\/6/],
  [7,[2,-1,-4,0,2],/Point fits.+Point \(−22.5°, −4\)/],
  [12,[2,10,-1,1,2],/Centre height -1 · period 2π\/3/],
  [17,[2,-6,6,0,2],/4 asymptotes · 3 pieces/],
  [23,[7,1,-1,1,2],/2 intersections.+x = 3π\/16, 7π\/16/]
]);

test("0606 10.3b touch distinguishes labelled gaps, open boundaries and actual curve hits",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amTangentGraphsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amTangentGraphsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-branch-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  const poles=lab.locator("[data-asymptote]"),pieces=lab.locator("[data-branch=wave]");
  await visit(1);
  await expect(result).toContainText("Asymptote · no height");
  await touch(91,165);
  await expect(result).toContainText("Height 1");
  await tap("Use radians");
  await expect(poles).toHaveText(["π/2","3π/2"]);
  await visit(7);
  await touch(316,147);
  await expect(result).toContainText("Point fits");
  await tap("Next point");
  await expect(result).toContainText("Try y = −1");
  await visit(12);
  await tap("Move up");
  await expect(result).toContainText("Centre height -2");
  await expect(poles).toHaveText(["−270°","270°"]);
  await visit(17);
  await expect(poles).toHaveCount(2);
  await expect(pieces).toHaveCount(1);
  await tap("Extend right");
  await expect(pieces).toHaveCount(2);
  await touch(106,100);
  await expect(pieces).toHaveCount(3);
  await visit(23);
  await expect(lab.locator("[data-hit]")).toHaveCount(2);
  await tap("Next level");
  await expect(result).toContainText("135°, 315°");
  await tap("Next interval");
  await expect(lab.locator("[data-hit]")).toHaveCount(1);
  await expect(lab.locator("[data-axis-mark]")).toHaveText(["−90°","0°","90°"]);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amScaledWavesDeck,"Read a maximum from the midline",[
  [1,[4,2,-2,0,2],/Point fits.+Point \(60°, −2\)/],
  [6,[0,4,-2,0,2],/Midline −2 · range -6 to 2/],
  [11,[9,1,1,2],/Quarter step 3π\/5 · y = 6/],
  [18,[6,-4,4,0,2],/Min −1 · max 3/],
  [23,[7,4,3,-2,1,2],/All three settings match.+Target y = 4sin\(3x\/2\) − 2/]
]);

test("0606 10.3a touch places a point, changes the domain and fits the target",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amScaledWavesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amScaledWavesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-wave-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await expect(lab.locator("tbody tr")).toHaveCount(5);
  await touch(136,144);
  await expect(result).toContainText("Point fits");
  await tap("Next point");
  await expect(result).toContainText("Try y = 1");
  await visit(6);
  await tap("Undo shift");
  await expect(result).toContainText("range -4 to 4");
  await visit(11);
  await tap("Use radians");
  await touch(317,180);
  await expect(result).toContainText("Point (3π, −1)");
  await visit(18);
  await tap("Trim right");
  await expect(result).toContainText("max ≈ 2.414");
  await touch(166,130);
  await expect(result).toContainText("Min −1");
  await expect(lab.locator("[data-limit]").first()).toHaveAttribute("data-limit","-90");
  await visit(24);
  await tap("Next multiplier");
  await expect(result).toContainText("All three settings match");
  await expect(lab.locator("[data-trace]")).toHaveCount(2);
  await tap("Next height");
  await expect(result).toContainText("Check the vertical span");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amAmplitudePeriodDeck,"Read a point on a basic graph",[
  [1,[0,90,2,0,2],/Different heights.+Heights 1 and −1/],
  [6,[1,3,-4,1,2],/Amplitude 3 · midline -4.+Range -7 to -1/],
  [11,[0,3,1,2],/Amplitude 1 · period 4π\/3/],
  [17,[4,6,1,2],/Period π\/4 · no amplitude.+Gaps at π\/8 and 3π\/8/],
  [22,[0,3,4,0,2],/Amplitude 3 · period 180°/]
]);

test("0606 10.2 touch tests a false repeat, rescales height and compares branches",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amAmplitudePeriodDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amAmplitudePeriodDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-cycle-result]"),svg=lab.locator("svg[role=img]").first();
  const touch=async(x:number,y:number)=>{
    const box=await svg.boundingBox();
    await svg.tap({position:{x:x*box!.width/440,y:y*box!.height/402}});
  };
  await visit(1);
  await expect(result).toContainText("Equal height · different phase");
  await touch(91,130);
  await expect(result).toContainText("Heights 1 and −1");
  await tap("Next gap");
  await tap("Next gap");
  await expect(result).toContainText("Same phase");
  await expect(lab.locator("[data-gap]")).toHaveAttribute("data-gap","360");
  await visit(6);
  await tap("Centre on zero");
  await touch(136,160);
  await expect(result).toContainText("Amplitude 2 · midline 0");
  await visit(11);
  await tap("Next multiplier");
  await tap("Use radians");
  await expect(result).toContainText("period π/2");
  await visit(17);
  await expect(lab.locator("[data-curve=current]")).toHaveCount(3);
  await tap("Next multiplier");
  await expect(lab.locator("[data-pole]").first()).toHaveAttribute("data-pole","60");
  await tap("Next vertical factor");
  await expect(result).toContainText("Period 120° · no amplitude");
  await visit(22);
  await expect(lab.locator("[data-curve=original]")).toHaveCount(1);
  await tap("Use sine");
  await tap("Next vertical factor");
  await expect(result).toContainText("6sin(3x)");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amReciprocalTrigDeck,"Read an exact trigonometric value",[
  [1,[4,-2,3,2],/cosec θ = -2\/3\. sin θ · no angle/],
  [6,[90,0,2],/Parallel to the tangent line\. sec not defined · tan not defined/],
  [11,[2,1,0,2],/Input outside \[−1, 1\].+Acute angle 53.1°/],
  [16,[1,14,49,2],/Nearest 0.01 rad.+Angle 0.490 rad/],
  [21,[2,8,0,3,2],/208.1° · 3.632 rad.+Possible quadrants I and III/]
]);

test("0606 10.1b touch checks domains, tangent lines, inverse buttons, radians and signs",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amReciprocalTrigDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amReciprocalTrigDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-reciprocal-result]"),point=lab.locator("[data-intersection]");
  await visit(1);
  await tap("Change sign");
  await expect(result).toContainText("sec θ · 7/4");
  await tap("Change partner");
  await expect(lab.locator("[data-exclusion]")).toHaveText("no angle");
  await visit(6);
  await expect(point).toHaveAttribute("data-intersection","front");
  await tap("Quarter turn");
  await expect(point).toHaveAttribute("data-intersection","back");
  await tap("Use y = 1");
  await expect(point).toHaveAttribute("data-intersection","front");
  const svg=lab.locator("svg[role=img]").first(),box=await svg.boundingBox();
  await svg.tap({position:{x:328*box!.width/440,y:180*box!.height/402}});
  await expect(point).toHaveCount(0);
  await expect(result).toContainText("Parallel");
  await visit(11);
  await tap("cos⁻¹");
  await expect(result).toContainText("Correct key · 53.1°");
  await tap("cot");
  await tap("Next card");
  await expect(lab.locator("[data-screen]")).toHaveText("No real result");
  await tap("tan⁻¹");
  await expect(result).toContainText("Correct key · 67.4°");
  await visit(16);
  await tap("+0.01 rad");
  await expect(lab.locator("[data-trial]")).toHaveAttribute("data-trial","66");
  await tap("−0.01 rad");
  await expect(result).toContainText("Turn further");
  await visit(21);
  await expect(lab.locator("[data-match]")).toHaveCount(2);
  await expect(result).toContainText("157.4°");
  await tap("Change sign");
  await expect(result).toContainText("Wrong sign");
  await tap("Next quadrant");
  await tap("Next quadrant");
  await expect(result).toContainText("337.4°");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amUnitCircleDeck,"Read an exact trigonometric value",[
  [1,[-510,1,2],/Direction 210°. Quadrant III. Rotation −17π\/6 rad/],
  [6,[2,1,2],/sin √2\/2, cos √2\/2, tan 1/],
  [11,[270,2],/sin −, cos 0, tan not defined, cosec −, sec not defined, cot 0/],
  [16,[13,-1,1,2],/sin −√3\/2, cos 1\/2, tan −√3/],
  [22,[4,3,1,2],/sin -7\/25, cos -24\/25, tan 7\/24/]
]);

test("0606 10.1a touch turns, triangular constructions, reflections and reciprocal pairs",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amUnitCircleDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amUnitCircleDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const endpoint=lab.locator("[data-direction]"),shape=lab.locator("[data-whole]");
  const ratio=(name:string)=>lab.locator("[data-ratio="+name+"]");
  await visit(1);
  await tap("Add a turn");
  await expect(lab.locator("[data-rotation]")).toHaveAttribute("data-rotation","235");
  await tap("Add a turn");
  await expect(lab.locator("[data-turn]")).toHaveCount(2);
  await expect(endpoint).toHaveAttribute("data-direction","235");
  await tap("Show radians");
  await expect(lab.getByRole("img").first()).toHaveAccessibleName(/119π\/36 rad/);
  await tap("Subtract a turn");
  await visit(6);
  await expect(shape).toHaveAttribute("data-whole","equilateral");
  await tap("Hide other half");
  await expect(shape).toHaveCount(0);
  await tap("Next triangle");
  await tap("Next triangle");
  await tap("Show whole shape");
  await expect(shape).toHaveAttribute("data-whole","square");
  await expect(ratio("tan")).toHaveText("1");
  await visit(11);
  await tap("Reflect in x-axis");
  await expect(endpoint).toHaveAttribute("data-direction","205");
  await expect(ratio("tan")).toHaveText("+");
  await tap("Reflect in y-axis");
  await expect(endpoint).toHaveAttribute("data-direction","335");
  await visit(16);
  await tap("Reflect in y-axis");
  await expect(ratio("cos")).toHaveText("√3/2");
  const svg=lab.locator("svg[role=img]").first(),rect=await svg.boundingBox();
  await svg.tap({position:{x:220*rect!.width/440,y:70*rect!.height/402}});
  await expect(endpoint).toHaveAttribute("data-direction","90");
  await expect(ratio("cot")).toHaveText("0");
  await expect(ratio("tan")).toHaveText("not defined");
  await visit(22);
  await tap("Next sign pattern");
  await expect(ratio("sec")).toHaveText("-5/3");
  await tap("Swap legs");
  await expect(ratio("cosec")).toHaveText("-5/3");
  await expect(ratio("cot")).toHaveText("4/3");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amTwoCirclesDeck,"Using radii and centre distance",[
  [1,[5,2,3,2],/Internal contact\. One point ≈ \(0, 0\)/],
  [6,[1,2,3,2],/External contact\. One point ≈ \(1\.2, 1\.6\)/],
  [11,[13,2,2],/Common chord on x\+y = 4/],
  [17,[7,0,2],/Common chord on x = -4.*Length ≈ 6/],
  [22,[7,1,2],/Common chord on 2x-y = 4/]
]);

test("0606 8.4 touch checks both boundaries, coincidence and lines with and without a real chord",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amTwoCirclesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amTwoCirclesDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const kind=(s:string)=>expect(lab.locator("[data-meeting-kind]")).toHaveAttribute("data-meeting-kind",s);
  const points=lab.locator("[data-meet]"),line=lab.locator("[data-difference]");
  await visit(1);
  await kind("Two crossings");
  await tap("Difference");
  await kind("Internal contact");
  await expect(points).toHaveCount(1);
  await tap("Sum");
  await kind("External contact");
  await tap("Same centre");
  await kind("Concentric");
  const svg=lab.locator("svg[role=img]").first(),rect=await svg.boundingBox();
  await svg.tap({position:{x:252.4*rect!.width/440,y:184*rect!.height/404}});
  await kind("Separate");
  await visit(4);
  await kind("Coincident");
  await expect(lab).toContainText("Every point is shared");
  await visit(6);
  await tap("Grow second");
  await kind("Two crossings");
  await tap("Shrink second");
  await kind("External contact");
  await visit(14);
  await tap("Rescale second");
  await expect(lab).toContainText("3x²+3y²-24x-24y+66=0");
  await expect(line).toHaveAttribute("data-difference","x+y = 4");
  await visit(15);
  await expect(line).toHaveAttribute("data-difference","2x = 5");
  await expect(points).toHaveCount(0);
  await visit(19);
  await expect(lab.locator("[data-midpoint]")).toHaveAttribute("data-midpoint","-4,0");
  await tap("Next pair");
  await expect(lab.locator("[data-chord-squared]")).toHaveAttribute("data-chord-squared","20");
  await visit(22);
  await tap("Project onto x");
  await expect(lab.locator("[data-projection]")).toHaveCount(2);
  await tap("Hide projections");
  await expect(lab.locator("[data-projection]")).toHaveCount(0);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amCircleTangentsDeck,"The tangent perpendicular to a sloping radius",[
  [1,[3,0,2],/Tangent x = 2\. Vertical tangent/],
  [6,[2,2,1,2],/Tangent at P\. The directions are perpendicular/],
  [12,[3,2,2,2],/At P, 3x\+4y = 24\. At Q \(-6, -2\), 3x\+4y = -26/],
  [17,[3,8,-5,2],/OM = 4\. Two crossings/],
  [23,[3,6,10,2],/Two tangents\. Each squared tangent length is 64/]
]);

test("0606 8.3 touch rotates the contact, corrects a line and counts outside tangents",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amCircleTangentsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amCircleTangentsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-tangent-report]"),lines=lab.locator("[data-through]"),extra=lab.locator("[data-extra]");
  await visit(1);
  await tap("Quarter turn");
  await expect(lines).toHaveAttribute("data-through","-3,4");
  const svg=lab.locator("svg[role=img]").first(),rect=await svg.boundingBox();
  await svg.tap({position:{x:220*rect!.width/440,y:130*rect!.height/406}});
  await expect(result).toContainText("Tangent y = 5");
  await visit(6);
  await expect(extra).toHaveCount(1);
  await tap("Make perpendicular");
  await expect(extra).toHaveCount(0);
  await expect(lab.locator("[data-normal]")).toHaveCount(1);
  await tap("Try next line");
  await expect(extra).toHaveCount(1);
  await visit(12);
  await tap("At Q");
  await expect(lines).toHaveAttribute("data-through","-2,-4");
  await tap("Show pair");
  await expect(lines).toHaveCount(2);
  await visit(17);
  await tap("Move in");
  await expect(result).toContainText("Two crossings");
  await tap("Move out");
  await expect(result).toContainText("No crossing");
  await tap("Touch");
  await expect(result).toContainText("Contact (4, 3)");
  await visit(23);
  await tap("Inside");
  await expect(lines).toHaveCount(0);
  await tap("On circle");
  await expect(lines).toHaveCount(1);
  await tap("Outside");
  await expect(lines).toHaveCount(2);
  await expect(lab.locator("[data-normal]")).toHaveCount(2);
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amLineCircleDeck,"The two ends of a horizontal chord",[
  [1,[1,1,2,2],/Two intersections\. Points \(2, -2\) and \(2, 6\)/],
  [6,[1,-2,5,2],/Points \(-1, 7\) and \(3, -1\)/],
  [12,[9,1,5,2],/No intersection\. Discriminant = -36/],
  [17,[1,2,-6,2],/Foot \(3, 0\)\. Chord length ≈ 4\.472/],
  [23,[2,-9,2],/Tangent\. Contact \(3, -3\)\. Tangent intercepts -9 and 1/]
]);

test("0606 8.2 touch matches the two graph views, a perpendicular foot and both tangent limits",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amLineCircleDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLineCircleDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-cut-count]"),meet=lab.locator("[data-meeting]");
  await visit(1);
  await tap("Vertical");
  await expect(meet).toHaveCount(0);
  const svg=lab.locator("svg[role=img]").first(),rect=await svg.boundingBox();
  await svg.tap({position:{x:241.6*rect!.width/440,y:184*rect!.height/370}});
  await expect(result).toContainText("Points (2, -2) and (2, 6)");
  await visit(6);
  await tap("Decrease constant");
  await expect(lab.locator("[data-intercept]")).toHaveAttribute("data-intercept","0");
  await expect(meet).toHaveCount(2);
  await visit(12);
  for(const count of [2,1,0]){
    if(count!==2)await tap("Increase constant");
    await expect(meet).toHaveCount(count);
    await expect(lab.locator("[data-roots]")).toHaveAttribute("data-roots",String(count));
  }
  await tap("Decrease constant");
  await expect(result).toContainText("Contact (-2, 2)");
  await visit(17);
  await expect(lab.locator("[data-chord]")).toHaveAttribute("data-chord","8");
  await tap("Increase constant");
  await expect(lab.locator("[data-foot]")).toHaveAttribute("data-foot","0,4");
  await expect(lab.locator("[data-chord]")).toHaveAttribute("data-chord","6");
  await visit(24);
  await tap("Lower tangent");
  await expect(result).toContainText("Tangent. Contact (0, -1)");
  await tap("Through centre");
  await expect(meet).toHaveCount(2);
  await tap("Upper tangent");
  await expect(result).toContainText("Tangent. Contact (-4, 3)");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amCircleConditionsDeck,"The centre hidden in an expanded circle",[
  [1,[2,1,3,2],/Centre \(-4, 1\)\. Squared radius = 29/],
  [6,[4,4,-1,2],/Centre \(3\.5, 1\.5\)\. Squared radius = 6\.5/],
  [11,[4,1,2],/Centre \(1, 1\)\. Squared radius = 10/],
  [17,[2,4,2],/One centre\. Midpoint \(-2, 1\)/],
  [22,[3,3,2],/Centre \(3\/2, 1\)\. Squared radius = 65\/4/]
]);

test("0606 8.1b touch moves an endpoint and distinguishes missing, unique and paired circles",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const tap=(name:string)=>button(lab,name).tap();
  const visit=async(n:number)=>{
    await page.goto(amCircleConditionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amCircleConditionsDeck.fullLesson[n-1].title);
    await tap("Check values");
  };
  const result=lab.locator("[data-count]"),circle=lab.locator("[data-solution]");
  await visit(1);
  await tap("Match x");
  await expect(circle).toHaveAttribute("data-solution","9");
  await tap("Match y");
  await expect(circle).toHaveCount(0);
  await expect(result).toContainText("coincide");
  await visit(6);
  await tap("Match x");
  await expect(result).toContainText("Centre (-4, 3). Squared radius = 4");
  const svg=lab.locator("svg[role=img]").first(),rect=await svg.boundingBox();
  await svg.tap({position:{x:220*rect!.width/440,y:185*rect!.height/402}});
  await expect(lab.locator("[data-moving]")).toHaveAttribute("data-moving","0,5");
  await expect(result).toContainText("Centre (-2, 3). Squared radius = 8");
  await visit(13);
  await tap("Increase step");
  await expect(result).toContainText("Centre (-3, 3). Squared radius = 16");
  await tap("Other side");
  await expect(result).toContainText("Centre (1, -1). Squared radius = 16");
  await visit(17);
  await expect(circle).toHaveCount(2);
  await tap("Decrease radius");
  await tap("Decrease radius");
  await expect(circle).toHaveCount(1);
  await tap("Decrease radius");
  await expect(circle).toHaveCount(0);
  await expect(result).toContainText("exceeds the diameter");
  await visit(27);
  await expect(lab.locator("[data-bisector]")).toHaveCount(2);
  await expect(result).toContainText("collinear");
  await tap("Increase height");
  await expect(circle).toHaveCount(1);
  await expect(lab.locator("[data-vertex]")).toHaveAttribute("data-vertex","2,2");
  await tap("Next triangle");
  await expect(lab.locator("[data-vertex]")).toHaveAttribute("data-vertex","0,2");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amCircleEquationsDeck,"The centre hidden in an expanded circle",[
  [1,[-2,0,5,3,2],/Equation \(x\+2\)²\+y²=25\. CP² = 25/],
  [6,[4,3,3,2],/CP² = 8, r² = 10\. P is inside/],
  [11,[-1,5,9,2],/Coefficients 2, -10, 17/],
  [16,[4,2,2],/Centre \(1\.5, -2\.5\)\. Radius √6\.5/],
  [22,[5,26,2],/Critical F = 25\. Squared distance required = -1\. No real points/]
]);

test("0606 8.1a touch turns a radius, tests a point, reflects, rescales and crosses the critical value",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const visit=async(n:number)=>{
    await page.goto(amCircleEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amCircleEquationsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const centre=lab.locator("[data-centre]"),result=lab.locator("[data-circle-kind]");
  const probe=lab.locator("[data-probe]"),circle=lab.locator("[data-radius-squared]");
  const svg=lab.locator("svg[role=img]").first();
  const plot=async(x:number,y:number)=>{
    const rect=await svg.boundingBox();
    await svg.tap({position:{x:x*rect!.width/440,y:y*rect!.height/406}});
  };
  await visit(4);
  await tap("Turn 30°");
  await tap("Opposite point");
  await expect(probe).toHaveAttribute("data-probe","7");
  await plot(233.5,89.5);
  await expect(probe).toHaveAttribute("data-probe","3");
  await expect(circle).toHaveAttribute("data-radius-squared","25");
  await visit(6);
  await tap("Explain");
  await expect(result).toHaveCount(0);
  await tap("Check values");
  await expect(result).toContainText("P is on the circle");
  await tap("Line up with C");
  await tap("Level with C");
  await expect(result).toContainText("CP² = 0");
  await plot(316,196);
  await expect(result).toContainText("P is outside");
  await visit(11);
  await tap("Reflect in y-axis");
  await tap("Check values");
  await expect(result).toContainText("Coefficients -6, -8, 9");
  await tap("Reflect in x-axis");
  await expect(result).toContainText("Coefficients -6, 8, 9");
  await visit(19);
  await tap("Change scale");
  await expect(lab).toContainText("-3x²-3y²+9x-15y-6=0");
  await expect(centre).toHaveAttribute("data-centre","1.5,-2.5");
  await tap("Next card");
  await expect(circle).toHaveAttribute("data-radius-squared","25");
  await visit(22);
  await tap("Check values");
  await tap("Just below");
  await expect(circle).toHaveAttribute("data-radius-squared","1");
  await tap("Critical value");
  await expect(result).toContainText("One point (3, -2)");
  await expect(circle).toHaveCount(0);
  await expect(centre).toHaveCount(1);
  await tap("Just above");
  await expect(centre).toHaveCount(0);
  await expect(result).toContainText("No real points");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amMixedCircularDeck,"Two equal circles and their shared region",[
  [1,[6,10,1,2],/Union area ≈ 181\.97 cm²\. Boundary ≈ 50\.27 cm/],
  [6,[3,0,2],/Overlap area ≈ 24\.22 cm²\. Boundary ≈ 19\.81 cm/],
  [11,[36,6,2],/Angle = 2 rad\. Arc = 12 cm\. Perimeter = 24 cm/],
  [15,[8,6,3,2],/Radii = 4 and 7 cm\. Area = 33 cm²/],
  [19,[6,5,0,2],/Gap area ≈ 3\.86 cm²\. Boundary ≈ 13\.20 cm/],
  [23,[16,10,4,1,2],/Straight edges = 44 cm\. Area ≈ 147\.43 cm²/]
]);

test("0606 9.1f touch changes overlap, tests feasibility and traces all six models",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const visit=async(n:number)=>{
    await page.goto(amMixedCircularDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amMixedCircularDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const result=lab.locator("[data-mixed-result]");
  const value=(v:string)=>expect(result).toHaveAttribute("data-mixed-result",v);
  await visit(1);
  await tap("Explain");
  await expect(result).toHaveCount(0);
  await tap("Check values");
  await value("44.22,25.13");
  await tap("Show union");
  await value("181.97,50.27");
  await expect(lab.locator("[data-shape]")).toHaveAttribute("data-shape","union");
  await tap("Show overlap");
  const svg=lab.locator("svg[role=img]").first();
  const rect=await svg.boundingBox();
  await svg.tap({position:{x:252*rect!.width/440,y:175*rect!.height/416}});
  await value("32.21,22.26");
  for(const distance of [0.8,0.9,1]){
    await svg.tap({position:{x:(139+94*distance)*rect!.width/440,y:175*rect!.height/416}});
    const guards=await svg.locator("[data-centre]").evaluateAll(nodes=>nodes.map(node=>{
      const x=Number(node.getAttribute("x")),y=Number(node.getAttribute("y"))-7;
      const p=Number(node.parentElement!.querySelector("[data-centres]")!.getAttribute("cx"));
      return Math.min(Math.abs(Math.hypot(x,y)-94),Math.abs(Math.hypot(x-p,y)-94));
    }));
    expect(guards).toHaveLength(2);
    expect(Math.min(...guards)).toBeGreaterThan(13);
  }
  await visit(6);
  await tap("Check values");
  await value("239.39,58.39");
  await tap("Next card");
  await value("26.57,21.42");
  await visit(14);
  await tap("Check values");
  await value("impossible");
  await expect(lab.locator("[data-sector]")).toHaveCount(0);
  await tap("Increase radius");
  await value("108/25");
  await expect(lab.locator("[data-sector]")).toHaveCount(1);
  await visit(15);
  await tap("Check values");
  await value("2");
  await tap("Increase difference");
  await value("9/4");
  await visit(19);
  await tap("Check values");
  await value("8.56,18.90");
  await tap("Sector");
  await expect(lab.locator("[data-piece]")).toHaveAttribute("data-piece","2");
  await tap("Gap");
  await value("8.56,18.90");
  await tap("Next angle");
  await value("10.81,21.35");
  await visit(23);
  await tap("Check values");
  await value("223.73,61.42");
  await tap("Cut both corners");
  await expect(lab.locator("[data-cut]")).toHaveCount(2);
  await value("195.45,58.85");
  await tap("Restore one corner");
  await value("223.73,61.42");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amCompoundCircularDeck,"A ring sector with concentric arcs",[
  [1,[3,5,20,2],/Area = 55 cm²\. Perimeter = 32 cm/],
  [6,[4,15,0,2],/Exact area = 120 \+ 8π cm²/],
  [12,[2,24,2,2],/Outer perimeter = 72 cm\. Area ≈ 262\.87 cm²/],
  [17,[6,5,0,2],/Gap area ≈ 7\.73 cm²\. Perimeter ≈ 21\.42 cm/],
  [22,[6,4,15,20,2],/Exposed step = 2 cm\. Area = 43 cm²/]
]);

test("0606 9.1e touch traces edges, flips an end, drills holes and moves the shared join",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const visit=async(n:number)=>{
    await page.goto(amCompoundCircularDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amCompoundCircularDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const result=lab.locator("[data-compound-result]");
  const value=(v:string)=>expect(result).toHaveAttribute("data-compound-result",v);
  const point=async(x:number,y:number)=>{
    const svg=lab.locator("svg[role=img]").first();
    const rect=await svg.boundingBox();
    await svg.tap({position:{x:x*rect!.width/440,y:y*rect!.height/420}});
  };
  await visit(1);
  await tap("Explain");
  await expect(result).toHaveCount(0);
  await tap("Check shape");
  await value("65,36");
  await point(220,56);
  await value("48.75,29.5");
  await tap("Larger angle");
  await value("65,36");
  await visit(6);
  await tap("Check shape");
  await value("137.13,48.57");
  await tap("Cut notch");
  await expect(lab.locator("[data-bend]")).toHaveAttribute("data-bend","in");
  await value("86.87,48.57");
  await tap("Add cap");
  await value("137.13,48.57");
  await visit(12);
  await tap("Fill one hole");
  await tap("Check shape");
  await value("240,64");
  await tap("Drill a hole");
  await tap("Drill a hole");
  await expect(lab.locator("[data-hole]")).toHaveCount(2);
  await value("183.45,101.70");
  await visit(17);
  await tap("Check shape");
  await value("6.82,23.11");
  for(const name of ["Sector","Gap","Two triangles"]){
    await tap(name);
    await expect(lab.locator("[data-layer]")).toHaveAttribute("data-layer",name);
    await value("6.82,23.11");
  }
  await tap("Next angle");
  await value("11.53,27.76");
  await visit(22);
  await tap("Check shape");
  await value("50.75,31.5");
  await tap("Equal radii");
  await expect(lab.locator("[data-step]")).toHaveAttribute("data-step","0");
  await value("80,36");
  await point(272,176);
  await expect(lab.locator("[data-seam]")).toHaveAttribute("data-seam","4");
  await value("44,30");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amChordsAndSegmentsDeck,"The region cut off by a chord",[
  [1,[8,0,1,2],/AB = 16 cm\. OM = 6 cm\. Radius = 10 cm/],
  [6,[6,15,2],/Chord ≈ 8\.49 cm/],
  [12,[5,16,0,2],/Perimeter ≈ 15\.17 cm/],
  [17,[6,16,2,2],/Segment area to 2 d\.p\. ≈ 10\.81 cm²/],
  [22,[7,23,1,2],/Major segment area ≈ 119\.85 cm²/]
]);

test("0606 9.1d touch folds the chord, moves its endpoints, separates layers and swaps segments",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const visit=async(n:number)=>{
    await page.goto(amChordsAndSegmentsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amChordsAndSegmentsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const result=lab.locator("[data-chord-result]");
  const value=(v:string)=>expect(result).toHaveAttribute("data-chord-result",v);
  const point=async(x:number,y:number)=>{
    const svg=lab.locator("svg[role=img]").first();
    const rect=await svg.boundingBox();
    await svg.tap({position:{x:x*rect!.width/440,y:y*rect!.height/430}});
  };
  await visit(1);
  await tap("Fold halves");
  await expect(lab.locator("[data-folded=true]")).toHaveAttribute("transform","scale(-1 1)");
  await tap("Explain");
  await expect(result).toHaveCount(0);
  await tap("Check figure");
  await value("8");
  await tap("Swap unknown");
  await value("3");
  await tap("Next card");
  await value("5");
  await visit(6);
  await tap("Check figure");
  await value("8.00");
  const rim=await lab.locator("svg[role=img] circle").first().boundingBox();
  const mid=await lab.locator("[data-midpoint]").boundingBox();
  expect(mid!.y+mid!.height).toBeLessThan(rim!.y);
  await tap("Diameter");
  await value("16.00");
  await point(138,97);
  await value("11.31");
  await visit(14);
  await tap("Check figure");
  await value("61.27");
  await tap("Other side");
  await expect(lab.locator("[data-curve]")).toHaveAttribute("data-curve","short");
  await value("29.85");
  await visit(19);
  await tap("Check figure");
  await value("86.23");
  await tap("Sector");
  await value("120.00");
  await tap("Triangle");
  await value("33.77");
  await tap("Diameter");
  await value("0.00");
  await tap("Segment");
  await value("157.08");
  await visit(24);
  await tap("Check figure");
  await value("174.63");
  await tap("Other side");
  await value("26.44");
  await tap("Right angle");
  await value("18.27");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amSectorAreasDeck,"Using arc, area and radius together",[
  [1,[9,60,2],/Fraction of disc = 1\/6\. Area = 27π\/2 cm²/],
  [6,[4,15,2],/Area = 12 cm²\. Arc = 6 cm/],
  [12,[2,1,2],/Radius = 10 cm/],
  [17,[9,12,3,2],/Half the arc = 6 cm\. Area = 54 cm²/],
  [22,[7,6,2],/6 cm at 3 rad and 9 cm at 4\/3 rad/]
]);

test("0606 9.1c touch changes the disc share, refines the wedges and tests every design outcome",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const visit=async(n:number)=>{
    await page.goto(amSectorAreasDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amSectorAreasDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const result=lab.locator("[data-sector-result]");
  const value=(v:string)=>expect(result).toHaveAttribute("data-sector-result",v);
  const point=async(x:number,y:number)=>{
    const svg=lab.locator("svg[role=img]").first();
    const rect=await svg.boundingBox();
    await svg.tap({position:{x:x*rect!.width/440,y:y*rect!.height/425}});
  };
  await visit(1);
  await expect(lab.locator("[data-part=true]")).toHaveCount(6);
  await tap("Explain");
  await expect(result).toHaveCount(0);
  await tap("Check sector");
  await value("16π");
  await tap("Remaining disc");
  await value("48π");
  await point(103,177);
  await value("32π");
  await visit(9);
  await tap("Check sector");
  await value("29.4");
  await tap("Double radius");
  await value("117.6");
  await visit(12);
  await tap("Check sector");
  await value("1.5");
  await tap("Radius and angle");
  await value("8,1.5");
  await tap("Next card");
  await tap("Radius");
  await value("10");
  await visit(17);
  await tap("Check sector");
  for(const n of [4,8,16,32,64]){
    if(n>4)await tap("Double pieces");
    await expect(lab.locator("[data-wedge]")).toHaveCount(n);
    await expect(lab.locator("[data-tile]")).toHaveCount(n);
    await value("40");
  }
  await tap("Change arc");
  await value("44");
  await visit(23);
  await point(40+360*6/14,270);
  await expect(lab).toContainText("This radius works");
  await tap("Check sector");
  await value("6,8");
  await expect(lab.locator("[data-valid]")).toHaveCount(2);
  await tap("Next design");
  await value("7");
  await tap("Next design");
  await point(40+360*3/13,270);
  await expect(lab).toContainText("The angle exceeds one turn.");
  await value("10");
  await visit(27);
  await tap("Larger radius");
  await expect(lab.locator("[data-trial]")).toHaveAttribute("data-trial","6.5");
  await tap("Check sector");
  await value("none");
  await expect(result).toContainText("No sector fits. The largest area is 42.25 cm²");
  await fits(page);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amArcLengthsDeck,"From an arc to the whole sector edge",[
  [1,[8,60,2],/Fraction of a turn = 1\/6\. Arc = 8π\/3 cm/],
  [6,[12,14,2],/Arc = 16\.8 cm\. Sector perimeter = 40\.8 cm/],
  [12,[6,0,0,2],/Angle = 3\.6 rad/],
  [17,[9,16,7,2],/Sector perimeter = 32\.4 cm\. Your edges match/],
  [22,[4,3,20,2],/Ends = 6 cm in total\. Perimeter = 28 cm/]
]);

test("0606 9.1b touch changes the arc, selects the boundary and checks the reader edge labels",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]"),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const visit=async(n:number)=>{
    await page.goto(amArcLengthsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amArcLengthsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const result=lab.locator("[data-rim-result]");
  const value=(v:string)=>expect(result).toHaveAttribute("data-rim-result",v);
  const point=async(x:number,y:number)=>{
    const svg=lab.locator("svg[role=img]").first();
    const rect=await svg.boundingBox();
    await svg.tap({position:{x:x*rect!.width/440,y:y*rect!.height/395}});
  };
  await visit(1);
  await tap("Explain");
  await expect(result).toHaveCount(0);
  await tap("Check length");
  await value("6π");
  await tap("Other arc");
  await value("18π");
  await point(104,170);
  await value("12π");
  await visit(6);
  await tap("One radian");
  await expect(lab.locator("[data-tape]")).toHaveAttribute("data-tape","60");
  await tap("Check length");
  await value("8");
  await tap("Larger angle");
  await value("8.8");
  await visit(12);
  await tap("Check card");
  await value("1.5");
  await tap("Use perimeter");
  await expect(lab).toContainText("Perimeter 28 cm");
  await tap("Swap unknown");
  await value("8");
  await tap("Next card");
  await value("5");
  await visit(17);
  await tap("Chord");
  await expect(lab).toContainText("Does the chord follow the edge?");
  await tap("Chord");
  for(const label of ["Arc","First radius","Second radius"])await tap(label);
  await expect(lab.locator("[data-chosen=true]")).toHaveCount(3);
  await expect(lab).toContainText("Exactly one complete boundary");
  await tap("Check length");
  await value("22.4");
  await visit(30);
  await tap("Change width");
  await tap("Change width");
  await expect(lab.locator("[data-width]")).toHaveAttribute("data-width","4");
  await tap("Check length");
  await value("36");
  await point(220,54);
  await value("30.4");
  await fits(page);

  const response=await page.goto(amArcLengthsDeck.reader+"#notes");
  const labels=["1. Swept arc","2. First radius","3. Second radius","4. Chord between the endpoints"];
  const html=await response!.text();
  for(const label of labels)expect(html).toContain("<title>"+label+"</title>");
  await page.waitForLoadState("networkidle");
  await expect(page.locator("svg path title")).toHaveText(labels);
  expect(errors).toEqual([]);
  await ctx.close();
});

checkAdditional(amRadiansDeck,"Measuring a turn in two units",[
  [1,[4,10,2],/Angle = 5\/2 rad/],
  [6,[105,0,2],/105° = 7π\/12 rad/],
  [12,[6,2,1,2],/Card 2 matches\. 210° = 7π\/6 rad/],
  [17,[15,86,2],/Nearest degree = 86°\. Your trial matches/],
  [22,[60,4,2],/Each equal part = 75° = 5π\/12 rad/]
]);

test("0606 9.1a touch wraps a radius, moves the dial, matches both units and shares a turn",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amRadiansDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amRadiansDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-angle-result]");
  const value=(v:string)=>expect(answer).toHaveAttribute("data-angle-result",v);
  const point=async(x:number,y:number)=>{
    const svg=lab.locator("svg[role=img]").first();
    const rect=await svg.boundingBox();
    await svg.tap({position:{x:x*rect!.width/440,y:y*rect!.height/410}});
  };
  await visit(2);
  await tap("Explain");
  await expect(answer).toHaveCount(0);
  await tap("Check angle");
  await value("3/2");
  await tap("Match radius");
  await value("1");
  await tap("Shorten arc");
  await value("5/6");
  await visit(6);
  await point(108,174);
  await expect(lab.locator("[data-degrees]")).toHaveAttribute("data-degrees","180");
  await tap("Check angle");
  await value("π");
  await tap("Full turn");
  await value("2π");
  await tap("Zero turn");
  await value("0");
  await point(220,286);
  await value("3π/2");
  await tap("Swap units");
  await value("270");
  await visit(12);
  const card=(i:number)=>lab.locator('[data-card="'+i+'"]');
  await card(1).tap();
  await expect(lab).toContainText("Try another card");
  await card(3).tap();
  await expect(lab).toContainText("The arcs match");
  await tap("Swap units");
  await expect(card(3)).toHaveAttribute("aria-pressed","true");
  await tap("Check angle");
  await value("135");
  await card(3).tap();
  await expect(lab.locator("[data-trial]")).toHaveCount(0);
  await tap("Next round");
  await value("72");
  await visit(17);
  await expect(lab.locator("svg[role=img]")).toHaveAccessibleName("Compare 1 radian with 60 degrees");
  await point(134,174);
  await expect(lab.locator("[data-trial]")).toHaveAttribute("data-trial","180");
  await tap("Lower estimate");
  await expect(lab.locator("[data-trial]")).toHaveAttribute("data-trial","179");
  await tap("Check angle");
  await value("57");
  await visit(20);
  await tap("Check angle");
  await expect(answer).toContainText("4.8 rad ≈ 275.01974°");
  await visit(22);
  await expect(lab.locator("[data-piece]")).toHaveCount(3);
  await tap("Check angle");
  await value("4π/9");
  await tap("More parts");
  await value("π/3");
  await tap("Change sector");
  await value("5π/16");
  await fits(page);
  await ctx.close();
});

checkAdditional(amInfiniteSeriesDeck,"Decide which ratio gives convergence",[
  [1,[7,4,2],/Sum = -15\/2\. Limit = -8/],
  [6,[-.5,4,2],/Sum = 15\/4\. Limit = 4/],
  [12,[3,.5,2,2],/Limit = 6\. Unfilled = 3\/2/],
  [17,[4,2,2],/Limit = 8\. Signed remainder = 9\/2/],
  [22,[8,-.5,2],/Ratio -1\/2 gives first term 36/]
]);

test("0606 12.5 touch compares partial sums, tests both boundaries, fills sectors and checks rejected roots",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amInfiniteSeriesDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amInfiniteSeriesDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-limit-result]");
  const value=(v:string)=>expect(answer).toHaveAttribute("data-limit-result",v);
  await visit(1);
  await expect(lab.locator("[data-dot]")).toHaveCount(4);
  await tap("Explain");
  await expect(answer).toHaveCount(0);
  await tap("Check limit");
  await value("none");
  await tap("Next sequence");
  await expect(answer).toContainText("decrease without bound");
  await tap("Next sequence");
  await value("none");
  await tap("Next sequence");
  await value("4");
  await expect(lab.locator("[data-limit]")).toHaveAttribute("data-limit","4");
  await visit(6);
  await tap("Check limit");
  await value("24/7");
  await tap("Reverse sign");
  await value("24");
  await visit(7);
  await tap("Check limit");
  await value("none");
  await tap("Reverse sign");
  await value("none");
  await expect(answer).toContainText("alternate");
  await visit(12);
  await expect(lab.locator("[data-sector]")).toHaveCount(3);
  await tap("Check limit");
  await value("12");
  await expect(answer).toContainText("Unfilled = 3/2");
  await tap("One more");
  await expect(answer).toContainText("Unfilled = 3/4");
  await tap("Next ratio");
  await value("24");
  await visit(17);
  await tap("Check limit");
  await expect(answer).toContainText("Signed remainder = -3/2");
  await tap("One more");
  await expect(answer).toContainText("Signed remainder = 3/4");
  await expect(lab.locator("[data-gap]").last()).toHaveAttribute("data-gap","0.75");
  await visit(23);
  await tap("Check limit");
  await value("2");
  await tap("Lower trial");
  await expect(lab).toContainText("Both clues met");
  await tap("Next clues");
  await value("1");
  await visit(25);
  await tap("Check limit");
  await value("1");
  await expect(lab).toContainText("Outside the open interval");
  await expect(lab.locator("[data-trial]")).toHaveAttribute("data-trial","-5");
  await tap("Next clues");
  await value("0");
  await tap("Next clues");
  await value("2");
  await fits(page);
  await ctx.close();
});

checkAdditional(amGeometricSumsDeck,"Find a specified geometric term",[
  [1,[3,2,4,2],/Sum = 45/],
  [6,[8,4,0,2],/Sum = 65/],
  [12,[7,5,2],/Sum = 93\. Target met/],
  [17,[7,4,2],/First term 4 gives ratio 2\. First term 16 gives ratio 1\/2/],
  [22,[6,4,2],/Sum = 75/]
]);

test("0606 12.4d touch aligns copies, changes formulas, tests clues and counts complete rebounds",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amGeometricSumsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amGeometricSumsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-finite-result]");
  const value=(v:string)=>expect(answer).toHaveAttribute("data-finite-result",v);
  await visit(1);
  await expect(lab.locator("[data-cancel]")).toHaveCount(0);
  await tap("Align rows");
  await expect(lab.locator("[data-cancel]")).toHaveCount(3);
  await expect(lab.locator('[data-power="4"]')).toHaveText("162");
  await expect(answer).toHaveCount(0);
  await tap("Check sum");
  await value("80");
  await tap("One more");
  await value("242");
  await visit(5);
  await tap("Check sum");
  await value("20");
  await expect(lab).toContainText("Equal terms");
  await visit(6);
  await tap("Check sum");
  await value("765");
  await expect(lab.locator("[data-contribution]")).toHaveCount(8);
  expect(await lab.locator("[data-contribution]").evaluateAll(nodes=>nodes.every(el=>
    Number.isFinite(Number(el.getAttribute("y")))&&Number(el.getAttribute("height"))>0))).toBe(true);
  await tap("Switch formula");
  await value("765");
  await tap("One fewer");
  await value("381");
  await visit(12);
  await tap("Check sum");
  await tap("One more");
  await value("155");
  await tap("One more");
  await value("315");
  await expect(answer).toContainText("Target met");
  await visit(15);
  await tap("Check sum");
  await expect(lab).toContainText("1, 3, 5, 7");
  await visit(17);
  await tap("Decrease trial");
  await tap("Decrease trial");
  await expect(lab).toContainText("Both clues met");
  await tap("Check sum");
  await value("2");
  await tap("Next clues");
  await value("2");
  await tap("Next clues");
  await value("1");
  await tap("Next clues");
  await value("0");
  await visit(24);
  await expect(lab.locator("[data-height]")).toHaveCount(5);
  await tap("Check sum");
  await value("44");
  await tap("One more");
  await value("46");
  await tap("One more");
  await value("47");
  await tap("One more");
  await value("outside");
  await visit(25);
  await expect(lab.locator("[data-ap]")).toHaveCount(6);
  await tap("Check sum");
  await tap("One more");
  await tap("One more");
  await value("30");
  await expect(answer).toContainText("Arithmetic total = 30");
  await fits(page);
  await page.goto(amGeometricSumsDeck.reader+"#notes");
  for(const d of [amGeometricTermsDeck,amGeometricSumsDeck]){
    await expect(page.getByRole("link",{name:d.name+" · Start 60 min lesson →",exact:true})).toHaveAttribute("href",d.path+"#show/60");
  }
  await ctx.close();
});

checkAdditional(amGeometricTermsDeck,"Find a specified geometric term",[
  [1,[4,3,4,2],/Position 4 gives 108/],
  [6,[8,5,0,2],/Position 5 gives -1/],
  [12,[7,0,2],/Ratio -2 gives first term 7\. Ratio 2 gives first term 7/],
  [17,[7,-3,2],/GP\. Ratio = -1/],
  [22,[7,4,2],/Cycle 4 gives 192/]
]);

test("0606 12.4c touch counts multiplications and checks sign, zero, competing roots and time origin",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amGeometricTermsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amGeometricTermsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-geo-result]");
  const value=(v:string)=>expect(answer).toHaveAttribute("data-geo-result",v);
  await visit(1);
  await expect(lab.locator("[data-step]")).toHaveCount(5);
  await tap("Explain");
  await expect(answer).toHaveCount(0);
  await expect(lab.locator('[data-place="6"]')).toContainText("?");
  await tap("Check rule");
  await value("96");
  await tap("Next position");
  await value("192");
  await visit(6);
  await expect(lab.locator("[data-term]")).toHaveCount(5);
  await tap("Check rule");
  await value("-0.5");
  await tap("Reverse sign");
  await value("0.5");
  await tap("Next position");
  await value("0.25");
  await tap("Reverse sign");
  await value("0.25");
  await visit(13);
  await tap("Increase ratio");
  await tap("Increase ratio");
  await expect(lab).toContainText("Both clues met");
  await tap("Reverse trial");
  await expect(lab).toContainText("Both clues met");
  await tap("Check rule");
  await value("2");
  await tap("Next clues");
  await value("1");
  await tap("Next clues");
  await value("0");
  await visit(19);
  await tap("Check rule");
  await value("no");
  await expect(answer).toContainText("zero cannot produce");
  await tap("Increase x");
  await tap("Increase x");
  await value("yes");
  await tap("Next triple");
  await value("no");
  await tap("Decrease x");
  await value("yes");
  await visit(22);
  await tap("Check rule");
  await value("256");
  await tap("Next situation");
  await value("outside");
  await tap("Previous position");
  await value("243");
  for(let i=0;i<5;i++)await tap("Previous position");
  await value("1024");
  await tap("Next position");
  await value("768");
  await visit(27);
  await expect(lab.locator("[data-other]")).toHaveCount(6);
  await tap("Check rule");
  await tap("Next position");
  await value("27");
  await expect(answer).toContainText("Arithmetic model = 25.");
  await fits(page);
  await ctx.close();
});

checkAdditional(amArithmeticSumsDeck,"Find a specified arithmetic term",[
  [1,[2,4,4,2],/Last term = 14\. Sum = 32/],
  [6,[7,10,0,2],/Last term = -10\. Sum = -10/],
  [12,[15,3,4,2],/Positions 4 to 7 total 64/],
  [17,[7,2,2],/First term = 5\. Difference = 4/],
  [22,[7,8,2],/Total = 96\. Target met exactly/]
]);

test("0606 12.4b touch pairs rows, moves the cut, tests dependent clues and checks the plan boundary",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amArithmeticSumsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amArithmeticSumsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-sum-result]");
  const value=(v:string)=>expect(answer).toHaveAttribute("data-sum-result",v);
  await visit(1);
  await expect(lab.locator("[data-column]")).toHaveCount(5);
  await tap("Pair rows");
  await expect(lab.locator("[data-column]").nth(2).locator("text").last()).toHaveText("20");
  await expect(answer).toHaveCount(0);
  await tap("Check sum");
  await value("50");
  await tap("One more");
  await value("69");
  await visit(6);
  await tap("Explain");
  await expect(lab.locator("[data-average]")).toHaveAttribute("data-average","31");
  await tap("Check sum");
  await value("434");
  await tap("Use endpoints");
  await value("434");
  await tap("One fewer");
  await value("377");
  await visit(12);
  await tap("Check sum");
  await value("125");
  await tap("Move cut");
  await expect(lab.locator("[data-split]")).toHaveAttribute("data-split","4");
  await value("145");
  await visit(13);
  await tap("Check sum");
  await value("36");
  await tap("Move cut");
  await expect(lab.locator("[data-split]")).toHaveCount(0);
  await value("9");
  await visit(17);
  for(let i=0;i<4;i++)await tap("Increase trial");
  await expect(lab).toContainText("Both clues met");
  await tap("Check sum");
  await value("unique");
  await expect(answer).toContainText("First term = 5. Difference = 3.");
  await visit(20);
  await tap("Check sum");
  await value("many");
  await tap("Decrease trial");
  await expect(lab).toContainText("Both clues met");
  await tap("Next clues");
  await value("none");
  await visit(24);
  await tap("Check sum");
  await tap("Next position");
  await value("88");
  await tap("Next position");
  await value("90");
  await tap("Next position");
  await value("90");
  await tap("Next position");
  await value("outside");
  await tap("Next plan");
  await expect(answer).toContainText("ends at position 8");
  await visit(27);
  await tap("Check sum");
  await expect(answer).toContainText("35 below target");
  await fits(page);
  await page.goto(amArithmeticSumsDeck.reader+"#notes");
  for(const d of [amArithmeticTermsDeck,amArithmeticSumsDeck]){
    await expect(page.getByRole("link",{name:d.name+" · Start 60 min lesson →",exact:true})).toHaveAttribute("href",d.path+"#show/60");
  }
  await ctx.close();
});

checkAdditional(amArithmeticTermsDeck,"Find a specified arithmetic term",[
  [1,[-2,5,4,2],/Position 4 gives 13/],
  [6,[9,-3,10,2],/Position 10 gives -18/],
  [12,[2,0,2],/position is not an integer\. No match/],
  [17,[6,4,2],/First term = 6\. Difference = 4\. Position 4 gives 18/],
  [22,[2,6,2],/Position 6 gives 61 litres/]
]);

test("0606 12.4a touch counts gaps, checks targets, reconstructs terms and respects model limits",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amArithmeticTermsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amArithmeticTermsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-term-result]");
  const value=(v:string)=>expect(answer).toHaveAttribute("data-term-result",v);
  await visit(1);
  await expect(lab.locator("[data-jump]")).toHaveCount(5);
  await tap("Explain");
  await expect(answer).toHaveCount(0);
  await tap("Check term");
  await value("27");
  await tap("Previous position");
  await value("23");
  await tap("Reverse difference");
  await value("-9");
  await visit(7);
  await tap("Check term");
  await value("-8.5");
  await tap("Explore");
  await expect(lab.locator("svg")).not.toContainText("-8.5");
  await expect(lab.locator("[data-point]")).toHaveCount(11);
  await expect(lab.locator('[data-position="12"] [data-point]')).toHaveCount(0);
  await tap("Check term");
  await tap("Next position");
  await value("-10");
  await tap("Reverse difference");
  await value("26");
  await visit(13);
  await tap("Check term");
  await value("none");
  await tap("Raise target");
  await value("10");
  await tap("Lower target");
  await value("none");
  await visit(15);
  await tap("Check term");
  await expect(answer).toContainText("below 1");
  await tap("Next case");
  await value("all");
  await tap("Lower target");
  await value("none");
  await visit(17);
  await expect(lab.locator("[data-point]")).toHaveCount(2);
  await tap("Check term");
  await value("3");
  await tap("Next position");
  await value("7");
  await tap("Next pair");
  await value("30");
  await visit(26);
  await tap("Check term");
  await value("0");
  await tap("Next position");
  await value("outside");
  await tap("Next situation");
  await expect(answer).toContainText("1 to 12");
  await tap("Previous position");
  await tap("Previous position");
  await value("63");
  await fits(page);
  await ctx.close();
});

checkAdditional(amRecogniseProgressionsDeck,"Use an arithmetic sum in a model",[
  [1,[4,-3,2],/d = -3\. Terms · 4, 1, -2, -5, -8/],
  [6,[-16,-0.5,2],/r = -0\.5\. Terms · -16, 8, -4, 2, -1/],
  [12,[7,1,2],/GP only\. Check all three steps/],
  [17,[2,2,2],/r = -3\. Terms · 1, -3, 9, -27, 81/],
  [22,[8,1.5,2],/Third term · AP 16, GP 18/]
]);

test("0606 12.3 touch compares differences, signed ratios, competing rules and repairs",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amRecogniseProgressionsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amRecogniseProgressionsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-rule-result]");
  const value=(v:string)=>expect(answer).toContainText(v);
  await visit(1);
  await expect(lab.locator("[data-plotted]")).toHaveCount(4);
  await tap("Explain");
  await expect(answer).toHaveCount(0);
  await expect(lab.locator("[data-plotted]")).toHaveCount(5);
  await tap("Check rule");
  await value("5, 8, 11, 14, 17");
  await tap("Reverse step");
  await value("5, 2, -1, -4, -7");
  await tap("Raise difference");
  await value("5, 3, 1, -1, -3");
  await visit(7);
  await tap("Check rule");
  await tap("× -0.5");
  await value("12, -6, 3, -1.5, 0.75");
  await tap("× 0");
  await value("12, 0, 0, 0, 0");
  await tap("Edit");
  const controls=lab.getByRole("spinbutton");
  for(const [index,v] of [-15,-2.5,2].entries())await controls.nth(index).fill(String(v));
  await tap("Apply");
  await value("-585.9375");
  const last=lab.locator("[data-index='5']");
  const digits=await last.getByText("-585.9375",{exact:true}).boundingBox();
  const cell=await last.locator("rect").boundingBox();
  expect(digits&&cell&&digits.x>=cell.x&&digits.x+digits.width<=cell.x+cell.width).toBeTruthy();
  await visit(12);
  await tap("Check rule");
  await value("AP only");
  await expect(lab.locator('[data-ratio="—"]')).toHaveCount(1);
  await tap("Next sequence");
  await value("GP only");
  await visit(15);
  await tap("Check rule");
  await value("Neither");
  await tap("Last term +1");
  await value("GP only");
  await tap("Last term −1");
  await value("Neither");
  await visit(17);
  await expect(lab.locator("[data-plotted]")).toHaveCount(2);
  await tap("Check rule");
  await value("2, 9.5, 17, 24.5, 32");
  await tap("Negative ratio");
  await value("2, -4, 8, -16, 32");
  await tap("Positive ratio");
  await value("2, 4, 8, 16, 32");
  await tap("Next pair");
  await value("1, 3, 9, 27, 81");
  await visit(22);
  await expect(lab.locator('[data-forecast="?"]')).toHaveCount(6);
  await tap("Check rule");
  await value("AP 20, GP 22.5");
  await tap("× 1");
  await value("These two rules agree throughout");
  await tap("× -2");
  await value("AP -50, GP 40");
  await fits(page);
  await ctx.close();
});

checkAdditional(amGeneralTermDeck,"Find the term independent of x",[
  [1,[5,2,1,2,2],/Column 2 gives power 4\. Coefficient = 10/],
  [6,[6,2,1,2],/Column 4 gives power 0\. Constant term = 15/],
  [11,[6,1,1,2,-3,3,2],/Column 3 gives power 0\. Coefficient = -4320/],
  [17,[5,2,2,2],/Power 2 has coefficient 40\. Matching k in the table · -2, 2/],
  [22,[8,-2,2,2],/Power 2 has coefficient 112\. Matching n in the table · 8/]
]);

test("0606 12.2b touch explores reciprocal choices, skipped zero, sign changes and possible values",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amGeneralTermDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amGeneralTermDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-general-result]");
  const value=(v:number)=>expect(answer).toHaveAttribute("data-general-result",String(v));
  await visit(1);
  await tap("Explain");
  await expect(answer).toHaveCount(0);
  await expect(lab.locator("[data-balance]")).toHaveCount(2);
  await tap("Check term");
  await expect(answer).toContainText("power 2");
  await tap("Raise column");
  await expect(answer).toContainText("power -2");
  await visit(8);
  await tap("Check term");
  await expect(answer).toContainText("No integer column");
  await tap("Raise power");
  await value(15);
  await expect(lab.locator('[data-exponent="0"]')).toHaveCount(1);
  await tap("Change upper power");
  await value(0);
  await visit(13);
  await tap("Check term");
  await value(-12);
  await tap("Reverse second sign");
  await value(12);
  await tap("Raise column");
  await value(6);
  await visit(18);
  await tap("Check term");
  await expect(lab.locator("[data-candidate]")).toHaveCount(7);
  await value(10);
  await tap("Raise k");
  await value(40);
  await expect(answer).toContainText("table · -2, 2");
  await tap("Change target");
  await value(80);
  await visit(25);
  await tap("Check term");
  await expect(lab.locator("[data-candidate]")).toHaveCount(10);
  await value(21);
  await tap("Raise power");
  await value(28);
  await tap("Change target");
  await value(56);
  await fits(page);
  await ctx.close();
});

checkAdditional(amTargetCoefficientsDeck,"Select one coefficient without expanding",[
  [1,[8,4,2],/Column 4 is term 5\. Coefficient = 70/],
  [6,[5,3,2,-3,2],/Power 3 uses column 3\. Coefficient = -1080/],
  [12,[5,2,3,-2,2],/Power 2 uses column 3\. Coefficient = -720/],
  [17,[5,8,3,-2,2],/No matching column\. Coefficient = 0/],
  [22,[4,2,2,-1,2,2],/Power 2 gets 48 and -8\. Coefficient = 40/]
]);

test("0606 12.2a touch explores signs, reverse powers, missing columns and cancellation",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amTargetCoefficientsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amTargetCoefficientsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-target-result]");
  const value=(v:number)=>expect(answer).toHaveAttribute("data-target-result",String(v));
  await visit(1);
  await expect(lab.locator("[data-match=true]")).toHaveCount(1);
  await tap("Explain");
  await expect(answer).toHaveCount(0);
  await tap("Check coefficient");
  await value(35);
  await tap("Last column");
  await value(1);
  await tap("Next target");
  await expect(answer).toContainText("No such column");
  await tap("Previous target");
  await expect(answer).toContainText("term 8");
  await visit(6);
  await tap("Check coefficient");
  await value(135);
  await tap("Reverse second sign");
  await value(135);
  await tap("Previous target");
  await value(-18);
  await visit(12);
  await tap("Check coefficient");
  await expect(answer).toContainText("column 4");
  await value(60);
  await tap("Next target");
  await expect(answer).toContainText("column 3");
  await value(160);
  await tap("Reverse second sign");
  await value(-160);
  await visit(20);
  await tap("Check coefficient");
  await value(-32);
  await tap("Change step");
  await value(24);
  await tap("Next target");
  await expect(lab.locator("[data-match=true]")).toHaveCount(0);
  await value(0);
  await visit(25);
  await tap("Check coefficient");
  await expect(answer).toContainText("gets 10 and -10");
  await value(0);
  await tap("Reverse outside sign");
  await value(20);
  await tap("Reverse inside sign");
  await value(0);
  await expect(answer).toContainText("gets -10 and 10");
  await visit(29);
  const article=page.locator("article");
  await button(article,"Hint").tap();
  await expect(article.locator("form .katex").first()).toBeVisible();
  for(const input of await article.getByRole("textbox").all())await input.fill("99");
  await button(article,"Check").tap();
  await expect(article.locator("[data-correct=false] .katex").first()).toBeVisible();
  await expect(article.locator("form")).not.toContainText("~");
  await visit(26);
  await tap("Check coefficient");
  await expect(answer).toContainText("gets 0 and -32");
  await value(-32);
  await fits(page);
  await ctx.close();
});

checkAdditional(amBinomialDeck,"Expand a positive integer binomial",[
  [1,[8,4,2],/Row 8, column 4 gives 70/],
  [6,[6,2,7,2],/15 patterns with 4 a choices and 2 b choices/],
  [11,[4,2,3,0,2,2],/Column 2 gives coefficient 216/],
  [16,[3,1,2,1,2],/1, -6, 12, -8/],
  [21,[3,2,3,1,1,2],/Column 1 gives coefficient -36/],
  [26,[4,2,1,1,1,1,2],/Direct = 1\. Expanded = 65\. This test exposes the error/]
]);

test("0606 12.1 touch explores Pascal parents, factor choices, powers, signs and false matches",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amBinomialDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amBinomialDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-binomial-result]");
  const value=(v:number)=>expect(answer).toHaveAttribute("data-binomial-result",String(v));
  await visit(1);
  await expect(lab.locator("[data-parent=true]")).toHaveCount(2);
  await tap("Explain");
  await expect(answer).toHaveCount(0);
  await tap("Check expansion");
  await value(2);
  await tap("Next column");
  await expect(lab.locator("[data-parent=true]")).toHaveCount(1);
  await value(1);
  await tap("Lower power");
  await expect(answer).toContainText("columns 0 to 1");
  await tap("Raise power");
  await tap("Previous column");
  await value(2);
  await visit(6);
  const pattern=()=>lab.locator("[data-letter]").evaluateAll(els=>els.map(e=>e.getAttribute("data-letter")).join(""));
  await expect.poll(pattern).toBe("baaba");
  await tap("Next pattern");
  await expect.poll(pattern).toBe("babaa");
  await tap("Check expansion");
  await value(10);
  await tap("Next column");
  await expect(lab.locator("[data-letter=b]")).toHaveCount(3);
  await value(10);
  await visit(15);
  await tap("Check expansion");
  await value(216);
  await expect(lab.locator("[data-weight] text:nth-of-type(2)")).toHaveText(["6","4","9"]);
  await tap("Second negative");
  await value(216);
  await tap("Previous column");
  await value(-96);
  await tap("Both positive");
  await value(96);
  await visit(17);
  await tap("Check expansion");
  await expect(answer).toContainText("1, -6, 12, -8");
  await tap("Both negative");
  await expect(answer).toContainText("-1, -6, -12, -8");
  await tap("First negative");
  await expect(answer).toContainText("-1, 6, -12, 8");
  await visit(23);
  await expect(lab.locator("[data-variable=x]")).toHaveCount(2);
  await tap("Check expansion");
  await value(-36);
  await tap("Next column");
  await expect(lab.locator("[data-variable=y]")).toHaveCount(2);
  await value(54);
  await visit(30);
  await tap("Check expansion");
  await expect(answer).toContainText("Direct = 1. Expanded = 65");
  await tap("Try 0");
  await expect(answer).toContainText("The error is hidden at zero.");
  await tap("Try -1");
  await expect(answer).toContainText("Direct = 81. Expanded = 17");
  await tap("Flip linear sign");
  await expect(answer).toContainText("Direct = 81. Expanded = 81");
  await tap("Try 1");
  await expect(answer).toContainText("Direct = 1. Expanded = 1");
  await fits(page);
  await ctx.close();
});

checkAdditional(amCountEquationsDeck,"Recover the group size from ordered pairs",[
  [1,[8,2,amCountEquationsDeck.fullLesson[0].seed[2],2],/56 = 56\. Target met/],
  [6,[10,amCountEquationsDeck.fullLesson[5].seed[1],2],/45 = 45\. Target met/],
  [11,[14,0,amCountEquationsDeck.fullLesson[10].seed[2],2],/15 = 15\. Target met/],
  [17,[11,3,2,1,2],/8 = 8\. Target met/],
  [23,[8,6,amCountEquationsDeck.fullLesson[22].seed[2],2],/Target met\. All solutions · 2, 6/]
]);

test("0606 11.3d touch tests trials, boundaries, cancelled factors and all symmetric roots",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amCountEquationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amCountEquationsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const answer=lab.locator("[data-match]");
  const match=(yes:boolean)=>expect(answer).toHaveAttribute("data-match",String(yes));
  await visit(1);
  await tap("Explain");
  await expect(answer).toHaveCount(0);
  await expect(lab.locator("[data-trial='6']")).toHaveAttribute("data-orders","30");
  await tap("Test value");
  await match(false);
  await tap("Increase n");
  await tap("Increase n");
  await match(true);
  await tap("Use three roles");
  await expect(answer).toContainText("336 > 56");
  await tap("Use two roles");
  await tap("Next target");
  await match(false);
  await tap("Previous target");
  await match(true);
  await visit(6);
  await expect(lab.locator("[data-earlier]")).toHaveCount(28);
  await tap("Increase n");
  await expect(lab.locator("[data-earlier]")).toHaveCount(36);
  await tap("Increase n");
  await expect(lab.locator("[data-person='10'] circle")).toHaveCount(9);
  await tap("Test value");
  await match(true);
  await visit(16);
  await tap("Test value");
  await expect(answer).toHaveAttribute("data-valid","false");
  await tap("Try the boundary");
  await expect(lab.locator("[data-tail='0']")).toHaveCount(2);
  await match(true);
  await tap("Next equation");
  await expect(answer).toHaveAttribute("data-valid","false");
  await tap("Try the boundary");
  await expect(lab.locator("[data-term]")).toHaveCount(3);
  await expect(answer).toContainText("6 > 2");
  await visit(21);
  await tap("Test value");
  await match(false);
  await tap("Increase r");
  await expect(lab.locator("[data-product='10']")).toHaveCount(2);
  await match(true);
  await tap("Decrease n");
  await match(false);
  await visit(23);
  await tap("Increase r");
  await tap("Test value");
  await expect(answer).toContainText("All solutions · 2, 6");
  await tap("Complement");
  await expect(answer).toContainText("Trial r = 6");
  await match(true);
  await tap("Decrease r");
  await match(false);
  await visit(26);
  await tap("Test value");
  await expect(answer).toContainText("All solutions · none");
  await fits(page);
  await ctx.close();
});

checkAdditional(amGroupQuotasDeck,"Count unordered selections",[
  [1,[10,4,2,1,2],/Choose 2 more from 7\. Total = 21/],
  [6,[6,4,4,3,1,2],/One required red fills a red place\. Total = 40/],
  [12,[6,4,4,2,4,2],/Excluded groups = 25\. Total = 185/],
  [17,[9,4,6,2],/Only A without B is forbidden\. Total = 91/],
  [23,[2,1,4,5,0,2],/Selected split = 8\. Total = 14/]
]);

test("0606 11.3c touch reserves names, shifts quotas, filters pairs and checks each split",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amGroupQuotasDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amGroupQuotasDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const count=lab.locator("[data-group-count]");
  const total=(v:number)=>expect(count).toHaveAttribute("data-group-count",String(v));
  await visit(1);
  await tap("Explain");
  await expect(count).toHaveCount(0);
  await tap("Require one more");
  await expect(lab.locator("[data-state=In]")).toHaveCount(2);
  await expect(button(lab,"Require one more")).toBeDisabled();
  await tap("Check total");
  await total(21);
  await tap("Exclude one more");
  await total(15);
  await expect(lab.locator("[data-name=I]")).toHaveAttribute("data-state","Out");
  await tap("Release one");
  await total(35);
  await tap("Allow one back");
  await total(56);
  await visit(6);
  await tap("Check total");
  await total(60);
  await tap("Require red 1");
  await expect(lab.locator("[data-pool=Red]")).toHaveAttribute("data-ways","4");
  await total(24);
  await tap("Fewer red");
  await total(4);
  await tap("Fewer red");
  await total(0);
  await expect(lab).toContainText("Impossible");
  await tap("Require red 1");
  await total(1);
  await tap("More red");
  await total(20);
  await visit(12);
  await tap("Check total");
  await total(74);
  await tap("Raise minimum");
  await total(34);
  await tap("Lower maximum");
  await total(30);
  await expect(lab.locator("[data-allowed=true]")).toHaveCount(1);
  await tap("Lower maximum");
  await total(0);
  await tap("Lower minimum");
  await total(40);
  await visit(17);
  await tap("Check total");
  await total(4);
  await tap("A requires B");
  await total(7);
  await expect(lab.locator("[data-pair='B only']")).toHaveAttribute("data-yes","true");
  await expect(lab.locator("[data-pair='A only']")).toHaveAttribute("data-yes","false");
  await tap("At most one");
  await total(9);
  await tap("Exactly one");
  await total(6);
  await visit(23);
  const focus=lab.locator("[data-focus=true]");
  await expect(focus).toHaveAttribute("data-split","2,1,2");
  await tap("Check total");
  await total(590);
  await expect(focus).toContainText("180");
  await tap("Next split");
  await expect(focus).toHaveAttribute("data-split","2,2,1");
  await expect(focus).toContainText("90");
  await tap("Previous split");
  await expect(focus).toContainText("180");
  await tap("Smaller group");
  await total(270);
  await expect(lab.locator("[data-split]")).toHaveCount(3);
  await tap("Larger group");
  await total(590);
  await fits(page);
  await ctx.close();
});

checkAdditional(amRestrictedOrdersDeck,"Count ordered selections",[
  [1,[8,3,2,2,2],/A can still fill a different slot\. Total = 294/],
  [6,[7,3,3,2],/Each order falls in one cell\. Total = 120/],
  [12,[5,4,1,0,2],/Leading zero\. This example is excluded\. Total = 300/],
  [17,[7,4,0,2],/A zero ending frees every nonzero start\. Total = 750/],
  [23,[6,4,3,1,0,2],/The boundary itself is excluded\. Total = 73/]
]);

test("0606 11.3b touch changes bans, roles, starts, endings and boundary digits",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amRestrictedOrdersDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amRestrictedOrdersDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const count=lab.locator("[data-order-count]");
  const total=(v:number)=>expect(count).toHaveAttribute("data-order-count",String(v));
  await visit(3);
  await tap("Explain");
  await expect(count).toHaveCount(0);
  await expect(lab.locator("[data-factor='7']")).toHaveCount(2);
  await tap("Move restriction");
  await expect(lab.locator("[data-slot]").first()).toHaveAttribute("data-slot","2");
  await tap("Check total");
  await total(294);
  await tap("Fix A here");
  await total(42);
  await tap("Omit A");
  await total(210);
  await tap("Any person");
  await total(336);
  await visit(6);
  const chosen=lab.locator("[data-admit=true]");
  await tap("Check total");
  await total(60);
  await tap("Include both");
  await total(24);
  await expect(chosen).toHaveCount(1);
  await tap("Exactly one");
  await total(72);
  await tap("At least one");
  await total(96);
  await expect(chosen).toHaveCount(3);
  await tap("One fewer place");
  await total(18);
  await tap("One more place");
  await total(96);
  await visit(12);
  await tap("Check total");
  await total(360);
  await tap("Integer");
  await total(300);
  await expect(lab.locator("[data-start='0']")).toHaveAttribute("data-available","false");
  await tap("Next start");
  await expect(lab.locator("[data-sample]")).toHaveAttribute("data-sample","1023");
  await expect(lab).toContainText("This example counts.");
  await tap("Start with zero");
  await expect(lab).toContainText("Leading zero.");
  await visit(17);
  await tap("Check total");
  await total(52);
  await expect(chosen).toHaveCount(2);
  await tap("Ends in 0");
  await total(20);
  await tap("Even, last digit nonzero");
  await total(32);
  await tap("Odd");
  await total(48);
  await visit(23);
  await tap("Check total");
  await total(51);
  await expect(lab.locator("[data-prefix='32']")).toHaveAttribute("data-higher","145");
  await tap("Allow equality");
  await total(52);
  await tap("Cycle units");
  await total(51);
  await tap("Cycle tens");
  await total(48);
  await expect(lab.locator("[data-prefix='33']")).toContainText("Blocked");
  await tap("Strictly greater");
  await total(48);
  await tap("Cycle hundreds");
  await total(26);
  await fits(page);
  await ctx.close();
});

checkAdditional(amArrangementsDeck,"Use the product rule to arrange distinct objects",[
  [1,[8,4,7,2],/7 free places\. Total = 30240/],
  [6,[7,3,1,1,2,2],/5 outer units · 6 inner orders\. Total = 720/],
  [12,[7,2,0,2,2],/4 possible starts\. A before B\. Total = 480/],
  [17,[5,4,2,2],/Different gaps\. This row counts\. Total = 72/],
  [23,[8,4,3,2],/This example is excluded\. Total = 17280/]
]);

test("0606 11.3a touch fixes ends, packs a run, slides a pair, chooses gaps and counts cells",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amArrangementsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amArrangementsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const row=(s:string)=>expect(lab.locator("[data-row]")).toHaveAttribute("data-row",s);
  const count=lab.locator("[data-row-count]");
  const total=(v:number)=>expect(count).toHaveAttribute("data-row-count",String(v));
  await visit(1);
  await row("ABCDEF");
  await tap("A and B at the ends");
  await row("ACDEFB");
  await tap("Next example");
  await row("BCDEFA");
  await tap("Check total");
  await total(48);
  await tap("A inside");
  await total(480);
  await visit(6);
  await row("CABDEFG");
  await tap("Move block");
  await row("CDABEFG");
  await tap("Reorder inside");
  await row("CDBAEFG");
  await tap("Add to block");
  await expect(lab.locator("[data-unit]")).toHaveCount(5);
  await tap("Check total");
  await total(720);
  await tap("Fixed order");
  await row("DEABCFG");
  await expect(button(lab,"Reorder inside")).toBeDisabled();
  await total(120);
  await tap("Remove from block");
  await total(720);
  await visit(12);
  await row("ACDBEF");
  await tap("Shift pair");
  await row("CADEBF");
  await tap("Swap A and B");
  await row("CBDEAF");
  await tap("Explain");
  await expect(count).toHaveCount(0);
  await tap("Check total");
  await total(144);
  await tap("Require A before B");
  await expect(button(lab,"Swap A and B")).toBeDisabled();
  await row("CADEBF");
  await total(72);
  await tap("Closer");
  await total(96);
  await tap("Wider");
  await total(72);
  await visit(17);
  await expect(lab.locator("[data-gap='1']")).toHaveAttribute("data-letters","AB");
  await tap("Move A");
  await row("BCADEF");
  await expect(lab).toContainText("Different gaps");
  await tap("Same gap");
  await row("CABDEF");
  await expect(lab).toContainText("Same gap.");
  await tap("Move B");
  await row("CADBEF");
  await tap("Check total");
  await total(480);
  await visit(23);
  const cells=lab.locator("[data-included=true]");
  await tap("Check total");
  await total(96);
  await expect(cells).toHaveCount(1);
  await tap("Exactly one pair");
  await total(288);
  await expect(cells).toHaveCount(2);
  await tap("Next cell");
  await expect(lab).toContainText("This example counts.");
  await tap("At least one pair");
  await total(384);
  await expect(cells).toHaveCount(3);
  await tap("Neither pair");
  await total(336);
  await expect(lab).toContainText("This example is excluded.");
  await fits(page);
  await ctx.close();
});

checkAdditional(amCombinationsDeck,"Count unordered selections",[
  [1,[7,3,3,2],/Different group\. 144 full rows per selection\. Total = 35/],
  [6,[12,4,3,2],/All denominator factors are 1\. Total = 495/],
  [12,[10,8,3,1,2],/Choose 2 or leave out 8\. The counts match\. Total = 45/],
  [17,[7,3,2],/Next size gives 35\. The count stays equal/],
  [22,[10,3,2],/Include the new card in 36\. Omit it in 84\. Total = 120/]
]);

test("0606 11.2b touch exchanges members, reduces factors and tests symmetry and cases",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amCombinationsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amCombinationsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const count=lab.locator("[data-selection-count]");
  const total=(v:number)=>expect(count).toHaveAttribute("data-selection-count",String(v));
  await visit(1);
  const chosen=lab.locator("[data-block]").nth(2);
  await tap("Reverse chosen");
  await expect(chosen).toHaveAttribute("data-block","BA");
  await tap("Check total");
  await expect(count).toContainText("Same group.");
  await tap("Exchange one");
  await expect(chosen).toHaveAttribute("data-block","AC");
  await expect(count).toContainText("Different group.");
  await total(15);
  await visit(7);
  const tiles=lab.locator("[data-tile]");
  await expect(tiles).toHaveCount(8);
  await tap("Cancel next");
  await expect(tiles.first()).toHaveAttribute("data-tile","6");
  await tap("Undo step");
  await expect(tiles.first()).toHaveAttribute("data-tile","12");
  await tap("Reduce fully");
  await expect(button(lab,"Cancel next")).toBeDisabled();
  for(let i=4;i<8;i++)await expect(tiles.nth(i)).toHaveAttribute("data-tile","1");
  await tap("Check total");
  await total(495);
  await visit(12);
  const kept=lab.locator("[data-picked=true]");
  await expect(kept).toHaveCount(7);
  await tap("Exchange groups");
  await expect(kept).toHaveCount(2);
  await expect(kept.first()).toHaveAttribute("data-member","H");
  await tap("Check total");
  await total(36);
  await tap("Rotate cards");
  await expect(kept.first()).toHaveAttribute("data-member","A");
  await tap("Exchange groups");
  await total(36);
  await visit(18);
  await tap("Check total");
  await total(35);
  await tap("Larger group");
  await total(35);
  await tap("Larger group");
  await total(21);
  await tap("Smaller group");
  await total(35);
  await visit(27);
  await tap("Explain");
  await expect(lab.locator("[data-case='1']")).toContainText("Impossible");
  await expect(count).toHaveCount(0);
  await tap("Check total");
  await total(1);
  await tap("Add a card");
  await total(11);
  await expect(lab.locator("[data-case='1']")).toContainText("Pick 10 from 10");
  await fits(page);
  await ctx.close();
});

checkAdditional(amFactorialsDeck,"Use the product rule to arrange distinct objects",[
  [1,[7,4,2],/7 gaps per old row\. 5040 possible rows/],
  [6,[8,2],/8! = 40320/],
  [11,[8,6,1,2],/Cancel 6! from both parts\. Value = 1\/56/],
  [17,[6,7,2],/Too many places\. No valid rows/],
  [23,[7,2,2,2],/120 completions per start\. 42 distinct starts/]
]);

test("0606 11.2a touch moves an insertion, cancels factorials, fills places and hides endings",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  await page.goto(amFactorialsDeck.reader+"#notes");
  for(const d of [amCountOrderDeck,amFactorialsDeck]){
    await expect(page.getByRole("link",{name:d.name+" · Start 60 min lesson →",exact:true})).toHaveAttribute("href",d.path+"#show/60");
  }
  const visit=async(n:number)=>{
    await page.goto(amFactorialsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amFactorialsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const result=lab.locator("[data-factorial-answer]");
  const answer=(x:string)=>expect(result).toHaveAttribute("data-factorial-answer",x);
  await visit(2);
  await expect(lab.locator("[data-gap]")).toHaveCount(6);
  await expect(lab.locator("[data-card]").nth(2)).toHaveAttribute("data-card","F");
  await tap("Next gap");
  await expect(lab.locator("[data-card]").nth(3)).toHaveAttribute("data-card","F");
  await tap("One more");
  await tap("Count");
  await answer("5040");
  await visit(9);
  await tap("Go to zero");
  await expect(button(lab,"One fewer")).toBeDisabled();
  await tap("Count");
  await answer("1");
  await tap("One more");
  await answer("1");
  await expect(lab.locator("[data-current=true]")).toHaveAttribute("data-index","1");
  await visit(11);
  await tap("Cancel");
  await expect(lab.locator("[data-removed=true]")).toHaveCount(14);
  await expect(result).toHaveCount(0);
  await tap("Value");
  await answer("72");
  await tap("Invert fraction");
  await answer("1/72");
  await visit(17);
  await tap("Count");
  await answer("210");
  await tap("Add a place");
  await answer("840");
  await tap("Use all");
  await answer("5040");
  await tap("Add a place");
  await answer("0");
  await expect(lab.locator("[data-choices='0']")).toHaveCount(1);
  await tap("No places");
  await answer("1");
  await visit(23);
  await expect(lab.locator("[data-start='ABC']")).toHaveCount(6);
  await tap("Rotate cards");
  await expect(lab.locator("[data-start='BCD']")).toHaveCount(6);
  await tap("Hide endings");
  await expect(lab.locator("[data-ending=hidden]")).toHaveCount(1);
  await tap("Count");
  await answer("120");
  await tap("Use all");
  await answer("720");
  await tap("Full rows");
  await expect(lab.locator("[data-ending]")).toHaveAttribute("data-ending","");
  await fits(page);
  await ctx.close();
});

checkAdditional(amCountOrderDeck,"Use the product rule to arrange distinct objects",[
  [1,[4,0,1,2],/Combination\. The same members remain\. One group/],
  [6,[5,4,2],/5 possible starters\. 24 rows per starter\. 120 line-ups/],
  [11,[7,0,3,2],/21 unordered pairs/],
  [16,[6,3,2],/20 groups of size 3\. Leave out 3/],
  [22,[8,4,0,2],/70 teams\. 24 orders represent each team/]
]);

test("0606 11.1 touch swaps cards, partitions rows, folds pairs and checks complement sizes",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amCountOrderDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amCountOrderDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const records=lab.locator("[data-records]"),rows=lab.locator("[data-row]");
  await visit(1);
  await tap("Reverse row");
  await expect(lab.locator("[data-move]").first()).toHaveAttribute("data-move","0-2");
  await tap("Reason");
  await expect(records).toHaveCount(0);
  await tap("Check count");
  await expect(records).toHaveAttribute("data-records","6");
  await tap("Ignore order");
  await expect(records).toHaveAttribute("data-records","1");
  await visit(6);
  await expect(rows).toHaveCount(2);
  await expect(rows.first()).toHaveAttribute("data-row","BAC");
  await tap("Next starter");
  await expect(rows.first()).toHaveAttribute("data-row","CAB");
  await tap("Next starter");
  await expect(rows.first()).toHaveAttribute("data-row","ABC");
  await visit(11);
  await expect(lab.locator("[data-pair]")).toHaveCount(20);
  await expect(lab.locator("[data-highlight]")).toHaveCount(2);
  await tap("Ignore order");
  await expect(lab.locator("[data-pair]")).toHaveCount(10);
  await tap("Next partner");
  await expect(lab.locator("[data-highlight]")).toHaveAttribute("data-pair","AD");
  await visit(19);
  const teams=lab.locator("[data-team]");
  await expect(teams).toHaveCount(10);
  await expect(teams.first()).toHaveAttribute("data-out","CDE");
  await tap("Use size left out");
  await expect(teams).toHaveCount(10);
  await expect(teams.first()).toHaveAttribute("data-out","DE");
  await tap("Size 0");
  await expect(teams).toHaveCount(1);
  await tap("Use size left out");
  await expect(teams.first()).toHaveAttribute("data-team","ABCDE");
  await visit(22);
  await expect(rows).toHaveCount(6);
  const placement=await rows.evaluateAll(items=>items.map(item=>{
    const rect=item.querySelector("rect")!.getBoundingClientRect(),box=item.closest("svg")!.getBoundingClientRect();
    return {x:rect.x,y:rect.y,inside:rect.left>=box.left&&rect.right<=box.right&&rect.top>=box.top&&rect.bottom<=box.bottom};
  }));
  expect(new Set(placement.map(p=>p.x)).size).toBe(3);
  expect(new Set(placement.map(p=>p.y)).size).toBe(2);
  expect(placement.every(p=>p.inside)).toBe(true);
  await visit(26);
  await expect(rows).toHaveCount(24);
  await tap("Check count");
  await expect(records).toHaveAttribute("data-records","1680");
  await tap("Ignore order");
  await expect(rows).toHaveCount(1);
  await expect(records).toHaveAttribute("data-records","70");
  await tap("Record positions");
  await expect(rows).toHaveCount(24);
  await fits(page);
  await ctx.close();
});

checkAdditional(amProductSystemsDeck,"Choose a substitution or division for a nonlinear system",[
  [1,[6,9,2],/One real pair\. For each root/],
  [6,[12,7,2],/No real pairs\. One required square/],
  [11,[0,0,1,2],/Infinitely many pairs\. Either factor/],
  [17,[2,-4,0,2],/Infinitely many pairs\. Every pair/],
  [22,[4,-16,2,2],/No real pairs\. A real square/]
]);

test("0606 5.1b touch explores axes, signs, cancellation, excluded origin and sequence gaps",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amProductSystemsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amProductSystemsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const dots=lab.locator("[data-solution]"),count=lab.locator("[data-count]");
  await visit(1);
  await expect(lab.locator("[data-branch]")).toHaveCount(2);
  await tap("Eliminate");
  await expect(dots).toHaveCount(0);
  await tap("All pairs");
  await expect(dots).toHaveCount(2);
  await tap("Zero product");
  await expect(lab.locator("[data-axes]")).toHaveCount(1);
  await expect(lab.locator("[data-branch]")).toHaveCount(0);
  await expect(dots).toHaveCount(2);
  await visit(6);
  await tap("All pairs");
  await expect(dots).toHaveCount(4);
  const y=Number(await dots.first().getAttribute("cy"));
  await tap("Reverse sign");
  await expect(dots).toHaveCount(4);
  expect(y+Number(await dots.first().getAttribute("cy"))).toBeCloseTo(362);
  await visit(11);
  await tap("All pairs");
  const first=lab.locator("[data-answer-pair] annotation").first();
  await expect(first).toHaveText("(x,y)=(-5,\\ 2)");
  await tap("Swap powers");
  await expect(first).toHaveText("(x,y)=(2,\\ -5)");
  await tap("Zero first product");
  await expect(count).toHaveAttribute("data-count","0");
  await tap("Zero last value");
  await expect(count).toHaveAttribute("data-count","infinite");
  await visit(17);
  await tap("All pairs");
  await expect(lab.locator("[data-ratio]")).toHaveCount(2);
  await expect(lab.locator("[data-open]")).toHaveCount(1);
  await tap("Zero sum");
  await expect(count).toHaveAttribute("data-count","0");
  await tap("Set ratio sum to −2");
  await expect(count).toHaveAttribute("data-count","infinite");
  await expect(lab.locator("[data-open]")).toHaveCount(1);
  await expect(dots).toHaveCount(0);
  await visit(24);
  await tap("All pairs");
  await expect(lab.locator("[data-term='3']")).toHaveCount(2);
  await expect(count).toHaveAttribute("data-count","2");
  await tap("Reverse sign");
  await expect(count).toHaveAttribute("data-count","0");
  await tap("Use third term");
  await expect(count).toHaveAttribute("data-count","1");
  await expect(lab.locator("[data-term='0']")).toHaveAttribute("data-value","-2");
  await tap("Chain");
  await expect(lab.locator("[data-term='0']")).toHaveCount(0);
  await fits(page);
  await ctx.close();
});

checkAdditional(amLineSystemsDeck,"Find both intersections and verify the ordered pairs",[
  [1,[25,0,5,2],/D = 0\. One pair\. Tangent/],
  [6,[1,0,-1,-2,2,1,2],/D = 16\. Two distinct pairs\. Swapped pairs fail/],
  [12,[1,-6,7,0,-4,0,1],/D = -8\. No real pairs/],
  [17,[-2,1,25,0,1,1,2],/D = 64\. Two distinct pairs/],
  [23,[-1,1,-1,2,2],/D = 0\. One pair\. Tangent/]
]);

test("0606 5.1a touch checks coordinates, swaps partners and moves a secant through contact",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amLineSystemsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLineSystemsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const dots=lab.locator("[data-pair]"),first=lab.locator("[data-coordinates]").first();
  const discriminant=lab.locator("[data-discriminant]");
  await visit(1);
  await expect(dots).toHaveCount(0);
  await tap("Substitute");
  await expect(discriminant).toHaveAttribute("data-discriminant","400");
  await expect(dots).toHaveCount(0);
  await tap("Check pairs");
  await expect(first).toHaveAttribute("data-coordinates","(-2,\\ 4)");
  await tap("Reverse gradient");
  await expect(first).toHaveAttribute("data-coordinates","(-2,\\ -4)");
  await visit(7);
  await tap("Check pairs");
  await tap("Swap partners");
  await expect(first).toHaveAttribute("data-coordinates","(-3,\\ 0)");
  await expect(lab.locator("[data-pair=swapped]")).toHaveCount(2);
  await tap("Restore pairs");
  await expect(first).toHaveAttribute("data-coordinates","(-3,\\ 8)");
  await visit(9);
  await tap("Check pairs");
  await tap("Swap partners");
  await expect(lab.locator("[data-pair=valid]")).toHaveCount(2);
  await visit(12);
  await tap("Check pairs");
  await expect(lab.locator("[data-parabola]")).toHaveAttribute("data-parabola","y");
  await expect(first).toHaveAttribute("data-coordinates","(2,\\ -2)");
  await tap("Swap partners");
  await expect(first).toHaveAttribute("data-coordinates","(7,\\ -2)");
  await visit(18);
  await tap("Check pairs");
  await expect(dots).toHaveCount(1);
  await tap("k + 1");
  await expect(dots).toHaveCount(0);
  await tap("k − 1");
  await tap("k − 1");
  await expect(dots).toHaveCount(2);
  await expect(lab.locator("[data-chord]")).toHaveAttribute("data-chord","6");
  await tap("Switch variables");
  await expect(first).toHaveAttribute("data-coordinates",/^\(2,/);
  await visit(23);
  await tap("Check pairs");
  await expect(discriminant).toHaveAttribute("data-discriminant","81");
  await tap("Change xy term");
  await expect(lab.locator("[data-conic]")).toHaveAttribute("data-conic","-1");
  await expect(discriminant).toHaveAttribute("data-discriminant","25");
  await tap("Change xy term");
  await expect(lab.locator("[data-conic]")).toHaveAttribute("data-conic","0");
  await tap("Graphs");
  await expect(dots).toHaveCount(0);
  await fits(page);
  await ctx.close();
});

checkAdditional(amSolveCubicsDeck,"Reduce a cubic to a linear factor and a quadratic",[
  [1,[3,2,2,-7,3,2],/Linear root -2\/3\. The quadratic gives x = 1\/2 or 3\. 3 distinct real solutions/],
  [6,[0,1,-1,-12,1,2],/P\(1\) = -12\. Try another input/],
  [12,[2,2,2],/Linear root 2\. The quadratic gives x = 2\. 1 distinct real solution\./],
  [17,[-3,1,0,7,2],/Linear root -3\. The quadratic has no real roots/],
  [23,[-2,1,-1,-6,-3,4,2],/Linear root -2\. The quadratic gives x = -2 or 3\. 2 distinct real solutions/]
]);

test("0606 3.3 touch tests roots, merges contacts, changes the discriminant and shifts a line",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amSolveCubicsDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amSolveCubicsDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const dots=lab.locator("[data-root]"),factor=lab.locator("[data-factor]");
  await visit(3);
  await tap("Split");
  await expect(factor).toHaveAttribute("data-factor","2x-1");
  await tap("All roots");
  await expect(dots).toHaveCount(3);
  await expect(dots.nth(1)).toHaveAttribute("data-root","0.5");
  await visit(6);
  await tap("All roots");
  await expect(dots).toHaveCount(0);
  await expect(lab.locator("[data-trial]")).toHaveAttribute("data-trial","20");
  await tap("Opposite input");
  await expect(factor).toHaveAttribute("data-factor","x-1");
  await expect(dots).toHaveCount(3);
  await visit(8);
  await tap("Test zero");
  await tap("Divide");
  await expect(factor).toHaveAttribute("data-factor","x");
  await visit(12);
  await tap("Multiplicity");
  await expect(lab.locator("[data-multiplicity]")).toHaveAttribute("data-multiplicity","2");
  await tap("Merge roots");
  await expect(dots).toHaveCount(1);
  await expect(lab.locator("[data-multiplicity]")).toHaveAttribute("data-multiplicity","3");
  await tap("Separate roots");
  await expect(dots).toHaveCount(2);
  await visit(21);
  await tap("Quadratic");
  await expect(lab.locator("[data-curve]")).toHaveAttribute("data-curve","quadratic");
  await expect(dots).toHaveCount(1);
  await tap("Raise c");
  await expect(dots).toHaveCount(0);
  await tap("Exact roots");
  await expect(dots).toHaveCount(1);
  await tap("Lower c");
  await expect(dots).toHaveCount(2);
  await visit(24);
  const contact=dots.first();
  await expect(contact).toHaveAttribute("data-root","-2");
  await tap("Reverse gradient");
  await expect(contact).toHaveAttribute("data-root","-2");
  await tap("Subtract");
  await expect(lab.locator("[data-line]")).toHaveCount(0);
  await tap("Solutions");
  await expect(dots).toHaveCount(2);
  await expect(lab.locator("[data-multiplicity]")).toHaveAttribute("data-multiplicity","2");
  await fits(page);
  await ctx.close();
});

checkAdditional(amSyntheticDeck,"Use a known factor to determine an unknown coefficient",[
  [1,[3,-2,2,5,1,-1,2],/Target square coefficient 1\. b = 5\/3\. Trial gives -7/],
  [6,[1,0,-19,30,1,5,4],/a = 1, b = -5, c = 6\. Remainder 0/],
  [11,[2,-7,5,6,-1,4],/Use -1\. Quotient coefficients 2, -9, 14\. Remainder -8/],
  [17,[1,3,-2,5,2,-1,4],/Use 1\/2\. Quotient coefficients 1\/2, 7\/4, -1\/8\. Remainder 39\/8/],
  [22,[2,-1,-2,3,1,2],/First root 3\. Quadratic coefficients 2, 3, -2\. Last factor 2x-1/]
]);

test("0606 3.2b touch matches a grid, compares powers, scales a synthetic row and swaps factor order",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amSyntheticDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amSyntheticDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const quotient=lab.locator("[data-quotient]"),remainder=lab.locator("[data-remainder]");
  await visit(4);
  await tap("Compare");
  await expect(lab.locator("[data-gap]")).toHaveAttribute("data-gap","8");
  await tap("Solve for b");
  await expect(lab.locator("[data-match]")).toHaveAttribute("data-match","5/3");
  await visit(10);
  await tap("Find b");
  await expect(lab.locator('[data-system="pending"]')).toHaveCount(2);
  await tap("Find c");
  await expect(quotient).toHaveAttribute("data-quotient","2,3,0");
  await tap("Check R");
  await expect(remainder).toHaveAttribute("data-remainder","5");
  await visit(12);
  await tap("Next column →");
  await expect(lab.locator("[data-output]").first()).toHaveAttribute("data-output","2");
  await tap("Next column →");
  await expect(lab.locator("[data-output]").nth(1)).toHaveAttribute("data-output","-3");
  await tap("Remainder");
  await expect(quotient).toHaveAttribute("data-quotient","2,-3,-2");
  await expect(remainder).toHaveAttribute("data-remainder","0");
  await tap("Opposite root");
  await expect(remainder).toHaveAttribute("data-remainder","42");
  await visit(20);
  await tap("Third");
  await expect(lab.locator("[data-output]").nth(2)).toHaveAttribute("data-output","-1/4");
  await tap("Remainder");
  await expect(quotient).toHaveAttribute("data-quotient","1/2,7/4,-1/8");
  await expect(remainder).toHaveAttribute("data-remainder","39/8");
  await visit(22);
  await tap("First quotient");
  await expect(lab.locator("[data-quadratic]")).toHaveAttribute("data-quadratic","1,7,12");
  await tap("Last factor");
  await expect(lab.locator("[data-last]")).toHaveAttribute("data-last","x+4");
  await tap("Swap order");
  await expect(lab.locator("[data-quadratic]")).toHaveAttribute("data-quadratic","1,2,-8");
  await expect(lab.locator("[data-last]")).toHaveAttribute("data-last","x+4");
  await fits(page);
  await ctx.close();
});

checkAdditional(amLongDivisionDeck,"Divide a cubic by a linear polynomial",[
  [1,[5,-1,2,-7,3,-2,2,1],/First coefficient 5\/3\. Next square coefficient 7\/3/],
  [6,[1,-2,5,-6,-2,3],/Quotient coefficients 1, 0, 5\. Remainder 4/],
  [12,[3,0,-5,1,3,1,3],/Quotient coefficients 1, -1\/3, -14\/9\. Remainder 23\/9/],
  [17,[1,2,1,-2,3,-6,2],/Dividend coefficients 1, 0, -1, 0\. Remainder -6/],
  [22,[1,-2,-3,10,-2,2],/P\(-2\) = 0\. Exact division\. Quotient coefficients 1, -4, 5/]
]);

test("0606 3.2a touch cancels powers, steps through zero terms, restores R and tests a second input",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amLongDivisionDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amLongDivisionDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const last=lab.locator("[data-row]").last(),remainder=lab.locator("[data-remainder]");
  await visit(4);
  await expect(last).toHaveAttribute("data-row","-1,3,2,-7");
  await tap("Use exact term");
  await expect(lab.locator("[data-chosen]")).toHaveAttribute("data-chosen","5/3");
  await expect(last).toHaveAttribute("data-row","0,7/3,2,-7");
  await tap("Reverse offset");
  await expect(last).toHaveAttribute("data-row","0,-13/3,2,-7");
  await visit(9);
  await tap("Next subtraction →");
  await expect(last).toHaveAttribute("data-row","0,0,5,-6");
  await tap("Next subtraction →");
  await expect(lab.locator("[data-quotient]")).toHaveAttribute("data-quotient","1,0");
  await expect(last).toHaveAttribute("data-row","0,0,5,-6");
  await tap("Next subtraction →");
  await expect(remainder).toHaveAttribute("data-remainder","4");
  await tap("Start");
  await expect(lab.locator("[data-row]")).toHaveCount(1);
  await visit(14);
  await tap("Third");
  await expect(lab.locator("[data-quotient]")).toHaveAttribute("data-quotient","1,-1/3,-14/9");
  await expect(remainder).toHaveAttribute("data-remainder","23/9");
  await tap("Swap multiplier");
  await expect(remainder).toHaveAttribute("data-remainder","25/8");
  await visit(17);
  await tap("Combine");
  await expect(last).toHaveAttribute("data-row","2,-5,-8,15");
  await tap("Restore R");
  await expect(last).toHaveAttribute("data-row","2,-5,-8,19");
  await tap("Set R to zero");
  await expect(last).toHaveAttribute("data-row","2,-5,-8,15");
  await visit(26);
  await tap("Check product");
  await expect(lab).toContainText("needs a correction of 4");
  await lab.locator('[data-candidate="-2"]').tap();
  await expect(lab.locator("[data-height]")).toHaveAttribute("data-height","0");
  await expect(lab.locator("[data-quadratic]")).toHaveAttribute("data-quadratic","1,-4,5");
  await expect(lab).toContainText("factor confirmed");
  await fits(page);
  await ctx.close();
});

checkAdditional(amRemaindersDeck,"Use two remainders to determine two coefficients",[
  [1,[1,3,-2,1,4,-2,2],/Remainder for x-1 is 4\. Remainder for x\+2 is 16/],
  [6,[1,0,-6,1,-3,2],/P\(-3\) = -8\. Remainder -8/],
  [11,[9,3,-1,-2,3,1,2],/P\(-1\/3\) = -5\/3\. Remainder -5\/3/],
  [16,[1,2,-4,2,1,0,0,3,2],/P\(0\) must equal 0\. No real k/],
  [22,[2,1,-2,-1,1,8,3,2],/p = -2, q = 7\. P\(3\) = 64/]
]);

test("0606 3.1c touch compares divisors, changes targets and handles repeated readings",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:375,height:840}});
  await localOnly(ctx,baseURL);
  const page=await ctx.newPage(),lab=page.locator("[data-lab]");
  const visit=async(n:number)=>{
    await page.goto(amRemaindersDeck.path+"#show/full/"+n);
    await expect(page.getByRole("heading",{level:1})).toHaveText(amRemaindersDeck.fullLesson[n-1].title);
  };
  const tap=(name:string)=>button(lab,name).tap();
  const remainder=lab.locator("[data-remainder]"),result=lab.locator("[data-result]");
  await visit(1);
  await expect(lab.locator("[data-height]")).toHaveAttribute("data-height","-13");
  await tap("At divisor root");
  await expect(lab.locator("[data-product]")).toHaveAttribute("data-product","0");
  await expect(lab.locator("[data-height]")).toHaveAttribute("data-height","-7");
  await tap("Expand");
  await expect(lab.locator("[data-expanded]")).toHaveAttribute("data-expanded","1,-5,10,-19");
  await tap("Set R to zero");
  await expect(lab.locator("[data-height]")).toHaveAttribute("data-height","0");
  await visit(8);
  await tap("Read remainder");
  await expect(remainder).toHaveAttribute("data-remainder","-8");
  await tap("Opposite input");
  await expect(remainder).toHaveAttribute("data-remainder","10");
  await tap("Test zero");
  await expect(remainder).toHaveAttribute("data-remainder","1");
  await visit(13);
  await tap("Mark input");
  await expect(lab).toContainText("Use x = 2/3");
  await tap("Read remainder");
  await expect(lab).toContainText("Sum 75 · divide by 27");
  await expect(remainder).toHaveAttribute("data-remainder","25/9");
  await tap("Reverse offset");
  await expect(remainder).toHaveAttribute("data-remainder","-5/3");
  await visit(19);
  await tap("Equation");
  await expect(lab.locator("[data-equation]")).toHaveAttribute("data-equation","-4k+10=40");
  await tap("Solve for k");
  await expect(result).toHaveAttribute("data-result","-15/2");
  await tap("Set R to zero");
  await expect(result).toHaveAttribute("data-result","5/2");
  await visit(20);
  await tap("Solve for k");
  await expect(result).toHaveAttribute("data-result","Every real k");
  await tap("Set R to zero");
  await expect(result).toHaveAttribute("data-result","No real k");
  await visit(24);
  await tap("Fit line");
  await expect(lab.locator("[data-fit-result]")).toContainText("p = -2, q = 7");
  await tap("Predict");
  await expect(lab.locator("[data-forecast]")).toHaveAttribute("data-forecast","64");
  await expect(lab).toContainText("restore the known terms worth 63");
  await tap("Repeat first input");
  await expect(lab.locator("[data-fit]")).toHaveCount(0);
  await expect(lab).toContainText("No polynomial fits both values");
  await tap("Match remainders");
  await expect(lab).toContainText("Infinitely many pairs");
  await fits(page);
  await ctx.close();
});
