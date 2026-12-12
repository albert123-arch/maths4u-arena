import {additionalExperiment} from "./additional-workshop";
import additionalStudy from "../../content/original/0606/night-study.json";
import { statisticsCard, withStatisticsCard } from "./statistics-cards";
import {hookePresentation,hookeInputLabels} from './hooke-math-display';
import quadratics from "../../content/original/9709-p1/quadratics-study.json";
import functions from "../../content/original/9709-p1/functions-study.json";
import coordinateGeometry from "../../content/original/9709-p1/coordinate-geometry-study.json";
import circularMeasure from "../../content/original/9709-p1/circular-measure-study.json";
import trigonometry from "../../content/original/9709-p1/trigonometry-study.json";
import series from "../../content/original/9709-p1/series-study.json";
import binomialExpansion from "../../content/original/9709-p1/binomial-expansion-study.json";
import differentiation from "../../content/original/9709-p1/differentiation-study.json";
import integration from "../../content/original/9709-p1/integration-study.json";
import crossTopic from "../../content/original/9709-p1/cross-topic-revision-study.json";
import pure3Algebra from "../../content/original/9709-p3/algebra-study.json";
import pure3AlgebraStage12DStudy from "../../content/original/9709-p3/algebra-stage12d-study.json";
import pure3LogarithmsStage12DStudy from "../../content/original/9709-p3/logarithmic-and-exponential-functions-stage12d-study.json";
import pure3FurtherAlgebra from "../../content/original/9709-p3/algebra-extensions-study.json";
import pure3FurtherAlgebraStage12DStudy from "../../content/original/9709-p3/algebra-extensions-stage12d-study.json";
import pure3Logarithms from "../../content/original/9709-p3/logarithmic-and-exponential-functions-study.json";
import pure3Trigonometry from "../../content/original/9709-p3/trigonometry-study.json";
import pure3TrigonometryStage12DStudy from "../../content/original/9709-p3/trigonometry-stage12d-study.json";
import pure3Differentiation from "../../content/original/9709-p3/differentiation-study.json";
import pure3DifferentiationStage12DStudy from "../../content/original/9709-p3/differentiation-stage12d-study.json";
import pure3FurtherCalculusDifferentiation from "../../content/original/9709-p3/differentiation-further-calculus-stage12d-study.json";
import pure3Integration from "../../content/original/9709-p3/integration-study.json";
import pure3IntegrationStage12DStudy from "../../content/original/9709-p3/integration-stage12d-study.json";
import pure3FurtherCalculusIntegration from "../../content/original/9709-p3/integration-further-calculus-stage12d-study.json";
import pure3NumericalMethods from "../../content/original/9709-p3/numerical-methods-study.json";
import pure3NumericalMethodsStage12DStudy from "../../content/original/9709-p3/numerical-methods-stage12d-study.json";
import pure3Vectors from "../../content/original/9709-p3/vectors-study.json";
import pure3VectorsStage12DStudy from "../../content/original/9709-p3/vectors-stage12d-study.json";
import pure3DifferentialEquations from "../../content/original/9709-p3/differential-equations-study.json";
import pure3DifferentialEquationsStage12DStudy from "../../content/original/9709-p3/differential-equations-stage12d-study.json";
import pure3ComplexNumbers from "../../content/original/9709-p3/complex-numbers-study.json";
import pure3ComplexNumbersStage12DStudy from "../../content/original/9709-p3/complex-numbers-stage12d-study.json";
import mechanicsForcesStudy from "../../content/original/9709-m1/forces-and-equilibrium-study.json";
import mechanicsKinematicsStudy from "../../content/original/9709-m1/kinematics-study.json";
import mechanicsMomentumStudy from "../../content/original/9709-m1/momentum-study.json";
import momentumStage12BStudy from "../../content/original/9709-m1/momentum-stage12b-study.json";
import mechanicsNewtonStudy from "../../content/original/9709-m1/newtons-laws-study.json";
import forcesStage12BStudy from "../../content/original/9709-m1/forces-stage12b-study.json";
import frictionStage12BStudy from "../../content/original/9709-m1/friction-stage12b-study.json";
import connectedStage12BStudy from "../../content/original/9709-m1/connected-stage12b-study.json";
import generalMotionStage12BStudy from "../../content/original/9709-m1/general-motion-stage12b-study.json";
import mechanicsEnergyStudy from "../../content/original/9709-m1/energy-work-power-study.json";
import workEnergyStage12BStudy from "../../content/original/9709-m1/work-energy-stage12b-study.json";
import powerStage12BStudy from "../../content/original/9709-m1/power-stage12b-study.json";
import representation from "../../content/original/9709-s1/representation-study.json";
import representationStage12CStudy from "../../content/original/9709-s1/representation-stage12c-study.json";
import centralTendency from "../../content/original/9709-s1/central-tendency-study.json";
import centralTendencyStage12CStudy from "../../content/original/9709-s1/central-tendency-stage12c-study.json";
import variation from "../../content/original/9709-s1/variation-study.json";
import variationStage12CStudy from "../../content/original/9709-s1/variation-stage12c-study.json";
import probability from "../../content/original/9709-s1/probability-study.json";
import probabilityStage12CStudy from "../../content/original/9709-s1/probability-stage12c-study.json";
import counting from "../../content/original/9709-s1/counting-study.json";
import countingStage12CStudy from "../../content/original/9709-s1/counting-stage12c-study.json";
import distributions from "../../content/original/9709-s1/distributions-study.json";
import distributionsStage12CStudy from "../../content/original/9709-s1/distributions-stage12c-study.json";
import binomialGeometric from "../../content/original/9709-s1/binomial-geometric-study.json";
import binomialGeometricStage12CStudy from "../../content/original/9709-s1/binomial-geometric-stage12c-study.json";
import normal from "../../content/original/9709-s1/normal-study.json";
import normalStage12CStudy from "../../content/original/9709-s1/normal-stage12c-study.json";
import study9231Fp1Roots from "../../content/original/9231-fp1/roots-study-v3.json";
import { pureDecisions, pureEntrance } from "./further-decisions";
import furtherLabStudy from "../../content/original/9231-labs/study.json";
import previous9231Fp1Roots from "../../content/original/9231-fp1/roots-study.json";
import study9231Fp1Rational from "../../content/original/9231-fp1/rational-study-v2.json";
import previous9231Fp1Rational from "../../content/original/9231-fp1/rational-study.json";
import previous9231Fp1Summation from "../../content/original/9231-fp1/summation-study.json";
import study9231Fp1Summation from "../../content/original/9231-fp1/summation-study-v2.json";
import previous9231Fp1Matrices1 from "../../content/original/9231-fp1/matrices1-study.json";
import rawStudy9231Fp1Matrices1 from "../../content/original/9231-fp1/matrices1-study-v1.json";
import { matrixStudyPresentation } from "./matrix-display";
import previous9231Fp1Polar from "../../content/original/9231-fp1/polar-study.json";
import study9231Fp1Polar from "../../content/original/9231-fp1/polar-study-v1.json";
import previous9231Fp1Vectors from "../../content/original/9231-fp1/vectors-study.json";
import study9231Fp1Vectors from "../../content/original/9231-fp1/vectors-study-v1.json";
import previous9231Fp1Induction from "../../content/original/9231-fp1/induction-study.json";
import rawStudy9231Fp1Induction from "../../content/original/9231-fp1/induction-study-v2.json";
import previous9231Fp2Hyperbolic from "../../content/original/9231-fp2/hyperbolic-study.json";
import study9231Fp2Hyperbolic from "../../content/original/9231-fp2/hyperbolic-study-v2.json";
import previous9231Fp2Matrices2 from "../../content/original/9231-fp2/matrices2-study.json";
import study9231Fp2Matrices2 from "../../content/original/9231-fp2/matrices2-study-v2.json";
import previous9231Fp2Differentiation from "../../content/original/9231-fp2/differentiation-study.json";
import study9231Fp2Differentiation from "../../content/original/9231-fp2/differentiation-study-v1.json";
import previous9231Fp2Integration from "../../content/original/9231-fp2/integration-study.json";
import study9231Fp2Integration from "../../content/original/9231-fp2/integration-study-v1.json";
import previous9231Fp2Complex from "../../content/original/9231-fp2/complex-study.json";
import study9231Fp2Complex from "../../content/original/9231-fp2/complex-study-v1.json";
import previous9231Fp2Ode from "../../content/original/9231-fp2/ode-study.json";
import study9231Fp2Ode from "../../content/original/9231-fp2/ode-study-v1.json";
import previous9231MechanicsProjectiles from "../../content/original/9231-mechanics/projectiles-study.json";
import study9231MechanicsProjectiles from "../../content/original/9231-mechanics/projectiles-study-v1.json";
import previous9231MechanicsEquilibrium from "../../content/original/9231-mechanics/equilibrium-study.json";
import study9231MechanicsEquilibrium from "../../content/original/9231-mechanics/equilibrium-study-v1.json";
import previous9231MechanicsCircular from "../../content/original/9231-mechanics/circular-study.json";
import study9231MechanicsCircular from "../../content/original/9231-mechanics/circular-study-v1.json";
import previous9231MechanicsHooke from "../../content/original/9231-mechanics/hooke-study.json";
import study9231MechanicsHooke from "../../content/original/9231-mechanics/hooke-study-v2.json";
import previous9231MechanicsVariable from "../../content/original/9231-mechanics/variable-study.json";
import study9231MechanicsVariable from "../../content/original/9231-mechanics/variable-study-v2.json";
import previous9231MechanicsMomentum from "../../content/original/9231-mechanics/momentum-study.json";
import study9231MechanicsMomentum from "../../content/original/9231-mechanics/momentum-study-v2.json";
import previous9231StatisticsCrv from "../../content/original/9231-statistics/crv-study.json";
import study9231StatisticsCrv from "../../content/original/9231-statistics/crv-study-v1.json";
import previous9231StatisticsInference from "../../content/original/9231-statistics/inference-study.json";
import study9231StatisticsInference from "../../content/original/9231-statistics/inference-study-v1.json";
import previous9231StatisticsChi2 from "../../content/original/9231-statistics/chi2-study.json";
import study9231StatisticsChi2 from "../../content/original/9231-statistics/chi2-study-v1.json";
import previous9231StatisticsNonparam from "../../content/original/9231-statistics/nonparam-study.json";
import study9231StatisticsNonparam from "../../content/original/9231-statistics/nonparam-study-v1.json";
import previous9231StatisticsPgf from "../../content/original/9231-statistics/pgf-study.json";
import study9231StatisticsPgf from "../../content/original/9231-statistics/pgf-study-v1.json";
import examPracticePaths from "../../content/original/9709-p1/exam-practice-paths.json";
import igcseNumberTypes from "../../content/original/0580/number-types-study.json";
import igcseNumberTypesStage12GStudy from "../../content/original/0580/number-types-stage12g-study.json";
import igcsePowersRoots from "../../content/original/0580/powers-roots-study.json";
import igcsePowersRootsStage12GStudy from "../../content/original/0580/powers-roots-stage12g-study.json";
import igcseNumberSets from "../../content/original/0580/number-sets-study.json";
import igcseNumberSetsStage12GStudy from "../../content/original/0580/number-sets-stage12g-study.json";
import igcseIndicesI from "../../content/original/0580/indices-i-study.json";
import igcseIndicesIStage12GStudy from "../../content/original/0580/indices-i-stage12g-study.json";
import igcseStandardForm from "../../content/original/0580/standard-form-study.json";
import igcseStandardFormStage12GStudy from "../../content/original/0580/standard-form-stage12g-study.json";
import igcseEstimation from "../../content/original/0580/estimation-study.json";
import igcseEstimationStage12GStudy from "../../content/original/0580/estimation-stage12g-study.json";
import igcseCoordinate from "../../content/original/0580/coordinate-geometry-study.json";
import igcseCoordinateStage12GStudy from "../../content/original/0580/coordinate-geometry-stage12g-study.json";
import igcseGeometry from "../../content/original/0580/geometry-study.json";
import igcseGeometryStage12GStudy from "../../content/original/0580/geometry-stage12g-study.json";
import igcseMensuration from "../../content/original/0580/mensuration-study.json";
import igcseMensurationStage12GStudy from "../../content/original/0580/mensuration-stage12g-study.json";
import igcseTrigonometry from "../../content/original/0580/trigonometry-study.json";
import igcseTrigonometryStage12G from "../../content/original/0580/trigonometry-stage12g-study.json";
import igcseTransformations from "../../content/original/0580/transformations-vectors-study.json";
import igcseTransformationsStage12G from "../../content/original/0580/transformations-vectors-stage12g-study.json";
import igcseProbability from "../../content/original/0580/probability-study.json";
import igcseProbabilityStage12G from "../../content/original/0580/probability-stage12g-study.json";
import igcseStatistics from "../../content/original/0580/statistics-study.json";
import igcseStatisticsStage12G from "../../content/original/0580/statistics-stage12g-study.json";
import addmathsFunctions from "../../content/original/0606/functions-study.json";
import addmathsQuadratics from "../../content/original/0606/quadratics-simultaneous-study.json";
import addmathsPolynomials from "../../content/original/0606/factors-polynomials-study.json";
import addmathsEquations from "../../content/original/0606/equations-inequalities-graphs-study.json";
import addmathsLogarithms from "../../content/original/0606/logarithms-exponentials-study.json";
import addmathsStraightLine from "../../content/original/0606/straight-line-graphs-study.json";
import addmathsCircle from "../../content/original/0606/coordinate-circle-study.json";
import addmathsCircularMeasure from "../../content/original/0606/circular-measure-study.json";
import addmathsTrigonometry from "../../content/original/0606/trigonometry-study.json";
import addmathsCounting from "../../content/original/0606/permutations-combinations-study.json";
import addmathsSeries from "../../content/original/0606/series-study.json";
import addmathsDifferentiation1 from "../../content/original/0606/differentiation-1-study.json";
import addmathsVectors from "../../content/original/0606/vectors-study.json";
import addmathsDifferentiation2 from "../../content/original/0606/differentiation-2-study.json";
import addmathsIntegration from "../../content/original/0606/integration-study.json";
import addmathsKinematics from "../../content/original/0606/kinematics-study.json";
import stage7Study from "../../content/original/0862/stage-7-study.json";
import { stageSevenConnections } from "./stage-seven-navigation";
import { withStage7Application } from "./stage7-apply";
import stage7WorkedGeometry from "../../content/original/0862/stage7-worked-geometry.json";
import stage7Conditions from "../../content/original/0862/stage7-condition-editions.json";
import { symmetryTrail } from "./stage7-symmetry";
import { withFractionRoutes } from "./stage7-fractions";
import { puzzleStep } from "./stage7-puzzle-data";
import { withPuzzleStudy } from "./stage7-puzzle-study";
import stage7SpiralEditions from "../../content/original/0862/stage-7-spiral-editions.json";
import stage7NumberModelEditions from "../../content/original/0862/stage7-number-model-editions.json";
import stage7RatioPilot from "../../content/original/0862/stage-7-ratio-pilot-study.json";
import stage7RatioPilotBank from "../../content/original/0862/stage-7-ratio-pilot-bank.json";
import stage7RatioOrdersBank from "../../content/original/0862/stage-7-ratio-orders-bank.json";
import { ratioLabLink, ratioRetryLink, ratioStudyTrail, ratioTransferLink, ratioWholeCheck, ratioWholeRetry } from "./stage7-ratio-review";
import stage7Thinking from "../../content/original/0862/stage-7-thinking-study.json";
import stage8Study from "../../content/original/0862/stage-8-study.json";
import stage8WorkedData from "../../content/original/0862/stage8-worked-data.json";
import stage8Finish from "../../content/original/0862/stage8-finish.json";
import { stage8Extension, stage8Version } from "./stage8-transfer";
import stage8WorkedGraphs from "../../content/original/0862/stage8-worked-graphs.json";
import stage8WorkedModels from "../../content/original/0862/stage8-worked-models.json";
import stage8SpiralEditions from "../../content/original/0862/stage-8-spiral-editions.json";
import stage8RatioMass from "../../content/original/0862/stage-8-ratio-mass-study.json";
import stage8RatioMassBank from "../../content/original/0862/stage-8-ratio-mass-bank.json";
import stage8StraightLines from "../../content/original/0862/stage-8-straight-lines-study.json";
import stage8StraightLinesBank from "../../content/original/0862/stage-8-straight-lines-bank.json";
import stage8Thinking from "../../content/original/0862/stage-8-thinking-study.json";
import stage9Study from "../../content/original/0862/stage-9-study.json";
import {stage9Lesson} from "./stage9-learning";
import stage9SpiralEditions from "../../content/original/0862/stage-9-spiral-editions.json";
import stage9RatioModels from "../../content/original/0862/stage-9-ratio-models-study.json";
import stage9RatioModelsBank from "../../content/original/0862/stage-9-ratio-models-bank.json";
import stage9Thinking from "../../content/original/0862/stage-9-thinking-study.json";
import { checkpointPracticeBlock, checkpointPracticeTitle, checkpointPracticeVersion } from "./0862-checkpoint-practice";
import igcseFunctions from "../../content/original/0580/functions-study.json";
import igcseFunctionsStage12GStudy from "../../content/original/0580/functions-stage12g-study.json";
import igcseDiff from "../../content/original/0580/differentiation-study.json";
import igcseDiffStage12GStudy from "../../content/original/0580/differentiation-stage12g-study.json";
import igcseGraphsFunctions from "../../content/original/0580/graphs-of-functions-study.json";
import igcseGraphsFunctionsStage12GStudy from "../../content/original/0580/graphs-of-functions-stage12g-study.json";
import igcseSketching from "../../content/original/0580/sketching-curves-study.json";
import igcseSketchingStage12GStudy from "../../content/original/0580/sketching-curves-stage12g-study.json";
import igcsePracticalGraphs from "../../content/original/0580/practical-graphs-study.json";
import igcsePracticalGraphsStage12GStudy from "../../content/original/0580/practical-graphs-stage12g-study.json";
import igcseDirectInverse from "../../content/original/0580/algebra-proportion-study.json";
import igcseDirectInverseStage12GStudy from "../../content/original/0580/algebra-proportion-stage12g-study.json";
import igcseSequences from "../../content/original/0580/sequences-study.json";
import igcseSequencesStage12GStudy from "../../content/original/0580/sequences-stage12g-study.json";
import igcseInequalities from "../../content/original/0580/inequalities-study.json";
import igcseInequalitiesStage12GStudy from "../../content/original/0580/inequalities-stage12g-study.json";
import igcseEquations from "../../content/original/0580/equations-study.json";
import igcseEquationsStage12GStudy from "../../content/original/0580/equations-stage12g-study.json";
import igcseIndicesII from "../../content/original/0580/indices-ii-study.json";
import igcseIndicesIIStage12GStudy from "../../content/original/0580/indices-ii-stage12g-study.json";
import igcseAlgebraicFractions from "../../content/original/0580/algebraic-fractions-study.json";
import igcseAlgebraicFractionsStage12GStudy from "../../content/original/0580/algebraic-fractions-stage12g-study.json";
import igcseManipulation from "../../content/original/0580/algebraic-manipulation-study.json";
import igcseManipulationStage12GStudy from "../../content/original/0580/algebraic-manipulation-stage12g-study.json";
import igcseIntroAlgebra from "../../content/original/0580/introduction-to-algebra-study.json";
import igcseIntroAlgebraStage12GStudy from "../../content/original/0580/introduction-to-algebra-stage12g-study.json";
import igcseSurds from "../../content/original/0580/surds-study.json";
import igcseSurdsStage12GStudy from "../../content/original/0580/surds-stage12g-study.json";
import igcseGrowthDecay from "../../content/original/0580/exponential-growth-decay-study.json";
import igcseGrowthDecayStage12GStudy from "../../content/original/0580/exponential-growth-decay-stage12g-study.json";
import igcseMoney from "../../content/original/0580/money-study.json";
import igcseMoneyStage12GStudy from "../../content/original/0580/money-stage12g-study.json";
import igcseTime from "../../content/original/0580/time-study.json";
import igcseTimeStage12GStudy from "../../content/original/0580/time-stage12g-study.json";
import igcseCalculator from "../../content/original/0580/using-a-calculator-study.json";
import igcseCalculatorStage12GStudy from "../../content/original/0580/using-a-calculator-stage12g-study.json";
import igcsePercentages from "../../content/original/0580/percentages-study.json";
import igcsePercentagesStage12GStudy from "../../content/original/0580/percentages-stage12g-study.json";
import igcseRates from "../../content/original/0580/rates-study.json";
import igcseRatesStage12GStudy from "../../content/original/0580/rates-stage12g-study.json";
import igcseRatioProportion from "../../content/original/0580/ratio-proportion-study.json";
import igcseRatioProportionStage12GStudy from "../../content/original/0580/ratio-proportion-stage12g-study.json";
import igcseLimitsOfAccuracy from "../../content/original/0580/limits-of-accuracy-study.json";
import igcseLimitsOfAccuracyStage12GStudy from "../../content/original/0580/limits-of-accuracy-stage12g-study.json";
import igcseFourOperations from "../../content/original/0580/four-operations-study.json";
import igcseFourOperationsStage12GStudy from "../../content/original/0580/four-operations-stage12g-study.json";
import igcseEquivalentForms from "../../content/original/0580/fractions-decimals-percentages-study.json";
import igcseEquivalentFormsStage12GStudy from "../../content/original/0580/fractions-decimals-percentages-stage12g-study.json";
import igcseOrdering from "../../content/original/0580/ordering-study.json";
import igcseOrderingStage12GStudy from "../../content/original/0580/ordering-stage12g-study.json";
import { z } from "zod";
import { displayBankFieldLabel, renderContent } from "./content";
import { monicEquationFeedback, checkExact, checkExactInverseAngle, checkRoundedDecimalPlaces, checkThreeSignificantFigures, isRoundedNumberAnswer, AnswerVariableError, type ExactField, type InverseAngle } from "./exact-answer";
import { answerFormat, exactValueFeedback } from "./square-presentation";
import { fourPlaceFeedback, needsFourPlaceFeedback } from "./s1-answer-precision";
import { furtherStatisticsRoundingTip, lessonAnswerInput, lessonAnswerPrecision, studyPrecisionPolicy, type LessonPrecision } from "./lesson-answer-precision";
import { gradeRequiredAnswer } from "./answer-requirement";
import { stage7AnswerEditions, withAnswerInstruction } from "./stage7-answer-editions";
import { mixedNumberFeedback } from "./mixed-number";
import type { GeometryLabVariant, SketchCurvesVariant, StudyBlock, StudyCheck, StudyCheckResult, StudyExamPractice, StudyLesson, StudySection } from "./study-lesson-model";
import type { SquareExample } from "./square-model";

