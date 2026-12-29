import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1SeriesLimitsDeck} from "@/lib/public-fp1-summation-limits-deck";

export const metadata:Metadata={
  title:fp1SeriesLimitsDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Count terms with inclusive limits, subtract a prefix, handle endpoints involving n and shift the index without changing the terms.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1SeriesLimitsDeck}/>;
}
