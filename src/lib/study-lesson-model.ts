import type { SquareField } from "./square-model";
import type { MensurationModel } from "./igcse-mensuration-model";
import type { TrigonometryModel } from "./igcse-trigonometry-model";
import type { TransformationsModel } from "./igcse-transformations-model";

export type StudyFigure = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type StudyCheck = {
  id: string;
  title?: string;
  prompt: string;
  fields: (SquareField & { inverseAngle?: boolean; labelHtml?: string })[];
  hint: string;
  solutionAvailable?: true;
  workspace?: { kind: "form" }
    | { kind: "puzzle"; part: "plan" | "table" | "chart" | "scale" | "compare" | "outlier" | "frequency" | "rethink" }
    | { kind: "symmetry"; figure: "fold" | "tiles" | "badges" | "flag" | "kite" }
    | { kind: "fractions"; figure: "rope" | "part" | "cancel" | "measure" | "story" | "jug" | "reverse" | "length" }
    | { kind: "points"; field: string; original?: [number, number][]; close?: true }
    | { kind: "table"; headings: string[]; row: string; fields: string[] };
  followUp?: { retry?: StudyLink; independent: StudyLink };
};

type StudyLink = { title: string; href: string };

export type SketchCurvesVariant = { id: string; axes: string; reference: string; check: StudyCheck; requiredStrokes?: number };

