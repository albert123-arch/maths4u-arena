import {expect,test,type BrowserContext,type Locator,type Page} from "@playwright/test";
import {chapterOf,lessonBook,readingLinks,type Deck} from "../../src/lib/public-lesson";
import {integerSumsDeck} from "../../src/lib/public-s7-integer-sums-deck";
import {integerProductsDeck} from "../../src/lib/public-s7-integer-products-deck";
import {firstMultiplesDeck} from "../../src/lib/public-s7-first-multiples-deck";
import {sharedFactorsDeck} from "../../src/lib/public-s7-shared-factors-deck";
import {digitRulesDeck} from "../../src/lib/public-s7-digit-rules-deck";
import {buildingRootsDeck} from "../../src/lib/public-s7-building-roots-deck";
import {integersReviewDeck} from "../../src/lib/public-s7-integers-review-deck";
import {numberPropertiesDeck} from "../../src/lib/public-s7-number-properties-deck";
import {expressionWordsDeck} from "../../src/lib/public-s7-expression-words-deck";
import {formulaValuesDeck} from "../../src/lib/public-s7-formula-values-deck";
import {likeTermsDeck} from "../../src/lib/public-s7-like-terms-deck";
import {expandingBracketsDeck} from "../../src/lib/public-s7-expanding-brackets-deck";
import {equationStoriesDeck} from "../../src/lib/public-s7-equation-stories-deck";
import {openIntervalsDeck} from "../../src/lib/public-s7-open-intervals-deck";
import {expressionsReviewDeck} from "../../src/lib/public-s7-expressions-review-deck";
import {digitShiftsDeck} from "../../src/lib/public-s7-digit-shifts-deck";
import {roundingReadingsDeck} from "../../src/lib/public-s7-rounding-readings-deck";
import {placeRoundingReviewDeck} from "../../src/lib/public-s7-place-rounding-review-deck";
import {decimalOrderDeck} from "../../src/lib/public-s7-decimal-order-deck";
import {decimalSumsDeck} from "../../src/lib/public-s7-decimal-sums-deck";
import {decimalProductsDeck} from "../../src/lib/public-s7-decimal-products-deck";
import {decimalDivisionDeck} from "../../src/lib/public-s7-decimal-division-deck";
import {decimalStrategiesDeck} from "../../src/lib/public-s7-decimal-strategies-deck";
import {decimalsReviewDeck} from "../../src/lib/public-s7-decimals-review-deck";
import {oneFullTurnDeck} from "../../src/lib/public-s7-one-full-turn-deck";
import {crossingLinesDeck} from "../../src/lib/public-s7-crossing-lines-deck";
import {drawingQuadrilateralsDeck} from "../../src/lib/public-s7-drawing-quadrilaterals-deck";
import {anglesReviewDeck} from "../../src/lib/public-s7-angles-review-deck";
import {clockRectanglesDeck} from "../../src/lib/public-s7-clock-rectangles-deck";
import {investigationDeck} from "../../src/lib/public-s7-investigation-deck";
import {takingSamplesDeck} from "../../src/lib/public-s7-taking-samples-deck";
import {collectingReviewDeck} from "../../src/lib/public-s7-collecting-review-deck";
import {orderingFractionsDeck} from "../../src/lib/public-s7-ordering-fractions-deck";
import {mixedSumsDeck} from "../../src/lib/public-s7-mixed-sums-deck";
import {fractionProductsDeck} from "../../src/lib/public-s7-fraction-products-deck";
import {fractionDivisionDeck} from "../../src/lib/public-s7-fraction-division-deck";
import {fractionStrategiesDeck} from "../../src/lib/public-s7-fraction-strategies-deck";
import {fractionsReviewDeck} from "../../src/lib/public-s7-fractions-review-deck";
import {fractionAveragesDeck} from "../../src/lib/public-s7-fraction-averages-deck";
import {shapeSymmetryDeck} from "../../src/lib/public-s7-shape-symmetry-deck";
import {circlesPolygonsDeck} from "../../src/lib/public-s7-circles-polygons-deck";
import {recognisingCongruentDeck} from "../../src/lib/public-s7-recognising-congruent-shapes-deck";
import {threeDimensionalDeck} from "../../src/lib/public-s7-three-dimensional-shapes-deck";
import {shapesSymmetryReviewDeck} from "../../src/lib/public-s7-shapes-symmetry-review-deck";
import {generatingSequencesOneDeck} from "../../src/lib/public-s7-generating-sequences-one-deck";
import {generatingSequencesTwoDeck} from "../../src/lib/public-s7-generating-sequences-two-deck";
import {usingNthTermDeck} from "../../src/lib/public-s7-using-the-nth-term-deck";
import {simpleFunctionsDeck} from "../../src/lib/public-s7-representing-simple-functions-deck";
import {sequencesFunctionsReviewDeck} from "../../src/lib/public-s7-sequences-functions-review-deck";
import {moleGooseDeck} from "../../src/lib/public-s7-mole-and-goose-deck";
import {fractionPercentsDeck} from "../../src/lib/public-s7-fractions-decimals-percentages-deck";
import {extremePercentsDeck} from "../../src/lib/public-s7-percentages-large-and-small-deck";
import {percentagesReviewDeck} from "../../src/lib/public-s7-percentages-review-deck";
import {contextFunctionsDeck} from "../../src/lib/public-s7-functions-deck";
import {functionGraphsDeck} from "../../src/lib/public-s7-graphs-of-functions-deck";
import {axisParallelsDeck} from "../../src/lib/public-s7-lines-parallel-to-the-axes-deck";
import {graphStoriesDeck} from "../../src/lib/public-s7-interpreting-graphs-deck";
import {graphsReviewDeck} from "../../src/lib/public-s7-graphs-review-deck";
import {fourStepsDeck} from "../../src/lib/public-s7-four-steps-deck";
import {simplifyRatiosDeck} from "../../src/lib/public-s7-simplifying-ratios-deck";
import {ratioSharesDeck} from "../../src/lib/public-s7-sharing-in-a-ratio-deck";
import {unitRatesDeck} from "../../src/lib/public-s7-using-direct-proportion-deck";
import {ratioReviewDeck} from "../../src/lib/public-s7-ratio-and-proportion-review-deck";
import {chanceMarksDeck} from "../../src/lib/public-s7-the-probability-scale-deck";
import {exclusiveDeck} from "../../src/lib/public-s7-mutually-exclusive-outcomes-deck";
import {trialRecordsDeck} from "../../src/lib/public-s7-experimental-probabilities-deck";
import {probabilityReviewDeck} from "../../src/lib/public-s7-probability-review-deck";
import {floorPlansDeck} from "../../src/lib/public-s7-maps-and-plans-deck";
import {pointDistancesDeck} from "../../src/lib/public-s7-the-distance-between-two-points-deck";
import {slideShapesDeck} from "../../src/lib/public-s7-translating-2d-shapes-deck";
import {axisMirrorDeck} from "../../src/lib/public-s7-reflecting-shapes-deck";
import {turnShapesDeck} from "../../src/lib/public-s7-rotating-shapes-deck";
import {scaleShapesDeck} from "../../src/lib/public-s7-enlarging-shapes-deck";
import {positionReviewDeck} from "../../src/lib/public-s7-position-and-transformation-review-deck";
import {areaUnitsDeck} from "../../src/lib/public-s7-converting-between-units-for-area-deck";
import {hectaresDeck} from "../../src/lib/public-s7-using-hectares-deck";
import {triangleMeasureDeck} from "../../src/lib/public-s7-the-area-of-a-triangle-deck";
import {volumeLayersDeck} from "../../src/lib/public-s7-calculating-the-volume-of-cubes-and-cuboids-deck";
import {netFacesDeck} from "../../src/lib/public-s7-calculating-the-surface-area-of-cubes-and-cuboids-deck";
import {measureReviewDeck} from "../../src/lib/public-s7-shapes-area-and-volume-review-deck";
import {removingCubesDeck} from "../../src/lib/public-s7-removing-cubes-deck";
import {twoWayTablesDeck} from "../../src/lib/public-s7-two-way-tables-deck";
import {pairedChartsDeck} from "../../src/lib/public-s7-dual-and-compound-bar-charts-deck";
import {wafflePieDeck} from "../../src/lib/public-s7-pie-charts-and-waffle-diagrams-deck";
import {postersDeck} from "../../src/lib/public-s7-infographics-deck";
import {representDataDeck} from "../../src/lib/public-s7-representing-data-deck";
import {usingStatisticsDeck} from "../../src/lib/public-s7-using-statistics-deck";
import {resultsReviewDeck} from "../../src/lib/public-s7-interpreting-results-review-deck";
import {stageEightFactorsDeck} from "../../src/lib/public-s8-factors-multiples-and-primes-deck";
import {signedOperationsDeck} from "../../src/lib/public-s8-multiplying-and-dividing-integers-deck";
import {rootsAndSetsDeck} from "../../src/lib/public-s8-square-roots-and-cube-roots-deck";
import {indexPatternsDeck} from "../../src/lib/public-s8-indices-deck";
import {integerCheckpointDeck} from "../../src/lib/public-s8-integers-review-deck";
import {buildExpressionsDeck} from "../../src/lib/public-s8-constructing-expressions-deck";
import {applyFormulaeDeck} from "../../src/lib/public-s8-using-expressions-and-formulae-deck";
import {expandTermsDeck} from "../../src/lib/public-s8-expanding-brackets-deck";
import {commonTermsDeck} from "../../src/lib/public-s8-factorising-deck";
import {formEquationsDeck} from "../../src/lib/public-s8-constructing-and-solving-equations-deck";
import {inequalitySetsDeck} from "../../src/lib/public-s8-inequalities-deck";
import {algebraCheckpointDeck} from "../../src/lib/public-s8-expressions-formulae-and-equations-review-deck";
import {algebraChainsDeck} from "../../src/lib/public-s8-algebra-chains-deck";
import {tenthsAndHundredthsDeck} from "../../src/lib/public-s8-multiplying-and-dividing-by-tenths-and-hundredths-deck";
import {significantRoundingDeck} from "../../src/lib/public-s8-rounding-deck";
import {scalesReviewDeck} from "../../src/lib/public-s8-place-value-and-rounding-review-deck";
import {compareQuantitiesDeck} from "../../src/lib/public-s8-ordering-decimals-deck";
import {scaledProductsDeck} from "../../src/lib/public-s8-multiplying-decimals-deck";
import {equivalentDivisionsDeck} from "../../src/lib/public-s8-dividing-by-decimals-deck";
import {efficientDecimalsDeck} from "../../src/lib/public-s8-making-decimal-calculations-easier-deck";
import {decimalCheckpointDeck} from "../../src/lib/public-s8-decimals-review-deck";
import {diamondDecimalsDeck} from "../../src/lib/public-s8-diamond-decimals-deck";
import {parallelAnglesDeck} from "../../src/lib/public-s8-parallel-lines-deck";
import {triangleTurnsDeck} from "../../src/lib/public-s8-the-exterior-angle-of-a-triangle-deck";
import {draftTrianglesDeck} from "../../src/lib/public-s8-constructions-deck";
import {angleReview8Deck} from "../../src/lib/public-s8-angles-and-constructions-review-deck";
import {planCollectionDeck} from "../../src/lib/public-s8-data-collection-deck";
import {sampleChoicesDeck} from "../../src/lib/public-s8-sampling-deck";
import {sampleReviewDeck} from "../../src/lib/public-s8-collecting-data-review-deck";
import {cycleDigitsDeck} from "../../src/lib/public-s8-fractions-and-recurring-decimals-deck";
import {lineOrderingDeck} from "../../src/lib/public-s8-ordering-fractions-deck";
import {mixedDifferencesDeck} from "../../src/lib/public-s8-subtracting-mixed-numbers-deck";
import {scaleMixedDeck} from "../../src/lib/public-s8-multiplying-an-integer-by-a-mixed-number-deck";
import {countFractionGroupsDeck} from "../../src/lib/public-s8-dividing-an-integer-by-a-fraction-deck";
import {fractionStrategies8Deck} from "../../src/lib/public-s8-making-fraction-calculations-easier-deck";
import {fractionReview8Deck} from "../../src/lib/public-s8-fractions-review-deck";
import {polygonFamilies8Deck} from "../../src/lib/public-s8-quadrilaterals-and-polygons-deck";
import {unrollCircle8Deck} from "../../src/lib/public-s8-the-circumference-of-a-circle-deck";
import {solidViews8Deck} from "../../src/lib/public-s8-3d-shapes-deck";
import {shapeReview8Deck} from "../../src/lib/public-s8-shapes-and-symmetry-review-deck";
import {tileProject8Deck} from "../../src/lib/public-s8-quadrilateral-tiling-deck";
import {sequenceSteps8Deck} from "../../src/lib/public-s8-generating-sequences-deck";
import {spatialRules8Deck} from "../../src/lib/public-s8-finding-rules-for-sequences-deck";
import {nthRules8Deck} from "../../src/lib/public-s8-using-the-nth-term-deck";
import {simpleFunctions8Deck} from "../../src/lib/public-s8-representing-simple-functions-deck";
import {sequenceReview8Deck} from "../../src/lib/public-s8-sequences-and-functions-review-deck";
import {percentChanges8Deck} from "../../src/lib/public-s8-percentage-increases-and-decreases-deck";
import {multiplier8Deck} from "../../src/lib/public-s8-using-a-multiplier-deck";
import {percentReview8Deck} from "../../src/lib/public-s8-percentages-review-deck";
import {contextFunctions8Deck} from "../../src/lib/public-s8-functions-deck";
import {plotting8Deck} from "../../src/lib/public-s8-plotting-graphs-deck";
import {gradient8Deck} from "../../src/lib/public-s8-gradient-and-intercept-deck";
import {interpretGraphs8Deck} from "../../src/lib/public-s8-interpreting-graphs-deck";
import {graphReview8Deck} from "../../src/lib/public-s8-graphs-review-deck";
import {lineProject8Deck} from "../../src/lib/public-s8-straight-line-mix-up-deck";
import {simplifyRatios8Deck} from "../../src/lib/public-s8-simplifying-ratios-deck";
import {shareRatios8Deck} from "../../src/lib/public-s8-sharing-in-a-ratio-deck";
import {ratioDirect8Deck} from "../../src/lib/public-s8-ratio-and-direct-proportion-deck";
import {ratioReview8Deck} from "../../src/lib/public-s8-ratio-and-proportion-review-deck";
import {calculateProbabilities8Deck} from "../../src/lib/public-s8-calculating-probabilities-deck";
import {experimentalProb8Deck} from "../../src/lib/public-s8-experimental-and-theoretical-probabilities-deck";
import {probabilityReview8Deck} from "../../src/lib/public-s8-probability-review-deck";
import {highFives8Deck} from "../../src/lib/public-s8-high-fives-deck";
import {bearingsStage8Deck} from "../../src/lib/public-s8-bearings-deck";
import {midpointSegment8Deck} from "../../src/lib/public-s8-the-midpoint-of-a-line-segment-deck";
import {translateShapes8Deck} from "../../src/lib/public-s8-translating-2d-shapes-deck";
import {reflecting8Deck} from "../../src/lib/public-s8-reflecting-shapes-deck";
import {rotating8Deck} from "../../src/lib/public-s8-rotating-shapes-deck";
import {enlargeShapes8Deck} from "../../src/lib/public-s8-enlarging-shapes-deck";
import {positionReview8Deck} from "../../src/lib/public-s8-position-and-transformation-review-deck";
import {distanceUnits8Deck} from "../../src/lib/public-s8-converting-between-miles-and-kilometres-deck";
import {areaTrapezium8Deck} from "../../src/lib/public-s8-the-area-of-a-parallelogram-and-a-trapezium-deck";
import {triangularVolume8Deck} from "../../src/lib/public-s8-calculating-the-volume-of-triangular-prisms-deck";
import {prismSurfaces8Deck} from "../../src/lib/public-s8-calculating-the-surface-area-of-triangular-prisms-and-pyramids-deck";
import {distanceReview8Deck} from "../../src/lib/public-s8-distance-area-and-volume-review-deck";
import {biggestCuboid8Deck} from "../../src/lib/public-s8-biggest-cuboid-deck";
import {frequencyDiagrams8Deck} from "../../src/lib/public-s8-interpreting-and-drawing-frequency-diagrams-deck";
import {timeSeries8Deck} from "../../src/lib/public-s8-time-series-graphs-deck";
import {stemLeaves8Deck} from "../../src/lib/public-s8-stem-and-leaf-diagrams-deck";
import {pieCharts8Deck} from "../../src/lib/public-s8-pie-charts-deck";
import {dataDisplays8Deck} from "../../src/lib/public-s8-representing-data-deck";
import {usingStats8Deck} from "../../src/lib/public-s8-using-statistics-deck";
import {resultsReview8Deck} from "../../src/lib/public-s8-interpreting-and-discussing-results-review-deck";
import {stageNineIndicesDeck} from "../../src/lib/public-s9-indices-deck";
import {standardForm9Deck} from "../../src/lib/public-s9-standard-form-deck";
import {smallNumbers9Deck} from "../../src/lib/public-s9-small-numbers-deck";
import {squaresOnRight9Deck} from "../../src/lib/public-s9-squares-on-a-right-triangle-deck";
import {hypotenuse9Deck} from "../../src/lib/public-s9-the-hypotenuse-deck";
import {shorterSide9Deck} from "../../src/lib/public-s9-a-shorter-side-deck";
import {linkedTriangles9Deck} from "../../src/lib/public-s9-linked-triangles-deck";
import {dataSampling9Deck} from "../../src/lib/public-s9-data-collection-and-sampling-deck";
import {investigation9Deck} from "../../src/lib/public-s9-choose-one-investigation-deck";
import {circumference9Deck} from "../../src/lib/public-s9-circumference-of-a-circle-deck";
import {circleArea9Deck} from "../../src/lib/public-s9-area-of-a-circle-deck";
import {discsFrames9Deck} from "../../src/lib/public-s9-discs-frames-and-rings-deck";
import {order9Deck} from "../../src/lib/public-s9-order-of-operations-deck";
import {bracketsBars9Deck} from "../../src/lib/public-s9-brackets-fraction-bars-and-substitution-deck";
import {distances9Deck} from "../../src/lib/public-s9-large-and-small-distances-deck";
import {massCapacity9Deck} from "../../src/lib/public-s9-units-for-mass-and-capacity-deck";
import {digitalStorage9Deck} from "../../src/lib/public-s9-digital-storage-deck";
import {interpretResults9Deck} from "../../src/lib/public-s9-interpreting-and-discussing-results-deck";
import {stemsPolygons9Deck} from "../../src/lib/public-s9-stem-and-leaf-diagrams-and-frequency-polygons-deck";
import {chooseDisplay9Deck} from "../../src/lib/public-s9-choosing-a-representation-deck";
import {prismVolume9Deck} from "../../src/lib/public-s9-volume-of-a-prism-deck";
import {prismArea9Deck} from "../../src/lib/public-s9-surface-area-of-a-prism-deck";
import {pendants9Deck} from "../../src/lib/public-s9-pendant-design-and-plane-symmetry-deck";
import {rationalTypes9Deck} from "../../src/lib/public-s9-rational-and-irrational-numbers-deck";
import {exclusive9Deck} from "../../src/lib/public-s9-mutually-exclusive-events-deck";
import {sectionOne9Deck} from "../../src/lib/public-s9-section-1-review-deck";
import {limits9Deck} from "../../src/lib/public-s9-upper-and-lower-limits-deck";
import {powerScale9Deck} from "../../src/lib/public-s9-multiplying-and-dividing-by-powers-of-10-deck";
import {furtherDecimal9Deck} from "../../src/lib/public-s9-further-multiplication-and-division-deck";
import {grouped9Deck} from "../../src/lib/public-s9-analysing-and-comparing-grouped-data-deck";
import {graphNews9Deck} from "../../src/lib/public-s9-interpreting-graphs-and-fake-news-deck";
import {mirrorPlanes9Deck} from "../../src/lib/public-s9-symmetry-in-three-dimensions-deck";
import {enlargeFrom9Deck} from "../../src/lib/public-s9-enlargement-deck";
import {routes9Deck} from "../../src/lib/public-s9-combinations-of-transformations-deck";
import {describeMoves9Deck} from "../../src/lib/public-s9-describing-transformations-deck";
import {termination9Deck} from "../../src/lib/public-s9-recurring-and-terminating-decimals-deck";
import {sumPaths9Deck} from "../../src/lib/public-s9-addition-and-subtraction-deck";
import {inverse9Deck} from "../../src/lib/public-s9-multiplication-and-division-deck";
import {expandAreas9Deck} from "../../src/lib/public-s9-expanding-the-product-of-two-algebraic-expressions-deck";
import {inspect9Deck} from "../../src/lib/public-s9-expanding-by-inspection-deck";
import {monomials9Deck} from "../../src/lib/public-s9-simplifying-algebraic-expressions-deck";
import {cancel9Deck} from "../../src/lib/public-s9-simplifying-algebraic-fractions-deck";
import {combined9Deck} from "../../src/lib/public-s9-independent-and-combined-events-deck";
import {arcs9Deck} from "../../src/lib/public-s9-constructions-deck";
import {walk9Deck} from "../../src/lib/public-s9-polygons-deck";
import {angleChain9Deck} from "../../src/lib/public-s9-angle-relationships-and-polygons-deck";
import {modelWords9Deck} from "../../src/lib/public-s9-algebraic-expressions-deck";
import {reverse9Deck} from "../../src/lib/public-s9-formulae-deck";
import {trials9Deck} from "../../src/lib/public-s9-expected-and-relative-frequencies-deck";
import {divide9Deck} from "../../src/lib/public-s9-equations-deck";
import {bounds9Deck} from "../../src/lib/public-s9-inequalities-deck";
import {sectionTwo9Deck} from "../../src/lib/public-s9-section-2-review-deck";
import {step9Deck} from "../../src/lib/public-s9-term-to-term-rules-deck";
import {position9Deck} from "../../src/lib/public-s9-the-nth-term-deck";
import {patterns9Deck} from "../../src/lib/public-s9-non-linear-sequences-deck";
import {compound9Deck} from "../../src/lib/public-s9-compound-percentages-deck";
import {scaleArea9Deck} from "../../src/lib/public-s9-scale-and-area-factors-of-enlargement-deck";
import {inputs9Deck} from "../../src/lib/public-s9-inputs-and-outputs-deck";
import {pairs9Deck} from "../../src/lib/public-s9-linear-functions-deck";
import {segments9Deck} from "../../src/lib/public-s9-line-segments-deck";
import {estimate9Deck} from "../../src/lib/public-s9-surds-deck";
import {plotLine9Deck} from "../../src/lib/public-s9-plotting-functions-deck";
import {lineRule9Deck} from "../../src/lib/public-s9-deducing-equations-from-graphs-deck";
import {crossing9Deck} from "../../src/lib/public-s9-solving-simultaneous-equations-graphically-deck";
import {lens9Deck} from "../../src/lib/public-s9-approximate-solutions-deck";
import {rowOps9Deck} from "../../src/lib/public-s9-solving-simultaneous-equations-algebraically-deck";
import {scaledRows9Deck} from "../../src/lib/public-s9-harder-cases-deck";
import {fix9Deck} from "../../src/lib/public-s9-bearings-and-distances-deck";
import {ratio9Deck} from "../../src/lib/public-s9-ratio-deck";
import {backRatio9Deck} from "../../src/lib/public-s9-working-backwards-with-ratios-deck";
import {directRate9Deck} from "../../src/lib/public-s9-direct-proportion-deck";
import {fixedWork9Deck} from "../../src/lib/public-s9-inverse-proportion-deck";
import {travel9Deck} from "../../src/lib/public-s9-travel-graphs-deck";
import {realGraphs9Deck} from "../../src/lib/public-s9-graphs-in-real-life-contexts-deck";
import {sectionThree9Deck} from "../../src/lib/public-s9-section-3-review-deck";
import {primeList} from "../../src/lib/public-prime-tools";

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

