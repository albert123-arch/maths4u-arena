import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {exclusiveDeck} from "@/lib/public-s7-mutually-exclusive-outcomes-deck";

export const metadata:Metadata={
  title:exclusiveDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Test overlap, model equal sectors, count two-digit codes and play higher or lower with a shrinking pack.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={exclusiveDeck}/>;
}
