import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {treeProbabilityDeck} from "@/lib/public-calculating-probability-from-tree-diagrams-deck";

export const metadata:Metadata={
  title:treeProbabilityDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Trace independent outcomes with path products and area diagrams.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={treeProbabilityDeck}/>;
}
