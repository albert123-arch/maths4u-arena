import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1InequalitiesDeck} from "@/lib/public-p1-inequalities-deck";

export const metadata:Metadata={
  title:p1InequalitiesDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Find exact boundaries by factorising, completing the square or using the formula. Test signs, include endpoints correctly and solve under restrictions.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1InequalitiesDeck}/>;
}