import {mechanicsInput} from "./mechanics-answer-spec";
type Retry = { answer: string; feedback: string }[];
type StudyField = ExactField & { inverseAngle?: InverseAngle; retry?: Retry; schoolDecimalPlaces?: 0 | 1 | 2 };
export type AuthoredCheck = { kind: "check"; solution: string } & Omit<StudyCheck, "fields"> & (
  | { field: ExactField; retry?: Retry }
  | { fields: StudyField[] }
);
type AuthoredSketchLab = Omit<Extract<StudyBlock, { kind: "sketchCurvesLab" }>, "variants"> & {
  variants: (Omit<SketchCurvesVariant, "check"> & { check: AuthoredCheck })[];
};
type AuthoredGeometryLab = Omit<Extract<StudyBlock, { kind: "igcseGeometryLab" }>, "variants"> & {
  variants: (GeometryLabVariant & { solution: string })[];
};
type AuthoredGuidedChecks = Omit<Extract<StudyBlock, { kind: "guidedChecks" }>, "checks"> & { checks: AuthoredCheck[] };
type AuthoredBlock = Exclude<StudyBlock, { kind: "check" | "sketchCurvesLab" | "igcseGeometryLab" | "guidedChecks" }> |
  AuthoredCheck | AuthoredSketchLab | AuthoredGeometryLab | AuthoredGuidedChecks;
export type AuthoredLesson = Omit<StudyLesson, "sections" | "extraPractice" | "previousChecks"> & {
  updatedOn: string;
  description: string;
  sections: (Omit<StudySection, "blocks" | "intro"> & { intro?: string; blocks: AuthoredBlock[] })[];
  examples: { title: string; question: string; solution: string[] }[];
  revision: { body: string; checks: string; examTip: string };
  extraPractice?: AuthoredCheck[];
  previousChecks?: AuthoredCheck[];
};

const study9231Fp1Matrices1 = matrixStudyPresentation(rawStudy9231Fp1Matrices1);

