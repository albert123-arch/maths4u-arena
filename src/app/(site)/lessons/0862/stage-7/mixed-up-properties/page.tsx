import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {numberPropertiesDeck} from "@/lib/public-s7-number-properties-deck";

export const metadata:Metadata={
  title:numberPropertiesDeck.name+" · Stage 7 Mathematics 0862 | Maths4U Arena",
  description:"Match nine original pairs with nine number properties. Use a live candidate grid to justify the only possible solution and test a changed clue.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={numberPropertiesDeck}/>;
}
