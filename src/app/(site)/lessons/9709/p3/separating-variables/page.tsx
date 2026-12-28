import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p3SeparationDeck} from "@/lib/public-p3-separating-variables-deck";

export const metadata:Metadata={
  title:p3SeparationDeck.name+" · 9709 Pure Mathematics 3 | Maths4U Arena",
  description:"Separate variables on valid intervals, use powers, logarithms and partial fractions, and recover constant solutions that division can exclude.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p3SeparationDeck}/>;
}
