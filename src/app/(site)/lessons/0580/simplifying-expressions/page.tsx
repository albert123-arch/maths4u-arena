import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {simplifyingDeck} from "@/lib/public-simplifying-deck";

export const metadata:Metadata={
  title:simplifyingDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Match like terms, collect coefficients, build products and investigate which inputs stay excluded after cancellation.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={simplifyingDeck}/>;
}
