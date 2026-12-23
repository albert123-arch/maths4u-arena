import type {Metadata} from "next";
import {LessonPage} from "@/components/public-number/lesson-page";
import {cumulativeDeck} from "@/lib/public-cumulative-frequency-deck";

export const metadata:Metadata={
  title:cumulativeDeck.name+" · IGCSE Mathematics 0580 | Maths4U Arena",
  description:"Plot cumulative totals, compare distributions and estimate medians, quartiles and percentiles with interactive graphs.",
  robots:{index:false,follow:true}
};

export default function PublicLesson(){
  return <LessonPage deck={cumulativeDeck}/>;
}
