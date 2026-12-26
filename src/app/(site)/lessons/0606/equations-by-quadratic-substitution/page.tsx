import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {amSubstitutionDeck} from "@/lib/public-am-substitution-deck";

export const metadata:Metadata={
  title:amSubstitutionDeck.name+" · Additional Mathematics 0606 | Maths4U Arena",
  description:"Recognise equations that become quadratic after substitution. Compare powers, fractional indices, logarithms and reciprocals and check every recovered value.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={amSubstitutionDeck}/>;
}
