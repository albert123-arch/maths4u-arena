import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {workingRatioDeck} from "@/lib/public-working-with-ratio-deck";

export const metadata:Metadata={
  title:workingRatioDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Compare parts and wholes, simplify ratios, test mixtures and share totals with interactive models.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={workingRatioDeck}/>;
}
