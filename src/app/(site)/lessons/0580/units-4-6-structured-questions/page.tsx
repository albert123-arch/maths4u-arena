import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {finalStructuredDeck} from "@/lib/public-units-4-6-structured-questions-deck";

export const metadata:Metadata={
  title:finalStructuredDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Apply bounds, variation, circle theorems, probability, journeys, algebra and transformations in linked problems for Units 4–6.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={finalStructuredDeck}/>;
}
