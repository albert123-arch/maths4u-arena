import { expect, test, type Locator, type Page } from "@playwright/test";
import {orderDeck} from "../../src/lib/public-order-deck";
import {roundingDeck} from "../../src/lib/public-rounding-deck";
import {reviewDeck} from "../../src/lib/public-review-deck";
import {lettersDeck} from "../../src/lib/public-letters-deck";
import {substitutionDeck} from "../../src/lib/public-substitution-deck";
import {simplifyingDeck} from "../../src/lib/public-simplifying-deck";
import {bracketsDeck} from "../../src/lib/public-brackets-deck";
import {indicesDeck} from "../../src/lib/public-indices-deck";
import {algebraReviewDeck} from "../../src/lib/public-algebra-review-deck";
import {anglesDeck} from "../../src/lib/public-angles-deck";
import {trianglesDeck} from "../../src/lib/public-triangles-deck";
import {quadsDeck} from "../../src/lib/public-quads-deck";
import {polygonsDeck} from "../../src/lib/public-polygons-deck";
import {circlesDeck} from "../../src/lib/public-circles-deck";
import {constructionDeck} from "../../src/lib/public-construction-deck";
import {geometryReviewDeck} from "../../src/lib/public-geometry-review-deck";
import {collectingDeck} from "../../src/lib/public-collecting-deck";
import {organisingDeck} from "../../src/lib/public-organising-deck";
import {chartsDeck} from "../../src/lib/public-charts-deck";
import {statisticsReviewDeck} from "../../src/lib/public-statistics-review-deck";
import {equivalentDeck} from "../../src/lib/public-equivalent-deck";
import {fractionsDeck} from "../../src/lib/public-fractions-deck";
import {percentagesDeck} from "../../src/lib/public-percentages-deck";
import {standardDeck} from "../../src/lib/public-standard-deck";
import {calculatorDeck} from "../../src/lib/public-calculator-deck";
import {estimationDeck} from "../../src/lib/public-estimation-deck";
import {fractionsReviewDeck} from "../../src/lib/public-fractions-review-deck";
import {expansionsDeck} from "../../src/lib/public-expansions-deck";
import {equationsDeck} from "../../src/lib/public-equations-deck";
import {factorisingDeck} from "../../src/lib/public-factorising-deck";
import {rearrangementDeck} from "../../src/lib/public-rearrangement-deck";
import {equationsReviewDeck} from "../../src/lib/public-equations-review-deck";
import {perimeterDeck} from "../../src/lib/public-perimeter-deck";
import {netsDeck} from "../../src/lib/public-nets-deck";
import {solidsDeck} from "../../src/lib/public-solids-deck";
import {mensurationReviewDeck} from "../../src/lib/public-mensuration-review-deck";
import {chanceDeck} from "../../src/lib/public-chance-deck";
import {theoryDeck} from "../../src/lib/public-theory-deck";
import {complementDeck} from "../../src/lib/public-complement-deck";
import {spacesDeck} from "../../src/lib/public-spaces-deck";
import {eventsDeck} from "../../src/lib/public-events-deck";
import {probabilityReviewDeck} from "../../src/lib/public-probability-review-deck";
import {sequencesDeck} from "../../src/lib/public-sequences-deck";
import {rationalityDeck} from "../../src/lib/public-rationality-deck";
import {setsDeck} from "../../src/lib/public-sets-deck";
import {patternsReviewDeck} from "../../src/lib/public-sequences-and-sets-review-deck";
import {linesDeck} from "../../src/lib/public-lines-deck";
import {quadraticsDeck} from "../../src/lib/public-quadratics-deck";
import {graphsReviewDeck} from "../../src/lib/public-lines-and-quadratics-review-deck";
import {pythagorasDeck} from "../../src/lib/public-pythagoras-deck";
import {similarDeck} from "../../src/lib/public-similar-deck";
import {similarityDeck} from "../../src/lib/public-similarity-deck";
import {congruenceDeck} from "../../src/lib/public-congruence-deck";
import {shapesReviewDeck} from "../../src/lib/public-pythagoras-and-similarity-review-deck";
import {averagesDeck} from "../../src/lib/public-averages-deck";
import {rangesDeck} from "../../src/lib/public-ranges-deck";
import {frequencyDeck} from "../../src/lib/public-frequency-deck";
import {groupedDeck} from "../../src/lib/public-grouped-deck";
import {quartilesDeck} from "../../src/lib/public-quartiles-deck";
import {boxplotsDeck} from "../../src/lib/public-boxplots-deck";
import {averagesReviewDeck} from "../../src/lib/public-averages-and-spread-review-deck";
import {structuredReviewDeck} from "../../src/lib/public-units-structured-deck";
import {unitsExamDeck} from "../../src/lib/public-units-exam-style-deck";
import {unitsDeck} from "../../src/lib/public-units-deck";
import {timeDeck} from "../../src/lib/public-time-deck";
import {boundsDeck} from "../../src/lib/public-bounds-deck";
import {conversionsDeck} from "../../src/lib/public-conversions-deck";
import {moneyDeck} from "../../src/lib/public-money-deck";
import {measurementReviewDeck} from "../../src/lib/public-understanding-measurement-review-deck";
import {simultaneousDeck} from "../../src/lib/public-simultaneous-deck";
import {inequalitiesDeck} from "../../src/lib/public-inequalities-deck";
import {regionsDeck} from "../../src/lib/public-regions-deck";
import {completingDeck} from "../../src/lib/public-completing-deck";
import {formulaDeck} from "../../src/lib/public-formula-deck";
import {leadingDeck} from "../../src/lib/public-leading-deck";
import {rationalExpressionsDeck} from "../../src/lib/public-rational-expressions-deck";
import {furtherEquationsReviewDeck} from "../../src/lib/public-further-equations-review-deck";
import {scaleDrawingsDeck} from "../../src/lib/public-scale-drawings-deck";
import {bearingsDeck} from "../../src/lib/public-bearings-deck";
import {rightTriangleRatiosDeck} from "../../src/lib/public-right-triangle-ratios-deck";
import {trigProblemsDeck} from "../../src/lib/public-trig-problems-deck";
import {trigGraphsDeck} from "../../src/lib/public-trig-graphs-deck";
import {triangleRulesDeck} from "../../src/lib/public-triangle-rules-deck";
import {triangleAreaDeck} from "../../src/lib/public-triangle-area-deck";
import {spatialTrigDeck} from "../../src/lib/public-spatial-trigonometry-deck";
import {trigReviewDeck} from "../../src/lib/public-trigonometry-review-deck";
import {bivariateDeck} from "../../src/lib/public-bivariate-data-deck";
import {scatterReviewDeck} from "../../src/lib/public-scatter-review-deck";
import {earningDeck} from "../../src/lib/public-earning-money-deck";
import {borrowingDeck} from "../../src/lib/public-borrowing-investing-deck";
import {buyingDeck} from "../../src/lib/public-buying-selling-deck";
import {managingReviewDeck} from "../../src/lib/public-managing-money-review-deck";
import {parabolaDeck} from "../../src/lib/public-parabola-deck";
import {reciprocalDeck} from "../../src/lib/public-reciprocal-deck";
import {levelsDeck} from "../../src/lib/public-horizontal-levels-deck";
import {intersectionsDeck} from "../../src/lib/public-curve-intersections-deck";
import {nonlinearDeck} from "../../src/lib/public-nonlinear-graphs-deck";
import {gradientDeck} from "../../src/lib/public-curve-gradient-deck";
import {derivedDeck} from "../../src/lib/public-derived-functions-deck";
import {curvedReviewDeck} from "../../src/lib/public-curved-graphs-review-deck";
import {planeSymmetryDeck} from "../../src/lib/public-plane-symmetry-deck";
import {solidSymmetryDeck} from "../../src/lib/public-solid-symmetry-deck";
import {circleSymmetryDeck} from "../../src/lib/public-circle-symmetry-deck";
import {circleAnglesDeck} from "../../src/lib/public-circle-angles-deck";
import {symmetryReviewDeck} from "../../src/lib/public-symmetry-review-deck";
import {histogramsDeck} from "../../src/lib/public-histograms-deck";
import {cumulativeDeck} from "../../src/lib/public-cumulative-frequency-deck";
import {distributionsReviewDeck} from "../../src/lib/public-frequency-distribution-review-deck";
import {workingRatioDeck} from "../../src/lib/public-working-with-ratio-deck";
import {ratioScaleDeck} from "../../src/lib/public-ratio-and-scale-deck";
import {ratesDeck} from "../../src/lib/public-rates-deck";
import {kinematicDeck} from "../../src/lib/public-kinematic-graphs-deck";
import {proportionDeck} from "../../src/lib/public-proportion-deck";
import {variationDeck} from "../../src/lib/public-direct-and-inverse-proportion-deck";
import {ratioChangeDeck} from "../../src/lib/public-changing-amounts-by-ratio-deck";
import {ratioReviewDeck} from "../../src/lib/public-ratio-rate-and-proportion-review-deck";
import {settingUpDeck} from "../../src/lib/public-setting-up-equations-deck";
import {usingFormulaeDeck} from "../../src/lib/public-using-and-rearranging-formulae-deck";
import {functionNotationDeck} from "../../src/lib/public-functions-and-function-notation-deck";
import {mappingReviewDeck} from "../../src/lib/public-more-equations-formulae-and-functions-review-deck";
import {planeMovesDeck} from "../../src/lib/public-simple-plane-transformations-deck";
import {vectorsDeck} from "../../src/lib/public-vectors-deck";
import {furtherMovesDeck} from "../../src/lib/public-further-transformations-deck";
import {vectorsReviewDeck} from "../../src/lib/public-vectors-and-transformations-review-deck";
import {treeOutcomesDeck} from "../../src/lib/public-using-tree-diagrams-to-show-outcomes-deck";
import {treeProbabilityDeck} from "../../src/lib/public-calculating-probability-from-tree-diagrams-deck";
import {vennProbabilityDeck} from "../../src/lib/public-calculating-probability-from-venn-diagrams-deck";
import {conditionalProbabilityDeck} from "../../src/lib/public-conditional-probability-deck";
import {treesReviewDeck} from "../../src/lib/public-probability-trees-venn-review-deck";
import {finalStructuredDeck} from "../../src/lib/public-units-4-6-structured-questions-deck";
import {programmingDeck} from "../../src/lib/public-programming-deck";
import {directedDeck} from "../../src/lib/public-directed-deck";
import {rootsDeck} from "../../src/lib/public-power-deck";
import {chapterOf,chapters,powerReaders} from "../../src/lib/public-lesson";
import {primesDeck} from "../../src/lib/public-prime-deck";
import {powerText,primeList} from "../../src/lib/public-prime-tools";
import {factorsDeck} from "../../src/lib/public-factor-deck";
import {fullLesson, hour, lessonPath, typesDeck} from "../../src/lib/public-number-deck";

const route=lessonPath+"#different-types-of-numbers/";
const button=(scope:Page|Locator,name:string)=>scope.getByRole("button",{name,exact:true});
const expectWidth=async (p:Page)=>{
  const errors=await p.evaluate(()=>[document.documentElement,...document.querySelectorAll("main,article,aside,form,[data-lab]")]
    .filter(el=>el.scrollWidth>el.clientWidth+2).map(el=>el.tagName+" "+el.scrollWidth+"/"+el.clientWidth));
  expect(errors).toEqual([]);
};

for(const deck of [typesDeck,factorsDeck,primesDeck,rootsDeck,directedDeck,orderDeck,roundingDeck,reviewDeck,lettersDeck,substitutionDeck,simplifyingDeck,bracketsDeck,indicesDeck,algebraReviewDeck,anglesDeck,trianglesDeck,quadsDeck,polygonsDeck,circlesDeck,constructionDeck,geometryReviewDeck,collectingDeck,organisingDeck,chartsDeck,statisticsReviewDeck,equivalentDeck,fractionsDeck,percentagesDeck,standardDeck,calculatorDeck,estimationDeck,fractionsReviewDeck,expansionsDeck,equationsDeck,factorisingDeck,rearrangementDeck,equationsReviewDeck,perimeterDeck,netsDeck,solidsDeck,mensurationReviewDeck,chanceDeck,theoryDeck,complementDeck,spacesDeck,eventsDeck,probabilityReviewDeck,sequencesDeck,rationalityDeck,setsDeck,patternsReviewDeck,linesDeck,quadraticsDeck,graphsReviewDeck,pythagorasDeck,similarDeck,similarityDeck,congruenceDeck,shapesReviewDeck,averagesDeck,rangesDeck,frequencyDeck,groupedDeck,quartilesDeck,boxplotsDeck,averagesReviewDeck,structuredReviewDeck,unitsExamDeck,unitsDeck,timeDeck,boundsDeck,conversionsDeck,moneyDeck,measurementReviewDeck,simultaneousDeck,inequalitiesDeck,regionsDeck,programmingDeck,completingDeck,formulaDeck,leadingDeck,rationalExpressionsDeck,furtherEquationsReviewDeck,scaleDrawingsDeck,bearingsDeck,rightTriangleRatiosDeck,trigProblemsDeck,trigGraphsDeck,triangleRulesDeck,triangleAreaDeck,spatialTrigDeck,trigReviewDeck,bivariateDeck,scatterReviewDeck,earningDeck,borrowingDeck,buyingDeck,managingReviewDeck,parabolaDeck,reciprocalDeck,levelsDeck,intersectionsDeck,nonlinearDeck,gradientDeck,derivedDeck,curvedReviewDeck,planeSymmetryDeck,solidSymmetryDeck,circleSymmetryDeck,circleAnglesDeck,symmetryReviewDeck,histogramsDeck,cumulativeDeck,distributionsReviewDeck,workingRatioDeck,ratioScaleDeck,ratesDeck,kinematicDeck,proportionDeck,variationDeck,ratioChangeDeck,ratioReviewDeck,settingUpDeck,usingFormulaeDeck,functionNotationDeck,mappingReviewDeck,planeMovesDeck,vectorsDeck,furtherMovesDeck,vectorsReviewDeck,treeOutcomesDeck,treeProbabilityDeck,vennProbabilityDeck,conditionalProbabilityDeck,treesReviewDeck,finalStructuredDeck])for(const width of [375,1280])test("full public lesson "+deck.section+" · every question and model at "+width,async({page})=>{
  const {fullLesson}=deck;
  test.setTimeout(220000);
  const errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("request",request=>{
    const url=new URL(request.url());
    if(url.origin===new URL(page.url()).origin && (request.method()==="POST"||url.pathname.startsWith("/api/presentations")))errors.push(url.pathname);
  });
  await page.setViewportSize({width,height:820});
  await page.goto(deck.path+"#"+deck.anchor+"/full/1");
  const left=page.locator("article"),right=page.locator("[data-lab]");
  await expect(left.getByRole("heading",{level:1})).toHaveText(fullLesson[0].title);
  if(width===375)await page.getByLabel("Colour theme").selectOption("Night");
  for (const q of fullLesson){
    await expect(left.getByRole("heading",{level:1})).toHaveText(q.title);
    await expect(right).toHaveAttribute("data-lab",q.model);
    const check=button(left,"Check");
    await check.click();
    await expect(left.locator("[data-correct=false]")).toHaveCount(1);
    if(q.choices){
      const options=left.getByRole("group",{name:"Answer cards"}).locator("button");
      for(const value of q.answer.split("|"))await options.nth(q.choices.indexOf(value)).click();
    }else{
      const values=q.format==="product"
        ?[width===375?primeList(Number(q.answer)).reverse().join("*"):powerText(primeList(Number(q.answer))).replaceAll("\\times "," × ").replace(/[{}]/g,"")]
        :q.answer.split(",");
      const boxes=left.getByRole("textbox");
      for(const [i,value] of values.entries())await boxes.nth(i).fill(value);
    }
    await check.click();
    await expect(left.locator("[data-correct=true]")).toHaveCount(1);
    if(q.n<deck.groups.at(-1)!.start)await left.locator("summary").first().click();
    await button(right,"Check model").click();
    await expect(right.getByRole("button",{name:"Hide result"})).toBeVisible();
    await button(page,"All").click();
    await expect(left.locator("[data-working] p")).toHaveCount(q.steps.length);
    await expect(page.locator(".katex-error")).toHaveCount(0);
    await expectWidth(page);
    if(q.n<fullLesson.length)await button(page,"Next →").click();
  }
  await button(page,"Finish →").click();
  await expect(page.getByRole("dialog")).toContainText(fullLesson.length+" correct from "+fullLesson.length+" attempted");
  expect(errors).toEqual([]);
});

test("public book, 60-minute sequence, switching, saved state and timer",async({page})=>{
  await page.goto(lessonPath);
  await page.getByRole("searchbox").fill("Who owns zero");
  await button(page,"Bookmark question 9").click();
  await page.getByRole("searchbox").fill("");
  await button(page,"Saved (1)").click();
  await page.getByText("Who owns zero?").first().click();
  await expect(page).toHaveURL(/\/60\/9$/);
  await page.getByLabel("Colour theme").selectOption("Lake");
  await page.reload();
  await expect(page.getByLabel("Colour theme")).toHaveValue("Lake");
  await expect(button(page,"Bookmark question")).toHaveAttribute("aria-pressed","true");
  await button(page,"60 min ▾").click();
  await page.getByLabel("Show self-check fields").uncheck();
  await button(page,"Full lesson · 60 questions").click();
  await expect(page.locator("form")).toHaveCount(0);
  await button(page,"Next →").click();
  await expect(page).toHaveURL(/full\/10$/);
  await button(page,"Full lesson ▾").click();
  await page.getByLabel("Show self-check fields").check();
  await button(page,"60 min · 19 questions").click();
  await expect(page).toHaveURL(/60\/12$/);
  await page.goBack();
  await expect(page).toHaveURL(/full\/10$/);
  await page.goForward();
  await expect(page).toHaveURL(/60\/12$/);
  await button(page,"Lesson timer").click();
  await button(page,"60 min").click();
  await button(page,"Start").click();
  await expect(page.locator("dialog output")).toHaveText(/59:5[0-9]/,{timeout:4000});
  await button(page,"Pause").click();await button(page.getByRole("dialog"),"Reset").click();
  await expect(page.locator("dialog output")).toHaveText("60:00");
  await button(page,"Close").click();
  await page.keyboard.press("Home");
  await button(page,"60 min plan").click();
  await expect(page.getByRole("dialog")).toContainText("53–60 min");
  await page.keyboard.press("Escape");
  await button(page,"Start lesson →").click();
  for(const n of hour){
    await expect(page.getByRole("heading",{level:1})).toHaveText(fullLesson[n-1].title);
    if(n!==60)await page.keyboard.press("ArrowRight");
  }
  await button(page,"Chapter and lesson menu").click();
  await button(page.getByRole("dialog"),"Lessons").click();
  await expect(page.getByText(/Resume 60 min/)).toBeVisible();
});

test("classroom touch, model editing, pen, zoom, keyboard and notes",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:1366,height:768}});
  const p=await ctx.newPage(),errors:string[]=[];
  p.on("pageerror",e=>errors.push(e.message));
  await p.goto(route+"60/1");
  const lab=p.locator("[data-lab]");
  await button(p,"Full screen").tap();
  await expect(button(p,"Exit full screen")).toBeVisible();
  const left=p.locator("article");
  for(const [i,v] of ["18","14","21"].entries())await left.getByRole("textbox").nth(i).fill(v);
  await button(left,"Check").tap();await expect(left.locator("[data-correct=false]")).toBeVisible();
  await left.getByRole("textbox").first().fill("17");await button(left,"Check").tap();
  await expect(left.locator("[data-correct=true]")).toBeVisible();
  await button(p,"Reveal 1 / 2").tap();await expect(left.locator("[data-working] p")).toHaveCount(1);
  await button(p,"Hide").tap();await expect(left.locator("[data-working]")).toHaveCount(0);
  await button(lab,"Edit").tap();await lab.getByRole("spinbutton").first().fill("22");await button(lab,"Apply").tap();
  await expect(lab.getByRole("slider").first()).toHaveValue("22");
  await button(lab,"Reset").tap();await expect(lab.getByRole("slider").first()).toHaveValue("17");
  const model=lab.getByRole("img");
  const baseline=(await model.boundingBox())!.width;
  await button(p,"Zoom").tap();expect((await model.boundingBox())!.width).toBeGreaterThan(baseline*1.25);
  await button(p,"Fit").tap();
  await button(p,"Board").tap();
  const layer=p.locator('[aria-label="Drawing layer"]');
  await layer.tap({position:{x:65,y:60}});
  await expect(layer.locator("[data-stroke]")).toHaveCount(1);
  await button(p,"Clear").tap();await expect(layer.locator("[data-stroke]")).toHaveCount(0);
  await p.keyboard.press("Control+z");await expect(layer.locator("[data-stroke]")).toHaveCount(1);
  await button(p,"Erase").tap();await layer.tap({position:{x:65,y:60}});
  await expect(layer.locator("[data-stroke]")).toHaveCount(0);
  await button(p,"Model").tap();await button(p,"Notes").tap();
  await p.getByLabel("My notes for this screen").fill("Check the last group");
  await button(p,"Close").tap();await button(p,"Next →").tap();await button(p,"Previous").tap();
  await expect(left.locator("[data-correct=true]")).toBeVisible();
  await button(p,"Notes").tap();await expect(p.getByLabel("My notes for this screen")).toHaveValue("Check the last group");
  await button(p,"Close").tap();await button(p,"Exit full screen").tap();
  expect(errors).toEqual([]);await ctx.close();
});

