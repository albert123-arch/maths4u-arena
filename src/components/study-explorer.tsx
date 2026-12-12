"use client";

import dynamic from "next/dynamic";
import type { ExplorerBlock } from "@/lib/classroom-presentation-model";

const AdditionalExperiment = dynamic(() => import("./additional-experiment"));
const CircularExplorer = dynamic(() => import("./circular-explorer"));
const EquilibriumExplorer = dynamic(() => import("./equilibrium-explorer"));
const ProjectilesExplorer = dynamic(() => import("./projectiles-explorer"));
const PgfExplorer = dynamic(() => import("./pgf-explorer"));
const FurtherLabExplorer = dynamic(() => import("./further-lab-explorer"));
const MotionExplorer = dynamic(() => import("./motion-explorer"));
const HookeExplorer = dynamic(() => import("./hooke-explorer"));
const ParabolaExplorer = dynamic(() => import("./parabola-explorer"));
const CompletingSquareExplorer = dynamic(() => import("./completing-square-explorer"));
const QuadraticDecisionExplorer = dynamic(() => import("./quadratic-decision-explorer"));
const LineParabolaExplorer = dynamic(() => import("./line-parabola-explorer"));
const PolynomialDivisionWorkspace = dynamic(() => import("./polynomial-division-workspace"));
const PolynomialRemainderExplorer = dynamic(() => import("./polynomial-remainder-explorer"));
const PolynomialCubicLab = dynamic(() => import("./polynomial-cubic-lab"));
const IntervalReasoningLab = dynamic(() => import("./interval-reasoning-lab"));
const InverseReflectionExplorer = dynamic(() => import("./inverse-reflection-explorer"));
const LineCircleExplorer = dynamic(() => import("./line-circle-explorer"));
const CircleConstruction = dynamic(() => import("./circle-construction"));
const ArcChordExplorer = dynamic(() => import("./arc-chord-explorer"));
const CircularMeasureLab = dynamic(() => import("./circular-measure-lab"));
const UnitCircleExplorer = dynamic(() => import("./unit-circle-explorer"));
const AddmathsTrigonometryLab = dynamic(() => import("./addmaths-trigonometry-lab"));
const AddmathsCountingLab = dynamic(() => import("./addmaths-counting-lab"));
const SeriesConvergenceExplorer = dynamic(() => import("./series-convergence-explorer"));
const PascalBinomialExplorer = dynamic(() => import("./pascal-binomial-explorer"));
const SecantTangentExplorer = dynamic(() => import("./secant-tangent-explorer"));
const SignedAreaExplorer = dynamic(() => import("./signed-area-explorer"));
const UniformAccelerationExplorer = dynamic(() => import("./uniform-acceleration-explorer"));
const ForceExplorer = dynamic(() => import("./force-explorer"));
const FrictionExplorer = dynamic(() => import("./friction-explorer"));
const ConnectedExplorer = dynamic(() => import("./connected-explorer"));
const GeneralMotionExplorer = dynamic(() => import("./general-motion-explorer"));
const MomentumExplorer = dynamic(() => import("./m1-momentum-explorer"));
const WorkEnergyExplorer = dynamic(() => import("./m1-work-energy-explorer"));
const PowerExplorer = dynamic(() => import("./m1-power-explorer"));
const RepresentationExplorer = dynamic(() => import("./s1-representation-explorer"));
const CentreExplorer = dynamic(() => import("./s1-centre-explorer"));
const NormalExplorer = dynamic(() => import("./s1-normal-explorer"));
const AlgebraExplorer = dynamic(() => import("./p3-algebra-explorer"));
const LogarithmExplorer = dynamic(() => import("./p3-logarithm-explorer"));
const TrigonometryExplorer = dynamic(() => import("./p3-trigonometry-explorer"));
const DifferentiationExplorer = dynamic(() => import("./p3-differentiation-explorer"));
const IntegrationExplorer = dynamic(() => import("./p3-integration-explorer"));
const NumericalMethodsExplorer = dynamic(() => import("./p3-numerical-methods-explorer"));
const FurtherAlgebraExplorer = dynamic(() => import("./p3-further-algebra-explorer"));
const FurtherCalculusExplorer = dynamic(() => import("./p3-further-calculus-explorer"));
const VectorsExplorer = dynamic(() => import("./p3-vectors-explorer"));
const DifferentialEquationsExplorer = dynamic(() => import("./p3-differential-equations-explorer"));
const NumberTypesExplorer = dynamic(() => import("./number-types-explorer"));
const SetsExplorer = dynamic(() => import("./sets-explorer"));
const PowersRootsExplorer = dynamic(() => import("./powers-roots-explorer"));
const EquivalentFormsExplorer = dynamic(() => import("./equivalent-forms-explorer"));
const OrderingExplorer = dynamic(() => import("./ordering-explorer"));
const OperationsExplorer = dynamic(() => import("./four-operations-explorer"));
const IndicesExplorer = dynamic(() => import("./indices-i-explorer"));
const StandardFormExplorer = dynamic(() => import("./standard-form-explorer"));
const EstimationExplorer = dynamic(() => import("./estimation-explorer"));
const LimitsOfAccuracyExplorer = dynamic(() => import("./limits-of-accuracy-explorer"));
const RatioProportionExplorer = dynamic(() => import("./ratio-proportion-explorer"));
const TwoPartRatioExplorer = dynamic(() => import("./two-part-ratio-explorer"));
const RatioOrderGame = dynamic(() => import("./ratio-order-game"));
const MassRatioExplorer = dynamic(() => import("./mass-ratio-explorer"));
const ProportionTableExplorer = dynamic(() => import("./proportion-table-explorer"));
const RobotTrackExplorer = dynamic(() => import("./robot-track-explorer"));
const IgcseRatesExplorer = dynamic(() => import("./igcse-rates-explorer"));
const IgcsePercentagesExplorer = dynamic(() => import("./igcse-percentages-explorer"));
const IgcseCalculatorExplorer = dynamic(() => import("./igcse-calculator-explorer"));
const IgcseTimeExplorer = dynamic(() => import("./igcse-time-explorer"));
const IgcseMoneyExplorer = dynamic(() => import("./igcse-money-explorer"));
const IgcseGrowthDecayExplorer = dynamic(() => import("./igcse-growth-decay-explorer"));
const IgcseSurdsExplorer = dynamic(() => import("./igcse-surds-explorer"));
const IgcseIntroAlgebraExplorer = dynamic(() => import("./igcse-intro-algebra-explorer"));
const IgcseManipulationExplorer = dynamic(() => import("./igcse-manipulation-explorer"));
const IgcseAlgebraicFractionsExplorer = dynamic(() => import("./igcse-algebraic-fractions-explorer"));
const IgcseIndicesIIExplorer = dynamic(() => import("./igcse-indices-ii-explorer"));
const IgcseEquationsExplorer = dynamic(() => import("./igcse-equations-explorer"));
const IgcseInequalitiesExplorer = dynamic(() => import("./igcse-inequalities-explorer"));
const IgcseSequencesExplorer = dynamic(() => import("./igcse-sequences-explorer"));
const IgcseAlgebraProportionExplorer = dynamic(() => import("./igcse-algebra-proportion-explorer"));
const IgcsePracticalGraphsExplorer = dynamic(() => import("./igcse-practical-graphs-explorer"));
const IgcseFunctionGraphsExplorer = dynamic(() => import("./igcse-function-graphs-explorer"));
const IgcseSketchCurvesExplorer = dynamic(() => import("./igcse-sketch-curves-explorer"));
const IgcseDifferentiationExplorer = dynamic(() => import("./igcse-differentiation-explorer"));
const IgcseFunctionsExplorer = dynamic(() => import("./igcse-functions-explorer"));
const IgcseCoordinatesExplorer = dynamic(() => import("./igcse-coordinates-explorer"));
const IgcseGeometryExplorer = dynamic(() => import("./igcse-geometry-explorer"));
const IgcseMensurationExplorer = dynamic(() => import("./igcse-mensuration-explorer"));
const IgcseTrigonometryExplorer = dynamic(() => import("./igcse-trigonometry-explorer"));
const IgcseTransformationsExplorer = dynamic(() => import("./igcse-transformations-explorer"));
const IgcseProbabilityExplorer = dynamic(() => import("./igcse-probability-explorer"));
const IgcseStatisticsExplorer = dynamic(() => import("./igcse-statistics-explorer"));
const ComplexNumbersExplorer = dynamic(() => import("./p3-complex-numbers-explorer"));

