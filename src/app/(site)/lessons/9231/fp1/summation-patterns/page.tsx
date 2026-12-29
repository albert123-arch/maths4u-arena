import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1SeriesPatternsDeck} from "@/lib/public-fp1-summation-patterns-deck";

export const metadata:Metadata={
  title:fp1SeriesPatternsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Find a general term, pair alternating cubes, organise groups of three and remove a subsequence without losing the correct limits.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1SeriesPatternsDeck}/>;
}