for(const deck of [typesDeck,factorsDeck,primesDeck])test("original reading route and public handout "+deck.section,async({page})=>{
  const {reader}=deck;
  await page.goto(reader+"#number-recall");
  await expect(page.getByRole("link",{name:deck.name+" · Start 60 min lesson →"})).toHaveAttribute("href",deck.path+"#"+deck.anchor+"/60");
  await expect(page.locator("#practice [data-question-id]").first()).toHaveAttribute("data-question-id","igcse-0580-number-"+deck.topic+"-P1-0");
  await page.goto(reader+"?view=number-summary");
  await expect(page.locator("article").first()).toBeVisible();
  const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
  expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
});

test("1.2 book shares theme, keeps separate bookmarks and follows the full hour",async({page})=>{
  const {path,hour,fullLesson}=factorsDeck;
  await page.goto(lessonPath);
  await page.getByLabel("Colour theme").selectOption("Linen");
  await button(page,"Bookmark question 1").click();
  await page.getByRole("link",{name:"1.2 Multiples and factors"}).click();
  await expect(page).toHaveURL(new RegExp(path+"$"));
  await expect(page.getByLabel("Colour theme")).toHaveValue("Linen");
  await expect(button(page,"Bookmark question 1")).toHaveAttribute("aria-pressed","false");
  await button(page,"Bookmark question 5").click();
  await button(page,"Start lesson →").click();
  await expect(page.locator("article")).toContainText("21 selected · 97 total");
  await button(page,"60 min plan").click();
  await expect(page.getByRole("dialog")).toContainText("53–60 min");
  await button(page,"Close").click();
  await button(page,"Start lesson →").click();
  for(const n of hour){
    await expect(page.getByRole("heading",{level:1})).toHaveText(fullLesson[n-1].title);
    if(n!==97)await page.keyboard.press("ArrowRight");
  }
  await button(page,"Finish →").click();
  const dialog=page.getByRole("dialog");
  await button(dialog,"Retry exit").click();
  await expect(page).toHaveURL(/show\/60\/95$/);
  await button(page,"Chapter and lesson menu").click();
  await button(dialog,"Lessons").click();
  await page.reload();
  await expect(page.getByText(/Resume 60 min · Question 95/)).toBeVisible();
  await expect(button(page,"Bookmark question 5")).toHaveAttribute("aria-pressed","true");
  await page.getByRole("link",{name:"1.1 Different types of numbers"}).click();
  await expect(button(page,"Bookmark question 1")).toHaveAttribute("aria-pressed","true");
  await expect(page.getByText(/Resume/)).toHaveCount(0);
});

test("1.2 touch experiments, exact edits, resets and reversals",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:1366,height:768}});
  const p=await ctx.newPage();
  const errors:string[]=[];
  p.on("pageerror",e=>errors.push(e.message));
  const lab=p.locator("[data-lab]");
  const samples:[number,number[],RegExp][]=[
    [1,[6,5],/5 × 6 = 30/],[15,[4,6,12],/Both fire here/],[29,[36,6],/6 complete rows/],
    [45,[24,36,12],/12 divides both/],[65,[36,60,12],/8 pieces/],
    [70,[32,48,16],/2 of A and 3 of B/],[85,[12,20],/Both targets met/]
  ];
  for(const [n,inputs,result] of samples){
    await p.goto(factorsDeck.path+"#show/60/"+n);
    const q=factorsDeck.fullLesson[n-1];
    await expect(lab).toHaveAttribute("data-lab",q.model);
    await button(lab,"Lab guide").tap();
    await expect(p.getByRole("dialog")).toContainText("Predict");
    await button(p,"Close").tap();
    await button(lab,"Edit").tap();
    const fields=lab.getByRole("spinbutton");
    await expect(fields).toHaveCount(inputs.length);
    for(const [i,v] of inputs.entries())await fields.nth(i).fill(String(v));
    await button(lab,"Apply").tap();
    await button(lab,"Check model").tap();
    await expect(lab.getByRole("status").last()).toHaveText(result);
    await button(lab,"Reset").tap();
    const sliders=lab.getByRole("slider");
    for(const i of inputs.keys())await expect(sliders.nth(i)).toHaveValue(String(q.seed[i]));
    if(n===45){
      await button(lab,"Test 12 in row A").tap();
      await expect(button(lab,"Test 12 in row B")).toHaveAttribute("aria-pressed","true");
    }else if(n!==85){
      const svg=lab.getByRole("img"),size=await svg.boundingBox();
      await svg.tap({position:{x:size!.width*0.38,y:size!.height*0.25}});
      await expect(sliders.last()).not.toHaveValue(String(q.seed[inputs.length-1]));
    }
  }
  expect(errors).toEqual([]);
  await ctx.close();
});

checkPublicRoute(completingDeck,["manipulation-complete-square","equations-quadratic"],[
  [1,[-3,11,1],/Net area · 64 · complete square 64 · missing 0/],
  [6,[3,-4,6,3],/14\/3 · both give 21/],
  [17,[3,5,0,1],/Two roots · x = 1 and 5/],
  [19,[-1,0,1],/One distinct root · −1/],
  [23,[2,-1,1],/No real roots/]
]);

checkPublicRoute(formulaDeck,["equations-quadratic"],[
  [1,[2,-7,3,1],/−b = 7 · D = 25 · 2a = 4/],
  [3,[-2,5,3,1],/x = −1\/2 and x = 3/],
  [5,[2,-12,18,1],/repeated root x = 3/],
  [16,[3,4,2,1],/no real roots/],
  [49,[3,2,-7,1],/No real root in the interval/]
]);

checkPublicRoute(leadingDeck,["manipulation-quadratic-cubic-factors","manipulation-grouping-identities","manipulation-common-factors"],[
  [1,[3,2,1,5,1],/Middle coefficient 11 · 3x²\+11x\+10/],
  [21,[6,23,7,2,1],/Match · sum 23 · product 42/],
  [27,[2,-3,3,2,2],/\(2x−3\)\(3x\+2\) = 6x²−5x−6/],
  [44,[2,2,1,1,5,1],/Restored · 2x\(2x\+1\)\(x\+5\)/],
  [50,[2,1,1,3,1],/2x⁴\+7x²\+3 = \(2x²\+1\)\(x²\+3\)/]
]);

checkPublicRoute(rationalExpressionsDeck,["af-factorise-and-restrict","af-multiply-and-divide","af-numerical-denominators","af-algebraic-denominators","equations-fractional"],[
  [1,[15,20,10,2],/Common number 5 · value at 2 is 5\/2/],
  [4,[12,18,3,1,1,2],/Divide by 6xy · result 2x² \/ \(3y\)/],
  [26,[8,12,3,2,1],/Result 2\(x\+3\) \/ \(3\) · Exclude -3/],
  [37,[0,4,7,0],/original at 0 is not defined · after cancellation 4\/7/],
  [56,[-3,4,5,9],/original at 5 is 9 · after cancellation 9/],
  [83,[-1,4,-1,6,1,1],/original at 1 is not defined · after cancellation 7\/5/],
  [85,[1,3,4,2,-1,6,0],/Combined numerator · −x\+11 · denominator 12/],
  [99,[3,7,1,5,0,0],/Combined numerator · 2x\+2 · denominator x/],
  [115,[1,1,2,1,2,1,1],/Combined numerator · 2x²\+6x\+5/]
]);

checkPublicRoute(furtherEquationsReviewDeck,[
  ["equations-linear-simultaneous",simultaneousDeck],["inequalities-solving-linear",inequalitiesDeck],
  ["manipulation-complete-square",completingDeck],["equations-quadratic",formulaDeck],
  ["af-factorise-and-restrict",rationalExpressionsDeck],["inequalities-graph-regions",regionsDeck],
  ["manipulation-quadratic-cubic-factors",leadingDeck],["af-algebraic-denominators",rationalExpressionsDeck]
],[
  [1,[17,8,1],/8 twos · 9 fives · 61 points/],[3,[35,2,1,1,1],/-9y=-18 · x eliminated/],
  [13,[3,2,2,1,1],/9 lattice points · 3 at x = 2/],[18,[72,1,3],/between 8.485 and 8.486/],
  [21,[9,3,4,2,1],/Integer maximum 18 at \(2, 3\)/],[35,[4,-5,1,-3,2],/4x²−17x\+15/]
]);

checkPublicRoute(scaleDrawingsDeck,["geometry-scale-and-bearings","ratio-scale"],[
  [1,[225,45,2000,1],/225° · 90 m · return 045°/],[3,[13,68,250,1],/81 − 13 = 68 mm · 17 m/],
  [6,[75,55,80,1],/6 m × 4.4 m · 26.4 m²/],[11,[60,45,200,1],/9 m · sight line ≈ 15 m · angle ≈ 36.87°/],
  [13,[80,50,50,500,3,1],/30 mm · real height ≈ 15 m · area ≈ 300 m²/],
  [15,[80,50,30,500,3,0],/No triangle/]
]);

test("15.2 leading zeros, optional degree sign and feedback",async({page})=>{
  await page.goto(bearingsDeck.path+"#show/full/1");
  const article=page.locator("article");
  const box=article.getByRole("textbox",{name:"Three-figure bearing"});
  await expect(box).toHaveAttribute("inputmode","numeric");
  await expect(box).toHaveAttribute("placeholder","Three digits");
  for(const input of ["7","360°"]){
    await box.fill(input);
    await button(article,"Check").click();
    await expect(article.locator("[data-correct=false]")).toContainText("three-figure bearing");
  }
  await box.fill("007°");
  await button(article,"Check").click();
  await expect(article.locator("[data-correct=true]")).toHaveCount(1);
});

checkPublicRoute(bearingsDeck,["geometry-scale-and-bearings"],[
  [1,[0,7,1,1],/Bearing 007° · return 187°/],[8,[264,1,1],/B → A · 084°/],
  [10,[3,1,1,1],/C → A · 243° · 4.472 km/],[12,[3,3,1,1],/Same station · 0 km · no bearing/],
  [15,[30,6,110,6,1],/Angle at O 80° · A → B 160°/],[19,[90,4,0,3,1],/A → B 307° · 5 km/]
]);

checkPublicRoute(rightTriangleRatiosDeck,["trigonometry-right-triangle-ratios","trigonometry-exact-values",["trigonometry-pythagoras",pythagorasDeck]],[
  [1,[8,6,2,1],/Scaled legs 16 and 12 · both tangents 0.75/],[2,[8,6,1,1],/Opposite AB · adjacent BC · AC ≈ 10/],
  [24,[30,2,10,1],/Adjacent 8.66025 · opposite 5 · hypotenuse 10/],[63,[12,9,1],/Ribbon ≈ 15 · shortest 12/],
  [66,[1,8,5,1],/No acute angle/],[88,[13,5,1],/Chord ≈ 24 · central angle ≈ 134.76027°/],
  [89,[40,41,0,0,1],/BC ≈ 9/],[163,[30,12,1],/East 6 · north 10.3923/],
  [167,[45,45,6,1],/Left run 6 · right run 6 · base 12/],
  [180,[270,1,0],/sin -1 · cos 0 · tan not defined/],[188,[1,1],/tan √3\/3/]
]);

test("15.4 drag a pyramid, compare true sections and restore the model",async({page})=>{
  await page.setViewportSize({width:375,height:812});
  await page.goto(trigProblemsDeck.path+"#show/full/9");
  const lab=page.locator("[data-lab]"),view=lab.getByRole("img").first();
  await expect(view).toHaveAccessibleName(/side midpoint M · view at 32°/);
  await view.scrollIntoViewIfNeeded();
  const box=await view.boundingBox();
  if(!box)throw Error("The rotation view has no dimensions");
  const x=box.x+box.width/3,y=box.y+box.height/2;
  await page.mouse.move(x,y);
  await page.mouse.down();
  await page.mouse.move(x+box.width/4,y,{steps:5});
  await page.mouse.up();
  await expect(view).not.toHaveAccessibleName(/view at 32°/);
  await button(lab,"Through corner").click();
  await button(lab,"Flat section").press("Enter");
  await expect(lab.getByRole("img").nth(1)).toHaveAccessibleName(/perpendicular to OV/);
  await button(lab,"Reset").click();
  await expect(view).toHaveAccessibleName(/side midpoint M · view at 32°/);
  await expect(lab.getByRole("img")).toHaveCount(1);
});

checkPublicRoute(trigProblemsDeck,["trigonometry-elevation-and-distance","trigonometry-three-dimensional-trigonometry","geometry-polygon-angles","trigonometry-right-triangle-ratios"],[
  [1,[10,37,1],/Rise 6.01815 · reach per leaf 7.98636 · gap 4.02729/],
  [4,[24,32,1.5,1],/Rise 14.99686 · height 16.49686/],
  [9,[12,8,1,42,1],/Run 8.48528 · slope length 11.6619 · angle 43.31386°/],
  [11,[12,8,0,222,1],/Run 6 · slope length 10 · angle 53.1301°/],
  [19,[8,12,0,1],/Radius 12 · side 9.1844 · apothem 11.08655 · area 407.29351/],
  [26,[10,6,1,1],/area 276.99152/]
]);

checkPublicRoute(trigGraphsDeck,["trigonometry-trig-graphs","trigonometry-trig-equations",["trigonometry-exact-values",rightTriangleRatiosDeck]],[
  [1,[2,90,1],/tan 90° · not defined/],[3,[0,1,1],/1 solution · 90°/],[8,[1,1,1],/2 solutions · 0°, 360°/],
  [13,[2,0,1],/3 solutions · 0°, 180°, 360°/],[38,[1,-0.35,1],/110.48732°, 249.51268°/],
  [48,[2,2,45,1],/Period 90° · value at 45° is not defined/],[57,[0,0,0.5,1],/5 solutions · 0°, 30°, 150°, 180°, 360°/]
]);

checkPublicRoute(triangleRulesDeck,["trigonometry-sine-rule","trigonometry-cosine-rule-and-area","trigonometry-bearings-and-two-dimensions"],[
  [1,[30,60,5,1],/C = 90° · b ≈ 8.66025 · c ≈ 10/],[2,[120,60,5,0],/No triangle/],
  [5,[30,7,10,1],/2 triangles · B ≈ 45.58469° or 134.41531°/],[6,[30,5,10,1],/1 triangle · B ≈ 90°/],
  [37,[4,6,60,1],/BC ≈ 5.2915 · a² ≈ 28/],[39,[13,14,15,1],/A ≈ 53.1301° · B ≈ 59.48976° · C ≈ 67.38014°/],
  [55,[305,10,55,18,1],/Included angle 70° · home 17.34568 km · 202°/],[56,[60,12,240,12,1],/Already home/]
]);

checkPublicRoute(triangleAreaDeck,["trigonometry-cosine-rule-and-area","trigonometry-trig-graphs","geometry-polygon-angles"],[
  [1,[14,10,150,1],/Height ≈ 5 · area ≈ 35 · maximum 70/],[7,[25,8,90,1],/Height ≈ 8 · area ≈ 100 · maximum 100/],
  [14,[12,12,60,12,60,1],/Upper ≈ 62.35383 · lower ≈ 62.35383 · total ≈ 124.70766/],
  [17,[8,12,0,1],/area 407.29351/],[19,[20,14,30,80,25,1],/Area ≈ 70 · sum of parts ≈ 70/],
  [23,[0,0.5,1],/2 solutions · 30°, 150°/]
]);

checkPublicRoute(spatialTrigDeck,["trigonometry-three-dimensional-trigonometry","trigonometry-pythagoras","trigonometry-elevation-and-distance"],[
  [1,[8,6,7.5,0,90,1],/Floor · projection 10 · perpendicular 7.5 · diagonal 12.5 · angle 36.8699°/],
  [6,[12,16,15,1,156,1],/Width × height wall · projection 19.20937 · perpendicular 16 · diagonal 25 · angle 39.79182°/],
  [8,[12,16,15,2,47,0],/Depth × height wall · projection 21.93171 · perpendicular 12 · diagonal 25 · angle 28.6854°/],
  [11,[12,9,20,55,1],/Ground · projection 15 · perpendicular 20 · wire 25 · angle 53.1301°/],
  [16,[12,8,1,30,1],/Run 8.48528 · slope length 11.6619 · angle 43.31386°/]
]);

checkPublicRoute(trigReviewDeck,[
  ["geometry-scale-and-bearings",scaleDrawingsDeck],["trigonometry-right-triangle-ratios",rightTriangleRatiosDeck],
  ["trigonometry-elevation-and-distance",trigProblemsDeck],["trigonometry-trig-graphs",trigGraphsDeck],
  ["trigonometry-sine-rule",triangleRulesDeck],["trigonometry-cosine-rule-and-area",triangleAreaDeck],
  ["trigonometry-three-dimensional-trigonometry",spatialTrigDeck],["trigonometry-bearings-and-two-dimensions",triangleRulesDeck]
],[
  [1,[5,70,3000,1],/75 − 5 = 70 mm · 210 m/],[2,[40,60,300,1],/Rise 18 m · sight line ≈ 21.633 m · angle ≈ 56.31°/],
  [11,[38,70,14,1],/C = 72° · b ≈ 21.36839 · c ≈ 21.62681/],[17,[12,5,1,1],/Opposite AB · adjacent BC · AC ≈ 13/],
  [33,[35,52,18,1],/base 39.76981/],[37,[18,12,115,1],/area ≈ 97.88124/],[38,[12,16,9,0,100,1],/angle 24.22775°/],
  [45,[330,8,50,6,1],/Angle at O 80° · A → B 110° · 9.129 km/],[51,[30,8,12,1],/2 triangles · B ≈ 48.59038° or 131.40962°/],
  [54,[12,8,1,30,1],/slope length 11.6619/],[55,[1,3,1,1],/A → C · 063° · 4.472 km/]
]);

checkPublicRoute(bivariateDeck,["statistics-scatter-diagrams"],[
  [1,[1,4,4,9,1],/Correct point · \(4, 9\)/],[3,[5,8,1],/8 pairs · y from 8 to 15 · total 92 · mean ≈ 11.5/],
  [15,[1,2,17,1],/Above 4 · below 4 · on 0/],[21,[2,20,0,1,6,1],/x ≈ 7 · y ≈ 6 · within the observed x range/],
  [46,[1,2,17,0,9,1],/x ≈ 9 · y ≈ 15.5 · outside the observed x range/],
  [57,[3,10,10,1,10,1],/Every x on the line fits/]
]);

checkPublicRoute(scatterReviewDeck,[["statistics-scatter-diagrams",bivariateDeck]],[
  [1,[7,7,7,5,1],/Correct point · \(7, 5\)/],[3,[7,3,18,1],/Above 3 · below 5 · on 0/],
  [11,[8,18,3,1,0,1],/x ≈ 12 · y ≈ 0 · outside the observed x range/],
  [14,[9,17,4,1],/Above 4 · below 4 · on 0/],[18,[10,8,1],/8 pairs · y from 3 to 14 · total 69 · mean ≈ 8.625/]
]);

checkPublicRoute(earningDeck,["rates-pay-exchange","percentages-amounts","money-totals-and-change","money-simple-interest","money-exchange-rates","statistics-averages-and-range"],[
  [1,[640,12.5],/amount 80/],[8,[32,85,5,1],/Units \$27.20 · total \$32.20/],
  [14,[2355,35,1440,50,1],/Regular \$504.00 · extra \$91.80 · gross \$595.80/],
  [24,[1350,650,4,6,80],/Commission \$93.00 · total \$173.00/],[25,[15840,1280,1],/158.40 B → 123.75 A/],
  [31,[1500,32,48,24000,1],/Weekly \$480.00 · annual \$23040.00 · salary ahead by \$960.00/],
  [63,[1600,8,3200,1],/Deductions \$160.00 · net \$1440.00/],[74,[360,420,390,570,1],/Mean \$435.00 · median \$405.00 · range \$210.00/],
  [82,[42000,12000,18000,15,30,1],/Middle \$2700.00 · top \$3600.00 · net \$35700.00/]
]);

checkPublicRoute(borrowingDeck,["money-simple-interest","money-compound-interest","money-totals-and-change","exponential-growth-decay-growth","exponential-growth-decay-decay","exponential-growth-decay-recover-model","exponential-growth-decay-thresholds"],[
  [1,[875,5.75,17,1],/Interest \$71.28 · total \$946.28/],[28,[640,12.5],/amount 80/],
  [29,[32,85,5,1],/Units \$27.20 · total \$32.20/],[36,[960,180,20,4500,0,1],/Total \$1080.00 · \$120.00 more than cash/],
  [49,[900,150,15,5000,0,1],/same as cash/],[50,[800,5,2],/compound interest 82.00/],
  [67,[2400,-15,4,1],/Factor 0.85 · value ≈ 1252.815 · to cents \$1252.82/],
  [74,[12,3,9,1],/Doublings 3 · value ≈ 96/]
]);

checkPublicRoute(buyingDeck,["percentages-change-and-points","percentages-increase-decrease","percentages-reverse","money-totals-and-change","percentages-successive"],[
  [1,[80,65,1],/Loss \$15.00 · 18.75% on cost/],[15,[480,-7.5],/final 444/],
  [16,[427,-30],/original 610/],[29,[150,240,120,180,180,180,1],/Profit \$30.00 · 5.8824% on cost/],
  [38,[37.50,17,0,1],/Pay \$31.13 · save \$6.37/],[43,[100,-30,-10],/overall change -37%/],
  [49,[180,10,5,1],/Pay \$153.90 · save \$26.10 · 14.5% off/]
]);

