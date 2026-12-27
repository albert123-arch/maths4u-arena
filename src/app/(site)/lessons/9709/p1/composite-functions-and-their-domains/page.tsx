import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {p1CompositeDeck} from "@/lib/public-p1-composite-deck";

export const metadata:Metadata={
  title:p1CompositeDeck.name+" · 9709 Pure Mathematics 1 | Maths4U Arena",
  description:"Follow the order of two functions, check that the whole range fits, restrict the starting domain and track missing values through a composite.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={p1CompositeDeck}/>;
}
