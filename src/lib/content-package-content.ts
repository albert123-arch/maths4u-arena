import additionalEditions from "../../content/original/0606/night-editions.json";
import {hookePresentation} from './hooke-math-display';
import {mechanicsOwnerPresentation} from './mechanics-owner-presentation';
// Server-only registry: never import package JSON from a client component.
import roots from "../../content/original/9231-fp1/roots-v1.json";
import rootsLearningV3 from "../../content/original/9231-fp1/roots-learning-v3.json";
import rational from "../../content/original/9231-fp1/rational-v1.json";
import rationalLearningV2 from "../../content/original/9231-fp1/rational-learning-v2.json";
import rationalDomains from "../../content/original/9231-fp1/rational-domains-v1.1.1.json";
import summationLearningV2 from "../../content/original/9231-fp1/summation-learning-v2.json";
import summation from "../../content/original/9231-fp1/summation-v1.json";
import vectorsLearningV1 from "../../content/original/9231-fp1/vectors-learning-v1.json";
import vectors from "../../content/original/9231-fp1/vectors-v1.json";
import inductionLearningV2 from "../../content/original/9231-fp1/induction-learning-v2.json";
import induction from "../../content/original/9231-fp1/induction-v1.json";
import statsCrvLearningV1 from "../../content/original/9231-statistics/crv-learning-v1.json";
import statsCrv from "../../content/original/9231-statistics/crv-v1.json";
import statsInferenceLearningV1 from "../../content/original/9231-statistics/inference-learning-v1.json";
import statsInference from "../../content/original/9231-statistics/inference-v1.json";
import statsChi2 from "../../content/original/9231-statistics/chi2-v1.0.1.json";
import statsChi2LearningV1 from "../../content/original/9231-statistics/chi2-learning-v1.json";
import statsNonparamLearningV1 from "../../content/original/9231-statistics/nonparam-learning-v1.json";
import statsNonparam from "../../content/original/9231-statistics/nonparam-v1.json";
import statsPgfLearningV1 from "../../content/original/9231-statistics/pgf-learning-v1.json";
import statsPgf from "../../content/original/9231-statistics/pgf-v1.json";
import fp2HyperbolicLearningV2 from "../../content/original/9231-fp2/hyperbolic-learning-v2.json";
import fp2Hyperbolic from "../../content/original/9231-fp2/hyperbolic-v1.json";
import fp2Matrices2LearningV2 from "../../content/original/9231-fp2/matrices2-learning-v2.json";
import fp2Matrices2 from "../../content/original/9231-fp2/matrices2-v1.0.1.json";
import mechanicsVariableLearningV2 from "../../content/original/9231-mechanics/variable-learning-v2.json";
import mechanicsVariable from "../../content/original/9231-mechanics/variable-v1.json";
import mechanicsMomentumLearningV2 from "../../content/original/9231-mechanics/momentum-learning-v2.json";
import mechanicsMomentum from "../../content/original/9231-mechanics/momentum-v1.json";
import mechanicsHooke from "../../content/original/9231-mechanics/hooke-v1.json";
import mechanicsHookeLearningV2 from "../../content/original/9231-mechanics/hooke-learning-v2.json";
import mechanicsCircularApplications from "../../content/original/9231-mechanics/circular-applications-revision-v1.json";
import mechanicsCircularLearningV1 from "../../content/original/9231-mechanics/circular-learning-v1.json";
import mechanicsCircular from "../../content/original/9231-mechanics/circular-v1.json";
import mechanicsEquilibriumLearningV1 from "../../content/original/9231-mechanics/equilibrium-learning-v1.json";
import mechanicsEquilibrium from "../../content/original/9231-mechanics/equilibrium-v1.json";
import mechanicsProjectilesLearningV1 from "../../content/original/9231-mechanics/projectiles-learning-v1.json";
import mechanicsProjectiles from "../../content/original/9231-mechanics/projectiles-v1.json";
import fp2OdeLearningV1 from "../../content/original/9231-fp2/ode-learning-v1.json";
import fp2Ode from "../../content/original/9231-fp2/ode-v1.json";
import fp2ComplexLearningV1 from "../../content/original/9231-fp2/complex-learning-v1.json";
import fp2Complex from "../../content/original/9231-fp2/complex-v1.json";
import fp2IntegrationLearningV1 from "../../content/original/9231-fp2/integration-learning-v1.json";
import fp2Integration from "../../content/original/9231-fp2/integration-v1.json";
import fp2DifferentiationLearningV1 from "../../content/original/9231-fp2/differentiation-learning-v1.json";
import fp2Differentiation from "../../content/original/9231-fp2/differentiation-v1.json";
import polarLearningV1 from "../../content/original/9231-fp1/polar-learning-v1.json";
import polar from "../../content/original/9231-fp1/polar-v1.json";
import matrices1LearningV1 from "../../content/original/9231-fp1/matrices1-learning-v1.json";
import matrices1 from "../../content/original/9231-fp1/matrices1-v1.json";
import p1Quadratics from "../../content/original/9709-p1/quadratics-v1.json";
import p1QuadraticsStage12A from "../../content/original/9709-p1/quadratics-stage12a.json";
import p1Functions from "../../content/original/9709-p1/functions-v1.json";
import p1FunctionsStage12A from "../../content/original/9709-p1/functions-stage12a.json";
import p1CoordinateGeometry from "../../content/original/9709-p1/coordinate-geometry-v1.json";
import p1CoordinateGeometryStage12A from "../../content/original/9709-p1/coordinate-geometry-stage12a.json";
import p1CircularMeasure from "../../content/original/9709-p1/circular-measure-v1.json";
import p1CircularMeasureStage12A from "../../content/original/9709-p1/circular-measure-stage12a.json";
import p1Trigonometry from "../../content/original/9709-p1/trigonometry-v1.json";
import p1TrigonometryStage12A from "../../content/original/9709-p1/trigonometry-stage12a.json";
import p1Series from "../../content/original/9709-p1/series-v1.json";
import p1SeriesStage12A from "../../content/original/9709-p1/series-stage12a.json";
import p1BinomialExpansion from "../../content/original/9709-p1/binomial-expansion-v1.json";
import p1BinomialStage12A from "../../content/original/9709-p1/binomial-expansion-stage12a.json";
import p1Differentiation from "../../content/original/9709-p1/differentiation-v1.json";
import p1DifferentiationStage12A from "../../content/original/9709-p1/differentiation-stage12a.json";
import p1Integration from "../../content/original/9709-p1/integration-v1.json";
import p1IntegrationStage12A from "../../content/original/9709-p1/integration-stage12a.json";
import p3Algebra from "../../content/original/9709-p3/algebra-v1.json";
import p3AlgebraStage12D from "../../content/original/9709-p3/algebra-stage12d.json";
import p3FurtherAlgebra from "../../content/original/9709-p3/algebra-extensions-v1.json";
import p3FurtherAlgebraStage12D from "../../content/original/9709-p3/algebra-extensions-stage12d.json";
import p3Logarithms from "../../content/original/9709-p3/logarithmic-and-exponential-functions-v1.json";
import p3LogarithmsStage12D from "../../content/original/9709-p3/logarithmic-and-exponential-functions-stage12d.json";
import p3Trigonometry from "../../content/original/9709-p3/trigonometry-v1.json";
import p3TrigonometryStage12D from "../../content/original/9709-p3/trigonometry-stage12d.json";
import p3Differentiation from "../../content/original/9709-p3/differentiation-v1.json";
import p3DifferentiationStage12D from "../../content/original/9709-p3/differentiation-stage12d.json";
import p3FurtherCalculusDifferentiation from "../../content/original/9709-p3/differentiation-further-calculus-stage12d.json";
import p3Integration from "../../content/original/9709-p3/integration-v1.json";
import p3IntegrationStage12D from "../../content/original/9709-p3/integration-stage12d.json";
import p3FurtherCalculusIntegration from "../../content/original/9709-p3/integration-further-calculus-stage12d.json";
import p3NumericalMethods from "../../content/original/9709-p3/numerical-methods-v1.json";
import p3NumericalMethodsStage12D from "../../content/original/9709-p3/numerical-methods-stage12d.json";
import p3Vectors from "../../content/original/9709-p3/vectors-v1.json";
import p3VectorsStage12D from "../../content/original/9709-p3/vectors-stage12d.json";
import p3DifferentialEquations from "../../content/original/9709-p3/differential-equations-v1.json";
import p3DifferentialEquationsStage12D from "../../content/original/9709-p3/differential-equations-stage12d.json";
import p3ComplexNumbers from "../../content/original/9709-p3/complex-numbers-v1.json";
import p3ComplexNumbersStage12D from "../../content/original/9709-p3/complex-numbers-stage12d.json";
import m1Forces from "../../content/original/9709-m1/forces-and-equilibrium-v1.json";
import m1ForcesStage12B from "../../content/original/9709-m1/forces-and-equilibrium-stage12b-forces.json";
import m1FrictionEquilibrium from "../../content/original/9709-m1/forces-and-equilibrium-stage12b-friction.json";
import m1ConnectedForces from "../../content/original/9709-m1/forces-and-equilibrium-stage12b-connected.json";
import m1Kinematics from "../../content/original/9709-m1/kinematics-v1.json";
import m1VelocityStage12B from "../../content/original/9709-m1/kinematics-stage12b-velocity.json";
import m1GeneralMotionStage12B from "../../content/original/9709-m1/kinematics-stage12b-general-motion.json";
import m1Momentum from "../../content/original/9709-m1/momentum-v1.json";
import m1MomentumStage12B from "../../content/original/9709-m1/momentum-stage12b.json";
import m1Newton from "../../content/original/9709-m1/newtons-laws-v1.json";
import m1NewtonStage12B from "../../content/original/9709-m1/newtons-laws-stage12b-forces.json";
import m1FrictionDynamics from "../../content/original/9709-m1/newtons-laws-stage12b-friction.json";
import m1ConnectedDynamics from "../../content/original/9709-m1/newtons-laws-stage12b-connected.json";
import m1Energy from "../../content/original/9709-m1/energy-work-power-v1.json";
import m1WorkEnergyStage12B from "../../content/original/9709-m1/energy-work-power-stage12b-work-energy.json";
import m1PowerStage12B from "../../content/original/9709-m1/energy-work-power-stage12b-power.json";
import s1Representation from "../../content/original/9709-s1/representation-v1.json";
import s1RepresentationStage12C from "../../content/original/9709-s1/representation-stage12c.json";
import s1CentralTendency from "../../content/original/9709-s1/central-tendency-v1.json";
import s1CentralTendencyStage12C from "../../content/original/9709-s1/central-tendency-stage12c.json";
import s1Variation from "../../content/original/9709-s1/variation-v1.json";
import s1VariationStage12C from "../../content/original/9709-s1/variation-stage12c.json";
import s1Probability from "../../content/original/9709-s1/probability-v1.json";
import s1ProbabilityStage12C from "../../content/original/9709-s1/probability-stage12c.json";
import s1Counting from "../../content/original/9709-s1/counting-v1.json";
import s1CountingStage12C from "../../content/original/9709-s1/counting-stage12c.json";
import s1Distributions from "../../content/original/9709-s1/distributions-v1.json";
import s1DistributionsStage12C from "../../content/original/9709-s1/distributions-stage12c.json";
import s1BinomialGeometric from "../../content/original/9709-s1/binomial-geometric-v1.json";
import s1BinomialGeometricStage12C from "../../content/original/9709-s1/binomial-geometric-stage12c.json";
import s1Normal from "../../content/original/9709-s1/normal-v1.json";
import s1NormalStage12C from "../../content/original/9709-s1/normal-stage12c.json";
import { contentPackageSchema, type ContentPackage } from "./content-package-schema";
import igcseNumberTypes from "../../content/original/0580/number-types-v1.json";
import igcseNumberTypesStage12G from "../../content/original/0580/number-types-stage12g-bank.json";
import igcsePowersRoots from "../../content/original/0580/powers-roots-v1.json";
import igcsePowersRootsStage12G from "../../content/original/0580/powers-roots-stage12g-bank.json";
import igcseNumberSets from "../../content/original/0580/number-sets-v1.json";
import igcseNumberSetsStage12G from "../../content/original/0580/number-sets-stage12g-bank.json";
import igcseFourOperations from "../../content/original/0580/four-operations-v1.json";
import igcseFourOperationsStage12G from "../../content/original/0580/four-operations-stage12g-bank.json";
import igcseEquivalentForms from "../../content/original/0580/fractions-decimals-percentages-v1.json";
import igcseEquivalentFormsStage12G from "../../content/original/0580/fractions-decimals-percentages-stage12g-bank.json";
import igcseOrdering from "../../content/original/0580/ordering-v1.json";
import igcseOrderingStage12G from "../../content/original/0580/ordering-stage12g-bank.json";
import igcseIndicesI from "../../content/original/0580/indices-i-v1.json";
import igcseIndicesIStage12G from "../../content/original/0580/indices-i-stage12g-bank.json";
import igcseStandardForm from "../../content/original/0580/standard-form-v1.json";
import igcseStandardFormStage12G from "../../content/original/0580/standard-form-stage12g-bank.json";
import igcseEstimation from "../../content/original/0580/estimation-v1.json";
import igcseEstimationStage12G from "../../content/original/0580/estimation-stage12g-bank.json";
import igcseCoordinate from "../../content/original/0580/coordinate-geometry-v1.json";
import igcseCoordinateStage12G from "../../content/original/0580/coordinate-geometry-stage12g-bank.json";
import igcseGeometry from "../../content/original/0580/geometry-v1.json";
import igcseGeometryStage12G from "../../content/original/0580/geometry-stage12g-bank.json";
import igcseMensuration from "../../content/original/0580/mensuration-v1.json";
import igcseMensurationStage12G from "../../content/original/0580/mensuration-stage12g-bank.json";
import igcseMensurationDiagrams from "../../content/original/0580/mensuration-stage12g-diagrams.json";
import igcseTrigonometry from "../../content/original/0580/trigonometry-v1.json";
import igcseTrigonometryStage12G from "../../content/original/0580/trigonometry-stage12g-bank.json";
import igcseTransformations from "../../content/original/0580/transformations-vectors-v1.json";
import igcseTransformationsStage12G from "../../content/original/0580/transformations-vectors-stage12g-bank.json";
import igcseProbability from "../../content/original/0580/probability-v1.json";
import igcseProbabilityStage12G from "../../content/original/0580/probability-stage12g-bank.json";
import igcseStatistics from "../../content/original/0580/statistics-v1.json";
import igcseStatisticsStage12G from "../../content/original/0580/statistics-stage12g-bank.json";
import addmathsFunctions from "../../content/original/0606/functions-v1.json";
import addmathsQuadratics from "../../content/original/0606/quadratics-simultaneous-v1.json";
import addmathsQuadraticsCodexRoots from "../../content/original/0606/quadratics-codex-roots-bank.json";
import addmathsQuadraticsCodexRootsExtension from "../../content/original/0606/quadratics-codex-roots-extension.json";
import addmathsQuadraticsCodexTurningPoint from "../../content/original/0606/quadratics-codex-turning-point-bank.json";
import addmathsQuadraticsCodexSketchRange from "../../content/original/0606/quadratics-codex-sketch-range-bank.json";
import addmathsQuadraticsCodexSignDiscriminant from "../../content/original/0606/quadratics-codex-sign-discriminant-bank.json";
import addmathsQuadraticsCodexSystemsTangency from "../../content/original/0606/quadratics-codex-systems-tangency-bank.json";
import addmathsQuadraticsCodexFunctions from "../../content/original/0606/quadratics-codex-functions-bank.json";
import addmathsQuadraticsCodexModulusEquations from "../../content/original/0606/quadratics-codex-modulus-equations-bank.json";
import addmathsPolynomials from "../../content/original/0606/factors-polynomials-v1.json";
import addmathsPolynomialsCodexOperations from "../../content/original/0606/polynomials-codex-operations-bank.json";
import addmathsPolynomialsCodexDivisionRemainders from "../../content/original/0606/polynomials-codex-division-remainders-bank.json";
import addmathsPolynomialsCodexConstraintsRoots from "../../content/original/0606/polynomials-codex-constraints-roots-bank.json";
import addmathsEquations from "../../content/original/0606/equations-inequalities-graphs-v1.json";
import addmathsEquationsCodexModulus from "../../content/original/0606/equations-codex-modulus-bank.json";
import addmathsEquationsCodexIntervals from "../../content/original/0606/equations-codex-intervals-quadratic-bank.json";
import addmathsEquationsCodexGraphs from "../../content/original/0606/equations-codex-graphs-substitution-bank.json";
import addmathsLogarithms from "../../content/original/0606/logarithms-exponentials-v1.json";
import addmathsStraightLine from "../../content/original/0606/straight-line-graphs-v1.json";
import logarithmsRevision from "../../content/original/0606/logarithms-exponentials-revision.json";
import logarithmsCodexFoundations from "../../content/original/0606/logarithms-codex-foundations-bank.json";
import logarithmsCodexEquations from "../../content/original/0606/logarithms-codex-equations-bank.json";
import logarithmsCodexGraphsModels from "../../content/original/0606/logarithms-codex-graphs-models-bank.json";
import straightLineRevision from "../../content/original/0606/straight-line-graphs-revision.json";
import straightLineCodexCoordinates from "../../content/original/0606/lines-codex-coordinate-bank.json";
import straightLineCodexModels from "../../content/original/0606/lines-codex-geometry-models-bank.json";
import addmathsCircle from "../../content/original/0606/coordinate-circle-v1.json";
import circleCodexBank from "../../content/original/0606/circles-codex-bank.json";
import addmathsCircularMeasure from "../../content/original/0606/circular-measure-v1.json";
import circularMeasureCodexBank from "../../content/original/0606/circular-measure-codex-bank.json";
import addmathsTrigonometry from "../../content/original/0606/trigonometry-v1.json";
import trigonometryCodexBank from "../../content/original/0606/trig-codex-bank.json";
import addmathsCounting from "../../content/original/0606/permutations-combinations-v1.json";
import countingCodexBank from "../../content/original/0606/counting-codex-bank.json";
import addmathsSeries from "../../content/original/0606/series-v1.json";
import addmathsDifferentiation1 from "../../content/original/0606/differentiation-1-v1.json";
import differentiation1Revision from "../../content/original/0606/differentiation-1-revision.json";
import addmathsVectors from "../../content/original/0606/vectors-v1.json";
import addmathsDifferentiation2 from "../../content/original/0606/differentiation-2-v1.json";
import differentiation2Revision from "../../content/original/0606/differentiation-2-revision.json";
import addmathsIntegration from "../../content/original/0606/integration-v1.json";
import integrationRevision from "../../content/original/0606/integration-revision.json";
import addmathsKinematics from "../../content/original/0606/kinematics-v1.json";
import igcseFunctions from "../../content/original/0580/functions-v1.json";
import igcseFunctionsStage12G from "../../content/original/0580/functions-stage12g-bank.json";
import igcseDiff from "../../content/original/0580/differentiation-v1.json";
import igcseDiffStage12G from "../../content/original/0580/differentiation-stage12g-bank.json";
import igcseGraphsFunctions from "../../content/original/0580/graphs-of-functions-v1.json";
import igcseGraphsFunctionsStage12G from "../../content/original/0580/graphs-of-functions-stage12g-bank.json";
import igcseSketching from "../../content/original/0580/sketching-curves-v1.json";
import igcseSketchingStage12G from "../../content/original/0580/sketching-curves-stage12g-bank.json";
import igcsePracticalGraphs from "../../content/original/0580/practical-graphs-v1.json";
import igcsePracticalGraphsStage12G from "../../content/original/0580/practical-graphs-stage12g-bank.json";
import igcseDirectInverse from "../../content/original/0580/algebra-proportion-v1.json";
import igcseDirectInverseStage12G from "../../content/original/0580/algebra-proportion-stage12g-bank.json";
import igcseSequences from "../../content/original/0580/sequences-v1.json";
import igcseSequencesStage12G from "../../content/original/0580/sequences-stage12g-bank.json";
import igcseInequalities from "../../content/original/0580/inequalities-v1.json";
import igcseInequalitiesStage12G from "../../content/original/0580/inequalities-stage12g-bank.json";
import igcseEquations from "../../content/original/0580/equations-v1.json";
import igcseEquationsStage12G from "../../content/original/0580/equations-stage12g-bank.json";
import igcseIndicesII from "../../content/original/0580/indices-ii-v1.json";
import igcseIndicesIIStage12G from "../../content/original/0580/indices-ii-stage12g-bank.json";
import igcseAlgebraicFractions from "../../content/original/0580/algebraic-fractions-v1.json";
import igcseAlgebraicFractionsStage12G from "../../content/original/0580/algebraic-fractions-stage12g-bank.json";
import igcseManipulation from "../../content/original/0580/algebraic-manipulation-v1.json";
import igcseManipulationStage12G from "../../content/original/0580/algebraic-manipulation-stage12g-bank.json";
import igcseIntroAlgebra from "../../content/original/0580/introduction-to-algebra-v1.json";
import igcseIntroAlgebraStage12G from "../../content/original/0580/introduction-to-algebra-stage12g-bank.json";
import igcseSurds from "../../content/original/0580/surds-v1.json";
import igcseSurdsStage12G from "../../content/original/0580/surds-stage12g-bank.json";
import igcseGrowthDecay from "../../content/original/0580/exponential-growth-decay-v1.json";
import igcseGrowthDecayStage12G from "../../content/original/0580/exponential-growth-decay-stage12g-bank.json";
import igcseMoney from "../../content/original/0580/money-v1.json";
import igcseMoneyStage12G from "../../content/original/0580/money-stage12g-bank.json";
import igcseTime from "../../content/original/0580/time-v1.json";
import igcseTimeStage12G from "../../content/original/0580/time-stage12g-bank.json";
import igcseCalculator from "../../content/original/0580/using-a-calculator-v1.json";
import igcseCalculatorStage12G from "../../content/original/0580/using-a-calculator-stage12g-bank.json";
import igcsePercentages from "../../content/original/0580/percentages-v1.json";
import igcsePercentagesStage12G from "../../content/original/0580/percentages-stage12g-bank.json";
import igcseRates from "../../content/original/0580/rates-v1.json";
import igcseRatesStage12G from "../../content/original/0580/rates-stage12g-bank.json";
import igcseRatioProportion from "../../content/original/0580/ratio-proportion-v1.json";
import igcseRatioProportionStage12G from "../../content/original/0580/ratio-proportion-stage12g-bank.json";
import igcseLimitsOfAccuracy from "../../content/original/0580/limits-of-accuracy-v1.json";
import igcseLimitsOfAccuracyStage12G from "../../content/original/0580/limits-of-accuracy-stage12g-bank.json";
import stage7NumberCalculation from "../../content/original/0862/stage-7-number-calculation-v1.json";
import stage7NumberClarity from "../../content/original/0862/stage-7-number-clarity-bank.json";
import stage7SpiralEditions from "../../content/original/0862/stage-7-spiral-editions.json";
import stage7Rotation from "../../content/original/0862/stage-7-rotation-visuals.json";
import coordinateVisualEditions from "../../content/original/0862/coordinate-visual-editions.json";
import stage7GeometryEditions from "../../content/original/0862/stage7-geometry-editions.json";
import stage8GeometryEditions from "../../content/original/0862/stage8-geometry-editions.json";
import stage9GeometryEditions from "../../content/original/0862/stage9-geometry-editions.json";
import stage7DataEditions from "../../content/original/0862/stage7-data-editions.json";
import stage7GraphEditions from "../../content/original/0862/stage7-graph-editions.json";
import stage7NumberModelEditions from "../../content/original/0862/stage7-number-model-editions.json";
import { stage7AnswerEditions, withAnswerInstruction } from "./stage7-answer-editions";
import stage7Conditions from "../../content/original/0862/stage7-condition-editions.json";
import stage8DataEdition from "../../content/original/0862/stage8-data-edition.json";
import stage8GraphEdition from "../../content/original/0862/stage8-graph-edition.json";
import stage8ModelEditions from "../../content/original/0862/stage8-model-editions.json";
import stage8SpiralEditions from "../../content/original/0862/stage-8-spiral-editions.json";
import stage9SpiralEditions from "../../content/original/0862/stage-9-spiral-editions.json";
import { pureApplications,pureContrasts } from "./further-applications";
import { clarifyFurtherQuestion, furtherClarityCounts } from "./further-clarity";
import furtherLabEditions from "../../content/original/9231-labs/editions.json";
import stage7Algebra from "../../content/original/0862/stage-7-algebra-v1.json";
import stage7ShapeMeasure from "../../content/original/0862/stage-7-shape-measure-v1.json";
import stage7FractionsRatio from "../../content/original/0862/stage-7-fractions-ratio-v1.json";
import stage7RatioPilotBank from "../../content/original/0862/stage-7-ratio-pilot-bank.json";
import stage7RatioOrdersBank from "../../content/original/0862/stage-7-ratio-orders-bank.json";
import stage7Probability from "../../content/original/0862/stage-7-probability-v1.json";
import stage7SequencesGraphs from "../../content/original/0862/stage-7-sequences-graphs-v1.json";
import stage7PositionTransform from "../../content/original/0862/stage-7-position-transform-v1.json";
import stage7Statistics from "../../content/original/0862/stage-7-statistics-v1.json";
import stage7MathematicalThinking from "../../content/original/0862/stage-7-mathematical-thinking-v1.json";
import stage8NumberCalculation from "../../content/original/0862/stage-8-number-calculation-v1.json";
import stage8ExpressionsEquations from "../../content/original/0862/stage-8-expressions-equations-v1.json";
import stage8ShapeMeasure from "../../content/original/0862/stage-8-shape-measure-v1.json";
import stage8FractionsRatio from "../../content/original/0862/stage-8-fractions-ratio-v1.json";
import stage8RatioMassBank from "../../content/original/0862/stage-8-ratio-mass-bank.json";
import stage8Probability from "../../content/original/0862/stage-8-probability-v1.json";
import stage8AnglesConstruction from "../../content/original/0862/stage-8-angles-construction-v1.json";
import stage8SequencesGraphs from "../../content/original/0862/stage-8-sequences-graphs-v1.json";
import stage8StraightLinesBank from "../../content/original/0862/stage-8-straight-lines-bank.json";
import stage8Transformations from "../../content/original/0862/stage-8-transformations-v1.json";
import stage8Statistics from "../../content/original/0862/stage-8-statistics-v1.json";
import stage8MathematicalThinking from "../../content/original/0862/stage-8-mathematical-thinking-v1.json";
import stage9NumberAndCalculation from "../../content/original/0862/stage-9-number-and-calculation-v1.json";
import stage9AlgebraicRepresentation from "../../content/original/0862/stage-9-algebraic-representation-v1.json";
import stage9ShapeAndMeasure from "../../content/original/0862/stage-9-shape-and-measure-v1.json";
import stage9FractionsRatioProportion from "../../content/original/0862/stage-9-fractions-ratio-proportion-v1.json";
import stage9RatioModelsBank from "../../content/original/0862/stage-9-ratio-models-bank.json";
import stage9Probability from "../../content/original/0862/stage-9-probability-v1.json";
import stage9AnglesAndConstructions from "../../content/original/0862/stage-9-angles-and-constructions-v1.json";
import stage9SequencesFunctionsGraphs from "../../content/original/0862/stage-9-sequences-functions-graphs-v1.json";
import stage9Transformations from "../../content/original/0862/stage-9-transformations-v1.json";
import stage9Statistics from "../../content/original/0862/stage-9-statistics-v1.json";
import stage9CheckpointReview from "../../content/original/0862/stage-9-checkpoint-review-v1.json";
import stage9CheckpointPracticeBank from "../../content/original/0862/stage-9-checkpoint-practice-bank.json";
import stage9MathematicalThinking from "../../content/original/0862/stage-9-mathematical-thinking-v1.json";
import inductionCurriculum from "../../content/original/9231-fp1/induction-curriculum-revision.json";
import crvCurriculum from "../../content/original/9231-statistics/crv-curriculum-revision.json";
import differentialEquationsRevision from "../../content/original/9709-p3/differential-equations-revision.json";
import geometryCurriculum from "../../content/original/0580/geometry-curriculum-revision.json";
import percentagesCurriculum from "../../content/original/0580/percentages-curriculum-revision.json";
import trigonometryCurriculum from "../../content/original/0580/trigonometry-curriculum-revision.json";
import stage9CalculationCurriculum from "../../content/original/0862/stage-9-number-and-calculation-curriculum-revision.json";
import { notationProgressPolicy } from "./content-progress-policy";
import type { QuadraticTopic } from "./square-model";
import { practicePrecisionPolicy } from "./lesson-answer-precision";
import { reviseQuestionBank, reviseLearningChapter } from "./content-package-revision";
const primaryPackages = [
  roots, rational, summation, matrices1, polar, vectors, induction, statsCrv, statsInference, statsChi2,
  statsNonparam, statsPgf, fp2Hyperbolic, fp2Matrices2, fp2Differentiation, fp2Integration, fp2Complex,
  fp2Ode, mechanicsProjectiles, mechanicsEquilibrium, mechanicsCircular, mechanicsHooke, mechanicsVariable,
  mechanicsMomentum, p1Quadratics, p1Functions, p1CoordinateGeometry, p1CircularMeasure, p1Trigonometry,
  p1Series, p1BinomialExpansion, p1Differentiation, p1Integration, p3Algebra, p3FurtherAlgebra,
  p3Logarithms, p3Trigonometry, p3Differentiation, p3Integration, p3NumericalMethods, p3Vectors,
  p3DifferentialEquations, p3ComplexNumbers, m1Forces, m1Kinematics, m1Momentum, m1Newton, m1Energy,
  s1Representation, s1CentralTendency, s1Variation, s1Probability, s1Counting, s1Distributions,
  s1BinomialGeometric, s1Normal
];
export function contentPackage(key: string, version?: string) {
  const latest = contentPackages.find(p => p.key === key);
  const p = !version ? latest : contentPackageVersions(key).find(p=>p.version===version);
  if (!p || version && p.version !== version) throw Error("UNKNOWN_CONTENT_PACKAGE");
  return p;
}
const igcsePackages = [igcseNumberTypes, igcseNumberSets, igcsePowersRoots, igcseEquivalentForms, igcseOrdering, igcseFourOperations, igcseIndicesI, igcseStandardForm, igcseEstimation, igcseLimitsOfAccuracy, igcseRatioProportion, igcseRates, igcsePercentages, igcseCalculator, igcseTime, igcseMoney, igcseGrowthDecay, igcseSurds, igcseIntroAlgebra, igcseManipulation, igcseAlgebraicFractions, igcseIndicesII, igcseEquations, igcseInequalities, igcseSequences, igcseDirectInverse, igcsePracticalGraphs, igcseGraphsFunctions, igcseSketching, igcseDiff, igcseFunctions, igcseCoordinate, igcseGeometry, igcseMensuration, igcseTrigonometry, igcseTransformations, igcseProbability, igcseStatistics];