checkPublicRoute(managingReviewDeck,[["rates-pay-exchange",earningDeck],["money-simple-interest",borrowingDeck],
  ["money-compound-interest",borrowingDeck],["money-totals-and-change",buyingDeck],
  ["percentages-change-and-points",buyingDeck],["percentages-reverse",buyingDeck],["exponential-growth-decay-decay",borrowingDeck]],[
  [1,[180,65,25,1],/total \$142.00/],[2,[142,5,340,1],/net \$131.50/],
  [7,[640,80,16,3700,16,1],/\$48.00 more than cash/],[11,[1450,20,32,9000,1],/hourly job ahead by \$280.00/],
  [16,[1600,2.5,3],/compound interest 123.03/],[21,[525,7,1600,50,1],/gross \$154.00/],
  [33,[4800,-15,5,1],/value ≈ 2129.7855/],[37,[96,120,0],/25% on cost/]
]);

checkPublicRoute(parabolaDeck,["graphs-functions-quadratic-plots","coordinate-drawing-lines","sketch-parabolas","sketch-turning-points","functions-domain-range"],[
  [5,[-1,-2,1,2,1],/mirror x = -4/],[9,[2,-3,1,5,1],/turn \(2, -3\) · trace \(5, 6\)/],
  [14,[5,0,1],/turn \(1, 4\) · trace \(0, 3\)/],[20,[1,-4,1,-2,1],/trace \(-2, 5\)/],
  [35,[3,3,1,0,1],/one contact/],[56,[2,1,0,4,1],/Horizontal line y = 1/],
  [67,[4,8,25,6,1],/height 6 m · width ≈ 4 m/],[70,[5,12.5,80,13,1],/height 8 m · above peak/]
]);

checkPublicRoute(reciprocalDeck,["graphs-functions-reciprocal-plots","sketch-reciprocals","rates-speed-units"],[
  [1,[6,0,0,1],/x = 0 is excluded/],[3,[8,-0.5,0,1],/point \(-0.5, -16\)/],
  [10,[-6,3,4,1],/point \(3, 2\) · asymptotes x = 0 and y = 4/],
  [13,[0,2,3,0],/hole at \(0, 3\)/],[17,[180,60,80,1],/gap 45 min/],
  [20,[18,-3,1,1],/point \(-3, 2\).*a \/ x = -6/],[25,[-18,0,1,1],/x = 0 is excluded/]
]);

checkPublicRoute(levelsDeck,["graphs-functions-graphical-equations","graphs-functions-quadratic-plots","sketch-parabolas"],[
  [1,[-4,3,1,3,1],/Two roots · x = 0 and 4/],[4,[-4,3,1,-1,1],/One distinct root · 2/],
  [5,[2,6,0,8,1],/No real roots/],[8,[-1,-4,1,-4,1],/trace \(-4, 5\)/],
  [12,[2,-3,1,2,1.4,1],/x ≈ −3.449 and 1.449/],[15,[4,5,0,7,0.6,1],/x ≈ 0.586 and 3.414/]
]);

checkPublicRoute(intersectionsDeck,["graphs-functions-graphical-equations","graphs-functions-quadratic-plots","graphs-functions-reciprocal-plots"],[
  [1,[1,2,3,-1,1],/\(-1, 1\) and \(3, 9\)/],[2,[1,1,1,0,1],/\(-3, -2\) and \(2, 3\)/],
  [7,[3,1,2,-2,1],/\(-2, 0\) and \(1, 3\)/],[11,[4,2,1,3.2,1],/\(3.2361, 7.4721\)/],
  [13,[2,-1,7,3.5,1],/\(3, 4\) and \(4, 3\)/],[15,[1,4,-4,2,1],/\(2, 4\)/],
  [16,[1,-1,4,2,1],/No intersections/],[19,[4,0,2,4,1],/\(4, 2\)/]
]);

checkPublicRoute(nonlinearDeck,["graphs-functions-cubic-plots","sketch-cubics","graphs-functions-graphical-equations","graphs-functions-fractional-power-plots","graphs-functions-exponential-plots","sketch-exponentials","exponential-growth-decay-growth"],[
  [1,[4,0,1],/No real value at x = 0/],[9,[-3,0,0,2,1,1],/x ≈ -1, 2/],
  [22,[-4,1,0,2,0,1],/x ≈ -1.8608, -0.2541, 2.1149/],[25,[2,1],/Cubic 4 · square 4/],
  [28,[1,0.25,1],/\(0.25, -0.25\)/],[41,[1,2,0,1,2,1],/Height 0.25 · factor from guide 0.5/],
  [51,[18,2,6,1],/value ≈ 144/],[53,[20,64,4,12,1],/Temperature 28 °C · approaches 20 °C/]
]);

checkPublicRoute(gradientDeck,["diff-tangent-estimates","practical-graphs-tangents","coordinate-grid-gradients"],[
  [1,[1,2,1,1],/Tangent gradient 40 m\/km/],[2,[1,2,2,1,0,1],/Tangent gradient 2 · aligned/],
  [9,[1,1,0.5,1],/Chord 1.25 · tangent 1/],[12,[2,-1,1,3,1],/trace \(3, 0\)/],
  [14,[4,3,2,1],/Tangent gradient 5 m\/s/],[15,[3,0,-1,2,0,0],/increase the slope/]
]);

checkPublicRoute(derivedDeck,["diff-power-rule","diff-stationary-coordinates","diff-classify-turns","diff-sketching-with-turns","coordinate-equations","coordinate-perpendicular"],[
  [1,[2,2,-1,1],/Derivative 4x · gradient -4/],[27,[0,3,4,-7,2,1],/gradient 16 at x = 2/],
  [93,[0,1,0,1,-1,3,1],/meet at \(1, -2\)/],[94,[0,1,0,-1,0,0,2],/normal x = 0/],
  [100,[1,0,-3,5,1,1],/maximum \(-1, 7\) · minimum \(1, 3\)/],
  [115,[20,2,1],/Height 20 m · vertical velocity 0 m\/s/],[118,[24,4,90,0],/Volume 1024 cm³ · gradient 0 cm²/],
  [122,[3,2,0.5,1],/Chord 3.8125 · tangent 3/]
]);

checkPublicRoute(curvedReviewDeck,[["graphs-functions-quadratic-plots",parabolaDeck],["graphs-functions-reciprocal-plots",reciprocalDeck],["graphs-functions-graphical-equations",levelsDeck],["graphs-functions-cubic-plots",nonlinearDeck],["graphs-functions-exponential-plots",nonlinearDeck],["diff-tangent-estimates",gradientDeck],["diff-power-rule",derivedDeck],["sketch-parabolas",parabolaDeck],["practical-graphs-tangents",gradientDeck]],[
  [2,[1,5,-1,-2,1],/mirror x = 4/],[4,[9,0.5,0,1],/point \(0.5, 18\)/],
  [26,[3,-3,1],/C at \(-3, -1\)/],[41,[1,1,1,1],/Gradient ≈ -1/],
  [48,[2,2,1,1],/Gradient ≈ -13.863 g\/h/],[58,[5,1,6,0,1],/\(-1, 5\) and \(2, 8\)/],
  [67,[2,2,2,-1,1],/\(-3, -4\) and \(2, 6\)/],[70,[4,2,1,1],/Gradient ≈ -1.5/]
]);

checkPublicRoute(planeSymmetryDeck,["geometry-plane-symmetry","geometry-solids-circle-terms","geometry-polygon-angles"],[
  [1,[1,90,0,1,1],/Match · 1 mirror line/],[3,[3,75,1],/Below 3 · above 3 · mirror plane/],
  [8,[10,45],/Tangent · 1 point/],[38,[3,1,1,1],/2 distinct centres/],
  [43,[3,1,4,1],/8 distinct centres/],[53,[3,90,1],/Match · 4 mirror lines · order 4/],
  [68,[17,120,1],/Match · 0 mirror lines · order 3/],[80,[45,1,1],/Match · two mirrors · order 2/]
]);

checkPublicRoute(solidSymmetryDeck,["geometry-solid-symmetry","geometry-solids-circle-terms","geometry-plane-symmetry"],[
  [1,[1,1,0.1,25,1],/Not a mirror · total 3/],[3,[7,2,0,90,1],/Mirror plane · total 4/],
  [6,[3,8,0,12,1],/Mirror plane · total 9/],[13,[10,9,0,34,1],/Mirror plane · total infinitely many/],
  [14,[3,1,90,15,1],/Match · order 4 · first turn 90°/],[15,[3,3,120,120,1],/Match · order 3/],
  [22,[9,1,17,88,1],/Match · any angle/],[23,[10,2,180,45,1],/No match · order 1/]
]);

checkPublicRoute(circleSymmetryDeck,["geometry-circle-chords-tangents","geometry-circle-core-theorems","trigonometry-pythagoras"],[
  [1,[15,12,12,1,1],/AB length 18 · CD length 18/],[2,[13,13,15,1,1],/AB tangent · CD outside/],
  [5,[5,12,1,1],/PB 12 · OP 13/],[7,[64,1,1],/APO 32° · AOP 58° · AOB 116°/],
  [15,[12,3,1],/Radius 25.5 · diameter 51 · OM 22.5/],[23,[10,10,1],/diameter 20 · OM 0/]
]);

checkPublicRoute(circleAnglesDeck,["geometry-circle-angle-theorems","geometry-circle-core-theorems","geometry-circle-chords-tangents","geometry-similar-lengths"],[
  [1,[68,1],/ACB 90° · CAB 34°/],[5,[36,1],/OTP 90° · TOP 36°/],
  [16,[42,180,1,1,1],/ACB 42° · ADB 138°/],[30,[68,105,1,1],/C 112° · D 75°/],
  [36,[8,12,1,1],/CX \/ BX ≈ 1.5/],[58,[59,0,1,1],/ACB 59° · OAB 31° · smaller AOB 118°/]
]);

checkPublicRoute(symmetryReviewDeck,[["geometry-plane-symmetry",planeSymmetryDeck],["geometry-solid-symmetry",solidSymmetryDeck],["geometry-circle-angle-theorems",circleAnglesDeck],["geometry-circle-core-theorems",circlesDeck],["geometry-circle-chords-tangents",circleSymmetryDeck],["trigonometry-pythagoras",pythagorasDeck]],[
  [3,[11,216,1],/Match · 5 mirror lines · order 5/],[5,[3,4,180,25,1],/Match · order 2/],
  [8,[15,9,9,1,1],/AB length 24 · CD length 24/],[20,[1,4,1],/Match · mirrors 4 · order 4/],
  [36,[6,1,1],/No match · mirrors 0 · order 4/],[41,[8,4,1],/Match · mirrors 1 · order 1/],
  [46,[62,8,1,1],/ACB 62° · OAB 28°/],[48,[10,14,1,1],/PB 14/]
]);

checkPublicRoute(histogramsDeck,["statistics-histograms","statistics-frequency-tables","statistics-grouped-data","statistics-averages-and-range","statistics-data-and-tables"],[
  [1,[1,2,0,1],/Density 4 · count 20 · total 50/],[6,[1,2,4,1],/Area 20 · target 20 · match/],
  [12,[1,0,43.75,1],/area 25/],[16,[10,5,2,1],/9.5 ≤ x < 14.5 · width 5/],
  [35,[36,6,12],/Heights 6 and 3 · area 36 each/],[59,[8,15,75,1],/area 36/]
]);

checkPublicRoute(cumulativeDeck,["statistics-cumulative-frequency","statistics-percentiles-from-graphs","statistics-quartiles-and-spread","statistics-grouped-data","statistics-frequency-tables","statistics-data-and-tables"],[
  [1,[1,2,30,1],/Upper limit 20 · trial 30 · match/],[9,[1,3,24,0],/impossible total/],
  [11,[1,30,70,1],/Readings 20 and 80 · difference 60/],[19,[6,50,1],/Level 25 · value 8.75/],
  [35,[7,1,1,1],/Quartiles 3, 6.5, 7.75 · IQR 4.75/],[62,[2,20,1],/Route A 15 · comparison 17.5 min/]
]);

checkPublicRoute(distributionsReviewDeck,[["statistics-histograms",histogramsDeck],["statistics-cumulative-frequency",cumulativeDeck],["statistics-grouped-data",groupedDeck],["statistics-pie-charts",chartsDeck],["statistics-frequency-tables",frequencyDeck]],[
  [1,[1,2,1],/Density 4 · area 24 · rise 24/],[8,[3,10,18,1],/Readings 25 and 52 · count 27/],
  [18,[1,5.75,16.5,1],/Readings 15 and 45 · count 30/],[23,[3,3,80,1],/Trial count 20 · target 20 · match/],
  [28,[2,0,12,1],/Readings 0 and 46 · count 46/]
]);

checkPublicRoute(workingRatioDeck,["ratio-simplifying","ratio-sharing","ratio-scale","mensuration-metric","mensuration-flat","mensuration-spheres","rates-flow-fuel"],[
  [1,[6,1,80],/Volume =/],[2,[18,30,1],/Common factor 6 · ratio 3 : 5 · total 48/],
  [6,[1,7.5,14],/Top 14 · bottom 105/],[27,[4,3,7,4],/Walked 98 · perimeter 98 · area 588/],
  [72,[12,5,84,35],/Products 420 and 420 · equal/],[80,[18,32,1],/Gold 24 g · other metals 8 g/],
  [99,[120,2,3,5,1],/One part 12 · shares 24, 36, 60/]
]);

checkPublicRoute(ratioScaleDeck,["ratio-scale","geometry-scale-and-bearings","ratio-simplifying","mensuration-metric","mensuration-flat"],[
  [1,[8,1,70],/Volume =/],[2,[12,900,0],/1 : 75 · divide by 12/],[31,[90,64,200,1],/18 m × 12.8 m/],
  [34,[0,3,20000,1],/130 mm · 2600 m/],[38,[124,84,2,50,1],/6 m × 4 m · 24 m² · perimeter 20 m/],
  [47,[13,74,500,1],/74 mm · 37 m/]
]);

checkPublicRoute(ratesDeck,["rates-speed-units","rates-average-journeys","rates-flow-fuel","rates-compound-measures","rates-pay-exchange","time-elapsed"],[
  [3,[1,72,35,1],/42 km · 72 km\/h · 35 min/],[7,[3,90,75,1],/90 km · 75 km\/h · 72 min/],
  [11,[18,5,16,32],/change 208 L · final 240 L/],[12,[4,16,20,180],/final 0 L/],
  [21,[81,0,12],/22.5 m\/s · 270 m/],[25,[15,30,15,27,45],/42 km in 90 min · average 28 km\/h/]
]);

checkPublicRoute(kinematicDeck,["practical-graphs-distance","practical-graphs-speed","practical-graphs-straight-rates","rates-average-journeys","rates-speed-units","coordinate-grid-gradients"],[
  [4,[1,45,1],/from base 5 km · travelled 15 km/],[18,[4,2,5,1],/14 min · 5 km · match/],
  [22,[1,5,1],/Gradient -1 km\/min · speed 60 km\/h/],[51,[45,1],/Height 90 m · travelled 150 m/],
  [54,[20,0,8,0,1],/distance 80 m/],[60,[16,8,12,4,1],/288 m · 24 s · average 12 m\/s/],
  [61,[0,20,10,0,50],/5 s · 10 m\/s · 25 m/]
]);

checkPublicRoute(proportionDeck,["ratio-best-value","ratio-simplifying","rates-compound-measures","practical-graphs-conversion","practical-graphs-straight-rates","proportion-direct-linear","proportion-inverse-linear"],[
  [7,[3,6,2,6],/Per item 6 and 4 · fixed charge/],[13,[4,580,6,840],/145 and 140 cents · B costs less/],
  [24,[6,15,180,120],/Factor 2.5 · 450 g and 300 g/],[29,[2.5,8,0,1],/8 in · 20 out · rate 2.5/],
  [42,[3,25,10,1],/Product 75 · new duration 7.5/]
]);

checkPublicRoute(variationDeck,["proportion-direct-linear","proportion-inverse-linear","proportion-direct-powers","proportion-inverse-powers","proportion-square-root-proportion","proportion-cube-root-proportion"],[
  [2,[1,12,30,18,1],/k = 2.5 · y = 45/],[5,[6,15,8,24,1],/k = 120 · x = 5/],
  [9,[1,4,12,8],/Direct 24 · inverse 6/],[29,[7,2,84],/Output factor 0.25 · new y 21/],
  [35,[6,1,18,0,1],/zero is outside the domain/],[39,[8,5,10,1],/Numerator 200 · y = 20/]
]);

checkPublicRoute(ratioChangeDeck,["ratio-simplifying","ratio-sharing","percentages-increase-decrease","geometry-similar-lengths"],[
  [2,[72,8,14,1,1],/Original 72 · new 126 · change 75%/],[6,[45,8,11,3,1],/Original 120 · new 165/],
  [7,[84,9,9,3,1],/Equal strips cannot have a positive difference/],[8,[18,12,3,2,1],/12 by 8 · same shape/],
  [9,[250,5,6,6,5],/After one 300 · final 250 · factor 1/]
]);

checkPublicRoute(ratioReviewDeck,[["ratio-simplifying",workingRatioDeck],["ratio-scale",ratioScaleDeck],["rates-average-journeys",ratesDeck],["practical-graphs-distance",kinematicDeck],["practical-graphs-speed",kinematicDeck],["proportion-direct-powers",variationDeck],["ratio-sharing",ratioChangeDeck],["proportion-inverse-powers",variationDeck]],[
  [1,[165,99,1],/ratio 5 : 3/],[3,[5,40,17],/Top 85 · bottom 680/],[8,[1,43,1],/from base 7 km · travelled 13 km/],
  [13,[420,7,6,1,1],/Original 420 · new 360/],[27,[65,95,400,1],/26 m × 38 m/],
  [36,[24,30,75,20,1],/2400 m · 125 s · average 19.2 m\/s/],[40,[7,3,32,8,1],/k = 288 · y = 4.5/],
  [42,[6,24,12,0,50],/6 s · 15 m\/s · 63 m/]
]);

checkPublicRoute(settingUpDeck,["equations-model","equations-linear","equations-quadratic","graphs-functions-quadratic-plots","mensuration-prism-surface"],[
  [1,[4,5,32,1],/x = 3/],[23,[18,7,0],/Perimeter = 86 units/],[49,[10,1,1],/35 distinct diagonals/],
  [51,[4,5,1],/36 and 36 · similar/],[58,[1,5,2,3,1],/the difference is 8/],[62,[6,5,1,90],/surface = 96π/]
]);

checkPublicRoute(usingFormulaeDeck,["equations-formulae","equations-advanced-formulae","intro-algebra-substitution","mensuration-prisms","mensuration-circles"],[
  [1,[30,1,1],/0.09π m² · radius 0.3 m/],[19,[-6,9,-18,1],/x = -6/],
  [29,[9,8,10,0,80],/720/],[42,[5,6,21,0],/x = 9/],[60,[4,9,4,9,1],/Every real x/],
  [64,[4,8,2,4],/All real x except -2/],[82,[20,10,1,90],/Volume = 4000π/]
]);

checkPublicRoute(functionNotationDeck,["functions-notation","functions-domain-range","functions-combining-functions","functions-composition","functions-inverse-linear","functions-inverse-restrictions"],[
  [1,[2,0,7,2,-3,1],/Image · -47/],[57,[2,-5,-1,6],/Range -5 ≤ y ≤ 11/],
  [73,[2,3,1,-1,1,2,1],/2 → 3 → 9/],[107,[2,4,8,1,3,-2,0],/-2 → 0 → outside domain/],
  [128,[1,0,-4,1,2,1],/16 → -4 · one-to-one/]
]);

checkPublicRoute(mappingReviewDeck,[["equations-model",settingUpDeck],["equations-formulae",usingFormulaeDeck],["equations-advanced-formulae",usingFormulaeDeck],["functions-notation",functionNotationDeck],["functions-composition",functionNotationDeck],["functions-domain-range",functionNotationDeck],["functions-inverse-linear",functionNotationDeck],["functions-inverse-restrictions",functionNotationDeck],["equations-quadratic",settingUpDeck],["inequalities-solving-linear",inequalitiesDeck]],[
  [1,[12,5,1],/Area = 204/],[7,[2,-1,-3,1,2,1],/Image · -1/],
  [16,[-1,-2,-2,3],/Range -2 ≤ y ≤ 14/],[19,[1,8,-5,1,2,0],/-5 → 33/],[40,[1,3,1,-1,1,-5,1],/-5 → 24 → 27/]
]);

checkPublicRoute(planeMovesDeck,["tv-reflections","tv-rotations","tv-translations","tv-positive-enlargements","geometry-similar-lengths","geometry-similar-areas-volumes"],[
  [1,[-4,3,0,1,0,1],/A′ \(6, 3\)/],[40,[6,0,0,0,3,0,1],/A′ \(0, -6\)/],
  [57,[2,3,4,3,1,1],/outside room/],[61,[-5,2,7,2,1,1],/B′ \(6, 4\)/],
  [85,[2,1,1,1,2,1,1],/B′ \(11, 1\)/],[104,[16,10,150],/Image 24 by 15 · area 360/]
]);