const study9231Fp1Induction = matrixStudyPresentation(rawStudy9231Fp1Induction);
const lessons = {
  ...igcseNumberTypes,
  ...igcseNumberSets,
  ...igcsePowersRoots,
  ...igcseEquivalentForms,
  ...igcseOrdering,
  ...igcseFourOperations,
  ...igcseIndicesI,
  ...igcseStandardForm,
  ...igcseEstimation,
  ...igcseRatioProportion,
  ...igcseRates,
  ...igcsePercentages,
  ...igcseCalculator,
  ...igcseTime,
  ...igcseMoney,
  ...igcseGrowthDecay,
  ...igcseSurds,
  ...igcseIntroAlgebra,
  ...igcseManipulation,
  ...igcseAlgebraicFractions,
  ...igcseIndicesII,
  ...igcseEquations,
  ...igcseInequalities,
  ...igcseSequences,
  ...igcseDirectInverse,
  ...igcsePracticalGraphs,
  ...igcseSketching,
  ...igcseGraphsFunctions,
  ...igcseDiff,
  ...igcseFunctions,
  ...igcseCoordinate,
  ...igcseGeometry,
  ...igcseMensuration,
  ...igcseTrigonometry,
  ...igcseTransformations,
  ...igcseProbability,
  ...igcseStatistics,
  ...addmathsFunctions,
  ...addmathsQuadratics,
  ...addmathsPolynomials,
  ...addmathsEquations,
  ...addmathsLogarithms,
  ...addmathsStraightLine,
  ...addmathsCircle,
  ...addmathsCircularMeasure,
  ...addmathsTrigonometry,
  ...addmathsCounting,
  ...addmathsSeries,
  ...addmathsDifferentiation1,
  ...addmathsVectors,
  ...addmathsDifferentiation2,
  ...addmathsIntegration,
  ...addmathsKinematics,
  ...stage7Study,
  ...stage7Thinking,
  ...stage8Study,
  ...stage8Thinking,
  ...stage9Study,
  ...stage9Thinking,
  ...igcseLimitsOfAccuracy,
  ...quadratics, ...functions, ...coordinateGeometry, ...circularMeasure, ...trigonometry,
  ...series, ...binomialExpansion, ...differentiation, ...integration, ...crossTopic,
  ...pure3Algebra, ...pure3FurtherAlgebra, ...pure3Logarithms, ...pure3Trigonometry, ...pure3Differentiation, ...pure3Integration, ...pure3NumericalMethods, ...pure3Vectors, ...pure3DifferentialEquations, ...pure3ComplexNumbers, ...mechanicsForcesStudy, ...mechanicsKinematicsStudy, ...mechanicsMomentumStudy, ...mechanicsNewtonStudy, ...mechanicsEnergyStudy,
  ...representation, ...centralTendency, ...variation, ...probability,
  ...counting, ...distributions, ...binomialGeometric, ...normal,
  ...study9231Fp1Roots,
  ...study9231Fp1Rational,
  ...study9231Fp1Summation,
  ...study9231Fp1Matrices1,
  ...study9231Fp1Polar,
  ...study9231Fp1Vectors,
  ...study9231Fp1Induction,
  ...study9231Fp2Hyperbolic,
  ...study9231Fp2Matrices2,
  ...study9231Fp2Differentiation,
  ...study9231Fp2Integration,
  ...study9231Fp2Complex,
  ...study9231Fp2Ode,
  ...study9231MechanicsProjectiles,
  ...study9231MechanicsEquilibrium,
  ...study9231MechanicsCircular,
  ...study9231MechanicsHooke,
  ...study9231MechanicsVariable,
  ...study9231MechanicsMomentum,
  ...study9231StatisticsCrv,
  ...study9231StatisticsInference,
  ...study9231StatisticsChi2,
  ...study9231StatisticsNonparam,
  ...study9231StatisticsPgf,
} as Record<string, AuthoredLesson>;
const examPaths = examPracticePaths as Record<string, Omit<StudyExamPractice, "starters"> & { starters?: StudyExamPractice["starters"] }>;
const furtherCalculus = { ...pure3FurtherCalculusDifferentiation, ...pure3FurtherCalculusIntegration };
const numberStudyEditions = {
  "1.1.0": { ...igcseNumberSetsStage12GStudy, ...igcsePowersRootsStage12GStudy, ...igcseEquivalentFormsStage12GStudy,
    ...igcseOrderingStage12GStudy, ...igcseFourOperationsStage12GStudy, ...igcseIndicesIStage12GStudy,
    ...igcseStandardFormStage12GStudy, ...igcseEstimationStage12GStudy, ...igcseLimitsOfAccuracyStage12GStudy,
    ...igcseRatioProportionStage12GStudy, ...igcseRatesStage12GStudy, ...igcsePercentagesStage12GStudy,
    ...igcseCalculatorStage12GStudy, ...igcseTimeStage12GStudy, ...igcseMoneyStage12GStudy, ...igcseGrowthDecayStage12GStudy,
    ...igcseSurdsStage12GStudy, ...igcseIntroAlgebraStage12GStudy, ...igcseManipulationStage12GStudy,
    ...igcseAlgebraicFractionsStage12GStudy, ...igcseIndicesIIStage12GStudy, ...igcseEquationsStage12GStudy,
    ...igcseInequalitiesStage12GStudy, ...igcseSequencesStage12GStudy, ...igcseDirectInverseStage12GStudy,
    ...igcsePracticalGraphsStage12GStudy, ...igcseGraphsFunctionsStage12GStudy, ...igcseSketchingStage12GStudy, ...igcseDiffStage12GStudy,
    ...igcseFunctionsStage12GStudy, ...igcseGeometryStage12GStudy, ...igcseTrigonometryStage12G,
    ...igcseTransformationsStage12G, ...igcseProbabilityStage12G, ...igcseStatisticsStage12G },
  "1.2.0": { ...igcseNumberTypesStage12GStudy, ...igcseCoordinateStage12GStudy },
  "1.3.0": igcseMensurationStage12GStudy,
  "1.3.1": igcseMensurationStage12GStudy,
} as unknown as Record<string, Record<string, Pick<AuthoredLesson, "sections" | "examples" | "revision" | "extraPractice">>>;

// These question-bank revisions retain the same lesson sections and checkpoints.
function stage7ReviewEdition(key: keyof typeof stage7SpiralEditions) {
  const { previousVersion, clarityVersion, version } = stage7SpiralEditions[key];
  const diagrams = stage7NumberModelEditions.find(item => item.key === key && item.previousVersion === version);
  return { previousVersion, clarityVersion, version, diagramVersion: diagrams?.version };
}

const lowerSecondaryPilotEditions: Record<string, { previousVersion: string; clarityVersion: string; version: string; diagramVersion?: string }> = {
  "lower-0862-s7-fraction-links": stage7ReviewEdition("0862-s7-fractions-ratio"),
  "lower-0862-s7-ratio-proportion": stage7ReviewEdition("0862-s7-fractions-ratio"),
  "lower-0862-s7-explain-with-models": stage7ReviewEdition("0862-s7-mathematical-thinking"),
  "lower-0862-s7-probability-experiments": stage7ReviewEdition("0862-s7-probability"),
  "lower-0862-s8-ratio-proportion": stage8SpiralEditions["0862-s8-fractions-ratio"],
  "lower-0862-s8-straight-lines": stage8SpiralEditions["0862-s8-sequences-graphs"],
  "lower-0862-s9-ratio-models": stage9SpiralEditions["0862-s9-fractions-ratio-proportion"],
  "lower-0862-s9-checkpoint-no-calculator": stage9SpiralEditions["0862-s9-checkpoint-review"],
  "lower-0862-s9-checkpoint-calculator": stage9SpiralEditions["0862-s9-checkpoint-review"],
};

function studyPilotVersion(id: string, version?: string) {
  const edition = lowerSecondaryPilotEditions[id];
  return edition && version && (version === edition.version || version === edition.clarityVersion || version === edition.diagramVersion)
    ? edition.previousVersion : version;
}

