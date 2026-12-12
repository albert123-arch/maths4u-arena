import type { StudyBlock, StudyFigure } from "./study-lesson-model";

export type ExplorerBlock = Extract<StudyBlock, {
  kind: "mechanics" | "motionlab" | "hooke" | "exploration" | "furtherLab" | "parabola" | "completingSquare" | "quadraticDecision" | "lineParabola" | "polynomialDivision" | "polynomialRemainder" | "polynomialCubic" | "intervalReasoning" | "inverseReflection" | "twoPartRatioLab" | "massRatioLab" | "proportionTableLab" | "robotTrackLab" |
    "lineCircle" | "circleConstruction" | "arcChord" | "circularMeasureLab" | "unitCircle" | "addmathsTrigLab" | "addmathsCountingLab" | "seriesConvergence" | "pascalBinomial" | "secantTangent" | "additionalExperiment" | "signedArea" | "uniformAcceleration" | "forceLab" | "frictionLab" | "connectedLab" | "generalMotionLab" | "momentumLab" | "workEnergyLab" | "powerLab" | "representationLab" | "centreLab" | "variationLab" | "probabilityLab" | "countingLab" | "distributionLab" | "binomialGeometricLab" | "normalLab" | "algebraLab" | "logarithmLab" | "trigonometryLab" | "differentiationLab" | "integrationLab" | "numericalMethodsLab" | "furtherAlgebraLab" | "furtherCalculusLab" | "vectorsLab" | "differentialEquationsLab" | "complexNumbersLab" | "numberTypesLab" | "setsLab" | "powersRootsLab" | "equivalentFormsLab" | "orderingLab" | "operationsLab" | "indicesLab" | "standardFormLab" | "estimationLab" | "limitsLab" | "ratioLab" | "ratesLab" | "percentagesLab" | "calculatorLab" | "timeLab" | "moneyLab" | "growthDecayLab" | "surdsLab" | "introAlgebraLab" | "manipulationLab" | "algebraicFractionsLab" | "indicesIILab" | "equationsLab" | "inequalitiesLab" | "sequencesLab" | "algebraProportionLab" | "practicalGraphsLab" | "functionGraphsLab" | "sketchCurvesLab" | "igcseDifferentiationLab" | "igcseFunctionsLab" | "igcseCoordinatesLab" | "igcseGeometryLab" | "igcseMensurationLab" | "igcseTrigonometryLab" | "igcseTransformationsLab" | "igcseProbabilityLab" | "igcseStatisticsLab";
}>;

export function isExplorerBlock(block: StudyBlock): block is ExplorerBlock {
  return block.kind === "mechanics" || block.kind === "motionlab" || block.kind === "hooke" || block.kind === "furtherLab" ||
    block.kind === "polynomialDivision" || block.kind === "polynomialRemainder" || block.kind === "polynomialCubic" || block.kind === "intervalReasoning" ||
    block.kind === "exploration" || block.kind === "parabola" || block.kind === "completingSquare" || block.kind === "quadraticDecision" || block.kind === "lineParabola" || block.kind === "inverseReflection" || block.kind === "twoPartRatioLab" || block.kind === "massRatioLab" || block.kind === "proportionTableLab" || block.kind === "robotTrackLab" ||
    block.kind === "lineCircle" || block.kind === "circleConstruction" || block.kind === "arcChord" || block.kind === "circularMeasureLab" || block.kind === "unitCircle" || block.kind === "addmathsTrigLab" || block.kind === "addmathsCountingLab" ||
    block.kind === "seriesConvergence" || block.kind === "pascalBinomial" || block.kind === "secantTangent" || block.kind === "additionalExperiment" || block.kind === "signedArea" ||
    block.kind === "numberTypesLab" || block.kind === "setsLab" || block.kind === "powersRootsLab" || block.kind === "equivalentFormsLab" || block.kind === "orderingLab" || block.kind === "operationsLab" || block.kind === "indicesLab" || block.kind === "standardFormLab" || block.kind === "estimationLab" || block.kind === "limitsLab" || block.kind === "ratioLab" || block.kind === "ratesLab" || block.kind === "percentagesLab" || block.kind === "calculatorLab" || block.kind === "timeLab" || block.kind === "moneyLab" || block.kind === "growthDecayLab" || block.kind === "surdsLab" || block.kind === "introAlgebraLab" || block.kind === "manipulationLab" || block.kind === "algebraicFractionsLab" || block.kind === "indicesIILab" || block.kind === "equationsLab" || block.kind === "inequalitiesLab" || block.kind === "sequencesLab" || block.kind === "algebraProportionLab" || block.kind === "practicalGraphsLab" || block.kind === "functionGraphsLab" || block.kind === "sketchCurvesLab" || block.kind === "igcseDifferentiationLab" || block.kind === "igcseFunctionsLab" || block.kind === "igcseCoordinatesLab" || block.kind === "igcseGeometryLab" || block.kind === "igcseMensurationLab" || block.kind === "igcseTrigonometryLab" || block.kind === "igcseTransformationsLab" || block.kind === "igcseProbabilityLab" || block.kind === "igcseStatisticsLab" || block.kind === "uniformAcceleration" || block.kind === "forceLab" || block.kind === "frictionLab" || block.kind === "connectedLab" ||
    block.kind === "generalMotionLab" || block.kind === "momentumLab" || block.kind === "workEnergyLab" || block.kind === "powerLab" ||
    block.kind === "representationLab" || block.kind === "centreLab" || block.kind === "variationLab" || block.kind === "probabilityLab" ||
    block.kind === "countingLab" || block.kind === "distributionLab" || block.kind === "binomialGeometricLab" || block.kind === "normalLab" || block.kind === "algebraLab" || block.kind === "logarithmLab" || block.kind === "trigonometryLab" || block.kind === "differentiationLab" || block.kind === "integrationLab" || block.kind === "numericalMethodsLab" || block.kind === "furtherAlgebraLab" || block.kind === "furtherCalculusLab" || block.kind === "vectorsLab" || block.kind === "differentialEquationsLab" || block.kind === "complexNumbersLab";
}

export type ClassroomQuestion = { taskId: string; versionId: string; title: string };
export type ClassroomSolution = { kind: "question"; question: ClassroomQuestion } | { kind: "example" | "check"; ref: string };

export type ClassroomSlide = { id: string; title: string; minutes?: number; note?: string } & (
  | { kind: "text"; html: string; figure?: StudyFigure; href?: string; options?: { label: string; choices: string[] }[] }
  | { kind: "explorer"; block: ExplorerBlock }
  | { kind: "question"; question: ClassroomQuestion; href?: string }
  | { kind: "solution"; source: ClassroomSolution }
);

export type ClassroomDeck = {
  title: string;
  back: string;
  lesson?: { id: string; version: string };
  minutes?: number;
  slides: ClassroomSlide[];
};

export function classroomQuestionSlides(question: ClassroomQuestion, title: string, homework?: { href: string; minutes: number }): ClassroomSlide[] {
  return [
    { id: question.taskId, title, note: question.title, kind: "question", question, ...homework },
    { id: question.taskId + "-solution", title: "Worked solution", note: question.title, kind: "solution", source: { kind: "question", question } },
  ];
}

export const classroomSelectionPath = "/teacher/board/selection/classroom";

export function classroomQuestionHref(taskId: string, versionId: string, back?: string) {
  return classroomSelectionPath + "?" + new URLSearchParams({ taskId, versionId, ...(back && { back }) });
}
