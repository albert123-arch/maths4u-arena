import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1FiniteSequencesDeck} from "@/lib/public-s1-finite-sequences-deck";

export const metadata:Metadata={
  title:s1FiniteSequencesDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Trace ordered outcomes, add disjoint paths, test unequal success rates and stop a probability tree at the right point.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1FiniteSequencesDeck}/>;
}
