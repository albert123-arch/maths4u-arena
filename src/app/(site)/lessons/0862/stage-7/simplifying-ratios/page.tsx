import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {simplifyRatiosDeck} from "@/lib/public-s7-simplifying-ratios-deck";

export const metadata:Metadata={
  title:simplifyRatiosDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Simplify ratios, compare mixtures on an equal basis and use a known measurement to recover the scale of a plan.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={simplifyRatiosDeck}/>;
}
