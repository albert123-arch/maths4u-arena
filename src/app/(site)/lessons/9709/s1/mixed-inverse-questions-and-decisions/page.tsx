import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s1NormalDecisionsDeck} from "@/lib/public-s1-normal-decisions-deck";

export const metadata:Metadata={
  title:s1NormalDecisionsDeck.name+" · 9709 Probability & Statistics 1 | Maths4U Arena",
  description:"Work backwards from batch probabilities, compare fresh and shared sources and justify integer limits using normal and binomial models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={s1NormalDecisionsDeck}/>;
}
