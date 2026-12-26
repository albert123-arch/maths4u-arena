import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amSolvingDeck} from "@/lib/public-am-solving-deck";

export const metadata:Metadata={
  title:amSolvingDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Choose between factorisation, completing the square and the quadratic formula. Check the roots by substitution and keep exact surds.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amSolvingDeck}/>;
}