export type StudyBlock =
  | { kind: "guidedChecks"; id: string; title: string; prompt: string; checks: StudyCheck[] }
  | { kind: "furtherLab"; id: string; model: import("./further-lab-model").FurtherLabId }
  | { kind: "polynomialDivision"; id: string }
  | { kind: "polynomialRemainder"; id: string }
  | { kind: "polynomialCubic"; id: string }
  | { kind: "intervalReasoning"; id: string; mode: import("./interval-reasoning-lab").IntervalLabMode }
  | { kind: "parabola"; id: string }
  | { kind: "completingSquare"; id: string }
  | { kind: "quadraticDecision"; id: string; mode: "signs" | "discriminant" }
  | { kind: "lineParabola"; id: string; aim: "intersect" | "tangent" }
  | { kind: "inverseReflection"; id: string }
  | { kind: "lineCircle"; id: string }
  | { kind: "circleConstruction"; id: string; studio: import("./circle-construction").CircleStudio }
  | { kind: "arcChord"; id: string }
  | { kind: "circularMeasureLab"; id: string; mode: import("./circular-measure-lab").CircularMeasureMode | "inverse" }
  | { kind: "unitCircle"; id: string }
  | { kind: "addmathsTrigLab"; id: string; mode: import("./addmaths-trigonometry-lab").TrigStudioMode }
  | { kind: "addmathsCountingLab"; id: string; studio: import("./addmaths-counting-lab").CountingStudio }
  | { kind: "seriesConvergence"; id: string }
  | { kind: "pascalBinomial"; id: string }
  | { kind: "secantTangent"; id: string; normal?: boolean }
  | { kind: "additionalExperiment"; id: string; mode: import("./additional-workshop").Studio }
  | { kind: "signedArea"; id: string }
  | { kind: "uniformAcceleration"; id: string }
  | { kind: "forceLab"; id: string; lab: import("./force-lab-model").ForceLab }
  | { kind: "frictionLab"; id: string; lab: import("./friction-lab-model").FrictionLab }
  | { kind: "connectedLab"; id: string; lab: import("./connected-lab-model").ConnectedLab }
  | { kind: "generalMotionLab"; id: string; lab: import("./general-motion-model").GeneralMotionLab }
  | { kind: "momentumLab"; id: string; lab: import("./m1-momentum-model").MomentumLab }
  | { kind: "workEnergyLab"; id: string; lab: import("./m1-work-energy-model").WorkEnergyLab }
  | { kind: "powerLab"; id: string; lab: import("./m1-power-model").PowerLab }
  | { kind: "representationLab"; id: string; lab: import("./s1-representation-model").RepresentationLab }
  | { kind: "centreLab"; id: string; lab: import("./s1-centre-model").CentreLab }
  | { kind: "variationLab"; id: string; lab: import("./s1-variation-model").VariationLab }
  | { kind: "probabilityLab"; id: string; lab: import("./s1-probability-model").ProbabilityLab }
  | { kind: "countingLab"; id: string; lab: import("./s1-counting-model").CountingLab }
  | { kind: "distributionLab"; id: string; lab: import("./s1-discrete-model").DistributionLab }
  | { kind: "binomialGeometricLab"; id: string; lab: import("./s1-binomial-geometric-model").BinomialGeometricLab }
  | { kind: "normalLab"; id: string; lab: import("./s1-normal-model").NormalLab }
  | { kind: "algebraLab"; id: string; lab: import("./p3-algebra-model").AlgebraLab }
  | { kind: "logarithmLab"; id: string; lab: import("./p3-logarithm-model").LogarithmLab }
  | { kind: "trigonometryLab"; id: string; lab: import("./p3-trigonometry-model").TrigonometryLab }
  | { kind: "differentiationLab"; id: string; lab: import("./p3-differentiation-model").DifferentiationLab }
  | { kind: "integrationLab"; id: string; lab: import("./p3-integration-model").IntegrationLab }
  | { kind: "numericalMethodsLab"; id: string; lab: import("./p3-numerical-methods-model").NumericalMethodsLab }
  | { kind: "furtherAlgebraLab"; id: string; lab: import("./p3-further-algebra-model").FurtherAlgebraLab }
  | { kind: "furtherCalculusLab"; id: string; lab: import("./p3-further-calculus-model").FurtherCalculusLab }
  | { kind: "vectorsLab"; id: string; lab: import("./p3-vectors-model").VectorsLab }
  | { kind: "differentialEquationsLab"; id: string; lab: import("./p3-differential-equations-model").DifferentialEquationsLab }
  | { kind: "complexNumbersLab"; id: string; lab: import("./p3-complex-numbers-model").ComplexNumbersLab }
  | { kind: "numberTypesLab"; id: string; lab: import("./number-types-model").NumberTypesLab }
  | { kind: "setsLab"; id: string; lab: import("./venn-model").SetsLab; sets: import("./venn-model").VennSets }
  | { kind: "powersRootsLab"; id: string; lab: import("./powers-roots-model").PowersRootsLab; methods?: import("./powers-roots-model").PowerMethod[] }
  | { kind: "equivalentFormsLab"; id: string; lab: import("./equivalent-forms-model").EquivalentFormsLab; methods?: import("./powers-roots-model").PowerMethod[] }
  | { kind: "orderingLab"; id: string; lab: import("./ordering-model").OrderingLab; methods?: import("./ordering-model").OrderingMethod[]; cards?: string[][] }
  | { kind: "operationsLab"; id: string; lab: import("./four-operations-model").OperationsLab; methods?: import("./powers-roots-model").PowerMethod[]; orders?: import("./four-operations-model").OrderScenario[] }
  | { kind: "indicesLab"; id: string; lab: import("./indices-i-model").IndicesLab; methodCases?: import("./indices-i-model").IndexMethod[] }
  | { kind: "standardFormLab"; id: string; lab: import("./standard-form-model").StandardFormLab; cases?: import("./standard-form-model").StandardFormCase[]; methods?: import("./standard-form-model").StandardFormMethod[] }
  | ({ kind: "estimationLab"; id: string; lab: import("./estimation-model").EstimationLab } & import("./estimation-model").EstimationScenarios)
  | { kind: "limitsLab"; id: string; lab: import("./limits-of-accuracy-model").LimitsLab; controls: import("./limits-of-accuracy-model").LimitsControl[]; methods?: import("./limits-of-accuracy-model").LimitsMethod[] }
  | { kind: "ratioLab"; id: string; lab: import("./ratio-proportion-model").RatioLab; title: string; controls: import("./ratio-proportion-model").RatioControl[]; methods?: import("./ratio-proportion-model").RatioMethod[] }
  | { kind: "twoPartRatioLab"; id: string; orderGame?: { transferHref: string } }
  | { kind: "massRatioLab"; id: string }
  | { kind: "proportionTableLab"; id: string }
  | { kind: "robotTrackLab"; id: string }
  | { kind: "ratesLab"; id: string; lab: import("./igcse-rates-model").RatesLab; title: string; controls: import("./igcse-rates-model").RatesControl[]; methods?: import("./igcse-rates-model").RatesMethod[] }
  | { kind: "percentagesLab"; id: string; lab: import("./igcse-percentages-model").PercentagesLab; title: string; controls: import("./igcse-percentages-model").PercentagesControl[] }
  | { kind: "calculatorLab"; id: string; lab: import("./igcse-calculator-model").CalculatorLab; title: string; controls: import("./igcse-calculator-model").CalculatorControl[] }
  | { kind: "timeLab"; id: string; lab: import("./igcse-time-model").TimeLab; title: string; controls: import("./igcse-time-model").TimeControl[] }
  | { kind: "moneyLab"; id: string; lab: import("./igcse-money-model").MoneyLab; title: string; controls: import("./igcse-money-model").MoneyControl[] }
  | { kind: "growthDecayLab"; id: string; lab: import("./igcse-growth-decay-model").GrowthDecayLab; title: string; controls: import("./igcse-growth-decay-model").GrowthDecayControl[] }
  | { kind: "surdsLab"; id: string; lab: import("./igcse-surds-model").SurdsLab; title: string; controls: import("./igcse-surds-model").SurdsControl[] }
  | { kind: "introAlgebraLab"; id: string; lab: import("./igcse-intro-algebra-model").IntroAlgebraLab; title: string; controls: import("./igcse-intro-algebra-model").IntroAlgebraControl[] }
  | { kind: "manipulationLab"; id: string; lab: import("./igcse-manipulation-model").ManipulationLab; title: string; controls: import("./igcse-manipulation-model").ManipulationControl[] }
  | { kind: "algebraicFractionsLab"; id: string; lab: import("./igcse-algebraic-fractions-model").AlgebraicFractionsLab; title: string; controls: import("./igcse-algebraic-fractions-model").AlgebraicFractionsControl[] }
  | { kind: "indicesIILab"; id: string; lab: import("./igcse-indices-ii-model").IndicesIILab; title: string; controls: import("./igcse-indices-ii-model").IndicesIIControl[] }
  | { kind: "equationsLab"; id: string; lab: import("./igcse-equations-model").EquationsLab; title: string; controls: import("./igcse-equations-model").EquationsControl[] }
  | { kind: "inequalitiesLab"; id: string; lab: import("./igcse-inequalities-model").InequalitiesLab; title: string; controls: import("./igcse-inequalities-model").InequalitiesControl[] }
  | { kind: "sequencesLab"; id: string; lab: import("./igcse-sequences-model").SequencesLab; title: string }
  | { kind: "algebraProportionLab"; id: string; lab: import("./igcse-algebra-proportion-model").AlgebraProportionLab; title: string }
  | { kind: "practicalGraphsLab"; id: string; lab: import("./igcse-practical-graphs-model").PracticalGraphsLab; title: string }
  | { kind: "functionGraphsLab"; id: string; lab: import("./igcse-function-graphs-model").FunctionGraphsLab; title: string }
  | { kind: "sketchCurvesLab"; id: string; lessonId: string; title: string; variants: SketchCurvesVariant[] }
  | { kind: "igcseDifferentiationLab"; id: string; title: string; lab: import("./igcse-differentiation-model").DifferentiationLab; introduction: string }
  | { kind: "igcseFunctionsLab"; id: string; title: string; lab: import("./igcse-functions-model").FunctionsLab }
  | { kind: "igcseCoordinatesLab"; id: string; title: string; lab: import("./igcse-coordinates-model").CoordinatesLab }
  | { kind: "igcseGeometryLab"; id: string; lessonId: string; title: string; description: string; variants: GeometryLabVariant[] }
  | { kind: "igcseMensurationLab"; id: string; model: MensurationModel; title: string; core: boolean }
  | { kind: "igcseTrigonometryLab"; id: string; model: TrigonometryModel; title: string }
  | { kind: "igcseTransformationsLab"; id: string; model: TransformationsModel; title: string }
  | { kind: "igcseProbabilityLab"; id:string; model:import("./igcse-probability-model").ProbabilityModel; title:string }
  | { kind:"igcseStatisticsLab"; id:string; model:import("../components/igcse-statistics-explorer").StatisticsModel; title:string }
  | { kind:"statisticsEnrichment"; id:string; items:import("../components/statistics-enrichment").StatisticsEnrichmentItem[] }
  | { kind: "figure"; figure: StudyFigure }
  | {kind:"motionlab";id:string;chapter:"variable"|"momentum";mode:number}
  | {kind:"paperTest";id:string;questions:StudyPaperQuestion[];gated?:true;print?: { paperNumber: 1 | 2; minutes: number }}
  | {kind:"hooke";id:string;exploration:string}
  | {kind:"mechanics";id:string;chapter:"circular";exploration:import("@/components/circular-explorer").CircularExploration}
  | {kind:"mechanics";id:string;chapter:"equilibrium";exploration:import("@/components/equilibrium-explorer").EquilibriumExploration}
  | {kind:"mechanics";id:string;chapter:"projectiles";exploration:import("@/components/projectiles-explorer").ProjectileExploration}
  | {kind:"exploration";id:string;exploration:"pgf-builder"|"pgf-convolution"|"pgf-transform"|"pgf-series";moments?:boolean}
  | { kind: "text" | "further"; title?: string; id?: string; html: string }
  | { kind: "key" | "mistake" | "tip"; html: string; figure?: StudyFigure }
  | { kind: "example"; index: number; tryFirst?: boolean; fractionModel?: true }
  | ({ kind: "check" } & StudyCheck);

