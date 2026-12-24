export type LowerStage=7|8|9;
export type LowerReader=`lower-0862-s${LowerStage}-${string}`;
export type LowerLesson={
  stage:LowerStage;section:string;name:string;path:string;id:string;anchor:"show";
  topic:LowerReader;related:LowerReader[];
};

function lower(stage:LowerStage,section:string,name:string,id:string,slug:string,topic:string,...extra:string[]):LowerLesson{
  const reader=(key:string):LowerReader=>`lower-0862-s${stage}-${key}`;
  return {stage,section,name,id,path:"/lessons/0862/stage-"+stage+(slug?"/"+slug:""),anchor:"show",
    topic:reader(topic),related:extra.map(reader)};
}

// Navigation metadata only. Each lesson route supplies its own questions.
export const lowerLessons=[
  lower(7,"1.1","Adding and subtracting integers","addIntegers","","signed-integers"),
  lower(7,"1.2","Multiplying and dividing integers","integerProducts","multiplying-and-dividing-integers","signed-integers","powers-order"),
  lower(7,"1.3","Lowest common multiples","firstMultiples","lowest-common-multiples","factors-multiples"),
  lower(7,"1.4","Highest common factors","sharedFactors","highest-common-factors","factors-multiples","calculating-fractions"),
  lower(7,"1.5","Tests for divisibility","digitRules","tests-for-divisibility","factors-multiples"),
  lower(7,"1.6","Square roots and cube roots","buildingRoots","square-roots-and-cube-roots","powers-order","factors-multiples"),
  lower(7,"1.R","Integers · Check your progress","integersReview","integers-review","signed-integers","powers-order","factors-multiples"),
  lower(7,"1.P","Project 1 · Mixed-up properties","numberProperties","mixed-up-properties","factors-multiples","powers-order"),
  lower(7,"2.1","Constructing expressions","expressionWords","constructing-expressions","algebra-basics","formulas","equations-inequalities"),
  lower(7,"2.2","Using expressions and formulae","formulaValues","using-expressions-and-formulae","formulas"),
  lower(7,"2.3","Collecting like terms","likeTerms","collecting-like-terms","algebra-basics","formulas"),
  lower(7,"2.4","Expanding brackets","expandingBrackets","expanding-brackets","algebra-basics","formulas"),
  lower(7,"2.5","Constructing and solving equations","equationStories","constructing-and-solving-equations","equations-inequalities","algebra-basics","formulas"),
  lower(7,"2.6","Inequalities","openIntervals","inequalities","equations-inequalities"),
  lower(7,"2.R","Expressions, formulae and equations · Check your progress","expressionsReview","expressions-review","algebra-basics","formulas","equations-inequalities"),
  lower(7,"3.1","Multiplying and dividing by powers of 10","digitShifts","powers-of-ten","place-value"),
  lower(7,"3.2","Rounding","roundingReadings","rounding","place-value"),
  lower(7,"3.R","Place value and rounding · Check your progress","placeRoundingReview","place-value-review","place-value"),
  lower(7,"4.1","Ordering decimals","decimalOrder","ordering-decimals","fraction-links","calculating-decimals"),
  lower(7,"4.2","Adding and subtracting decimals","decimalSums","adding-and-subtracting-decimals","calculating-decimals"),
  lower(7,"4.3","Multiplying decimals","decimalProducts","multiplying-decimals","calculating-decimals"),
  lower(7,"4.4","Dividing decimals","decimalDivision","dividing-decimals","calculating-decimals"),
  lower(7,"4.5","Making decimal calculations easier","decimalStrategies","making-decimal-calculations-easier","calculating-fractions","calculating-decimals"),
  lower(7,"4.R","Decimals · Check your progress","decimalsReview","decimals-review","fraction-links","calculating-decimals","calculating-fractions"),
  lower(7,"5.1","A sum of 360°","oneFullTurn","a-sum-of-360-degrees","angle-reasoning","shapes-lines"),
  lower(7,"5.2","Intersecting lines","crossingLines","intersecting-lines","angle-reasoning","shapes-lines"),
  lower(7,"5.3","Drawing lines and quadrilaterals","drawingQuadrilaterals","drawing-lines-and-quadrilaterals","shapes-lines","angle-reasoning"),
  lower(7,"5.R","Angles and constructions · Check your progress","anglesReview","angles-and-constructions-review","angle-reasoning","shapes-lines"),
  lower(7,"5.P","Project 2 · Clock rectangles","clockRectangles","clock-rectangles","shapes-lines","angle-reasoning"),
  lower(7,"6.1","Conducting an investigation","investigation","conducting-an-investigation","collecting-data","sorting-tables","averages-range"),
  lower(7,"6.2","Taking a sample","takingSamples","taking-a-sample","collecting-data","sorting-tables","averages-range"),
  lower(7,"6.R","Collecting data · Check your progress","collectingReview","collecting-data-review","collecting-data","sorting-tables","averages-range"),
  lower(7,"7.1","Ordering fractions","orderingFractions","ordering-fractions","fraction-links","calculating-fractions"),
  lower(7,"7.2","Adding mixed numbers","mixedSums","adding-mixed-numbers","calculating-fractions"),
  lower(7,"7.3","Multiplying fractions","fractionProducts","multiplying-fractions","calculating-fractions"),
  lower(7,"7.4","Dividing fractions","fractionDivision","dividing-fractions","calculating-fractions"),
  lower(7,"7.5","Making fraction calculations easier","fractionStrategies","making-fraction-calculations-easier","calculating-fractions"),
  lower(7,"7.R","Fractions · Check your progress","fractionsReview","fractions-review","calculating-fractions","fraction-links"),
  lower(7,"7.P","Project 3 · Fraction averages","fractionAverages","fraction-averages","fraction-links","calculating-fractions","averages-range"),
  lower(7,"8.1","Identifying the symmetry of 2D shapes","shapeSymmetry","identifying-the-symmetry-of-2d-shapes","polygons-symmetry"),
  lower(7,"8.2","Circles and polygons","circlesPolygons","circles-and-polygons","shapes-lines","polygons-symmetry"),
  lower(7,"8.3","Recognising congruent shapes","recognisingCongruent","recognising-congruent-shapes","shapes-lines"),
  lower(7,"8.4","3D shapes","threeDimensional","three-dimensional-shapes","solids-volume","views-surface"),
  lower(7,"8.R","Shapes and symmetry · Check your progress","shapesSymmetryReview","shapes-and-symmetry-review","polygons-symmetry","shapes-lines","solids-volume","views-surface"),
  lower(7,"9.1","Generating sequences (1)","generatingSequencesOne","generating-sequences-one","sequences"),
  lower(7,"9.2","Generating sequences (2)","generatingSequencesTwo","generating-sequences-two","sequences"),
  lower(7,"9.3","Using the nth term","usingNthTerm","using-the-nth-term","sequences"),
  lower(7,"9.4","Representing simple functions","simpleFunctions","representing-simple-functions","functions"),
  lower(7,"9.R","Sequences and functions · Check your progress","sequencesFunctionsReview","sequences-and-functions-review","sequences","functions"),
  lower(7,"9.P","Project 4 · Mole and goose","moleGoose","mole-and-goose","sequences"),
  lower(7,"10.1","Fractions, decimals and percentages","fractionPercents","fractions-decimals-and-percentages","fraction-links"),
  lower(7,"10.2","Percentages large and small","extremePercents","percentages-large-and-small","fraction-links"),
  lower(7,"10.R","Percentages · Check your progress","percentagesReview","percentages-review","fraction-links"),
  lower(7,"11.1","Functions","contextFunctions","functions","functions","straight-line-graphs","rate-graphs"),
  lower(7,"11.2","Graphs of functions","functionGraphs","graphs-of-functions","straight-line-graphs","functions"),
  lower(7,"11.3","Lines parallel to the axes","axisParallels","lines-parallel-to-the-axes","straight-line-graphs"),
  lower(7,"11.4","Interpreting graphs","graphStories","interpreting-graphs","rate-graphs","functions"),
  lower(7,"11.R","Graphs · Check your progress","graphsReview","graphs-review","straight-line-graphs","functions","rate-graphs"),
  lower(7,"11.P","Project 5 · Four steps","fourSteps","four-steps","straight-line-graphs"),
  lower(7,"12.1","Simplifying ratios","simplifyRatios","simplifying-ratios","ratio-proportion","scales-coordinates"),
  lower(7,"12.2","Sharing in a ratio","ratioShares","sharing-in-a-ratio","ratio-proportion"),
  lower(7,"12.3","Using direct proportion","unitRates","using-direct-proportion","ratio-proportion","scales-coordinates"),
  lower(7,"12.R","Ratio and proportion · Check your progress","ratioReview","ratio-and-proportion-review","ratio-proportion"),
  lower(7,"13.1","The probability scale","chanceMarks","the-probability-scale","probability-language","probability-experiments"),
  lower(7,"13.2","Mutually exclusive outcomes","exclusive","mutually-exclusive-outcomes","probability-language","probability-experiments"),
  lower(7,"13.3","Experimental probabilities","trialRecords","experimental-probabilities","probability-experiments"),
  lower(7,"13.R","Probability · Check your progress","probabilityReview","probability-review","probability-language","probability-experiments"),
  lower(7,"14.1","Maps and plans","floorPlans","maps-and-plans","scales-coordinates","transformations","shapes-lines"),
  lower(7,"14.2","The distance between two points","pointDistances","the-distance-between-two-points","scales-coordinates","shapes-lines"),
  lower(7,"14.3","Translating 2D shapes","slideShapes","translating-2d-shapes","scales-coordinates","shapes-lines"),
  lower(7,"14.4","Reflecting shapes","axisMirror","reflecting-shapes","transformations","shapes-lines"),
  lower(7,"14.5","Rotating shapes","turnShapes","rotating-shapes","transformations","shapes-lines"),
  lower(7,"14.6","Enlarging shapes","scaleShapes","enlarging-shapes","transformations","shapes-lines"),
  lower(7,"14.R","Position and transformation · Check your progress","positionReview","position-and-transformation-review","scales-coordinates","transformations","shapes-lines"),
  lower(7,"15.1","Converting between units for area","areaUnits","converting-between-units-for-area","area"),
  lower(7,"15.2","Using hectares","hectares","using-hectares","area"),
  lower(7,"15.3","The area of a triangle","triangleMeasure","the-area-of-a-triangle","area"),
  lower(7,"15.4","Calculating the volume of cubes and cuboids","volumeLayers","calculating-the-volume-of-cubes-and-cuboids","solids-volume"),
  lower(7,"15.5","Calculating the surface area of cubes and cuboids","netFaces","calculating-the-surface-area-of-cubes-and-cuboids","views-surface","solids-volume","area"),
  lower(7,"15.R","Shapes, area and volume · Check your progress","measureReview","shapes-area-and-volume-review","area","solids-volume","views-surface"),
  lower(7,"15.P","Project 6 · Removing cubes","removingCubes","removing-cubes","solids-volume","views-surface"),
  lower(7,"16.1","Two-way tables","twoWayTables","two-way-tables","sorting-tables","collecting-data","averages-range"),
  lower(7,"16.2","Dual and compound bar charts","pairedCharts","dual-and-compound-bar-charts","sorting-tables","collecting-data"),
  lower(7,"16.3","Pie charts and waffle diagrams","wafflePie","pie-charts-and-waffle-diagrams","sorting-tables","collecting-data"),
  lower(7,"16.4","Infographics","posters","infographics","sorting-tables","collecting-data"),
  lower(7,"16.5","Representing data","representData","representing-data","sorting-tables","collecting-data"),
  lower(7,"16.6","Using statistics","usingStatistics","using-statistics","averages-range","sorting-tables","collecting-data"),
  lower(7,"16.R","Interpreting results · Check your progress","resultsReview","interpreting-results-review","sorting-tables","collecting-data","averages-range"),
  lower(8,"1.1","Factors, multiples and primes","stageEightFactors","","factors-multiples","integer-calculations"),
  lower(8,"1.2","Multiplying and dividing integers","signedOperations","multiplying-and-dividing-integers","integer-calculations"),
  lower(8,"1.3","Square roots and cube roots","rootsAndSets","square-roots-and-cube-roots","integer-calculations","factors-multiples"),
  lower(8,"1.4","Indices","indexPatterns","indices","integer-calculations","factors-multiples"),
  lower(8,"1.R","Integers · Check your progress","integerCheckpoint","integers-review","factors-multiples","integer-calculations"),
  lower(8,"2.1","Constructing expressions","buildExpressions","constructing-expressions","expressions"),
  lower(8,"2.2","Using expressions and formulae","applyFormulae","using-expressions-and-formulae","equations-intervals","expressions"),
  lower(8,"2.3","Expanding brackets","expandTerms","expanding-brackets","expressions"),
];
const titles:Record<LowerStage,Record<string,string>>={
  7:{"1":"Integers","2":"Expressions, formulae and equations","3":"Place value and rounding","4":"Decimals","5":"Angles and constructions","6":"Collecting data","7":"Fractions","8":"Shapes and symmetry","9":"Sequences and functions","10":"Percentages","11":"Graphs","12":"Ratio and proportion","13":"Probability","14":"Position and transformation","15":"Shapes, area and volume","16":"Interpreting results"},
  8:{"1":"Integers","2":"Expressions, formulae and equations"},
  9:{}
};
export const lowerReaderPath=(topic:LowerReader)=>"/courses/maths4u-0862-stage-"+topic.split("-")[2].slice(1)+"/topics/"+topic;
export const lowerLessonsFor=(topic:string)=>lowerLessons.filter(item=>item.topic===topic||item.related.some(id=>id===topic));
export function lowerBook(stage:LowerStage){
  const course=lowerLessons.filter(item=>item.stage===stage);
  return {course,chapters:titles[stage],chapterStarts:course.filter(item=>item.section.endsWith(".1")),
    code:"0862",level:"Stage "+stage,title:"Lower Secondary Mathematics",store:"0862.s"+stage};
}
