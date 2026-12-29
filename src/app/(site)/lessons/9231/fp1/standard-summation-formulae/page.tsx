import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1SeriesPowerSumsDeck} from "@/lib/public-fp1-standard-summation-formulae-deck";

export const metadata:Metadata={
  title:fp1SeriesPowerSumsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Read sigma notation, use the first three power sums, split and factor polynomial series, and recover an unknown coefficient from a total.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1SeriesPowerSumsDeck}/>;
}
