import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {sharedFactorsDeck} from "@/lib/public-s7-shared-factors-deck";

export const metadata:Metadata={
  title:sharedFactorsDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Build factor pairs, make equal packs, simplify fractions and solve hidden-number challenges with full worked explanations.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={sharedFactorsDeck}/>;
}
