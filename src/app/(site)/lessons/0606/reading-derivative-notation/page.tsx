import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amDerivativeNotationDeck} from "@/lib/public-am-derivative-notation-deck";

export const metadata:Metadata={
  title:amDerivativeNotationDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Explore two signed changes and their ratio, read derivatives in two notations and measure the slope of the gradient graph.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amDerivativeNotationDeck}/>;
}
