import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {variationDeck} from "@/lib/public-direct-and-inverse-proportion-deck";

export const metadata:Metadata={
  title:variationDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Translate variation into algebra, evaluate constants and test power and root models in this Extended lesson.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={variationDeck}/>;
}