const firstPracticeTitle:Record<string,string>={
  "lower-0862-s9-compound-rates":"Read a rate from a distance graph",
  "lower-0862-s9-ratio-models":"Share a total in parts",
  "lower-0862-s9-linear-systems":"Match both conditions",
  "lower-0862-s9-draw-and-read-lines":"Build a table for an implicit line",
  "lower-0862-s9-inputs-and-rules":"Use a rule in the forward direction",
  "lower-0862-s9-compound-percentages":"Use the new amount for the second percentage",
  "lower-0862-s9-sequencing":"Find the nth term of a linear sequence",
  "lower-0862-s9-expected-frequency":"Predict the number of successes",
  "lower-0862-s9-formulae":"Reverse a formula",
  "lower-0862-s9-polygons-angles":"Find an interior angle sum",
  "lower-0862-s9-bearings-construction":"Reverse a bearing",
  "lower-0862-s9-mixed-calculations":"Compute a mixed calculation",
  "lower-0862-s9-fraction-sums":"Predict a decimal pattern",
  "lower-0862-s9-rigid-moves":"Divide a line segment",
  "lower-0862-s9-scale-and-area":"Scale distances from a centre",
  "lower-0862-s9-equations-limits":"Set up a booking equation",
  "lower-0862-s9-outcomes":"Add mutually exclusive outcomes",
  "lower-0862-s9-number-types":"Classify the number",
  "lower-0862-s9-surface-symmetry":"Count opposing faces",
  "lower-0862-s9-chart-choices":"Read changes over time",
  "lower-0862-s9-categorical-displays":"Count data that belongs to two groups",
  "lower-0862-s9-compare-and-question":"Compare representative values",
  "lower-0862-s9-products-and-decimals":"Cancel before multiplying",
  "lower-0862-s9-circles-compound":"Walk around a circular track",
  "lower-0862-s9-data-collection":"Choose the kind of data",
  "lower-0862-s9-pythagoras":"Find the direct distance",
  "lower-0862-s9-standard-form":"Shift the place values",
  "lower-0862-s9-indices":"Count the factors",
  "lower-0862-s9-expressions":"Evaluate in the right order",
  "lower-0862-s9-units-volume":"Change units before comparing",
  "lower-0862-s8-tables-charts":"Organise overlapping club choices",
  "lower-0862-s8-data-graphs":"Read grouped measurements",
  "lower-0862-s8-compare-data":"Find the mean using counts",
  "lower-0862-s8-rotations-enlargements":"Turn a point around a fixed centre",
  "lower-0862-s8-translations-reflections":"Translate a point and preserve its distances",
  "lower-0862-s8-area-distance":"Finding the area of a sloping panel",
  "lower-0862-s8-probability-models":"Find a complementary probability",
  "lower-0862-s8-ratio-proportion":"Comparing lengths in different units",
  "lower-0862-s8-straight-lines":"Calculate rise per step across",
  "lower-0862-s8-sequences":"Continue an increasing fractional sequence",
  "lower-0862-s8-linear-functions":"Find the input of a function",
  "lower-0862-s8-polygons-circles":"Identify a quadrilateral",
  "lower-0862-s8-solids":"Count a prism’s faces, edges and vertices",
  "lower-0862-s8-fraction-calculations":"An exact fraction for a repeating decimal",
  "lower-0862-s8-sampling":"Decide which type of data to collect",
  "lower-0862-s8-angles-bearings":"Follow a transversal across parallel lines",
  "lower-0862-s8-constructions-midpoints":"Find the midpoint of a segment",
  "lower-0862-s8-decimals-percentages":"Find a decimal product",
  "lower-0862-s8-place-value-rounding":"Dividing by a small decimal",
  "lower-0862-s8-equations-intervals":"Two plans cost the same",
  "lower-0862-s8-factors-multiples":"Making identical activity packs",
  "lower-0862-s8-integer-calculations":"Signed movements",
  "lower-0862-s8-expressions":"Collecting terms with matching powers",
};

