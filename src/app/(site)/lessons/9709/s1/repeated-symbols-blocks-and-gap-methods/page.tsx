import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1RepeatedObjectsDeck} from "@/lib/public-s1-repeated-objects-deck";

export const metadata:Metadata={
  title:s1RepeatedObjectsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Count visible patterns, organise pairs into disjoint events, and separate identical counters using gaps and runs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1RepeatedObjectsDeck}/>;
}
