import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {theoryDeck} from "@/lib/public-theory-deck";

export const metadata:Metadata={
  title:theoryDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Test equally likely outcomes using number cards, a bag of counters and a twelve-sector spinner.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={theoryDeck}/>;
}
