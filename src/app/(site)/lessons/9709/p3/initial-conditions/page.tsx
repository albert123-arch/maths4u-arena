import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3InitialConditionsDeck} from "@/lib/public-p3-initial-conditions-deck";

export const metadata:Metadata={
  title:p3InitialConditionsDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Choose the particular solution through a point. Explore signs, translations and intervals of validity and test both the derivative and initial value.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3InitialConditionsDeck}/>;
}