function rawLessonById(id: string, version?: string): AuthoredLesson | undefined {
  version = studyPilotVersion(id, version);
  if (version === checkpointPracticeVersion && id.startsWith("lower-0862-s9-checkpoint-")) {
    const paper = checkpointPracticeBlock(id);
    if (paper?.print) {
      const lesson = lessons[id];
      const { paperNumber, minutes } = paper.print;
      const marks = paper.questions.reduce((total, question) => total + question.marks, 0);
      const counterpart = paperNumber === 1 ? "calculator" : "no-calculator";
      const calculator = paperNumber === 1 ? "Work without a calculator." : "You may use a calculator.";
      return {
        ...lesson,
        updatedOn: "2026-12-11",
        sections: [
          ...lesson.sections,
          {
            id: "checkpoint-written-practice",
            title: checkpointPracticeTitle,
            label: "Written practice",
            minutes,
            level: "extension",
            requirementStatus: "optional",
            intro: `<p><strong>Paper ${paperNumber} · ${minutes} minutes · ${marks} marks</strong></p><p>${calculator} Answer all questions on paper. Show your working and open the solutions after you finish.</p>`,
            blocks: [paper],
            studyLinks: [{ title: "Open Paper " + (paperNumber === 1 ? 2 : 1),
              href: "/courses/maths4u-0862-stage-9/topics/lower-0862-s9-checkpoint-" + counterpart + "#checkpoint-written-practice" }],
          },
        ],
      };
    }
  }
  if (id === "lower-0862-s8-straight-lines" && (version === stage8StraightLinesBank.version || version === "1.2.1")) {
    const lesson = lessons[id];
    const course = "/courses/maths4u-0862-stage-8/topics/";
    const practiceLinks = stage8StraightLinesBank.questions.filter(question => question.id.endsWith("-0")).map(question => ({
      title: question.title,
      href: course + id + "?item=" + question.id + "#practice",
    }));
    return {
      ...lesson,
      updatedOn: stage8StraightLines.updatedOn,
      sections: lesson.sections.map(section => {
        if (section.id !== "gradient") return section;
        return {
          ...section,
          minutes: 13,
          blocks: [...section.blocks, ...(stage8StraightLines.blocks as AuthoredBlock[])],
          studyLinks: [
            { title: "Before the lab · Plot points from a table", href: course + "lower-0862-s8-linear-functions#plot" },
            { title: "Next week · Revisit the flat section of a journey", href: "/courses/maths4u-0862-stage-7/topics/lower-0862-s7-rate-graphs#stopped" },
          ],
          practiceLinks,
        };
      }),
      revision: stage8StraightLines.revision,
    };
  }
  if (id === "lower-0862-s9-ratio-models" && version === stage9RatioModelsBank.version) {
    const lesson = lessons[id];
    const course = "/courses/maths4u-0862-stage-9/topics/";
    const practiceLinks = stage9RatioModelsBank.questions.filter(question => question.id.endsWith("-0")).map(question => ({
      title: question.title,
      href: course + id + "?item=" + question.id + "#practice",
    }));
    return {
      ...lesson,
      updatedOn: stage9RatioModels.updatedOn,
      sections: lesson.sections.map(section => {
        if (section.id === "direct") return {
          ...section,
          blocks: [...section.blocks, stage9RatioModels.bridge as AuthoredBlock],
          studyLinks: [
            { title: "Revisit equal parts in Stage 7", href: ratioLabLink.href },
            { title: "Revisit a fixed unit rate in Stage 8", href: "/courses/maths4u-0862-stage-8/topics/lower-0862-s8-ratio-proportion#proportion" },
          ],
        };
        if (section.id === "inverse") return {
          ...section,
          blocks: [...section.blocks, stage9RatioModels.lab as AuthoredBlock],
          practiceLinks,
          studyLinks: [{ title: "Checkpoint mixed review · Find a unit rate", href: course + "lower-0862-s9-checkpoint-calculator#study-check-s3-try-1" }],
        };
        return section;
      }),
      revision: stage9RatioModels.revision,
    };
  }
  if (id === "lower-0862-s8-ratio-proportion" && version === stage8RatioMassBank.version) {
    const lesson = lessons[id];
    const practiceLinks = stage8RatioMassBank.questions.filter(question => question.id.endsWith("-0")).map(question => ({
      title: question.title,
      href: "/courses/maths4u-0862-stage-8/topics/" + id + "?item=" + question.id + "#practice",
    }));
    return {
      ...lesson,
      updatedOn: stage8RatioMass.updatedOn,
      sections: lesson.sections.map(section => {
        if (section.id === "units") return {
          ...section,
          blocks: [stage8RatioMass.warmup as AuthoredCheck, ...section.blocks],
          studyLinks: [{ title: "Revisit two-part sharing in Stage 7", href: ratioLabLink.href }],
        };
        if (section.id === "sharing") return { ...section, blocks: [...section.blocks, stage8RatioMass.lab as AuthoredBlock] };
        return section.id === "proportion" ? { ...section, practiceLinks } : section;
      }),
      revision: stage8RatioMass.revision,
    };
  }
  if (id === "lower-0862-s7-ratio-proportion" && (version === stage7RatioPilotBank.version || version === stage7RatioOrdersBank.version)) {
    const lesson = lessons[id];
    const orders = version === stage7RatioOrdersBank.version ? stage7RatioOrdersBank.questions : [];
    const practiceLinks = [...stage7RatioPilotBank.questions.filter(question => question.id.endsWith("-0")), ...orders].map(question => ({
      title: question.title,
      href: "/courses/maths4u-0862-stage-7/topics/" + id + "?item=" + question.id + "#practice",
    }));
    const orderPractice = orders.length ? practiceLinks.at(-1) : undefined;
    const blocks = (stage7RatioPilot.blocks as AuthoredBlock[]).map(block => block.kind === "twoPartRatioLab" && orderPractice
      ? { ...block, orderGame: { transferHref: orderPractice.href } } : block);
    return {
      ...lesson,
      updatedOn: stage7RatioPilot.updatedOn,
      sections: lesson.sections.map(section => section.id === "share" ? {
        ...section,
        blocks: [...section.blocks, ...blocks],
        practiceLinks,
      } : section),
      revision: stage7RatioPilot.revision,
    };
  }
  const forces = version === "1.1.0" || version === "1.2.0" || version === "1.3.0" ? forcesStage12BStudy[id as keyof typeof forcesStage12BStudy] : undefined;
  const friction = version === "1.2.0" || version === "1.3.0" ? frictionStage12BStudy[id as keyof typeof frictionStage12BStudy] : undefined;
  const connected = version === "1.3.0" ? connectedStage12BStudy[id as keyof typeof connectedStage12BStudy] : undefined;
  const generalMotion = version === "1.2.0" ? generalMotionStage12BStudy[id as keyof typeof generalMotionStage12BStudy] : undefined;
  const momentum = version === "1.1.0" ? momentumStage12BStudy[id as keyof typeof momentumStage12BStudy] : undefined;
  const workEnergy = version === "1.1.0" || version === "1.2.0" ? workEnergyStage12BStudy[id as keyof typeof workEnergyStage12BStudy] : undefined;
  const power = version === "1.2.0" ? powerStage12BStudy[id as keyof typeof powerStage12BStudy] : undefined;
  const representationEdition = version === "1.1.0" ? representationStage12CStudy[id as keyof typeof representationStage12CStudy] : undefined;
  const centreEdition = version === "1.1.0" ? centralTendencyStage12CStudy[id as keyof typeof centralTendencyStage12CStudy] : undefined;
  const variationEdition = version === "1.1.0" ? variationStage12CStudy[id as keyof typeof variationStage12CStudy] : undefined;
  const probabilityEdition = version === "1.1.0" ? probabilityStage12CStudy[id as keyof typeof probabilityStage12CStudy] : undefined;
  const countingEdition = version === "1.1.0" ? countingStage12CStudy[id as keyof typeof countingStage12CStudy] : undefined;
  const distributionsEdition = version === "1.1.0" ? distributionsStage12CStudy[id as keyof typeof distributionsStage12CStudy] : undefined;
  const binomialGeometricEdition = version === "1.1.0" ? binomialGeometricStage12CStudy[id as keyof typeof binomialGeometricStage12CStudy] : undefined;
  const normalEdition = version === "1.1.0" ? normalStage12CStudy[id as keyof typeof normalStage12CStudy] : undefined;
  const pure3AlgebraEdition = version === "1.1.0" ? pure3AlgebraStage12DStudy[id as keyof typeof pure3AlgebraStage12DStudy] : undefined;
  const pure3LogarithmsEdition = version === "1.1.0" ? pure3LogarithmsStage12DStudy[id as keyof typeof pure3LogarithmsStage12DStudy] : undefined;
  const pure3TrigonometryEdition = version === "1.1.0" ? pure3TrigonometryStage12DStudy[id as keyof typeof pure3TrigonometryStage12DStudy] : undefined;
  const calculusVersion = version === "1.1.0" || version === "1.2.0";
  const pure3DifferentiationEdition = calculusVersion ? pure3DifferentiationStage12DStudy[id as keyof typeof pure3DifferentiationStage12DStudy] : undefined;
  const pure3IntegrationEdition = calculusVersion ? pure3IntegrationStage12DStudy[id as keyof typeof pure3IntegrationStage12DStudy] : undefined;
  const pure3FurtherCalculusEdition = version === "1.2.0" ? furtherCalculus[id as keyof typeof furtherCalculus] : undefined;
  const pure3NumericalMethodsEdition = version === "1.1.0" ? pure3NumericalMethodsStage12DStudy[id as keyof typeof pure3NumericalMethodsStage12DStudy] : undefined;
  const pure3FurtherAlgebraEdition = version === "1.1.0" ? pure3FurtherAlgebraStage12DStudy[id as keyof typeof pure3FurtherAlgebraStage12DStudy] : undefined;
  const pure3VectorsEdition = version === "1.1.0" ? pure3VectorsStage12DStudy[id as keyof typeof pure3VectorsStage12DStudy] : undefined;
  const pure3DifferentialEquationsEdition = version === "1.1.0"
    ? pure3DifferentialEquationsStage12DStudy[id as keyof typeof pure3DifferentialEquationsStage12DStudy] : undefined;
  const pure3ComplexNumbersEdition = version === "1.1.0"
    ? pure3ComplexNumbersStage12DStudy[id as keyof typeof pure3ComplexNumbersStage12DStudy] : undefined;
  const numberEdition = version ? numberStudyEditions[version]?.[id] : undefined;
  if (forces || friction || connected || generalMotion || momentum || workEnergy || power || representationEdition ||
    centreEdition || variationEdition || probabilityEdition || countingEdition || distributionsEdition || binomialGeometricEdition ||
    normalEdition || pure3AlgebraEdition || pure3LogarithmsEdition || pure3TrigonometryEdition || pure3DifferentiationEdition ||
    pure3IntegrationEdition || pure3NumericalMethodsEdition || pure3FurtherAlgebraEdition || pure3FurtherCalculusEdition ||
    pure3VectorsEdition || pure3DifferentialEquationsEdition || pure3ComplexNumbersEdition || numberEdition) {
    let lesson = lessons[id];
    for (const edition of [forces, friction, connected, generalMotion, momentum, workEnergy, power, representationEdition,
      centreEdition, variationEdition, probabilityEdition, countingEdition, distributionsEdition, binomialGeometricEdition,
      normalEdition, pure3AlgebraEdition, pure3LogarithmsEdition, pure3TrigonometryEdition, pure3DifferentiationEdition,
      pure3IntegrationEdition, pure3NumericalMethodsEdition, pure3FurtherAlgebraEdition, pure3FurtherCalculusEdition,
      pure3VectorsEdition, pure3DifferentialEquationsEdition, pure3ComplexNumbersEdition, numberEdition]) {
      if (!edition) continue;
      const offset = lesson.examples.length;
      const additions = edition.sections as AuthoredLesson["sections"];
      lesson = {
        ...lesson,
        updatedOn: edition === numberEdition ? "2026-12-11" : "2026-12-10",
        examples: [...lesson.examples, ...edition.examples],
        sections: [...lesson.sections, ...additions.map(section => ({ ...section, blocks: section.blocks.map(block =>
          block.kind === "example" ? { ...block, index: block.index + offset } : block) }))],
        ...("extraPractice" in edition && { extraPractice: [...(lesson.extraPractice ?? []), ...edition.extraPractice as AuthoredCheck[]] }),
        ...("revision" in edition && { revision: edition.revision }),
      };
    }
    return lesson;
  }
  if (id === "orig_quadratics_completing_square" && version === "1.1.0") {
    const lesson = lessons[id];
    return {
      ...lesson,
      updatedOn: "2026-12-10",
      sections: lesson.sections.map(section => section.id === "sketch-parabola"
        ? { ...section, blocks: [...section.blocks, { kind: "parabola", id: "parabola-explorer" }] }
        : section),
    };
  }
  if (id === "orig_functions_inverse_graphs" && version === "1.1.0") {
    const lesson = lessons[id];
    return {
      ...lesson,
      updatedOn: "2026-12-10",
      sections: lesson.sections.map(section => section.id === "reflect-in-the-diagonal"
        ? { ...section, blocks: [...section.blocks, { kind: "inverseReflection", id: "inverse-reflection-explorer" }] }
        : section),
    };
  }
  if (id === "orig_coordinate_geometry_line_circle" && version === "1.1.0") {
    const lesson = lessons[id];
    return {
      ...lesson,
      updatedOn: "2026-12-10",
      sections: lesson.sections.map(section => section.id === "classify-lines-with-a-discriminant"
        ? { ...section, blocks: [...section.blocks, { kind: "lineCircle", id: "line-circle-explorer" }] }
        : section),
    };
  }
  if (id === "orig_circular_measure_segments" && version === "1.1.0") {
    const lesson = lessons[id];
    return {
      ...lesson,
      updatedOn: "2026-12-10",
      sections: lesson.sections.map(section => section.id === "segments-minor-segment-area"
        ? { ...section, blocks: [...section.blocks, { kind: "arcChord", id: "arc-chord-explorer" }] }
        : section),
    };
  }
  if (id === "orig_trigonometry_ratios" && version === "1.1.0") {
    const lesson = lessons[id];
    return {
      ...lesson,
      updatedOn: "2026-12-10",
      sections: lesson.sections.map(section => section.id === "ratios-unit-circle"
        ? { ...section, blocks: [...section.blocks, { kind: "unitCircle", id: "unit-circle-explorer" }] }
        : section),
    };
  }
  if (id === "orig_series_geometric" && version === "1.1.0") {
    const lesson = lessons[id];
    return {
      ...lesson,
      updatedOn: "2026-12-10",
      sections: lesson.sections.map(section => section.id === "geometric-progressions-convergence"
        ? { ...section, blocks: [...section.blocks, { kind: "seriesConvergence", id: "series-convergence-explorer" }] }
        : section),
    };
  }
  if (id === "orig_binomial_expansion_expansion" && version === "1.1.0") {
    const lesson = lessons[id];
    return {
      ...lesson,
      updatedOn: "2026-12-10",
      sections: lesson.sections.map(section => section.id === "binomial-expansions-theorem"
        ? { ...section, blocks: [...section.blocks, { kind: "pascalBinomial", id: "pascal-binomial-explorer" }] }
        : section),
    };
  }
  if (id === "orig_9709_m1_kin_constant" && (version === "1.1.0" || version === "1.2.0")) {
    const lesson = lessons[id];
    return {
      ...lesson,
      updatedOn: "2026-12-10",
      sections: lesson.sections.map(section => section.id === "start-and-end-velocities"
        ? { ...section, blocks: [...section.blocks, { kind: "uniformAcceleration", id: "uniform-acceleration-explorer" }] }
        : section),
    };
  }
  if (id === "orig_integration_areas" && version === "1.1.0") {
    const lesson = lessons[id];
    return {
      ...lesson,
      updatedOn: "2026-12-10",
      sections: lesson.sections.map(section => section.id === "signed-versus-area"
        ? { ...section, blocks: [...section.blocks, { kind: "signedArea", id: "signed-area-explorer" }] }
        : section),
    };
  }
  if (id === "orig_differentiation_derivatives" && version === "1.1.0") {
    const lesson = lessons[id];
    return {
      ...lesson,
      updatedOn: "2026-12-10",
      sections: lesson.sections.map(section => section.id === "derivative-meaning"
        ? { ...section, blocks: [...section.blocks, { kind: "secantTangent", id: "secant-tangent-explorer" }] }
        : section),
    };
  }
  if(version==='1.0.0'&&Object.hasOwn(previous9231MechanicsMomentum,id))return (previous9231MechanicsMomentum as Record<string,AuthoredLesson>)[id];
  if(version && /^1\.0\.[01]$/.test(version)&&Object.hasOwn(previous9231MechanicsVariable,id))return (previous9231MechanicsVariable as Record<string,AuthoredLesson>)[id];
  if(version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(previous9231MechanicsHooke,id))return (previous9231MechanicsHooke as Record<string,AuthoredLesson>)[id];
  if(version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231MechanicsCircular,id))return (previous9231MechanicsCircular as Record<string,AuthoredLesson>)[id];
  // An application release must not activate a new teaching edition ahead of
  // its fingerprint-approved database package. Historical task keys stay pinned.
  if(version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231MechanicsEquilibrium,id))return (previous9231MechanicsEquilibrium as Record<string,AuthoredLesson>)[id];
  if(version === "1.0.0" && Object.hasOwn(study9231MechanicsProjectiles,id))return (previous9231MechanicsProjectiles as Record<string,AuthoredLesson>)[id];
  if (version && /^1\.0\.[012]$/.test(version) && Object.hasOwn(study9231Fp1Roots, id)) {
    return (previous9231Fp1Roots as Record<string, AuthoredLesson>)[id];
  }
  if (version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231Fp1Rational, id)) {
    return (previous9231Fp1Rational as Record<string, AuthoredLesson>)[id];
  }
  if (version === "1.0.0" && Object.hasOwn(study9231Fp1Summation, id)) {
    return (previous9231Fp1Summation as Record<string, AuthoredLesson>)[id];
  }
  if (version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231Fp1Matrices1, id)) {
    return (previous9231Fp1Matrices1 as Record<string, AuthoredLesson>)[id];
  }
  if (version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231Fp1Polar, id)) return (previous9231Fp1Polar as Record<string, AuthoredLesson>)[id];
  if (version === "1.0.0" && Object.hasOwn(study9231Fp1Vectors, id)) return (previous9231Fp1Vectors as Record<string, AuthoredLesson>)[id];
  if (version && /^1\.0\.[34]$/.test(version) && Object.hasOwn(study9231Fp1Induction, id)) return (previous9231Fp1Induction as Record<string, AuthoredLesson>)[id];
  if (version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231Fp2Hyperbolic, id)) return (previous9231Fp2Hyperbolic as Record<string, AuthoredLesson>)[id];
  if (version && /^1\.0\.[012]$/.test(version) && Object.hasOwn(study9231Fp2Matrices2, id)) return (previous9231Fp2Matrices2 as Record<string, AuthoredLesson>)[id];
  if (version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231Fp2Integration, id)) return (previous9231Fp2Integration as Record<string, AuthoredLesson>)[id];
  if (version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231Fp2Complex, id)) return (previous9231Fp2Complex as Record<string, AuthoredLesson>)[id];
  if (version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231Fp2Ode, id)) return (previous9231Fp2Ode as Record<string, AuthoredLesson>)[id];
  if (version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231Fp2Differentiation, id)) return (previous9231Fp2Differentiation as Record<string, AuthoredLesson>)[id];
  if (version && /^1\.0\.[012]$/.test(version) && Object.hasOwn(study9231StatisticsCrv, id)) return (previous9231StatisticsCrv as Record<string, AuthoredLesson>)[id];
  if (version === "1.0.0" && Object.hasOwn(study9231StatisticsInference, id)) return (previous9231StatisticsInference as Record<string, AuthoredLesson>)[id];
  if (version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231StatisticsChi2, id)) return (previous9231StatisticsChi2 as Record<string, AuthoredLesson>)[id];
  if (version === "1.0.0" && Object.hasOwn(study9231StatisticsNonparam, id)) return (previous9231StatisticsNonparam as Record<string, AuthoredLesson>)[id];
  if (version && /^1\.0\.[01]$/.test(version) && Object.hasOwn(study9231StatisticsPgf,id)) return (previous9231StatisticsPgf as Record<string,AuthoredLesson>)[id];
  return Object.hasOwn(lessons, id) ? lessons[id] : undefined;
}