checkPublicRoute(vectorsDeck,["tv-vector-arithmetic","tv-translations","tv-vector-routes","tv-vector-magnitude","tv-vector-proofs"],[
  [1,[1,-2,6,5,1],/Displacement \(-5, -7\)/],[38,[-2,5,6,-7,3],/Centre \(4, -2\) · radius 3/],
  [42,[-4,3,-2,1],/Multiple \(8, -6\)/],[69,[3,2,1,-5,1,-1,1],/Resultant \(2, 7\)/],
  [96,[1,1,11,6,2,3],/P \(5, 3\)/],[107,[0,0,-3,4,1],/Length² = 25 · length = 5/],[141,[9,0,3,9,2],/Centroid ≈ \(4, 3\)/]
]);

checkPublicRoute(furtherMovesDeck,["tv-extended-constructions","tv-combined-transformations","tv-reflections","tv-rotations"],[
  [5,[4,3,2,0,1],/A′ \(0, 5\)/],[15,[-2,3,0,1,0,1],/A″ \(-8, 3\)/],
  [20,[-4,2,0,0,1.5,1,0,1],/Factor -1.5 · A′ \(6, -3\)/],[26,[-2,5,3,1,0,1],/A″ \(-2, -4\)/]
]);

checkPublicRoute(vectorsReviewDeck,[["tv-reflections",planeMovesDeck],["tv-rotations",planeMovesDeck],["tv-translations",vectorsDeck],["tv-positive-enlargements",planeMovesDeck],["tv-vector-arithmetic",vectorsDeck],["tv-vector-magnitude",vectorsDeck],["tv-vector-proofs",vectorsDeck],["tv-extended-constructions",furtherMovesDeck],["geometry-similar-areas-volumes",planeMovesDeck]],[
  [1,[-6,8,0,-1,0,1],/A′ \(4, 8\)/],[7,[-7,4,3,-1,1],/Displacement \(-10, 5\)/],
  [18,[-4,1,6,6,3,2],/P \(2, 4\)/],[36,[4,6,250],/area 150/],
  [46,[3,7,-1,3,1],/A′ \(-4, 0\)/],[53,[4,-3,2,0,0,1],/A″ \(3, 4\)/]
]);

checkPublicRoute(treeOutcomesDeck,["prob-trees-with-replacement","prob-sample-spaces","prob-two-set-venn","prob-relative-frequency","prob-single-events","sets-three-regions"],[
  [1,[1,1,3,6,1],/8 paths · P\(BRB\) = 1\/8/],[7,[9,4,5,6,3],/probability 7\/12/],
  [9,[40,18,16,14,7,6,5,2],/outside 8/],[14,[3,3,5,1],/9 outcomes · selected B2/],
  [18,[3,5,2,2,1],/4 paths · P\(RB\) = 15\/64/]
]);

checkPublicRoute(treeProbabilityDeck,["prob-trees-with-replacement","prob-single-events"],[
  [2,[1,1,12],/Selected 2 of 4 · probability 1\/2/],[14,[3,1,2,3,6],/Selected 11 of 20 · probability 11\/20/],[25,[3,7,4,1,6],/Selected 31 of 50 · probability 31\/50/]
]);

checkPublicRoute(vennProbabilityDeck,["prob-two-set-venn","sets-two-counts","prob-extended-venn","prob-conditional-groups"],[
  [1,[9,6,5,4,7,0],/Everyone · 20 of 24 · probability 5\/6/],[13,[60,34,27,10,5,0],/41 of 60 · probability 41\/60/],[33,[12,8,18,12,3,2],/In B · 8 of 26 · probability 4\/13/]
]);

checkPublicRoute(conditionalProbabilityDeck,["prob-conditional-groups","prob-trees-without-replacement","prob-conditional-trees"],[
  [15,[12,20,12,10,1,1],/Allowed 16\/27 · joint 2\/9 · answer 3\/8/],[36,[3,2,8,6],/Allowed 7\/10 · joint 1\/10 · answer 1\/7/],[37,[1,1,1,8],/Impossible condition/],[53,[1,3,2,1,1,5,1,3],/Allowed 7\/24 · joint 1\/6 · answer 4\/7/]
]);

checkPublicRoute(treesReviewDeck,[["prob-trees-with-replacement",treeProbabilityDeck],["prob-two-set-venn",vennProbabilityDeck],["prob-relative-frequency",theoryDeck],["prob-sample-spaces",spacesDeck],["prob-trees-without-replacement",conditionalProbabilityDeck],["prob-conditional-trees",conditionalProbabilityDeck],["sets-notation",setsDeck]],[
  [6,[2,1,1,3,9],/5 of 12 · probability 5\/12/],[25,[5,4,3],/RBR · 80 of 504 · probability 10\/63/],[38,[12,20,18,1,2],/Given B · 12 of 32 · probability 3\/8/]
]);

checkPublicRoute(finalStructuredDeck,[["bounds-sums-products",boundsDeck],["graphs-functions-graphical-equations",intersectionsDeck],["proportion-direct-linear",variationDeck],["geometry-circle-angle-theorems",circleAnglesDeck],["inequalities-graph-regions",regionsDeck],["prob-trees-without-replacement",conditionalProbabilityDeck],["ratio-simplifying",workingRatioDeck],["rates-speed-units",ratesDeck],["tv-reflections",planeMovesDeck],["graphs-functions-quadratic-plots",parabolaDeck],["practical-graphs-distance",kinematicDeck],["money-totals-and-change",moneyDeck],["geometry-circle-chords-tangents",circleSymmetryDeck],["equations-quadratic",formulaDeck],["tv-extended-constructions",furtherMovesDeck]],[
  [1,[6,8,2,2],/Limit only · area 27.625 cm² · hypotenuse² 114.5/],[9,[9,2,1],/Force 18 N · energy 0.81 J/],[24,[5,4,6],/P\(BB\) = 1\/6 · matches target 1\/6/],[42,[12,20,10,30,45,1],/At 45 min · 6 km from home · 18 km travelled/]
]);

checkPublicRoute(programmingDeck,["inequalities-graph-regions"],[
  [1,[9,4,2],/Outside · used 8 of 8 and 10 of 9/],
  [4,[9,4,3,20,1],/Maximum 61\/3 · at \(10\/3, 7\/3\)/],
  [11,[9,4,3,4,1],/Integer maximum 19 at \(4, 1\)/]
]);

checkPublicRoute(regionsDeck,["inequalities-graph-one-boundary","inequalities-graph-regions"],[
  [1,[1,2,3,1,0],/x ≥ 2 · \(2, 3\) allowed/],[9,[5,3,2,1,0],/x \+ y ≤ 4 · \(3, 2\) excluded/],
  [23,[6,1,2,0,0],/2x \+ y > 4 · \(1, 2\) excluded/],
  [28,[1,3,2,3],/\(3, 2\) excluded · 3 conditions/],[32,[2,1,0,1,1],/6 lattice points · 3 at x = 1/]
]);

checkPublicRoute(inequalitiesDeck,["inequalities-one-sided-number-line","inequalities-bounded-number-line","inequalities-solving-linear","inequalities-chained-inequalities"],[
  [1,[-3,1,0,-6],/x > -3 · -3 outside/],[8,[-8,2,1,0,1],/integers -4, -3, -2, -1, 0/],
  [26,[3,7,-2,0],/-6 > -14/],[31,[6,4,1],/x ≤ 2 · 2 belongs/],
  [52,[3,-6,1],/-3 ≤ x < 3 · -3 belongs/]
]);

checkPublicRoute(simultaneousDeck,["equations-linear-simultaneous","equations-model","coordinate-drawing-lines","equations-fractional"],[
  [1,[12,7,1],/7 twos · 5 fives · 39 points/],[9,[5,5,2,3,1],/Both rows balance/],
  [16,[5,3,1,1,1],/x = 5\/3 · y = 2\/3/],[38,[11,2,1],/4x = 8 · trial works/],
  [54,[37,3,2,1,1],/13y=26 · x eliminated/],[86,[4,12,1],/3 · -4 · -6 · whole entries/]
]);

checkPublicRoute(measurementReviewDeck,[
  ["mensuration-metric",unitsDeck],["mensuration-prisms",unitsDeck],["time-elapsed",timeDeck],
  ["bounds-error-intervals",boundsDeck],["bounds-quotients-decisions",boundsDeck],
  ["practical-graphs-conversion",conversionsDeck],["money-exchange-rates",moneyDeck]
],[
  [1,[4,204,-2,0],/2040 mm/],[4,[4350,275,1],/15 full · 225 ml left/],
  [5,[6,4,6,5,50],/144 cubes · 18000 mm³ = 18 cm³/],[8,[23,19,108,0],/01:07/],
  [11,[164,5,5,1],/16.45 outside/],[12,[29,5,1],/last 1474/],
  [15,[1,13,1,1],/32.5 miles ↔ 52 km/],[18,[6,0],/6 cm ↔ 12 L/],
  [19,[12675,1300,1],/97.50 A/],[20,[120,143,145,350],/gap 1.10 B/],
  [22,[38,7,4,1],/5 < A ÷ B < 77\/13/]
]);

checkPublicRoute(moneyDeck,["money-totals-and-change","money-exchange-rates"],[
  [1,[9,147,250,20],/Bill \$15.73 · change \$4.27/],
  [5,[26,12,480,1],/3 packs · 10 spare/],
  [9,[15840,1280,1],/158.40 B → 123.75 A/],
  [14,[80,122,127,400],/97.60 B · Equal/],
  [19,[1275,1235,1460,1],/Final only 22.99 C · two payments 23.00 C/]
]);

checkPublicRoute(conversionsDeck,["practical-graphs-conversion","practical-graphs-straight-rates","rates-pay-exchange"],[
  [1,[1,7,1,1],/17.5 miles ↔ 28 km/],
  [13,[22,1,1],/S pays 27.5 B · T pays 33 B/],
  [19,[-2,1,1],/−?10 °C ↔ 14 °F/],
  [25,[2,3,14,21,1],/All data fit · On the conversion line/],
  [29,[11,1],/Outside the calibrated range/]
]);

checkPublicRoute(boundsDeck,["bounds-single-measurements","bounds-error-intervals","bounds-sums-products","bounds-quotients-decisions"],[
  [1,[620,1,5,1],/0.006195 ≤ x < 0.006205 .*outside/],[25,[17,2,1],/First 83 · last 87/],
  [37,[12,4,4,1],/23\/9 < A ÷ B < 25\/7/],[49,[18,6,2],/perimeter 50 cm · area 120.25/],
  [55,[23,23,1],/May fit/],[66,[840,5,1],/One result · 8.4/]
]);

checkPublicRoute(timeDeck,["time-clocks","time-units","time-elapsed","time-timetables","rates-speed-units","rates-average-journeys","rates-pay-exchange"],[
  [1,[725,1],/12:05 · 12:05 pm/],[9,[1,18,220,1],/21:38 \(previous day\)/],
  [13,[150,125,25],/journey 60 km\/h · moving 72 km\/h/],[17,[14,10,337,20,13],/pay \$68.68/],
  [21,[3,3,8,1],/Ready 08:21 · miss by 1 min · first T4/],[33,[18,50,5.5,2],/Destination 15:20/]
]);

checkPublicRoute(unitsDeck,["mensuration-metric","mensuration-units","mensuration-prisms","standard-form-small-numbers","standard-form-large-numbers"],[
  [1,[10,36,0,1],/36 mm³ = 0.000000036 m³/],[12,[5,4,6,5,75],/120 cubes · 15000 mm³ = 15 cm³/],
  [18,[6,1275,1],/1.275 kg · cost \$7.65/],[20,[3650,300,1],/12 full · 50 ml left · 250 ml to next/],
  [35,[5,1,1],/25000 cm³ > 24950 cm³ · gap 50/],[52,[4.2,-5],/= 0.000042/]
]);

checkPublicRoute(unitsExamDeck,[
  ["sets-two-counts",setsDeck],"prob-conditional-groups",["sequences-patterns",sequencesDeck],
  ["number-factors",factorsDeck],["indices-integer-laws",indicesDeck]
],[
  [1,[24,15,10,6],/outside 5/],[5,[6,9,4,5,4,1],/6 of 10 · probability 3\/5/],
  [9,[1,1,6],/Term 6 = 19/],[13,[18,2,18],/Selected 6 of 18/],
  [16,[-2,3,4],/Coefficient 16 · x index 12/],[18,[-3,-7,1],/Index 4/]
]);

checkPublicRoute(structuredReviewDeck,[
  ["equations-quadratic",quadraticsDeck],["prob-trees-with-replacement",eventsDeck],
  ["indices-ii-common-base-equations",indicesDeck],["mensuration-prisms",solidsDeck],
  ["number-factors",factorsDeck],["sets-two-regions",setsDeck],["statistics-pie-charts",chartsDeck]
],[
  [1,[12,5,1],/= 119/],[6,[3,2,0,3],/12 of 20 · probability 3\/5/],[11,[3,2,2,1,6,4],/x = 4/],
  [14,[12,8,5,1,20],/surface ≈ 296/],[19,[6,8,15,78],/surface ≈ 408/],
  [23,[4,6,2,1],/First at 8 s · then every 12 s/],[28,[-3,3,0,17,280],/product 4760/],
  [32,[48,27,22,9],/at least one 40 · outside 8/],[37,[20,25,15],/120, 150, 90/]
]);

checkPublicRoute(averagesReviewDeck,[
  ["statistics-averages-and-range",averagesDeck],["statistics-frequency-tables",frequencyDeck],
  ["statistics-grouped-data",groupedDeck],["statistics-quartiles-and-spread",quartilesDeck],
  ["statistics-stem-and-leaf",frequencyDeck],"statistics-histograms"
],[
  [1,[40,1],/Mean 12 · median 5/],[5,[2,4,7,5,2,1],/total 41/],[10,[0,1,1],/median 4.35/],
  [13,[3,9,6,2,1],/estimated mean 37\/2/],[16,[1,1,1],/IQR 6 · range 24/],
  [18,[1,4,3,1,1],/3 of 3 correct · total area 65/],[24,[3,3.5,1.5,2,1],/3 of 3 correct · total area 63/]
]);

checkPublicRoute(boxplotsDeck,["statistics-quartiles-and-spread","statistics-averages-and-range"],[
  [1,[2,15,1],/Ruler 57.5 .*IQR 6 · range 13/],[6,[3,3,1],/IQR 7 · range 7/],
  [11,[1,1],/mean 11.3/],[14,[3,1,1],/IQR 5 · range 22 · B .*IQR 3 · range 8/],
  [28,[7,1,1],/Within limit 5 of 10/]
]);

checkPublicRoute(quartilesDeck,["statistics-quartiles-and-spread","statistics-averages-and-range"],[
  [1,[2,1,3],/Q1 15 · median 18.5 · Q3 23/],[7,[62,1],/rank 13 · value 34/],
  [12,[3,35,1,9],/IQR 5 · range 32/],[16,[1,1,1],/IQR 12/],
  [22,[7,1],/Count 11 of 12/],[26,[3,1,1],/IQR 3 · range 16 · B .*IQR 5 · range 8/]
]);

checkPublicRoute(groupedDeck,["statistics-grouped-data","statistics-averages-and-range"],[
  [1,[20,1],/10 < x ≤ 20/],[5,[1,3,4,2,1],/estimated mean 22/],
  [10,[4,12,28],/Actual mean 12 · midpoint estimate 40\/3/],
  [13,[9.9,30],/Actual range 20.1/],[15,[2,4,3,1,1],/estimated mean 17\/2/]
]);

checkPublicRoute(frequencyDeck,["statistics-frequency-tables","statistics-averages-and-range","statistics-stem-and-leaf"],[
  [1,[0,6,3,8,0,1],/median 2 · range 2/],[7,[3,5,0,4,4,1],/median 10 · range 20/],
  [17,[3,4,2,2,4,2],/target met/],[21,[16,1],/Count 16 · total 34 · mean 17\/8/],
  [28,[3,1],/Count 25 · total 53/],[34,[14,1,1],/modes 1.4 and 2.1/],[41,[0,1,1],/median 4.35/]
]);

checkPublicRoute(rangesDeck,["statistics-averages-and-range","statistics-data-and-tables"],[
  [1,[-8,6,5,7,14,1],/14 − \(-8\) = 22/],[5,[3,2],/mean 7, median 7, range 6 · B · mean 8, median 6, range 16/],
  [12,[20,1],/mean 8, median 5, range 16/],[15,[6],/A 2\/5 · B 3\/7/]
]);

checkPublicRoute(averagesDeck,["statistics-averages-and-range","statistics-stem-and-leaf"],[
  [1,[2,6,9,10,12,1],/Total 39 · mean 7.8/],[7,[8,3,1,2,3,11,1],/median 3 · mode 3/],
  [14,[4,11,11],/Cycle and Run/],[17,[14,1],/Median 1.8 · modes 1.4 and 2.1/],
  [20,[80,1],/Mean 20 · median 5/],[36,[2,-9],/Mean -1 · median -3/],
  [43,[4,12,9],/missing value 21/],[47,[4,3,8,9],/combined mean 7/]
]);

checkPublicRoute(shapesReviewDeck,[
  ["trigonometry-pythagoras",pythagorasDeck],["geometry-similar-lengths",similarDeck],
  ["geometry-similar-areas-volumes",similarityDeck],["geometry-plane-figures",anglesDeck]
],[
  [1,[20,21,0],/direct 29/],[2,[16,30,34],/Right-angled/],[3,[37,12],/Missing leg · 35/],
  [4,[7,24,7],/right slope 25/],[5,[0,0,100,1],/on the screen/],[6,[6,9,9,6],/· congruent/],
  [7,[4,6,1],/Areas 30 and 30/],[8,[6,3,30],/2\/3 = 20/],[9,[6,4,30],/CD = 20/],
  [10,[4,5,25],/tree height 20/],[11,[4,9,12],/in B = 27/],[12,[4,9,1],/area × 81\/16/],
  [13,[1,2,122,1],/volume × 16/],[14,[2,3,3,115],/surface area × 9\/4/],
  [15,[1,3,130,0],/frustum fraction 63\/64/],[16,[6,8,24,305,2],/space diagonal 26/],
  [19,[5,144,9],/right length 15/]
]);

checkPublicRoute(congruenceDeck,["geometry-plane-figures","geometry-geometrical-constructions"],[
  [1,[180,0,100,1],/Congruent/],[9,[3,9,9,3],/perimeters 24 and 24 · congruent/],
  [17,[2,8,1],/congruent by a half turn/],[25,[5,0],/AAA · angles alone/],
  [35,[10,1],/1 possible triangle · PR ≈ 16/],[40,[7,4,6,1],/35 and 20/]
]);

checkPublicRoute(similarityDeck,[["geometry-similar-lengths",similarDeck],"geometry-similar-areas-volumes"],[
  [1,[55,55,115,135],/length factor 23\/20/],[9,[5,8,15],/in B = 24/],[19,[5,4,1],/area × 16\/25/],
  [28,[2,4],/border fraction 8\/9/],[38,[2,3,110,1],/volume × 27\/4 · not similar/],[46,[6,1,185],/180 cubes left/],
  [56,[4,5,2,357],/volume × 125\/64/],[64,[4,2,321,0],/frustum fraction 19\/27/]
]);

checkPublicRoute(similarDeck,["geometry-similar-lengths","geometry-parallel-line-angles"],[
  [1,[195,1,120,0],/scale factor 6\/5/],[8,[9,15,12],/new height 20/],[15,[4,6,22.5],/2\/5 = 9/],
  [20,[7,2,21],/CD = 6/],[25,[3,7,14],/tree height 6/],[29,[165,3,15],/Wall height 33\/4 m/]
]);

checkPublicRoute(pythagorasDeck,["trigonometry-pythagoras",["coordinate-midpoint-length",linesDeck]],[
  [1,[6,8,154],/BC = 10/],[6,[7,9,1],/49 \+ 81 = 130/],[11,[12,16,1],/direct 20/],
  [19,[6,8],/Impossible/],[27,[13,5,12],/Right-angled · 169 = 169/],[34,[9,12,16],/right slope 20/],
  [36,[5,96,7],/right length √145/],[45,[-3,-4,3,4],/length 10/]
]);

checkPublicRoute(graphsReviewDeck,[
  ["coordinate-coordinates",linesDeck],
  ["coordinate-drawing-lines",linesDeck],
  ["coordinate-grid-gradients",linesDeck],
  ["coordinate-coordinate-gradients",linesDeck],
  ["coordinate-midpoint-length",linesDeck],
  ["coordinate-equations",linesDeck],
  ["coordinate-parallel",linesDeck],
  ["coordinate-perpendicular",linesDeck],
  ["coordinate-general-form-lines",linesDeck],
  ["coordinate-perpendicular-bisectors",linesDeck],
  ["manipulation-double-brackets",quadraticsDeck],
  ["manipulation-extended-products",quadraticsDeck],
  ["manipulation-common-factors",quadraticsDeck],
  ["manipulation-grouping-identities",quadraticsDeck],
  ["manipulation-quadratic-cubic-factors",quadraticsDeck],
  ["equations-quadratic",quadraticsDeck]
],[
  [4,[1,4,-2,1],/Meet at \(-1, 3\)/],[11,[1,3,4,6],/y = x\+2/],[14,[-3,3,1,3],/x = -1/],
  [20,[1,2,1,-2,3],/x²−4y²/],[24,[-3,2,3,10,10],/product 1092 · polynomial 1092/],
  [25,[8,12,1,2],/Fully factorised/],[30,[2,-2,2],/x = -2 or 2/]
]);

