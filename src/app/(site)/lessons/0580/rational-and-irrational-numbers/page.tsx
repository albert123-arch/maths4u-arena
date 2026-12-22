import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {rationalityDeck} from "@/lib/public-rationality-deck";

export const metadata:Metadata={
  title:rationalityDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Align recurring decimals, investigate exact fractions and classify rational and irrational numbers using remainders and root bounds.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={rationalityDeck}/>;
}