export function StudyExplorer({ block }: { block: ExplorerBlock }) {
  switch (block.kind) {
    case "furtherLab": return <FurtherLabExplorer key={block.id} model={block.model} />;
    case "algebraicFractionsLab":
      return <IgcseAlgebraicFractionsExplorer key={block.id} {...block} />;
    case "indicesIILab":
      return <IgcseIndicesIIExplorer key={block.id} {...block} />;
    case "equationsLab":
      return <IgcseEquationsExplorer key={block.id} {...block} />;
    case "inequalitiesLab":
      return <IgcseInequalitiesExplorer key={block.id} {...block} />;
    case "sequencesLab":
      return <IgcseSequencesExplorer key={block.id} {...block} />;
    case "algebraProportionLab":
      return <IgcseAlgebraProportionExplorer key={block.id} {...block} />;
    case "practicalGraphsLab":
      return <IgcsePracticalGraphsExplorer key={block.id} {...block} />;
    case "functionGraphsLab":
      return <IgcseFunctionGraphsExplorer key={block.id} {...block} />;
    case "sketchCurvesLab":
      return <IgcseSketchCurvesExplorer key={block.id} {...block} />;
    case "igcseDifferentiationLab":
      return <IgcseDifferentiationExplorer key={block.id} {...block} />;
    case "igcseFunctionsLab":
      return <IgcseFunctionsExplorer key={block.id} {...block} />;
    case "igcseCoordinatesLab":
      return <IgcseCoordinatesExplorer key={block.id} {...block} />;
    case "igcseGeometryLab":
      return <IgcseGeometryExplorer key={block.id} {...block} />;
    case "igcseMensurationLab":
      return <IgcseMensurationExplorer key={block.id} {...block} />;
    case "igcseTrigonometryLab":
      return <IgcseTrigonometryExplorer key={block.id} {...block} />;
    case "igcseTransformationsLab":
      return <IgcseTransformationsExplorer key={block.id} {...block} />;
    case "igcseProbabilityLab":
      return <IgcseProbabilityExplorer key={block.id} {...block} />;
    case "igcseStatisticsLab":
      return <IgcseStatisticsExplorer key={block.id} {...block} />;
    case "manipulationLab":
      return <IgcseManipulationExplorer key={block.id} {...block} />;
    case "introAlgebraLab":
      return <IgcseIntroAlgebraExplorer key={block.id} {...block} />;
    case "surdsLab":
      return <IgcseSurdsExplorer key={block.id} {...block} />;
    case "growthDecayLab":
      return <IgcseGrowthDecayExplorer key={block.id} {...block} />;
    case "moneyLab":
      return <IgcseMoneyExplorer key={block.id} {...block} />;
    case "timeLab":
      return <IgcseTimeExplorer key={block.id} {...block} />;
    case "calculatorLab":
      return <IgcseCalculatorExplorer key={block.id} {...block} />;
    case "percentagesLab":
      return <IgcsePercentagesExplorer key={block.id} {...block} />;
    case "ratesLab":
      return <IgcseRatesExplorer key={block.id} {...block} />;
    case "ratioLab":
      return <RatioProportionExplorer key={block.id} {...block} />;
    case "twoPartRatioLab":
      return <>
        <TwoPartRatioExplorer key={block.id} />
        {block.orderGame && <RatioOrderGame {...block.orderGame} />}
      </>;
    case "massRatioLab":
      return <MassRatioExplorer key={block.id} />;
    case "proportionTableLab":
      return <ProportionTableExplorer key={block.id} />;
    case "robotTrackLab":
      return <RobotTrackExplorer key={block.id} />;
    case "limitsLab":
      return <LimitsOfAccuracyExplorer key={block.id} lab={block.lab} controls={block.controls} methods={block.methods} />;
    case "estimationLab":
      return <EstimationExplorer key={block.id} {...block} />;
    case "standardFormLab":
      return <StandardFormExplorer key={block.id} lab={block.lab} cases={block.cases} methodCases={block.methods} />;
    case "indicesLab":
      return <IndicesExplorer key={block.id} lab={block.lab} methodCases={block.methodCases} />;
    case "operationsLab":
      return <OperationsExplorer key={block.id} lab={block.lab} methods={block.methods} orders={block.orders} />;
    case "orderingLab":
      return <OrderingExplorer key={block.id} lab={block.lab} methods={block.methods} cards={block.cards} />;
    case "equivalentFormsLab":
      return <EquivalentFormsExplorer key={block.id} lab={block.lab} methods={block.methods} />;
    case "powersRootsLab":
      return <PowersRootsExplorer key={block.id} lab={block.lab} methods={block.methods} />;
    case "setsLab":
      return <SetsExplorer key={block.id} lab={block.lab} sets={block.sets} />;
    case "numberTypesLab":
      return <NumberTypesExplorer key={block.id} lab={block.lab} />;
    case "complexNumbersLab":
      return <ComplexNumbersExplorer key={block.id} lab={block.lab} />;
    case "differentialEquationsLab":
      return <DifferentialEquationsExplorer key={block.id} lab={block.lab} />;
    case "vectorsLab":
      return <VectorsExplorer key={block.id} lab={block.lab} />;
    case "furtherCalculusLab":
      return <FurtherCalculusExplorer key={block.id} lab={block.lab} />;
    case "furtherAlgebraLab":
      return <FurtherAlgebraExplorer key={block.id} lab={block.lab} />;
    case "numericalMethodsLab":
      return <NumericalMethodsExplorer key={block.id} lab={block.lab} />;
    case "integrationLab":
      return <IntegrationExplorer key={block.id} lab={block.lab} />;
    case "differentiationLab":
      return <DifferentiationExplorer key={block.id} lab={block.lab} />;
    case "trigonometryLab":
      return <TrigonometryExplorer key={block.id} lab={block.lab} />;
    case "logarithmLab":
      return <LogarithmExplorer key={block.id} lab={block.lab} />;
    case "algebraLab":
      return <AlgebraExplorer key={block.id} lab={block.lab} />;
    case "normalLab":
      return <NormalExplorer key={block.id} lab={block.lab} />;
    case "centreLab":
      return <CentreExplorer key={block.id} chapter="centre" lab={block.lab} />;
    case "variationLab":
      return <CentreExplorer key={block.id} chapter="variation" lab={block.lab} />;
    case "probabilityLab":
      return <CentreExplorer key={block.id} chapter="probability" lab={block.lab} />;
    case "countingLab":
      return <CentreExplorer key={block.id} chapter="counting" lab={block.lab} />;
    case "distributionLab":
      return <CentreExplorer key={block.id} chapter="distributions" lab={block.lab} />;
    case "binomialGeometricLab":
      return <CentreExplorer key={block.id} chapter="binomialGeometric" lab={block.lab} />;
    case "representationLab":
      return <RepresentationExplorer key={block.id} lab={block.lab} />;
    case "parabola":
      return <ParabolaExplorer />;
    case "completingSquare":
      return <CompletingSquareExplorer />;
    case "quadraticDecision":
      return <QuadraticDecisionExplorer mode={block.mode} />;
    case "lineParabola":
      return <LineParabolaExplorer aim={block.aim} />;
    case "polynomialDivision":
      return <PolynomialDivisionWorkspace />;
    case "polynomialRemainder":
      return <PolynomialRemainderExplorer />;
    case "polynomialCubic":
      return <PolynomialCubicLab />;
    case "intervalReasoning":
      return <IntervalReasoningLab mode={block.mode} />;
    case "inverseReflection":
      return <InverseReflectionExplorer />;
    case "lineCircle":
      return <LineCircleExplorer />;
    case "circleConstruction":
      return <CircleConstruction studio={block.studio} />;
    case "arcChord":
      return <ArcChordExplorer />;
    case "circularMeasureLab":
      return <CircularMeasureLab mode={block.mode} />;
    case "unitCircle":
      return <UnitCircleExplorer />;
    case "addmathsTrigLab":
      return <AddmathsTrigonometryLab mode={block.mode} />;
    case "addmathsCountingLab":
      return <AddmathsCountingLab studio={block.studio} />;
    case "seriesConvergence":
      return <SeriesConvergenceExplorer />;
    case "pascalBinomial":
      return <PascalBinomialExplorer />;
    case "uniformAcceleration":
      return <UniformAccelerationExplorer />;
    case "forceLab":
      return <ForceExplorer lab={block.lab} />;
    case "frictionLab":
      return <FrictionExplorer lab={block.lab} />;
    case "connectedLab":
      return <ConnectedExplorer lab={block.lab} />;
    case "generalMotionLab":
      return <GeneralMotionExplorer lab={block.lab} />;
    case "momentumLab":
      return <MomentumExplorer lab={block.lab} />;
    case "workEnergyLab":
      return <WorkEnergyExplorer lab={block.lab} />;
    case "powerLab":
      return <PowerExplorer lab={block.lab} />;
    case "signedArea":
      return <SignedAreaExplorer />;
    case "additionalExperiment":
      return <AdditionalExperiment key={block.id} mode={block.mode} />;
    case "secantTangent":
      return <SecantTangentExplorer normal={block.normal}/>;
    case "motionlab":
      return <MotionExplorer chapter={block.chapter} mode={block.mode} />;
    case "hooke":
      return <HookeExplorer exploration={block.exploration} />;
    case "exploration":
      return <PgfExplorer exploration={block.exploration} moments={block.moments} />;
    case "mechanics":
      if (block.chapter === "circular") return <CircularExplorer key={block.id} exploration={block.exploration} />;
      if (block.chapter === "equilibrium") return <EquilibriumExplorer key={block.id} exploration={block.exploration} />;
      return <ProjectilesExplorer key={block.id} exploration={block.exploration} />;
  }
}