const ratioReviewChecks: AuthoredCheck[] = [
  {
    kind: "check",
    id: ratioWholeCheck,
    title: "Which number counts the whole?",
    prompt: "<p>A page has two kinds of stickers: kites and stars. For every 3 kite stickers, there are 5 star stickers. What fraction of all the stickers are kites?</p>",
    field: { key: "answer", label: "Fraction of all the stickers", type: "number", expected: "3/8" },
    hint: "<p>Count the kite stickers and the star stickers in one group. Use the total for the bottom number.</p>",
    retry: [{
      answer: "3/5",
      feedback: "<p>Five counts just the stars. Put both parts together: 3 kites + 5 stars = 8 stickers. Use 8 for the bottom number, then try a fresh question.</p>",
    }],
    solution: String.raw`<p>One group has 3 kites and 8 stickers altogether. The kite stickers are \(\frac{3}{8}\) of the whole.</p>`,
    followUp: { retry: ratioRetryLink, independent: ratioTransferLink },
  },
  {
    kind: "check",
    id: ratioWholeRetry,
    title: "Try it with a new set",
    prompt: "<p>A display uses only blue and white lights. For every 4 blue lights, there are 5 white lights. What fraction of all the lights are blue?</p>",
    field: { key: "answer", label: "Fraction of all the lights", type: "number", expected: "4/9" },
    hint: "<p>How many blue and white lights are there altogether in one group?</p>",
    retry: [{ answer: "4/5", feedback: "<p>Five counts the white lights. Count the blue lights as part of the whole too.</p>" }],
    solution: String.raw`<p>One group has 4 blue lights and 9 lights altogether. The fraction is \(\frac{4}{9}\).</p>`,
    followUp: { independent: ratioTransferLink },
  },
];

type FurtherLabStudy = { version: string; anchor: string; lessonIds: string[]; path: string; section: AuthoredLesson["sections"][number] };
const furtherLabByLesson = new Map(Object.values(furtherLabStudy as unknown as Record<string, FurtherLabStudy>)
  .flatMap(chapter => chapter.lessonIds.map(id => [id,chapter] as const)));

const coordinateInvestigations: Record<string, { after: string; section: AuthoredLesson["sections"][number] }> = {
  "lower-0862-s7-polygons-symmetry": {
    after: "mirror",
    section: {
      id: "symmetry-investigation", title: "Which lines make the outlines match?", label: "Investigate", minutes: 5, level: "core",
      intro: "<p>Test the vertical, horizontal and diagonal lines on the rectangle. Make a prediction before each test. Switch to the square and find which results change.</p>",
      blocks: [
        { kind: "igcseTransformationsLab", model: "symmetry-overlap", id: "symmetry-compare-outlines", title: "Compare a rectangle and a square" },
        {
          kind: "check", id: "square-frame-axes", title: "Apply it to a square frame",
          prompt: "<p>A square picture frame has four identical sides and no markings. How many lines of symmetry does the frame have?</p>",
          field: { key: "count", label: "Number of lines of symmetry", type: "number", expected: "4" },
          hint: "<p>Consider lines through the midpoints of opposite sides and lines joining opposite corners.</p>",
          solution: "<p>Two lines join opposite side midpoints and two diagonals join opposite corners. The frame has four lines of symmetry.</p>",
        },
      ],
      practiceLinks: [{ title: "Practise with new figures", href: "?start=practice#practice" }],
    },
  },
  "lower-0862-s8-translations-reflections": {
    after: "reflect",
    section: {
      id: "mirror-investigation", title: "Find the mirror from a point and its image", label: "Investigate", minutes: 5, level: "core",
      intro: "<p>Predict what happens to the first vertex and its image when the vertical mirror moves one square right. Move the mirror once and compare the two distances to it.</p>",
      blocks: [
        { kind: "igcseTransformationsLab", model: "reflections", id: "find-mirror-model", title: "Move the mirror" },
        {
          kind: "check", id: "mirror-between-new-points", title: "Find a new mirror",
          prompt: "<p>Point A at (6, −2) is reflected to A′ at (2, −2). The mirror is a vertical line. What number goes in x = □?</p>",
          field: { key: "axis", label: "Number in the equation of the mirror", type: "number", expected: "4" },
          hint: "<p>Draw a horizontal segment from A to A′. Where is its midpoint?</p>",
          solution: "<p>The halfway x-coordinate is (6 + 2) ÷ 2 = 4. The mirror is the line x = 4.</p>",
        },
      ],
      practiceLinks: [{ title: "Try practice on a new grid", href: "?start=practice#practice" }],
    },
  },
  "lower-0862-s9-rigid-moves": {
    after: "reflect-translate",
    section: {
      id: "order-investigation", title: "Does the order change the final image?", label: "Investigate", minutes: 5, level: "core",
      intro: "<p>Set a horizontal movement of 3. Predict where the first vertex ends if you translate before reflecting. Reverse the order and compare the intermediate and final images. Then try with a horizontal movement of zero.</p>",
      blocks: [
        { kind: "igcseTransformationsLab", model: "combined-transformations", id: "compare-transformation-orders", title: "Reverse the two steps" },
        {
          kind: "check", id: "order-new-point", title: "Explain with a new point",
          prompt: "<p>Start at A (2, 1). Move 4 units right and 3 units down, then reflect in the y-axis. What is the final x-coordinate?</p>",
          field: { key: "finalX", label: "Final x-coordinate", type: "number", expected: "-6" },
          hint: "<p>Do the translation first. Reflection in the y-axis negates the new x-coordinate.</p>",
          solution: "<p>The translation takes A to (6, −2). The reflection gives (−6, −2). In the opposite order the final point would be (2, −2).</p>",
        },
      ],
      practiceLinks: [{ title: "Try practice on a new grid", href: "?start=practice#practice" }],
    },
  },
};

const stage7AreaInvestigation: AuthoredLesson["sections"][number] = {
  id: "split-area-investigation", title: "Two cuts, one area", label: "Investigate", minutes: 5, level: "core", requirementStatus: "optional",
  intro: "<p>Each grid square is 1 cm². Start at the corner of the notch. Try one vertical cut and one horizontal cut, and work out the total area both ways.</p>",
  blocks: [
    { kind: "igcseMensurationLab", model: "split-area", id: "split-l-shape", title: "Split the L-shaped card", core: true },
    {
      kind: "check", id: "cut-out-rectangle-area", title: "Find the area of a new piece",
      prompt: "<p>A piece of card starts as a 9 cm by 7 cm rectangle. A 4 cm by 3 cm rectangle is cut off at one corner. What area of card is left?</p>",
      field: { key: "area", label: "Area left in cm²", type: "number", expected: "51" },
      hint: "<p>Work out the area of the whole card and the area of the corner that was removed.</p>",
      solution: "<p>The whole card measures 9 × 7 = 63 cm². The removed piece is 4 × 3 = 12 cm². The area left is 63 − 12 = 51 cm².</p>",
    },
  ],
  practiceLinks: [{ title: "Try an area problem with a diagram", href: "?item=lower-0862-s7-area-P02-0#practice" }],
};

const stage8AreaInvestigation: AuthoredLesson["sections"][number] = {
  id: "slide-parallelogram-investigation", title: "Slide a triangle to check the area", label: "Investigate",
  minutes: 5, level: "core", requirementStatus: "optional",
  intro: "<p>Keep the base and perpendicular height fixed. Change the slant, then move the shaded triangle to the right. Look for the same base and height in the rectangle.</p>",
  blocks: [
    { kind: "igcseMensurationLab", model: "slide-parallelogram", id: "slide-the-triangle", title: "Turn the panel into a rectangle", core: true },
    {
      kind: "check", id: "compare-two-panel-areas", title: "Compare two new panels",
      prompt: "<p>Both parallelogram panels have a base of 13 cm. The first panel has perpendicular height 5 cm and a sloping side of 8 cm. The second has perpendicular height 7 cm and a sloping side of 9 cm. How many square centimetres larger is the second panel?</p>",
      field: { key: "difference", label: "Difference in area in cm²", type: "number", expected: "26" },
      hint: "<p>Use the perpendicular height for each panel. Compare their areas.</p>",
      solution: "<p>The areas are 13 × 5 = 65 cm² and 13 × 7 = 91 cm². The second is larger by 91 − 65 = 26 cm².</p>",
    },
  ],
  practiceLinks: [{ title: "Read the dimensions on a new panel", href: "?item=lower-0862-s8-area-distance-P01-0#practice" }],
};

const stage9PythagorasInvestigation: AuthoredLesson["sections"][number] = {
  id: "pythagoras-squares-investigation", title: "See what stays the same when the triangle turns", label: "Investigate",
  minutes: 5, level: "core", requirementStatus: "optional",
  intro: "<p>Start with shorter sides of 3 cm and 4 cm. Predict the area of the highlighted square, then turn the triangle. Find the right-angle mark to check which side is still the hypotenuse.</p>",
  blocks: [
    { kind: "igcseMensurationLab", model: "pythagoras-squares", id: "squares-on-three-sides", title: "Compare the three squares", core: true },
    {
      kind: "check", id: "find-diagonal-brace", title: "Find the length of a brace",
      prompt: "<p>A 9 cm vertical support and a 12 cm horizontal support meet at a right angle. A straight brace joins their free ends. How long is the brace in centimetres?</p>",
      field: { key: "length", label: "Brace length in cm", type: "number", expected: "15" },
      hint: "<p>The brace is opposite the right angle. Add the squares of the two support lengths and take the square root.</p>",
      solution: "<p>The square on the brace has area 81 + 144 = 225 cm². A square of this area has side length 15 cm, so the brace is 15 cm long.</p>",
    },
  ],
  practiceLinks: [{ title: "Find a direct distance on a route", href: "?item=lower-0862-s9-pythagoras-P01-0#practice" }],
};