function checkLower(deck:Deck,edits:[number,number[],RegExp][]){
  if(!("stage" in deck))throw new Error("Lower Secondary lesson expected");
  const {stage,section,path,fullLesson,hour,groups,name}=deck;
  const title="Stage "+stage+" "+section+" ",book=lessonBook(deck);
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
        const vals=q.format==="product"?[primeList(Number(q.answer)).join("*")]:q.answer.split(",");
        for(const [i,v] of vals.entries())await inputs.nth(i).fill(v);
      }
      await check.click();
      await expect(article.locator("[data-correct=true]")).toHaveCount(1);
      if(q.n<groups.at(-1)!.start)await article.locator("summary").first().click();
      await button(lab,"Check model").click();
      await expect(button(lab,"Hide result")).toBeVisible();
      await button(page,"All").click();
      await expect(article.locator("[data-working] p")).toHaveCount(q.steps.length);
      await fits(page);
      if(q.n<fullLesson.length)await button(page,"Next →").click();
    }
    await button(page,"Finish →").click();
    await expect(page.getByRole("dialog")).toContainText(fullLesson.length+" correct from "+fullLesson.length+" attempted");
    expect(errors).toEqual([]);
  });

  test(title+"reader, practice and A4",async({page})=>{
    for(const reader of new Set(groups.map(g=>readingLinks(deck,g).reader))){
      await page.goto(reader+"#notes");
      await expect(page.getByRole("link",{name:name+" · Start 60 min lesson →",exact:true})).toHaveAttribute("href",path+"#show/60");
      const first=page.locator("#practice [data-question-id]").first();
      const topic=reader.split("/").at(-1);
      // This reader opens with its original interactive rotation question.
      const expected=topic==="lower-0862-s7-transformations"?"s7-rotation-quarter-turn":new RegExp("^"+topic+"-P");
      // The Stage 8 practice template identifies the opening task by its heading.
      const firstTitle=topic?firstPracticeTitle[topic]:undefined;

      if(firstTitle)await expect(page.locator("#practice h3").first()).toHaveText(firstTitle);
      else await expect(first).toHaveAttribute("data-question-id",expected);
      await page.goto(reader+"?view=revision");
      await expect(page.locator("article").first()).toBeVisible();
      const pdf=await page.pdf({format:"A4",preferCSSPageSize:true});
      expect(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
    }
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
    await expect(page.locator("main")).toContainText("Stage "+stage);
    await expect(page.locator("main")).not.toContainText("0580");
    for(const [i,g] of groups.entries()){
      await page.getByRole("combobox",{name:"Section",exact:true}).selectOption(String(i));
      await expect(page.getByRole("link",{name:"Practice",exact:true})).toHaveAttribute("href",readingLinks(deck,g).reader+"#practice");
    }
    await button(page,"Start lesson →").click();
    await expect(page.locator("article")).toContainText(hour.length+" selected · "+fullLesson.length+" total");
    await button(page,"60 min plan").click();
    await expect(page.getByRole("dialog")).toContainText((60-groups.at(-1)!.min)+"–60");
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
      await button(lab,"Edit").tap();
      const fields=lab.getByRole("spinbutton");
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

checkLower(integerSumsDeck,[
  [1,[-6,-9,1,1],/Start -6 · move \+9 · finish 3/],
  [5,[-4,7,1],/Change −11 °C · gap 11 °C/],
  [41,[-4,-2,-2,5],/Right sum = -4 · Middle row -6 and -4 · top -10/]
]);

checkLower(integerProductsDeck,[
  [1,[-8,6,1],/Displacement -48 · distance 48/],
  [3,[-12,9,0],/Total -108 · -108 ÷ 9 = -12/],
  [40,[7,1],/Centre 7 · clockwise totals 14, 21, 28, 42/],
  [44,[-4,3,2,7,1],/Top, right, bottom, left · -12, 6, 14, -28/]
]);

checkLower(firstMultiplesDeck,[
  [4,[8,10,80],/Test 80 · both lists · LCM 40/],
  [21,[3,5,8,60],/First shared positive time 120 · not all three/]
]);

checkLower(sharedFactorsDeck,[
  [3,[42,70,9],/All common factors · 1, 2, 7, 14 · HCF 14/],
  [20,[36,45,9],/Longest exact cut length 9 · 9 pieces in total/],
  [21,[20,32,4],/Per group · 5 of A and 8 of B/]
]);

checkLower(digitRulesDeck,[
  [1,[316,4,9,1],/Digit sum 10 · remainders 0 and 1/],
  [31,[4,6,8,1,12],/Remainder 0 · possible digits 0, 6/],
  [57,[5,1,6,1,9],/Remainder 3 · possible digits 7/]
]);

checkLower(buildingRootsDeck,[
  [20,[4,3,120],/48 unit cubes[.] 16 more fill/],
  [31,[1,90,50,2],/B is opposite D/],
  [57,[6,3],/343 − 216 = 127/],
  [63,[7,1],/New band 343 · side 28 · total 784/]
]);

checkLower(integersReviewDeck,[
  [1,[-47,25,0,1],/Start -47 · move \+25 · finish -22/],
  [11,[4,6,8,24],/First shared positive time 24 · all three flash/],
  [14,[5,4,63],/100 unit cubes[.] 25 more fill/],
  [18,[3,3,6,1,12],/possible digits 3, 9/]
]);

checkLower(numberPropertiesDeck,[
  [1,[5,6,1],/Cell 5 · F fits · 9 is square, 25 is square/],
  [3,[9,7,1],/Cell 9 · G fits · Sum 126 · digit sum 9/],
  [4,[4,4,0],/Cell 4 · D fits · Difference 8/]
]);

checkLower(expressionWordsDeck,[
  [10,[7,3,5,1,1],/After step 1 · 12 · output 36/],
  [42,[9,8,1],/Base 7 cm · Scalene/],
  [50,[8,6,3,2,1],/After step 1 · 11 · output 11\/6/],
  [68,[7,3,2,1,5],/A 23 · B 12 · A minus B 11/]
]);

checkLower(formulaValuesDeck,[
  [1,[11,8,1],/Area 88 square units · perimeter 38 units/],
  [3,[72,8,3,1],/T = 72 ÷ 8 = 9/],
  [28,[175,65,2,3,1],/Total 545 cents · \$5[.]45/]
]);

checkLower(likeTermsDeck,[
  [31,[3,-2,5,1,6],/Middle 3x−2y and 5x−2y · top 8x−4y/],
  [38,[5,-3,4,0,1],/Collected · 2xy\+4x/],
  [62,[3,4,1,2,1],/Combined term · x\/4/]
]);

checkLower(expandingBracketsDeck,[
  [1,[4,3,-2,2],/Expanded · 12x−8/],
  [9,[3,2,5,6,9,0],/Different here · check both products/],
  [52,[45,7,1],/Base pair 104° · top 76°/]
]);

checkLower(equationStoriesDeck,[
  [43,[3,7,34,9],/34 cm · exact fit/],
  [47,[12,6,24],/Cannot form a triangle/],
  [59,[19,3,1],/Pair 3 gives x = 6 · 6 whole-number solutions/]
]);

checkLower(openIntervalsDeck,[
  [1,[-3,1,-2.5,2],/x > -3 · -2.5 is inside/],
  [4,[2,1,2],/At 2 · equation only/],
  [26,[-3.5,0,1],/From the open end · -4, -5, -6/]
]);

checkLower(expressionsReviewDeck,[
  [1,[2,3,6,4,1],/After step 1 · 6 · output 0/],
  [8,[17,4,1,0],/T = 17 − 4 = 13/],
  [14,[2,3,2,1,0],/top 4x\+6y/],
  [16,[3,4,-7,12,-21,2],/Both products match/],
  [23,[5,7,52,9],/52 cm · exact fit/],
  [29,[3,0,1],/From the open end · 2, 1, 0/]
]);

checkLower(digitShiftsDeck,[
  [1,[402,2,3,0],/4.02 × 1000 = 4020/],
  [19,[37,2,1,2],/0.37 → 3.7 → 37/],
  [30,[5,1],/5 factors · 100000/],
  [86,[7,3,6],/Divide by 1000000 · 0.000000007/],
  [101,[7,3,3,0],/0.007 km = 7000 mm/]
]);

checkLower(roundingReadingsDeck,[
  [13,[56,1,5],/5.65 becomes 5.7 · outside/],
  [15,[39,1,50],/3.950 rounds to 4.0/],
  [35,[1,8,2],/1 ÷ 8 rounds to 0.13/],
  [41,[1600,6,1],/2.67 each · 2¢ over/]
]);

checkLower(placeRoundingReviewDeck,[
  [1,[4,1],/4 factors · 10000/],
  [4,[3,0,3,2],/3 → 3000 → 3000000/],
  [7,[79,3,4,0],/0.079 × 10000 = 790/],
  [11,[615,3,3,2],/0.615 km = 615 m/],
  [14,[899,2,50],/8.9950 rounds to 9.00/],
  [15,[47,1,5],/4.75 becomes 4.8 · outside/]
]);

checkLower(decimalOrderDeck,[
  [1,[72,2,702,3,1],/0.720 > 0.702/],
  [14,[12,1,345,2,1,1],/Result · -2.25/],
  [18,[35,2,8,1],/0.35 × 8 = 2.80/],
  [49,[30,37,2,0,7],/0.37 = 0.37/],
  [69,[436,438,437],/Inside · 1 thousandth mark/]
]);

checkLower(decimalSumsDeck,[
  [1,[1675,598,1,1],/Correction \+0.02 · result 10.77/],
  [38,[345,280,1],/Total 6.25 · gap 0.65/],
  [42,[-125,-350,1,1],/Move \+3.50 · finish 2.25/]
]);

checkLower(decimalProductsDeck,[
  [1,[327,3,4,1],/1308 ÷ 1000 = 1.308/],
  [26,[435,2,24,4],/Sum of cells · 104.40/],
  [36,[5,3,280,2],/17 kits · \$47.60/]
]);

checkLower(decimalDivisionDeck,[
  [1,[648,2,6,3],/6.48 ÷ 6 = 1.08/],
  [25,[168,2,7,24,2],/Product 1.68 · exact match/],
  [27,[13,97,7],/Digit 7 · remainder 6/],
  [46,[2,1,6,4,4],/21.64 ÷ 4 · 5.4 to 1 d.p./]
]);

checkLower(decimalStrategiesDeck,[
  [1,[125,8,2,0],/Both equal 20.00/],
  [3,[635,19,1],/Exact product 120.65/],
  [37,[2750,1425,850,6,2,4],/637.50 m needed · \$148 · 12.50 m spare/]
]);

checkLower(decimalsReviewDeck,[
  [1,[605,3,6,1,1],/0.605 > 0.600/],
  [2,[1236,499,0,1],/Correction −0.01 · result 17.35/],
  [12,[615,2,24,4],/Sum of cells · 147.60/],
  [14,[13,85,6],/Digit 6 · remainder 7/],
  [19,[630,9,3,1],/Both equal 7\/10/]
]);

checkLower(oneFullTurnDeck,[
  [1,[225,1,0],/225° · reflex/],
  [6,[1,25,68,0,3,1],/Remaining 87° · each gap 29°/],
  [13,[80,78,70,1],/y = 132°/],
  [14,[14,1,1],/A 220° · B 45°/],
  [44,[1,2,4],/150° · all below/],
  [48,[40,80,1,0],/A 120° · B 60°/]
]);

checkLower(crossingLinesDeck,[
  [1,[116,30],/B and D 64°/],
  [7,[84,7,1,1],/A 84° · E 77°/],
  [11,[70,51,1],/C and F 59°/],
  [20,[61,70,1,1],/top 49°/],
  [29,[75,2,2],/360° · exact fit/]
]);

checkLower(drawingQuadrilateralsDeck,[
  [1,[55,40,25,10,1],/PF about 50 mm · move F 30 mm towards B/],
  [4,[48,36,20,4,1],/DC 51 · AC 52 · BD 60/],
  [18,[63,54,1,1],/top 63°/],
  [33,[3,1,0],/A 120° · B 80°/]
]);

checkLower(anglesReviewDeck,[
  [1,[90,64,64,1],/y = 142°/],
  [3,[64,48,27,4,1],/AC 69 · BD 80/],
  [7,[59,68,1,1],/top 53°/],
  [10,[42,36,42,-8,0],/36 mm · perpendicular/]
]);

checkLower(clockRectanglesDeck,[
  [1,[12,2,5,1],/2, 5, 8, 11 · square/],
  [4,[16,8,1],/8 diameters · 28 rectangles · 4 squares/],
  [8,[0,2,6,9,1],/105°, 90°, 75°, 90° · not a rectangle/],
  [10,[0,0,1,2,1],/Choose four different marks/]
]);

checkLower(investigationDeck,[
  [3,[42,60,0,1],/Gap 1.8 m\/s · different moments/],
  [14,[3,3],/Correct · Continuous/],
  [33,[20,0,0,20],/No group · repair/],
  [38,[20,20,18,17,21],/Total absolute error 6 · mean distance 1.5/],
  [44,[20,7,1,1],/7 of 20 totals greater than 7/]
]);

checkLower(takingSamplesDeck,[
  [1,[48,1,5,1],/24 yes out of 48 · classes reached 4/],
  [15,[24,1],/Highest frequency 5 · Sep/],
  [22,[3,2,1],/80 words · mean 8 · median 8.5/],
  [29,[4,1],/600 throws · equal share 100 · range of counts 9/],
  [35,[20,3,55],/18 complete replies · 30 s spare/]
]);

checkLower(collectingReviewDeck,[
  [1,[11,2],/Correct · Discrete/],
  [6,[48,1,7,1],/24 yes out of 48/],
  [7,[20,0,1,20],/Second group · valid split/],
  [12,[20,4,60],/16 complete replies/]
]);

checkLower(orderingFractionsDeck,[
  [1,[8,2,6,5],/A 1\/4 · B 3\/4 · gap 20 km/],
  [21,[5,12,21,50,2,1],/exact products 250 and 252/],
  [22,[7,1,1],/Cards in order of value · 4, 3, 1, 2/]
]);

checkLower(mixedSumsDeck,[
  [1,[2,5,6,1,5,12,1],/Carry 1 · simplified sum 4 1\/4/],
  [6,[19,26,1,4],/Full perimeter 11 1\/4/],
  [10,[21,23,42,1],/1\/4 m too long/],
  [21,[8,1],/1 1\/8 \+ 1 1\/8 \+ 2 3\/4 = 5/]
]);

checkLower(fractionProductsDeck,[
  [16,[3,1,2,1,6,1],/Start 72 · first 54 · next 36 · final share 1\/2/],
  [28,[7,8,3,5,1],/21\/40 · above one half/],
  [34,[1,1,6,2,5,1],/2 \+ 5 of 12 cells · 7\/12/]
]);

checkLower(fractionDivisionDeck,[
  [6,[5,6,3,4,3],/Quotient 10\/9/],
  [19,[72,30,1],/2 whole groups · 2\/5 of another · quotient 12\/5/],
  [21,[2,3,3,4,1],/Quotient 8\/9 < 1/]
]);

checkLower(fractionStrategiesDeck,[
  [1,[7,6,7,13,1],/First result 42 · one part 7 · final 91/],
  [19,[5,6,120,6,1],/100 − 5 = 95/],
  [31,[3,8,7,9,0],/16 copies · value 6/],
  [32,[16,21,2,1],/336 − 32 = 304/]
]);

checkLower(fractionsReviewDeck,[
  [4,[47,12,98,25,4,0],/exact products 1175 and 1176/],
  [7,[1,5,6,2,1,2,1],/Carry 1 · simplified sum 4 1\/3/],
  [9,[3,2,4,1,2,1],/Start 50 · first 30 · next 24 · final share 12\/25/],
  [10,[88,32,1],/2 whole groups · 3\/4 of another · quotient 11\/4/]
]);

checkLower(fractionAveragesDeck,[
  [1,[8,10,10,12,20,1],/Mean 1 · median 5\/6 · mode 5\/6 · range 1/],
  [6,[18,6,34,1],/Mean and median 3\/2 · mode 1 and 2 · range 1/]
]);

checkLower(shapeSymmetryDeck,[
  [10,[7,1,2,0],/Match · mirror lines 0 · order 7/],
  [18,[387,6,1],/Match · mirror lines 0 · order 2/],
  [26,[4,60,0,1],/No match · mirror lines 0 · order 3/]
]);

checkLower(circlesPolygonsDeck,[
  [8,[10,2,4,1],/At mark 8 · first return after 5 steps · 72° per step/],
  [14,[8,1,1],/8 mirrors · order 8 · parallel pairs 4 · each inside angle 135°/]
]);

checkLower(recognisingCongruentDeck,[
  [4,[6,6,90,90,1],/Congruent · coincide now/],
  [7,[3,6,175,1,3,1],/Angle C matches M · side CA matches MP/]
]);

checkLower(threeDimensionalDeck,[
  [8,[1,6,4,3,67,2],/Right outline · rectangle · 4 by 3/],
  [16,[2,4,6,3,40,1],/Front outline · triangle · 4 by 3/],
  [18,[3,5,5,7,25,3],/Top outline · square · 5 by 5/],
  [24,[3,2,2,3,3,0,214,2],/13 cubes · front 3, 3, 2 · right 3, 3 · top squares 5/]
]);

checkLower(shapesSymmetryReviewDeck,[
  [2,[6,1,2,0],/Match · mirror lines 0 · order 6/],
  [3,[1,3,117,1,2,1],/Angle B matches M · side BC matches MP/],
  [5,[2,2,4,1,3,0,317,3],/12 cubes · front 2, 3, 4 · right 4, 3 · top squares 5/],
  [8,[2,5,9,4,65,2],/Right outline · rectangle · 9 by 4/]
]);

checkLower(generatingSequencesOneDeck,[
  [1,[-17,6,4,1],/Position 4 · term 1 · step 6/],
  [9,[-5,3,2,1,1],/Middle -3 · output -9/],
  [30,[5,4,241,10],/Tenth term 241 · on target/],
  [31,[3,1,1],/First 8 · second 13 · next count 21/],
  [54,[8,6,4],/Kept 4 · last 26 · trial 32/],
  [62,[2,3,5],/Third terms 10 and 18 · fifth terms 18 and 162/]
]);

checkLower(generatingSequencesTwoDeck,[
  [1,[6,5,1,1],/Total 31 · next adds 5 · next total 36/],
  [6,[7,4,3,1],/Middle 28 · total 34 · next adds 4/],
  [8,[4,2,3,1],/Vertical 15 · horizontal 16 · total 31 · next adds 7/],
  [20,[46,1],/Diamonds 15 · used 46 · left 0 · need 3 more/]
]);

checkLower(usingNthTermDeck,[
  [1,[3,11,6,1],/n − 11 · term 6 = -5/],
  [5,[1,8,73,9],/No position/],
  [15,[10,1],/Position rule 20 · previous-term rule 1024/]
]);

checkLower(simpleFunctionsDeck,[
  [1,[3,2,1],/Input 2 has 2 outputs/],
  [2,[-3,4,5,-6,1,1],/-1 → 5 → 1 → -3/],
  [24,[7,3,8,1],/A 21 · B 15 · difference 6/]
]);

checkLower(sequencesFunctionsReviewDeck,[
  [3,[3,5,233,10],/Tenth term 233 · on target/],
  [7,[6,3,1,1],/Vertical 7 · horizontal 36 · total 43 · next adds 7/],
  [12,[1,6,102,17],/Position 17/],
  [15,[-1,7,3,-5,1,1],/13 → 18 → 6 → -1/]
]);

checkLower(moleGooseDeck,[
  [1,[2,6,5,9,4,1],/First shared mark 14 · next 32 · gap 18/],
  [2,[2,5,8,2,3,1],/Together in round 3 · mark 12/]
]);

checkLower(fractionPercentsDeck,[
  [11,[32,16,4,1],/12\/25 · 0.48 · 48%/],
  [15,[7,1],/3\/10 · 0.3 · 30%/],
  [34,[6,9,1],/Each 4% · 9\/25 · 0.36 · 36%/],
  [66,[5,240,1],/5\/8 · 0.625 · 62.5% · amount 150/]
]);

checkLower(extremePercentsDeck,[
  [1,[3,400,1],/0.3% · 0.003 · 3\/1000 · amount 1.2/],
  [4,[240,120,1],/2 whole \+ 40 cells · total 288 · change \+168/],
  [36,[2,6666,1],/2\/3 > 66.66% · rounded 66.67%/]
]);

checkLower(percentagesReviewDeck,[
  [1,[23,32,4,1],/11\/20 · 0.55 · 55%/],
  [2,[7,240,1],/0.7% · 0.007 · 7\/1000 · amount 1.68/],
  [4,[135,120,1],/1 whole \+ 35 cells · total 162 · change \+42/],
  [19,[1,3334,1],/1\/3 < 33.34% · rounded 33.33%/]
]);

checkLower(contextFunctionsDeck,[
  [1,[0,-4,1],/\(0, -4\) · y-axis/],
  [4,[-4,5,1,1],/Output -20 · step 5/],
  [12,[4,3,1],/Input 3 · output 2/],
  [38,[4,3,2,1],/Length 12 · perimeter 32 · area 48/]
]);

checkLower(functionGraphsDeck,[
  [1,[-3,1,2,2,1],/\(1, -3\) · \(2, -6\) · \(3, -9\)/],
  [4,[2,0,-1,4,1],/Line y = 1 · 3 above/],
  [5,[5,2.5,0],/Choose a whole number of items/],
  [14,[3,3,5,3,1],/A 9 · B 8 · Meet at \(5\/2, 15\/2\)/]
]);

checkLower(axisParallelsDeck,[
  [7,[0,1,2,1],/x = -2, x = 2 · y = -1, y = 3/],
  [18,[-2,3,-1,5,1],/Width 5 · height 6 · area 30/]
]);

checkLower(graphStoriesDeck,[
  [1,[8,-2,3,1],/Reading 2 · change -6/],
  [9,[5,2,6,1],/From 6 to 4 · change -2 in 4 steps/],
  [49,[2,1,7,45],/Depth 4 cm · join 6 s · full 9 s/],
  [52,[1,1,10,27],/spilled 16 cm³/]
]);

checkLower(graphsReviewDeck,[
  [1,[3,1,1,3,1],/\(0, 0\) · \(1, 3\) · \(2, 6\)/],
  [4,[-1,2,1,1],/x = -2, x = 0 · y = 1, y = 3/],
  [8,[3,3,4,2,1],/A 6 · B 6 · Meet at \(2, 6\)/],
  [16,[1,2,5,60],/Depth 4 cm · join 3 s · full 9 s/]
]);

checkLower(fourStepsDeck,[
  [1,[4,3,2,3,4],/After 4 · \(-2, 0\)/],
  [2,[4,2,2,1],/25 possible finishes · paths to target 6/],
  [9,[5,0,0,1],/36 possible finishes · paths to target 0/]
]);

checkLower(simplifyRatiosDeck,[
  [1,[18,24,3],/One pack 6:8 · simplest 3:4/],
  [5,[2,3,3,5,1,1],/A × 3 · B × 2 · A has more/],
  [15,[8,12,10,1],/Plan to real 1:150 · second wall 15 m/]
]);

checkLower(ratioSharesDeck,[
  [1,[6,8,35,1],/Smallest set 3:4 · A 15 · B 20 · left 0/],
  [2,[5,3,18,4,1],/One part 9 · A 45 · B 27 · total 72/]
]);

checkLower(unitRatesDeck,[
  [1,[7,35,10,1,1],/For one 5 · multiplier 10\/7 · target 50/],
  [4,[11,5,1,1],/Oil \(ml\) · one 5\/2 · for 11 servings 55\/2/]
]);

checkLower(ratioReviewDeck,[
  [1,[20,30,5],/One pack 4:6 · simplest 2:3/],
  [7,[3,7,4,6,3,1],/A × 1 · B × 1 · B has more/],
  [9,[3,7,12,4,1],/One part 3 · A 9 · B 21 · total 30/],
  [11,[8,12,47,1],/Smallest set 2:3 · A 18 · B 27 · left 2/],
  [12,[5,120,7,1,1],/For one 24 · multiplier 7\/5 · target 168/]
]);

checkLower(chanceMarksDeck,[
  [1,[1,1,1],/A 5\/6 · B 1\/2 · both 1\/3/],
  [9,[80,20,80,10,1],/B < A = C · A likely · B unlikely · C likely/],
  [15,[6,12,1],/Star 1\/3 · plain 2\/3/]
]);

checkLower(exclusiveDeck,[
  [2,[4,2,2,1,3,1],/A 1\/2 · B 1\/4 · C 1\/4 · A or B 3\/4/],
  [58,[5,4,1],/18 of 100 · probability 9\/50/],
  [66,[7,10,2,1],/Lower 2\/11 · higher 9\/11/]
]);

checkLower(trialRecordsDeck,[
  [29,[1,8,100,1],/Observed A 6\/25 · B 9\/20 · C 31\/100/],
  [35,[4,100,7,1,1],/10 of 100 · observed fraction 1\/10/]
]);

checkLower(probabilityReviewDeck,[
  [1,[80,40,80,5,1],/B < A = C · A likely · B unlikely · C likely/],
  [5,[3,2,4,1,3,1],/A 1\/3 · B 2\/9 · C 4\/9 · A or B 5\/9/],
  [8,[5,2,1],/18 of 100 · probability 9\/50/],
  [11,[30,500,27],/Expected 150 · observed 166 · observed share 83\/250/]
]);

checkLower(floorPlansDeck,[
  [2,[4.5,3,80,1],/Scale 1:8000 · 7.5 cm → 600 m = 0.6 km/],
  [20,[120,190,180,60,50,1],/Fits · width gap 60 cm · depth gap 10 cm/]
]);

checkLower(pointDistancesDeck,[
  [1,[8,-3,1,1,1,1],/Change -11 · distance 11 · crosses zero/],
  [37,[-6,-7,4,5,1],/P \(-2, -2\) · Q \(2, 3\) · tile area 20/]
]);

checkLower(slideShapesDeck,[
  [7,[1,2,-3,4,2,0],/All three corners match/],
  [14,[-4,3,7,-2,-5,-6,2,1],/First A \(3, 1\) · final A \(-2, -5\) · across 2 · up -8/]
]);

checkLower(axisMirrorDeck,[
  [1,[-3,4,1,1,3,1],/C′ \(3, 6\) · gap to mirror 3 · fixed vertices 0/]
]);

checkLower(turnShapesDeck,[
  [5,[1,1,1,1,0,1],/A \(-1, 1\) · B \(-1, 5\) · roof \(-5, 3\)/],
  [19,[6,4,2,1,1,1],/Shared 12 · covered 36 square units/]
]);

checkLower(scaleShapesDeck,[
  [1,[5,3,2,2,1],/Height mismatch · perimeters 16 and 36/],
  [5,[-2,4,1,2,3,1,1],/A′ \(-8, 8\) · factor 3/]
]);

checkLower(positionReviewDeck,[
  [2,[2.4,1.6,150,1],/Scale 1:15000 · 4 cm → 600 m = 0.6 km/],
  [3,[7,-2,1,0,1,1],/Change -9 · distance 9 · crosses zero/],
  [5,[1,1,-4,1,3,-4,3,1],/First A \(-3, 2\) · final A \(0, -2\)/],
  [6,[2,3,1,1,3,1],/C′ \(-2, 5\) · gap to mirror 2/],
  [9,[2,-3,1,2,1,1],/roof \(-4, -1\)/],
  [10,[1,1,0,0,3,1,1],/A′ \(3, 3\) · factor 3/]
]);

checkLower(areaUnitsDeck,[
  [16,[1,2],/100 × 100 = 10000 cm²/],
  [51,[8,6,2,3,50,1],/42 tiles · 105000 cm² · 10.5 m²/]
]);

checkLower(hectaresDeck,[
  [2,[1,2,4,1],/240000 m² · 24 ha · 0.24 km²/],
  [5,[300,80,5,1],/24000 m² · 2.4 ha · boundary 760 m/]
]);

checkLower(triangleMeasureDeck,[
  [8,[10,6,-4,1],/Half of 10 × 6 = 30 square units/],
  [22,[12,4,5,1,1],/Triangle 30 · shape 78 square units/]
]);

checkLower(volumeLayersDeck,[
  [2,[7,4,3,115,1],/28 per layer · 84 cubic units/],
  [18,[4,5,3,2,5,75,1],/84 \+ 30 = 114 cubic units/],
  [32,[12,8,5,4,205,1],/7 complete · 32 cubic units left/]
]);

checkLower(netFacesDeck,[
  [1,[8,4,3,1,1,85],/Marked area 48 · total 104 square units/],
  [20,[4,3,2,2,12,1,60],/104 m² to cover · 9 whole tins/]
]);

checkLower(measureReviewDeck,[
  [4,[1,3,2,1],/320000 m² · 32 ha · 0.32 km²/],
  [12,[8,7,5,130,1],/56 per layer · 280 cubic units/],
  [13,[12,5,4,0,1,85],/Marked area 60 · total 196 square units/]
]);

checkLower(removingCubesDeck,[
  [1,[3,2,35,0,1],/Volume 26 cubic units · surface area 56 square units/],
  [5,[4,5,75,3,1],/Volume 60 cubic units · surface area 110 square units/]
]);

checkLower(twoWayTablesDeck,[
  [1,[4,5,6,7,8,2,1],/Total 60 · mean 12 · median 12 · range 8/],
  [32,[9,5,6,10,4,1],/Red 14 · Blue 16 · total 30/]
]);

checkLower(pairedChartsDeck,[
  [1,[1,1,2,4,1],/B · 6 and 18 · total 24/],
  [11,[3,0,3,2,1],/C · 10 and 21 · difference 11/],
  [27,[7,0,1,0,1],/A · 18 and 7 · total 25/]
]);

checkLower(wafflePieDeck,[
  [1,[20,15,5,1,1,1],/B · 15 of 40 · 37.5% · 135°/],
  [21,[7,5,8,2,0,1],/C · 8 of 20 · 40% · 144°/]
]);

checkLower(postersDeck,[
  [1,[2,1,1,1],/180, 150, 240 · per 1000 · highest Lake/],
  [23,[15,3,1],/Count factor 3 · area factor 9/]
]);

checkLower(representDataDeck,[
  [2,[2,6,14,1,1],/Point \(6, 15\) · trial gap 1/],
  [17,[1,18,1],/Frequencies 3, 5, 4, 4, 2 · total 18/]
]);

checkLower(usingStatisticsDeck,[
  [1,[3,10,1,1],/Mean 10 · median 5 · range 27 · mode 4/],
  [33,[20,7,1],/5 hits in 20 trials · 6 possible pairs of 36/]
]);

checkLower(resultsReviewDeck,[
  [1,[9,5,6,10,4,1],/Red 14 · Blue 16 · total 30/],
  [15,[5,0,2,0,1],/B · 80 and 120 · total 200/]
]);

checkLower(stageEightFactorsDeck,[
  [1,[36,45,8],/All common factors · 1, 3, 9 · HCF 9/],
  [9,[-8,6,1],/Displacement -48 · distance 48/],
  [16,[5,3],/216 − 125 = 91/]
]);

checkLower(signedOperationsDeck,[
  [3,[-3,-2,1],/Centre 6 · step across -3 · step down -2/],
  [24,[-152,8,1,-160,8,1],/Estimate -20 · actual -19/],
  [31,[-2,-3,4,1],/Middle row 6, -12 · top -72/],
  [36,[12,-3,0],/Product -36 · divide by -3 → 12/]
]);

checkLower(rootsAndSetsDeck,[
  [1,[-6,3,1],/Power -216 · root -6 · solutions -6/],
  [37,[8,1,1],/Square 64 · rectangle 7 × 9 = 63/],
  [53,[-14,7,1],/Integer and rational/]
]);

checkLower(indexPatternsDeck,[
  [1,[3,4,1],/3 to power 4 = 81/],
  [7,[3,4,3,1,1],/Index 1 · value 3/],
  [29,[3,4,1],/81 > 64/]
]);

checkLower(integerCheckpointDeck,[
  [6,[-8,3,1],/Centre -24 · step across -8 · step down 3/],
  [14,[3,-6,4,0],/Middle row -18, -24 · top 432/],
  [23,[2,5,2,1,1],/Index 3 · value 8/]
]);

checkLower(buildExpressionsDeck,[
  [1,[6,3,4,2,1,1],/Steps 10 → 30 → 15/],
  [56,[8,3,4,2,1],/Height 8 · perimeter 32 · area 64/],
  [61,[6,2,3,4,3,2],/Goods 26 · charge 9 · total 35/]
]);

checkLower(applyFormulaeDeck,[
  [20,[-2,3,2,4,-1,1],/Terms 12, -8, -1 · total 3/],
  [49,[5,6,1],/66 in · 167.64 cm · estimate 165 cm/],
  [58,[6,8,10,120,0,1],/End area 24 · volume 240/]
]);

checkLower(expandTermsDeck,[
  [5,[4,1,3,1,-2,2,0],/Expanded · 12x²−8x/],
  [23,[-2,1,-3,2,7,2,1],/Expanded · 6x³−14x/]
]);

checkLower(commonTermsDeck,[
  [38,[12,-8,20,1,4,1],/All divide · numerical HCF 4 · 4x\(3x²−2x\+5\)/],
  [51,[24,36,18,0,12,1],/Try again · numerical HCF 6/]
]);

checkLower(formEquationsDeck,[
  [7,[12,7,5,1],/Then 17 and 24 · total 41 · gap 7/],
  [17,[2,11,4,3,4,1],/Top 19 · bottom 19 · difference 0/],
  [33,[40,3,20,0,1],/Available 140° · proposed 140° · total 180°/]
]);

checkLower(inequalitySetsDeck,[
  [1,[3,1,1,3],/x ≥ 3 · 3 belongs/],
  [2,[-4,3,1,0,3,1],/−?4 ≤ x < 3 · 3 is outside · 7 integers/],
  [46,[2,2,1,1,2,1],/2 ≤ x ≤ 2 · 2 belongs · 1 integer$/]
]);

checkLower(algebraCheckpointDeck,[
  [1,[5,7,9,4,0,1],/35 → 44 → 11/],
  [12,[16,3,4,5,1],/Height 17 · perimeter 66 · area 272/],
  [22,[21,3,6,1,1],/Available 69° · proposed 69° · total 90°/]
]);

checkLower(algebraChainsDeck,[
  [1,[7,4,-9,3,0],/7 → 28 → 19 → 19\/3/],
  [7,[4,2,5,10,1],/First 18 · second 18 · difference 0/],
  [13,[-3,1,2,1],/Change first 4 · power first 10/]
]);

checkLower(tenthsAndHundredthsDeck,[
  [1,[305,3,2,1],/0.305 × 0.01 = 0.00305/],
  [7,[235,0,1],/2.35 ÷ 0.1 = 23.5/],
  [33,[816,1,1,1,1],/81.6 → 8.16 → 0.816/]
]);

checkLower(significantRoundingDeck,[
  [9,[617,4,2,1],/s.f. 0.062 · d.p. 0.06 · different values/],
  [37,[1,1,2,0,1],/0.06954 to 2 s.f. gives 0.070/],
  [48,[324,216,1,1],/Exact area 6.9984 · estimate 6 · rounded once 7/]
]);

checkLower(scalesReviewDeck,[
  [3,[207,0,1],/2.07 ÷ 0.1 = 20.7/],
  [10,[4085,3,2,1],/s.f. 4.1 · d.p. 4.09 · different values/],
  [19,[490,710,1,1],/Exact area 34.79 · estimate 35 · rounded once 30/]
]);

checkLower(compareQuantitiesDeck,[
  [17,[103,2,103,0,2,1],/103 = 103 · gap 0/],
  [28,[-3,8,-38,2,1],/-3\/8 > -0.38/],
  [64,[3271,3217,3270,1],/Fastest lane\(s\) 2 · spread 0.54 s/],
  [68,[45,8,60,3,5,1],/Term 5 · 0.77 > 0.72/]
]);

checkLower(scaledProductsDeck,[
  [1,[-72,2,58,1,2],/Estimate -4.2 · exact -4.176/],
  [4,[37,24,4],/600 \+ 140 \+ 120 \+ 28 hundredths = 8.88/],
  [30,[6,8,1,3,1],/0.6 × 8 = 4.8/]
]);

checkLower(equivalentDivisionsDeck,[
  [1,[324,2,8,0,2,2],/32.4 ÷ 8 = 81\/20 · 2 d.p. 4.05/],
  [18,[950,25,380,1],/3.80 × 2.5 = 9.500 · Exact price · nearest cent 3.80/]
]);

checkLower(efficientDecimalsDeck,[
  [1,[730,10,10,0,1],/73 − 0.73 = 72.27/],
  [2,[6,4,15,0,1],/Grouped 1.5 · ungrouped 1.2/],
  [40,[35,45,40,1],/Shares 14 and 18 · balance 8/]
]);

checkLower(decimalCheckpointDeck,[
  [3,[752,3,749,1,2,1],/75.2 > 74.9 · gap 0.3/],
  [7,[43,28,4],/800 \+ 60 \+ 320 \+ 24 hundredths = 12.04/],
  [21,[1275,25,510,1],/Exact price · nearest cent 5.10/]
]);

checkLower(diamondDecimalsDeck,[
  [1,[24,43,36,17,12,4],/Corners 1.2, 3.6, 5, 2.2 · returns to 1.2 · closes/],
  [2,[12,36,50,22,1,1],/Edges 2.4, 4.3, 3.6, 1.7 · opposite sum 6 · centre 3/]
]);

checkLower(parallelAnglesDeck,[
  [10,[81,81,2,0],/Corresponding · a = 81° · e = 81° · sum 162° · XY parallel/],
  [23,[104,109,1,1],/Alternate interior · c = 104° · e = 109° · sum 213° · XY and LM not parallel/],
  [27,[63,62,2,2],/d = 117° · e = 62° · sum 179°/],
  [39,[108,73,3,3],/Vertically opposite · a = 108° · c = 108°/]
]);

checkLower(triangleTurnsDeck,[
  [1,[51,80,1,1],/Interior C = 49° · exterior ACD = 131°/],
  [14,[84,96,1,0],/No triangle/],
  [23,[68,51,48,1],/68°, 51° · exterior turns 112°, 129°/],
  [34,[-12,8,5,1],/46°, 32°, 36°, 36°, 30° · tip sum 180° · turned 720°/]
]);

checkLower(draftTrianglesDeck,[
  [2,[60,60,60,4],/AC = 60 mm · BC = 60 mm/],
  [5,[84,82,98,2],/No triangle/],
  [8,[67,4],/XAP = PAY = 33.5°/],
  [21,[60,100,4],/AC = 80 mm/],
  [37,[6,3,0,1],/outside · distance to each vertex 7.5/]
]);

checkLower(angleReview8Deck,[
  [1,[32,75,95,1],/OCD = 75° · CDO = 32° · AOB = COD = 73° · BOD = 107°/],
  [18,[37,53,50,0],/COD = 90° · BOD = 90°/],
  [21,[6,6,0,1],/on AB · distance to each vertex 6/]
]);

checkLower(planCollectionDeck,[
  [1,[9,3],/Match · Continuous/],
  [9,[4,3],/2 matching boxes/],
  [11,[90,150,30,50],/80 selected from 240 · equal sampling fractions/],
  [29,[60,5],/7 completed · 1 timed out/],
  [43,[1,2,3,12],/4 observed · 2 long sentences · 44 words/]
]);

checkLower(sampleChoicesDeck,[
  [4,[2,3,1],/Tickets 3, 9, 15, 21, 27 · 2 yes/],
  [11,[2,1,6],/25 of 50 · 50% · whole story 45 of 100/],
  [26,[1,10,1],/Papers 10, 20, 30, 40, 50, 60, 70, 80, 90, 100 · 10 bundle ends/]
]);

checkLower(sampleReviewDeck,[
  [2,[6,1],/Near 24 of 30 · far 14 of 30/],
  [8,[6,2],/near ahead by 2/],
  [10,[2,8],/48% near · 62% far · far higher by 14/],
  [22,[6,6],/64% near · 54% far · near higher by 10/]
]);

checkLower(cycleDigitsDeck,[
  [38,[1,7,6,0],/0.142857 approximate · fixed digits 0 · repeats 142857/],
  [46,[7,7,3,3],/Correct · one dot at 3 · repeats 3/],
  [51,[1,6,1,2],/Correct · dots at 1 and 2 · repeats 09/],
  [62,[27,60,2,1],/0.45 exact · terminates after 2 places/]
]);

checkLower(lineOrderingDeck,[
  [2,[-7,9,-39,50,1],/-7\/9 > -39\/50 · gap 1\/450/],
  [32,[1,3,1,2,12],/1 inside · first 5\/12 · last 5\/12/],
  [36,[7,3,1],/Card order 2, 1, 3/],
  [51,[3,5,7,10,20],/first 13\/20/]
]);

checkLower(mixedDifferencesDeck,[
  [1,[5,1,4,2,2,3,3],/Estimate 2 · exchange one whole · exact difference 2 7\/12/],
  [12,[3,1,2,2,2,4,2],/no exchange · exact difference 1/],
  [26,[9,10,15,4,1,1],/top 11 · B = 2 1\/2/]
]);

checkLower(scaleMixedDeck,[
  [4,[9,4,1,4,1],/36 \+ 2 1\/4 = 38 1\/4/],
  [11,[16,2,3,8,1],/32 \+ 6 = 38 square units/],
  [35,[4,3,6,8,1],/First multiplier 4 gives 15 · selected product 15/]
]);

checkLower(countFractionGroupsDeck,[
  [3,[5,3,4,1],/6 complete · 1\/2 units left · 2\/3 of a group · quotient 6 2\/3/],
  [16,[18,4,5,1],/9\/2 per interval · 45\/2 per hour/],
  [45,[6,2,7,4],/Quotients 21 and 10 1\/2 · first greater/]
]);

checkLower(fractionStrategies8Deck,[
  [1,[4,5,6,8,1,1],/Products 16\/3 and 20\/3 · coefficient sum 3\/2 · total 12/],
  [5,[2,4,6,2,1,1],/Without brackets 2\/3 · with brackets 1\/2/],
  [51,[8,-3,4,6],/Last visible brick -7\/4 · 5 jumps/]
]);

checkLower(fractionReview8Deck,[
  [1,[2,6,1,2],/Correct · dots at 1 and 2 · repeats 18/],
  [13,[1,4,3,4,8],/3 inside · first 3\/8 · last 5\/8/],
  [18,[7,2,5,1],/17 complete · 1\/5 units left · 1\/2 of a group · quotient 17 1\/2/]
]);

checkLower(polygonFamilies8Deck,[
  [1,[8,1,2,0,1],/Turn 45° · match · 8 mirrors · order 8 · first turn 45°/],
  [9,[7,1,90,30,1],/Pyramid · V 8 · F 8 · E 14 · V \+ F − E = 2/],
  [28,[3,3,1],/Quadrilateral · Parallelogram · Rhombus/]
]);

checkLower(unrollCircle8Deck,[
  [2,[10,180,0],/Travel 15.708 · string 31.416 · string ÷ diameter 3.14159/],
  [11,[28,3,2,1],/22\/7 · circumference 88.00 · error 0.03541/],
  [22,[62.8,2,1],/Diameter 20 · radius 10/],
  [31,[16,9,3,3],/Perimeter 34 \+ 8π ≈ 59.133/]
]);

checkLower(solidViews8Deck,[
  [2,[12,322,26,1],/V 10 · F 7 · E 15 · V \+ F − E = 2/],
  [15,[12,20,5,3,2,45,2],/Right · rectangle · 10 by 4 cm · eaves visible/],
  [39,[4,40,2],/17 cubes · front 4, 4, 3 · right 4, 4 · plan 6 squares/]
]);

checkLower(shapeReview8Deck,[
  [1,[12,2,1,1,1],/Line 15° from vertical · match · 12 mirrors · order 12/],
  [9,[20,16,5,3,4,12,3],/Top · rectangle · 5 by 4 cm · ridge visible/],
  [16,[72,45,3,3],/Perimeter 162 \+ 36π ≈ 275.097/]
]);

checkLower(tileProject8Deck,[
  [1,[5,1,3,0],/Kite · 18 tiles · A \+ B \+ C \+ D = 360°/],
  [2,[6,2,180,1],/Trapezium · CD · endpoints exchanged/],
  [14,[4,1,180,2],/Parallelogram · diagonal pivot · 180°/]
]);

checkLower(sequenceSteps8Deck,[
  [1,[-4,3,5,7,1,0],/Step 3\/5 · 6 gaps · last term 14\/5/],
  [6,[8,1,1],/Stage 8 · total 36 · next increase 9/],
  [15,[10,1,2,3,4],/Term 4 = 13\/2/]
]);

checkLower(spatialRules8Deck,[
  [1,[6,3,8,1,1],/Stage 8 · 51 pieces · rule 6n \+ 3/],
  [14,[11,3,1],/Border around an empty square · total 48 · rule 4n \+ 4/],
  [27,[2,5,3,4,1],/Rule 2n \+ 5 · values 11, 19, 27, 35, 43/]
]);

checkLower(nthRules8Deck,[
  [1,[-3,4,2,5,1],/At position 5 · -11\/2 · step -3\/2/],
  [30,[3,1,3,4,1,1],/First column 4 and 7 · shared in view 7, 10, 13, 16/],
  [36,[4,-3,1,12,4,1],/Target 12 · trial 13 · n = 15\/4 · outside sequence/],
  [64,[4,7,3,1],/First 11 · gap 28 · shared term 3 = 67/]
]);

checkLower(simpleFunctions8Deck,[
  [1,[3,4,-2,10,1,1],/Output 10 · middle 12 · input 16/],
  [2,[3,2,1],/Input 3 has 2 outputs/],
  [42,[7,8,4,44,20],/A 148 · B 124 · B costs less · gap 24/]
]);

checkLower(sequenceReview8Deck,[
  [1,[3,-1,4,5,1,0],/Step -1\/4 · 4 gaps · last term -1\/4/],
  [13,[-2,1,3,7,1,1],/Output 7 · middle 4 · input -2/],
  [17,[6,10,3,34,9],/A 64 · B 61 · B costs less · gap 3/]
]);

checkLower(percentChanges8Deck,[
  [1,[80,100,1],/Base 100 · absolute change 20 · signed change -20%/],
  [6,[2400,75,1],/1% = 24 · 0.75% = 18/],
  [15,[240,-125,1],/Absolute change 300 · final -60 · below zero/],
  [50,[80,-15,6,-10,0],/A 74 · B 72 · difference 2/],
  [60,[200,-20,15,1,1],/After one 230 · final 184 · overall -8%/]
]);

checkLower(multiplier8Deck,[
  [1,[200,125,1],/Multiplier 2\.25 · result 450/],
  [39,[120,-15,130,-20,0],/A 102 · B 104 · gap 2 · choose A/],
  [45,[200,300,210,168,150,2],/Change -90 units · -30% · overall -25%/],
  [69,[800,25,40,1],/200 to 320 L · 15 percentage points · change 60%/]
]);

checkLower(percentReview8Deck,[
  [3,[160,188,1],/Base 188 · absolute change 28/],
  [10,[1200,40,60,1],/480 to 720 L · 20 percentage points · change 50%/],
  [16,[120,-30,18,-15,0],/A 102 · B 102 · difference 0/],
  [21,[1200,25,-25,0,1],/final 1125 · overall -6\.25%/]
]);

checkLower(contextFunctions8Deck,[
  [1,[7,12,5,1,1],/Fixed 12 · variable 35 · point \(5, 47\)/],
  [6,[3,6,5,0,3],/A 15 km · B 15 km · separation 0 km/],
  [15,[8,6,49],/finished 6 · next completion 50 min/],
  [48,[120,15,10,1],/water 0 L · formula -30 L/],
  [49,[4,5,2,0],/Width 13 · height 6 · perimeter 38/],
  [56,[2,4,-1,3],/Starting value 6 · output at 3 is 3/]
]);

checkLower(plotting8Deck,[
  [1,[-2,1,2,1,1,2],/Point \(2, -3\) · 5 of 5 in view/],
  [14,[3,2,1,10,4,1,2],/A 14 · B 14 · vertical gap 0/],
  [26,[4,7,30,126,1,1],/Expected 127 · proposed minus expected -1 · candidate off grid/]
]);

checkLower(gradient8Deck,[
  [1,[3,6,3,-2,2],/A 12 · B 4 · parallel/],
  [2,[-3,5,2,-2,1],/Horizontal -2 · vertical 6 · gradient -3/],
  [21,[-3,-5,2,10,1],/Gradient 3 · y-intercept 4/],
  [42,[2,3,2,-8,1],/Vertical line · no finite gradient/]
]);

checkLower(interpretGraphs8Deck,[
  [1,[4.5,330,1],/A 510 · B 510 · absolute gap 0/],
  [17,[12.5,1],/A 600 · B 350 · absolute gap 250/],
  [24,[4.5,2,1],/A 28 · B 25\.5 · absolute gap 2\.5/],
  [42,[5,6,8,3,23,0],/A 38 · B 38 · absolute gap 0/]
]);

checkLower(graphReview8Deck,[
  [3,[7,2,1,1],/Fixed length 32 cm · point \(7, 46\)/],
  [10,[-2,-1,3,9,1],/Gradient 2 · y-intercept 3/],
  [21,[6,0,4,4,2],/A 12 km · B 12 km · separation 0 km/]
]);

checkLower(lineProject8Deck,[
  [1,[7,2,1],/G · gradient -2 · y-intercept -4/],
  [10,[5,2,0],/E · both properties match/],
  [18,[9,3,0],/I · intercept matches, change row/],
  [23,[-3,5,-3,4,2],/A -1 · B -2 · parallel/]
]);

checkLower(simplifyRatios8Deck,[
  [9,[1.25,875,3,1],/Same unit 875 : 1250 · simplest 7 : 10/],
  [28,[24,36,50,12],/Remainder present · HCF 2 · simplest 12 : 18 : 25/],
  [79,[4,6,5,1],/Largest 20 by 30 · width to height 2 : 3/]
]);

checkLower(shareRatios8Deck,[
  [1,[45,4,6,8,1],/18 parts · one part 5\/2 · shares 10, 15, 20 · whole shares/],
  [28,[112,3,5,0,1],/16 parts · sides 21, 35, 21, 35 cm/],
  [36,[150,4,7,9,2],/Weights 6 : 3 : 1 · shares 90, 45, 15/]
]);

checkLower(ratioDirect8Deck,[
  [1,[4,9,5,11,1],/A 64\/208 · B 65\/208 · B larger/],
  [6,[8,14,2.5,1],/Pair 20 and 35 · second per first 7\/4 · first share 4\/11/],
  [19,[8,12,63],/Batch 5 · neighbours 60 and 65/]
]);

checkLower(ratioReview8Deck,[
  [4,[1.5,125,2,0],/Same unit 150 : 125 · simplest 6 : 5/],
  [10,[5,7,7,10,1],/A 85\/204 · B 84\/204 · A larger/],
  [14,[5,3,4,1],/Largest 20 by 12 · width to height 5 : 3/],
  [18,[6,10,53],/Batch 8 · neighbours 48 and 56/]
]);

checkLower(calculateProbabilities8Deck,[
  [1,[5,7,3],/Event 5\/12 · complement 7\/12/],
  [11,[375,1],/Event 3\/8 · complement 5\/8/],
  [18,[4,6,1,6,0],/product = 6 · 3 of 24 · Event 1\/8/],
  [37,[4,6,7],/4 of 24 · Event 1\/6/],
  [56,[2,2,5],/Event 1\/3 · complement 2\/3/],
  [85,[4,2,0],/6 of 16 paths · Event 3\/8/],
  [100,[3,3,830],/4 of 24 numbers · Event 1\/6/]
]);

checkLower(experimentalProb8Deck,[
  [1,[17,33,1,3],/Record 17\/50 · model 1\/4 · gap 9\/100/],
  [9,[3,200,1],/176 hits in 200 · observed 22\/25 · model 7\/8/],
  [19,[7,13,12,28],/Combined 19 of 60 · fraction 19\/60/],
  [31,[60,9],/9 occurs 10 times · fraction 1\/6 · equal share 6/]
]);

checkLower(probabilityReview8Deck,[
  [1,[625,1],/Event 5\/8 · complement 3\/8/],
  [6,[3,4,0,4,0],/3 of 12 · Event 1\/4/],
  [11,[10,30,20,40],/Combined 30 of 100 · fraction 3\/10/]
]);

checkLower(highFives8Deck,[
  [1,[6,100,1,1],/Top score 35 of 100 · model 11\/36/],
  [2,[4,7,6,1],/24 − 20 = 4 pairs · probability 1\/7/]
]);

checkLower(bearingsStage8Deck,[
  [14,[3,60,1,1],/Bearing 330° · return 150°/],
  [26,[317,7.5,2,1],/15 km · about 9.375 miles · back 137°/],
  [36,[348,45,1,1],/Departure 033° · back 168° · interior 135°/],
  [48,[189,1,1],/B → A · 009°/]
]);

checkLower(midpointSegment8Deck,[
  [1,[-3,5,8,-2,1],/Half-step \(5.5, -3.5\) · midpoint \(2.5, 1.5\)/],
  [26,[0,0,6,0,4,4,1],/AB, BC, CA · \(3, 0\) · \(5, 2\) · \(2, 2\)/],
  [36,[0,0,6,0,1,6,1,0],/AC \(4, 3\) · BD \(3.5, 3\) · different midpoints/],
  [41,[4,5,1,2,1],/endpoint \(-2, -1\)/]
]);

checkLower(translateShapes8Deck,[
  [1,[2,3,-5,4,1,75,1],/Full move · A′ \(-3, 7\) · undo \(5, -4\)/],
  [26,[1,1,2,3,1,2],/Move \(-2, 7\) · congruent, different moves/],
  [29,[0,0,3,2,4,3],/Move \(4, 2\) · not congruent/]
]);

checkLower(reflecting8Deck,[
  [1,[3,4,3,0,0,1],/y = −x · A′ \(-4, -3\) · fixed vertices 0/],
  [48,[2,3,-1,5,3,1],/\(-4, 3\) · \(2, 7\) · \(3, 2\) · \(-3, -2\)/],
  [52,[-5,6,2,6,1],/x = -1.5/]
]);

checkLower(rotating8Deck,[
  [1,[5,3,1,1,90,1,1],/A′ \(3, -3\) · 90° clockwise · centre \(1, 1\)/],
  [16,[1,3,7,3,0,1],/Centre \(4, 6\) · 90° anticlockwise/]
]);

checkLower(enlargeShapes8Deck,[
  [1,[2,3,2,3,4,1,1],/A′ \(2, 3\) · fixed vertices 1/],
  [3,[6,2,24,10],/Width × 4 · height × 5 · different ratios/],
  [18,[2,5,8,1,3,1,1],/Centre \(−1, 7\)/]
]);

checkLower(positionReview8Deck,[
  [1,[2,27,0,1],/Bearing 153° · return 333°/],
  [5,[5,3,-7,-1,1],/midpoint \(-1, 1\)/],
  [11,[-2,5,0,2,0,1],/A′ \(6, 5\)/],
  [15,[3,0,-2,3,2,1,1],/A′ \(8, -3\)/]
]);

checkLower(distanceUnits8Deck,[
  [1,[236,1],/236 mm · 23.6 cm · 0.236 m/],
  [5,[9,6,0,1],/Half of 9 × 6 = 27/],
  [7,[3,7,2,60,1],/21 per layer · 42 cubic units/],
  [8,[3,7,2,1,1,60],/Marked area 12 · total 61/],
  [10,[12,1,1],/7.5 miles ≈ 12 km/],
  [16,[12,15,1],/A 19.2 km · B 15 km · gap 4.2 km · A/],
  [54,[60,90,0],/144 km · 90 miles/],
  [58,[147,5,4,1],/20 km · about 12.5 miles · back 327/]
]);

checkLower(areaTrapezium8Deck,[
  [1,[14,8,70,100],/Rectangle 14 × 8 · area 112 square units/],
  [4,[17,9,8,10,2],/Pair 208 · mean width 13 · one area 104/],
  [28,[8,14,5,77,1],/Current area 55 · required height ≈ 7 · area minus target -22/]
]);

checkLower(triangularVolume8Deck,[
  [1,[5,6,10,75,0,1],/End area 15 · volume 150/],
  [3,[5,6,10,60,30,40,0],/End area 15 · to slice 60 · whole volume 150/],
  [17,[7,4,10,85,3,1,1],/Block 210 · roof 140 · total 350/],
  [22,[8,4,10,60,192,1,0],/Volume 160 · required length ≈ 12 · difference -32/]
]);

checkLower(prismSurfaces8Deck,[
  [1,[4,10,1,65,2,1],/Marked 50 · both ends 24 · wrap 160 · total 184/],
  [16,[3,4,5,2,0,90],/Marked area 40 · total 94/],
  [17,[1,2,45,1,1],/One triangle 60 · four 240 · base 144 · total 384/]
]);

checkLower(distanceReview8Deck,[
  [2,[16,27,1],/A 25.6 km · B 27 km · gap 1.4 km · B/],
  [7,[10,6,3,50,2],/Pair 48 · mean width 8 · one area 24/],
  [8,[9,6,10,45,50,50,0],/End area 27 · to slice 135 · whole volume 270/],
  [9,[1,8,1,30,2,0],/Marked 40 · both ends 12 · wrap 96 · total 108/],
  [11,[2,1,28,0,0],/One triangle 20 · four 80 · base 64 · total 144/]
]);

checkLower(biggestCuboid8Deck,[
  [1,[8,2,4,4,65,1],/Surface 64 · volume 32 · fits · waste 0/],
  [4,[8,3,3,3,50,1],/Surface 54 · volume 27 · no grid layout/],
  [6,[10,3,4,5,65,1,1],/Surface 94 · volume 60 · fits · waste 6/]
]);

checkLower(frequencyDiagrams8Deck,[
  [1,[7,12,9,2,2,1],/Total 30 · highest frequency 12/],
  [4,[12,6,6,0,0,1],/A · 12 of 24 · 50% · 180°/],
  [11,[1,5,1,1],/Mean 6 · median 6 · range 5 · mode 8/],
  [26,[1,2,0,1],/Width 4 · frequencies 2, 5, 6, 4, 3 · total 20/],
  [33,[10,1,1],/10 min · class 2 · 5 < t ≤ 10/]
]);

checkLower(timeSeries8Deck,[
  [1,[2,2,50,1,1],/Time 2.5 · value 21 · change 6 over 3/],
  [22,[2,6,1,1],/Period 6 · A 27 · B 23 · A minus B 4/],
  [34,[8,2,19,1],/Quarter 2 counts 24, 27 · next 22 · absolute error 3/]
]);

checkLower(stemLeaves8Deck,[
  [1,[2,0,1,0,36,1],/Count 11 · median 37 · range 17/],
  [18,[3,0,1,1,33,1],/Count 13 · median 24 · range 44/],
  [21,[4,1,1,0,20,1],/Count 10 · median 3.35 · range 1.6/],
  [25,[5,6,1,1],/Left median 29 · range 15 · Right median 29 · range 29/]
]);

checkLower(pieCharts8Deck,[
  [1,[20,15,5,1,0,1],/B · 15 of 40 · 37.5% · 135°/],
  [6,[10,15,5,15,20,25,0,1],/Larger share · left · larger count · right/],
  [19,[15,90,120,1],/Whole 60 · test 20 · whole counts/],
  [23,[7,100,150,1],/Whole 25.2 · test 10.5 · check fractions/]
]);

checkLower(dataDisplays8Deck,[
  [1,[50,25,1,0],/Both 11 · A only 2 · B only 1 · neither 6/],
  [3,[4,1,2,0,1],/B · 16 and 14 · total 30/],
  [7,[20,1,1,0],/Room 20 · 92 m² · 12 visitors/],
  [27,[10,20,0,10,25,0,0,1],/Larger share · left · larger count · equal/]
]);

checkLower(usingStats8Deck,[
  [1,[1,1,12,1,1],/A mean 10 · median 9.5 · range 5 · B mean 12 · median 9.5 · range 17/],
  [17,[2,2,4,1,1,1,1],/Count 10 · sum 27 · mean 2.7 · median 3/],
  [29,[20,7,1],/5 hits in 20 trials · 6 possible pairs of 36/],
  [41,[40,120,10,30],/40 selected from 160 · equal sampling fractions/]
]);

checkLower(resultsReview8Deck,[
  [1,[10,1,1],/10 min · class 2 · 5 < t ≤ 10/],
  [4,[5,0,1,1,29,1],/Count 9 · median 29 · range 15/],
  [10,[8,5,3,12,10,8,0,1],/Larger share · left · larger count · right/],
  [11,[5,6,1,1],/Left median 29 · range 15 · Right median 29 · range 29/],
  [18,[1,1,2,4,2,1,1],/Count 10 · sum 35 · mean 3.5 · median 4/]
]);

checkLower(stageNineIndicesDeck,[
  [1,[5,-3,0,1],/Base 5 · index -3 · value 1\/125/],
  [3,[7,-3,-5,1,1],/Final index 2 · value 49/],
  [14,[3,-2,4,1,1],/Partner 6 · target 1\/9/],
  [50,[4,-1,-1,0,0,45],/Area 1\/16 · index -2/],
  [51,[2,-1,-2,-3,1,75],/Volume 1\/64 · index -6/]
]);

checkLower(standardForm9Deck,[
  [1,[2.51,4],/2.51 × 10⁴ = 25100/], [19,[2,4,3,2,0],/Exact · 6 × 10⁶/], [28,[9.6,4,2.4,1,1,180],/Exact 4 × 10⁴ turns/], [30,[8,1,1,1],/On square 128 · through square 255/]
]);

checkLower(smallNumbers9Deck,[
  [3,[4.6,-3],/4.6 × 10⁻³ = 0.0046/], [24,[2,-6,2,5],/2 × 10⁰ μm/], [25,[4,-5,5,-6,4,1],/Image A 400 mm · B 50 mm · A ÷ B = 8 × 10⁰/]
]);

checkLower(squaresOnRight9Deck,[
  [1,[5,12,3,1],/Starting areas 25 \+ 144 · frame area 169/], [6,[6,8,42],/Hypotenuse BC = 10/], [7,[3,4,1,1],/Areas 9 \+ 16 = 25/], [8,[5,12,1],/Uncovered area · 25 \+ 144 = 169/]
]);

checkLower(hypotenuse9Deck,[
  [1,[5,12,31],/Hypotenuse BC = 13/], [12,[65,2,1],/All odd · 0 matches/], [16,[12,10,15,1],/Height difference 5 · top edge 13/], [18,[6,8,1],/Diameter 10 · radius 5/]
]);

checkLower(shorterSide9Deck,[
  [1,[10,6],/Missing leg · 8/], [10,[25,15,20,1,1],/Heights A 20 · B 15/], [12,[3,4,25,1],/Width 15.00 · height 20.00/], [13,[5,144,9],/Left length 13 · right length 15/]
]);

checkLower(linkedTriangles9Deck,[
  [1,[4,4,7,1,1],/AC² = 32 · AD² = 81 · AD = 9/], [4,[9,144,16],/Left length 15 · right length 20/], [8,[5,12,9],/Left slope 13 · right slope 15/]
]);

checkLower(dataSampling9Deck,[
  [1,[4,3,8,0],/By shelf · fiction 9 · information 6/], [14,[90,60,18,12],/equal sampling fractions/], [16,[4,3,6],/23 of 50/], [19,[1,10,1],/No box 0 · two boxes 3 · ticks 15/]
]);

checkLower(investigation9Deck,[
  [1,[1,6,1,1,1],/Mean · Captions 4 · Articles 6/], [11,[4,6,1,3,1],/Range · Shade 12 · Sun 28/], [14,[5,6,1,2,1],/Median · West 14 · East 13/], [17,[3,10,1],/ticks 12/]
]);

checkLower(circumference9Deck,[
  [1,[16,360,0],/Travel 50.265/], [8,[100,0,1],/Diameter 31.831/], [11,[10,18,3,3],/Perimeter 46 \+ 5π/], [18,[22,1.5,3,0,1],/extra 28.27 m/]
]);

checkLower(circleArea9Deck,[
  [1,[5,16,1],/32 sectors · area 25π/], [3,[4,1,1],/Full 32 · partial 28 · estimate 46/], [12,[6,120],/area = 12π/], [21,[8,1,1,1,1,1],/Badge 128.00 · frame 256/]
]);

checkLower(discsFrames9Deck,[
  [1,[20,2,2,1,1],/Covered 314.16 · empty 85.84/], [8,[3,6,1,1],/Curved path 63π/], [10,[8,6],/Ring area = 132π/]
]);

checkLower(order9Deck,[
  [1,[11,5,3,0],/Route A 26 · Route B 48/], [3,[18,24,10,3],/Route A 6/], [5,[6,2,8],/Route A -28 · Route B 44/], [6,[-3,2,5,2,3],/A 23 · B 41 · C 8/]
]);

checkLower(bracketsBars9Deck,[
  [2,[8,24,6,2,1,0],/Group both · 8/], [4,[12,18,6,3,2,0],/Group bottom · 18/], [7,[3,3,2,2,1],/A 29 · B 83 · C 75/], [14,[-3,1,2,5,-6,1],/total -12/]
]);

checkLower(distances9Deck,[
  [1,[1,5,0,100,1],/31536000 seconds · separation 9460800000000 km/], [7,[1.2,1,2,4,1],/1.2 × 10⁻⁵ m/], [8,[8,-6,3,-6,3,0],/Image A 8 mm/], [27,[4.8,4,1.6,1,1,90],/Exact 3 × 10⁴ turns/]
]);

checkLower(massCapacity9Deck,[
  [1,[2,0,3,4,1,1],/2 mL = 0.002 L/], [5,[3,334,2,1],/1002 mg = 1.002 g/],
  [28,[30,16,5,25,1,65,1],/Full 2400000 L · contents 600000 L/], [35,[45,63,300,1],/2835 mL · 9 full · 135 mL left/]
]);

checkLower(digitalStorage9Deck,[
  [1,[1,0,4,1,1],/1 GB = 1000000000 B/], [12,[1400,0,85,17,1],/16 whole files · 40 MB left/],
  [18,[211,10,1,22,1],/27.5 MB transferred · first whole second 169/]
]);

checkLower(interpretResults9Deck,[
  [1,[3,3,8,1],/Pair \(3, 9\).*Strong negative/], [14,[85,1],/6 km from depot · 18 km travelled/],
  [16,[12,24,1],/Second area ÷ first ≈ 2/], [20,[2,2,4.5,1],/11 cm · 3 above · 3 below/],
  [28,[1,3,4,1],/Mean 4 · range 4.*Mean 6 · range 4/], [32,[16,1,2],/12 observations · 6 per minute/]
]);

checkLower(stemsPolygons9Deck,[
  [1,[1,1,4,1],/Median 19.5 · range 20.*Median 21 · range 17/], [6,[1,2,5,1,0],/First \(15, 6\).*second \(15, 2\)/],
  [15,[2,3,5,1,1],/First \(50, 9\).*second \(50, 6\)/], [16,[4,1,3,1],/Median 35 · range 15.*range 22/]
]);

checkLower(chooseDisplay9Deck,[
  [1,[2,2,1],/22 art · 16 science · 40 pupils/], [2,[5,1,12],/12 visits · 54 in the week/],
  [3,[4,1,1],/18 of 30 · 60%.*24 of 40 · 60%/], [6,[2,5,8,1],/Pair \(5, 9\).*Positive with scatter/]
]);

checkLower(prismVolume9Deck,[
  [4,[8,6,5,4,75,30,1],/Section 36 · swept 135 · total 180/],
  [24,[6,20,50,100,54,1],/Section 27π · material 540π/], [29,[20,16,8,100,22,1],/Displaced 512 cm³ · rise ≈ 1.6 cm/],
  [30,[60,40,50,25,0,25,1],/Full 120 L · contents 30 L/]
]);

checkLower(prismArea9Deck,[
  [1,[3,4,2,100,0,1],/Wrap 24π · exposed 42π/],[3,[8,3,10,1,1,0,20,1],/fabric ≈ 192/],[15,[2,16,4,1,10,30,1],/72π and 64π/]
]);

checkLower(pendants9Deck,[
  [1,[1,1,3,12,3,1,0,1],/Volume 144 mm³ · paint 180 mm² · no match/],[6,[6,2,1,20,4,0,1,1],/80 mm³ · paint 208 mm² · mirror match/]
]);

checkLower(rationalTypes9Deck,[
  [10,[-4,2,1],/Outside the real numbers/],[19,[2,4,1],/√36 · Rational/],[30,[3,6,2,1],/√9 · Rational/],[37,[2,8,2,1,1],/· Rational/]
]);

checkLower(exclusive9Deck,[
  [1,[18,8,9,1,1],/100% · Complete/],[24,[24,2,1,1,1],/9\/20, 3\/10, 1\/4 · rounded sum 1.1/],[27,[200,38,76,1],/75, 76/]
]);

checkLower(sectionOne9Deck,[
  [3,[10,4,13,1,100,15,1],/total 520/],[4,[4,4,3,1],/fiction 12 · information 8/],[6,[-2,3,2,2,3],/A 14 · B 38 · C 0/],[9,[3,4,8,1],/Strong negative/],[14,[16,15,18,0,2,0,0,1],/fabric ≈ 852/],[16,[27,12,2,1],/√39 · Irrational/],[22,[12,3,10,5,4],/probability 1\/6/]
]);

checkLower(limits9Deck,[
  [6,[14,2,1],/First 68 · last 72 · 5 possible/],[19,[246,5,5,1],/24.55 ≤ x < 24.65 · 24.65 outside/],[29,[184,9,2,1],/18.35 ≤ x < 18.45 · 18.35 passes/],[44,[15,9,-50,-50,1],/123.25 ≤ area < 147.25 m² · valid/]
]);

checkLower(powerScale9Deck,[
  [3,[34,2,-4,1,1],/0.34 ÷ 10\^\(-4\) = 3400/],[39,[3,2,-2,14,1],/8 × 0.000001 = 0.000008/]
]);

checkLower(furtherDecimal9Deck,[
  [5,[67,38,1,2,4,1],/6.7 × 0.38 = 2.546/],[10,[50,200,25,1],/A = 1 · B = 1\/8 · C = 1\/4 · D = 2/],[37,[60,40,12,8,1,1],/7 × 3 = 21 · unused 3.84/],[38,[375,68,174,1,1],/26.25 L · \$44.63/]
]);

checkLower(grouped9Deck,[
  [1,[54,3,16,1],/Mean 39.125 · median 38.5 · range 20/],[11,[2,4,8,2,1,1],/Total 16 · weighted sum 340 · estimate 21.25/],[17,[2,4,1],/Mean 13.6667 · median 13.5 · range 18/]
]);

checkLower(graphNews9Deck,[
  [1,[60,75,55,1],/Change 25% · visible ratio 4/],[11,[8,12,9,21,1,1],/A 40% · B 30% · pooled 34%/],[24,[3,1,3,1],/Mean 100 · last minus first 34/],[32,[50,50,1],/A 20% · B 25%/]
]);

checkLower(mirrorPlanes9Deck,[
  [1,[3,8,0,50,1],/Mirror plane · total 9/],[14,[19306,8,21,1],/18 cubes · 2 mirror planes · match/],[22,[15310,3,20,1],/12 cubes · 0 mirror planes · no match/]
]);

checkLower(enlargeFrom9Deck,[
  [2,[1,1,-1,2,2,3,1,1],/Factor 3 · A′ \(5, -1\)/],[5,[1,-1,1,2,1,1],/3 of 3 vertices match/],[11,[6,0,0,2,1,1],/2 of 4 vertices match/]
]);

checkLower(routes9Deck,[
  [1,[1,1,1,1,2,1,2,1],/A′ \(1, -1\) · A″ \(4, 1\)/],[2,[3,2,4,2],/3 of 3 target vertices match/]
]);

checkLower(describeMoves9Deck,[
  [1,[1,-1,1,0,1,3,1],/First 3\/3 · second alone 3\/3 · together 3\/3/],[4,[1,2,2,-4,3,3,1],/First 3\/3 · second alone 3\/3 · together 3\/3/]
]);

checkLower(termination9Deck,[
  [1,[7,12,4],/Repeat begins at digit 3 · period 1/],[5,[6,9,1,2,1],/5 of 12 terminate · 6\/10 reduces to 3\/5/]
]);

checkLower(sumPaths9Deck,[
  [1,[13,6,13,8,3,4,1,1],/grouped -5\/24 · gap 3\/2/],[9,[5,1,6,1,3,4,3],/exchange one whole · exact difference 3 5\/12/]
]);

checkLower(inverse9Deck,[
  [6,[1,2,1,3,2,1],/Sum raised to power 25\/36 · separate powers 13\/36/],[22,[240,85,55,8,1],/A at 6.8 m · B at 6.8 m · gap 0 m/],[32,[9,120,45,9,1],/10.8 kg · 24 full packs · 0 kg left/]
]);

checkLower(expandAreas9Deck,[
  [1,[2,3,1,-4,5,4,1],/2x²−5x−12 · at x = 5 the value is 13/],[8,[5,8,5,4,1,1],/10x\+38 · area 78 cm²/]
]);

checkLower(inspect9Deck,[
  [14,[12,27,3,9,1,1],/2 of 2 coefficients match/],[28,[100,0,7,1],/Square 10000 · rectangle 9951 · difference 49/]
]);

checkLower(monomials9Deck,[
  [2,[12,5,3,-3,2,3,1,1],/Coefficient -4 · x index 3 · y index 0/],[9,[12,2,3,3,4,1],/A = 192 · B = 192 · gap 0/],[22,[4,2,2,1,1],/Area 160 cm²/]
]);

checkLower(cancel9Deck,[
  [2,[4,5,-1,-4,1],/Original has no value at x = -4/],[11,[3,6,4,5,1,1],/Area 153 · width 17/],[22,[7,3,1,1],/Border 120 · one strip 30 · length 10/]
]);

checkLower(combined9Deck,[
  [1,[3,5,2,0,1,1,1],/Same type · 28 of 90 · probability 14\/45/],[10,[40,75,25,5,1],/B overall · probability 9\/20 · dependent/],[40,[2,3,3,1,50],/Exactly one marked · 11\/20 · observed/]
]);

checkLower(arcs9Deck,[
  [1,[2,36,5],/90° split into 45° and 45°/],[11,[4,43,5],/8 sides · central angle 45° · interior angle 135°/],[26,[6,3,0,1],/Angle between outer rays 135°/]
]);

checkLower(walk9Deck,[
  [7,[7,3,7,1],/Concave · 7 turns · total 360°/],[21,[6,2,1,1],/18 outer edges · perimeter 36 cm/]
]);

checkLower(angleChain9Deck,[
  [2,[78,72,36,7,1,1],/C 144° · D 108° · E 138°/],[10,[74,31,5,1,1],/DCA 31° · CAD 43° · ACB 75°/]
]);

checkLower(modelWords9Deck,[
  [1,[-2,3,4,3,0,1],/negative number has no real square root/],[2,[8,2,3,2,1,1],/visible border 136 cm²/],[21,[2,4,30,18,1],/End 48 cm² · volume 576 cm³/]
]);

checkLower(reverse9Deck,[
  [5,[-2,7,-9,3,1,1],/Output -65 · input -2/],[8,[36,5,3,1],/thickness 0.5 mm · score 144/],[40,[1,16,8,9,1,1],/Area 108/],[48,[3,4,45,60,1],/27 blocks · assembled edge 12 cm · volume 1728 cm³/]
]);

checkLower(trials9Deck,[
  [1,[30,3,8,12,1],/Expected 11.25 · observed 12/],
  [2,[120,1,1,5,6,0,1],/34 of 120/],
  [24,[600,2,2,5,6,0,1],/202 of 600/]
]);

checkLower(divide9Deck,[
  [1,[5,4,-7,0,1,13,0,1],/Left 13 · right 13 · balanced/],
  [9,[36,24,0,1],/Total spoke length 864 cm/],
  [18,[2,4,-8,1,-2,6,1,1],/Excluded input/]
]);

checkLower(bounds9Deck,[
  [4,[6,4,3,0,27,0,1],/27 < 27 is false/],
  [12,[5,1,1,5],/5 belongs/],
  [22,[-2,6,1,0,3,1],/8 integers/]
]);

checkLower(sectionTwo9Deck,[
  [3,[2,5,2,1,3,1],/weighted sum 170 · estimate 17/],
  [11,[5,3,0,0,2,1,1],/Different types · 30 of 56/],
  [12,[1,42,5],/60° split into 30°/],
  [18,[7,8,4,5,25,2,1],/60 > 60 is false/]
]);

checkLower(step9Deck,[
  [1,[1,3,1,4,1,1],/Term 4 = 65/],
  [7,[4,1,0,30,1],/64 blocks/],
  [16,[44,-5,2,1],/Previous -7 or 7/]
]);

checkLower(position9Deck,[
  [1,[3,7,1,6,0,1],/Term 6 = 38/],
  [16,[4,3,2,48,0,1],/Term 48 = 145\/2/],
  [18,[5,-2,3,20,0,1],/Term 20 = -11/]
]);

checkLower(patterns9Deck,[
  [1,[6,2,1,0,0,2,1],/Term 6 = 36 · second differences 2, 2, 2, 2/],
  [8,[3,2,1,1],/Square 9 · orange 6 · total 15/],
  [53,[4,2,1,0,30,1],/40 unit cubes/]
]);

checkLower(compound9Deck,[
  [7,[1200,5,3,1,6,1,1800,1],/A 1389.15 · B 1416.00/],
  [24,[80,20,6,1,0,0,200,1],/A 238.88/],
  [30,[1500,8,3,4,8,2,2000,1],/A 1905.36 · B 1889.57/]
]);

checkLower(scaleArea9Deck,[
  [1,[8,5,3,1,1,0,1],/Perimeter 78 cm · area 360 cm²/],
  [17,[2,1,-1,3,1,1],/4 of 4 vertices/],
  [21,[4,6,2,3,0,0,1],/area 144 cm² · unequal factors/]
]);

checkLower(inputs9Deck,[
  [1,[-4,1,3,5,-7,0,1,1],/-4 maps to -7/],
  [18,[0,2,1,2,4,1,3,1],/inputs for 4 · -4 or 0/],
  [25,[0,3,1,-2,-66,0,3,1],/inputs for -66 · -4/]
]);

checkLower(pairs9Deck,[
  [4,[4,6,3,42,1,1],/x = 4 · y = 6 · feasible/],
  [17,[7,3,4,51,1,1],/15\/2 · not feasible/],
  [22,[3,8,12,120,1,1],/6 whole pairs/]
]);

checkLower(segments9Deck,[
  [3,[-5,7,7,-2,3,2,1,1],/point \(3, 1\)/],
  [18,[2,1,5,7,4,1],/left vertex \(-3, 1\)/],
  [32,[16,2,1,1],/current height 24/]
]);

checkLower(estimate9Deck,[
  [3,[74,2,0,1,1],/8 < root < 9 · nearer 9/],
  [15,[380,0,30,24,1],/7 < root < 8 · nearer 7/],
  [23,[260,1,30,24,1],/6.3 < root < 6.4/]
]);

checkLower(plotLine9Deck,[
  [4,[1,3,2,8,2,2,1],/At x = 2 · 1/],
  [8,[3,1,1,0,-3,2,1],/9, 13, 6/],
  [18,[4,1,1,0,3,2,1],/8, 1, 1, -4/]
]);

checkLower(lineRule9Deck,[
  [5,[0,1,4,0,1,1],/Gradient 0 · intercept 4/],
  [6,[1,0,-3,0,0,1],/Vertical · x = -3/],
  [69,[3,2,9,0,1,1],/Gradient -3\/2 · intercept 9\/2/],
  [81,[-2,1,5,1,0,1],/Gradient -2 · intercept -5/]
]);

checkLower(crossing9Deck,[
  [1,[1,1,7,1,-1,1,1,1],/Common point \(4, 3\)/], [9,[-2,1,4,-4,2,-6,1,1],/Parallel/]
]);

checkLower(lens9Deck,[
  [1,[2,1,-1,6,1,0,0,1],/Point \(1.7, 4.3\)/], [9,[2,-3,-5,1,2,0,0,1],/vertical errors 0 and -0.01/]
]);

checkLower(rowOps9Deck,[
  [2,[2,-5,9,3,5,1,1,1,0,1],/Eliminated y/], [6,[3,-2,1,3,4,13,1,1,1,1],/Eliminated x/]
]);

checkLower(scaledRows9Deck,[
  [2,[2,-1,7,6,5,13,3,1,1,1],/Eliminated x/], [14,[6,2,2,3,1,1,1,1],/18 and 8 dollars/]
]);

checkLower(fix9Deck,[
  [5,[45,315,8,2,1,1],/AP ≈ 11.31 km/], [13,[4,300,72,1],/540 km/]
]);

checkLower(ratio9Deck,[
  [5,[15,9,14,6,1,1],/B higher/], [8,[18,12,24,16,1,1],/Equal rates/]
]);

checkLower(backRatio9Deck,[
  [3,[7,11,64,2,1],/total 288/], [20,[5,1,2,2,3,4,1],/fails strict convexity/]
]);

checkLower(directRate9Deck,[
  [3,[1,4,2,0,6,1],/output 14 · fixed addition/], [15,[8,360,12,504,1],/45 and 42 cents/]
]);

checkLower(fixedWork9Deck,[
  [10,[12,5,15,3,1],/new product 180 · time 12/], [18,[8,6,240,600,10,1,1],/13 workers/]
]);

checkLower(travel9Deck,[
  [1,[0,30,0,1],/Trail 480/], [15,[3,50,0,1],/Shuttle 6/], [22,[4,50,0,1],/Aria 200 · Bo 200/], [33,[6,36,1,1],/tangent 12 m\/s/]
]);

checkLower(realGraphs9Deck,[
  [3,[0,30,1],/A 24 · B 24/], [17,[3,30,1],/P 48 · Q 48/], [20,[12,3,450,1,1],/Steady 32 · Staged 34/]
]);

checkLower(sectionThree9Deck,[
  [1,[5,3,1,1],/total 29/], [9,[3,2,12,0,1,1],/Gradient -3\/2/], [13,[180,1,30,20,1],/5.6 < root < 5.7/], [19,[1,2,216,252,1],/Change -24 thousand/], [25,[0,4,216,252,1],/35%/]
]);
