import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {cycleDigitsDeck} from "@/lib/public-s8-fractions-and-recurring-decimals-deck";

export const metadata:Metadata={
  title:cycleDigitsDeck.name+" · Stage 8 Mathematics 0862 | Maths4U Arena",
  description:"Track decimal digits and remainders, place recurring dots and test whether a calculator display is exact.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={cycleDigitsDeck}/>;
}