const addmathsPackages = [
  addmathsFunctions,
  addmathsQuadratics,
  addmathsPolynomials,
  addmathsEquations,
  addmathsLogarithms,
  addmathsStraightLine,
  addmathsCircle,
  addmathsCircularMeasure,
  addmathsTrigonometry,
  addmathsCounting,
  addmathsSeries,
  addmathsDifferentiation1,
  addmathsVectors,
  addmathsDifferentiation2,
  addmathsIntegration,
  addmathsKinematics,
];
const crvCurriculumRevision = reviseQuestionBank(statsCrv, crvCurriculum);
const inductionNotationRevision = reviseQuestionBank(induction, inductionCurriculum);
type BankRevision = ReturnType<typeof reviseQuestionBank> & { retired?: ReadonlySet<string>; preserveRetiredProgress?: boolean };
const bankRevisions = new Map<string, BankRevision>([
  reviseLearningChapter(p1Quadratics, { ...p1QuadraticsStage12A, lessons: p1Quadratics.lessons }),
  reviseLearningChapter(p1Functions, { ...p1FunctionsStage12A, lessons: p1Functions.lessons }),
  reviseLearningChapter(p1CoordinateGeometry, { ...p1CoordinateGeometryStage12A, lessons: p1CoordinateGeometry.lessons }),
  reviseLearningChapter(p1CircularMeasure, { ...p1CircularMeasureStage12A, lessons: p1CircularMeasure.lessons }),
  reviseLearningChapter(p1Trigonometry, { ...p1TrigonometryStage12A, lessons: p1Trigonometry.lessons }),
  reviseLearningChapter(p1Series, { ...p1SeriesStage12A, lessons: p1Series.lessons }),
  reviseLearningChapter(p1BinomialExpansion, { ...p1BinomialStage12A, lessons: p1BinomialExpansion.lessons }),
  reviseLearningChapter(p1Differentiation, { ...p1DifferentiationStage12A, lessons: p1Differentiation.lessons }),
  reviseLearningChapter(p1Integration, { ...p1IntegrationStage12A, lessons: p1Integration.lessons }),
  reviseLearningChapter(m1Kinematics, { ...m1VelocityStage12B, lessons: m1Kinematics.lessons }),
  reviseLearningChapter(m1Momentum, { ...m1MomentumStage12B, lessons: m1Momentum.lessons }),
  reviseLearningChapter(m1Energy, { ...m1WorkEnergyStage12B, lessons: m1Energy.lessons }),
  reviseLearningChapter(m1Forces, { ...m1ForcesStage12B, lessons: m1Forces.lessons }),
  reviseLearningChapter(m1Newton, { ...m1NewtonStage12B, lessons: m1Newton.lessons }),
  reviseLearningChapter(mechanicsProjectiles, mechanicsProjectilesLearningV1),
  reviseLearningChapter(mechanicsEquilibrium, mechanicsEquilibriumLearningV1),
  reviseLearningChapter(mechanicsCircular, mechanicsCircularLearningV1),
  reviseLearningChapter(mechanicsHooke, mechanicsHookeLearningV2),
  reviseLearningChapter(mechanicsVariable, mechanicsVariableLearningV2),
  reviseLearningChapter(mechanicsMomentum, mechanicsMomentumLearningV2),
  reviseLearningChapter(fp2Hyperbolic, fp2HyperbolicLearningV2),
  reviseLearningChapter(fp2Matrices2, fp2Matrices2LearningV2),
  reviseLearningChapter(fp2Integration, fp2IntegrationLearningV1),
  reviseLearningChapter(fp2Complex, fp2ComplexLearningV1),
  reviseLearningChapter(fp2Ode, fp2OdeLearningV1),
  reviseLearningChapter(fp2Differentiation, fp2DifferentiationLearningV1),
  reviseLearningChapter(roots, rootsLearningV3),
  reviseLearningChapter(rational, rationalLearningV2),
  reviseLearningChapter(summation, summationLearningV2),
  reviseLearningChapter(matrices1, matrices1LearningV1),
  reviseLearningChapter(polar, polarLearningV1),
  reviseLearningChapter(vectors, vectorsLearningV1),
  reviseLearningChapter(inductionNotationRevision.current, inductionLearningV2),
  reviseLearningChapter(crvCurriculumRevision.current, statsCrvLearningV1),
  reviseLearningChapter(statsInference, statsInferenceLearningV1),
  reviseLearningChapter(statsChi2, statsChi2LearningV1),
  reviseLearningChapter(statsNonparam, statsNonparamLearningV1),
  reviseLearningChapter(statsPgf, statsPgfLearningV1),
  reviseLearningChapter(s1Representation, { ...s1RepresentationStage12C, lessons: s1Representation.lessons }),
  reviseLearningChapter(s1CentralTendency, { ...s1CentralTendencyStage12C, lessons: s1CentralTendency.lessons }),
  reviseLearningChapter(s1Variation, { ...s1VariationStage12C, lessons: s1Variation.lessons }),
  reviseLearningChapter(s1Probability, { ...s1ProbabilityStage12C, lessons: s1Probability.lessons }),
  reviseLearningChapter(s1Counting, { ...s1CountingStage12C, lessons: s1Counting.lessons }),
  reviseLearningChapter(s1Distributions, { ...s1DistributionsStage12C, lessons: s1Distributions.lessons }),
  reviseLearningChapter(s1BinomialGeometric, { ...s1BinomialGeometricStage12C, lessons: s1BinomialGeometric.lessons }),
  reviseLearningChapter(s1Normal, { ...s1NormalStage12C, lessons: s1Normal.lessons }),
  reviseLearningChapter(p3Algebra, { ...p3AlgebraStage12D, lessons: p3Algebra.lessons }),
  reviseLearningChapter(p3Logarithms, { ...p3LogarithmsStage12D, lessons: p3Logarithms.lessons }),
  reviseLearningChapter(p3Trigonometry, { ...p3TrigonometryStage12D, lessons: p3Trigonometry.lessons }),
  reviseLearningChapter(p3Differentiation, { ...p3DifferentiationStage12D, lessons: p3Differentiation.lessons }),
  reviseLearningChapter(p3Integration, { ...p3IntegrationStage12D, lessons: p3Integration.lessons }),
  reviseLearningChapter(p3NumericalMethods, { ...p3NumericalMethodsStage12D, lessons: p3NumericalMethods.lessons }),
  reviseLearningChapter(p3FurtherAlgebra, { ...p3FurtherAlgebraStage12D, lessons: p3FurtherAlgebra.lessons }),
  reviseLearningChapter(p3Vectors, { ...p3VectorsStage12D, lessons: p3Vectors.lessons }),
  reviseLearningChapter(p3ComplexNumbers, { ...p3ComplexNumbersStage12D, lessons: p3ComplexNumbers.lessons }),
  reviseQuestionBank(p3DifferentialEquations, differentialEquationsRevision),
  reviseQuestionBank(igcseGeometry, geometryCurriculum),
  reviseQuestionBank(igcsePercentages, percentagesCurriculum),
  reviseQuestionBank(igcseTrigonometry, trigonometryCurriculum),
  reviseQuestionBank(stage9NumberAndCalculation, stage9CalculationCurriculum),
  reviseLearningChapter(stage7FractionsRatio, {
    ...stage7RatioPilotBank, lessons: stage7FractionsRatio.lessons, retiredQuestions: [], preserveAllQuestions: true, practicePool: true,
  }),
  reviseLearningChapter(stage8FractionsRatio, {
    ...stage8RatioMassBank, lessons: stage8FractionsRatio.lessons, retiredQuestions: [], preserveAllQuestions: true,
  }),
  reviseLearningChapter(stage8SequencesGraphs, {
    ...stage8StraightLinesBank, lessons: stage8SequencesGraphs.lessons, retiredQuestions: [], preserveAllQuestions: true,
  }),
  reviseLearningChapter(stage9FractionsRatioProportion, {
    ...stage9RatioModelsBank, lessons: stage9FractionsRatioProportion.lessons, retiredQuestions: [], preserveAllQuestions: true,
  }),
  reviseLearningChapter(stage9CheckpointReview, {
    ...stage9CheckpointPracticeBank, lessons: stage9CheckpointReview.lessons, retiredQuestions: [], preserveAllQuestions: true,
  }),
  reviseQuestionBank(addmathsLogarithms, logarithmsRevision),
  reviseLearningChapter(addmathsPolynomials, {
    ...addmathsPolynomialsCodexOperations, lessons: addmathsPolynomials.lessons, retiredQuestions: [], preserveAllQuestions: true,
  }),
  reviseLearningChapter(addmathsFunctions, {
    ...addmathsQuadraticsCodexFunctions, lessons: addmathsFunctions.lessons, retiredQuestions: [], preserveAllQuestions: true,
  }),
  reviseLearningChapter(addmathsEquations, {
    ...addmathsQuadraticsCodexModulusEquations, lessons: addmathsEquations.lessons, retiredQuestions: [], preserveAllQuestions: true,
  }),
  reviseLearningChapter(addmathsQuadratics, {
    ...addmathsQuadraticsCodexRoots, lessons: addmathsQuadratics.lessons, retiredQuestions: [], preserveAllQuestions: true,
  }),
  reviseQuestionBank(addmathsStraightLine, straightLineRevision),
  reviseQuestionBank(addmathsDifferentiation1, differentiation1Revision),
  reviseQuestionBank(addmathsDifferentiation2, differentiation2Revision),
  reviseQuestionBank(addmathsIntegration, integrationRevision),
].map(revision => [revision.current.key, revision]));
const addmathsPolynomialOperations = bankRevisions.get(addmathsPolynomials.key)!;
const addmathsPolynomialDivision = reviseLearningChapter(addmathsPolynomialOperations.current, {
  ...addmathsPolynomialsCodexDivisionRemainders, lessons: addmathsPolynomials.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
});
bankRevisions.set(addmathsPolynomials.key, reviseLearningChapter(addmathsPolynomialDivision.current, {
  ...addmathsPolynomialsCodexConstraintsRoots, lessons: addmathsPolynomials.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
}));
const addmathsModulusFromQuadratics = bankRevisions.get(addmathsEquations.key)!;
const addmathsModulusEquations = reviseLearningChapter(addmathsModulusFromQuadratics.current, {
  ...addmathsEquationsCodexModulus, lessons: addmathsEquations.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
});
const addmathsModulusIntervals = reviseLearningChapter(addmathsModulusEquations.current, {
  ...addmathsEquationsCodexIntervals, lessons: addmathsEquations.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
});
bankRevisions.set(addmathsEquations.key, reviseLearningChapter(addmathsModulusIntervals.current, {
  ...addmathsEquationsCodexGraphs, lessons: addmathsEquations.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
}));
const addmathsLogarithmsPrevious = bankRevisions.get(addmathsLogarithms.key)!;
const addmathsLogarithmsFoundations = reviseLearningChapter(addmathsLogarithmsPrevious.current, {
  ...logarithmsCodexFoundations, lessons: addmathsLogarithms.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
});
const addmathsLogarithmsEquations = reviseLearningChapter(addmathsLogarithmsFoundations.current, {
  ...logarithmsCodexEquations, lessons: addmathsLogarithms.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
});
bankRevisions.set(addmathsLogarithms.key, reviseLearningChapter(addmathsLogarithmsEquations.current, {
  ...logarithmsCodexGraphsModels, lessons: addmathsLogarithms.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
}));
const addmathsStraightLinePrevious = bankRevisions.get(addmathsStraightLine.key)!;
const addmathsStraightLineCoordinates = reviseLearningChapter(addmathsStraightLinePrevious.current, {
  ...straightLineCodexCoordinates, lessons: addmathsStraightLine.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
});
bankRevisions.set(addmathsStraightLine.key, reviseLearningChapter(addmathsStraightLineCoordinates.current, {
  ...straightLineCodexModels, lessons: addmathsStraightLine.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
}));
bankRevisions.set(addmathsCircle.key, reviseLearningChapter(addmathsCircle, {
  ...circleCodexBank, lessons: addmathsCircle.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
}));
bankRevisions.set(addmathsCircularMeasure.key, reviseLearningChapter(addmathsCircularMeasure, {
  ...circularMeasureCodexBank, lessons: addmathsCircularMeasure.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
}));
bankRevisions.set(addmathsTrigonometry.key, reviseLearningChapter(addmathsTrigonometry, {
  ...trigonometryCodexBank, lessons: addmathsTrigonometry.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
}));
bankRevisions.set(addmathsCounting.key, reviseLearningChapter(addmathsCounting, {
  ...countingCodexBank, lessons: addmathsCounting.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
}));
const addmathsRootsRevision = bankRevisions.get(addmathsQuadratics.key)!;
const addmathsRootsExtensionRevision = reviseLearningChapter(addmathsRootsRevision.current, {
  ...addmathsQuadraticsCodexRootsExtension, lessons: addmathsQuadratics.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
});
const addmathsTurningPointRevision = reviseLearningChapter(addmathsRootsExtensionRevision.current, {
  ...addmathsQuadraticsCodexTurningPoint, lessons: addmathsQuadratics.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
});
const addmathsSketchRangeRevision = reviseLearningChapter(addmathsTurningPointRevision.current, {
  ...addmathsQuadraticsCodexSketchRange, lessons: addmathsQuadratics.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
});
const addmathsSignDiscriminantRevision = reviseLearningChapter(addmathsSketchRangeRevision.current, {
  ...addmathsQuadraticsCodexSignDiscriminant, lessons: addmathsQuadratics.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
});
bankRevisions.set(addmathsQuadratics.key, reviseLearningChapter(addmathsSignDiscriminantRevision.current, {
  ...addmathsQuadraticsCodexSystemsTangency, lessons: addmathsQuadratics.lessons,
  retiredQuestions: [], preserveAllQuestions: true,
}));
const ratioPilotRevision = bankRevisions.get(stage7FractionsRatio.key)!;
bankRevisions.set(stage7FractionsRatio.key, reviseLearningChapter(ratioPilotRevision.current, {
  ...stage7RatioOrdersBank, lessons: stage7FractionsRatio.lessons, retiredQuestions: [], preserveAllQuestions: true,
}));
const rationalLearningRevision=bankRevisions.get("9231-fp1-rational")!;
const correctedRational=reviseQuestionBank(rationalLearningRevision.current,rationalDomains);
bankRevisions.set("9231-fp1-rational",{...correctedRational,retired:rationalLearningRevision.retired,preserveRetiredProgress:true});
const circularLearningRevision=bankRevisions.get("9231-mechanics-circular")!;
const correctedCircular=reviseQuestionBank(circularLearningRevision.current,mechanicsCircularApplications);
bankRevisions.set("9231-mechanics-circular",{...correctedCircular,retired:circularLearningRevision.retired,preserveRetiredProgress:true});
const forcesLearningRevision = bankRevisions.get(m1Forces.key)!;
const newtonLearningRevision = bankRevisions.get(m1Newton.key)!;
const frictionForcesRevision = reviseLearningChapter(forcesLearningRevision.current, { ...m1FrictionEquilibrium, lessons: m1Forces.lessons });
const frictionDynamicsRevision = reviseLearningChapter(newtonLearningRevision.current, { ...m1FrictionDynamics, lessons: m1Newton.lessons });
bankRevisions.set(m1Forces.key, reviseLearningChapter(frictionForcesRevision.current, { ...m1ConnectedForces, lessons: m1Forces.lessons }));
bankRevisions.set(m1Newton.key, reviseLearningChapter(frictionDynamicsRevision.current, { ...m1ConnectedDynamics, lessons: m1Newton.lessons }));
const velocityRevision = bankRevisions.get(m1Kinematics.key)!;
bankRevisions.set(m1Kinematics.key, reviseLearningChapter(velocityRevision.current, { ...m1GeneralMotionStage12B, lessons: m1Kinematics.lessons }));
const workEnergyRevision = bankRevisions.get(m1Energy.key)!;
bankRevisions.set(m1Energy.key, reviseLearningChapter(workEnergyRevision.current, { ...m1PowerStage12B, lessons: m1Energy.lessons }));
const p3DifferentiationRevision = bankRevisions.get(p3Differentiation.key)!;
const p3IntegrationRevision = bankRevisions.get(p3Integration.key)!;
const p3DifferentialEquationsRevision = bankRevisions.get(p3DifferentialEquations.key)!;
const percentagesRevision = bankRevisions.get(igcsePercentages.key)!;
const geometryRevision = bankRevisions.get(igcseGeometry.key)!;
const trigonometryRevision = bankRevisions.get(igcseTrigonometry.key)!;
bankRevisions.set(p3Differentiation.key, reviseLearningChapter(p3DifferentiationRevision.current, {
  ...p3FurtherCalculusDifferentiation, lessons: p3Differentiation.lessons,
}));
bankRevisions.set(p3Integration.key, reviseLearningChapter(p3IntegrationRevision.current, {
  ...p3FurtherCalculusIntegration, lessons: p3Integration.lessons,
}));
bankRevisions.set(p3DifferentialEquations.key, reviseLearningChapter(p3DifferentialEquationsRevision.current, {
  ...p3DifferentialEquationsStage12D, lessons: p3DifferentialEquationsRevision.current.lessons,
}));
for (const [base, edition] of [
  [igcseNumberTypes, igcseNumberTypesStage12G],
  [igcseNumberSets, igcseNumberSetsStage12G],
  [igcsePowersRoots, igcsePowersRootsStage12G],
  [igcseEquivalentForms, igcseEquivalentFormsStage12G],
  [igcseOrdering, igcseOrderingStage12G],
  [igcseFourOperations, igcseFourOperationsStage12G],
  [igcseIndicesI, igcseIndicesIStage12G],
  [igcseStandardForm, igcseStandardFormStage12G],
  [igcseEstimation, igcseEstimationStage12G],
  [igcseLimitsOfAccuracy, igcseLimitsOfAccuracyStage12G],
  [igcseRatioProportion, igcseRatioProportionStage12G],
  [igcseRates, igcseRatesStage12G],
  [percentagesRevision.current, igcsePercentagesStage12G],
  [igcseCalculator, igcseCalculatorStage12G],
  [igcseTime, igcseTimeStage12G],
  [igcseMoney, igcseMoneyStage12G],
  [igcseGrowthDecay, igcseGrowthDecayStage12G],
  [igcseSurds, igcseSurdsStage12G],
  [igcseIntroAlgebra, igcseIntroAlgebraStage12G],
  [igcseManipulation, igcseManipulationStage12G],
  [igcseAlgebraicFractions, igcseAlgebraicFractionsStage12G],
  [igcseIndicesII, igcseIndicesIIStage12G],
  [igcseEquations, igcseEquationsStage12G],
  [igcseInequalities, igcseInequalitiesStage12G],
  [igcseSequences, igcseSequencesStage12G],
  [igcseDirectInverse, igcseDirectInverseStage12G],
  [igcsePracticalGraphs, igcsePracticalGraphsStage12G],
  [igcseGraphsFunctions, igcseGraphsFunctionsStage12G],
  [igcseSketching, igcseSketchingStage12G],
  [igcseDiff, igcseDiffStage12G],
  [igcseFunctions, igcseFunctionsStage12G],
  [igcseCoordinate, igcseCoordinateStage12G],
  [geometryRevision.current, igcseGeometryStage12G],
  [igcseMensuration, igcseMensurationStage12G],
  [trigonometryRevision.current, igcseTrigonometryStage12G],
  [igcseTransformations, igcseTransformationsStage12G],
] as const) {
  const lessons = base.key === igcseTrigonometry.key ? base.lessons.map(lesson =>
    lesson.key === "sine-rule" ? { ...lesson, examples: lesson.examples.map(example => ({
      ...example, solution: example.solution.replace(String.raw`\(20\,\mathrm{cm}\) to 3 significant figures`,String.raw`\(20.0\,\mathrm{cm}\) to 3 significant figures`),
    })) } : lesson) : base.lessons;
  bankRevisions.set(base.key, reviseLearningChapter(base, {
    ...edition, lessons, practicePool: true, preserveAllQuestions: true, retiredQuestions: [],
  }));
}
bankRevisions.set(igcseProbability.key, reviseLearningChapter(igcseProbability, {
  ...igcseProbabilityStage12G, lessons:igcseProbability.lessons, practicePool:true, preserveAllQuestions:true, retiredQuestions:[],
}));
bankRevisions.set(igcseStatistics.key, reviseLearningChapter(igcseStatistics, {
  ...igcseStatisticsStage12G, lessons:igcseStatistics.lessons, practicePool:true, preserveAllQuestions:true, retiredQuestions:[],
}));
const mensurationEdition = bankRevisions.get(igcseMensuration.key)!;
const mensurationDiagramPatches = new Map(igcseMensurationDiagrams.map(patch=>[patch.asset.question_uid,patch]));
bankRevisions.set(igcseMensuration.key, reviseQuestionBank(mensurationEdition.current, {
  version: "1.3.1",
  questions: mensurationEdition.current.questions.flatMap(question=>{
    const patch = mensurationDiagramPatches.get(question.id);
    if (!patch) return [];
    const original = "/api/files/"+patch.originalFileId;
    if (!question.prompt_html.includes(original)) throw Error("MENSURATION_DIAGRAM_REFERENCE_CHANGED");
    return [{ ...question, prompt_html: question.prompt_html.replace(original,"/api/files/"+patch.asset.file_id) }];
  }),
  assets: mensurationEdition.current.assets!.map(asset=>mensurationDiagramPatches.get(asset.question_uid)?.asset ?? asset),
}));
const stage7NumberClarityRevision = reviseQuestionBank(stage7NumberCalculation, {
  version: stage7NumberClarity.clarityVersion,
  questions: stage7NumberClarity.updatedQuestions,
});
bankRevisions.set(stage7NumberCalculation.key, reviseLearningChapter(stage7NumberClarityRevision.current, {
  version: stage7NumberClarity.version,
  lessons: stage7NumberCalculation.lessons,
  questions: stage7NumberClarity.questions,
  retiredQuestions: [], preserveAllQuestions: true,
}));
const revisionHistory: BankRevision[]=[...bankRevisions.values(), stage7NumberClarityRevision, mensurationEdition, p3DifferentiationRevision, p3IntegrationRevision, p3DifferentialEquationsRevision,
  workEnergyRevision,velocityRevision,frictionForcesRevision,frictionDynamicsRevision,forcesLearningRevision,newtonLearningRevision,
  circularLearningRevision,rationalLearningRevision,inductionNotationRevision,crvCurriculumRevision,percentagesRevision,geometryRevision,trigonometryRevision,
  ratioPilotRevision, addmathsRootsRevision, addmathsRootsExtensionRevision, addmathsTurningPointRevision, addmathsSketchRangeRevision,
  addmathsSignDiscriminantRevision, addmathsPolynomialOperations, addmathsPolynomialDivision, addmathsModulusFromQuadratics,
  addmathsModulusEquations, addmathsModulusIntervals, addmathsLogarithmsPrevious, addmathsLogarithmsFoundations,
  addmathsLogarithmsEquations, addmathsStraightLinePrevious, addmathsStraightLineCoordinates];
