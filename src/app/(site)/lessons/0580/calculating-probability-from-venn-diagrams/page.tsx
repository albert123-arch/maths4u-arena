import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {vennProbabilityDeck} from "@/lib/public-calculating-probability-from-venn-diagrams-deck";

export const metadata:Metadata={
  title:vennProbabilityDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Rebuild a survey, select events on a Venn diagram and compare probabilities in different groups.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={vennProbabilityDeck}/>;
}
