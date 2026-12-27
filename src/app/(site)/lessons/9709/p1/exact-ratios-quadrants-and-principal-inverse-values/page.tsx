import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1ExactRatiosDeck} from "@/lib/public-p1-exact-ratios-deck";

export const metadata:Metadata={
  title:p1ExactRatiosDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Derive special angles, read signed projections and use the principal branches of inverse sine, cosine and tangent in degrees and radians.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1ExactRatiosDeck}/>;
}