checkPublicRoute(quadraticsDeck,["manipulation-double-brackets","manipulation-extended-products","manipulation-common-factors","manipulation-grouping-identities","manipulation-quadratic-cubic-factors","equations-quadratic"],[
  [1,[2,-3,1,4,2],/2x²\+5x−12/],[11,[4,2,8,3],/counterexample/],[32,[2,2,1,1,1,2],/2x\+3/],
  [39,[1,-3,1,3,2],/x²−9y²/],[50,[1,2,3,2],/6x²\+11x\+6/],[57,[1,2,3,4,2],/5x²\+10x\+8/],
  [61,[-2,1,3,10,80],/product 1144 · polynomial 1144/],[67,[1,-3,10],/area 49/],
  [101,[-3,4,1,-12],/Match ·/],[139,[13,4,1],/9 × 17 = 153/],[155,[2,1,6],/Fully factorised/],
  [163,[3,-2,2],/x = -3 or 2 · probe height 0/]
]);

checkPublicRoute(linesDeck,["coordinate-coordinates","coordinate-drawing-lines","coordinate-grid-gradients","coordinate-coordinate-gradients","coordinate-midpoint-length","coordinate-equations","coordinate-parallel","coordinate-perpendicular","coordinate-general-form-lines","coordinate-perpendicular-bisectors"],[
  [1,[-3,5],/quadrant II/],[6,[2,1,-2],/probe \(-2, -3\)/],[15,[1,3,-1,-2],/Meet at \(-5\/2, 1\/2\)/],
  [45,[1,5,2],/x = 5/],[61,[6,-4,3],/Gradient -2\/3/],[82,[3,2,3,5],/x = 3/],
  [105,[2,3,12],/x-intercept 6/],[148,[2,1,2,5],/y = \(1\/2\)x\+4/],
  [163,[1,0,3,2],/x = 3/],[205,[1,2,4,6],/length 5/],[227,[-3,-1,2,4],/y = -x\+1/]
]);

checkPublicRoute(patternsReviewDeck,[
  ["sequences-patterns",sequencesDeck],
  ["sequences-linear-nth",sequencesDeck],
  ["sequences-simple-powers",sequencesDeck],
  ["sequences-higher-differences",sequencesDeck],
  ["sequences-exponential",sequencesDeck],
  ["sequences-combined-sequences",sequencesDeck],
  ["fdp-recurring",rationalityDeck],
  ["fdp-terminating-decimals",rationalityDeck],
  ["surds-exact-roots",rationalityDeck],
  ["sets-notation",setsDeck],
  ["sets-two-regions",setsDeck],
  ["sets-two-counts",setsDeck],
  ["sets-three-regions",setsDeck]
],[
  [7,[5,1,7],/Square border · Term 7 = 32/],[14,[3,0,-4,2,4],/Term 4 = 44/],
  [23,[1,1,1,5],/Irrational/],[29,[21,14,7],/\(A ∪ B\)′ = \{6\}/],
  [38,[80,34,29,24,12,10,9,4],/outside 20/],[48,[0,-1,27,2],/99x = 27 · x = 3\/11/]
]);

checkPublicRoute(setsDeck,["sets-notation","sets-two-regions","sets-two-counts","sets-three-regions"],[
  [1,[21,14,2],/A ∩ B = \{3\}/],[4,[-4,2,0,1],/integers = 6/],
  [9,[32,2,18],/Selected 6 of 32/],[17,[18,4,5],/counterexample 2/],
  [41,[5,1],/Correct.*Outside both/],[48,[7,136],/Correct.*Both A and B/],
  [49,[30,21,17,8],/Possible.*outside 0/],[54,[80,34,29,24,12,10,9,4],/Possible.*outside 20/],
  [126,[-2,4,-3,10],/belongs.*required y = 10/]
]);
test("9.3 two and three circles accept only the complete region set",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(setsDeck.path+"#show/full/41");
  for(const label of ["A only","Both","B only"])await button(lab,label).click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Correct.");
  await page.goto(setsDeck.path+"#show/full/106");
  await button(lab,"A and B only").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Recheck the region labelled All three");
  await button(lab,"All three").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Correct.");
});

checkPublicRoute(rationalityDeck,["fdp-recurring","fdp-terminating-decimals","surds-exact-roots"],[
  [1,[2,3,8,2],/990x = 2285 · x = 457\/198/],[8,[3,7,6],/digit 1 · period 6/],
  [31,[21,56],/3\/8 · terminating · 3 decimal places/],[40,[3,1,1,5],/Irrational · unbounded/],
  [49,[50,18,2],/Rational · 5\/3 · between 1.66 and 1.67/],[65,[36,50,60],/On an endpoint/]
]);
test("9.2 recurring tails, repeated remainders and increasing gaps",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(rationalityDeck.path+"#show/full/12");
  await button(lab,"Cycle block width").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("4/999");
  await page.goto(rationalityDeck.path+"#show/full/25");
  await button(lab,"Next digit").click();
  await expect(button(lab,"Next digit")).toBeDisabled();
  await expect(lab.getByRole("table").locator("tbody tr")).toHaveCount(2);
  await page.goto(rationalityDeck.path+"#show/full/43");
  await button(lab,"Fixed gaps").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Rational · a fixed block");
});

test("9.1 let pupils try the pattern first and offer input help in n",async({page})=>{
  await page.goto(sequencesDeck.path+"#show/full/63");
  const rule=page.locator("[data-lab] details").filter({hasText:"Model rule"});
  await expect(rule.locator("p")).toBeHidden();
  await rule.locator("summary").click();
  await expect(rule.locator("p")).toHaveText("2n² + 3n + 2");
  await expect(page.locator("article").getByRole("textbox")).toHaveAttribute("placeholder","e.g. 3(n+1)");
  await page.getByText("Input help",{exact:true}).click();
  await expect(page.locator("article")).toContainText("Write the rule in n.");
});

checkPublicRoute(sequencesDeck,["sequences-patterns","sequences-linear-nth","sequences-simple-powers","sequences-higher-differences","sequences-exponential","sequences-combined-sequences"],[
  [1,[81,11,0,6],/Term 6 = 1\/3/],[18,[1,4,6],/Term 6 = 23/],
  [26,[4,5,100],/Term 100 = 405/],[35,[8,3,122],/No position for 122/],
  [63,[2,-2,6,3,4],/Term 4 = 126/],[55,[2,0,2,2,11],/Term 11 = 11\/12/],
  [75,[2,1,7],/Table seats · Term 7 = 16/],[92,[2,1,0,5],/Term 5 = 25.*Next term = 36/],
  [70,[3,1,3,0,5],/Term 5 = 47/]
]);
test("9.1 grow a pattern and verify table differences",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(sequencesDeck.path+"#show/full/75");
  await button(lab,"Table seats").click();
  await expect(lab.locator("circle")).toHaveCount(10);
  await button(lab,"Next term").click();
  await expect(lab.locator("circle")).toHaveCount(12);
  await button(lab,"Square border").click();
  await expect(lab.locator("circle")).toHaveCount(24);
  await page.goto(sequencesDeck.path+"#show/full/65");
  await expect(lab.getByRole("table").locator("tbody tr").first().locator("td")).toHaveText(["3","10","12","6"]);
});

checkPublicRoute(probabilityReviewDeck,[
  ["prob-single-events",chanceDeck],["prob-relative-frequency",chanceDeck],["prob-sample-spaces",spacesDeck],
  ["prob-two-set-venn",eventsDeck],["prob-trees-with-replacement",eventsDeck]
],[
  [3,[14,2,2,0],/Selected 6 out of 14/],[8,[1,2,4,5],/pooled 5 out of 12/],
  [16,[72,250,1],/Expected not A = 70/],[19,[4,4,1,5],/4 of 16 ordered pairs/],
  [26,[3,4,5,8,3],/Exactly one · probability 2\/5/],[42,[1,3,3,3],/probability 37\/64/]
]);

checkPublicRoute(eventsDeck,["prob-two-set-venn","prob-trees-with-replacement"],[
  [1,[5,2,4,1,3],/Exactly one · probability 3\/4/],
  [13,[2,3,4,1,5],/Different · probability 14\/25/],
  [25,[3,3,3,3],/Both 1\/4 · product 1\/4 · independent/],
  [31,[1,2,3,4],/Exactly one in 3 spins · probability 4\/9/]
]);
test("8.5 switch between disjoint paths, inclusive or and exactly one",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(eventsDeck.path+"#show/full/7");
  await button(lab,"Exactly one").click();
  await expect(lab).toContainText("21 out of 40");
  await button(lab,"A or B").click();
  await expect(lab).toContainText("28 out of 40");
  await page.goto(eventsDeck.path+"#show/full/19");
  await button(lab,"Same").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("probability 5/12");
});

checkPublicRoute(spacesDeck,["prob-sample-spaces","prob-relative-frequency"],[
  [1,[4,5,1,5],/4 of 20 ordered pairs.*1\/5/],[19,[6,6,4,5],/10 of 36.*5\/18/],
  [25,[2,2,1,4],/12 of 36.*1\/3/],[30,[7,360,1],/1\/6.*expected 60 · observed 49/]
]);
test("8.4 score selection, repeated labels and an inclusive row or column",async({page})=>{
  const lab=page.locator("[data-lab]"),base=spacesDeck.path+"#show/full/";
  await page.goto(base+7);
  const grid=lab.getByRole("table");
  await expect(grid.getByRole("button",{pressed:true})).toHaveCount(6);
  await grid.getByRole("button",{name:"Row 1, column 1. 1 and 1, score 2"}).press("Enter");
  await expect(grid.getByRole("button",{pressed:true})).toHaveCount(1);
  await page.goto(base+19);
  await expect(grid.locator('td[data-hit="true"]')).toHaveCount(11);
  await button(lab,"Exactly one k").click();
  await expect(grid.locator('td[data-hit="true"]')).toHaveCount(10);
  await page.goto(base+29);
  await button(lab,"Next row die").click();
  await button(lab,"Next column die").click();
  await expect(grid.getByRole("button",{pressed:true})).toHaveCount(12);
});

checkPublicRoute(complementDeck,["prob-single-events","prob-relative-frequency"],[
  [1,[7,9],/P\(A\) = 7\/16.*9\/16/],[6,[18,42,15,3],/60\/75 = 4\/5/],
  [12,[76,150,1],/Expected not A = 36.*114/]
]);
test("8.3 change the excluded category without changing the total",async({page})=>{
  await page.goto(complementDeck.path+"#show/full/6");
  const lab=page.locator("[data-lab]");
  await expect(lab.getByRole("table",{name:"Which results count for “not C”?"})).toBeVisible();
  await expect(lab.getByRole("row")).toHaveCount(4);
  await button(lab,"Exclude B").press("Enter");
  await expect(lab.getByRole("table")).toHaveAccessibleName("Which results count for “not B”?");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("33/75 = 11/25");
});

checkPublicRoute(theoryDeck,["prob-single-events","prob-relative-frequency"],[
  [2,[20,4,20,0],/6 out of 20.*3\/10/],[5,[3,4,5],/Circle 1\/4 · triangle 1\/3 · square 5\/12/],
  [9,[5,4,12],/P\(C\) = 1\/4 · expected A 5 · observed A 2/]
]);
test("8.2 spin a dozen, undo the experiment and select the complementary cards",async({page})=>{
  const base=theoryDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(base+10);
  await button(lab,"Spin 12").press("Enter");
  await expect(lab).toContainText("Last B · A 2 · B 4 · C 6");
  await button(lab,"Clear spins").click();
  await expect(lab).toContainText("Predict the next letter");
  await page.goto(base+13);
  await button(lab,"Other cards").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("20 out of 24 · probability 5/6");
});

checkPublicRoute(chanceDeck,["prob-single-events","prob-relative-frequency"],[
  [1,[50,50],/Circle 1\/2 · diamond 1\/2 · equally likely/],
  [5,[3,7],/3 hits in 10 trials.*3\/10/],[9,[14,11,48,27],/62 out of 100 = 31\/50/],
  [13,[40,100,1],/Expected 40 · observed 42 · observed share 21\/50/]
]);
test("8.1 record the first miss and replay the second experiment",async({page})=>{
  const go=chanceDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(go+7);
  await button(lab,"Check model").click();
  await expect(lab).toContainText("No estimate is possible before the first trial");
  await button(lab,"Miss +1").press("Enter");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("relative frequency = 0.");
  await page.goto(go+14);
  await expect(lab.getByRole("img")).toHaveAccessibleName(/Run 1.*10 hits from 40/);
  await button(lab,"New run").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/Run 2.*8 hits from 40/);
  await button(lab,"Reset").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/Run 1.*10 hits from 40/);
});

checkPublicRoute(mensurationReviewDeck,[
  ["mensuration-flat",perimeterDeck],["mensuration-circles",perimeterDeck],["geometry-nets-of-solids",netsDeck],
  ["mensuration-prisms",solidsDeck],["mensuration-solids",solidsDeck],["mensuration-sectors",perimeterDeck],["mensuration-notch",perimeterDeck]
],[
  [3,[27,15,16,0],/336 square units.*78 units/],[6,[3,4],/40π.*20π/],
  [13,[1,90,190,3],/C is opposite A/],[17,[0.6,1.4,0.8,6,12],/0.8 square units.*4.8 cubic units/],
  [25,[5,13,0],/46 \+ 5π.*180 \+ 25π\/2/],[33,[4,7,2,65],/592π\/3.*120π/]
]);

checkPublicRoute(solidsDeck,["mensuration-prisms","mensuration-prism-surface","mensuration-cones","mensuration-spheres","mensuration-solids","mensuration-frustum"],[
  [1,[18,10,5,1,160],/900 cubic units.*460 square units.*Five faces/],
  [9,[3,4,12,21],/72 cubic units.*156 square units/],[14,[2.5,4.5,1.2,10,20],/4.2 square units.*42 cubic units/],
  [17,[4,11,1,23],/176π cubic units.*104π square units/],[26,[10,12,41],/400 cubic units.*360 square units.*13/],
  [28,[6,8,35],/Slant ≈ 10.*96π/],[32,[3,1,88],/18π cubic units.*27π square units/],
  [37,[3,14,2,11],/162π cubic units.*120π square units/],[43,[3,3,4,30],/263.894 cubic units.*282.743 square units.*height ≈ 4/]
]);
test("7.3 unwrap a cylinder and retain the earlier cones lesson",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(solidsDeck.path+"#show/full/17");
  await lab.getByText("Explore the net").click();
  const net=lab.locator("details svg");
  await expect(net.locator("rect")).toHaveCount(1);
  await expect(net.locator("circle")).toHaveCount(0);
  await button(lab,"Open tin").click();
  await expect(net.locator("circle")).toHaveCount(1);
  await button(lab,"Closed tin").press("Enter");
  await expect(net.locator("circle")).toHaveCount(2);
  await page.goto("/courses/maths4u-0580/topics/igcse-0580-mensuration-cones#cone-lesson");
  await expect(page.locator("#cone-lesson")).toBeVisible();
  await expect(page.getByRole("link",{name:solidsDeck.name+" · Start 60 min lesson →"})).toBeAttached();
});

checkPublicRoute(netsDeck,["geometry-solids-circle-terms","geometry-geometrical-constructions","geometry-nets-of-solids"],[
  [1,[8,0,140],/10 faces · 24 edges · 16 vertices/],
  [2,[4,1,10],/5 faces · 8 edges · 5 vertices/],
  [7,[2,90,215,6],/F is opposite E.*D bottom.*C bottom right and D bottom left/]
]);
test("7.2 change a flap, follow a vertex and expose an overlap",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(netsDeck.path+"#show/full/7");
  await expect(lab.locator("svg text")).toHaveCount(6);
  await button(lab,"F below D").click();
  await button(lab,"F").press("Enter");
  await button(lab,"Half fold").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/Fold 45°.*corner of F/);
  await button(lab,"Close cube").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("C bottom right and D bottom left");
  await button(lab,"F above D").click();
  await expect(lab.locator("svg text").filter({hasText:"E/F"})).toHaveCount(1);
  await button(lab,"Check model").click();
  await expect(lab).toContainText("E and F overlap");
});

checkPublicRoute(perimeterDeck,["mensuration-metric","mensuration-units","mensuration-flat","mensuration-edges","mensuration-notch","mensuration-circles","mensuration-sectors"],[
  [1,[8,220],/80 mm.*6400 mm².*512000 mm³.*512 mL/],[30,[20,12,6,0],/Area = 96.*48 units/],
  [43,[10,4,4,5,1],/Area = 106.*56 units/],[71,[11,23],/perimeter 46.*area 132/],
  [79,[4,2.5],/105π\/4.*21π units/],[118,[12,285],/19π.*24 \+ 19π.*114π/],
  [133,[5,8,1],/36 \+ 5π.*130 − 25π\/2/]
]);
test("7.1 turn the solid and distinguish a seam from an exposed cut",async({page})=>{
  const show=perimeterDeck.path+"#show/full/";
  await page.goto(show+1);
  const lab=page.locator("[data-lab]");
  const solid=lab.getByRole("img");
  await expect(solid).toHaveAccessibleName(/gridded lid.*36°/);
  const faces=await solid.locator("polygon").allTextContents();
  expect(faces).toHaveLength(3);
  await button(lab,"Turn left").press("Enter");
  await expect(solid).toHaveAccessibleName(/at 6°/);
  await page.goto(show+43);
  await button(lab,"Middle cut").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("perimeter = 56 units");
  await page.goto(show+133);
  await button(lab,"Cut hollow").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/removed/);
  await button(lab,"Check model").click();
  await expect(lab).toContainText("34 + 4π units · area = 104 − 8π");
});

checkPublicRoute(equationsReviewDeck,[
  ["manipulation-double-brackets",expansionsDeck],["equations-linear",equationsDeck],
  ["manipulation-common-factors",factorisingDeck],["equations-formulae",rearrangementDeck],
  ["fdp-recurring",percentagesDeck],["equations-model",equationsDeck],
  ["equations-advanced-formulae",rearrangementDeck]
],[
  [1,[6,2,-7,-5,3,-4,2],/Collected · −3x−22/],[7,[3,4,5,2,-1,4,2],/x = -21\/2/],
  [9,[24,40,0,2],/8x²\(3x\+5\)/],[13,[7,3,42,1],/x = 3/],
  [16,[1,8,2],/990x = 216 · x = 12\/55/],[20,[5,29,2,53,8,1],/69 = 69/],
  [23,[3,-18,-6,3],/All real x except 6/],[26,[4,-2,1,1,3,26,1],/x = -2/]
]);

checkPublicRoute(rearrangementDeck,["equations-formulae","equations-advanced-formulae"],[
  [1,[0,5,5,0],/All real x/],[13,[14,9,60,0],/A = 63 · h = 2A\/b = 9/],
  [18,[0,4,0],/All real x except -4/],[23,[2,6,3,5],/No solution/],
  [27,[7,23,0],/x = ±4/],[32,[2,5,13,1],/x = 32/]
]);
test("6.4 test both signs, excluded inputs and the scope of a radical",async({page})=>{
  const lab=page.locator("[data-lab]"),img=lab.getByRole("img");
  await page.goto(rearrangementDeck.path+"#show/full/9");
  await button(lab,"a(x + b)").press("Enter");
  await expect(img).toHaveAccessibleName(/x = 4/);
  await page.goto(rearrangementDeck.path+"#show/full/26");
  await button(lab,"Set y equal to a").click();
  await expect(img).toHaveAccessibleName(/All real x except -3/);
  await page.goto(rearrangementDeck.path+"#show/full/27");
  await button(lab,"Non-negative only").press("Space");
  await expect(img).toHaveAccessibleName(/x = 6/);
  await page.goto(rearrangementDeck.path+"#show/full/34");
  await expect(img).toHaveAccessibleName(/x = 16/);
  await button(lab,"√(ax)").press("Enter");
  await expect(img).toHaveAccessibleName(/x = 32/);
});

checkPublicRoute(factorisingDeck,["manipulation-common-factors","manipulation-grouping-identities","manipulation-quadratic-cubic-factors"],[
  [1,[28,42,1,14],/Both divide exactly · HCF 14 · 14\(2x−3\)/],
  [8,[27,36,1,3],/9x³\(3x−4\)/],[15,[14,14,1,1,3],/14xy³\(x−y\)/],
  [21,[4,6,7,7,1],/2\(x\+7\)\(2x−3\)/],[27,[3,4,1,0,1],/\(a\+4b\)\(x−3y\)/],
  [32,[5,1,7],/5x\(x−7\)\(x\+7\)/]
]);
test("6.3 change divisor, group by either letter and require a full product",async({page})=>{
  const lab=page.locator("[data-lab]"),left=page.locator("article");
  await page.goto(factorisingDeck.path+"#show/full/1");
  await button(lab,"Try the HCF").press("Enter");
  await expect(lab.getByRole("img")).toHaveAccessibleName(/Both divide exactly · HCF 12/);
  await page.goto(factorisingDeck.path+"#show/full/23");
  await button(lab,"Match brackets").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName("(x+3)(4x−5)");
  await page.goto(factorisingDeck.path+"#show/full/27");
  await button(lab,"Group by x and y").press("Space");
  await expect(lab.getByRole("button",{name:"Group by x and y"})).toHaveAttribute("aria-pressed","true");
  await page.goto(factorisingDeck.path+"#show/full/33");
  await left.getByRole("textbox").fill("4x(x²−9)");
  await button(left,"Check").click();
  await expect(left.locator("[data-correct=false]")).toContainText("every common factor");
  await left.getByRole("textbox").fill("(x+3)(x-3)4x");
  await button(left,"Check").click();
  await expect(left.locator("[data-correct=true]")).toBeVisible();
});

