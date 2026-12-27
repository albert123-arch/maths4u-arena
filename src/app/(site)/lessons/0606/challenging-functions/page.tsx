import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amChallengingFunctionsDeck} from "@/lib/public-am-challenging-functions-deck";

export const metadata:Metadata={
  title:amChallengingFunctionsDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Investigate nonlinear domains, logarithms, trigonometric branches and rational cycles, then test both compositions of a proposed inverse.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amChallengingFunctionsDeck}/>;
}