for (const [key, edition] of Object.entries(furtherLabEditions)) {
  const previous = bankRevisions.get(key)?.current;
  if (!previous || previous.version !== edition.previousVersion) throw Error(`Unexpected lab base version for ${key}`);
  const revision = reviseLearningChapter(previous, {
    version: edition.version,
    lessons: previous.lessons,
    questions: edition.questions,
    retiredQuestions: [],
    preserveAllQuestions: true,
  });
  bankRevisions.set(key, revision);
  revisionHistory.push(revision);
}
for (const [key, count] of Object.entries(furtherClarityCounts)) {
  const previous = bankRevisions.get(key)?.current;
  if (previous?.version !== "1.2.0") throw Error("Unexpected Pure edition " + key);
  const questions = previous.questions.flatMap(clarifyFurtherQuestion);
  if (questions.length !== count) throw Error("Unexpected number of Pure corrections " + key);
  const revision = reviseQuestionBank(previous, { version: "1.2.1", questions });
  bankRevisions.set(key, revision);
  revisionHistory.push(revision);
}
// Correct the worked steps only. Keep the launch data, marking and earlier edition intact.
const projectileKey = "9231-mechanics-projectiles";
{
  const previous = bankRevisions.get(projectileKey)?.current;
  if (previous?.version !== "1.1.0") throw Error("Unexpected projectile edition");
  const questions = ([
    ["prj9231-short-019", 21, 12],
    ["prj9231-written-010", 20, 9],
  ] as const).map(([id, height, speed]) => {
    const q = previous.questions.find(item => item.id === id);
    if (!q) throw Error("Missing projectile question " + id);
    const time = ((Math.sqrt(speed ** 2 + 20 * height) - speed) / 10).toPrecision(3);
    const step = String.raw`<p>At impact the height is zero, so \(0=${height}-${speed}t-5t^2\). Use the positive root because impact occurs after launch.</p><p>\(T=\frac{-${speed}+\sqrt{(-${speed})^2+20(${height})}}{10}\approx ${time}\) s.</p>`;
    const solution_html = q.solution_html.replace(/<p>.*?<\/p>/, step)
      .replace("x=20T=25.9", String.raw`x=20T\approx 25.9`);
    return { ...q, solution_html };
  });
  const revision = reviseQuestionBank(previous, { version: "1.1.1", questions });
  bankRevisions.set(projectileKey, revision);
  revisionHistory.push(revision);
}
for (const [additions,prior,version] of [[pureApplications,"1.2.1","1.2.2"],[pureContrasts,"1.2.2","1.2.3"]] as const) for (const [key, questions] of Object.entries(additions)) {
  const previous = bankRevisions.get(key)?.current;
  if (previous?.version !== prior) throw Error("Unexpected application base " + key);
  const revision = reviseLearningChapter(previous, {
    version, lessons:previous.lessons, questions, retiredQuestions:[], preserveAllQuestions:true,
  });
  bankRevisions.set(key,revision);
  revisionHistory.push(revision);
}
for (const [key,edition] of Object.entries(additionalEditions)) {
  const previous = bankRevisions.get(key)?.current ?? addmathsPackages.find(p=>p.key===key);
  if(previous?.version!==edition.previous) throw Error("Unexpected Additional Maths edition "+key);
  const revision=reviseLearningChapter(previous,{
    version:edition.version,lessons:previous.lessons,questions:edition.questions,assets:edition.assets,
    preserveAllQuestions:true,retiredQuestions:[],practicePool:true,
  });
  bankRevisions.set(key,revision);
  revisionHistory.push(revision);
}
export function bankRevision(key:string,version?:string){return version?revisionHistory.find(r=>r.current.key===key&&r.current.version===version):bankRevisions.get(key);}
export function packageAncestors(pack:ContentPackage){
 const result:ContentPackage[]=[],seen=new Set([pack.version]);let cursor=pack;
 for(let revision=bankRevision(cursor.key,cursor.version);revision;revision=bankRevision(cursor.key,cursor.version)){
  if(seen.has(revision.previous.version))throw Error("PACKAGE_HISTORY_CYCLE");
  cursor=revision.previous;seen.add(cursor.version);result.push(cursor);
 }
 return result;
}
const geometryLegacyExtended = new Set([
  "plane-figures-P5-0", "plane-figures-E5-2", "plane-figures-E5-3",
  "solids-circle-terms-P5-1", "solids-circle-terms-E4-2", "solids-circle-terms-E4-3",
  "solids-circle-terms-E5-0", "solids-circle-terms-E5-3",
  "polygon-angles-P5-0", "polygon-angles-P5-1", "polygon-angles-E5-0",
  "polygon-angles-E5-1", "polygon-angles-E5-2", "polygon-angles-E5-3",
].map(key => "igcse-0580-geometry-" + key));
export function contentPackageVersions(key:string){const latest=contentPackages.find(p=>p.key===key);return latest?[latest,...packageAncestors(latest)]:[];}

