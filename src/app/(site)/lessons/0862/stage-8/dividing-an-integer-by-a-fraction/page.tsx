import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {countFractionGroupsDeck} from "@/lib/public-s8-dividing-an-integer-by-a-fraction-deck";

export const metadata:Metadata={
  title:countFractionGroupsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Count fractional groups across wholes, measure leftovers, scale to hourly rates and explain reciprocal division.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={countFractionGroupsDeck}/>;
}
