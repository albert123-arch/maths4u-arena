import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amDerivedFunctionDeck} from "@/lib/public-am-derived-function-deck";

export const metadata:Metadata={
  title:amDerivedFunctionDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Move along a curve, measure chord gradients from both sides and trace the gradient function for straight lines, quadratics and cubics.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amDerivedFunctionDeck}/>;
}
