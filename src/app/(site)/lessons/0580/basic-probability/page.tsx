import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {chanceDeck} from "@/lib/public-chance-deck";

export const metadata:Metadata={
  title:chanceDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Compare chances on a probability scale, combine experimental results and test predictions with repeatable trials.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={chanceDeck}/>;
}
