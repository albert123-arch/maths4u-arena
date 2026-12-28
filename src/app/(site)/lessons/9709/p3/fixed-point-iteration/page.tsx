import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3FixedPointDeck} from "@/lib/public-p3-fixed-point-iteration-deck";

export const metadata:Metadata={
  title:p3FixedPointDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Follow successive approximations, recover the original equations and see how calculator rounding changes fixed-point iteration.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3FixedPointDeck}/>;
}