const additionalMathsReleaseKeys = new Set([
  ...Object.keys(additionalEditions),
  "0606-functions", "0606-quadratics-simultaneous", "0606-factors-polynomials", "0606-equations-inequalities-graphs",
  "0606-logarithms-exponentials", "0606-straight-line-graphs", "0606-coordinate-circle", "0606-circular-measure",
  "0606-trigonometry", "0606-permutations-combinations",
]);

// Only these intermediate M1 editions need an explicit version. The regular
// package endpoint handles the final step, including single-step updates.
const m1Intermediate = new Map<string, string[]>([
  ["9709-m1-forces-and-equilibrium", ["1.1.0", "1.2.0"]],
  ["9709-m1-kinematics", ["1.1.0"]],
  ["9709-m1-newtons-laws", ["1.1.0", "1.2.0"]],
  ["9709-m1-energy-work-power", ["1.1.0"]],
]);

export function nextM1Import(key: string, installedVersion: string | undefined) {
  if (!installedVersion) return;
  return m1Intermediate.get(key)?.find(version => bankRevision(key, version)?.previous.version === installedVersion);
}

export function selectableImportVersion(key: string, version: string) {
  if (m1Intermediate.get(key)?.includes(version)) return !!bankRevision(key, version);
  if (key === "0580-mensuration" && version === "1.3.0") return true;
  if (!additionalMathsReleaseKeys.has(key) && !key.startsWith("0862-") && !Object.hasOwn(furtherLabEditions,key)) return false;
  return contentPackageVersions(key).some(pack => pack.version === version);
}
export function questionPackageVersion(p:ContentPackage,uid:string):string{
 const revision=bankRevision(p.key,p.version);
 return revision&&!revision.changed.has(uid)?questionPackageVersion(revision.previous,uid):p.version;
}