export type StudySection = {
  id: string;
  previousIds?: string[];
  title: string;
  label: string;
  minutes: number;
  level: "core" | "further" | "extension";
  requirementStatus?: "required" | "optional";
  syllabusTier?: "core" | "extended";
  paperNumbers?: number[];
  objectiveCodes?: string[];
  practiceLinks?: StudyLink[];
  studyLinks?: StudyLink[];
  intro: string;
  blocks: StudyBlock[];
};

export type GeometryLabVariant = {
  id: string;
  label: string;
  prediction: string;
  figure: Omit<StudyFigure, "caption">;
  construction?: readonly [number, number, number];
};

export type StudyPaperQuestion = {
  id: string;
  paperNumbers?: number[];
  title: string;
  marks: number;
  question: string;
  solution: string;
  statementGraphic?: StudyPaperQuestion["solutionGraphic"];
  solutionGraphic?: { svgBase64: string; alt: string; width: number; height: number };
  hint?: string;
  marking?: string;
};

export type StaffStudyAssessment = { id: string; title: string; marks: number; coreMarks?: number; calculatorPolicy: string; questions: StudyPaperQuestion[] };

export type StudyExamPractice = {
  starters: StudyPaperQuestion[];
  needs: Record<string, string[]>;
};

export type StudyLesson = {
  sections: StudySection[];
  glossary: { term: string; definition: string }[];
  related?: { title: string; href: string }[];
  previousTopic?: { title: string; href: string };
  examPractice?: StudyExamPractice;
  extraPractice?: StudyCheck[];
  previousChecks?: StudyCheck[];
  sessions?: StudySession[];
};

export type StudySession = {
  id: string;
  title: string;
  goal: string;
  sections: string[];
  exitChecks: string[];
};

export type StudyCheckpoint = {
  id: string;
  eventKey: string;
  correct: boolean;
  helpUsed: boolean;
  checkedAt: number;
};

export type StudyCheckResult = {
  status: "correct" | "retry" | "format";
  feedback: string;
  checkpoint?: StudyCheckpoint;
};