checkPublicRoute(equationsDeck,["equations-model","equations-linear","equations-fractional","indices-ii-direct-index-equations","indices-ii-common-base-equations"],[
  [1,[4,3,24,0],/x = 21\/4/],[8,[6,2,6,-9,4],/No solution/],
  [9,[7,-4,3,3,7,4],/33\/4 = 33\/4 · x = 7\/4/],
  [28,[-4,2,-3,3,1,1,5],/x = 9\/11/],[35,[2,1,6,1,-4,9,5],/x = -11\/4/],
  [41,[2,2,-2,0,-3,-0.5],/x = -1\/2/]
]);
test("6.2 inverse steps, a fractional trial and denominator clearing",async({page})=>{
  const lab=page.locator("[data-lab]"),img=lab.getByRole("img");
  await page.goto(equationsDeck.path+"#show/full/6");
  await button(lab,"Add first").press("Enter");
  await expect(img).toHaveAccessibleName(/Divide by 4 to get 6. Subtract 3/);
  await button(lab,"Multiply first").press("Space");
  await expect(img).toHaveAccessibleName(/Subtract 3 to get 21. Divide by 4/);
  await page.goto(equationsDeck.path+"#show/full/18");
  await expect(img).toHaveAccessibleName(/Try x = 6\/4 = 3\/2/);
  await button(lab,"Top + 1").press("Enter");
  await expect(img).toHaveAccessibleName(/33\/4 = 33\/4/);
  await page.goto(equationsDeck.path+"#show/full/37");
  await button(lab,"Next line").click();
  await expect(img).toHaveAccessibleName("Multiply both sides by 18. 6x+3 = 2x−8");
  for(let j=0;j<3;j++)await button(lab,"Next line").click();
  await expect(img).toHaveAccessibleName(/x = -11\/4/);
  await expect(button(lab,"Next line")).toBeDisabled();
});

checkPublicRoute(expansionsDeck,["manipulation-single-brackets","manipulation-double-brackets","manipulation-extended-products"],[
  [1,[4,3,-1,-5,2,-7,2],/Collected · 2x\+31/],[9,[-4,3,-2,1,-6,2],/Collected · −4x−48/],
  [16,[7,6,-2,3,-4,2],/7x²\+8/],[22,[3,-2,2,5,2],/6x²\+11x−10/],
  [29,[4,-3,-2,5,1,1],/Collected · −2x−2/],[36,[3,-5,2,0],/same here only/],
  [42,[3,-2,4,5,2],/12x²\+7xy−10y²/],[44,[1,-4,4,16,3],/Collected · x³−64/]
]);
test("6.1 trace a column, flip a negative multiplier and contrast addition with subtraction",async({page})=>{
  const lab=page.locator("[data-lab]"),img=lab.getByRole("img");
  await page.goto(expansionsDeck.path+"#show/full/1");
  await expect(img).toHaveAccessibleName(/Constant column. −4 plus 35 gives 31/);
  await button(lab,"Reverse second multiplier").press("Enter");
  await expect(img).toHaveAccessibleName(/−4 plus −35 gives −39/);
  await button(lab,"Trace x").press("Space");
  await expect(img).toHaveAccessibleName(/12x plus 10x gives 22x/);
  await page.goto(expansionsDeck.path+"#show/full/29");
  await button(lab,"Add products").click();
  await expect(img).toHaveAccessibleName(/x² plus x² gives 2x²/);
  await button(lab,"Subtract products").click();
  await expect(img).toHaveAccessibleName(/x² plus −x² gives 0/);
  await page.goto(expansionsDeck.path+"#show/full/46");
  await button(lab,"Trace Constant").click();
  await expect(img).toHaveAccessibleName(/0 plus −64 gives −64/);
});

checkPublicRoute(fractionsReviewDeck,[
  ["fdp-fraction-forms",equivalentDeck],["operations-fraction-add-subtract",fractionsDeck],
  ["percentages-change-and-points",percentagesDeck],["standard-form-small-numbers",standardDeck],
  ["estimation-estimate-calculations",estimationDeck],["operations-fraction-multiply-divide",fractionsDeck],
  ["percentages-reverse",percentagesDeck],["money-compound-interest",percentagesDeck],
  ["calc-precision-and-checking",calculatorDeck]
],[
  [1,[28,48,4],/7\/12 in lowest terms/],[6,[5,6,3,14,1],/13\/21/],
  [12,[20,26],/6 percentage points · relative change 30%/],[16,[6.4,-3,8.5,-4,0],/Exact · 7.25 × 10⁻³/],
  [19,[29.6,4.83,0.62],/0.6 ≈ 250/],[23,[3,5,2,3],/left 3\/8/],
  [27,[459,-15],/original 540/],[32,[1600,5,3],/balance gap 12.20/],
  [36,[7.8,-5,2.9,3,1],/2.69 × 10⁻⁸/]
]);

checkPublicRoute(estimationDeck,["estimation-rounding-places","estimation-significant-figures","estimation-estimate-calculations","estimation-appropriate-accuracy"],[
  [1,[54.4,51.3,1,1],/Estimate = 0 · original = 3.1 · Underestimate/],
  [6,[197,5.2,200,5,3],/Estimate = 40 .* Overestimate/],
  [11,[61.3,7.84,0.42],/60 × 8 ÷ 0.4 ≈ 1200/],
  [16,[55,7],/7² = 49 · too small · 7 < √55 < 8/],
  [20,[80,76],/Absolute error = 4 · percentage error = 5%/],
  [24,[15,5.74,88],/Estimate \$90.00 · cost \$86.10 · \$1.90 left/],
  [27,[365,28,2],/groups 13.*needed 14.*13.04/]
]);
test("5.6 switch calculation, test neighbouring squares, and recognise a decision reversal",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(estimationDeck.path+"#show/full/8");
  await button(lab,"Add").press("Enter");
  await expect(lab.getByRole("img")).toHaveAccessibleName(/Estimate = 105 · original = 105.7/);
  await button(lab,"Subtract").press("Space");
  await expect(lab.getByRole("img")).toHaveAccessibleName(/Estimate = 3 · original = 3.1/);
  await page.goto(estimationDeck.path+"#show/full/16");
  await button(lab,"One more").press("Enter");
  await expect(lab.getByRole("img")).toHaveAccessibleName(/12² = 144 · too small/);
  await button(lab,"One more").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/13² = 169 · too large/);
  await page.goto(estimationDeck.path+"#show/full/24");
  await expect(lab).toContainText("looks affordable");
  await expect(lab.getByRole("img")).toHaveAccessibleName(/1.44 short/);
});

checkPublicRoute(calculatorDeck,["calc-enter-expressions","calc-read-display","calc-precision-and-checking"],[
  [1,[5.07,-4,1],/5.07 × 10⁻⁴ = 0.000507/],[8,[4.6,7,1,1],/4.6 E−06 = 0.0000046/],
  [15,[9.6,-2,3.2,-6,1],/Chain = 3 × 10⁻⁸/],[21,[1.47,3,6.8,2,0],/1.00 × 10⁶/],
  [33,[4,7,7,4],/Ans → 4.00 × 10⁴ · retyped → 3.99 × 10⁴/]
]);
test("5.5 keyboard exponent sign and extra factor, chain and grouped entries",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(calculatorDeck.path+"#show/full/8");
  await button(lab,"(−) Sign").press("Enter");
  await button(lab,"Exponent digit 5").press("Space");
  await expect(lab.getByRole("img")).toHaveAccessibleName(/4.6 E−05 = 0.000046/);
  await button(lab,"Insert extra ×10").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/4.6 E−04 = 0.00046/);
  await page.goto(calculatorDeck.path+"#show/full/15");
  await button(lab,"Left to right").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName("Chain = 2 × 10⁹");
  await button(lab,"Grouped divisor").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName("Grouped divisor = 2 × 10³");
});

checkPublicRoute(standardDeck,["standard-form-large-numbers","standard-form-small-numbers","standard-form-multiply-divide","standard-form-add-subtract"],[
  [1,[7.04,-4],/7.04 × 10⁻⁴ = 0.000704/],[4,[3.6,6,-2],/0.036 × 10⁸ = 3.6 × 10⁶/],
  [12,[9.9,-6,1.1,-5],/10⁻⁶ < 1.1 × 10⁻⁵/],[15,[8.4,-3,2.1,-8,1],/Exact · 4 × 10⁵/],
  [29,[2.03,-3,1.98,-3,1],/Exact · 5 × 10⁻⁵/],[59,[8.2,2,6,4],/8.2 × 10⁻⁴ mm/],
  [65,[9.95,5,2],/1.0 × 10⁶/]
]);
test("5.4 cross power zero, compensate for a shift and keep significant zeros",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(standardDeck.path+"#show/full/1");
  await button(lab,"÷ 10").press("Enter");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("6.3 × 10⁻¹ = 0.63");
  await page.goto(standardDeck.path+"#show/full/8");
  await button(lab,"Restore standard form").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("coefficient in range");
  await page.goto(standardDeck.path+"#show/full/48");
  await expect(lab.getByRole("img")).toHaveAccessibleName("(8.4 × 10⁻³) ÷ (2.1 × 10⁻⁸)");
  await page.goto(standardDeck.path+"#show/full/59");
  await lab.getByRole("combobox",{name:"To",exact:true}).selectOption("6");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("2.4 × 10⁵ nm");
  await page.goto(standardDeck.path+"#show/full/66");
  await button(lab,"3 s.f.").click();
  await button(lab,"2 s.f.").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("1.0 × 10⁶");
});

checkPublicRoute(percentagesDeck,["fdp-percentages","fdp-recurring","percentages-amounts","percentages-increase-decrease","percentages-change-and-points","percentages-reverse","percentages-successive","money-simple-interest","money-compound-interest"],[
  [1,[45,4],/45% = 0.45 = 9\/20/],[3,[92,160],/23\/40 · percentage 57.5%/],
  [12,[0,6,-1],/99x = 6 · x = 2\/33/],[28,[640,12.5],/Multiplier 0.125 · amount 80/],
  [43,[125,105],/Signed change -20 · -16%/],[53,[320,-12.5],/Multiplier 0.875.*final 280/],
  [63,[60,75],/15 percentage points · relative change 25%/],[71,[150,20,-20],/final 144.*-4%/],
  [81,[162,12.5],/Divide by 1.125 · original 144/],[91,[1600,2.5,3],/Simple interest 120.00 · compound interest 123.03/]
]);
test("5.3 compare the new base and annual balances without intermediate rounding",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(percentagesDeck.path+"#show/full/76");
  await button(lab,"25%").press("Enter");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("final 100 · overall change 0%");
  await page.goto(percentagesDeck.path+"#show/full/107");
  const table=lab.getByRole("table");
  await expect(table.getByRole("row")).toHaveCount(3);
  await button(lab,"Next year").click();
  await expect(table.getByRole("row").last()).toContainText("484.00");
  await button(lab,"Previous year").click();
  await expect(table.getByRole("row")).toHaveCount(3);
  await page.goto(percentagesDeck.path+"#show/full/105");
  await expect(table.getByRole("row").last()).toContainText("1723.03");
});

checkPublicRoute(fractionsDeck,["operations-fraction-add-subtract","operations-fraction-multiply-divide"],[
  [1,[11,12,48],/One part 4 · 11 parts 44/],[4,[4,5,5,1],/Overlap 20 of 54 cells · product 10\/27/],
  [9,[-5,12,9,10],/Product -3\/8/],[16,[19,5],/3 whole.*3 4\/5/],
  [31,[7,12,-3,8,1],/Common denominator 24 · difference 23\/24/],
  [37,[3,2,4,8,2],/First result 3\/32 · final value 19\/32/],
  [45,[16,3,3,4],/Full groups 7.*another 1\/9.*quotient 64\/9/],
  [66,[5,7,85],/One part 17 · whole 204 · unmarked amount 119/],
  [74,[1,5,1,3],/first 1\/6 · next 5\/24 · left 5\/8/]
]);
test("5.2 switch between operations, fraction groups and bracket order",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(fractionsDeck.path+"#show/full/33");
  await button(lab,"Add").press("Enter");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("sum 5/24");
  await button(lab,"Subtract").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("difference 23/24");
  await page.goto(fractionsDeck.path+"#show/full/37");
  await button(lab,"A × B + C").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("final value 19/32");
  await page.goto(fractionsDeck.path+"#show/full/62");
  await button(lab,"Try a unit fraction divisor").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("quotient 64/3");
});

checkPublicRoute(equivalentDeck,["fdp-fraction-forms","fdp-terminating-decimals"],[
  [1,[2,5,3],/2\/7 = 6\/21/],[3,[2,3,3,6],/6 cm and 12 cm/],[4,[6,9,14,21],/cross-products 126 and 126/],
  [11,[5,8,30],/No whole numerator.*multiple of 8/],[16,[42,63,21],/2\/3 in lowest terms/],
  [22,[30,8],/3 whole.*6 left over.*3 3\/4/],[27,[85,4],/85% = 0.85 = 17\/20/]
]);
test("5.1 cut, regroup and require an exact fraction in lowest terms",async({page})=>{
  const lab=page.locator("[data-lab]"),left=page.locator("article");
  await page.goto(equivalentDeck.path+"#show/full/6");
  await button(lab,"Split into 6 rows").press("Enter");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("2/5 = 12/30");
  await page.goto(equivalentDeck.path+"#show/full/17");
  await left.getByRole("textbox").fill("6/10");
  await button(left,"Check").click();
  await expect(left).toContainText("Reduce to a fraction");
  await left.getByRole("textbox").fill("3/5");
  await button(left,"Check").click();
  await expect(left.locator("[data-correct=true]")).toHaveCount(1);
  await button(lab,"Divide by 6").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("3/5 in lowest terms");
  await page.goto(equivalentDeck.path+"#show/full/27");
  await button(lab,"Group by 4").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/Groups of 4 with 0 coloured squares left over/);
});

checkPublicRoute(statisticsReviewDeck,[
  ["statistics-data-and-tables",collectingDeck],["statistics-frequency-tables",collectingDeck],
  ["statistics-stem-and-leaf",organisingDeck],["statistics-averages-and-range",organisingDeck],
  ["statistics-grouped-data",organisingDeck],["statistics-bar-charts-and-pictograms",chartsDeck],
  ["statistics-pie-charts",chartsDeck]
],[
  [4,[13,8,9,2],/21 replies out of 30.*13 to 22/],[7,[2,5,6,8],/Morning 7.*afternoon 14.*total 21/],
  [13,[16,1],/2, 3, 6, 3, 2.*32/],[19,[5,0],/15.3125/],[24,[2],/22.5.*23/],
  [26,[12,6,11,5],/18, 33, 15/],[31,[48,56,40],/height 2×/],[37,[4,6,1],/net change 6/],
  [41,[5,2],/Score 2 · frequency 30 · total players 80/],[45,[36,24,30],/144, 96, 120/],
  [49,[11,72,55,30],/55°.*exact/]
]);
test("4.R restore a missing frequency scale without changing bar heights",async({page})=>{
  await page.goto(statisticsReviewDeck.path+"#show/full/41");
  const lab=page.locator("[data-lab]");
  const bars=lab.locator("svg rect");
  await expect(bars).toHaveCount(5);
  const heights=()=>bars.evaluateAll(nodes=>nodes.map(n=>n.getAttribute("height")));
  const before=await heights();
  const slide=lab.getByRole("slider",{name:"Players per step"});
  for(let i=0;i<4;i++)await slide.press("ArrowRight");
  await button(lab,"Score 0").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText(/Score 0 · frequency 5 · total players 80/);
  expect(await heights()).toEqual(before);
});

checkPublicRoute(chartsDeck,["statistics-bar-charts-and-pictograms","statistics-pie-charts"],[
  [1,[8,7,2,0],/Counts 14, 4, 0 · total 18/],[11,[10,8,2,3],/180, 144, 36/],
  [16,[4,2,4],/Tue · morning 8 · afternoon 16 · total 24/],[25,[45,60,40],/Change 15.*height 4×/],
  [30,[3,2,4],/120, 80, 160/],[31,[7,12,210,180],/210°.*exact/],
  [43,[40,60,120,30],/24 of 40.*36 of 120/],[47,[5,3,1],/Wed to Fri · net change 9/]
]);

test("4.3 draw a pictogram, stack bars and turn a sector using the keyboard",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(chartsDeck.path+"#show/full/1");
  await button(lab,"Add ¼ to A").press("Enter");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Counts 36, 24, 15");
  await page.goto(chartsDeck.path+"#show/full/11");
  for(const name of ["Bars","Sectors","Symbols"]){
    await button(lab,name).click();
    await expect(lab).toContainText("Bus 18 · Walk 14 · Cycle 8");
  }
  await page.goto(chartsDeck.path+"#show/full/16");
  await button(lab,"Stacked").click();
  await button(lab,"Tue").click();
  await expect(lab.getByRole("row").filter({hasText:"Tue"})).toHaveAttribute("aria-current","true");
  await expect(lab.locator("svg rect")).toHaveCount(6);
  await page.goto(chartsDeck.path+"#show/full/32");
  for(let i=0;i<3;i++)await button(lab,"+10°").press("Enter");
  await button(lab,"Check model").click();
  await expect(lab).toContainText(/210°.*exact/);
});

checkPublicRoute(organisingDeck,[
  ["statistics-data-and-tables",collectingDeck],["statistics-frequency-tables",collectingDeck],
  "statistics-stem-and-leaf","statistics-averages-and-range","statistics-grouped-data"
],[
  [1,[20],/A, B, C · 8, 7, 5 · total 20/],[12,[16,1],/Frequencies 2, 3, 6, 3, 2 · sum of values 32/],
  [17,[10,1],/Frequencies 6, 7, 3 · total 16/],[22,[10,0],/Midpoint estimate 15 · exact mean 14.625/],
  [26,[4,12,1],/median 2.25 · range 2.4/],[39,[2],/A median 22.5 · B median 23/],
  [46,[20,1],/Morning 10 · afternoon 10 · venue totals 7, 6, 7/],
  [54,[7,11,13,9],/Morning 18 · afternoon 22/],[67,[8,2,12,18],/Higher in A/],[69,[2,3,1],/Adult · East · 420 cents/]
]);
test("4.2 build a tally, change boundaries and decode both directions of a stem",async({page})=>{
  const path=organisingDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(path+1);
  await button(lab,"Next record").press("Space");
  await expect(lab).toContainText("Processed 2 of 20 · latest response B");
  await button(lab,"Take all").click();
  await expect(lab).toContainText("Processed 20");
  await page.goto(path+17);
  await button(lab,"Include upper end").press("Enter");
  await expect(lab.getByRole("table")).toContainText("0 < x ≤ 10");
  await page.goto(path+39);
  await expect(lab.getByRole("table")).toContainText("9 7 4 1 1");
  await button(lab,"A only").click();
  await expect(lab.getByRole("table")).toContainText("1 1 4 7 9");
  await page.goto(path+69);
  await button(lab,"Tue").click();
  await button(lab,"Elm").press("Space");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Tue · Elm · 25 seats");
});

checkPublicRoute(collectingDeck,["statistics-data-and-tables","statistics-frequency-tables"],[
  [1,[2],/Categorical · a number used as a label/],[16,[4,2],/9 possible totals/],
  [22,[2,48],/4\.8 cm · to the nearest cm 5 cm · continuous/],[26,[2,4],/4 days · 2 matching groups/],
  [33,[6,1,4],/11 observations · highest frequency 6 · Circle/],
  [39,[6],/Secondary data · user Reporter/],[46,[4,4],/Suitable match · Experiment/],
  [53,[2,7],/2 of 8 walk · 25%/],[66,[7,9,8,4],/Morning 16 · afternoon 12 · indoor 15 · outdoor 13 · total 28/],
  [73,[10,10,12,12],/Same proportion/],[78,[15,2,14,2],/17 replies out of 31 · supporters from 15 to 29/]
]);

test("4.1 run a fresh tally, change selection and investigate non-response",async({page})=>{
  const path=collectingDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(path+36);
  for(let i=0;i<10;i++)await button(lab,"Draw at random").press("Enter");
  await expect(lab).toContainText("Observations · 10");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("10 observations");
  await button(lab,"Reset").click();
  await expect(lab).toContainText("Observations · 0");
  await page.goto(path+58);
  await button(lab,"Both areas").click();
  await button(lab,"Shift start").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("4 of 8 walk");
  await page.goto(path+78);
  await button(lab,"Assume none").press("Space");
  await expect(lab).toContainText("Yes 16 · No 64");
  await button(lab,"Assume all").click();
  await expect(lab).toContainText("Yes 76 · No 4");
  await expect(lab).toContainText("Actual replies · 20 of 80");
});

checkPublicRoute(geometryReviewDeck,[
  ["geometry-angle-facts",anglesDeck],["geometry-parallel-line-angles",anglesDeck],
  ["geometry-plane-figures",anglesDeck],["geometry-plane-symmetry",quadsDeck],
  ["geometry-polygon-angles",polygonsDeck],["geometry-solids-circle-terms",circlesDeck],
  ["geometry-circle-core-theorems",circlesDeck],["geometry-geometrical-constructions",anglesDeck]
],[
  [1,[13,132,1,1],/132° · exact match/],[9,[92,0,1,1],/A 92° · E 92° · corresponding · parallel/],
  [12,[45,75,1],/Exterior 105°/],[16,[90,10,1],/Square · A 90°/],
  [30,[4,6,12],/360° · Exact fit/],[31,[148,3],/Minor sector · turn 148°/],
  [36,[35,1],/OTP 90° · TOP 35° · OPT 55°/],[41,[74,39,4],/AM = MB = 37 mm/]
]);