const lowerSecondaryPackages = [
  stage7NumberCalculation,
  stage7Algebra,
  stage7ShapeMeasure,
  stage7FractionsRatio,
  stage7Probability,
  stage7SequencesGraphs,
  stage7PositionTransform,
  stage7Statistics,
  stage7MathematicalThinking,
  stage8NumberCalculation,
  stage8ExpressionsEquations,
  stage8ShapeMeasure,
  stage8FractionsRatio,
  stage8Probability,
  stage8AnglesConstruction,
  stage8SequencesGraphs,
  stage8Transformations,
  stage8Statistics,
  stage8MathematicalThinking,
  stage9NumberAndCalculation,
  stage9AlgebraicRepresentation,
  stage9ShapeAndMeasure,
  stage9FractionsRatioProportion,
  stage9Probability,
  stage9AnglesAndConstructions,
  stage9SequencesFunctionsGraphs,
  stage9Transformations,
  stage9Statistics,
  stage9CheckpointReview,
  stage9MathematicalThinking,
];
for (const [key, edition] of Object.entries({ ...stage7SpiralEditions, ...stage8SpiralEditions, ...stage9SpiralEditions })) {
  const previous = bankRevisions.get(key)?.current
    ?? lowerSecondaryPackages.find(pkg => pkg.key === key);
  if (!previous || previous.version !== edition.previousVersion) {
    throw new Error(`Unexpected base version for the 0862 edition of ${key}`);
  }
  const questionsById = new Map(previous.questions.map(question => [question.id, question]));
  const clarity = reviseQuestionBank(previous, {
    version: edition.clarityVersion,
    questions: Object.entries(edition.prompts).map(([id, prompt_html]) => {
      const question = questionsById.get(id);
      if (!question) throw new Error(`Unknown 0862 question ${id} in ${key}`);
      return { ...question, prompt_html };
    }),
  });
  const learning = reviseLearningChapter(clarity.current, {
    version: edition.version,
    lessons: clarity.current.lessons,
    questions: edition.questions,
    retiredQuestions: [],
    preserveAllQuestions: true,
  });
  revisionHistory.push(clarity, learning);
  bankRevisions.set(key, learning);
}

