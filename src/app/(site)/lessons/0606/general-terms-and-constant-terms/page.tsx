import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amGeneralTermDeck} from "@/lib/public-am-general-term-deck";

export const metadata:Metadata={
  title:amGeneralTermDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Balance positive and reciprocal powers, find a constant term and use coefficients to determine missing multipliers and integer exponents.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amGeneralTermDeck}/>;
}
