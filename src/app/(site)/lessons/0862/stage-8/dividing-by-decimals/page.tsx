import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {equivalentDivisionsDeck} from "@/lib/public-s8-dividing-by-decimals-deck";

export const metadata:Metadata={
  title:equivalentDivisionsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Scale both numbers to keep a quotient, investigate unit rates, carry remainders into new decimal columns and round once.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={equivalentDivisionsDeck}/>;
}
