import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1GeneralTermDeck} from "@/lib/public-p1-general-term-deck";

export const metadata:Metadata={
  title:p1GeneralTermDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Find a term by its position or exponent, test the range of the index and balance positive and negative powers.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1GeneralTermDeck}/>;
}
