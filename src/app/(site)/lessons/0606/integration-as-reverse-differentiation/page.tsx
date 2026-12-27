import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amReverseDifferentiationDeck} from "@/lib/public-am-reverse-differentiation-deck";

export const metadata:Metadata={
  title:amReverseDifferentiationDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Work backwards from a derivative, move between curves with the same gradient and fit one or two conditions to recover a function.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amReverseDifferentiationDeck}/>;
}