const previousStage7Transforms = bankRevisions.get("0862-s7-position-transform")!.current;
if (previousStage7Transforms.version !== stage7Rotation.previousVersion) throw Error("Unexpected base for Stage 7 Rotation");
const stage7RotationUpdates = new Map(stage7Rotation.updates.map(update => [update.id, update]));
const stage7RotationRevision = reviseQuestionBank(previousStage7Transforms, {
  version: "1.1.1",
  questions: previousStage7Transforms.questions.flatMap(question => {
    const update = stage7RotationUpdates.get(question.id);
    return update ? [{...question, ...update}] : [];
  }),
  assets: stage7Rotation.assets.filter(asset => stage7RotationUpdates.has(asset.question_uid)),
});
const stage7RotationEdition = reviseLearningChapter(stage7RotationRevision.current, {
  version: stage7Rotation.version,
  lessons: previousStage7Transforms.lessons,
  questions: stage7Rotation.questions,
  assets: stage7Rotation.assets.filter(asset => !stage7RotationUpdates.has(asset.question_uid)),
  practicePool: true,
  retiredQuestions: [],
  preserveAllQuestions: true,
});
revisionHistory.push(stage7RotationRevision,stage7RotationEdition);
bankRevisions.set(previousStage7Transforms.key,stage7RotationEdition);

