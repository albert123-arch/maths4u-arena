import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1SeriesMixedDeck} from "@/lib/public-fp1-summation-mixed-deck";

export const metadata:Metadata={
  title:fp1SeriesMixedDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Connect indexed products, changing limits, hidden differences and the least number of terms through a sequence of original multi-part questions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1SeriesMixedDeck}/>;
}
