import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3SubstitutionDeck} from "@/lib/public-p3-substitution-deck";

export const metadata:Metadata={
  title:p3SubstitutionDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Change variable completely in a definite or indefinite integral and explore how a decreasing substitution affects the limits.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3SubstitutionDeck}/>;
}