const visualStatementEditions = [
  ...coordinateVisualEditions, ...stage7GeometryEditions, ...stage8GeometryEditions, ...stage9GeometryEditions,
  ...stage7DataEditions, ...stage7GraphEditions, ...stage7NumberModelEditions,
  stage8DataEdition, stage8GraphEdition, ...stage8ModelEditions,
];
for (const edition of visualStatementEditions) {
  const previous = bankRevisions.get(edition.key)?.current;
  if (!previous || previous.version !== edition.previousVersion) {
    throw new Error("Unexpected base for the statement diagrams in " + edition.key);
  }
  const prompts = new Map(Object.entries(edition.prompts));
  const questions = previous.questions.flatMap(question => {
    const prompt_html = prompts.get(question.id);
    return prompt_html ? [{ ...question, prompt_html }] : [];
  });
  if (questions.length !== prompts.size) throw new Error("Unknown question in " + edition.key);
  const previousAssets = (previous.assets ?? []).filter(asset => asset.role !== "STATEMENT" || !prompts.has(asset.question_uid));
  const revision = reviseQuestionBank(previous, {
    version: edition.version, questions, assets: [...previousAssets, ...edition.assets],
  });
  revisionHistory.push(revision);
  bankRevisions.set(edition.key, revision);
}

for (const edition of stage7AnswerEditions) {
  const previous = bankRevisions.get(edition.key)?.current;
  if (previous?.version !== edition.previousVersion) throw new Error("Unexpected Stage 7 answer edition base " + edition.key);
  const questions = previous.questions.flatMap(question => {
    const requirement = edition.questions.get(question.id);
    if (!requirement) return [];
    const [field] = question.fields;
    const statement = question.prompt_html.replace(/<figure>[\s\S]*?<\/figure>/g, "");
    if (question.fields.length !== 1 || requirement.kind === "simplest-ratio" && !statement.includes("its simplest form")
      || requirement.kind === "fraction" && !statement.includes("as a fraction")
      || requirement.kind === "decimal-places" && !statement.includes(`to ${requirement.places} decimal place`)) {
      throw new Error("Unexpected answer requirement for " + question.id);
    }
    return [{
      ...question,
      prompt_html: withAnswerInstruction(question.prompt_html, requirement),
      parts: requirement.kind === "fraction" ? question.parts.map(part => ({
        ...part,
        marking_criteria: part.marking_criteria.map(mark => ({
          ...mark, guidance_html: "<p>Accept any equivalent fraction.</p>",
        })),
      })) : question.parts,
      fields: [{ ...field, igcse_format: undefined, answer_requirement: requirement }],
    }];
  });
  if (questions.length !== edition.questions.size) throw new Error("Unknown Stage 7 answer edition question " + edition.key);
  const revision = reviseQuestionBank(previous, { version: edition.version, questions });
  bankRevisions.set(edition.key, revision);
  revisionHistory.push(revision);
}