const stage7VennInvestigation: AuthoredLesson["sections"][number] = {
  id: "venn-overlap-investigation", title: "Count the overlap once", label: "Investigate", minutes: 5, level: "core",
  requirementStatus: "optional",
  intro: "<p>The two group totals stay fixed. Change the overlap and predict how many pupils chose neither. Check your prediction, then try a new group.</p>",
  blocks: [
    { kind: "igcseStatisticsLab", model: "venn-overlap", id: "change-the-overlap", title: "Change who is in both groups" },
    {
      kind: "check", id: "stamp-and-postcard-count", title: "Count a new group",
      prompt: "<p>Of 30 pupils, 16 collect stamps and 12 collect postcards. Seven pupils collect both. How many collect neither?</p>",
      field: { key: "neither", label: "Pupils who collect neither", type: "number", expected: "9" },
      hint: "<p>Find how many collect at least one of the two things. The seven pupils are counted in both totals.</p>",
      solution: "<p>There are 16 + 12 − 7 = 21 pupils who collect at least one. So 30 − 21 = 9 collect neither.</p>",
    },
  ],
  practiceLinks: [{ title: "Try a Venn problem with new counts", href: "?item=lower-0862-s7-sorting-tables-P03-0#practice" }],
};

const stage7GraphInvestigations: Record<string, { after: string; section: AuthoredLesson["sections"][number] }> = {
  "lower-0862-s7-functions": {
    after: "forward",
    section: {
      id: "identify-machine-investigation", title: "Find a rule that fits every row", label: "Investigate",
      minutes: 5, level: "core", requirementStatus: "optional",
      intro: "<p>Read the three inputs and outputs. Choose a rule that works for all three. Predict the output for 7 before revealing it.</p>",
      blocks: [
        { kind: "igcseFunctionsLab", lab: "identify-machine", id: "identify-a-machine", title: "Match the machine to its rule" },
        {
          kind: "check", id: "sticker-sheet-output", title: "Use a new machine",
          prompt: "<p>A machine either adds 6, triples, or triples and then adds 6. It gives 12 for input 2 and 21 for input 5. What output does it give for input 8?</p>",
          field: { key: "output", label: "Output for input 8", type: "number", expected: "30" },
          hint: "<p>Try each rule on both inputs. Which rule matches both outputs?</p>",
          solution: "<p>Tripling and adding 6 gives 3 × 2 + 6 = 12 and 3 × 5 + 6 = 21. For input 8 the output is 3 × 8 + 6 = 30.</p>",
        },
      ],
      practiceLinks: [{ title: "Try a function machine in Practice", href: "?start=practice#practice" }],
    },
  },
  "lower-0862-s7-straight-line-graphs": {
    after: "values",
    section: {
      id: "plot-and-check-line", title: "Check a line with a third point", label: "Investigate",
      minutes: 6, level: "core", requirementStatus: "optional",
      intro: "<p>Use the rule to find y when x is −2, 0 and 2. Plot all three points. Change one coordinate and see where the point leaves the line.</p>",
      blocks: [
        { kind: "igcseCoordinatesLab", lab: "drawing-lines", id: "plot-three-points", title: "Put your points on the grid" },
        {
          kind: "check", id: "fix-third-coordinate", title: "Correct a plotted point",
          prompt: String.raw`<p>A pupil plots (0, 3), (1, 5) and (2, 6) for the line \(y=2x+3\). The first two points are correct. What y-coordinate should the third point have?</p>`,
          field: { key: "y", label: "Correct y-coordinate", type: "number", expected: "7" },
          hint: "<p>Use x = 2 in the equation of the line.</p>",
          solution: "<p>When x = 2, y = 2 × 2 + 3 = 7. The point should be (2, 7).</p>",
        },
      ],
      practiceLinks: [{ title: "Read a horizontal line in Practice", href: "?item=lower-0862-s7-straight-line-graphs-P02-0#practice" }],
    },
  },
};

const stage8SpreadInvestigation: AuthoredLesson["sections"][number] = {
  id: "same-median-different-range", title: "Keep the centre, change the spread", label: "Investigate",
  minutes: 5, level: "core", requirementStatus: "optional",
  intro: "<p>The two plots share a scale. Move Group B’s outside points and predict what stays the same. Then compare the actual medians and ranges.</p>",
  blocks: [
    { kind: "igcseStatisticsLab", model: "compare-spread", id: "compare-two-dot-plots", title: "Compare two sets of readings" },
    {
      kind: "check", id: "difference-between-walk-times", title: "Compare two new sets of times",
      prompt: "<p>One group records walk times of 8, 10, 10, 10 and 12 minutes. Another records 5, 8, 10, 12 and 15 minutes. Both medians are 10 minutes. By how many minutes is the second range larger?</p>",
      field: { key: "difference", label: "Difference between the two ranges in minutes", type: "number", expected: "6" },
      hint: "<p>Subtract the shortest time from the longest in each group. Then compare those two results.</p>",
      solution: "<p>The first range is 12 − 8 = 4 minutes. The second is 15 − 5 = 10 minutes. The difference is 10 − 4 = 6 minutes.</p>",
    },
  ],
  practiceLinks: [{ title: "Compare two different groups in Practice", href: "?item=lower-0862-s8-compare-data-P02-0#practice" }],
};

const workedExampleFigures: Record<string, Record<string, (string | null)[]>> = {
  "1.1.3": stage7WorkedGeometry,
  "1.1.1": stage8WorkedData,
  "1.2.1": stage8WorkedGraphs.examples,
};

const workedModelEditions: Record<string, { version: string; previousVersion: string; examples: (string | null)[] }> = stage8WorkedModels;

const stage8TileInvestigation: AuthoredLesson["sections"][number] = {
  id: "find-the-tile-position", title: "Find the position from the tile count", label: "Investigate",
  minutes: 5, level: "core", requirementStatus: "optional",
  intro: "<p>Keep the starting count and the number of tiles added fixed. Find a figure with 16 tiles. Compare the number of additions with the position of that figure.</p>",
  blocks: [
    { kind: "sequencesLab", lab: "pattern", id: "choose-figure-from-count", title: "Grow the pattern to a target count" },
    {
      kind: "check", id: "find-library-border", title: "Find the figure for a new pattern",
      prompt: "<p>The first border has 9 tiles. Each new figure adds 4 tiles. Which figure number has 33 tiles?</p>",
      field: { key: "position", label: "Figure number", type: "number", expected: "7" },
      hint: "<p>Start with the 9 tiles in figure 1. How many additions of 4 reach 33?</p>",
      solution: "<p>From 9 to 33 there are 24 more tiles. That is 6 additions of 4, so the border is figure 1 + 6 = 7.</p>",
    },
  ],
  practiceLinks: [{ title: "Count tiles in a new pattern", href: "?item=lower-0862-s8-sequences-P02-0#practice" }],
};

function lessonById(id: string, version?: string): AuthoredLesson | undefined {
  const lesson=baseLessonById(id,version);
  if(lesson && (!version || version==="1.1.0") && Object.hasOwn(additionalStudy,id)){
    const extension=additionalStudy[id as keyof typeof additionalStudy];
    const links=["short","written","mixed","diagnostic"].flatMap((group,i)=>{
      const first=extension.practice.find(r=>r.group===group);
      return first?[{title:["Quick check","Written practice","Mixed practice","Starting point"][i],
        href:"/courses/maths4u-0606/topics/"+id+"?item="+encodeURIComponent(first.uid)+"#practice"}]:[];
    });
    return {...lesson,examples:[...lesson.examples,...extension.examples],sections:[
      ...lesson.sections,{id:"additional-workshop",label:"Worked applications",level:"further",minutes:10,
        title:"Choose an example, then try a new question",intro:"Predict the first step. Compare it with the working, then try a question below.",
        blocks:[...additionalExperiment(id) as AuthoredBlock[],...extension.examples.map((_,i)=>({kind:"example" as const,index:lesson.examples.length+i,tryFirst:true}))],
        practiceLinks:links},
    ]};
  }
  const card=statisticsCard(id,version);
  if(lesson && card) return withStatisticsCard(lesson,card);
  if(lesson && id.startsWith("lower-0862-s9-"))return stage9Lesson(id,version,lesson);
  if(lesson && id.startsWith("lower-0862-s8-")){
    const extension=stage8Extension(id,version);
    return extension?{...lesson,sections:[...lesson.sections,extension]}:lesson;
  }
  return withStage7Application(id, version, lesson);
}

