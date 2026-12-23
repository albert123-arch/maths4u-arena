import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {conditionalProbabilityDeck} from "@/lib/public-conditional-probability-deck";

export const metadata:Metadata={
  title:conditionalProbabilityDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Update sample spaces, compare draws without replacement and reverse conditional probabilities with weighted trees.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={conditionalProbabilityDeck}/>;
}
