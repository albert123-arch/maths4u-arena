import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {factorisingDeck} from "@/lib/public-factorising-deck";

export const metadata:Metadata={
  title:factorisingDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Extract common numbers, powers, variables and brackets. Verify factorisation by expansion and test a product in any order.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={factorisingDeck}/>;
}