function baseLessonById(id: string, version?: string): AuthoredLesson | undefined {
  const conditionEdition = stage7Conditions.editions.find(edition => edition.version === version && edition.lessons.includes(id));
  if (conditionEdition) {
    const lesson = baseLessonById(id, conditionEdition.previousVersion);
    if (lesson && id === "lower-0862-s7-polygons-symmetry" && version === "1.1.4") {
      return { ...lesson, sections: [...lesson.sections, ...symmetryTrail] };
    }
    if (!lesson || id !== "lower-0862-s7-angle-reasoning") return lesson;
    return {
      ...lesson,
      examples: lesson.examples.map((example, index) => {
        const corrected = stage7Conditions.examples.find(item => item.index === index);
        return corrected ? { ...example, question: corrected.question, solution: corrected.solution } : example;
      }),
      revision: {
        ...lesson.revision,
        body: lesson.revision.body.replace(
          /<p><img src="\/assets\/study\/0862\/stage-7\/parallel-angles\.svg"[^>]*><\/p>/,
          stage7Conditions.revisionFigure,
        ),
      },
    };
  }
  const answerEdition = stage7AnswerEditions.find(edition => edition.version === version
    && edition.lessons.some(key => id === "lower-0862-s7-" + key));
  if (answerEdition) {
    const lesson = baseLessonById(id, answerEdition.previousVersion);
    if (lesson && id === "lower-0862-s7-calculating-fractions" && version === "1.3.2") return withFractionRoutes(lesson);
    if (!lesson || id !== "lower-0862-s7-" + answerEdition.focus) return lesson;
    function reviseCheck<T extends AuthoredCheck>(check: T): T {
      const requirement = answerEdition?.checks.get(check.id);
      return requirement && "field" in check ? {
        ...check,
        prompt: withAnswerInstruction(check.prompt, requirement),
        field: { ...check.field, answer_requirement: requirement },
      } : check;
    }
    const finalZero: AuthoredCheck = {
      kind: "check",
      id: "rounding-keep-tenths-zero",
      title: "Keep the final zero",
      prompt: "<p>A piece of ribbon is 3.01 m long. Round its length to 1 decimal place.</p>",
      field: { key: "answer", label: "Length in metres", type: "number", expected: "3.0", answer_requirement: { kind: "decimal-places", places: 1 } },
      hint: "<p>Look at the hundredths digit. Keep one digit after the decimal point.</p>",
      solution: "<p>The hundredths digit is 1. The tenths digit stays at 0, so the answer is 3.0 m.</p>",
    };
    return {
      ...lesson,
      sections: lesson.sections.map(section => ({
        ...section,
        blocks: [
          ...section.blocks.map(block => block.kind === "check" ? reviseCheck(block) : block),
          ...(answerEdition.focus === "place-value" && section.id === "round" ? [finalZero] : []),
        ],
      })),
      ...(lesson.extraPractice && { extraPractice: lesson.extraPractice.map(reviseCheck) }),
    };
  }
  const coordinateVersion = id.startsWith("lower-0862-s7-") && version === "1.2.1" ? "1.2.0"
    : /^lower-0862-s[89]-(translations-reflections|rotations-enlargements|rigid-moves|scale-and-area)$/.test(id) && version === "1.1.1" ? "1.1.0" : version;
  const modelEdition = workedModelEditions[id];
  const modelRevision = modelEdition && modelEdition.version === version ? modelEdition : undefined;
  const lesson = rawLessonById(id, modelRevision?.previousVersion ?? coordinateVersion);
  if (!lesson) return undefined;
  const finished = stage8Finish.examples[id as keyof typeof stage8Finish.examples];
  const diagramQuestions = modelRevision?.examples ?? (version ? workedExampleFigures[version]?.[id] : undefined)
    ?? (finished && version === stage8Version(id.slice(14)) ? finished : undefined);
  const completedLines: Record<number, string> | undefined =
    id === "lower-0862-s8-linear-functions" && version === "1.2.1" ? stage8WorkedGraphs.completed : undefined;
  const raw = diagramQuestions ? {
    ...lesson,
    examples: lesson.examples.map((example, index) => {
      const figure = completedLines?.[index];
      return {
        ...example,
        question: diagramQuestions[index] ?? example.question,
        ...(figure && { solution: [...example.solution.slice(0, -1), example.solution.at(-1) + figure] }),
      };
    }),
  } : lesson;
  const investigation = coordinateInvestigations[id];
  const stage7Geometry = version === "1.1.2" || version === "1.1.3";
  if (investigation && (version === "1.1.1" || id === "lower-0862-s7-polygons-symmetry" && stage7Geometry)) {
    return { ...raw, updatedOn: "2026-12-12", sections: raw.sections.flatMap(section =>
      section.id === investigation.after ? [section, investigation.section] : [section]) };
  }
  if (id === "lower-0862-s7-area" && stage7Geometry) {
    return { ...raw, updatedOn: "2026-12-12", sections: raw.sections.flatMap(section =>
      section.id === "combined" ? [section, stage7AreaInvestigation] : [section]) };
  }
  if (id === "lower-0862-s8-area-distance" && version === "1.1.1") {
    return { ...raw, updatedOn: "2026-12-12", sections: raw.sections.flatMap(section =>
      section.id === "parallelogram" ? [section, stage8AreaInvestigation] : [section]) };
  }
  if (id === "lower-0862-s9-pythagoras" && version === "1.1.1") {
    return { ...raw, updatedOn: "2026-12-12", sections: raw.sections.flatMap(section =>
      section.id === "hypotenuse" ? [section, stage9PythagorasInvestigation] : [section]) };
  }
  const step = version === "1.1.1" ? puzzleStep(id) : -1;
  if (step >= 0) {
    const base = id === "lower-0862-s7-sorting-tables" ? { ...raw, updatedOn: "2026-12-12", sections: raw.sections.flatMap(section =>
      section.id === "sorting" ? [section, stage7VennInvestigation] : [section]) } : raw;
    return withPuzzleStudy(base, step);
  }
  const graphInvestigation = stage7GraphInvestigations[id];
  if (graphInvestigation && version === "1.1.1") {
    return { ...raw, updatedOn: "2026-12-12", sections: raw.sections.flatMap(section =>
      section.id === graphInvestigation.after ? [section, graphInvestigation.section] : [section]) };
  }
  if (id === "lower-0862-s8-compare-data" && version === "1.1.1") {
    return { ...raw, updatedOn: "2026-12-12", sections: raw.sections.flatMap(section =>
      section.id === "compare" ? [section, stage8SpreadInvestigation] : [section]) };
  }
  if (id === "lower-0862-s8-sequences" && version === "1.2.1") {
    return { ...raw, updatedOn: "2026-12-12", sections: raw.sections.flatMap(section =>
      section.id === "tiles" ? [section, stage8TileInvestigation] : [section]) };
  }
  if (id === "lower-0862-s7-transformations" && (version === "1.2.0" || version === "1.2.1")) {
    const workshop: AuthoredLesson["sections"][number] = {
      id:"rotation-workshop", title:"Predict a turn and test it", label:"Investigate", minutes:5, level:"core", intro:"",
      blocks:[
        {kind:"text",title:"Predict first",html:"<p>Set the centre to First vertex. Which corner will stay still after the turn? Choose a different turn and compare the original triangle with its image.</p>"},
        {kind:"igcseTransformationsLab",id:"s7-explore-turn",model:"rotations",title:"Turn a triangle about a fixed point"},
      ],
      studyLinks:[{title:"Try a new turn on your own",href:"?item=s7-rotation-quarter-turn#practice"}],
    };
    const at = raw.sections.findIndex(section => section.id==="rotate");
    const sections = [...raw.sections];
    sections.splice(at<0 ? sections.length : at+1,0,workshop);
    return {...raw,sections,revision:{...raw.revision,
      body:raw.revision.body.replace('A rotation keeps distances and angles unchanged.</p>',
        'A rotation keeps distances and angles unchanged. Name the centre, the angle and the direction. For a half turn, the centre is the midpoint between any point and its image.</p>'
        +'<p><img src="/assets/study/0862/stage-7/quarter-turn.svg" alt="A figure and its image after a quarter turn about O" width="240" height="180"></p>'),
      examTip:"<p>For a turn, mark the centre first. Track one vertex at a time and check its distance from the centre. For an enlargement, state the centre and scale factor.</p>",
    }};
  }
  if (/^fm_(?:hooke|variable|momentum)_/.test(id)) return hookePresentation(raw);
  const lab = furtherLabByLesson.get(id);
  const revisedPure = /^fp[12]_/.test(id) && (!version || version === "1.2.1" || version === "1.2.2" || version === "1.2.3");
  if (lab && (!version || version === lab.version || revisedPure)) {
    const decisions = pureDecisions(id);
    const practice = decisions.length ? {
      extraPractice: [...(raw.extraPractice ?? []), ...decisions, ...pureEntrance(id)],
    } : {};
    if (id === lab.anchor) {
      const section = revisedPure && id === "fp2_ode_forcing" ? {
        ...lab.section, practiceLinks: [
          { title: "Apply initial conditions to free oscillations", href: lab.section.practiceLinks![0].href },
          { title: "Try a forced equation with resonance", href: "/courses/maths4u-9231-fp2/topics/fp2_ode_oscillations?exam=m4u-9231-fp2-06-054-v1#challenge" },
        ],
      } : lab.section;
      return { ...raw, ...practice, sections: [...raw.sections,section] };
    }
    return { ...raw, ...practice, sections: raw.sections.map((section,index) => index === raw.sections.length-1
      ? { ...section, studyLinks: [...(section.studyLinks ?? []), { title: lab.section.title, href: lab.path }] }
      : section) };
  }
  version = studyPilotVersion(id, modelRevision?.previousVersion ?? version);
  const trail = ratioStudyTrail[id];
  if (!trail || (version !== trail.version
    && !(trail.version === stage7RatioPilotBank.version && version === stage7RatioOrdersBank.version))) return raw;
  return {
    ...raw,
    sections: raw.sections.map(section => section.id === trail.section ? {
      ...section,
      studyLinks: trail.links,
      blocks: id === "lower-0862-s7-ratio-proportion" ? [...section.blocks, ...ratioReviewChecks] : section.blocks,
    } : section),
  };
}

export function hasOriginalRevisionStudy(lessonId: string) {
  return Object.hasOwn(crossTopic, lessonId);
}

export function studyMetadata(lessonId: string, version?: string) {
  const lesson = lessonById(lessonId, version);
  return lesson && { updatedOn: lesson.updatedOn, description: lesson.description };
}

// The earlier Quadratics topic view already uses these notes as ordinary HTML.
export function legacyQuadraticsStudy(lessonId: string) {
  const lesson = Object.hasOwn(quadratics, lessonId) ? lessonById(lessonId) : undefined;
  if (!lesson) return undefined;
  return {
    notes: lesson.sections.map(section => [
      "<h2>" + section.title + "</h2>",
      section.intro,
      ...section.blocks.flatMap(block => {
        if (!("html" in block)) return [];
        return [
          ...("title" in block && block.title ? ["<h3>" + block.title + "</h3>"] : []),
          block.html,
          ...("figure" in block && block.figure
            ? ['<p><img src="' + block.figure.src + '" alt="' + block.figure.alt + '"></p>']
            : []),
        ];
      }),
    ].join("\n")).join("\n"),
    examples: lesson.examples.map(example => ({ ...example, solution: example.solution.join("\n") })),
  };
}

function authoredFields(check: AuthoredCheck): StudyField[] {
  return "fields" in check ? check.fields : [{ ...check.field, retry: check.retry }];
}

function displayStudyOptions(options: Record<string, string>, shift: number) {
  const entries = Object.entries(options);
  const offset = entries.length && entries.every(([key]) => /^[A-D]$/.test(key)) ? shift % entries.length : 0;
  return Object.fromEntries([...entries.slice(offset), ...entries.slice(0, offset)].map(([value, html]) => [value, renderContent(html)]));
}

function publicCheck(check: AuthoredCheck, policy: LessonPrecision | undefined, optionShift = 0): { kind: "check" } & StudyCheck {
  const fields = authoredFields(check).map(field => {
    const { key, label, type, variables, dimension, rows, columns, vectorMode, geometry, options, inverseAngle } = field;
    const publicLabel = displayBankFieldLabel(label, key);
    return {
      key, label: publicLabel, type, variables, dimension, ...(field.mechanics && {mechanicsInput:mechanicsInput(field.mechanics)}), ...(field.complex && { complex: true as const }), ...(field.pgf && { pgf: true as const }), ...(rows && columns && { rows, columns }), ...(vectorMode && { vectorMode }), ...(geometry && { geometry }), ...(field.constant && { constantKind: field.constant.kind }),
      ...(/[\\$]/.test(publicLabel) && { labelHtml: renderContent(publicLabel) }),
      ...(options && { options: displayStudyOptions(options, optionShift) }),
      ...(inverseAngle && { inverseAngle: true }),
      ...lessonAnswerPrecision(policy, check.id, field, check.prompt),
    };
  });
  const precisionTip = policy === "further-statistics" && fields.some(field => field.decimalPlaces === 4)
    ? "<p>" + furtherStatisticsRoundingTip + "</p>" : "";
  return {
    kind: "check",
    id: check.id,
    title: check.title,
    prompt: renderContent(check.prompt + precisionTip),
    hint: renderContent(check.hint),
    ...(check.followUp && { followUp: check.followUp }),
    ...(check.workspace && { workspace: check.workspace }),
    ...(/^(?:stats-transfer-|further-lab-|roots-v3-|rational-v2-|series-v2-|matrices-v1-|polar-v1-|vectors-v1-|induction-v2-|hyperbolic-v2-|matrices2-v2-|fp2-integration-v1-|fp2-complex-v1-|fp2-ode-v1-|fp2-differentiation-v1-|fs-crv-v1-|fs-inference-v1-|fs-chi2-v1-|fs-nonparam-v1-|fs-pgf-v1-|fm-projectiles-v1-|fm-equilibrium-v1-|fm-circular-v1-|hl9231-|lm9231-|mo9231-)/.test(check.id) && { solutionAvailable: true as const }),
    fields,
  };
}

function publicBlock(block: AuthoredBlock, policy: LessonPrecision | undefined, optionShift: (check: AuthoredCheck) => number): StudyBlock {
  if (block.kind === "guidedChecks") return {
    ...block, prompt: renderContent(block.prompt),
    checks: block.checks.map(check => publicCheck(check, policy, optionShift(check))),
  };
  if (block.kind === "igcseGeometryLab") return { ...block, variants: block.variants.map(({ id, label, prediction, figure, construction }) => ({
    id, label, prediction: renderContent(prediction), figure, ...(construction && { construction }),
  })) };
  if (block.kind === "sketchCurvesLab") return { ...block, variants: block.variants.map(v => ({
    ...v, check: publicCheck(v.check, policy, optionShift(v.check)),
  })) };
  if (block.kind === "paperTest") return { ...block, questions: block.questions.map(q => ({
    id: q.id, title: q.title, marks: q.marks, question: renderContent(q.question),
    ...(q.paperNumbers && { paperNumbers: q.paperNumbers }),
    solution: block.gated ? "" : renderContent(q.solution),
    ...(!block.gated && {
      hint: q.hint ? renderContent(q.hint) : undefined,
      marking: q.marking ? renderContent(q.marking) : undefined,
      ...(q.solutionGraphic && { solutionGraphic: q.solutionGraphic }),
    }),
  })) };
  if (block.kind === "check") return publicCheck(block, policy, optionShift(block));
  if (block.kind === "statisticsEnrichment") return { ...block, items:block.items.map(item=>({
    id:item.id,title:item.title,prompt:renderContent(item.prompt),chart:item.chart,
  })) };
  if (block.kind === "figure") return { ...block, figure: { ...block.figure, caption: renderContent(block.figure.caption) } };
  if (!("html" in block)) return block;
  return {
    ...block,
    html: renderContent(block.html),
    ...("figure" in block && block.figure ? { figure: { ...block.figure, caption: renderContent(block.figure.caption) } } : {}),
  };
}

const exampleSteps = (example: AuthoredLesson["examples"][number]) => example.solution.map(step => renderContent(step));

export function studyExampleSolution(lessonId: string, index: number, version?: string) {
  const example = lessonById(lessonId, version)?.examples[index];
  return example && exampleSteps(example);
}

