import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {borrowingDeck} from "@/lib/public-borrowing-investing-deck";

export const metadata:Metadata={
  title:borrowingDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Compare interest and payment plans, then explore exponential growth, doubling and decay with interactive graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={borrowingDeck}/>;
}