checkPublicRoute(constructionDeck,["geometry-geometrical-constructions","geometry-circle-chords-tangents"],[
  [1,[11,86],/75 mm · 7.5 cm/],[2,[65,65,3],/Exact copy · 65 mm/],
  [4,[80,35,45,4],/One contact on the baseline · no triangle/],
  [11,[75,43,4],/AM = MB = 37.5 mm/],[15,[90,55,4],/four sides of 55 mm · perimeter 220 mm/],
  [17,[59,3],/Both bisectors meet at the centre/]
]);

test("3.6 drag a ruler mark and complete the compass stages with the keyboard",async({page})=>{
  const path=constructionDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(path+1);
  const svg=lab.getByRole("img");
  await svg.scrollIntoViewIfNeeded();
  const [ax,tx,y]=await svg.evaluate((el:SVGSVGElement)=>{
    const p=new DOMPoint(35+17*4.5,60).matrixTransform(el.getScreenCTM()!);
    const q=new DOMPoint(35+25*4.5,60).matrixTransform(el.getScreenCTM()!);
    return [p.x,q.x,p.y];
  });
  await page.mouse.move(ax,y);await page.mouse.down();await page.mouse.move(tx,y,{steps:6});await page.mouse.up();
  await expect(lab.getByRole("slider",{name:"A reading"})).toHaveValue("25");
  await page.goto(path+3);
  await button(lab,"Move to P").press("Enter");await button(lab,"Mark Q").press("Space");
  await expect(svg).toHaveAccessibleName(/Arc cuts the ray at Q/);
  await page.goto(path+4);
  await button(lab,"Arc at A").click();await button(lab,"Arc at B").click();
  await expect(lab).toContainText("Mark both crossings");
  await button(lab,"Join ABC").press("Enter");
  await expect(svg.locator("polygon")).toHaveCount(1);
  await page.goto(path+15);
  await button(lab,"Join sides").click();
  await expect(svg.locator("polygon")).toHaveCount(1);
  await page.goto(path+17);
  await button(lab,"Bisect both").click();
  await expect(svg).toHaveAccessibleName(/pass through O/);
});

checkPublicRoute(circlesDeck,["geometry-solids-circle-terms","geometry-circle-core-theorems"],[
  [1,[3,123],/Diameter · also a chord/],[5,[4,108],/Minor sector AOB/],
  [9,[237,4],/Major segment · turn 237°/],[13,[10,35],/Tangent · 1 point of contact/],
  [17,[47,1],/OTP 90° · TOP 47° · OPT 43°/],[21,[73,1],/ACB 90° · CAB 36.5° · ABC 53.5°/],
  [26,[21,1],/OTP 90° · OPT 21° · TOP 69°/]
]);

test("3.5 draw a segment, drag B to the major arc and mark the contact angle",async({page})=>{
  const path=circlesDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(path+5);
  await button(lab,"Trace arc AB").press("Enter");
  await button(lab,"Close via AB").press("Space");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Minor segment bounded by AB");
  await button(lab,"Clear drawing").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/Only the marked points/);
  await page.goto(path+12);
  await button(lab,"Half-turn").click();
  await expect(lab.getByRole("slider",{name:"Anticlockwise turn"})).toHaveValue("180");
  const svg=lab.getByRole("img");
  await svg.scrollIntoViewIfNeeded();
  const [x,y]=await svg.evaluate((el:SVGSVGElement)=>{
    const p=new DOMPoint(260,272).matrixTransform(el.getScreenCTM()!);
    return [p.x,p.y];
  });
  await page.mouse.move(x-50,y-20);await page.mouse.down();await page.mouse.move(x,y,{steps:4});await page.mouse.up();
  const value=Number(await lab.getByRole("slider",{name:"Anticlockwise turn"}).inputValue());
  expect(Math.abs(value-270)).toBeLessThanOrEqual(1);
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Major sector");
  await page.goto(path+26);
  await button(lab,"Mark fixed angle").click();
  await expect(lab).toContainText("Angle OPT = 41°");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("TOP 49°");
});

checkPublicRoute(polygonsDeck,["geometry-plane-figures","geometry-polygon-angles","geometry-angle-facts"],[
  [1,[9,3],/Concave · nonagon · 9 sides/],[5,[11,2,1],/9 triangles · total 1620°/],
  [15,[7,7],/Turn 360\/7° · 7 turns total 360° · one full lap/],
  [20,[16],/16 sides · each exterior 22.5° · each interior 157.5°/],
  [28,[5,4],/432° · Overlap 72°/],[31,[4,6,12],/360° · Exact fit at this point/]
]);
test("3.4 investigate a dent, projected triangles, exterior turns and an exact mixed fit",async({page})=>{
  const path=polygonsDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(path+1);
  await button(lab,"Pull in").press("Enter");
  await expect(lab).toContainText("above the dashed chord");
  await button(lab,"Make a dent").click();
  await expect(lab).toContainText("reflex");
  await page.goto(path+5);
  await button(lab,"Show fan").press("Space");
  await expect(lab.locator("svg polygon")).toHaveCount(7);
  await page.goto(path+15);
  await button(lab,"Walk one side").click();
  await button(lab,"One lap").click();
  await expect(lab).toContainText("Back at the first vertex");
  await page.goto(path+36);
  await expect(lab).toContainText("The dashed tile");
  await expect(lab).not.toContainText("Overlap 45°");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Overlap 45°");
  await page.goto(path+32);
  for(let n=0;n<3;n++)await button(lab,"Change tile 3").click();
  await expect(lab).toContainText("90° + 120° + 150° · Exact fit at this point");
});

checkPublicRoute(quadsDeck,["geometry-plane-figures","geometry-plane-symmetry","geometry-angle-facts","geometry-parallel-line-angles"],[
  [1,[7,3],/Isosceles trapezium · 1 parallel pair/],
  [9,[6,6,5,5,90],/Rhombus · unequal lengths · perpendicular · both bisected/],
  [13,[45,32,54,63,1],/A 99° · B 103° · C 95° · D 63°/],
  [17,[55,91],/A 55° · B 91° · C 89° · D 125°/],
  [18,[90,10,1],/Square · A 90° · B 90° · C 90° · D 90°/]
]);
test("3.3 hinge drag, independent bisections and split angle table",async({page})=>{
  const path=quadsDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(path+18);
  const svg=lab.getByRole("img");
  await svg.scrollIntoViewIfNeeded();
  const [ax,dx,dy]=await svg.evaluate((el:SVGSVGElement)=>{
    const [a,,,d]=[...el.querySelector("polygon")!.points].map(p=>new DOMPoint(p.x,p.y).matrixTransform(el.getScreenCTM()!));
    return [a.x,d.x,d.y];
  });
  await page.mouse.move(dx,dy);await page.mouse.down();await page.mouse.move(ax,dy,{steps:8});await page.mouse.up();
  await expect(lab.getByRole("slider",{name:"Angle A",exact:true})).toHaveValue("90");
  await button(lab,"Match AB").press("Space");
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Square · A 90°");
  await page.goto(path+22);
  await button(lab,"Set OC = OA").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Rhombus · unequal lengths");
  await page.goto(path+13);
  await button(lab,"Show split").press("Enter");
  await expect(lab.getByRole("table")).toContainText("102°");
  await expect(lab.getByRole("table")).toContainText("86°");
});

checkPublicRoute(trianglesDeck,["geometry-plane-figures","geometry-geometrical-constructions","geometry-angle-facts","geometry-parallel-line-angles"],[
  [1,[3,4,5],/scalene · right-angled/],[11,[260,96],/C 90°/],
  [14,[51,69,3],/C 60° · total 180°/],[18,[100,82],/No triangle/],
  [22,[49],/A 65.5° · B 65.5°/],[23,[71,80,1],/Exterior 100° · A \+ C = 100°/]
]);
test("3.2 drag vertex, use keyboard controls and complete the proof",async({page})=>{
  const path=trianglesDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(path+11);
  const svg=lab.getByRole("img");
  await svg.scrollIntoViewIfNeeded();
  const [x,y]=await svg.evaluate((el:SVGSVGElement)=>{
    const p=new DOMPoint(90,94).matrixTransform(el.getScreenCTM()!);
    return [p.x,p.y];
  });
  await page.mouse.move(x+50,y);await page.mouse.down();await page.mouse.move(x,y,{steps:5});await page.mouse.up();
  await expect(lab.getByRole("slider",{name:"Horizontal position"})).toHaveValue("90");
  await button(lab,"Raise C").press("Enter");
  await expect(lab.getByRole("slider",{name:"Vertical position"})).toHaveValue("74");
  await page.goto(path+16);
  await button(lab,"Match A").click();
  await expect(lab).toContainText("AC cuts both lines");
  await button(lab,"Match B").press("Space");
  await expect(lab).toContainText("form a straight line");
  await page.goto(path+23);
  await button(lab,"Mark exterior angle").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/CBD is highlighted/);
});

checkPublicRoute(anglesDeck,["geometry-plane-figures","geometry-geometrical-constructions","geometry-angle-facts","geometry-parallel-line-angles"],[
  [1,[45,270,1],/270°.*reflex.*90°/],[5,[3,20],/Perpendicular bisector/],
  [21,[7,25,1,1],/25°.*exact match.*155°/],[55,[225,200,15],/Increase by 25°.*135°/],
  [69,[136,25],/BOC 44°.*180°/],[75,[145,110,109],/Overlap 4°/],
  [79,[72,-15],/A and C 72°.*108°/],[81,[4,11],/51° and 51°.*condition met/],
  [93,[64,5,3,2],/C 64°.*F 121°.*co-interior.*not parallel/]
]);

test("3.1 drag to the left-hand reading, change it with a key and tilt the transversal",async({page})=>{
  const path=anglesDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(path+22);
  const svg=lab.getByRole("img");
  await svg.scrollIntoViewIfNeeded();
  const xy=await svg.evaluate((e:SVGSVGElement)=>{
    const angle=112*Math.PI/180;
    const point=new DOMPoint(260+170*Math.cos(angle),252-170*Math.sin(angle)).matrixTransform(e.getScreenCTM()!);
    return [point.x,point.y];
  });
  await page.mouse.move(xy[0]-12,xy[1]);
  await page.mouse.down();
  await page.mouse.move(xy[0],xy[1],{steps:6});
  await page.mouse.up();
  const slider=lab.getByRole("slider",{name:"Reading from the baseline"});
  await expect(slider).toHaveValue("68");
  await slider.press("ArrowRight");
  await button(lab,"Check model").click();
  await expect(lab.locator('[role="status"]')).toContainText("adjust by 1°");
  await page.goto(path+104);
  await button(lab,"Make parallel").click();
  await button(lab,"Check model").click();
  await expect(lab.locator('[role="status"]')).toContainText("A 79° · E 79°");
});

checkPublicRoute(algebraReviewDeck,[
  ["intro-algebra-letters",lettersDeck],["intro-algebra-substitution",substitutionDeck],
  ["manipulation-collect-like-terms",simplifyingDeck],["manipulation-single-brackets",bracketsDeck],
  ["manipulation-double-brackets",bracketsDeck],["indices-ii-products-quotients",indicesDeck],
  ["indices-ii-algebraic-fractional",indicesDeck],["indices-ii-common-base-equations",indicesDeck]
],[
  [1,[7,2,9],/At zero units 9.*23.*2/],[10,[1,1,-2,-3],/0, -3, -4, -3, 0/],
  [18,[9,-5,-5],/No value/],[22,[3,2,5,1,2],/6x²\+15xy/],
  [25,[1,9,1,-2,4],/x²\+7x−18/],[34,[-1,-4,1],/Index 3.*x³/],
  [37,[5,4,3],/Base 625.*root 5.*value 125/],[45,[3,3,-3,2,2,5],/x = 5/]
]);

checkPublicRoute(indicesDeck,["indices-integer-laws","indices-zero-negative","indices-mixed-integer","indices-fractional-extended","indices-ii-products-quotients","indices-ii-zero-negative-powers","indices-ii-direct-index-equations","indices-ii-algebraic-fractional","indices-ii-common-base-equations"],[
  [1,[3,4],/Power 81.*multiple 12/],[14,[0,0,1],/Undefined/],
  [27,[54,4],/Complete.*54/],[50,[5,1,2,2],/Multiply by 6.*14400/],
  [52,[7,8],/x¹⁵.*15 factors/],[69,[5,7],/Index -2.*1 \/ \(x²\).*x ≠ 0/],
  [86,[5,-3],/5⁻³ = 1\/125/],[96,[-2,3,3],/Coefficient -8.*index 9/],
  [110,[2,3,5,1,1],/Indices -3, 2.*y² \/ \(x³\)/],[142,[-4,-6,1],/Index 2.*x²/],
  [161,[4,3,-2],/Base 64.*root 4.*value 1\/16/],[176,[-9,2,-3],/No real root.*test power 9/],
  [196,[3,2,0,0,3,1.5],/x = 3\/2/]
]);

test("2.5 move a minus sign, step through zero and test a half-integer solution",async({page})=>{
  const path=indicesDeck.path+"#show/full/",lab=page.locator("[data-lab]");
  await page.goto(path+14);
  await button(lab,"Move minus outside").click();
  await button(lab,"Check model").click();
  await expect(lab.locator('[role="status"]')).toContainText("Value · -36");
  await page.goto(path+86);
  await button(lab,"÷ 6").click();
  await button(lab,"÷ 6").click();
  await expect(lab.getByRole("slider",{name:"Index",exact:true})).toHaveValue("-1");
  await page.goto(path+196);
  await button(lab,"x + 0.5").press("Enter");
  await lab.getByRole("slider",{name:"Test x"}).press("ArrowRight");
  await button(lab,"x + 0.5").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/exponents 3 and 3 at x = 1.5/);
});

checkPublicRoute(bracketsDeck,["manipulation-single-brackets","manipulation-double-brackets","manipulation-extended-products"],[
  [1,[-2,3,-4,1],/Expanded · −6x\+8/],[18,[6,9,-4],/Area 6x−24.*54 − 24 = 30/],
  [27,[-3,2,-5,1,2],/−6x²\+15xy/],[37,[-1,4,-3,2,3],/−4x\+3y−2/],
  [45,[3,-4,-3,5],/Collected · −27/],[55,[2,-5,3,2,2],/6x²−11x−10/],
  [68,[3,5,6,1],/Product 24.*claim 22.*counterexample/],[77,[2,3,1,-2,4],/2x²−xy−6y²/],
  [81,[1,2,3,6],/x³\+6x²\+11x\+6/]
]);

test("2.4 select an individual product and challenge a claim with the keyboard",async({page})=>{
  const lab=page.locator("[data-lab]"),image=lab.getByRole("img");
  await page.goto(bracketsDeck.path+"#show/full/55");
  await button(lab,"Product 2").click();
  await expect(image).toHaveAccessibleName("x times 5 equals 5x");
  await lab.getByRole("slider",{name:"Trace product"}).press("ArrowRight");
  await expect(image).toHaveAccessibleName("3 times x equals 3x");
  await page.goto(bracketsDeck.path+"#show/full/68");
  await button(lab,"Check model").click();
  await expect(lab.locator('[role="status"]')).toContainText("same here only");
  await button(lab,"x = 1").press("Enter");
  await button(lab,"Check model").click();
  await expect(lab.locator('[role="status"]')).toContainText("counterexample");
});

checkPublicRoute(simplifyingDeck,["manipulation-collect-like-terms","af-factorise-and-restrict"],[
  [1,[8,10],/^.*Like terms/],[11,[-6,7,-3],/Pairs 7.*net −2x/],[35,[4,-7,-4,3],/Collected · −4y/],
  [47,[-3,2,4,3],/at x = 3 gives -17/],[57,[2,5,3,2],/14x\+6.*34/],
  [67,[-6,3],/−18xy.*18 cells/],[81,[3,1,2,2],/x⁵y³.*x copies 5.*y copies 3/],
  [95,[4,3,2,5],/12xy.*120 square units/],[106,[10,5,1,3],/2 \/ \(x²\).*x ≠ 0/],
  [120,[8,-4,-4],/No value.*zero/],[132,[6,-3,2],/6x−3.*x ≠ 0/]
]);

test("2.3 collect before checking and explore an excluded input",async({page})=>{
  const lab=page.locator("[data-lab]"),left=page.locator("article").first();
  await page.goto(simplifyingDeck.path+"#show/full/35");
  await left.getByRole("textbox").fill("3x+4y+5x-y");
  await button(left,"Check").click();
  await expect(left.getByRole("status")).toContainText("The value agrees");
  await left.getByRole("textbox").fill("3y+8x");
  await button(left,"Check").click();
  await expect(left.locator("[data-correct=true]")).toHaveCount(1);
  await page.goto(simplifyingDeck.path+"#show/full/120");
  await button(lab,"Try the missing input").click();
  await button(lab,"Check model").click();
  await expect(lab.locator('[role="status"]')).toContainText("No value");
  await lab.getByRole("slider",{name:"Test x"}).press("ArrowRight");
  await button(lab,"Check model").click();
  await expect(lab.locator('[role="status"]')).toContainText("Value 3");
});

checkPublicRoute(substitutionDeck,["intro-algebra-substitution","intro-algebra-formulae"],[
  [1,[-0.75,8,-7],/Product -6.*Output -13/],[11,[-4,2,3,-4],/Square 16.*Output 16/],
  [23,[-3,2,4,6],/First term -12.*12.*Total 0/],[33,[5,3,1,4],/Length 16.*Width 9.*Perimeter 50/],
  [40,[5,6,11],/No triangle/],[47,[6.5,10,3],/8.25.*24.75/],
  [57,[0,1,0,4],/8, 5, 4, 5, 8/],[69,[3,3,6],/Division by zero/],
  [78,[5,5,3],/Both parts are zero/],[79,[35,0.18,1.5],/6.30.*7.80/]
]);

test("2.2 trace a row, change a variable and check a signed substitution",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(substitutionDeck.path+"#show/full/59");
  const table=lab.getByRole("table");
  await expect(table.getByRole("row")).toHaveCount(6);
  await button(table,"-2").click();
  await expect(lab.getByRole("img")).toHaveAccessibleName(/x -2 and y 8/);
  await lab.getByRole("slider",{name:"Constant"}).press("ArrowLeft");
  await expect(lab.getByRole("img")).toHaveAccessibleName(/x -2 and y 7/);
  await page.goto(substitutionDeck.path+"#show/full/11");
  await button(lab,"Reveal values").click();
  await expect(lab.locator("svg").first()).toContainText("-4");
  await button(lab,"Cover values").click();
  await expect(lab.locator("svg").first()).toContainText("First term");
});

checkPublicRoute(lettersDeck,["intro-algebra-letters"],[
  [1,[5,3,4],/3 × 5 \+ 4 = 19/],[8,[-3,4],/Product -12.*Sum 1.*Square 9/],
  [11,[3,2,5,4],/product 9.*group 45.*Total 180/],[16,[4,5,2],/area 20.*area 40.*perimeter 18/],
  [23,[-3,2,7],/add 1.*multiply 8.*product 13/],[30,[4,3],/sum 49.*squaring 19/],
  [32,[21,-6,3],/shared ≈ 5/],[39,[4,2],/row 13.*rows 26/],
  [45,[5,3,2],/units 2.*units 17/],[49,[7,3,2,4],/Adults 14.*Students 12.*26/],
  [52,[6,2,5,17],/Left 17.*Right 17.*Balanced/]
]);

test("2.1 different algebra forms, comparison, balance and chapter return",async({page})=>{
  await page.goto(lettersDeck.path+"#show/full/24");
  const q=page.locator("article");
  await q.getByRole("textbox").fill("4x+7");
  await button(q,"Check").click();
  await expect(q.locator("[data-correct=false]")).toBeVisible();
  await q.getByRole("textbox").fill("28+4*x");
  await button(q,"Check").click();
  await expect(q.locator("[data-correct=true]")).toBeVisible();
  await button(page,"Chapter and lesson menu").click();
  await expect(page.getByRole("dialog")).toContainText("Chapter 2 · Making sense of algebra");
  await button(page,"Close").click();
  await page.goto(lettersDeck.path+"#show/full/1");
  const lab=page.locator("[data-lab]");
  await button(lab,"Open bags").click();
  await expect(lab.locator("svg[role=img] circle")).toHaveCount(32);
  await page.goto(lettersDeck.path+"#show/full/52");
  await lab.getByRole("slider").first().press("ArrowRight");
  await expect(lab.getByRole("slider").first()).toHaveValue("4");
  await page.goto(lettersDeck.path+"#contents");
  await page.getByRole("navigation",{name:"Chapters"}).getByRole("link",{name:"1 · Number"}).click();
  await expect(page).toHaveURL(new RegExp(lessonPath+"$"));
  await expect(page.getByRole("link",{name:"1.1 Different types of numbers"})).toBeVisible();
});

checkPublicRoute(reviewDeck,[
  ["number-classify",typesDeck],["number-factors",factorsDeck],["number-prime-products",primesDeck],
  ["powers-mixed",rootsDeck],["operations-signed",directedDeck],["operations-operation-order",orderDeck],
  ["estimation-appropriate-accuracy",roundingDeck]
],[
  [28,[-2,13,-10],/\+1.*\+3.*23/],[35,[17,13,9,3],/A 5/],[43,[4995,6,3],/0.00500/]
]);