export function studyLayout(lessonId: string, version: string | undefined, includeExampleSolutions: false): { study: StudyLesson; examples: SquareExample[] } | undefined;
export function studyLayout(lessonId: string, version?: string): { study: StudyLesson; examples: (SquareExample & { steps: string[] })[] } | undefined;
export function studyLayout(lessonId: string, version?: string, includeExampleSolutions = true) {
  const lesson = lessonById(lessonId, version);
  if (!lesson) return undefined;
  const inherited = examPaths[lessonId] ?? lesson.examPractice;
  const path = /^fm_(?:hooke|variable|momentum)_/.test(lessonId)&&lesson.examPractice?{...inherited,starters:inherited?.starters??[],needs:{...inherited?.needs,...lesson.examPractice.needs}}:inherited;
  const policy = studyPrecisionPolicy(lessonId);
  let choiceIndex = 0;
  const optionShift = (check: AuthoredCheck) => policy === "additional-maths"
    && authoredFields(check).some(field => field.options) ? choiceIndex++ : 0;
  const study: StudyLesson = {
    sections: lesson.sections.map(section => ({
      ...section,
      ...(version === "1.1.0" && (Object.hasOwn(igcseDiffStage12GStudy, lessonId) || Object.hasOwn(igcseFunctionsStage12GStudy, lessonId)) && {
        syllabusTier: "extended" as const, paperNumbers: [2, 4],
      }),
      ...(version === "1.2.0" && Object.hasOwn(igcseCoordinateStage12GStudy, lessonId) && {
        syllabusTier: /-(?:coordinate-gradients|midpoint-length|general-form-lines|perpendicular|perpendicular-bisectors)$/.test(lessonId)
          ? "extended" as const : "core" as const,
      }),
      ...(version === "1.1.0" && Object.hasOwn(igcseGeometryStage12GStudy, lessonId) &&
        ["irregular-polygons", "regions-extended-terms", "polygons-and-lines"].includes(section.id) && {
        syllabusTier: "extended" as const, paperNumbers: [2, 4],
      }),
      intro: section.intro ? renderContent(section.intro) : "",
      blocks: section.blocks.map(block => publicBlock(block, policy, optionShift)),
    })),
    glossary: lesson.glossary.map(word => ({ ...word, definition: renderContent(word.definition) })),
    ...(stageSevenConnections[lessonId]
      ? { previousTopic: lesson.related?.[0], related: [stageSevenConnections[lessonId]] }
      : { related: lesson.related }),
    ...(lesson.sessions && { sessions: lesson.sessions }),
    ...(lesson.extraPractice && { extraPractice: lesson.extraPractice.map(check => publicCheck(check, policy, optionShift(check))) }),
    ...(lesson.previousChecks && { previousChecks: lesson.previousChecks.map(check => publicCheck(check, policy)) }),
    ...(path && { examPractice: {
      needs: path.needs,
      starters: (path.starters ?? []).map(q => ({
        ...q, question: renderContent(q.question), solution: renderContent(q.solution),
        ...(q.hint && { hint: renderContent(q.hint) }),
        ...(q.marking && { marking: renderContent(q.marking) }),
      })),
    } }),
  };
  const examples = lesson.examples.map(example => ({
    title: example.title,
    question: renderContent(example.question),
    solution: "",
    ...(includeExampleSolutions && { steps: exampleSteps(example) }),
  }));
  return /^fm_(?:hooke|variable|momentum)_/.test(lessonId)?hookeInputLabels({study,examples}):{study,examples};
}

export function studyRevision(lessonId: string, version?: string) {
  const lesson = lessonById(lessonId, version);
  if (!lesson) return undefined;
  const { body, checks, examTip } = lesson.revision;
  return { body: renderContent(body), checks: renderContent(checks), examTip: renderContent(examTip) };
}

function studyAnswerMatches(field: StudyField, answer: string, prompt: string) {
  return field.inverseAngle ? checkExactInverseAngle(field, answer, field.inverseAngle) : checkExact(field, answer, prompt);
}

function fieldFeedback(field: StudyField, input: string, check: AuthoredCheck, policy: LessonPrecision | undefined): StudyCheckResult | undefined {
  if (field.answer_requirement && typeof field.expected === "string") {
    const result = gradeRequiredAnswer(field.answer_requirement, field.expected, input);
    if (result.status === "correct") return;
    return { status: result.status === "wrong" ? "retry" : "format", feedback: renderContent("<p>" + result.message + "</p>") };
  }
  const format = { ...field, ...(field.mechanics && {mechanicsInput:mechanicsInput(field.mechanics)}), ...(field.constant && {constantKind:field.constant.kind}), ...lessonAnswerPrecision(policy, check.id, field, check.prompt) };
  const { significantFigures, decimalPlaces, classroom } = format;
  const mixedFeedback = mixedNumberFeedback(format.mixedNumber, input);
  if (mixedFeedback) return { status: "retry", feedback: renderContent("<p>" + mixedFeedback + "</p>") };
  const answer = lessonAnswerInput(policy, field, input, check.prompt, policy === "igcse" || policy === "lower-secondary");
  const mechanics = policy === "mechanics";
  let precisionHint: string | undefined;
  try {
    const correct = significantFigures ? checkThreeSignificantFigures(field, answer, check.prompt, mechanics)
      : decimalPlaces === 0 || decimalPlaces === 1 || decimalPlaces === 2 ? checkRoundedDecimalPlaces(field, answer, decimalPlaces, check.prompt)
      : studyAnswerMatches(field, answer, check.prompt);
    if (decimalPlaces === 4 && (policy === "statistics-1" || !correct) && needsFourPlaceFeedback(field, answer, correct)) {
      const feedback = policy === "further-statistics" ? furtherStatisticsRoundingTip : fourPlaceFeedback;
      return { status: "retry", feedback: renderContent("<p>" + feedback + "</p>") };
    }
    if (correct) return undefined;
    if (format.algebraicForm) return { status: "retry", feedback: renderContent("<p>"+answerFormat(format).en+"</p>") };
    if (format.simplifiedSurd) return { status: "retry", feedback: renderContent("<p>"+answerFormat(format).en+"</p>") };
    const monicHint = monicEquationFeedback(field, answer);
    if (monicHint) return { status: "retry", feedback: renderContent("<p>" + monicHint + "</p>") };
    if (field.constant && /^[+-]?(?:\d*\.\d+|\d+)$/u.test(answer.trim()))precisionHint="<p>Give the exact expression, using pi, e^(...) or ln(...) as needed; keep brackets around a whole denominator.</p>";
    if (!field.mechanics && !field.inverseAngle && isRoundedNumberAnswer(field, answer, mechanics || !!classroom)) {
      precisionHint = "<p>" + (format.mixedNumber || significantFigures || decimalPlaces !== undefined ? answerFormat(format).en : classroom ? "Give the exact value. Use a fraction if the decimal does not terminate." : exactValueFeedback) + "</p>";
    }
  } catch (error) {
    if (error instanceof AnswerVariableError) return {
      status: error.formatOnly ? "format" : "retry",
      feedback: renderContent("<p>" + error.message + "</p>"),
    };
    return { status: "format", feedback: renderContent("<p>" + answerFormat(format).en + "</p>") };
  }

  const matching = field.retry?.find(retry => {
    try { return studyAnswerMatches({ ...field, expected: retry.answer }, answer, check.prompt); }
    catch { return false; }
  });
  const exactAngleHint = field.inverseAngle ? "<p>Use exact inverse trigonometric notation where needed.</p>" : "";
  return { status: "retry", feedback: renderContent(matching?.feedback ?? precisionHint ?? exactAngleHint + check.hint) };
}

const studyAnswer = z.string().trim().min(1).max(400);
export const studyCheckRequest = z.object({
  lessonId: z.string().min(1).max(80),
  id: z.string().min(1).max(128),
  answer: studyAnswer.optional(),
  answers: z.record(z.string().min(1).max(60), studyAnswer)
    .refine(fields => Object.keys(fields).length >= 1 && Object.keys(fields).length <= 12).optional(),
}).strict().refine(data => !!data.answer !== !!data.answers);

export function gradeStudyCheck(lessonId: string, id: string, answers: string | Record<string, string>, version?: string): StudyCheckResult | undefined {
  const lesson = lessonById(lessonId, version);
  const block = lesson?.sections.flatMap(section => section.blocks).find(b => b.kind === "check" && b.id === id)
    ?? lesson?.sections.flatMap(section => section.blocks.flatMap(b => b.kind === "guidedChecks" ? b.checks : [])).find(check => check.id === id)
    ?? lesson?.sections.flatMap(section => section.blocks.flatMap(b => b.kind === "sketchCurvesLab" ? b.variants : [])).find(v => v.check.id === id)?.check
    ?? lesson?.extraPractice?.find(b => b.id === id)
    ?? lesson?.previousChecks?.find(b => b.id === id);
  if (block?.kind !== "check") return undefined;
  const fields = authoredFields(block);
  const values = typeof answers === "string" ? { [fields[0].key]: answers } : answers;
  if (Object.keys(values).length !== fields.length || fields.some(field => !Object.hasOwn(values, field.key) || !values[field.key]?.trim())) {
    return { status: "format", feedback: "<p>Enter an answer in every field.</p>" };
  }
  const policy = studyPrecisionPolicy(lessonId);
  for (const field of fields) {
    const result = fieldFeedback(field, values[field.key], block, policy);
    if (block.workspace?.kind === "fractions" && result?.status === "retry") {
      return { status: "retry", feedback: renderContent("<p>Check <strong>" + field.label + "</strong>.</p>" + block.solution) };
    }
    if (block.workspace?.kind === "symmetry" && result?.status === "retry") {
      return { status: "retry", feedback: renderContent(block.solution) };
    }
    if (result) return fields.length === 1 ? result : {
      ...result, feedback: renderContent("<p><strong>" + field.label + "</strong></p>") + result.feedback,
    };
  }
  return { status: "correct", feedback: renderContent(block.solution) };
}

/** Explicitly enabled self-study help; never returns a private lesson or answer key. */
export function studyCheckSolution(lessonId: string, id: string, version?: string) {
  if (id.startsWith("geometry-model-") || id.startsWith("trigonometry-model-")) {
    const variant = geometryLabVariant(lessonId, id, version);
    return variant ? renderContent(variant.solution) : undefined;
  }
  if (!/^(?:stats-transfer-|further-lab-|roots-v3-|rational-v2-|series-v2-|matrices-v1-|polar-v1-|vectors-v1-|induction-v2-|hyperbolic-v2-|matrices2-v2-|fp2-integration-v1-|fp2-complex-v1-|fp2-ode-v1-|fp2-differentiation-v1-|fs-crv-v1-|fs-inference-v1-|fs-chi2-v1-|fs-nonparam-v1-|fs-pgf-v1-|fm-projectiles-v1-|fm-equilibrium-v1-|fm-circular-v1-|hl9231-|lm9231-|mo9231-)/.test(id)) return undefined;
  const lesson = lessonById(lessonId, version);
  const check = lesson?.sections.flatMap(section => section.blocks).find(block => block.kind === "check" && block.id === id)
    ?? lesson?.sections.flatMap(section => section.blocks.flatMap(block => block.kind === "guidedChecks" ? block.checks : []))
      .find(block => block.id === id)
    ?? lesson?.extraPractice?.find(block => block.id === id);
  return check?.kind === "check" ? renderContent(check.solution) : undefined;
}

function geometryLabVariant(lessonId: string, id: string, version?: string) {
  const lab = lessonById(lessonId, version)?.sections.flatMap(section => section.blocks)
    .find((block): block is AuthoredGeometryLab => block.kind === "igcseGeometryLab");
  return lab?.variants.find(variant => variant.id === id);
}

export function studyGeometryConstruction(lessonId: string, id: string, version?: string) {
  return geometryLabVariant(lessonId, id, version)?.construction;
}

export function studyPaperSolutions(lessonId: string, id: string, version?: string) {
  const paper = lessonById(lessonId, version)?.sections.flatMap(section => section.blocks)
    .find(block => block.kind === "paperTest" && block.gated && block.id === id);
  if (paper?.kind !== "paperTest") return undefined;
  return Object.fromEntries(paper.questions.map(q => [q.id, {
    solution: renderContent(q.solution), ...(q.marking && { marking: renderContent(q.marking) }),
    ...(q.solutionGraphic && { solutionGraphic: q.solutionGraphic }),
  }]));
}

export function studyPaperForPrint(lessonId: string, version?: string) {
  const paper = lessonById(lessonId, version)?.sections.flatMap(section => section.blocks)
    .find(block => block.kind === "paperTest" && block.gated && block.print);
  if (paper?.kind !== "paperTest" || !paper.print) return;
  return {
    ...paper.print,
    questions: paper.questions.map(({ id, title, marks, question }) => ({
      id, title, marks, question: renderContent(question),
    })),
  };
}