for (const edition of stage7Conditions.editions) {
  const previous = bankRevisions.get(edition.key)?.current;
  if (previous?.version !== edition.previousVersion
    || !previous.lessons.every(lesson => edition.lessons.includes(lesson.id))
    || previous.lessons.length !== edition.lessons.length) {
    throw new Error("Unexpected Stage 7 condition edition base " + edition.key);
  }
  const patches = new Map(edition.questions.map(question => [question.id, question]));
  const questions = previous.questions.flatMap(question => {
    const patch = patches.get(question.id);
    if (!patch) return [];
    if (question.collection !== "exam" || question.fields.length) throw new Error("Expected a written task " + question.id);
    return [{ ...question, ...patch }];
  });
  if (questions.length !== edition.questions.length) throw new Error("Unknown Stage 7 condition question " + edition.key);
  const next = reviseQuestionBank(previous, {
    version: edition.version,
    questions,
    assets: edition.assets.length ? [
      ...(previous.assets ?? []).filter(asset => asset.role !== "STATEMENT" || !patches.has(asset.question_uid)),
      ...edition.assets,
    ] : previous.assets,
  });
  bankRevisions.set(edition.key, next);
  revisionHistory.push(next);
}

export const contentPackages: ContentPackage[] = [...primaryPackages, ...igcsePackages, ...addmathsPackages, ...lowerSecondaryPackages]
  .map(p => bankRevision(p.key)?.current ?? contentPackageSchema.parse(p));
export function publicChapterPath(p: ContentPackage) {
  if (p.course.direction === "further" || ["9709", "0580", "0606", "0862"].includes(p.course.code)) {
    const slug = p.key === "9231-fp1-roots" ? "roots-of-polynomial-equations" : p.chapter.slug;
    return "/courses/" + p.course.slug + "/chapters/" + slug;
  }
}
export function packageTopic(key: string, version?: string): QuadraticTopic | undefined {
  for (const latest of contentPackages) {
    const p = version?contentPackageVersions(latest.key).find(p=>p.version===version):latest;
    const revision = p&&bankRevision(p.key,p.version);
    const l = p?.lessons.find(l => l.id === key);
    if (!p || !l || version && p.version !== version) continue;
    const previous = revision?.current.version === p.version ? revision.previous.version : undefined;
    const earlierDraftChanges = previous && (Object.hasOwn(additionalEditions,p.key) && p.version==="1.1.0" || Object.hasOwn(pureApplications, p.key) && ["1.2.2","1.2.3"].includes(p.version) || [...stage7AnswerEditions, ...stage7Conditions.editions]
      .some(edition => edition.key === p.key && edition.version === p.version))
      ? new Set(packageTopic(key, previous)?.revisedQuestions)
      : undefined;
    // These editions preserve the tasks and answer fields. Keep the previous draft
    // boundary for older semantic changes through consecutive figure editions.
    let draftBoundary = revision;
    if (p.key === projectileKey && p.version === "1.1.1") draftBoundary = bankRevision(p.key, "1.1.0");
    while (draftBoundary && visualStatementEditions.some(edition =>
      edition.key === p.key && edition.version === draftBoundary?.current.version)) {
      draftBoundary = bankRevision(p.key, draftBoundary.previous.version);
    }
    const ancestors = previous ? packageAncestors(p) : [];
    const retired = new Set([p,...ancestors].flatMap(pack => [...(bankRevision(pack.key,pack.version)?.retired ?? [])]));
    const active = retired.size ? new Set(p.questions.map(question => question.id)) : undefined;
    const retiredQuestions = retired.size ? [...new Set(ancestors.flatMap(pack => pack.questions
      .filter(q => q.lesson===l.key && retired.has(q.id) && !active?.has(q.id)).map(q=>q.id)))] : [];
    return {key:l.id,code:l.key,lessonId:l.id,
    title:l.title,summary:l.summary,version:p.version,sourceProject:"arena-package-"+p.key,
    storage:"maths4u.package."+l.id,api:"learning/packages/"+l.id,
    path:"/courses/"+p.course.slug+"/topics/"+l.id,packageKey:p.key,
    compatibleVersions: previous && revision
      ? [...new Set(ancestors.flatMap(pack=>[pack.version,...notationProgressPolicy(pack).map(r=>r.fromVersion)]))]
      : notationProgressPolicy(p).map(r => r.fromVersion),
    ...(retiredQuestions.length && { retiredQuestions }),
    ...(previous && revision && { previousBankVersion: previous, revisedQuestions: p.questions
      .filter(q => q.lesson === l.key && (draftBoundary?.changed.has(q.id) || earlierDraftChanges?.has(q.id))).map(q => q.id) })};
  }
}
/** Resolve guest evidence through exact editions or a fingerprint-approved notation-only predecessor.
 * The original evidence version is retained; public lesson routing stays exact. */
export function packageProgressTopic(key:string, contentVersion:string) {
  const exact=packageTopic(key,contentVersion);
  if(exact)return {topic:exact,contentVersion};
  const latest=packageTopic(key);
  if(!latest?.packageKey)return;
  for(const pack of contentPackageVersions(latest.packageKey)) {
    if(!notationProgressPolicy(pack).some(revision=>revision.fromVersion===contentVersion))continue;
    const topic=packageTopic(key,pack.version);
    if(topic)return {topic,contentVersion};
  }
}
export function packageQuestions(key:string, version?: string) {
  const t=packageTopic(key,version);if(!t)return undefined;
  const p=contentPackage(t.packageKey!,t.version),l=p.lessons.find(l=>l.id===key)!;
  const revisedQuestions = new Set(t.revisedQuestions);
  const questions=p.questions.filter(q=>q.lesson===l.key);
  // Keep canonical versions/assignments intact; new learners start with the
  // methods taught in the new mechanics sequence, before the retained hybrids.
  const mechanicsRevision=["9231-mechanics-projectiles","9231-mechanics-equilibrium","9231-mechanics-circular","9231-mechanics-hooke","9231-mechanics-variable","9231-mechanics-momentum"].includes(p.key)?bankRevision(p.key,p.version):undefined;
  if(mechanicsRevision){const earlier=new Set((packageAncestors(p).at(-1)??mechanicsRevision.previous).questions.map(q=>q.id));questions.sort((a,b)=>Number(earlier.has(a.id))-Number(earlier.has(b.id)));}
  return questions.map(original=>{
    const shown=mechanicsOwnerPresentation(original);const q=['9231-mechanics-hooke','9231-mechanics-variable','9231-mechanics-momentum'].includes(p.key)?hookePresentation(shown):shown;
    // The canonical bank and old progress remain immutable. In this teaching
    // edition, impact applications are visible optional variants, never core gates.
    const optionalImpact=p.key==='9231-mechanics-hooke'&&p.version==='2.0.0'&&/impact|collision|coalesc/i.test(q.title)&&!/without an impact/i.test(q.title);

    const precisionPolicy = practicePrecisionPolicy(p.key, q.collection);
    const optionalImpulse=p.key==='9231-mechanics-momentum'&&p.version==='2.0.0'&&(/impulse|force sensor|contact force|impact measurement/i.test(q.title)||q.fields.some(f=>/^J[abxy]?$/i.test(f.key)));
    return {id:q.id,family_uid:q.family_uid,title:q.title,collection:(optionalImpact||optionalImpulse)&&q.fields.length?"variant":q.collection,prompt_html:optionalImpulse?'<p><strong>Optional impulse application; excluded from section 3.6 core mastery.</strong></p>'+q.prompt_html:optionalImpact?"<p><strong>Optional section 3.6 application; excluded from section 3.4 mastery.</strong></p>"+q.prompt_html:q.prompt_html,
      ...(revisedQuestions.has(q.id) && { revisedBank: true }),
      answer_html:q.answer_html,solution_html:q.solution_html,hint_html:q.hint_html,marks:q.marks,difficulty:q.difficulty,fields:q.fields,parts:q.parts,
      ...(precisionPolicy && { precisionPolicy }),
      ...(q.paper_numbers ? { paperNumbers: q.paper_numbers } : p.key === "0580-geometry" && p.version === "1.1.0" && geometryLegacyExtended.has(q.id)
        ? { paperNumbers: [2, 4] } : {}),
      ...(q.variant_index!==undefined?{variant_index:q.variant_index}:{})};
  });
}
export function packageTeaching(topic:QuadraticTopic) {
  if(!topic.packageKey)return undefined;
  const p=contentPackage(topic.packageKey,topic.version),l=p.lessons.find(l=>l.id===topic.lessonId)!;
  return {notes:'<h2>Objective</h2><p>'+l.objective+'</p><h3>Before you start</h3>'+l.before+'<h2>Key ideas</h2>'+l.ideas+'<h2>Method</h2>'+l.method+'<h3>Common mistakes</h3><ul>'+l.mistakes.map(m=>'<li>'+m+'</li>').join('')+'</ul>',
    examples:l.examples,
    navigation:{directionPath:"/learn/"+p.course.direction,directionTitle:p.course.direction==="further"?"Further Mathematics":p.course.code==="0580"?"IGCSE Mathematics":p.course.code==="0606"?"Additional Mathematics":p.course.code==="0862"?"School Mathematics":"AS & A Level",coursePath:"/courses/"+p.course.slug,courseTitle:p.course.title,courseCode:p.course.code,
      chapterTitle:p.chapter.title,chapterPath:publicChapterPath(p)??"/courses/"+p.course.slug+"?chapter="+p.chapter.id,topics:p.lessons.map(l=>({key:l.id,title:l.title,path:"/courses/"+p.course.slug+"/topics/"+l.id}))}};
}
