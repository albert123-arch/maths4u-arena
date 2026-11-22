import { paper6Preparation } from "../../content/original/9231-statistics/paper-6-preparation";
import { renderContent } from "./content";

export function furtherStatisticsPreparation() {
  return paper6Preparation.map(unit => ({
    ...unit,
    question: renderContent(unit.question),
    answer: renderContent(unit.answer),
    method: renderContent(unit.method),
  }));
}
