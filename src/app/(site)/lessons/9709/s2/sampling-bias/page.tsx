import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {s2SurveyBiasDeck as deck} from "@/lib/public-s2-sampling-bias-deck";

export const metadata:Metadata={
  title:deck.name+" · 9709 Probability & Statistics 2 | Maths4U Arena",
  description:"Investigate incomplete lists, unequal chances, non-response and repeating patterns. Test whether a larger sample removes bias.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={deck}/>;
}