test("1.R rotate a cube and revisit prime products without exposing a private route",async({page})=>{
  await page.goto(reviewDeck.path+"#show/60/21");
  const lab=page.locator("[data-lab]");
  const rotation=lab.getByRole("slider",{name:"Rotate"});
  await rotation.press("ArrowRight");
  await expect(rotation).toHaveValue("31");
  await lab.getByRole("slider",{name:"Layers"}).press("ArrowLeft");
  await expect(lab.getByRole("slider",{name:"Layers"})).toHaveValue("5");
  await page.goto(reviewDeck.path+"#show/60/14");
  const left=page.locator("article");
  await left.getByRole("textbox").fill("18*14");
  await button(left,"Check").click();
  await expect(left).toContainText("composite");
  await left.getByRole("textbox").fill("2^2*3^2*7");
  await button(left,"Check").click();
  await expect(left.locator("[data-correct=true]")).toHaveCount(1);
  await expect(page.locator('a[href*="presentations"]')).toHaveCount(0);
});

checkPublicRoute(roundingDeck,["estimation-rounding-places","estimation-significant-figures","estimation-estimate-calculations","estimation-appropriate-accuracy"],[
  [1,[8750,2],/8800.*halfway/],[9,[1005,3,2],/1.005.*1.01/],[19,[4050,5],/First digit 4.*0.01/],
  [27,[9996,3,3],/9.996.*10.0/],[42,[349,3,1],/Direct 0.3.*0.35.*0.4/],
  [49,[38.8,2.1,7.9],/40 × 2 ÷ 8 ≈ 10/],[59,[43,6,2],/groups 7.*needed 8.*7.17/]
]);

test("1.7 halfway controls, written accuracy and double rounding",async({page})=>{
  const lab=page.locator("[data-lab]"),left=page.locator("article");
  await page.goto(roundingDeck.path+"#show/full/1");
  await button(lab,"Halfway").click();
  await expect(lab.getByRole("slider").first()).toHaveValue("6850");
  await button(lab,"Just below").click();
  await expect(lab.getByRole("slider").first()).toHaveValue("6849");
  await page.goto(roundingDeck.path+"#show/full/14");
  await left.getByRole("textbox").fill("28");
  await button(left,"Check").click();
  await expect(left).toContainText("written accuracy");
  await left.getByRole("textbox").fill("28.0");
  await button(left,"Check").click();
  await expect(left.locator("[data-correct=true]")).toHaveCount(1);
  await page.goto(roundingDeck.path+"#show/full/42");
  await button(lab,"Compare paths").click();
  await expect(lab.locator("svg[role=img]")).toContainText("8.4");
  await expect(lab.locator("svg[role=img]")).toContainText("8.5");
});

checkPublicRoute(orderDeck,["operations-operation-order"],[
  [1,[15,4,3,1],/A 3.*B 33/],[13,[24,3,2,0],/A 16.*B 4/],[29,[12,4,8,8],/A cannot divide by zero/],
  [37,[5,2],/root 7.*border 29/],[61,[2,0,3,2],/Value 17/],[71,[3,4,2],/A -79.*B 83/],
  [87,[3,2,5,10],/A 34.*B 7/],[103,[2.4,1.6,0.8],/A 5.*B 22\/5/],
  [117,[21,4.95,5],/Estimate 20.*2079\/100/]
]);

test("1.6 select a branch, step through a reduction and change the four-fours signs",async({page})=>{
  const lab=page.locator("[data-lab]");
  await page.goto(orderDeck.path+"#show/full/6");
  await lab.getByRole("button",{name:/^Route B/}).click();
  await button(lab,"Next operation").click();
  await expect(lab).toContainText("15 − 4 = 11");
  await button(lab,"Next operation").click();
  await expect(lab).toContainText("(15 − 4) × 3 = 33");
  await expect(button(lab,"Next operation")).toBeDisabled();
  await button(lab,"Hide steps").click();
  await expect(lab).not.toContainText("= 33");
  await page.goto(orderDeck.path+"#show/full/61");
  await lab.getByRole("button",{name:/Sign 1 ·/}).click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Value 0");
  await button(lab,"Reset").click();
  await button(lab,"Check model").click();
  await expect(lab).toContainText("Value 1");
});

function checkPublicRoute(deck:typeof directedDeck,links:(string|[string,typeof deck])[],cases:[number,number[],RegExp][]){
  const {path,groups,section,hour,fullLesson}=deck;
  test(section+" reader links, unchanged practice identities and A4",async({page})=>{
    for(const link of links){
      const [key,source]=typeof link==="string"?[link,deck] as const:link;
      const id="igcse-0580-"+key,reader="/courses/maths4u-0580/topics/"+id;
      if(key.startsWith("money-")&&key.endsWith("-interest"))await page.addInitScript(()=>{
        Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async(text:string)=>{document.documentElement.dataset.testLink=text;}}});
      });
      await page.goto(reader+"#notes");
      await expect(page.getByRole("link",{name:source.name+" · Start 60 min lesson →",exact:true})).toHaveAttribute("href",source.path+"#"+source.anchor+"/60");
      const practiceKey=key.startsWith("tv-")?"M4U-0580-TV-"+key.slice(3):
        key.startsWith("af-")?"M4U-0580-AF-"+key.slice(3):
        key.startsWith("money-")?"M4U-0580-MNY-"+key.slice(6):
        key.startsWith("sets-")?"M4U-0580-SETS-"+key.slice(5):
        key.startsWith("sequences-")?"M4U-0580-SEQ-"+key.slice(10):
        key.startsWith("prob-")?"M4U-0580-PR-"+key.slice(5):
        key.startsWith("diff-")?"M4U-0580-DIF-"+key.slice(5):
        key.startsWith("calc-")?"M4U-0580-CALC-"+key.slice(5):
        key.startsWith("indices-")&&!key.startsWith("indices-ii-")?"M4U-0580-I1-"+key.slice(8):id;
      if(key.startsWith("money-")&&key.endsWith("-interest")){
        await button(page.locator("#practice"),"Copy link").first().click();
        await expect(page.locator("html")).toHaveAttribute("data-test-link",new RegExp("item=M4U-0580-MNY-"+key.slice(6)+"-P1-0#practice$"));
      }else await expect(page.locator("#practice [data-question-id]").first()).toHaveAttribute("data-question-id",practiceKey+(key.startsWith("statistics-")||key.startsWith("trigonometry-")||key.startsWith("functions-")?"-Q1":"-P1-0"));
      await page.goto(reader+(key.startsWith("number-")?"?view=number-summary":"?view=revision"));
      await expect(page.locator("article").first()).toBeVisible();
      const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
      expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
    }
  });
  test(section+" book, public theme, reading selection and timed route",async({page})=>{
    await page.goto(lessonPath);
    await page.getByLabel("Colour theme").selectOption("Linen");
    const chapter=chapterOf(section);
    if(chapter!=="1"){
      await page.getByRole("navigation",{name:"Chapters"}).getByRole("link",{name:chapter+" · "+chapters[chapter]}).click();
      await expect(page.getByRole("heading",{name:chapters[chapter],exact:true})).toBeVisible();
    }
    await page.getByRole("link",{name:section+" "+deck.name}).click();
    await expect(page).toHaveURL(new RegExp(path+"$"));
    await expect(page.getByRole("link",{name:section+" "+deck.name})).toHaveAttribute("aria-current","page");
    await expect(page.getByLabel("Colour theme")).toHaveValue("Linen");
    for(const [i,g] of groups.entries()){
      await page.getByRole("combobox",{name:"Section",exact:true}).selectOption(String(i));
      await expect(page.getByRole("link",{name:"Practice",exact:true})).toHaveAttribute("href",new RegExp("0580-"+g.reading+"#practice$"));
    }
    await button(page,"Start lesson →").click();
    await expect(page.locator("article")).toContainText(hour.length+" selected · "+fullLesson.length+" total");
    await button(page,"60 min plan").click();
    await expect(page.getByRole("dialog")).toContainText((60-groups.at(-1)!.min)+"–60 min");
    await button(page,"Close").click();
    await button(page,"Start lesson →").click();
    for(const n of hour){
      await expect(page.getByRole("heading",{level:1})).toHaveText(fullLesson[n-1].title);
      if(n===hour[1])await button(page,"Bookmark question").click();
      if(n<fullLesson.length)await button(page,"Next →").click();
    }
    await button(page,"Finish →").click();
    await button(page.getByRole("dialog"),"Retry exit").click();
    const exit=groups.at(-1)!.start;
    await expect(page).toHaveURL(new RegExp("show/60/"+exit+"$"));
    await page.goto(path+"#contents");
    await page.reload();
    await expect(page.getByText("Resume 60 min · Question "+exit,{exact:false})).toBeVisible();
    await button(page,"Saved (1)").click();
    await expect(button(page,"Bookmark question "+hour[1])).toHaveAttribute("aria-pressed","true");
  });
  test(section+" touchscreen, model guide, exact edits and reset",async({browser,baseURL})=>{
    const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:1366,height:768}});
    const p=await ctx.newPage(),errors:string[]=[];
    p.on("pageerror",e=>errors.push(e.message));
    const lab=p.locator("[data-lab]");
    for(const [n,values,expected] of cases){
      const q=fullLesson[n-1];
      await p.goto(path+"#show/full/"+n);
      await expect(lab).toHaveAttribute("data-lab",q.model);
      if(q.model==="ladder"){
        await button(lab,"Divide once").tap();
        await expect(lab.getByRole("slider",{name:"Divisions"})).toHaveValue(String(q.seed[1]+1));
        await button(lab,"Back one").tap();
      }else if(q.model==="powers"){
        await button(lab,"Remove a 2").tap();
        await expect(lab.getByRole("slider",{name:"Twos"})).toHaveValue(String(q.seed[0]-1));
        await button(lab,"Add a 2").tap();
      }else await expect(lab.locator("svg[role=img]").first()).toHaveAccessibleName(/.+/);
      await button(lab,"Lab guide").tap();
      await expect(p.getByRole("dialog")).toContainText("Explain");
      await button(p,"Close").tap();
      await button(lab,"Edit").tap();
      const fields=lab.getByRole("spinbutton");
      for(const [i,v] of values.entries())await fields.nth(i).fill(String(v));
      await button(lab,"Apply").tap();
      await button(lab,"Check model").tap();
      await expect(lab).toContainText(expected);
      await button(lab,"Reset").tap();
      for(const [i,v] of q.seed.entries())await expect(lab.getByRole("slider").nth(i)).toHaveValue(String(v));
      await expectWidth(p);
    }
    expect(errors).toEqual([]);
    await ctx.close();
  });
}

checkPublicRoute(directedDeck,["operations-signed","ordering-signed-values","time-clocks"],[
  [1,[-6,-12],/\+6.*above/],[8,[1.5,-4],/−5.5.*5.5/],[15,[3,-7,6],/\+2.*−1.*13/],
  [23,[5,9,4],/−4.*1 positive.*5 negative/],[29,[-12,-6,-3],/\+18.*09:00.*\+6/],
  [37,[-8,1,10,-6],/\+2.*18.*\+9, \+9, −16/],[45,[12,-25,26],/\+13.*\+1.*−13/],
  [52,[2,10,5.5,-3],/17:40, previous day/]
]);

test("1.4 reader links preserve all four practice routes and A4 sheets",async({page})=>{
  for(const key of powerReaders){
    const path="/courses/maths4u-0580/topics/igcse-0580-powers-"+key;
    await page.goto(path+"#notes");
    await expect(page.getByRole("link",{name:"Powers and roots · Start 60 min lesson →"})).toHaveAttribute("href",rootsDeck.path+"#show/60");
    await expect(page.locator("#practice [data-question-id]").first()).toHaveAttribute("data-question-id","igcse-0580-powers-"+key+"-P1-0");
    await page.goto(path+"?view=revision");
    await expect(page.locator("article").first()).toBeVisible();
    const pdf=(await page.pdf({format:"A4",preferCSSPageSize:true})).toString("latin1");
    expect([...pdf.matchAll(/\/Type\s*\/Page\b/g)]).toHaveLength(1);
  }
});

test("1.4 book, 60 minutes, section-specific links, resume and bookmarks above 99",async({page})=>{
  const {path,groups,hour,fullLesson}=rootsDeck;
  await page.goto(primesDeck.path);
  await page.getByLabel("Colour theme").selectOption("Linen");
  await page.getByRole("link",{name:"1.4 Powers and roots"}).click();
  await expect(page).toHaveURL(new RegExp(path+"$"));
  await expect(page.getByLabel("Colour theme")).toHaveValue("Linen");
  for(const [i,g] of groups.entries()){
    await page.getByRole("combobox",{name:"Section",exact:true}).selectOption(String(i));
    await expect(page.getByRole("link",{name:"Practice",exact:true})).toHaveAttribute("href",new RegExp("powers-"+g.reading+"#practice$"));
  }
  await button(page,"Start lesson →").click();
  await expect(page.locator("article")).toContainText("22 selected · 124 total");
  await button(page,"60 min plan").click();
  await expect(page.getByRole("dialog")).toContainText("54–60 min");
  await button(page,"Close").click();
  await button(page,"Start lesson →").click();
  for(const n of hour){
    await expect(page.getByRole("heading",{level:1})).toHaveText(fullLesson[n-1].title);
    if(n===103)await button(page,"Bookmark question").click();
    if(n<124)await button(page,"Next →").click();
  }
  await button(page,"Finish →").click();
  await button(page.getByRole("dialog"),"Retry exit").click();
  await expect(page).toHaveURL(/show\/60\/122$/);
  await page.goto(path+"#contents");
  await page.reload();
  await expect(page.getByText(/Resume 60 min · Question 122/)).toBeVisible();
  await button(page,"Saved (1)").click();
  await expect(button(page,"Bookmark question 103")).toHaveAttribute("aria-pressed","true");
  await page.getByText(fullLesson[102].title,{exact:false}).first().click();
  await expect(page).toHaveURL(/show\/60\/103$/);
});

test("1.4 touch edits, rotation, layers, odd borders, mirrors and exact fields",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:1366,height:768}});
  const p=await ctx.newPage(),errors:string[]=[];
  p.on("pageerror",e=>errors.push(e.message));
  const lab=p.locator("[data-lab]");
  const cases:[number,number[],RegExp][]=[
    [1,[9],/81 tiles/],[35,[64,7],/Next subtract 15/],[41,[22],/484.*palindrome/],
    [45,[5,3,45],/75 unit cubes/],[61,[5,2],/25.*-25/],[81,[9,100,2],/81\/10000/],
    [87,[3,4],/81/],[103,[72,2],/smallest multiplier is 2/],
    [110,[137,2,11],/Correct interval/],[118,[4,3,2],/22.*98/]
  ];
  for(const [n,values,expected] of cases){
    const q=rootsDeck.fullLesson[n-1];
    await p.goto(rootsDeck.path+"#show/60/"+n);
    await expect(lab).toHaveAttribute("data-lab",q.model);
    await button(lab,"Lab guide").tap();
    await expect(p.getByRole("dialog")).toContainText("Explain");
    await button(p,"Close").tap();
    await button(lab,"Edit").tap();
    const fields=lab.getByRole("spinbutton");
    for(const [i,v] of values.entries())await fields.nth(i).fill(String(v));
    await button(lab,"Apply").tap();
    await button(lab,"Check model").tap();
    await expect(lab.getByRole("status").last()).toHaveText(expected);
    if(n===35){
      await button(lab,"Subtract 15").tap();
      await expect(lab).toContainText("Reached zero");
    }
    if(n===45){
      const box=(await lab.locator("svg").first().boundingBox())!;
      const x=box.x+box.width/4,y=box.y+box.height/2;
      await p.mouse.move(x,y);await p.mouse.down();await p.mouse.move(x+90,y,{steps:8});await p.mouse.up();
      await expect(lab.getByRole("slider",{name:"Rotate"})).not.toHaveValue("45");
      await button(lab,"Fill cube").tap();
      await expect(lab).toContainText("125 unit cubes");
      await button(lab,"− Layer").tap();
      await expect(lab).toContainText("100 unit cubes");
    }
    if(n===81){
      await p.locator("article input").fill("9/100");
      await button(p.locator("article"),"Check").tap();
      await expect(p.locator("[data-correct=true]")).toHaveCount(1);
    }
    await button(lab,"Reset").tap();
    for(const [i,v] of q.seed.entries())await expect(lab.getByRole("slider").nth(i)).toHaveValue(String(v));
    await expectWidth(p);
  }
  expect(errors).toEqual([]);
  await ctx.close();
});

test("1.3 book, timed selection, product feedback and saved position",async({page})=>{
  const {path,fullLesson,hour}=primesDeck;
  await page.goto(factorsDeck.path);
  await page.getByLabel("Colour theme").selectOption("Lake");
  await page.getByRole("link",{name:"1.3 Prime numbers"}).click();
  await expect(page).toHaveURL(new RegExp(path+"$"));
  await expect(page.getByRole("heading",{name:"1.3 Prime numbers"})).toBeVisible();
  await expect(page.getByLabel("Colour theme")).toHaveValue("Lake");
  await button(page,"Start lesson →").click();
  await expect(page.locator("article")).toContainText("21 selected · 82 total");
  await button(page,"60 min plan").click();
  await expect(page.getByRole("dialog")).toContainText("54–60 min");
  await button(page,"Close").click();
  await button(page,"Start lesson →").click();
  for(const n of hour){
    await expect(page.getByRole("heading",{level:1})).toHaveText(fullLesson[n-1].title);
    if(n===26){
      const article=page.locator("article"),answer=article.getByRole("textbox");
      await button(page,"Bookmark question").click();
      await answer.fill("4×3×7");
      await button(article,"Check").click();
      await expect(article.locator("[data-correct=false]")).toContainText("4 is composite");
      await answer.fill("7 × 2² × 3");
      await button(article,"Check").click();
      await expect(article.locator("[data-correct=true]")).toBeVisible();
    }
    if(n<82)await button(page,"Next →").click();
  }
  await button(page,"Finish →").click();
  const dialog=page.getByRole("dialog");
  await expect(dialog).toContainText("1 correct from 1 attempted");
  await button(dialog,"Retry exit").click();
  await expect(page).toHaveURL(/show\/60\/80$/);
  await page.goto(path);
  await expect(page.getByText(/Resume 60 min · Question 80/)).toBeVisible();
  await button(page,"Saved (1)").click();
  await expect(button(page,"Bookmark question 26")).toHaveAttribute("aria-pressed","true");
});

test("1.3 touch, all eight models, prime grids and branching",async({browser,baseURL})=>{
  const ctx=await browser.newContext({baseURL,hasTouch:true,viewport:{width:1366,height:768}});
  const page=await ctx.newPage(),errors:string[]=[];
  page.on("pageerror",e=>errors.push(e.message));
  const lab=page.locator("[data-lab]");
  const cases:[number,number[],RegExp][]=[
    [9,[169,13],/13 × 13/],[11,[3,49],/survived so far/],[20,[4,5],/41 is prime/],
    [26,[84,7,5],/2 × 2 × 3 × 7/],[38,[126,4],/Complete/],[51,[2,3,0,2],/Multiply by 3/],
    [57,[72,90],/HCF = 18 · LCM = 360/],[77,[5364,12],/division is exact/]
  ];
  for(const [n,values,expected] of cases){
    const q=primesDeck.fullLesson[n-1];
    await page.goto(primesDeck.path+"#show/60/"+n);
    await expect(lab).toHaveAttribute("data-lab",q.model);
    await button(lab,"Lab guide").tap();
    await expect(page.getByRole("dialog")).toContainText("Explore");
    await button(page,"Close").tap();
    await button(lab,"Edit").tap();
    const inputs=lab.getByRole("spinbutton");
    for(const [i,v] of values.entries())await inputs.nth(i).fill(String(v));
    await button(lab,"Apply").tap();
    await button(lab,"Check model").tap();
    await expect(lab.getByRole("status").last()).toHaveText(expected);
    if(n===11){
      await button(lab,"Sieve through 7").tap();
      await expect(button(lab,"Inspect 49")).toHaveAttribute("data-state","new");
      await button(lab,"Inspect 97").tap();
      await button(lab,"Check model").tap();
      await expect(lab.getByRole("status").last()).toContainText("97 is prime");
    }
    if(n===26){
      await button(lab,"6 × 14").tap();
      await expect(lab.locator("svg circle")).toHaveCount(4);
      await expect(lab.locator("svg")).toContainText("14");
    }
    if(n===38){
      await button(lab,"Back one").tap();
      await expect(lab.getByRole("slider",{name:"Divisions"})).toHaveValue("3");
      await button(lab,"Divide once").tap();
    }
    if(n===51)await button(lab,"Add a 3").tap();
    if(n===77)await button(lab,"Divide by 9").tap();
    await button(lab,"Reset").tap();
    if(q.model==="sieve"){
      await expect(button(lab,"Start sieve")).toHaveAttribute("aria-pressed","true");
      await expect(button(lab,"Inspect 2")).toHaveAttribute("aria-pressed","true");
    }else for(const [i,v] of q.seed.entries())await expect(lab.getByRole("slider").nth(i)).toHaveValue(String(v));
    await expectWidth(page);
  }
  expect(errors).toEqual([]);
  await ctx.close();
});
