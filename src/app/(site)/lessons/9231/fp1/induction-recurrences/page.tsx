import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {fp1InductionRecurrencesDeck} from "@/lib/public-fp1-induction-recurrences-deck";

export const metadata:Metadata={
  title:fp1InductionRecurrencesDeck.name+" · 9231 Further Pure Mathematics 1 | Maths4U Arena",
  description:"Derive explicit formulas from recurrences and test the role of the starting index, a fixed point, signed powers and denominators.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={fp1InductionRecurrencesDeck}/>;
}
